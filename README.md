# 法律投资智库 - 销售落地页

## 项目概述

这是一个完整的销售落地页项目，用于销售法律和投资相关的 AI 工具产品。

## 产品信息

| 产品 | 定价 |
|------|------|
| 📊 A股财报速读工具 | $49 |
| ⚖️ 合同审核模板包 | $59 |
| 👥 法律投资社群 | $29/月 或 $199/年 |

## 项目结构

```
landing-page/
├── index.html              # 主页面
├── styles.css              # 样式文件
├── script.js               # 交互脚本
├── products/
│   ├── stock-report.html   # A股财报速读工具详情页
│   ├── contract-kit.html   # 合同审核模板包详情页
│   └── community.html      # 法律投资社群详情页
├── assets/                 # 图片资源目录
└── README.md               # 本文件
```

## 功能特性

### 页面结构
- ✅ Hero 区域（标题 + 副标题 + CTA）
- ✅ 产品介绍（3 个产品卡片）
- ✅ 价值主张（为什么选择我们）
- ✅ 客户评价/案例
- ✅ 定价方案（3 个套餐）
- ✅ FAQ 常见问题
- ✅ 联系方式/潜在客户表单
- ✅ 页脚

### 设计特点
- ✅ 专业、简洁的法律+金融风格
- ✅ 蓝色/绿色为主色调
- ✅ 响应式设计（移动端适配）
- ✅ 加载速度优化
- ✅ 平滑动画效果

### 技术实现
- ✅ HTML5 + CSS3 纯静态页面
- ✅ 无需后端
- ✅ 支付按钮占位（Stripe/Gumroad/支付宝）
- ✅ 潜在客户信息收集表单

## 使用方法

### 本地预览

可以直接在浏览器中打开 `index.html` 文件查看效果：

```bash
# 使用浏览器打开
open index.html

# 或使用简单的 HTTP 服务器
python3 -m http.server 8080
# 然后访问 http://localhost:8080
```

### 部署

由于是纯静态页面，可以部署到任何静态托管服务：

- GitHub Pages
- Vercel
- Netlify
- 阿里云 OSS
- 腾讯云 COS

## 支付集成

当前支付按钮为占位状态，需要集成实际的支付系统：

### Stripe 集成
1. 注册 Stripe 账号
2. 创建产品并获取支付链接
3. 修改 `script.js` 中的 `processPayment` 函数

### 支付宝集成
1. 申请支付宝商户号
2. 使用支付宝即时到账或扫码支付
3. 后端处理回调验证

### Gumroad 集成
1. 在 Gumroad 创建产品
2. 获取产品链接
3. 直接跳转到 Gumroad 支付页面

## 自定义修改

### 颜色主题
修改 `styles.css` 中的 `:root` 变量：
```css
:root {
    --primary-color: #1a5fb4;  /* 主色调 */
    --secondary-color: #26a269; /* 辅助色 */
}
```

### 内容修改
直接编辑 HTML 文件中的文本内容。

### 添加分析代码
在 `index.html` 的 `<head>` 中添加：
- Google Analytics
- 百度统计
