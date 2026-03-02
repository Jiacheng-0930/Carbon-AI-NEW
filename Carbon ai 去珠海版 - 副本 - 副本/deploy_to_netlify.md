# 部署到 Netlify 完整指南

## 📋 准备工作

### 1. 创建 GitHub 仓库

1. 访问 https://github.com 并登录
2. 点击右上角 "+" → "New repository"
3. 填写仓库信息：
   - Repository name: `carbon-ai` (或你喜欢的名字)
   - Description: 碳普惠AI助手
   - 选择 Public
   - 点击 "Create repository"

### 2. 初始化本地 Git 仓库

在项目文件夹中打开命令行：

```bash
# 进入项目目录
cd d:\桌面\Carbon ai

# 初始化 git
git init

# 添加所有文件
git add .

# 提交更改
git commit -m "Initial commit: 珠小碳项目完整功能"

# 关联远程仓库 (替换为你的仓库地址)
git remote add origin https://github.com/你的用户名/carbon-ai.git

# 推送到 GitHub
git push -u origin main
```

---

## 🔧 Netlify 部署配置

### 方法一：通过 Netlify 网站部署

1. 访问 https://app.netlify.com 并登录
2. 点击 "Add new site" → "Import an existing project"
3. 选择 "Deploy with GitHub"
4. 选择你刚创建的仓库
5. 配置部署设置：

```
Base directory:        (留空，使用根目录)
Build command:         echo 'Build complete'
Publish directory:     .
```

6. 点击 "Deploy"

---

## 🔑 设置环境变量

部署完成后需要设置API密钥：

1. 在 Netlify 后台进入你的项目
2. 点击 "Site settings" → "Environment variables"
3. 点击 "Add environment variable"
4. 添加：

```
Key:   DASHSCOPE_API_KEY
Value: 你的千问API密钥
```

5. 点击 "Save"

---

## 🔄 重新部署

设置环境变量后需要重新部署：

1. 在 Netlify 后台点击 "Deploys"
2. 点击 "Trigger deploy" → "Deploy site"
3. 等待部署完成

---

## 🌐 访问网站

部署成功后，Netlify 会给你一个网址，类似：
```
https://你的项目名.netlify.app
```

点击访问即可！

---

## 📁 项目文件结构

```
carbon-ai/
├── index.html              # 首页
├── 珠小碳.html             # AI对话页面
├── cbma.html               # CBAM计算器
├── lowcarbon-school.html   # 低碳学堂首页
├── quiz.html               # 每日答题
├── walk-checkin.html       # 步行打卡
├── bike-checkin.html       # 骑行打卡
├── plate-checkin.html      # 光盘行动
├── 兑换商城.html           # 兑换商城
├── js/
│   ├── questions.js        # 题库
│   └── userData.js         # 用户数据管理
├── netlify/
│   └── functions/
│       └── chat.js         # API代理函数
├── netlify.toml            # Netlify配置
└── package.json            # 项目配置
```

---

## ❓ 常见问题

### Q: AI对话不工作？
A: 检查是否正确设置了 `DASHSCOPE_API_KEY` 环境变量

### Q: 页面显示404？
A: 检查 `Publish directory` 是否设置为 `.` (点号表示根目录)

### Q: 数据没有保存？
A: 本项目使用浏览器LocalStorage存储数据，清除浏览器数据会丢失

### Q: 如何自定义域名？
A: 在 Netlify 后台 → "Domain settings" → "Add custom domain"

---

## 📝 更新代码后重新部署

```bash
# 本地修改后
git add .
git commit -m "描述你的修改"
git push
```

Netlify 会自动检测到 GitHub 的更新并自动部署！

---

## 🔒 安全建议

1. **不要把 API Key 提交到 GitHub** - 已在 .gitignore 中保护
2. 使用 Netlify 的环境变量管理敏感信息
3. 定期轮换 API Key

---

## ✅ 功能清单

- [x] AI智能对话（千问API）
- [x] CBAM碳边境调节机制计算器
- [x] 低碳学堂 - 每日答题得积分
- [x] 步行打卡（GPS追踪）
- [x] 骑行打卡（GPS追踪）
- [x] 光盘行动（拍照打卡）
- [x] 积分系统
- [x] 荣誉徽章系统
- [x] 用户数据持久化（LocalStorage）

祝你部署顺利！🎉
