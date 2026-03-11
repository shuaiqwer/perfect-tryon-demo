const fs = require('fs');
const path = require('path');

const features = [
  { id: 'clothes', name: '服装试穿' },
  { id: 'makeup', name: '虚拟试妆' },
  { id: 'pairing', name: '虚拟试搭' },
  { id: 'nail', name: '指甲试色' },
  { id: 'hair_color', name: '发色更改' },
  { id: 'hairstyle', name: '发型更改' },
  { id: 'bag', name: '包款式试戴' },
  { id: 'hat', name: '帽子试戴' },
  { id: 'scarf', name: '围巾试戴' },
  { id: 'shoes', name: '鞋款试穿' },
  { id: 'ring', name: '戒指试戴' },
  { id: 'bracelet', name: '手环试戴' },
  { id: 'watch', name: '手表试戴' },
  { id: 'earring', name: '耳环试戴' },
  { id: 'necklace', name: '项链试戴' }
];

const workspace = 'd:/gitHub/perfect-tryon-demo';

function generatePageTemplate(id, name) {
  return `<template>
  <view class="container">
    <view class="workspace">
      <!-- 左侧：选择面板 -->
      <view class="left-panel">
        <view class="panel-header">
          <text class="panel-title">${name}选项</text>
          <view class="upload-btn" @click="selectItemImage">上传+</view>
        </view>

        <scroll-view class="item-scroll" scroll-y>
          <view class="item-grid">
            <view 
              v-if="customItemPreview" 
              class="item-card custom-card" 
              :class="{ active: activeItemId === 'custom' }"
              @click="activeItemId = 'custom'; activeItemUrl = customItemPreview"
            >
              <image class="card-img" :src="customItemPreview" mode="aspectFill" />
              <text class="card-label">自定义</text>
            </view>

            <view
              v-for="(item, index) in presetItems"
              :key="index"
              class="item-card"
              :class="{ active: activeItemId === String(index) }"
              @click="choosePresetItem(item, index)"
            >
              <image class="card-img" :src="item.imageUrl" mode="aspectFill" />
              <text class="card-label">款式 {{ index + 1 }}</text>
            </view>
          </view>
        </scroll-view>
      </view>

      <!-- 右侧：生成与预览区 -->
      <view class="right-panel">
        <view class="canvas-box">
          <view class="canvas-inner" @click="!personPreview && selectPersonImage()">
            <image v-if="resultImage" class="preview-img" :src="resultImage" mode="aspectFit" />
            <image v-else-if="personPreview" class="preview-img" :src="personPreview" mode="aspectFit" />
            
            <view v-else class="empty-state">
              <view class="icon-plus">+</view>
              <text class="empty-text">点击上传人物正装照</text>
            </view>

            <view class="action-float" v-if="personPreview || resultImage">
              <view class="btn-float" @click.stop="selectPersonImage">重新上传</view>
              <view class="btn-float primary" v-if="resultImage" @click.stop="saveResultImage">保存结果</view>
            </view>
          </view>
        </view>

        <view class="bottom-action">
          <button class="generate-btn" :disabled="isSubmitting || !activeItemUrl || !personPath" @click="handleProcess">
            <text v-if="!isSubmitting">开始处理</text>
            <text v-else>系统处理中...</text>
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

function selectPersonImage() {
  uni.chooseImage({
    count: 1,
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
  uni.showLoading({ title: '处理中' });
  
  setTimeout(() => {
    resultImage.value = personPreview.value; 
    isSubmitting.value = false;
    uni.hideLoading();
    uni.showToast({ title: '处理完成', icon: 'success' });
  }, 1500);
}

function saveResultImage() {
  if (!resultImage.value) return;
  // #ifdef H5
  uni.showToast({ title: '开始下载', icon: 'none' });
  // #endif
}
</script>

<style lang="scss" scoped>
.container {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #F5F5F7;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}

.workspace {
  flex: 1;
  display: flex;
  flex-direction: row; /* 强调：左面板右侧画板 */
  overflow: hidden;
  height: 100vh;
}

/* 左侧面板 */
.left-panel {
  width: 280px; 
  background: #FFFFFF;
  border-right: 1px solid #EAEAEA;
  display: flex;
  flex-direction: column;
}

.panel-header {
  padding: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #F0F0F0;
}

.panel-title {
  font-size: 16px;
  font-weight: 500;
  color: #333333;
}

.upload-btn {
  font-size: 13px;
  color: #666666;
  background: #F0F0F0;
  padding: 6px 12px;
  border-radius: 4px;
  cursor: pointer;
}

.item-scroll {
  flex: 1;
}

.item-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  padding: 16px;
}

.item-card {
  background: #F9F9F9;
  border: 2px solid transparent;
  border-radius: 8px;
  padding: 6px;
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  transition: border-color 0.2s;
}

.item-card.active {
  border-color: #333333;
  background: #FFFFFF;
}

.custom-card {
  border: 2px dashed #CCCCCC;
}

.card-img {
  width: 100%;
  height: 100px;
  border-radius: 4px;
  background: #EEEEEE;
}

.card-label {
  font-size: 12px;
  color: #666666;
  margin-top: 8px;
}

/* 右侧面板 */
.right-panel {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: #F5F5F7;
  padding: 24px;
}

.canvas-box {
  flex: 1;
  background: #FFFFFF;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.canvas-inner {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  cursor: pointer;
}

.preview-img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  color: #999999;
}

.icon-plus {
  font-size: 40px;
  font-weight: 300;
  margin-bottom: 8px;
}

.empty-text {
  font-size: 14px;
}

.action-float {
  position: absolute;
  bottom: 24px;
  display: flex;
  gap: 12px;
}

.btn-float {
  background: rgba(255, 255, 255, 0.9);
  color: #333333;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 13px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  cursor: pointer;
}

.btn-float.primary {
  background: #333333;
  color: #FFFFFF;
}

.bottom-action {
  margin-top: 24px;
}

.generate-btn {
  width: 100%;
  padding: 14px;
  background: #333333;
  color: #FFFFFF;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: opacity 0.2s;
}

.generate-btn:disabled {
  background: #CCCCCC;
  cursor: not-allowed;
}

.generate-btn:active:not(:disabled) {
  opacity: 0.8;
}
</style>
`;
}

