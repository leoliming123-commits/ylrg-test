const SESSION_KEY = 'attachment_test_session';
const CODE_KEY = 'attachment_test_code';

export function generateSessionToken(): string {
  return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function getSessionToken(): string {
  let token = localStorage.getItem(SESSION_KEY);
  if (!token) {
    token = generateSessionToken();
    localStorage.setItem(SESSION_KEY, token);
  }
  return token;
}

export function saveActivationCode(code: string): void {
  localStorage.setItem(CODE_KEY, code);
}

export function getActivationCode(): string | null {
  return localStorage.getItem(CODE_KEY);
}

export function clearSession(): void {
  localStorage.removeItem(SESSION_KEY);
  localStorage.removeItem(CODE_KEY);
}
