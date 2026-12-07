import assert from 'node:assert/strict'
import { test } from 'node:test'
import { isPhoneNumber, toAsciiDigits } from './phone.ts'

test('accepts the ways a real number is typed', () => {
  for (const value of [
    '01911449705',
    '01911-449705',
    '+880 1911 449705',
    '(02) 8899189',
    '8899189',
    '০১৯১১৪৪৯৭০৫',
    '+৮৮০ ১৯১১-৪৪৯৭০৫',
  ]) {
    assert.equal(isPhoneNumber(value), true, value)
  }
})

test('rejects text that cannot be dialled', () => {
  for (const value of ['', '      ', '------', '()()()()', '12345', 'call me', '0191+1449705', '1'.repeat(16)]) {
    assert.equal(isPhoneNumber(value), false, value)
  }
})

test('turns Bangla digits into ASCII', () => {
  assert.equal(toAsciiDigits('০১২৩৪৫৬৭৮৯'), '0123456789')
})
