// 云函数入口文件
const cloud = require('wx-server-sdk')
const https = require('https')

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})

// 调用通义千问API
function callQwen(messages) {
  return new Promise((resolve, reject) => {
    const apiKey = process.env.DASHSCOPE_API_KEY || '你的API_KEY' // 建议用环境变量

    const data = JSON.stringify({
      model: 'qwen-turbo', // 或 qwen-plus, qwen-max
      input: {
        messages: messages
      },
      parameters: {
        temperature: 0.7,
        max_tokens: 1000
      }
    })

    const options = {
      hostname: 'dashscope.aliyuncs.com',
      path: '/api/v1/services/aigc/text-generation/generation',
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(data)
      }
    }

    const req = https.request(options, (res) => {
      let result = ''
      res.on('data', (chunk) => { result += chunk })
      res.on('end', () => {
        try {
          const json = JSON.parse(result)
          if (json.output && json.output.choices && json.output.choices[0]) {
            resolve(json.output.choices[0].message.content)
          } else {
            reject(new Error('API返回格式异常'))
          }
        } catch (e) {
          reject(e)
        }
      })
    })

    req.on('error', reject)
    req.write(data)
    req.end()
  })
}

// 云函数入口函数
exports.main = async (event, context) => {
  const { message, history } = event

  try {
    // 构建消息历史
    let messages = []

    // 添加历史对话
    if (history && history.length > 0) {
      messages = messages.concat(history)
    }

    // 添加当前用户消息
    messages.push({
      role: 'user',
      content: message
    })

    const reply = await callQwen(messages)

    return {
      success: true,
      reply: reply
    }
  } catch (error) {
    console.error('AI调用失败:', error)
    return {
      success: false,
      error: error.message
    }
  }
}
