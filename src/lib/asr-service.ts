import OpenAI from 'openai';
import { TranscriptionResult } from './types';

export class ASRService {
  private openai: OpenAI;

  constructor(apiKey: string) {
    this.openai = new OpenAI({ apiKey });
  }

  async transcribe(audioBlob: Blob, options?: {
    language?: string;
    prompt?: string;
  }): Promise<TranscriptionResult> {
    try {
      const file = new File([audioBlob], 'audio.webm', { type: audioBlob.type });

      const transcription = await this.openai.audio.transcriptions.create({
        file,
        model: 'whisper-1',
        language: options?.language,
        prompt: options?.prompt,
        response_format: 'verbose_json',
      });

      return {
        text: transcription.text,
        confidence: 0.9,
        language: transcription.language,
        duration: transcription.duration,
      };
    } catch (error) {
      console.error('ASR transcription error:', error);
      throw new Error('Failed to transcribe audio');
    }
  }

  async streamTranscribe(
    audioStream: ReadableStream<Uint8Array>,
    onPartial: (text: string) => void
  ): Promise<TranscriptionResult> {
    const chunks: Uint8Array[] = [];
    const reader = audioStream.getReader();

    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
      }

      const audioBlob = new Blob(chunks as BlobPart[], { type: 'audio/webm' });
      return await this.transcribe(audioBlob);
    } catch (error) {
      console.error('Stream transcription error:', error);
      throw new Error('Failed to transcribe audio stream');
    }
  }
}

export async function punctuateText(text: string): Promise<string> {
  return text.replace(/\s+/g, ' ').trim();
}

export function calculateConfidence(
  text: string,
  speechRate?: number,
  noiseLevel?: number
): number {
  let confidence = 1.0;

  if (speechRate && speechRate > 180) {
    confidence *= 0.8;
  }

  if (noiseLevel && noiseLevel > 0.3) {
    confidence *= 0.7;
  }

  if (text.length < 5) {
    confidence *= 0.6;
  }

  return Math.max(0.3, Math.min(1.0, confidence));
}
