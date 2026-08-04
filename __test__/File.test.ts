import { afterEach, describe, expect, it, vi } from 'vitest'
import { getBlobObjectUrl, readFileAsJsonData, readFileBinary, readFileData, readFileDataAsBlob, readLocalFileAsArraybuffer } from '@/utils/file'

describe('readFileBinary', () => {
    it('should read a blob as a binary string', async () => {
        const blob = new Blob([new Uint8Array([104, 105])])

        expect(await readFileBinary(blob)).toBe('hi')
    })
})

describe('readFileData', () => {
    it('should read a file as data url and keep the file name', async () => {
        const file = new File(['hello'], 'hello.txt', { type: 'text/plain' })
        const result = await readFileData(file)

        expect(result.fileName).toBe('hello.txt')
        expect(result.data.startsWith('data:text/plain;base64,')).toBe(true)
    })
})

describe('readFileDataAsBlob', () => {
    it('should resolve with the original file and its name', async () => {
        const file = new File(['hello'], 'hello.txt', { type: 'text/plain' })
        const result = await readFileDataAsBlob(file)

        expect(result.data).toBe(file)
        expect(result.fileName).toBe('hello.txt')
    })
})

describe('readFileAsJsonData', () => {
    it('should read the text content of a blob', async () => {
        const blob = new Blob([JSON.stringify({ name: 'Alice' })], { type: 'application/json' })

        expect(await readFileAsJsonData(blob)).toBe('{"name":"Alice"}')
    })
})

describe('readLocalFileAsArraybuffer', () => {
    afterEach(() => {
        vi.unstubAllGlobals()
    })

    it('should fetch the path and return its array buffer', async () => {
        const buffer = new Uint8Array([1, 2, 3]).buffer
        const fetchMock = vi.fn().mockResolvedValue({ arrayBuffer: () => Promise.resolve(buffer) })
        vi.stubGlobal('fetch', fetchMock)

        expect(await readLocalFileAsArraybuffer('/static/a.xlsx')).toBe(buffer)
        expect(fetchMock).toHaveBeenCalledWith('/static/a.xlsx')
    })
})

describe('getBlobObjectUrl', () => {
    afterEach(() => {
        vi.unstubAllGlobals()
    })

    it('should delegate to URL.createObjectURL', () => {
        const createObjectURL = vi.fn().mockReturnValue('blob:mock-url')
        vi.stubGlobal('URL', { ...URL, createObjectURL })
        const blob = new Blob(['hello'])

        expect(getBlobObjectUrl(blob)).toBe('blob:mock-url')
        expect(createObjectURL).toHaveBeenCalledWith(blob)
    })
})
