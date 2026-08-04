import { afterEach, describe, expect, it, vi } from 'vitest'
import { addOtherInfo, filterData, selectCard, themeChange } from '@/utils'

function createPersonList(count: number) {
    return Array.from({ length: count }, (_, index) => ({ name: `person-${index}` }))
}

describe('filterData', () => {
    it('should write x, y and id on every item', () => {
        const tableData = createPersonList(5)
        const result = filterData(tableData, 2)

        expect(result.map(item => item.x)).toEqual([1, 2, 1, 2, 1])
        expect(result.map(item => item.y)).toEqual([1, 1, 2, 2, 3])
        expect(result.map(item => item.id)).toEqual([0, 1, 2, 3, 4])
    })

    it('should mutate and return the same array reference', () => {
        const tableData = createPersonList(2)
        expect(filterData(tableData, 1)).toBe(tableData)
    })

    it('should handle an empty array', () => {
        expect(filterData([], 3)).toEqual([])
    })

    it('should keep everything on the first row when rowCount exceeds the length', () => {
        const result = filterData(createPersonList(3), 10)

        expect(result.map(item => item.x)).toEqual([1, 2, 3])
        expect(result.every(item => item.y === 1)).toBe(true)
    })
})

describe('addOtherInfo', () => {
    it('should add lottery related fields to every person', () => {
        const personList = createPersonList(2)
        const result = addOtherInfo(personList)

        result.forEach((person) => {
            expect(typeof person.id).toBe('string')
            expect(typeof person.uuid).toBe('string')
            expect(person.prizeName).toEqual([])
            expect(person.prizeId).toEqual([])
            expect(person.prizeTime).toEqual([])
            expect(person.isWin).toBe(false)
            expect(person.createTime).toMatch(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}/)
            expect(person.updateTime).toMatch(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}/)
        })
    })

    it('should generate unique ids', () => {
        const result = addOtherInfo(createPersonList(10))
        const ids = new Set(result.map(person => person.id))
        const uuids = new Set(result.map(person => person.uuid))

        expect(ids.size).toBe(10)
        expect(uuids.size).toBe(10)
    })

    it('should handle an empty list', () => {
        expect(addOtherInfo([])).toEqual([])
    })
})

describe('selectCard', () => {
    afterEach(() => {
        vi.restoreAllMocks()
    })

    it('should return an index inside [0, tableLength - 1)', () => {
        for (let i = 0; i < 50; i++) {
            const cardIndex = selectCard([], 10, 1)
            expect(cardIndex).toBeGreaterThanOrEqual(0)
            expect(cardIndex).toBeLessThan(9)
        }
    })

    it('should retry until it finds an unused index', () => {
        // 前两次返回已被占用的索引，第三次才返回可用索引
        vi.spyOn(Math, 'random')
            .mockReturnValueOnce(0)
            .mockReturnValueOnce(0)
            .mockReturnValueOnce(0.5)

        expect(selectCard([0], 5, 1)).toBe(2)
        expect(Math.random).toHaveBeenCalledTimes(3)
    })
})

describe('themeChange', () => {
    afterEach(() => {
        localStorage.clear()
        document.documentElement.removeAttribute('data-theme')
    })

    it('should set the theme on html and persist it', () => {
        themeChange('dark')

        expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
        expect(localStorage.getItem('theme')).toBe('dark')
    })

    it('should overwrite a previously selected theme', () => {
        themeChange('dark')
        themeChange('light')

        expect(document.documentElement.getAttribute('data-theme')).toBe('light')
        expect(localStorage.getItem('theme')).toBe('light')
    })
})
