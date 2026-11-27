export async function fileReader(file: File): Promise<string> {
  const text = await file.text();

  return text;
}
