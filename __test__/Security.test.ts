import { describe, expect, it } from 'vitest'
import { escapeHtml, sanitizeImageUrl } from '@/utils/security'

describe('escapeHtml', () => {
    it('should escape html special characters', () => {
        expect(escapeHtml('<img src=x onerror=alert(1)>')).toBe('&lt;img src=x onerror=alert(1)&gt;')
        expect(escapeHtml('a" onerror="alert(1)')).toBe('a&quot; onerror=&quot;alert(1)')
    })

    it('should return empty string for nullish values', () => {
        expect(escapeHtml(null)).toBe('')
        expect(escapeHtml(undefined)).toBe('')
    })
})

describe('sanitizeImageUrl', () => {
    it('should keep safe urls', () => {
        expect(sanitizeImageUrl('https://example.com/a.png')).toBe('https://example.com/a.png')
        expect(sanitizeImageUrl('data:image/png;base64,AAAA')).toBe('data:image/png;base64,AAAA')
    })

    it('should reject dangerous urls', () => {
        expect(sanitizeImageUrl('javascript:alert(1)')).toBe('')
        expect(sanitizeImageUrl('data:text/html;base64,PHNjcmlwdD4=')).toBe('')
        expect(sanitizeImageUrl(undefined)).toBe('')
    })
})
