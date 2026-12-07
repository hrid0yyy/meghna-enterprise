const BANGLA_ZERO = 0x09e6

/** Bangla digits become ASCII so the shop can dial what it receives. */
export function toAsciiDigits(value: string): string {
  return value.replace(/[\u09e6-\u09ef]/g, (digit) => String(digit.charCodeAt(0) - BANGLA_ZERO))
}

/** 7 digits covers a Dhaka landline without its area code, 15 is the international maximum. */
export function isPhoneNumber(value: string): boolean {
  const compact = toAsciiDigits(value).replace(/[\s().-]/g, '')
  return /^\+?\d{7,15}$/.test(compact)
}
