export interface Question {
  id: number;
  text: string;
  dimension: 'anxiety' | 'avoidance';
  reverse?: boolean;
}

export interface Answer {
  questionId: number;
  value: number;
}

export interface TestResult {
  anxietyScore: number;
  avoidanceScore: number;
  type: AttachmentType;
}

export type AttachmentType = 'secure' | 'anxious' | 'avoidant' | 'fearful';

export interface AccessCode {
  id: string;
  code: string;
  is_used: boolean;
  used_at: string | null;
  session_token: string | null;
  first_access_at: string | null;
  expires_at: string | null;
  created_at: string;
}
