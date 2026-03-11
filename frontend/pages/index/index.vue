<template>
  <view class="page">
    <view class="hero-card">
      <text class="hero-eyebrow">Virtual Styling</text>
      <text class="hero-title">AI试衣间</text>
      <text class="hero-subtitle">体验前沿的AI虚拟试穿技术。上传全身照，选择心仪款式，即可实时浏览专属穿搭大片。</text>
    </view>

    <view class="workspace-card">
      <view class="panel panel-left">
        <view class="panel-header">
          <text class="panel-title">01 / 上传人物</text>
          <button class="ghost-button" @click="selectPersonImage">选择照片</button>
        </view>
        <view class="image-stage" @click="selectPersonImage">
          <image v-if="personPreview" class="stage-image" :src="personPreview" mode="aspectFill" />
          <view v-else class="placeholder-card">
            <text class="placeholder-title">上传全身照</text>
            <text class="placeholder-text">建议光线充足、人物完整入镜</text>
          </view>
        </view>
      </view>

      <view class="panel panel-right">
        <view class="panel-header">
          <text class="panel-title">02 / 选择款式</text>
          <button class="ghost-button" @click="selectGarmentImage">上传服装</button>
        </view>
        <view class="garment-grid">
          <view
            v-for="item in garments"
            :key="item.id"
            class="garment-card"
            :class="{ active: activeGarmentId === item.id }"
            @click="choosePresetGarment(item)"
          >
            <image class="garment-image" :src="item.imageUrl" mode="aspectFill" />
            <text class="garment-name">{{ item.name }}</text>
          </view>
        </view>
        <view v-if="customGarmentPreview" class="custom-garment-box">
          <text class="custom-garment-label">已选择自定义服装</text>
          <image class="custom-garment-image" :src="customGarmentPreview" mode="aspectFit" />
        </view>
      </view>
    </view>

    <button class="primary-button" :disabled="isSubmitting" @click="handleTryOn">
      {{ isSubmitting ? '试穿生成中...' : '开始试穿' }}
    </button>

    <view class="result-card">
      <view class="panel-header">
        <text class="panel-title">03 / 试穿大片</text>
        <button v-if="resultImage" class="ghost-button" @click="saveResultImage">保存相册</button>
      </view>
      <view class="result-stage">
        <image v-if="resultImage" class="result-image" :src="resultImage" mode="widthFix" />
        <view v-else class="placeholder-card result-placeholder">
          <text class="placeholder-title">结果图会显示在这里</text>
          <text class="placeholder-text">点击开始试穿后，等待后端返回生成图</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { submitTryOn } from '../../services/tryon'
import { apiConfig } from '../../utils/config'

const garments = ref(apiConfig.presetGarments)
const activeGarmentId = ref(apiConfig.presetGarments[0]?.id || '')
const activeGarmentUrl = ref(apiConfig.presetGarments[0]?.imageUrl || '')
const personPreview = ref('')
const personPath = ref('')
const personFile = ref(null)
const customGarmentPreview = ref('')
const customGarmentPath = ref('')
const customGarmentFile = ref(null)
const resultImage = ref('')
const isSubmitting = ref(false)

function normalizeBrowserFile(tempFile) {
  return tempFile?.file || tempFile || null
}

function showError(message) {
  uni.showToast({
    title: message,
    icon: 'none'
  })
}

function chooseImage() {
  return new Promise((resolve, reject) => {
    uni.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => resolve(res),
      fail: () => reject(new Error('图片选择已取消'))
    })
  })
}

async function selectPersonImage() {
  try {
    const res = await chooseImage()
    personPreview.value = res.tempFilePaths[0]
    personPath.value = res.tempFilePaths[0]
    personFile.value = normalizeBrowserFile(res.tempFiles?.[0])
  } catch (error) {
    if (error.message !== '图片选择已取消') {
      showError(error.message)
    }
  }
}

async function selectGarmentImage() {
  try {
    const res = await chooseImage()
    activeGarmentId.value = 'custom-upload'
    customGarmentPreview.value = res.tempFilePaths[0]
    customGarmentPath.value = res.tempFilePaths[0]
    customGarmentFile.value = normalizeBrowserFile(res.tempFiles?.[0])
    activeGarmentUrl.value = res.tempFilePaths[0]
  } catch (error) {
    if (error.message !== '图片选择已取消') {
      showError(error.message)
    }
  }
}

function choosePresetGarment(item) {
  activeGarmentId.value = item.id
  activeGarmentUrl.value = item.imageUrl
  customGarmentPreview.value = ''
  customGarmentPath.value = ''
  customGarmentFile.value = null
}

async function handleTryOn() {
  if (!personPath.value) {
    showError('请先上传用户照片')
    return
  }

  if (!activeGarmentUrl.value) {
    showError('请选择一件服装')
    return
  }

  isSubmitting.value = true
  resultImage.value = ''
  uni.showLoading({ title: '正在生成...' })

  try {
    const payload = {
      personPath: personPath.value,
      personFile: personFile.value,
      garmentUrl: activeGarmentUrl.value
    }

    if (customGarmentPath.value) {
      payload.garmentUrl = customGarmentFile.value || customGarmentPath.value
    }

    const response = await submitTryOn(payload)
    resultImage.value = response.data.imageUrl
    uni.showToast({ title: '试穿完成', icon: 'success' })
  } catch (error) {
    showError(error.message || '试穿失败')
  } finally {
    isSubmitting.value = false
    uni.hideLoading()
  }
}

function saveNetworkImage(url) {
  return new Promise((resolve, reject) => {
    uni.downloadFile({
      url,
      success: (res) => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(res.tempFilePath)
          return
        }

        reject(new Error('下载结果图失败'))
      },
      fail: () => reject(new Error('下载结果图失败'))
    })
  })
}

