import json
import os

cloud_dir = 'cloudfunctions/ai-chat'
os.makedirs(cloud_dir, exist_ok=True)

package = {
    "name": "ai-chat",
    "version": "1.0.0",
    "description": "通义千问AI聊天",
    "main": "index.js",
    "dependencies": {
        "wx-server-sdk": "~2.6.3"
    },
    "scripts": {
        "test": "echo \"Error: no test specified\" && exit 1"
    },
    "author": "",
    "license": "ISC"
}

with open(f'{cloud_dir}/package.json', 'w', encoding='utf-8') as f:
    json.dump(package, f, ensure_ascii=False, indent=2)

print('package.json created')
