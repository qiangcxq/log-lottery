import { afterEach, describe, expect, it } from 'vitest'
import { getToken } from '@/utils/auth'

describe('getToken', () => {
    afterEach(() => {
        window.localStorage.clear()
    })

    it('should return null when no token is stored', () => {
        expect(getToken()).toBeNull()
    })

    it('should return the stored token', () => {
        window.localStorage.setItem('userToken', 'abc123')

        expect(getToken()).toBe('abc123')
    })
})