async function saveResultImage() {
  if (!resultImage.value) {
    return
  }

  // #ifdef H5
  const link = document.createElement('a')
  link.href = resultImage.value
  link.download = 'ai-tryon-result.png'
  link.click()
  uni.showToast({ title: '已开始下载', icon: 'none' })
  return
  // #endif

  try {
    const tempFilePath = await saveNetworkImage(resultImage.value)
    await new Promise((resolve, reject) => {
      uni.saveImageToPhotosAlbum({
        filePath: tempFilePath,
        success: resolve,
        fail: () => reject(new Error('保存失败，请检查相册权限'))
      })
    })
    uni.showToast({ title: '已保存到相册', icon: 'success' })
  } catch (error) {
    showError(error.message)
  }
}
</script>

<style lang="scss">
.page {
  padding: 32rpx;
}

.hero-card,
.workspace-card,
.result-card {
  background: var(--panel-bg);
  border: 1px solid rgba(0, 0, 0, 0.04);
  border-radius: 36rpx;
  box-shadow: 0 16rpx 48rpx rgba(0, 0, 0, 0.03);
  backdrop-filter: blur(24rpx);
}

.hero-card {
  padding: 40rpx;
  margin-bottom: 32rpx;
}

.hero-eyebrow {
  display: inline-flex;
  padding: 8rpx 20rpx;
  border-radius: 6rpx;
  background: rgba(211, 185, 149, 0.15);
  color: #8C6A3F;
  font-size: 20rpx;
  letter-spacing: 4rpx;
  text-transform: uppercase;
  font-weight: 600;
}

.hero-title {
  display: block;
  margin-top: 24rpx;
  font-size: 52rpx;
  font-weight: 800;
  color: #121212;
  letter-spacing: 1rpx;
}

.hero-subtitle {
  display: block;
  margin-top: 16rpx;
  font-size: 28rpx;
  line-height: 1.6;
  color: var(--text-muted);
}

.workspace-card {
  display: flex;
  flex-direction: column;
  gap: 24rpx;
  padding: 24rpx;
}

.panel {
  padding: 24rpx;
  background: rgba(249, 248, 246, 0.8);
  border: 1px solid rgba(0, 0, 0, 0.02);
  border-radius: 28rpx;
}

.panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16rpx;
  margin-bottom: 24rpx;
}

.panel-title {
  font-size: 30rpx;
  font-weight: 700;
  color: var(--text-primary);
}

.ghost-button,
.primary-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
}

.ghost-button {
  margin: 0;
  padding: 0 28rpx;
  height: 64rpx;
  border-radius: 12rpx;
  background: #EBEAE5;
  color: #121212;
  font-size: 24rpx;
  font-weight: 500;
  transition: all 0.2s ease;
}

.ghost-button:active {
  background: #E0DFDA;
}

.ghost-button::after,
.primary-button::after {
  border: none;
}

.image-stage,
.result-stage {
  min-height: 520rpx;
  border-radius: 20rpx;
  border: 1px dashed rgba(211, 185, 149, 0.6);
  background: #F9F8F6;
  overflow: hidden;
}

.stage-image,
.result-image {
  width: 100%;
  height: 100%;
}

.placeholder-card {
  min-height: 520rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24rpx;
  text-align: center;
}

.placeholder-title {
  font-size: 34rpx;
  font-weight: 600;
  color: #334155;
}

.placeholder-text {
  margin-top: 12rpx;
  font-size: 26rpx;
  color: #6b7280;
}

.garment-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20rpx;
}

.garment-card {
  padding: 16rpx;
  border-radius: 20rpx;
  background: #FFFFFF;
  border: 1px solid rgba(0, 0, 0, 0.03);
  transition: all 0.2s ease;
}

.garment-card.active {
  border-color: #1B1B1C;
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.05);
}

.garment-image {
  width: 100%;
  height: 220rpx;
  border-radius: 12rpx;
  background: #F9F8F6;
}

.garment-name {
  display: block;
  margin-top: 16rpx;
  text-align: center;
  font-size: 24rpx;
  font-weight: 500;
  color: var(--text-primary);
  letter-spacing: 1rpx;
}

.custom-garment-box {
  margin-top: 24rpx;
  padding: 24rpx;
  border-radius: 20rpx;
  background: #FFFFFF;
  border: 1px solid rgba(0, 0, 0, 0.03);
}

.custom-garment-label {
  display: block;
  margin-bottom: 16rpx;
  font-size: 24rpx;
  color: var(--text-muted);
  font-weight: 500;
}

.custom-garment-image {
  width: 100%;
  height: 240rpx;
  border-radius: 12rpx;
}

.primary-button {
  height: 96rpx;
  margin: 32rpx 0;
  border-radius: 12rpx;
  background: #1B1B1C;
  color: #FFFFFF;
  font-size: 30rpx;
  font-weight: 600;
  letter-spacing: 2rpx;
  box-shadow: 0 12rpx 32rpx rgba(27, 27, 28, 0.25);
  transition: opacity 0.2s ease;
}

.primary-button:active {
  opacity: 0.9;
}

.primary-button[disabled] {
  opacity: 0.5;
  background: #A09F9C;
  box-shadow: none;
}

.result-card {
  padding: 32rpx;
}

.result-placeholder {
  min-height: 480rpx;
}

@media screen and (min-width: 960px) {
  .page {
    max-width: 1280px;
    margin: 0 auto;
    padding: 36rpx;
  }

  .workspace-card {
    display: grid;
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  }

  .panel {
    min-height: 100%;
  }
}
</style>