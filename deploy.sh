#!/bin/bash

# 落地页部署脚本
# 路径: ~/clawd/monetization/landing-page/deploy.sh

echo "🚀 法律投资智库 - 落地页部署"
echo "================================"
echo ""
echo "📁 当前目录: $(pwd)"
echo "📄 文件数: $(ls -1 *.html 2>/dev/null | wc -l)"
echo ""

# 方案 1: GitHub Pages
echo "📦 方案 1: GitHub Pages (推荐)"
echo "------------------------------"
echo "1. 访问 https://github.com/new 创建新仓库"
echo "2. 仓库名: legal-investment-landing"
echo "3. Public → Create repository"
echo "4. 上传所有文件到 GitHub"
echo "5. Settings → Pages → main → Save"
echo "6. 访问: https://你的用户名.github.io/legal-investment-landing/"
echo ""

# 方案 2: Netlify
echo "🌐 方案 2: Netlify (最快)"
echo "------------------------------"
echo "1. 访问 https://app.netlify.com/drop"
echo "2. 拖拽 'landing-page' 文件夹到浏览器"
echo "3. 自动生成访问链接 ✅"
echo ""

# 方案 3: Vercel
echo "⚡ 方案 3: Vercel CLI"
echo "------------------------------"
echo "npm i -g vercel"
echo "vercel --prod"
echo ""

# 创建 .nojekyll
echo "✅ 创建 .nojekyll (GitHub Pages 需要)"
touch .nojekyll

# 创建 .gitignore
echo "✅ 创建 .gitignore"
cat > .gitignore << 'EOF'
.DS_Store
*.log
node_modules/
EOF

echo ""
echo "================================"
echo "✨ 准备完成！选择一种方式部署："
echo ""
echo "🎯 推荐: Netlify (无需命令行)"
echo "   访问 https://app.netlify.com/drop"
echo ""
