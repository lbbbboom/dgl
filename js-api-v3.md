# DHL 服务点定位器 JS API v3 技术文档

## 概述

本文档描述了 DHL Global Service Point Locator (GSPL) JS API v3 的集成方式和使用方法。该 API 用于在网页中嵌入 DHL 服务点查找功能，允许用户搜索附近的 DHL 服务点、查看详情、获取路线导航以及打印信息。

---

## 目录

1. [快速开始](#快速开始)
2. [依赖资源](#依赖资源)
3. [HTML 组件](#html-组件)
4. [全局配置参数](#全局配置参数)
5. [事件处理](#事件处理)
6. [API 方法](#api-方法)
7. [响应式设计](#响应式设计)
8. [完整示例](#完整示例)

---

## 快速开始

### 1. 引入核心脚本

```html
<script nonce="YOUR_NONCE" type="text/javascript"
  src="https://locator.dhl.com/js-api-v3/gspl-js-api-v3.js?v=2.5.3.26&labelless=true&gKey=YOUR_GOOGLE_KEY&bKey=YOUR_BACKEND_KEY&wsbKey=YOUR_WEBSOCKET_KEY">
</script>
```

### 2. URL 参数说明

| 参数 | 说明 | 示例值 |
|------|------|--------|
| `v` | API 版本号 | `2.5.3.26` |
| `labelless` | 启用无标签模式 | `true` |
| `gKey` | Google Maps API 密钥 | `AIzaSy...` |
| `bKey` | DHL 后端 API 密钥 | `AlBAb...` |
| `wsbKey` | WebSocket 密钥 | `85cd600e-...` |

---

## 依赖资源

### 必需的样式表

```html
<!-- Material Icons 图标库 -->
<link href="https://fonts.googleapis.com/icon?family=Material+Icons|Material+Icons+Outlined|Material+Icons+Round" rel="stylesheet">

<!-- Adobe Typekit 字体 -->
<link href="https://use.typekit.net/oeg4hgb.css" rel="stylesheet">

<!-- DHL 定位器官方样式 -->
<link href="https://locator.dhl.com/js-api-v3/styles.css" rel="stylesheet">
```

### 可选的脚本文件

```html
<!-- Angular 运行时 -->
<script src="runtime.js" defer></script>

<!-- ES5 兼容性 polyfill (仅旧浏览器加载) -->
<script src="polyfills-es5.js" nomodule></script>

<!-- 现代浏览器 polyfill -->
<script src="polyfills.js" defer></script>

<!-- 第三方库 -->
<script src="scripts.js" defer></script>

<!-- 主应用脚本 -->
<script src="main.js" defer></script>
```

---

## HTML 组件

### 组件列表

| 组件标签 | 功能描述 | 常用属性 |
|----------|----------|----------|
| `<gspl-basic-search>` | 基础搜索框 | `class` |
| `<gspl-advanced-search>` | 高级搜索面板 | `enable_back`, `isopen` |
| `<gspl-result-page>` | 搜索结果页面 | `isopen` |
| `<gspl-result-list>` | 搜索结果列表 | `isopen` |
| `<gspl-map>` | 地图组件 | - |
| `<gspl-directions>` | 路线导航 | `isopen` |
| `<gspl-print>` | 打印组件 | `isopen` |

### 基础结构

```html
<div class="bootstrap-gspl">
  <div id="cont" class="container-fluid vh-100">
    <!-- 基础搜索 -->
    <gspl-basic-search class="row"></gspl-basic-search>
    
    <!-- 高级搜索 -->
    <gspl-advanced-search class="row" enable_back="false" isopen="false"></gspl-advanced-search>
    
    <!-- 结果页面 -->
    <div id="resultspage" class="col-12 h-100 px-0">
      <gspl-result-page isopen="false" class="row h-100"></gspl-result-page>
    </div>
    
    <!-- 路线导航 -->
    <gspl-directions class="row" isopen="false"></gspl-directions>
    
    <!-- 打印 -->
    <gspl-print class="row" isopen="false"></gspl-print>
  </div>
</div>
```

### 组件属性详解

#### `<gspl-advanced-search>`

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `enable_back` | string | `"true"` | 是否显示返回按钮 |
| `isopen` | string | `"false"` | 组件初始是否打开 |

#### `<gspl-result-page>`

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `isopen` | string | `"false"` | 组件初始是否打开 |

---

## 全局配置参数

通过 `window.gspl.params` 对象配置全局参数：

```javascript
// 启用路线数据 URL 编码
window.gspl.params.directionsEncodeData = true;

// 启用打印数据 URL 编码
window.gspl.params.printEncodeData = true;

// 设置搜索结果数量上限
window.gspl.params.servicePointResults = 20;

// 服务点状态过滤 ('A' = 仅活跃状态)
window.gspl.params.svpStatus = 'A';

// 隐藏特定 UI 元素
window.gspl.params.hide = 'back';
```

### 参数说明

| 参数 | 类型 | 说明 |
|------|------|------|
| `directionsEncodeData` | boolean | 是否对路线数据进行 URL 编码 |
| `printEncodeData` | boolean | 是否对打印数据进行 URL 编码 |
| `servicePointResults` | number | 搜索结果显示的最大服务点数量 |
| `svpStatus` | string | 服务点状态过滤，`'A'` 表示仅显示活跃服务点 |
| `hide` | string | 隐藏指定的 UI 元素，如 `'back'` 隐藏返回按钮 |

---

## 事件处理

### 基础搜索事件

```javascript
function initSearch() {
  var search = document.querySelector('gspl-basic-search');
  
  // 搜索提交事件
  search.addEventListener('onSearch', function(resultsEvent) {
    search.close();
    // 处理搜索结果...
  });
  
  // 点击高级搜索按钮
  search.addEventListener('onAdvancedSearchClicked', function(e) {
    search.close();
    var aSearch = document.querySelector('gspl-advanced-search');
    aSearch.open();
  });
}
```

### 高级搜索事件

```javascript
function initAdvancedSearch() {
  var aSearch = document.querySelector('gspl-advanced-search');
  
  // 高级搜索提交事件
  aSearch.addEventListener('onSearch', function(resultsEvent) {
    aSearch.close();
    // 处理搜索结果...
  });
  
  // 返回基础搜索
  aSearch.addEventListener('onBack', function() {
    aSearch.close();
    var search = document.querySelector('gspl-basic-search');
    search.open();
  });
}
```

### 结果列表事件

```javascript
function initResults() {
  var resultList = document.querySelector('gspl-result-list') || document.querySelector('gspl-result-page');
  
  // 搜索事件 (在结果页面重新搜索)
  resultList.addEventListener('onSearch', function(resultsEvent) {
    console.log('onSearch', resultsEvent);
  });
  
  // 选择服务点事件
  resultList.addEventListener('onServicePointSelected', function(servicePoint) {
    console.log('选中的服务点:', servicePoint.detail);
    // servicePoint.detail 包含服务点的完整信息
  });
  
  // 获取路线事件
  resultList.addEventListener('onDirections', function(event) {
    // event.detail 包含编码后的路线数据
    window.open('/js-api-v3/directions.html?data=' + event.detail, '_blank');
  });
  
  // 打印事件
  resultList.addEventListener('onPrint', function(event) {
    // event.detail 包含编码后的打印数据
    window.open('/js-api-v3/print.html?data=' + event.detail, '_blank');
  });
  
  // 网站链接点击事件
  resultList.addEventListener('onWebLink', function(event) {
    console.log('网站链接:', event.detail);
  });
  
  // 查找活跃服务点事件
  resultList.addEventListener('onFindActiveServicePoints', function(event) {
    console.log('查找活跃服务点:', event.detail);
  });
}
```

### 地图事件

```javascript
function initMap() {
  var map = document.querySelector('gspl-map');
  
  // 地图上选择服务点
  map.addEventListener('onServicePointSelected', function(servicePoint) {
    console.log('地图选中服务点:', servicePoint.detail);
  });
  
  // 地图平移或缩放
  map.addEventListener('onPanOrZoom', function(resultsEvent) {
    console.log('地图视图变化:', resultsEvent.detail);
  });
}
```

### 事件列表汇总

| 组件 | 事件名 | 说明 |
|------|--------|------|
| `gspl-basic-search` | `onSearch` | 用户提交搜索 |
| `gspl-basic-search` | `onAdvancedSearchClicked` | 点击高级搜索按钮 |
| `gspl-advanced-search` | `onSearch` | 高级搜索提交 |
| `gspl-advanced-search` | `onBack` | 点击返回按钮 |
| `gspl-result-page` | `onSearch` | 结果页面搜索 |
| `gspl-result-page` | `onServicePointSelected` | 选中服务点 |
| `gspl-result-page` | `onDirections` | 请求路线导航 |
| `gspl-result-page` | `onPrint` | 请求打印 |
| `gspl-result-page` | `onWebLink` | 点击网站链接 |
| `gspl-result-page` | `onFindActiveServicePoints` | 查找活跃服务点 |
| `gspl-map` | `onServicePointSelected` | 地图上选中服务点 |
| `gspl-map` | `onPanOrZoom` | 地图视图变化 |

---

## API 方法

### 通用方法

所有 GSPL 组件都支持以下方法：

| 方法 | 说明 |
|------|------|
| `open()` | 打开/显示组件 |
| `close()` | 关闭/隐藏组件 |

### 使用示例

```javascript
// 打开结果页面
var resultPage = document.querySelector('gspl-result-page');
resultPage.open();

// 关闭基础搜索
var search = document.querySelector('gspl-basic-search');
search.close();

// 切换到高级搜索
var aSearch = document.querySelector('gspl-advanced-search');
aSearch.open();
```

---

## 响应式设计

### 断点处理

API 使用 768px 作为移动端和桌面端的分界点：

```javascript
function showResults() {
  var resultPage = document.querySelector('gspl-result-page');
  
  if (window.innerWidth <= 768) {
    // 移动端处理
    resultPage.open();
  } else {
    // 桌面端处理
    resultPage.open();
  }
}
```

### 路线导航的响应式处理

```javascript
resultList.addEventListener('onDirections', function(event) {
  if (window.innerWidth <= 768) {
    // 移动端: 可在当前页面显示
    // 自定义移动端逻辑...
  } else {
    // 桌面端: 在新窗口打开
    window.open('/js-api-v3/directions.html?data=' + event.detail, '_blank');
  }
});
```

---

## 完整示例

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>DHL 服务点定位器</title>
  
  <!-- GSPL 核心脚本 -->
  <script type="text/javascript"
    src="https://locator.dhl.com/js-api-v3/gspl-js-api-v3.js?v=2.5.3.26&labelless=true&gKey=YOUR_KEY&bKey=YOUR_KEY&wsbKey=YOUR_KEY">
  </script>
  
  <!-- 样式表 -->
  <link href="https://fonts.googleapis.com/icon?family=Material+Icons|Material+Icons+Outlined|Material+Icons+Round" rel="stylesheet">
  <link href="https://use.typekit.net/oeg4hgb.css" rel="stylesheet">
  <link href="https://locator.dhl.com/js-api-v3/styles.css" rel="stylesheet">
</head>

<body>
  <div class="bootstrap-gspl">
    <div id="cont" class="container-fluid vh-100">
      <gspl-basic-search class="row"></gspl-basic-search>
      <gspl-advanced-search class="row" enable_back="false" isopen="false"></gspl-advanced-search>
      <div id="resultspage" class="col-12 h-100 px-0">
        <gspl-result-page isopen="false" class="row h-100"></gspl-result-page>
      </div>
      <gspl-directions class="row" isopen="false"></gspl-directions>
      <gspl-print class="row" isopen="false"></gspl-print>
    </div>
  </div>

  <script>
    // 全局配置
    window.gspl.params.directionsEncodeData = true;
    window.gspl.params.printEncodeData = true;
    window.gspl.params.servicePointResults = 20;
    window.gspl.params.svpStatus = 'A';

    // 初始化函数
    function initSearch() {
      var search = document.querySelector('gspl-basic-search');
      search.addEventListener('onSearch', function(e) {
        search.close();
        showResults();
      });
      search.addEventListener('onAdvancedSearchClicked', function(e) {
        search.close();
        document.querySelector('gspl-advanced-search').open();
      });
    }

    function initAdvancedSearch() {
      var aSearch = document.querySelector('gspl-advanced-search');
      aSearch.addEventListener('onSearch', function(e) {
        aSearch.close();
        showResults();
      });
      aSearch.addEventListener('onBack', function() {
        aSearch.close();
        document.querySelector('gspl-basic-search').open();
      });
    }

    function initResults() {
      var resultList = document.querySelector('gspl-result-page');
      
      resultList.addEventListener('onServicePointSelected', function(sp) {
        console.log('选中服务点:', sp.detail);
      });
      
      resultList.addEventListener('onDirections', function(e) {
        window.open('/js-api-v3/directions.html?data=' + e.detail, '_blank');
      });
      
      resultList.addEventListener('onPrint', function(e) {
        window.open('/js-api-v3/print.html?data=' + e.detail, '_blank');
      });
    }

    function showResults() {
      document.querySelector('gspl-result-page').open();
    }

    // 执行初始化
    initSearch();
    initAdvancedSearch();
    initResults();
  </script>
</body>
</html>
```

---

## 常见问题

### Q: 如何获取 API 密钥？
A: 请联系 DHL 开发者支持获取 `gKey`、`bKey` 和 `wsbKey`。

### Q: 如何自定义样式？
A: 引入自定义 CSS 文件，覆盖默认的 `.bootstrap-gspl` 相关样式。

### Q: 如何限制搜索区域？
A: 可通过 `window.gspl.params` 配置相关地理限制参数。

### Q: 如何处理选中的服务点数据？
A: 监听 `onServicePointSelected` 事件，从 `event.detail` 获取完整的服务点信息对象。

---

## 版本信息

- **API 版本**: 2.5.3.26
- **文档更新日期**: 2025-11-26

