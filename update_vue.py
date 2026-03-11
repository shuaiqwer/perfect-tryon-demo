import re

with open(r'd:\gitHub\perfect-tryon-demo\pages\index\index.vue', 'r', encoding='utf-8') as f:
    content = f.read()

template_insert = '''    <!-- Top Hero Header -->
    <view class="hero-header">
      <text class="hero-title">AI 魔法屋</text>
      <text class="hero-subtitle">体验一键解锁多种变妆魔法</text>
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
          <text class="feat-icon">{{ feat.icon }}</text>
          <text class="feat-name">{{ feat.name }}</text>
        </view>
      </view>
    </scroll-view>

    <!-- Side-by-Side Main Container -->'''

content = re.sub(
    r'<!-- Top Hero Header -->.*?<!-- Side-by-Side Main Container -->',
    template_insert,
    content,
    flags=re.DOTALL
)

script_insert = '''import { ref } from 'vue'
import { submitTryOn } from '../../services/tryon'
import { apiConfig } from '../../utils/config'

const featureList = ref([
  { id: 'clothes', name: '服装试穿', icon: '👗' },
  { id: 'makeup', name: '虚拟试妆', icon: '💄' },
  { id: 'pairing', name: '虚拟试搭', icon: '👘' },
  { id: 'nail', name: '指甲试色', icon: '💅' },
  { id: 'hair_color', name: '发色更改', icon: '🎨' },
  { id: 'hairstyle', name: '发型更改', icon: '💇‍♀️' },
  { id: 'bag', name: '包包试戴', icon: '👜' },
  { id: 'hat', name: '帽子试戴', icon: '🎩' },
  { id: 'scarf', name: '围巾试戴', icon: '🧣' },
  { id: 'shoes', name: '鞋履跟换', icon: '👠' },
  { id: 'ring', name: '戒指试戴', icon: '💍' },
  { id: 'bracelet', name: '手环试戴', icon: '📿' },
  { id: 'watch', name: '手表试戴', icon: '⌚' },
  { id: 'earring', name: '耳环试戴', icon: '💎' },
  { id: 'necklace', name: '项链试戴', icon: '📿' }
])
const activeFeature = ref('clothes')

const garments = ref(apiConfig.presetGarments)'''

content = re.sub(
    r"import { ref } from 'vue'.*?const garments = ref\(apiConfig\.presetGarments\)",
    script_insert,
    content,
    flags=re.DOTALL
)

style_insert = '''/* Header */
.hero-header {
  padding: 20rpx 32rpx 10rpx 32rpx;
  background: #FFFFFF;
}

/* Feature Tabs Nav */
.feature-tabs {
  width: 100%;
  background: #FFFFFF;
  box-shadow: 0 4rpx 24rpx rgba(255, 142, 158, 0.08);
  z-index: 10;
  padding-bottom: 12rpx;
  white-space: nowrap;
}

.feature-tab-list {
  display: inline-flex;
  padding: 0 20rpx;
  gap: 20rpx;
  flex-direction: row;
}

.feature-tab-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-width: 140rpx; /* Increased to fit standard text block on single line */
  padding: 12rpx 16rpx;
  border-radius: 20rpx;
  transition: all 0.3s ease;
  background: #FFF8F9;
  border: 1px solid rgba(255, 196, 206, 0.3);
}

.feature-tab-item.active-feat {
  background: #FF8E9E;
  border-color: #FF8E9E;
}

.active-feat .feat-icon {
  transform: scale(1.1);
}

.active-feat .feat-name {
  color: #FFFFFF;
  font-weight: 700;
}

.feat-icon {
  font-size: 36rpx;
  margin-bottom: 6rpx;
  transition: all 0.2s ease;
}

.feat-name {
  font-size: 20rpx;
  color: #3A2A2D;
  font-weight: 500;
  text-align: center;
}

/* Main Split Area */'''

content = re.sub(
    r'/\* Header \*/.*?/\* Main Split Area \*/',
    style_insert,
    content,
    flags=re.DOTALL
)

with open(r'd:\gitHub\perfect-tryon-demo\pages\index\index.vue', 'w', encoding='utf-8') as f:
    f.write(content)
