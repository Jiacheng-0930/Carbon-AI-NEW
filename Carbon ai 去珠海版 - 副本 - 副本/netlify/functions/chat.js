const API_KEY = process.env.QWEN_API_KEY || 'sk-4eae3909ff47403094c55e62ce6cc339';

exports.handler = async (event, context) => {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed' })
    };
  }

  try {
    const { message } = JSON.parse(event.body);

    if (!message) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: '消息不能为空' })
      };
    }

    const response = await fetch('https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'qwen-turbo',
        input: {
          messages: [
            {
              role: 'system',
              content: '你是碳普惠小助手，专门回答关于碳普惠政策、积分规则、低碳生活等问题。回答要友好、简洁，使用emoji表情让对话更生动。'
            },
            {
              role: 'user',
              content: message
            }
          ]
        },
        parameters: {
          result_format: 'message'
        }
      })
    });

    const result = await response.json();

    if (response.ok && result.output && result.output.choices && result.output.choices[0]) {
      const reply = result.output.choices[0].message.content;
      return {
        statusCode: 200,
        body: JSON.stringify({ reply })
      };
    } else {
      const errorMsg = result.error?.message || '未知错误';
      return {
        statusCode: 500,
        body: JSON.stringify({ error: `API调用失败: ${errorMsg}` })
      };
    }
  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: `服务器错误: ${error.message}` })
    };
  }
};