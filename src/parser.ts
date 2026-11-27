export function parseData(text: string): string[] {
  const arr = text.split(/\s+/).filter((num) => /^\d{2,}$/.test(num));

  return arr;
}
