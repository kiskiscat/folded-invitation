export const prompts = ['When', 'Where', 'A little detail'] as const;
export const sample = ['Saturday at four', 'The east greenhouse', 'Bring a book to swap'];
export function readFolds(hash: string): string[] | null {
  const fields = new URLSearchParams(hash.replace(/^#/, '')).getAll('fold');
  return fields.length === 3 && fields.every((s) => s.trim() && s.length <= 100)
    ? fields
    : null;
}
export function packFolds(fields: string[]) {
  const encoded = new URLSearchParams();
  for (const field of fields) encoded.append('fold', field.trim());
  return encoded.toString();
}
