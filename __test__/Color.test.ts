import { describe, expect, it } from 'vitest'
import { hexToRgba, isHex, isRgbOrRgba, rgba, rgbToHex, rgbToRgba } from '@/utils/color'

describe('isRgbOrRgba', () => {
    it('should return true for rgb and rgba colors', () => {
        expect(isRgbOrRgba('rgb(1,2,3)')).toBe(true)
        expect(isRgbOrRgba('rgba(1,2,3,0.5)')).toBe(true)
    })

    it('should return false for hex colors', () => {
        expect(isRgbOrRgba('#FFFFFF')).toBe(false)
    })
})

describe('isHex', () => {
    it('should return true only when the color contains #', () => {
        expect(isHex('#000000')).toBe(true)
        expect(isHex('rgb(0,0,0)')).toBe(false)
    })
})

describe('hexToRgba', () => {
    it('should convert hex to rgb numbers', () => {
        expect(hexToRgba('#000000')).toEqual({ r: 0, g: 0, b: 0 })
        expect(hexToRgba('#FFFFFF')).toEqual({ r: 255, g: 255, b: 255 })
        expect(hexToRgba('#1A2B3C')).toEqual({ r: 26, g: 43, b: 60 })
    })

    it('should be case insensitive', () => {
        expect(hexToRgba('#aabbcc')).toEqual(hexToRgba('#AABBCC'))
    })
})

describe('rgbToRgba', () => {
    it('should extract channels from a rgb string', () => {
        expect(rgbToRgba('rgb(10,20,30)')).toEqual({ r: '10', g: '20', b: '30' })
    })

    it('should extract the first three channels from a rgba string', () => {
        expect(rgbToRgba('rgba(10,20,30,0.5)')).toEqual({ r: '10', g: '20', b: '30' })
    })
})

describe('rgba', () => {
    it('should build a rgba string from hex', () => {
        expect(rgba('#1A2B3C', 0.5)).toBe('rgba(26,43,60,0.5)')
    })

    it('should build a rgba string from rgb', () => {
        expect(rgba('rgb(10,20,30)', 0.3)).toBe('rgba(10,20,30,0.3)')
    })

    it('should fall back to opacity 1 when opacity is falsy', () => {
        expect(rgba('#000000', 0)).toBe('rgba(0,0,0,1)')
    })
})

describe('rgbToHex', () => {
    it('should return hex colors untouched', () => {
        expect(rgbToHex('#1A2B3C')).toBe('#1A2B3C')
    })

    it('should convert rgb to upper case hex', () => {
        expect(rgbToHex('rgb(26,43,60)')).toBe('#1A2B3C')
        expect(rgbToHex('rgb(0,0,0)')).toBe('#000000')
        expect(rgbToHex('rgb(255,255,255)')).toBe('#FFFFFF')
    })

    it('should ignore whitespace', () => {
        expect(rgbToHex('rgb( 26 , 43 , 60 )')).toBe('#1A2B3C')
    })

    it('should append the alpha channel when provided', () => {
        expect(rgbToHex('rgba(26,43,60,1)')).toBe('#1A2B3CFF')
        expect(rgbToHex('rgba(26,43,60,0)')).toBe('#1A2B3C00')
    })

    it('should pad single digit alpha values', () => {
        // 0.02 * 255 ≈ 5 -> '05'
        expect(rgbToHex('rgba(0,0,0,0.02)')).toBe('#00000005')
    })

    it('should throw for invalid color formats', () => {
        expect(() => rgbToHex('not-a-color')).toThrow('Invalid color format')
        expect(() => rgbToHex('rgb(1,2)')).toThrow('Invalid color format')
    })
})
