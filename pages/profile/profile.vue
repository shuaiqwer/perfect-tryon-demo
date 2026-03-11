<template>
  <view class="container">
    <!-- Header Area -->
    <view class="header-section">
      <view class="user-info">
        <image class="avatar" src="https://img.icons8.com/ios-filled/100/ff8e9e/user-female-circle.png" mode="aspectFill"></image>
        <view class="user-text">
          <text class="user-name">SVIP 缪斯</text>
          <text class="user-id">ID: 8888888</text>
        </view>
        <view class="vip-badge">
          <text class="vip-text">Premium</text>
        </view>
      </view>
      <view class="stats-card">
        <view class="stat-item">
          <text class="stat-num">128</text>
          <text class="stat-label">高定试穿</text>
        </view>
        <view class="stat-divider"></view>
        <view class="stat-item">
          <text class="stat-num">45</text>
          <text class="stat-label">专属衣橱</text>
        </view>
        <view class="stat-divider"></view>
        <view class="stat-item">
          <text class="stat-num">3</text>
          <text class="stat-label">心愿单</text>
        </view>
      </view>
    </view>

    <!-- Menu Area -->
    <view class="menu-list">
      <view class="menu-item" hover-class="menu-item-hover">
        <view class="menu-left">
          <text class="menu-icon">👗</text>
          <text class="menu-text">数字法式衣橱</text>
        </view>
        <text class="menu-arrow">></text>
      </view>
      <view class="menu-item" hover-class="menu-item-hover">
        <view class="menu-left">
          <text class="menu-icon">✨</text>
          <text class="menu-text">灵感试穿记录</text>
        </view>
        <text class="menu-arrow">></text>
      </view>
      <view class="menu-item" hover-class="menu-item-hover">
        <view class="menu-left">
          <text class="menu-icon">💎</text>
          <text class="menu-text">尊享会员中心</text>
        </view>
        <text class="menu-arrow">></text>
      </view>
      <view class="menu-item" hover-class="menu-item-hover">
        <view class="menu-left">
          <text class="menu-icon">🎀</text>
          <text class="menu-text">偏好设置</text>
        </view>
        <text class="menu-arrow">></text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
</script>

<style scoped>
.container {
  min-height: 100vh;
  background-color: #FFF8F9; /* Sakura Pink */
  padding: 40rpx 32rpx;
  box-sizing: border-box;
}

.header-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 40rpx;
}

.user-info {
  display: flex;
  align-items: center;
  width: 100%;
  position: relative;
  margin-bottom: 60rpx;
}

.avatar {
  width: 120rpx;
  height: 120rpx;
  border-radius: 60rpx;
  background: #FFF;
  border: 4rpx solid #FFC4CE;
  box-shadow: 0 8rpx 32rpx rgba(255, 142, 158, 0.2);
}

.user-text {
  margin-left: 32rpx;
  display: flex;
  flex-direction: column;
}

.user-name {
  font-size: 40rpx;
  font-family: 'Playfair Display', serif;
  color: #3A2A2D;
  font-weight: 600;
  letter-spacing: 2rpx;
}

.user-id {
  font-size: 24rpx;
  color: #C4A7AB;
  margin-top: 8rpx;
  font-family: -apple-system, sans-serif;
}

.vip-badge {
  position: absolute;
  right: 0;
  background: linear-gradient(135deg, #FFC4CE, #FF8E9E);
  padding: 8rpx 24rpx;
  border-radius: 40rpx;
  box-shadow: 0 4rpx 16rpx rgba(255, 142, 158, 0.3);
}

.vip-text {
  font-size: 24rpx;
  color: #FFFFFF;
  font-weight: 700;
  letter-spacing: 2rpx;
  text-transform: uppercase;
}

.stats-card {
  width: 100%;
  background: #FFFFFF;
  border: 1px solid rgba(255, 142, 158, 0.15);
  border-radius: 32rpx;
  padding: 40rpx 0;
  display: flex;
  justify-content: space-around;
  align-items: center;
  box-shadow: 0 20rpx 60rpx rgba(255, 142, 158, 0.06);
  margin-bottom: 80rpx;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-num {
  font-size: 44rpx;
  color: #FF8E9E;
  font-family: 'Playfair Display', serif;
  font-weight: 600;
}

.stat-label {
  font-size: 24rpx;
  color: #C4A7AB;
  margin-top: 12rpx;
  font-family: -apple-system, sans-serif;
}

.stat-divider {
  width: 2rpx;
  height: 60rpx;
  background: rgba(255, 142, 158, 0.2);
}

.menu-list {
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}

.menu-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #FFFFFF;
  padding: 36rpx 40rpx;
  border-radius: 24rpx;
  border: 1px solid rgba(255, 142, 158, 0.1);
  box-shadow: 0 10rpx 30rpx rgba(255, 142, 158, 0.02);
  transition: all 0.3s ease;
}

.menu-item-hover {
  background: #FFF8F9;
  border-color: rgba(255, 142, 158, 0.3);
  transform: translateX(10rpx);
  box-shadow: 0 12rpx 40rpx rgba(255, 142, 158, 0.08);
}

.menu-left {
  display: flex;
  align-items: center;
}

.menu-icon {
  font-size: 36rpx;
  margin-right: 24rpx;
  opacity: 0.9;
}

.menu-text {
  font-size: 30rpx;
  color: #3A2A2D;
  letter-spacing: 2rpx;
  font-weight: 500;
}

.menu-arrow {
  color: #C4A7AB;
  font-size: 32rpx;
  font-family: monospace;
}
</style>