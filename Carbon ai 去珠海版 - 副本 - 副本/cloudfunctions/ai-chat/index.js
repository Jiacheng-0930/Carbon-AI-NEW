const cloud = require('wx-server-sdk')
const https = require('https')

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})

function callQwen(messages) {
  return new Promise((resolve, reject) => {
    const apiKey = 'sk-4eae3909ff47403094c55e62ce6cc339'

    const data = JSON.stringify({
      model: 'qwen-turbo',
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
            reject(new Error('API返回格式异常: ' + result))
          }
        } catch (e) {
          reject(new Error('解析失败: ' + result))
        }
      })
    })

    req.on('error', reject)
    req.write(data)
    req.end()
  })
}

exports.main = async (event, context) => {
  const { message, history } = event

  try {
    let messages = []

    if (history && history.length > 0) {
      messages = messages.concat(history)
    }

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
