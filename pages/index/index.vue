<template>
  <view class="dashboard">
    <!-- Header -->
    <view class="header">
      <view class="header-inner">
        <text class="eng-title">ENTERPRISE SYSTEM 2026</text>
        <text class="main-title">企业级虚拟影像运算服务</text>
        <text class="subtitle">采用全栈模块化架构编排的高级工业后台引擎。请指派数据工作流。</text>
      </view>
    </view>
    
    <!-- Workspace Grid -->
    <scroll-view class="scroll-area" scroll-y>
      <view class="grid-container">
        <view
          v-for="feat in featureList"
          :key="feat.id"
          class="bento-card"
          @click="navigate(feat.path)"
        >
          <view class="card-meta">
            <text class="card-eng">{{ feat.eng }}</text>
            <view class="arrow-icon">↗</view>
          </view>
          <view class="card-body">
            <text class="card-name">{{ feat.name }}</text>
          </view>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup>
import { ref } from 'vue';

const featureList = ref([
  { id: 'clothes', name: '服装试穿', path: '/pages/clothes/clothes', eng: 'CLOTHES' },
  { id: 'makeup', name: '虚拟试妆', path: '/pages/makeup/makeup', eng: 'MAKEUP' },
  { id: 'pairing', name: '虚拟试搭', path: '/pages/pairing/pairing', eng: 'PAIRING' },
  { id: 'nail', name: '指甲试色', path: '/pages/nail/nail', eng: 'NAIL' },
  { id: 'hair_color', name: '发色更改', path: '/pages/hair_color/hair_color', eng: 'HAIR COLOR' },
  { id: 'hairstyle', name: '发型更改', path: '/pages/hairstyle/hairstyle', eng: 'HAIRSTYLE' },
  { id: 'bag', name: '包款式试戴', path: '/pages/bag/bag', eng: 'BAG' },
  { id: 'hat', name: '帽子试戴', path: '/pages/hat/hat', eng: 'HAT' },
  { id: 'scarf', name: '围巾试戴', path: '/pages/scarf/scarf', eng: 'SCARF' },
  { id: 'shoes', name: '鞋款试穿', path: '/pages/shoes/shoes', eng: 'SHOES' },
  { id: 'ring', name: '戒指试戴', path: '/pages/ring/ring', eng: 'RING' },
  { id: 'bracelet', name: '手环试戴', path: '/pages/bracelet/bracelet', eng: 'BRACELET' },
  { id: 'watch', name: '手表试戴', path: '/pages/watch/watch', eng: 'WATCH' },
  { id: 'earring', name: '耳环试戴', path: '/pages/earring/earring', eng: 'EARRING' },
  { id: 'necklace', name: '项链试戴', path: '/pages/necklace/necklace', eng: 'NECKLACE' }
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
  background-color: #F8F8F9; /* 苹果级浅灰 */
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
}

.header {
  padding: 80px 60px 40px;
}

.header-inner {
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
}

.eng-title {
  display: block;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 2.5px;
  color: #86868B;
  margin-bottom: 16px;
}

.main-title {
  display: block;
  font-size: 38px;
  font-weight: 700;
  letter-spacing: -0.8px;
  color: #1D1D1F;
  margin-bottom: 14px;
}

.subtitle {
  display: block;
  font-size: 15px;
  font-weight: 400;
  color: #86868B;
  letter-spacing: 0.5px;
}

.scroll-area {
  flex: 1;
}

.grid-container {
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 24px;
  padding: 0 60px 80px;
  box-sizing: border-box;
}

/* Premium Apple Bento Card Style */
.bento-card {
  background: #FFFFFF;
  border-radius: 20px;
  padding: 28px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 150px;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(0,0,0,0.02), 0 0 0 0.5px rgba(0,0,0,0.04);
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  box-sizing: border-box;
}

.bento-card:hover {
  box-shadow: 0 20px 40px rgba(0,0,0,0.06), 0 0 0 0.5px rgba(0,0,0,0.04);
  transform: translateY(-4px);
}

.bento-card:active {
  transform: translateY(0) scale(0.97);
}

.card-meta {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.card-eng {
  font-size: 10px;
  font-weight: 700;
  color: #A1A1A6;
  letter-spacing: 1.5px;
}

.arrow-icon {
  font-size: 18px;
  color: #D2D2D7;
  font-weight: 300;
  transition: color 0.3s, transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.bento-card:hover .arrow-icon {
  color: #1D1D1F;
  transform: translate(3px, -3px);
}

.card-body {
  display: flex;
  align-items: flex-end;
}

.card-name {
  font-size: 19px;
  font-weight: 600;
  color: #1D1D1F;
  letter-spacing: -0.3px;
}
</style>
