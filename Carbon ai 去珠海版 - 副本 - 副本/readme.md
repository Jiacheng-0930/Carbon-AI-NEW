# 珠小碳 - 碳普惠助手

🐬 一个基于千问AI的碳普惠智能助手，帮助用户了解碳普惠政策、积分规则和低碳生活建议。

## ✨ 功能特点

- 🤖 AI智能对话 - 基于千问大模型
- 📋 每日任务 - 低碳生活任务推荐
- 🌱 低碳场景 - 各种低碳行为指导
- 🛒 兑换商城 - 碳积分兑换
- 👤 个人中心 - 积分管理
- 📜 积分规则 - 详细规则说明

## 🚀 快速开始

### 本地运行

**方式1：使用Python后端**
```bash
# 安装依赖
pip install flask flask-cors requests

# 启动后端
python server.py

# 启动前端（另一个终端）
python -m http.server 8000

# 访问 http://localhost:8000/珠小碳.html
```

**方式2：使用Netlify CLI本地开发**
```bash
# 安装Netlify CLI
npm install -g netlify-cli

# 登录Netlify
netlify login

# 本地运行
netlify dev

# 访问 http://localhost:8888/珠小碳.html
```

### 云端部署

#### Netlify部署（推荐）
详细的部署步骤请查看 [NETLIFY_DEPLOYMENT.md](./NETLIFY_DEPLOYMENT.md)

**快速部署到Netlify：**
1. 将代码上传到GitHub
2. 在Netlify中导入GitHub仓库
3. 设置环境变量 `QWEN_API_KEY`
4. 点击部署即可

#### Vercel部署
详细的部署步骤请查看 [DEPLOYMENT.md](./DEPLOYMENT.md)

**快速部署到Vercel：**
1. 将代码上传到GitHub
2. 在Vercel中导入GitHub仓库
3. 设置环境变量 `QWEN_API_KEY`
4. 点击部署即可

## 📁 项目结构

```
珠小碳/
├── 珠小碳.html              # 前端页面
├── netlify/
│   └── functions/
│       └── chat.js          # Netlify Serverless Function
├── api/
│   └── chat.js              # Vercel API路由
├── server.py                # Python后端服务器
├── netlify.toml             # Netlify配置
├── vercel.json              # Vercel配置
├── package.json             # 项目配置
├── .gitignore               # Git忽略文件
├── NETLIFY_DEPLOYMENT.md    # Netlify部署指南
├── DEPLOYMENT.md            # Vercel部署指南
└── README.md                # 项目说明
```

## 🔧 配置说明

### API密钥配置

**本地开发：**
在 `server.py` 中修改：
```python
API_KEY = '你的千问API密钥'
```

**Netlify部署：**
在Netlify站点设置中添加环境变量：
- Key: `QWEN_API_KEY`
- Value: `你的千问API密钥`

**Vercel部署：**
在Vercel项目设置中添加环境变量：
- Name: `QWEN_API_KEY`
- Value: `你的千问API密钥`

## 🌐 访问地址

- **本地开发：** http://localhost:8000/珠小碳.html
- **Netlify部署：** https://你的站点名.netlify.app/珠小碳.html
- **Vercel部署：** https://你的项目名.vercel.app/珠小碳.html

## 📱 技术栈

- **前端：** HTML + CSS + JavaScript
- **后端：** Flask (Python) / Node.js (Netlify/Vercel)
- **AI模型：** 阿里云千问 (Qwen)
- **部署：** Netlify / Vercel

## 💡 使用说明

1. 打开珠小碳页面
2. 在输入框中输入问题
3. 点击发送按钮
4. 珠小碳会智能回答你的问题

**示例问题：**
- 坐公交积几分？
- 今天有什么低碳活动？
- 光盘行动怎么积分？

## 🎯 部署对比

| 特性 | Netlify | Vercel |
|------|---------|--------|
| 免费额度 | 100GB带宽/月 | 100GB带宽/月 |
| Serverless Functions | ✅ 支持 | ✅ 支持 |
| 部署速度 | 快 | 快 |
| 配置难度 | 简单 | 简单 |
| 国内访问 | 较好 | 较好 |

## 📄 许可证

MIT License

## 👨‍💻 作者

大学生创新实践项目

## 🙏 致谢

- 阿里云千问API
- 生态环境局指导（筹备中）

---

⚠️ **注意：** 本项目为大学生创新实践项目，非官方平台。