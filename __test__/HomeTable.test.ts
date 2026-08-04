import type { IPersonConfig } from '@/types/storeType'
import confetti from 'canvas-confetti'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { confettiFire, createSphereVertices, createTableVertices, initTableData } from '@/views/Home/utils/table'

vi.mock('canvas-confetti', () => ({
    default: vi.fn(),
}))

function createPersonList(count: number): IPersonConfig[] {
    return Array.from({ length: count }, (_, index) => ({
        id: 0,
        uid: `${index}`,
        uuid: `uuid-${index}`,
        name: `person-${index}`,
        department: 'dev',
        identity: 'staff',
        avatar: '',
        isWin: false,
        x: 0,
        y: 0,
        createTime: '',
        updateTime: '',
        prizeName: [],
        prizeId: [],
        prizeTime: [],
    }))
}

describe('initTableData', () => {
    it('should return an empty array when nobody joins', () => {
        expect(initTableData({ allPersonList: [], rowCount: 7 })).toEqual([])
    })

    it('should truncate to rowCount * 7 items when there are enough people', () => {
        const allPersonList = createPersonList(100)
        const result = initTableData({ allPersonList, rowCount: 7 })

        expect(result).toHaveLength(49)
        expect(result.map(person => person.name)).toEqual(
            allPersonList.slice(0, 49).map(person => person.name),
        )
    })

    it('should repeat the list until it fills rowCount * 7 items', () => {
        const result = initTableData({ allPersonList: createPersonList(3), rowCount: 2 })

        expect(result).toHaveLength(14)
        expect(result.map(person => person.name).slice(0, 4)).toEqual([
            'person-0',
            'person-1',
            'person-2',
            'person-0',
        ])
    })

    it('should fill x, y and id positions', () => {
        const result = initTableData({ allPersonList: createPersonList(3), rowCount: 2 })

        expect(result.slice(0, 4).map(person => ({ x: person.x, y: person.y, id: person.id }))).toEqual([
            { x: 1, y: 1, id: 0 },
            { x: 2, y: 1, id: 1 },
            { x: 1, y: 2, id: 2 },
            { x: 2, y: 2, id: 3 },
        ])
    })

    it('should not mutate the source list when the list is repeated', () => {
        const allPersonList = createPersonList(3)
        initTableData({ allPersonList, rowCount: 2 })

        expect(allPersonList.every(person => person.x === 0 && person.y === 0)).toBe(true)
    })
})

describe('createTableVertices', () => {
    const cardSize = { width: 60, height: 80 }

    it('should create one object per table item', () => {
        const tableData = initTableData({ allPersonList: createPersonList(10), rowCount: 2 })
        const objects = createTableVertices({ tableData, rowCount: 2, cardSize })

        expect(objects).toHaveLength(tableData.length)
    })

    it('should place cards according to their x and y', () => {
        const tableData = initTableData({ allPersonList: createPersonList(4), rowCount: 2 })
        const objects = createTableVertices({ tableData, rowCount: 2, cardSize })

        // x * (width + 40) - rowCount * 90 , -y * (height + 20) + 1000
        expect(objects[0].position.x).toBe(1 * 100 - 180)
        expect(objects[0].position.y).toBe(-1 * 100 + 1000)
        expect(objects[1].position.x).toBe(2 * 100 - 180)
        expect(objects[2].position.y).toBe(-2 * 100 + 1000)
        expect(objects.every(object => object.position.z === 0)).toBe(true)
    })

    it('should return an empty array for empty table data', () => {
        expect(createTableVertices({ tableData: [], rowCount: 2, cardSize })).toEqual([])
    })
})

describe('createSphereVertices', () => {
    it('should create the requested number of objects', () => {
        expect(createSphereVertices({ objectsLength: 25 })).toHaveLength(25)
    })

    it('should place every object on a sphere of radius 800', () => {
        const objects = createSphereVertices({ objectsLength: 30 })

        objects.forEach((object) => {
            expect(object.position.length()).toBeCloseTo(800, 5)
        })
    })

    it('should return an empty array when there is nothing to place', () => {
        expect(createSphereVertices({ objectsLength: 0 })).toEqual([])
    })
})

describe('confettiFire', () => {
    beforeEach(() => {
        vi.mocked(confetti).mockClear()
        vi.useFakeTimers()
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    it('should fire confetti from both edges and from the center', () => {
        confettiFire()

        // 2次边缘发射 + 5次中心发射
        expect(confetti).toHaveBeenCalledTimes(7)
        expect(vi.mocked(confetti).mock.calls[0][0]).toMatchObject({ angle: 60, origin: { x: 0 } })
        expect(vi.mocked(confetti).mock.calls[1][0]).toMatchObject({ angle: 120, origin: { x: 1 } })
        expect(vi.mocked(confetti).mock.calls[2][0]).toMatchObject({ origin: { y: 0.7 }, particleCount: 50 })
    })
})
