# DHL GSPL JS API v3 React Integration

基于 DHL GSPL Integration Guide v3 文档实现的 React 集成方案。

## 🚀 快速开始

### 1. 配置 API Keys

在 `index.html` 中替换以下占位符为真实的 API Keys：

```html
<script src="https://locator.dhl.com/js-api-v3/gspl-js-api-v3.js?v=1.0.0&wsbKey=YOUR_WSB_KEY&gKey=YOUR_GOOGLE_KEY&bKey=YOUR_BING_KEY"></script>
```

**需要的 Keys:**
- `wsbKey`: WSB Key (必需，用于 REST API 认证)
- `gKey`: Google Maps API Key (必需，用于地图显示)
- `bKey`: Bing Maps API Key (必需，用于备用地图)

### 2. 安装依赖

```bash
pnpm install
```

### 3. 启动开发服务器

```bash
pnpm dev
```

## 📦 项目结构

```
src/
├── components/          # GSPL React 组件
│   ├── GsplLocator.jsx         # 完整定位器 (推荐)
│   ├── GsplCustomLayout.jsx    # 自定义布局
│   ├── GsplPointDetail.jsx     # 服务点详情
│   ├── GsplDirections.jsx      # 导航组件
│   ├── GsplPrint.jsx           # 打印组件
│   └── GsplAdvancedSearch.jsx  # 高级搜索
├── hooks/               # 自定义 Hooks
│   ├── useGspl.js              # GSPL 参数管理
│   └── useGsplEvents.js        # 事件监听
├── config/              # 配置文件
│   └── gspl.config.js          # GSPL 默认配置
├── types/               # TypeScript 类型
│   └── gspl.d.ts               # GSPL 类型声明
├── examples/            # 使用示例
│   ├── BasicExample.jsx        # 基础示例
│   └── AdvancedExample.jsx     # 高级示例
├── App.jsx              # 主应用
└── App.css              # 应用样式
```

## 🎯 使用方式

### 方式一：使用完整定位器组件 (推荐)

```jsx
import { GsplLocator } from './components';

function App() {
  return (
    <GsplLocator
      countryCode="US"
      address="New York"
      capability="86,87"
      onSearch={(data) => console.log('搜索结果:', data)}
      onServicePointSelected={(point) => console.log('选择:', point)}
    />
  );
}
```

### 方式二：使用自定义布局

```jsx
import { GsplCustomLayout } from './components';

function App() {
  return (
    <GsplCustomLayout
      countryCode="US"
      capability="86,87"
      showAdvancedSearch={true}
      layout="horizontal"  // 或 "vertical"
      onServicePointSelected={(point) => console.log(point)}
    />
  );
}
```

### 方式三：最简单集成

```jsx
import { useEffect } from 'react';

function App() {
  useEffect(() => {
    window.gspl = { params: { countryCode: 'US', capability: '86,87' } };
  }, []);

  return <gspl-result-page></gspl-result-page>;
}
```

## 🔧 配置参数

### GSPL 参数 (`window.gspl.params`)

| 参数 | 类型 | 说明 |
|------|------|------|
| `countryCode` | string | ISO 3166-1 Alpha-2 国家代码 |
| `address` | string | 搜索地址 |
| `capability` | string | 服务能力代码，多个用逗号分隔 |
| `hide` | string | 隐藏的 UI 元素 |
| `freeze` | string | 冻结的 UI 元素 |
| `servicePointResults` | number | 最大结果数 (最多 50) |
| `maxDistance` | number | 最大搜索距离 (km) |

### 能力代码 (Capability)

| 代码 | 说明 |
|------|------|
| `80` | 寄件 - 有标签 |
| `86,87` | 取件 |
| `88` | 寄件 - 无账号 |
| `89` | 寄件 - 有账号但无标签 |
| `77` | 支付关税 |
| `81,82,83` | Label Free |

### 常用国家代码

| 代码 | 国家 |
|------|------|
| `US` | 美国 |
| `DE` | 德国 |
| `GB` | 英国 |
| `CN` | 中国 |
| `JP` | 日本 |
| `SG` | 新加坡 |

## 📡 事件监听

### 可监听的事件

| 事件名 | 触发时机 |
|--------|----------|
| `onSearch` | 搜索完成时 |
| `onServicePointSelected` | 选择服务点时 |
| `onDirections` | 点击导航时 |
| `onPrint` | 点击打印时 |
| `onWebLink` | 点击链接时 |
| `onFilterSelected` | 筛选变化时 |

### 监听示例

```jsx
import { useGsplEvents } from './hooks';

function MyComponent() {
  useGsplEvents('gspl-result-page', {
    onSearch: (data) => console.log('搜索:', data),
    onServicePointSelected: (point) => console.log('选择:', point),
  });

  return <gspl-result-page />;
}
```

## 🎨 自定义样式

GSPL 组件使用 Shadow DOM，部分样式可通过 CSS 变量覆盖：

```css
/* 在 App.css 或全局样式中 */
gspl-result-page {
  --primary-color: #D40511;
  --accent-color: #FFCC00;
}
```

## ⚠️ 注意事项

1. **API Keys 必须有效** - 无效的 keys 会导致组件无法加载
2. **`<base href="/">` 必须存在** - 这是 GSPL 路由所需
3. **网络要求** - 需要能访问 `locator.dhl.com` 和地图服务
4. **浏览器兼容性** - 支持所有现代浏览器 (Chrome, Firefox, Safari, Edge)

## 📚 参考文档

- [GSPL Integration Guide v3](https://locator.dhl.com/) - 官方集成文档
- [DHL Developer Portal](https://developer.dhl.com/) - DHL 开发者门户

## 🤝 支持

如有问题，请联系 DHL GSPL 技术支持团队。
