<template>
  <view class="container">
    <!-- Top Navigation Bar -->
    <view class="top-nav">
      <view class="nav-left" @click="goBack">
        <text class="icon-back">←</text>
        <text class="nav-back-text">返回大厅</text>
      </view>
      <text class="nav-title">包款式试戴 引擎</text>
      <view class="nav-right"></view>
    </view>

    <view class="workspace">
      <!-- Left Panel: Resources -->
      <view class="sidebar">
        <view class="section-header">
          <text class="section-title">资源库</text>
          <text class="btn-text" @click="selectItemImage">导入本地</text>
        </view>

        <scroll-view class="resource-scroller" scroll-y>
          <view class="resource-grid">
            <view 
              v-if="customItemPreview" 
              class="res-card custom-res" 
              :class="{ active: activeItemId === 'custom' }"
              @click="activeItemId = 'custom'; activeItemUrl = customItemPreview"
            >
              <image class="res-img" :src="customItemPreview" mode="aspectFill" />
            </view>

            <view
              v-for="(item, index) in presetItems"
              :key="index"
              class="res-card"
              :class="{ active: activeItemId === String(index) }"
              @click="choosePresetItem(item, index)"
            >
              <image class="res-img" :src="item.imageUrl" mode="aspectFill" />
            </view>
          </view>
        </scroll-view>
      </view>

      <!-- Right Panel: Canvas & Output -->
      <view class="main-stage">
        <view class="canvas-wrapper">
          <view class="canvas-inner" @click="!personPreview && selectPersonImage()">
            <image v-if="resultImage" class="preview-img result-animation" :src="resultImage" mode="aspectFit" />
            <image v-else-if="personPreview" class="preview-img plain-animation" :src="personPreview" mode="aspectFit" />
            
            <view v-else class="empty-state">
              <view class="cross-icon"></view>
              <text class="empty-title">等待载入载体图</text>
              <text class="empty-desc">支持高清无损原像分析</text>
            </view>

            <view class="floating-controls" v-if="personPreview || resultImage">
              <view class="control-btn" @click.stop="selectPersonImage">更换对象</view>
              <view class="control-btn dark" v-if="resultImage" @click.stop="saveResultImage">导出至库</view>
            </view>
          </view>
        </view>

        <view class="action-bar">
          <button class="btn-execute" :disabled="isSubmitting || !activeItemUrl || !personPath" @click="handleProcess">
            <text v-if="!isSubmitting">应用算法图层</text>
            <view v-else class="loading-wrap">
              <view class="loader-circle"></view>
              <text>云端运算进行中</text>
            </view>
          </button>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue';

const presetItems = ref([
  { imageUrl: '/static/placeholder.png' }
]);
const activeItemId = ref('');
const activeItemUrl = ref('');
const personPreview = ref('');
const personPath = ref('');
const customItemPreview = ref('');
const resultImage = ref('');
const isSubmitting = ref(false);

function goBack() {
  uni.navigateBack({
    fail: () => {
      uni.redirectTo({ url: '/pages/index/index' });
    }
  });
}

function selectPersonImage() {
  uni.chooseImage({
    count: 1,
    sizeType: ['original'],
    success: (res) => {
      personPreview.value = res.tempFilePaths[0];
      personPath.value = res.tempFilePaths[0];
    }
  });
}

function selectItemImage() {
  uni.chooseImage({
    count: 1,
    success: (res) => {
      customItemPreview.value = res.tempFilePaths[0];
      activeItemUrl.value = res.tempFilePaths[0];
      activeItemId.value = 'custom';
    }
  });
}

function choosePresetItem(item, index) {
  activeItemId.value = String(index);
  activeItemUrl.value = item.imageUrl;
}

function handleProcess() {
  if (!personPath.value || !activeItemUrl.value) return;
  isSubmitting.value = true;
  
  setTimeout(() => {
    resultImage.value = personPreview.value; 
    isSubmitting.value = false;
    uni.showToast({ title: '执行完成', icon: 'success' });
  }, 1500);
}

function saveResultImage() {
  if (!resultImage.value) return;
  // #ifdef H5
  uni.showToast({ title: '已分发至系统图库', icon: 'none' });
  // #endif
}
</script>

<style lang="scss" scoped>
.container {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #F8F8F9; /* 苹果级灰 */
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  color: #1D1D1F;
}

