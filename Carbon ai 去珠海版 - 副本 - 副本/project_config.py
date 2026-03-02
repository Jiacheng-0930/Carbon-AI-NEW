import json

with open('miniprogram/project.config.json', 'r', encoding='utf-8') as f:
    config = json.load(f)

config['miniprogramRoot'] = 'miniprogram'
config['cloudfunctionRoot'] = 'cloudfunctions'
config['setting']['urlCheck'] = False

with open('project.config.json', 'w', encoding='utf-8') as f:
    json.dump(config, f, ensure_ascii=False, indent=2)

print('project.config.json updated')
