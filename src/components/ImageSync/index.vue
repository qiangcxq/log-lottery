<script setup lang='ts'>
import type { IImage } from '@/types/storeType'
import { onMounted, ref } from 'vue'
import { getStoreItemUrl, imageDbStore } from '@/utils/localforage'

interface IProps {
    imgItem: IImage
}
const props = defineProps<IProps>()

const imgUrl = ref('')

onMounted(async () => {
    imgUrl.value = await getStoreItemUrl(imageDbStore, props.imgItem)
})
</script>

<template>
  <img :src="imgUrl" alt="Image" class="object-cover h-full rounded-xl">
</template>

<style lang='scss' scoped>

</style>
