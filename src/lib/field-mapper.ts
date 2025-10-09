import OpenAI from 'openai';
import { FieldMapping, ExplainLogEntry, Question } from './types';

export class FieldMapper {
  private openai: OpenAI;

  constructor(apiKey: string) {
    this.openai = new OpenAI({ apiKey });
  }

  async mapToField(
    transcribedText: string,
    question: Question
  ): Promise<FieldMapping> {
    const explainLog: ExplainLogEntry[] = [];

    try {
      const prompt = this.buildPrompt(transcribedText, question);

      const completion = await this.openai.chat.completions.create({
        model: 'gpt-4-turbo-preview',
        messages: [
          {
            role: 'system',
            content: 'You are an expert at extracting structured data from natural language responses. Extract the requested information accurately and provide confidence scores.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        response_format: { type: 'json_object' },
        temperature: 0.2,
      });

      const result = JSON.parse(completion.choices[0].message.content || '{}');

      explainLog.push({
        step: 'AI Field Extraction',
        input: transcribedText,
        output: JSON.stringify(result.value),
        reasoning: result.reasoning || 'Extracted from natural language',
        confidence: result.confidence || 0.8,
      });

      const issues = this.validateExtraction(result.value, question);

      return {
        questionId: question.id,
        value: result.value,
        confidence: result.confidence || 0.8,
        issues,
        explainLog,
      };
    } catch (error) {
      console.error('Field mapping error:', error);

      return {
        questionId: question.id,
        value: null,
        confidence: 0,
        issues: ['Failed to extract value from response'],
        explainLog,
      };
    }
  }

  private buildPrompt(text: string, question: Question): string {
    let prompt = `Extract the answer to the following question from the user's response:

Question: ${question.prompt}
Question Type: ${question.type}
User Response: "${text}"

`;

    if (question.options && question.options.length > 0) {
      prompt += `\nAvailable Options: ${question.options.map(o => o.label).join(', ')}`;
    }

    if (question.validation && question.validation.length > 0) {
      prompt += `\nValidation Rules: ${JSON.stringify(question.validation)}`;
    }

    prompt += `

Return a JSON object with:
- value: the extracted answer (in the appropriate type for ${question.type})
- confidence: a number between 0 and 1 indicating extraction confidence
- reasoning: brief explanation of the extraction`;

    return prompt;
  }

  private validateExtraction(value: unknown, question: Question): string[] {
    const issues: string[] = [];

    if (question.requiredness === 'required' && (value === null || value === undefined || value === '')) {
      issues.push('This field is required but no value was extracted');
    }

    if (question.validation) {
      for (const rule of question.validation) {
        switch (rule.type) {
          case 'regex':
            if (typeof value === 'string' && typeof rule.rule === 'string') {
              const regex = new RegExp(rule.rule);
              if (!regex.test(value)) {
                issues.push(rule.message);
              }
            }
            break;

          case 'range':
            if (typeof value === 'number' && Array.isArray(rule.rule)) {
              const [min, max] = rule.rule;
              if (typeof min === 'number' && typeof max === 'number' && (value < min || value > max)) {
                issues.push(rule.message);
              }
            }
            break;

          case 'enum':
            if (Array.isArray(rule.rule) && !rule.rule.includes(value as never)) {
              issues.push(rule.message);
            }
            break;
        }
      }
    }

    return issues;
  }

  async mapMultipleFields(
    transcribedText: string,
    questions: Question[]
  ): Promise<FieldMapping[]> {
    const prompt = `The user provided the following response that may answer multiple questions:

"${transcribedText}"

Questions:
${questions.map((q, i) => `${i + 1}. ${q.prompt} (Type: ${q.type})`).join('\n')}

Extract answers for each question. Return a JSON array with objects containing:
- questionIndex: the question number (0-based)
- value: the extracted answer
- confidence: extraction confidence (0-1)
- found: boolean indicating if an answer was found`;

    try {
      const completion = await this.openai.chat.completions.create({
        model: 'gpt-4-turbo-preview',
        messages: [
          {
            role: 'system',
            content: 'You are an expert at extracting structured data from natural language.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        response_format: { type: 'json_object' },
        temperature: 0.2,
      });

      const result = JSON.parse(completion.choices[0].message.content || '{"answers": []}');
      const mappings: FieldMapping[] = [];

      for (const answer of result.answers || []) {
        if (answer.found && answer.questionIndex < questions.length) {
          const question = questions[answer.questionIndex];
          mappings.push({
            questionId: question.id,
            value: answer.value,
            confidence: answer.confidence,
            explainLog: [
              {
                step: 'Multi-field extraction',
                input: transcribedText,
                output: JSON.stringify(answer.value),
                reasoning: 'Extracted from multi-question response',
                confidence: answer.confidence,
              },
            ],
          });
        }
      }

      return mappings;
    } catch (error) {
      console.error('Multi-field mapping error:', error);
      return [];
    }
  }
}
