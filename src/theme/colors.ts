/**
 * App color palette - refined, simple & beautiful
 */
export const colors = {
  primary: '#0f766e',
  primaryDark: '#0d5c56',
  primaryLight: '#14b8a6',
  secondary: '#64748b',
  background: '#fafafa',
  surface: '#ffffff',
  text: '#1e293b',
  textSecondary: '#64748b',
  border: '#e2e8f0',
  error: '#dc2626',
  success: '#059669',
  accent: '#f59e0b',
} as const;

export type ColorKey = keyof typeof colors;
