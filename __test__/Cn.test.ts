import { describe, expect, it } from 'vitest'
import { cn } from '@/lib/utils'

describe('cn', () => {
    it('should join class names', () => {
        expect(cn('a', 'b')).toBe('a b')
    })

    it('should ignore falsy values', () => {
        expect(cn('a', false, undefined, null, '')).toBe('a')
    })

    it('should support conditional objects and arrays', () => {
        expect(cn(['a', { b: true, c: false }])).toBe('a b')
    })

    it('should let the last conflicting tailwind class win', () => {
        expect(cn('p-2', 'p-4')).toBe('p-4')
        expect(cn('text-red-500', 'text-blue-500')).toBe('text-blue-500')
    })

    it('should keep non conflicting tailwind classes', () => {
        expect(cn('px-2', 'py-4')).toBe('px-2 py-4')
    })

    it('should return an empty string without inputs', () => {
        expect(cn()).toBe('')
    })
})