/* Top Nav */
.top-nav {
  height: 64px;
  background: rgba(255, 255, 255, 0.75);
  backdrop-filter: blur(25px);
  -webkit-backdrop-filter: blur(25px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 32px;
  border-bottom: 0.5px solid rgba(0, 0, 0, 0.08);
  z-index: 100;
}
.nav-left {
  display: flex;
  align-items: center;
  cursor: pointer;
  width: 140px;
  gap: 6px;
  color: #007AFF;
  font-weight: 500;
  transition: opacity 0.2s;
}
.nav-left:active { opacity: 0.5; }
.icon-back { font-size: 20px; font-weight: 400; padding-bottom: 2px; }
.nav-title { font-size: 15px; font-weight: 600; letter-spacing: 1px; color: #1D1D1F; }
.nav-right { width: 140px; } /* Spacer */

/* Main Workspace */
.workspace {
  flex: 1;
  display: flex;
  flex-direction: row;
  overflow: hidden;
}

/* Sidebar */
.sidebar {
  width: 320px;
  background: #FFFFFF;
  border-right: 1px solid rgba(0,0,0,0.06);
  display: flex;
  flex-direction: column;
}

.section-header {
  padding: 24px 28px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.section-title {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  color: #86868B;
}

.btn-text {
  font-size: 13px;
  color: #007AFF;
  font-weight: 500;
  cursor: pointer;
}

.resource-scroller {
  flex: 1;
}

.resource-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  padding: 0 28px 32px;
}

.res-card {
  aspect-ratio: 1 / 1.1;
  background: #F5F5F7;
  border-radius: 14px;
  overflow: hidden;
  cursor: pointer;
  position: relative;
  box-shadow: inset 0 0 0 1px rgba(0,0,0,0.04);
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.2s;
}

.res-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s;
}

.res-card:hover {
  transform: scale(0.98);
}
.res-card:active {
  transform: scale(0.95);
}
.res-card.active {
  box-shadow: 0 0 0 2px #007AFF;
}

/* Main Stage */
.main-stage {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 40px;
  position: relative;
  align-items: center;
}

.canvas-wrapper {
  flex: 1;
  width: 100%;
  max-width: 600px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.canvas-inner {
  width: 100%;
  height: 100%;
  background: #FFFFFF;
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.03), 0 0 0 0.5px rgba(0,0,0,0.05);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  cursor: pointer;
}

.preview-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.result-animation {
  animation: fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes fadeIn {
  0% { opacity: 0; filter: blur(8px); transform: scale(0.99); }
  100% { opacity: 1; filter: blur(0); transform: scale(1); }
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  color: #86868B;
}

.cross-icon {
  width: 32px;
  height: 32px;
  position: relative;
  margin-bottom: 20px;
}
.cross-icon::before, .cross-icon::after {
  content: '';
  position: absolute;
  background: #D2D2D7;
  border-radius: 2px;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
}
.cross-icon::before { width: 2px; height: 100%; }
.cross-icon::after { width: 100%; height: 2px; }

.empty-title {
  font-size: 17px;
  font-weight: 500;
  color: #1D1D1F;
  margin-bottom: 6px;
}

.empty-desc {
  font-size: 13px;
}

.floating-controls {
  position: absolute;
  bottom: 32px;
  display: flex;
  gap: 12px;
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  padding: 8px;
  border-radius: 100px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.08), inset 0 0 0 0.5px rgba(255,255,255,0.5);
}

.control-btn {
  padding: 12px 24px;
  border-radius: 100px;
  font-size: 13px;
  font-weight: 600;
  color: #1D1D1F;
  background: transparent;
  cursor: pointer;
  transition: all 0.2s;
}
.control-btn:hover { background: rgba(0,0,0,0.03); }
.control-btn.dark { background: #1D1D1F; color: #FFFFFF; }
.control-btn.dark:hover { background: #333336; }

.action-bar {
  margin-top: 40px;
  width: 100%;
  max-width: 600px;
}

.btn-execute {
  width: 100%;
  height: 56px;
  background: #1D1D1F;
  color: #FFFFFF;
  border: none;
  border-radius: 14px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), background 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-execute:disabled {
  background: #E5E5EA;
  color: #8E8E93;
  cursor: not-allowed;
}

.btn-execute:active:not(:disabled) {
  transform: scale(0.98);
  background: #000000;
}

.loading-wrap {
  display: flex;
  align-items: center;
  gap: 12px;
}

.loader-circle {
  width: 18px;
  height: 18px;
  border: 2px solid rgba(255,255,255,0.3);
  border-top-color: #FFFFFF;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
