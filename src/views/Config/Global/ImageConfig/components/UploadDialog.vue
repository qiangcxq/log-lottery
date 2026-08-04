<script setup lang='ts'>
import { v4 as uuidv4 } from 'uuid'
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import CustomDialog from '@/components/Dialog/index.vue'
import FileUpload from '@/components/FileUpload/index.vue'
import { useUploadDialog } from '@/hooks/useUploadDialog'
import useStore from '@/store'
import { imageDbStore, iterateStore } from '@/utils/localforage'

const { t } = useI18n()
const limitType = ref('image/*')
const imgUploadToast = ref(0) // 0是不显示，1是成功，2是失败,3是不是图片
const visible = defineModel('visible', {
    type: Boolean,
    required: true,
})
const globalConfig = useStore().globalConfig
const { uploadDialogRef, fileData: imageData, fileName, uploadFile } = useUploadDialog({
    visible,
    acceptType: /image*/,
    onInvalidType: () => {
        imgUploadToast.value = 3
    },
})

function getImageDbStore() {
    iterateStore(imageDbStore, (value, key) => {
        globalConfig.addImage({
            id: key,
            name: value.fileName,
            url: 'Storage',
        })
    })
}
function submitUpload() {
    if (imageData.value) {
        const { data, fileName } = imageData.value
        const uniqueId = uuidv4()
        imageDbStore.setItem(uniqueId, {
            data,
            fileName,
        })
            .then(() => {
                imgUploadToast.value = 1
                getImageDbStore()
            })
            .catch(() => {
                imgUploadToast.value = 2
            })
    }
}
</script>

<template>
  <div class="toast toast-top toast-end">
    <div v-if="imgUploadToast === 2" class="alert alert-error">
      <span>{{ t('error.uploadFail') }}</span>
    </div>
    <div v-if="imgUploadToast === 1" class="alert alert-success">
      <span>{{ t('error.uploadSuccess') }}</span>
    </div>
    <div v-if="imgUploadToast === 3" class="alert alert-error">
      <span>{{ t('error.notImage') }}</span>
    </div>
  </div>
  <CustomDialog
    ref="uploadDialogRef"
    v-model:visible="visible"
    :title="t('dialog.uploadImageTitle')"
    :submit-func="submitUpload"
    class=""
  >
    <template #content>
      <div class="flex flex-col items-center gap-6 w-full px-12">
        <FileUpload v-if="visible" :limit-type="limitType" @upload-file="uploadFile" />
        <input v-model="fileName" :disabled="imageData === null" type="text" :placeholder="t('placeHolder.imageName')" class="input w-full">
      </div>
    </template>
  </CustomDialog>
</template>

<style scoped>

</style>
