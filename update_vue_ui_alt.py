import re

with open(r'd:\gitHub\perfect-tryon-demo\pages\index\index.vue', 'r', encoding='utf-8') as f:
    content = f.read()

template_code = """<template>
  <view class="page">
    <!-- Header -->
    <view class="header-glass">
      <view class="hero-header">
        <text class="hero-title">AI 魔法屋</text>
        <text class="hero-subtitle">一键解锁百变造型</text>
      </view>

      <!-- Feature Tabs Nav -->
      <scroll-view class="feature-tabs" scroll-x :show-scrollbar="false">
        <view class="feature-tab-list">
          <view
            v-for="feat in featureList"
            :key="feat.id"
            class="feature-tab-item"
            :class="{'active-feat': activeFeature === feat.id}"
            @click="activeFeature = feat.id"
          >
            <view class="icon-wrapper"><text class="feat-icon">{{ feat.icon }}</text></view>
            <text class="feat-name">{{ feat.name }}</text>
            <view class="active-indicator" v-if="activeFeature === feat.id"></view>
          </view>
        </view>
      </scroll-view>
    </view>

    <!-- Main Workspace -->
    <view class="workspace-mobile">
      
      <!-- Top/Center Canvas -->
      <view class="canvas-container">
        <view class="canvas-inner" @click="!personPreview && selectPersonImage()">
          <image v-if="resultImage" class="model-image result-zoom" :src="resultImage" mode="aspectFit" />
          <image v-else-if="personPreview" class="model-image" :src="personPreview" mode="aspectFit" />
          
          <view v-else class="empty-state">
            <view class="camera-icon"></view>
            <text class="empty-text">点击上传人物照</text>
            <text class="empty-subtext">支持正面全身/半身清晰照</text>
          </view>

          <!-- Floating Tools -->
          <view class="floating-tools" v-if="personPreview || resultImage">
            <view class="glass-btn" @click.stop="selectPersonImage">
              <text>↻ 更换照片</text>
            </view>
            <view class="glass-btn primary" v-if="resultImage" @click.stop="saveResultImage">
              <text>↓ 保存到相册</text>
            </view>
          </view>
        </view>
      </view>

      <!-- Bottom Panel -->
      <view class="bottom-panel">
        <view class="panel-header">
          <view class="panel-title">
            <text class="title-text">选择款式</text>
          </view>
          <view class="upload-btn" @click="selectGarmentImage">
            <text>+ 自带图片</text>
          </view>
        </view>

        <view class="category-pills" v-if="activeFeature === 'clothes'">
          <view class="pill" :class="{ active: selectedCategory === 'full_body' }" @click="selectedCategory = 'full_body'">全身</view>
          <view class="pill" :class="{ active: selectedCategory === 'upper_body' }" @click="selectedCategory = 'upper_body'">上半身</view>
          <view class="pill" :class="{ active: selectedCategory === 'lower_body' }" @click="selectedCategory = 'lower_body'">下半身</view>
        </view>

        <scroll-view class="item-scroll" scroll-x :show-scrollbar="false">
          <view class="item-grid">
            <view 
              v-if="customGarmentPreview" 
              class="item-card custom-card" 
              :class="{ active: activeGarmentId === 'custom-upload' }"
              @click="activeGarmentId = 'custom-upload'; activeGarmentUrl = customGarmentPreview"
            >
              <image class="item-image" :src="customGarmentPreview" mode="aspectFill" />
            </view>

            <view
              v-for="item in garments"
              :key="item.id"
              class="item-card"
              :class="{ active: activeGarmentId === item.id }"
              @click="choosePresetGarment(item)"
            >
              <image class="item-image" :src="item.imageUrl" mode="aspectFill" />
            </view>
          </view>
        </scroll-view>

        <!-- Generate Button -->
        <view class="action-footer">
          <button class="generate-btn" :class="{'is-loading': isSubmitting}" :disabled="isSubmitting || !activeGarmentUrl || !personPath" @click="handleTryOn">
            <text v-if="!isSubmitting" class="btn-text">一键生成 🪄</text>
            <view v-else class="loading-state">
              <view class="spinner"></view>
              <text>AI 正在施展魔法...</text>
            </view>
          </button>
        </view>
      </view>

    </view>
  </view>
</template>"""

content = re.sub(
    r'<template>.*?</template>',
    template_code,
    content,
    flags=re.DOTALL
)