function generateIndexTemplate() {
  let ft = features.map(f => `  { id: '${f.id}', name: '${f.name}', path: '/pages/${f.id}/${f.id}' }`).join(',\n');
  return `<template>
  <view class="dashboard">
    <view class="header">
      <text class="title">虚拟服务套件</text>
      <text class="subtitle">请选择相应的功能模块</text>
    </view>
    
    <scroll-view class="scroll-area" scroll-y>
      <view class="grid-container">
        <view
          v-for="feat in featureList"
          :key="feat.id"
          class="grid-item"
          @click="navigate(feat.path)"
        >
          <view class="item-icon-box">
            <text class="item-icon-text">{{ feat.name.substring(0,2) }}</text>
          </view>
          <text class="item-name">{{ feat.name }}</text>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup>
import { ref } from 'vue';

const featureList = ref([
${ft}
]);

function navigate(path) {
  uni.navigateTo({ url: path });
}
</script>

<style lang="scss" scoped>
.dashboard {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #F8F9FA;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}

.header {
  padding: 40px 24px 24px;
  background: #FFFFFF;
  border-bottom: 1px solid #E5E7EB;
}

.title {
  display: block;
  font-size: 24px;
  font-weight: 600;
  color: #111827;
}

.subtitle {
  display: block;
  font-size: 14px;
  color: #6B7280;
  margin-top: 8px;
}

.scroll-area {
  flex: 1;
}

.grid-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  padding: 24px;
}

.grid-item {
  background: #FFFFFF;
  border-radius: 12px;
  padding: 24px 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  box-shadow: 0 2px 4px rgba(0,0,0,0.02);
  border: 1px solid #F3F4F6;
  transition: all 0.2s;
}

.grid-item:active {
  background: #F9FAFB;
  transform: translateY(2px);
}

.item-icon-box {
  width: 48px;
  height: 48px;
  background: #F3F4F6;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 12px;
}

.item-icon-text {
  font-size: 16px;
  color: #4B5563;
  font-weight: 600;
}

.item-name {
  font-size: 14px;
  color: #374151;
  font-weight: 500;
}
</style>
`;
}

async function run() {
  const pagesConfig = {
    pages: [],
    globalStyle: {
      navigationBarTextStyle: "black",
      navigationBarTitleText: "虚拟服务系统",
      navigationBarBackgroundColor: "#FFFFFF",
      backgroundColor: "#F8F9FA"
    },
    easycom: { autoscan: true }
  };

  // 1. Add Index to pages config
  pagesConfig.pages.push({
    path: "pages/index/index",
    style: {
      navigationBarTitleText: "系统导航"
    }
  });

  // 2. Generate Index file
  fs.writeFileSync(path.join(workspace, 'pages/index/index.vue'), generateIndexTemplate());

  // 3. Generate feature pages
  for (const feat of features) {
    const featDir = path.join(workspace, 'pages', feat.id);
    if (!fs.existsSync(featDir)) {
      fs.mkdirSync(featDir, { recursive: true });
    }
    const pc = generatePageTemplate(feat.id, feat.name);
    fs.writeFileSync(path.join(featDir, feat.id + '.vue'), pc);
    
    pagesConfig.pages.push({
      path: 'pages/' + feat.id + '/' + feat.id,
      style: {
        navigationBarTitleText: feat.name
      }
    });
  }

  // 4. Update pages.json
  fs.writeFileSync(path.join(workspace, 'pages.json'), JSON.stringify(pagesConfig, null, 2));
  console.log("SUCCESS!");
}

run();