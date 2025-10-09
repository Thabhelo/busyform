export type QuestionType =
  | 'voice'
  | 'text'
  | 'choice'
  | 'multiple_choice'
  | 'scale'
  | 'date'
  | 'time'
  | 'datetime'
  | 'file'
  | 'photo'
  | 'signature'
  | 'rating'
  | 'email'
  | 'phone'
  | 'url'
  | 'number'
  | 'address'
  | 'yes_no';

export type FieldRequiredness = 'required' | 'optional' | 'soft_required';

export interface Question {
  id: string;
  type: QuestionType;
  prompt: string;
  description?: string;
  placeholder?: string;
  requiredness: FieldRequiredness;
  validation?: ValidationRule[];
  options?: QuestionOption[];
  mediaUrl?: string;
  allowVoice?: boolean;
  allowText?: boolean;
  quickChips?: QuickChip[];
  branchingRules?: BranchingRule[];
}

export interface QuestionOption {
  id: string;
  label: string;
  value: string;
  icon?: string;
}

export interface QuickChip {
  label: string;
  value: string | number;
}

export interface ValidationRule {
  type: 'regex' | 'range' | 'enum' | 'semantic' | 'custom';
  rule: string | number[] | string[];
  message: string;
}

export interface BranchingRule {
  condition: string;
  targetQuestionId: string | 'submit';
}

export interface FormSchema {
  questions: Question[];
  settings: FormSettings;
}

export interface FormSettings {
  allowVoice: boolean;
  allowSkip: boolean;
  showProgress: boolean;
  adaptivePacing: boolean;
  continuityEnabled: boolean;
  privacyMode: 'standard' | 'enhanced' | 'hipaa';
  theme?: FormTheme;
}

export interface FormTheme {
  primaryColor?: string;
  backgroundColor?: string;
  fontFamily?: string;
  logo?: string;
  borderRadius?: number;
}

export interface TranscriptionResult {
  text: string;
  confidence: number;
  language?: string;
  duration?: number;
}

export interface ShorthandExpansion {
  original: string;
  expanded: string;
  confidence: number;
  operations: ExpansionOperation[];
}

export interface ExpansionOperation {
  type: 'date' | 'time' | 'abbreviation' | 'punctuation' | 'entity';
  from: string;
  to: string;
  confidence: number;
}

export interface FieldMapping {
  questionId: string;
  value: unknown;
  confidence: number;
  issues?: string[];
  explainLog?: ExplainLogEntry[];
}

export interface ExplainLogEntry {
  step: string;
  input: string;
  output: string;
  reasoning: string;
  confidence: number;
}

export interface SessionProgress {
  questionIndex: number;
  answeredQuestions: string[];
  estimatedTimeRemaining?: number;
  completionRate: number;
}

export interface AdaptivePacingDecision {
  mode: 'standard' | 'rapid' | 'detailed';
  confidence: number;
  reasoning: string;
}

export interface FollowupConfig {
  channel: 'email' | 'sms' | 'whatsapp' | 'telegram';
  template: string;
  sendAt: Date;
  questionIds: string[];
}
