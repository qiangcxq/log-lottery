import localforage from 'localforage'

export interface IStoredFile {
    data: Blob
    fileName: string
}

export interface IStorageItem {
    id?: string
    url?: string | Blob | ArrayBuffer
}

export const STORAGE_URL_FLAG = 'Storage'

export const imageDbStore = localforage.createInstance({
    name: 'imgStore',
})

export const audioDbStore = localforage.createInstance({
    name: 'audioStore',
})

/**
 * @description 获取资源地址：存放在本地库中的资源转为 blob 地址，其余情况直接返回原地址
 * @param store 资源所在的库
 * @param item 资源信息
 * @returns 可直接使用的资源地址
 */
export async function getStoreItemUrl(store: LocalForage, item: IStorageItem): Promise<string> {
    if (item.url !== STORAGE_URL_FLAG) {
        return item.url as string
    }
    const storedFile = await store.getItem<IStoredFile>(item.id ?? '')
    return URL.createObjectURL(storedFile?.data as Blob)
}

/**
 * @description 遍历库中已有的数据，库为空时不做任何事情
 * @param store 要遍历的库
 * @param callback 每条数据的处理函数
 */
export async function iterateStore(store: LocalForage, callback: (value: IStoredFile, key: string) => void) {
    const keys = await store.keys()
    if (keys.length <= 0) {
        return
    }
    await store.iterate(callback)
}

async function clearImageDbStore() {
    await imageDbStore.clear()
}

async function clearAudioDbStore() {
    await audioDbStore.clear()
}

export function clearAllDbStore() {
    clearImageDbStore()
    clearAudioDbStore()
}
