import type { Ref } from 'vue'
import type { IFileData } from '@/components/FileUpload/type'
import { computed, ref, watch } from 'vue'

interface IUploadDialogOptions {
    /** 弹窗的显示状态 */
    visible: Ref<boolean>
    /** 允许上传的文件类型 */
    acceptType: RegExp
    /** 文件类型不符合时的处理 */
    onInvalidType: () => void
}

/**
 * @description 上传弹窗的公共逻辑：打开弹窗、校验文件类型、编辑文件名
 * @param options 弹窗配置
 * @param options.visible 弹窗的显示状态
 * @param options.acceptType 允许上传的文件类型
 * @param options.onInvalidType 文件类型不符合时的处理
 * @returns 弹窗引用、已选中的文件、文件名以及文件选中的处理函数
 */
export function useUploadDialog({ visible, acceptType, onInvalidType }: IUploadDialogOptions) {
    const uploadDialogRef = ref()
    const fileData = ref<IFileData | null>(null)

    const fileName = computed({
        get() {
            return fileData.value?.fileName || null
        },
        set(value) {
            if (fileData.value && value) {
                fileData.value.fileName = value
            }
        },
    })

    function uploadFile(uploadedFileData: IFileData | null) {
        if (!uploadedFileData) {
            fileData.value = null
            return
        }
        if (!acceptType.test(uploadedFileData.type || '')) {
            onInvalidType()
            return
        }
        fileData.value = uploadedFileData
    }

    watch(visible, (newVal) => {
        if (newVal) {
            uploadDialogRef.value.showDialog()
        }
    })

    return {
        uploadDialogRef,
        fileData,
        fileName,
        uploadFile,
    }
}
