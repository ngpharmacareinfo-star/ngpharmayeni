export function getContactReturnUrl(origin: string): string {
  return new URL("/thank-you", origin).href;
}