style_code = """<style lang="scss">
.page {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #F7F8FA; /* More neutral, elegant background */
  overflow: hidden;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
}

/* Header Glassmorphism */
.header-glass {
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(10px);
  padding-top: env(safe-area-inset-top);
  border-bottom: 1px solid rgba(0,0,0,0.05);
  z-index: 100;
}

.hero-header {
  padding: 20rpx 32rpx;
}

.hero-title {
  display: block;
  font-size: 44rpx;
  font-weight: 800;
  color: #1A1A1A;
}

.hero-subtitle {
  display: block;
  font-size: 24rpx;
  color: #8C8C8C;
  margin-top: 6rpx;
}

/* Horizontal Feature Tabs */
.feature-tabs {
  width: 100%;
  padding: 10rpx 0 20rpx 0;
  white-space: nowrap;
}

.feature-tab-list {
  display: inline-flex;
  padding: 0 32rpx;
  gap: 32rpx;
}

.feature-tab-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  opacity: 0.6;
}

.feature-tab-item.active-feat {
  opacity: 1;
  transform: scale(1.05);
}

.icon-wrapper {
  width: 96rpx;
  height: 96rpx;
  border-radius: 32rpx;
  background: #FFFFFF;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4rpx 16rpx rgba(0,0,0,0.04);
  margin-bottom: 12rpx;
  transition: all 0.3s;
}

.active-feat .icon-wrapper {
  background: #1A1A1A;
  box-shadow: 0 8rpx 24rpx rgba(0,0,0,0.15);
}

.feat-icon {
  font-size: 40rpx;
}

.feat-name {
  font-size: 22rpx;
  color: #1A1A1A;
  font-weight: 600;
}

.active-indicator {
  position: absolute;
  bottom: -16rpx;
  width: 12rpx;
  height: 12rpx;
  border-radius: 50%;
  background: #1A1A1A;
}

/* Mobile Workspace Layout */
.workspace-mobile {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  position: relative;
}

/* Canvas Area */
.canvas-container {
  flex: 1;
  padding: 24rpx;
  display: flex;
  flex-direction: column;
  margin-bottom: 20rpx;
}

.canvas-inner {
  flex: 1;
  border-radius: 40rpx;
  background: #E8EAEF;
  border: 4rpx dashed #D1D5DB;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  position: relative;
  transition: border-color 0.3s;
}

.canvas-inner:active {
  border-color: #9CA3AF;
}

.model-image {
  width: 100%;
  height: 100%;
  display: block;
}

.result-zoom {
  transform: scale(1.0);
  animation: subtleZoom 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
}

@keyframes subtleZoom {
  0% { transform: scale(0.95); opacity: 0; }
  100% { transform: scale(1.0); opacity: 1; }
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.camera-icon {
  width: 96rpx;
  height: 96rpx;
  background: #FFFFFF;
  border-radius: 50%;
  box-shadow: 0 8rpx 32rpx rgba(0,0,0,0.08);
  margin-bottom: 24rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}
.camera-icon::after {
  content: '+';
  font-size: 48rpx;
  color: #1A1A1A;
  font-weight: 300;
}

.empty-text {
  font-size: 32rpx;
  color: #4B5563;
  font-weight: 600;
  margin-bottom: 8rpx;
}

.empty-subtext {
  font-size: 24rpx;
  color: #9CA3AF;
}

/* Floating Tools */
.floating-tools {
  position: absolute;
  bottom: 32rpx;
  display: flex;
  gap: 20rpx;
  justify-content: center;
  width: 100%;
}

.glass-btn {
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(12px);
  color: #1A1A1A;
  padding: 16rpx 32rpx;
  border-radius: 40rpx;
  font-size: 24rpx;
  font-weight: 600;
  box-shadow: 0 8rpx 24rpx rgba(0,0,0,0.08);
}

.glass-btn.primary {
  background: #1A1A1A;
  color: #FFFFFF;
}

/* Bottom Panel */
.bottom-panel {
  background: #FFFFFF;
  border-radius: 48rpx 48rpx 0 0;
  padding: 32rpx 24rpx calc(env(safe-area-inset-bottom) + 32rpx);
  box-shadow: 0 -8rpx 48rpx rgba(0,0,0,0.06);
  z-index: 20;
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24rpx;
  padding: 0 8rpx;
}

.title-text {
  font-size: 32rpx;
  font-weight: 700;
  color: #1A1A1A;
}

.upload-btn {
  background: #F3F4F6;
  color: #4B5563;
  padding: 10rpx 24rpx;
  border-radius: 30rpx;
  font-size: 24rpx;
  font-weight: 600;
  transition: all 0.2s;
}
.upload-btn:active {
  background: #E5E7EB;
}

/* Category Pills */
.category-pills {
  display: flex;
  gap: 16rpx;
  margin-bottom: 24rpx;
  padding: 0 8rpx;
}

.pill {
  padding: 12rpx 32rpx;
  border-radius: 32rpx;
  background: #F3F4F6;
  color: #6B7280;
  font-size: 24rpx;
  font-weight: 600;
  transition: all 0.3s;
}

.pill.active {
  background: #1A1A1A;
  color: #FFFFFF;
}

/* Horizontal Item Scroll */
.item-scroll {
  width: 100%;
  white-space: nowrap;
  margin-bottom: 32rpx;
}

.item-grid {
  display: inline-flex;
  gap: 20rpx;
  padding: 4rpx 8rpx;
}

.item-card {
  width: 140rpx;
  height: 140rpx;
  border-radius: 24rpx;
  background: #F9FAFB;
  border: 4rpx solid transparent;
  overflow: hidden;
  transition: all 0.2s;
  flex-shrink: 0;
}

.item-card.active {
  border-color: #1A1A1A;
  transform: translateY(-4rpx);
  box-shadow: 0 8rpx 24rpx rgba(0,0,0,0.1);
}

.custom-card {
  border: 4rpx dashed #D1D5DB;
  display: flex;
  align-items: center;
  justify-content: center;
}

.item-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Generate Button */
.action-footer {
  padding: 0 8rpx;
}

.generate-btn {
  width: 100%;
  background: #1A1A1A;
  color: #FFFFFF;
  border-radius: 32rpx;
  height: 96rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32rpx;
  font-weight: 700;
  box-shadow: 0 12rpx 32rpx rgba(26,26,26,0.2);
  transition: all 0.3s;
  border: none;
}

.generate-btn::after {
  display: none;
}

.generate-btn:disabled {
  background: #D1D5DB;
  box-shadow: none;
  color: #9CA3AF;
}

.generate-btn:active:not(:disabled) {
  transform: scale(0.98);
}

.loading-state {
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.spinner {
  width: 32rpx;
  height: 32rpx;
  border: 4rpx solid rgba(255,255,255,0.3);
  border-top-color: #FFFFFF;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>"""

content = re.sub(
    r'<style lang="scss">.*?</style>',
    style_code,
    content,
    flags=re.DOTALL
)

with open(r'd:\gitHub\perfect-tryon-demo\pages\index\index.vue', 'w', encoding='utf-8') as f:
    f.write(content)
