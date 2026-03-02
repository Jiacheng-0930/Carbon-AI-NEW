import json

config = {
    "permissions": {
        "openapi": []
    }
}

with open('cloudfunctions/ai-chat/config.json', 'w', encoding='utf-8') as f:
    json.dump(config, f, ensure_ascii=False, indent=2)

print('config.json created')
