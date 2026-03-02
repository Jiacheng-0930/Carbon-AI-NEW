import os
import re
import sys
import pymysql.cursors
from flask import Flask, request, jsonify, send_from_directory
import requests

# 初始化 Flask 应用
app = Flask(__name__)

# === 1. 数据库连接配置 ===
DB_CONFIG = {
    'host': os.getenv("DB_HOST", "localhost"),
    'user': os.getenv("DB_USER", "root"),
    'password': os.getenv("DB_PASS", ""),
    'database': os.getenv("DB_NAME", "carbon_db"),
    'charset': 'utf8mb4',
    'cursorclass': pymysql.cursors.DictCursor
}

def get_db_connection():
    """获取数据库连接"""
    return pymysql.connect(**DB_CONFIG)

# === 2. 用户注册接口（原生 SQL）===
@app.route('/api/register', methods=['POST'])
def register():
    data = request.get_json()
    phone = data.get('phone')
    password = data.get('password')

    if not phone or not password:
        return jsonify({"success": False, "message": "手机号和密码不能为空"}), 400

    if not re.match(r'^1[3-9]\d{9}$', phone):
        return jsonify({"success": False, "message": "手机号格式不正确"}), 400

    if len(password) < 6:
        return jsonify({"success": False, "message": "密码至少6位"}), 400

    try:
        connection = get_db_connection()
        with connection.cursor() as cursor:
            # 检查是否已存在
            cursor.execute("SELECT id FROM user WHERE phone = %s", (phone,))
            if cursor.fetchone():
                return jsonify({"success": False, "message": "该手机号已注册"}), 409

            # 插入新用户（密码明文存储，仅用于演示！）
            cursor.execute(
                "INSERT INTO user (phone, password_hash) VALUES (%s, %s)",
                (phone, password)  # ⚠️ 实际项目请用 generate_password_hash
            )
            connection.commit()
        connection.close()
        return jsonify({"success": True, "message": "注册成功！"})
    
    except Exception as e:
        print(f"数据库错误: {e}", file=sys.stderr)
        return jsonify({"success": False, "message": "服务器内部错误"}), 500

# === 3. AI 聊天接口（保持不变）===
DASHSCOPE_API_KEY = os.getenv("DASHSCOPE_API_KEY")
if not DASHSCOPE_API_KEY:
    print("❌ 请在 .env 中设置 DASHSCOPE_API_KEY！", file=sys.stderr)

@app.route('/api/chat', methods=['POST'])
def chat():
    if not DASHSCOPE_API_KEY:
        return jsonify({"reply": "🐬 AI服务未配置，请联系管理员"}), 500

    user_message = request.json.get("message", "").strip()
    if not user_message:
        return jsonify({"reply": "请输入您的问题"}), 400

    url = "https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation"
    headers = {
        "Authorization": f"Bearer {DASHSCOPE_API_KEY}",
        "Content-Type": "application/json"
    }
    payload = {
        "model": "qwen-turbo",
        "input": {
            "messages": [
                {"role": "system", "content": ""},
                {"role": "user", "content": user_message}
            ]
    }

    try:
        response = requests.post(url, json=payload, headers=headers, timeout=10)
        if response.status_code == 200:
            result = response.json()
            reply = result.get("output", {}).get("text", "抱歉，我暂时无法回答这个问题。")
            return jsonify({"reply": reply})
        else:
            return jsonify({"reply": "服务繁忙，请稍后再试~ 🐬"}), 502
    except Exception as e:
        print(f"AI 接口错误: {e}", file=sys.stderr)
        return jsonify({"reply": "网络错误，请检查后端日志 🐬"}), 500

# === 4. 静态文件服务 ===
FRONTEND_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'frontend')

@app.route('/')
def index():
    return send_from_directory(FRONTEND_DIR, '珠小碳_new.html')

@app.route('/<path:filename>')
def static_files(filename):
    return send_from_directory(FRONTEND_DIR, filename)

# === 5. 启动 ===
if __name__ == '__main__':
    print("\n🚀 碳普惠后端启动成功！（使用原生 PyMySQL）")
    print("- 注册接口：POST /api/register")
    print("- 聊天接口：POST /api/chat")
    app.run(host='0.0.0.0', port=5000, debug=False)