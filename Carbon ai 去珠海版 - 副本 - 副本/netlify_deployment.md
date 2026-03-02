# 珠小碳 - Netlify 部署指南

## 🚀 Netlify 免费部署步骤

### 第一步：准备代码
确保项目文件夹包含以下文件：
```
珠小碳/
├── 珠小碳.html              # 前端页面
├── netlify/
│   └── functions/
│       └── chat.js          # Netlify Serverless Function
├── netlify.toml             # Netlify配置
└── README.md                # 项目说明
```

### 第二步：创建GitHub仓库
1. 访问 [GitHub](https://github.com) 并登录
2. 点击右上角的 "+" 按钮
3. 选择 "New repository"
4. 填写仓库信息：
   - Repository name: `zhuxiaotan`（或其他名称）
   - Description: 碳普惠助手
   - 选择 "Public" 或 "Private"
5. 点击 "Create repository"

### 第三步：上传代码到GitHub

**方法A：使用Git命令行**
```bash
# 在项目文件夹中打开命令行
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/你的用户名/zhuxiaotan.git
git push -u origin main
```

**方法B：使用GitHub网页上传**
1. 在GitHub仓库页面点击 "uploading an existing file"
2. 拖拽项目文件夹中的所有文件到上传区域
3. 点击 "Commit changes"

### 第四步：部署到Netlify

**方法A：通过GitHub自动部署（推荐）**
1. 访问 [Netlify](https://www.netlify.com) 并注册/登录
2. 点击 "Add new site" → "Import an existing project"
3. 选择 "GitHub" 并授权
4. 选择你的GitHub仓库 `zhuxiaotan`
5. 配置构建设置：
   - Build command: (留空)
   - Publish directory: (留空，默认为根目录)
6. 点击 "Deploy site"

**方法B：手动拖拽部署**
1. 访问 [Netlify](https://app.netlify.com/drop)
2. 将项目文件夹直接拖拽到页面中
3. 等待部署完成

### 第五步：设置环境变量（重要！）
1. 部署完成后，进入你的Netlify站点
2. 点击 "Site settings" → "Environment variables"
3. 点击 "Add variable"
4. 添加环境变量：
   - Key: `QWEN_API_KEY`
   - Value: `sk-4eae3909ff47403094c55e62ce6cc339`
5. 点击 "Save"
6. **重要：** 重新部署站点以应用环境变量
   - 点击 "Deploys" → "Trigger deploy" → "Deploy site"

### 第六步：获取访问地址
1. 部署完成后，Netlify会提供一个访问地址
2. 格式：`https://随机字符.netlify.app/珠小碳.html`
3. 例如：`https://gentle-cake-12345.netlify.app/珠小碳.html`

## 📱 访问你的应用
- 在任何设备上访问Netlify提供的地址
- 无需任何额外配置
- 支持HTTPS，安全可靠

## 🔧 本地测试

在部署前，你可以先在本地测试：

**使用Netlify CLI：**
```bash
# 安装Netlify CLI
npm install -g netlify-cli

# 登录Netlify
netlify login

# 本地运行
netlify dev

# 访问 http://localhost:8888/珠小碳.html
```

**使用Python后端：**
```bash
# 终端1：启动Python后端
python server.py

# 终端2：启动前端服务器
python -m http.server 8000

# 访问 http://localhost:8000/珠小碳.html
```

## 💡 常见问题

**Q: 部署后API调用失败？**
A:
1. 检查环境变量 `QWEN_API_KEY` 是否正确设置
2. 确保重新部署了站点以应用环境变量
3. 查看Netlify Functions日志

**Q: 如何查看部署日志？**
A:
1. 进入Netlify站点
2. 点击 "Functions" → "你的函数名"
3. 查看实时日志

**Q: 如何更新代码？**
A:
1. 推送代码到GitHub
2. Netlify会自动重新部署
3. 或者手动触发部署

**Q: 免费额度是多少？**
A: Netlify免费套餐包括：
- 100GB带宽/月
- 300分钟构建时间/月
- 无限站点
- Serverless Functions
- 自动HTTPS
- 全球CDN

**Q: 如何自定义域名？**
A:
1. 进入 "Site settings" → "Domain management"
2. 点击 "Add custom domain"
3. 按照提示配置DNS

## 🎯 部署检查清单

部署前请确认：
- [ ] 所有文件已上传到GitHub
- [ ] `netlify/functions/chat.js` 文件存在
- [ ] `netlify.toml` 配置文件存在
- [ ] `珠小碳.html` 文件存在
- [ ] 环境变量 `QWEN_API_KEY` 已设置
- [ ] 重新部署站点以应用环境变量

## 🌐 部署后测试

1. **访问页面**
   - 打开Netlify提供的URL
   - 确认页面正常显示

2. **测试API调用**
   - 在输入框中输入问题
   - 点击发送按钮
   - 确认AI回复正常

3. **检查日志**
   - 查看Netlify Functions日志
   - 确认没有错误

## 🎉 完成！
现在你的珠小碳已经部署到Netlify，任何人都可以通过互联网访问了！

## 📚 相关资源

- [Netlify官方文档](https://docs.netlify.com/)
- [Netlify Functions文档](https://docs.netlify.com/functions/overview/)
- [Netlify CLI文档](https://docs.netlify.com/cli/get-started/)