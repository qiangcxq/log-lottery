import { describe, expect, it } from 'vitest'
import { extractFields } from '@/utils/store'

describe('extractFields', () => {
    it('should extract the fields of the first item and exclude id, x, y', () => {
        const data = [
            { id: 1, x: 1, y: 1, name: 'Alice', department: 'dev' },
        ]

        expect(extractFields(data)).toEqual([
            { label: 'name', value: true },
            { label: 'department', value: true },
        ])
    })

    it('should only look at the first item', () => {
        const data = [
            { name: 'Alice' },
            { name: 'Bob', department: 'dev' },
        ]

        expect(extractFields(data)).toEqual([{ label: 'name', value: true }])
    })

    it('should return undefined when the first item only has id, x and y', () => {
        expect(extractFields([{ id: 1, x: 2, y: 3 }])).toBeUndefined()
    })

    it('should return undefined when the first item has no fields', () => {
        expect(extractFields([{}])).toBeUndefined()
    })
})
