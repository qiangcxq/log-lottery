function readerError(reader: FileReader, action: string): Error {
    return new Error(`${action} failed: ${reader.error?.message ?? 'unknown error'}`)
}

export function readFileBinary(file: File | Blob): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = (ev: any) => {
            resolve(ev.target.result)
        }
        reader.onerror = () => reject(readerError(reader, 'readFileBinary'))
        reader.onabort = () => reject(new Error('readFileBinary aborted'))
        reader.readAsBinaryString(file)
    })
}

export function readFileData(file: File): Promise<{ data: string, fileName: string }> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = (ev: any) => {
            resolve({ data: ev.target!.result, fileName: file.name })
        }
        reader.onerror = () => reject(readerError(reader, 'readFileData'))
        reader.onabort = () => reject(new Error('readFileData aborted'))
        reader.readAsDataURL(file)
    })
}

export function readFileDataAsBlob(file: File): Promise<{ data: Blob, fileName: string }> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader()

        reader.onload = () => {
            // 直接使用原始文件作为 Blob
            resolve({ data: file, fileName: file.name })
        }

        reader.onerror = () => {
            reject(readerError(reader, 'readFileDataAsBlob'))
        }
        reader.onabort = () => reject(new Error('readFileDataAsBlob aborted'))

        reader.readAsArrayBuffer(file)
    })
}

export async function readLocalFileAsArraybuffer(path: string): Promise<ArrayBuffer> {
    const response = await fetch(path)
    if (!response.ok) {
        throw new Error(`Failed to load ${path}: ${response.status} ${response.statusText}`)
    }
    const arrayBuffer = await response.arrayBuffer()
    return arrayBuffer
}

export async function readFileAsJsonData(file: File | Blob): Promise<any> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = (ev: any) => {
            resolve(ev.target.result)
        }
        reader.onerror = () => reject(readerError(reader, 'readFileAsJsonData'))
        reader.onabort = () => reject(new Error('readFileAsJsonData aborted'))
        reader.readAsText(file, 'utf-8')
    })
}

export function getBlobObjectUrl(blob: Blob): string {
    return URL.createObjectURL(blob)
}
