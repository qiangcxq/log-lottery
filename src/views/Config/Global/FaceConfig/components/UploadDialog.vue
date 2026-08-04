<script setup lang='ts'>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import CustomDialog from '@/components/Dialog/index.vue'
import FileUpload from '@/components/FileUpload/index.vue'
import { useUploadDialog } from '@/hooks/useUploadDialog'
import { notify } from '@/utils/toast'

interface Props {
    importAllConfigData: (data: any) => void
}

const props = defineProps<Props>()
const limitType = ref('application/json')
const visible = defineModel('visible', {
    type: Boolean,
    required: true,
})
const { t } = useI18n()
const { uploadDialogRef, fileData: jsonFileData, uploadFile } = useUploadDialog({
    visible,
    acceptType: /application\/json/,
    onInvalidType: () => notify.error(t('error.notJsonFile')),
})

function submitUpload() {
    if (jsonFileData.value) {
    // 把文件转化为json数据
        const jsonData = jsonFileData.value.data
        props.importAllConfigData(jsonData)
    }
}
</script>

<template>
  <CustomDialog
    ref="uploadDialogRef"
    v-model:visible="visible"
    :title="t('dialog.uploadFileTitle')"
    :submit-func="submitUpload"
    class=""
  >
    <template #content>
      <div class="flex flex-col items-center gap-6 w-full px-12">
        <FileUpload v-if="visible" :limit-type="limitType" mode="json" @upload-file="uploadFile" />
      </div>
    </template>
  </CustomDialog>
</template>

<style scoped>

</style>
