export const SCHOOL_CLASSES = ['VII (Tujuh)', 'VIII (Delapan)', 'IX (Sembilan)'] as const;

export type SchoolClass = typeof SCHOOL_CLASSES[number];

export function getClassLevel(value: string | null | undefined): 'VII' | 'VIII' | 'IX' | '' {
  const normalized = String(value || '').trim().toUpperCase().replace(/^KELAS\\s+/, '');
  const romanMatch = normalized.match(/^(VIII|VII|IX)(?=$|[\\s(-])/);
  if (romanMatch) return romanMatch[1] as 'VII' | 'VIII' | 'IX';

  // Accept numeric levels and legacy class labels such as 7A, 7-A, or 7 B.
  const numericMatch = normalized.match(/^([789])(?=$|[\\s(-]|[A-Z])/);
  if (!numericMatch) return '';
  return ({ '7': 'VII', '8': 'VIII', '9': 'IX' } as const)[numericMatch[1] as '7' | '8' | '9'];
}

export function getClassDisplayName(value: string | null | undefined): string {
  const level = getClassLevel(value);
  if (level === 'VII') return SCHOOL_CLASSES[0];
  if (level === 'VIII') return SCHOOL_CLASSES[1];
  if (level === 'IX') return SCHOOL_CLASSES[2];
  return '';
}
