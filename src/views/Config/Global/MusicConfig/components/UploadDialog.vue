<script setup lang='ts'>
import { v4 as uuidv4 } from 'uuid'
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import CustomDialog from '@/components/Dialog/index.vue'
import FileUpload from '@/components/FileUpload/index.vue'
import { useUploadDialog } from '@/hooks/useUploadDialog'
import useStore from '@/store'
import { audioDbStore, iterateStore } from '@/utils/localforage'
import { notify } from '@/utils/toast'

const { t } = useI18n()
const limitType = ref('audio/*')
const visible = defineModel('visible', {
    type: Boolean,
    required: true,
})
const globalConfig = useStore().globalConfig
const { uploadDialogRef, fileData: audioData, fileName, uploadFile } = useUploadDialog({
    visible,
    acceptType: /audio*/,
    onInvalidType: () => notify.error(t('error.notAudioFile')),
})

function getAudioDbStore() {
    iterateStore(audioDbStore, (value, key) => {
        globalConfig.addMusic({
            id: key,
            name: value.fileName,
            url: 'Storage',
        })
    })
}
function submitUpload() {
    if (audioData.value) {
        const { data, fileName } = audioData.value
        const uniqueId = uuidv4()
        audioDbStore.setItem(uniqueId, {
            data,
            fileName,
        })
            .then(() => {
                notify.success(t('error.uploadSuccess'))
                getAudioDbStore()
            })
            .catch(() => {
                notify.error(t('error.uploadFail'))
            })
    }
}
</script>

<template>
  <CustomDialog
    ref="uploadDialogRef"
    v-model:visible="visible"
    :title="t('dialog.uploadAudioTitle')"
    :submit-func="submitUpload"
    class=""
  >
    <template #content>
      <div class="flex flex-col items-center gap-6 w-full px-12">
        <FileUpload v-if="visible" :limit-type="limitType" @upload-file="uploadFile" />
        <input v-model="fileName" :disabled="audioData === null" type="text" class="input w-full">
      </div>
    </template>
  </CustomDialog>
</template>

<style scoped>

</style>
