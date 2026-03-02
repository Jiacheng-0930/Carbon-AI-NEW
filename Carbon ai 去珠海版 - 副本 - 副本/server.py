from flask import Flask, request, jsonify
from flask_cors import CORS
import requests

app = Flask(__name__)
CORS(app)

API_KEY = 'sk-4eae3909ff47403094c55e62ce6cc339'

@app.route('/api/chat', methods=['POST'])
def chat():
    try:
        data = request.json
        user_message = data.get('message', '')
        
        if not user_message:
            return jsonify({'error': '消息不能为空'}), 400
        
        response = requests.post(
            'https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation',
            headers={
                'Authorization': f'Bearer {API_KEY}',
                'Content-Type': 'application/json'
            },
            json={
                'model': 'qwen-turbo',
                'input': {
                    'messages': [
                        {
                            'role': 'system',
                            'content': '你是碳普惠小助手，专门回答关于碳普惠政策、积分规则、低碳生活等问题。回答要友好、简洁，使用emoji表情让对话更生动。'
                        },
                        {
                            'role': 'user',
                            'content': user_message
                        }
                    ]
                },
                'parameters': {
                    'result_format': 'message'
                }
            },
            timeout=30
        )
        
        result = response.json()
        
        if response.status_code == 200 and result.get('output') and result['output'].get('choices'):
            reply = result['output']['choices'][0]['message']['content']
            return jsonify({'reply': reply})
        else:
            error_msg = result.get('error', {}).get('message', '未知错误')
            return jsonify({'error': f'API调用失败: {error_msg}'}), 500
            
    except requests.exceptions.Timeout:
        return jsonify({'error': '请求超时，请稍后重试'}), 504
    except requests.exceptions.RequestException as e:
        return jsonify({'error': f'网络错误: {str(e)}'}), 500
    except Exception as e:
        return jsonify({'error': f'服务器错误: {str(e)}'}), 500

@app.route('/health', methods=['GET'])
def health():
    return jsonify({'status': 'ok'})

if __name__ == '__main__':
    print('🚀 碳普惠后端服务启动中...')
    print('📡 服务地址: http://localhost:5000')
    print('💡 前端页面请访问: http://localhost:8000/珠小碳_new.html')
    app.run(host='0.0.0.0', port=5000, debug=True)