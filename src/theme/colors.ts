/**
 * App color palette - single source of truth for theming
 */
export const colors = {
  primary: '#2563eb',
  primaryDark: '#1d4ed8',
  secondary: '#64748b',
  background: '#f8fafc',
  surface: '#ffffff',
  text: '#0f172a',
  textSecondary: '#475569',
  border: '#e2e8f0',
  error: '#dc2626',
  success: '#16a34a',
} as const;

export type ColorKey = keyof typeof colors;
