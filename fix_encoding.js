const fs = require('fs');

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

pagesConfig.pages.push({
  path: "pages/index/index",
  style: {
    navigationBarTitleText: "系统导航"
  }
});

for (const feat of features) {
  pagesConfig.pages.push({
    path: 'pages/' + feat.id + '/' + feat.id,
    style: {
      navigationBarTitleText: feat.name
    }
  });
}

// 强制显式写入 UTF-8
fs.writeFileSync('d:/gitHub/perfect-tryon-demo/pages.json', JSON.stringify(pagesConfig, null, 2), { encoding: 'utf8' });
