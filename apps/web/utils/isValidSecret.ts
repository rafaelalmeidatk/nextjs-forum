import { createHash, timingSafeEqual } from 'crypto'

// Compare secrets in constant time. Both sides are hashed so the buffers are
// always the same length; a missing value never matches.
export const isValidSecret = (
  received: unknown,
  expected: string | undefined,
): boolean => {
  if (typeof received !== 'string' || !expected) return false
  const hash = (value: string) => createHash('sha256').update(value).digest()
  return timingSafeEqual(hash(received), hash(expected))
}
