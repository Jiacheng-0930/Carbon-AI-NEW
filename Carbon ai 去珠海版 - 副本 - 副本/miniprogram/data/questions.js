const questions = [
  {
    question: '以下哪种出行方式最环保？',
    options: ['A. 开私家车', 'B. 坐公交车', 'C. 骑自行车', 'D. 打出租车'],
    answer: 'C',
    explanation: '骑自行车是零排放的出行方式，完全不消耗化石燃料，是最环保的选择。'
  },
  {
    question: '空调夏天设置多少度既舒适又环保？',
    options: ['A. 16度', 'B. 20度', 'C. 26度', 'D. 30度'],
    answer: 'C',
    explanation: '空调设置在26度既能保持舒适，又能有效节约能源，减少碳排放。'
  },
  {
    question: '以下哪种垃圾可以回收再利用？',
    options: ['A. 电池', 'B. 废纸', 'C. 烟头', 'D. 陶瓷'],
    answer: 'B',
    explanation: '废纸可以回收再利用制成新的纸张，是重要的可回收资源。'
  },
  {
    question: '"光盘行动"是指什么？',
    options: ['A. 只吃光盘子装的食物', 'B. 不浪费粮食，吃光食物', 'C. 收集旧光盘', 'D. 只用光盘子吃饭'],
    answer: 'B',
    explanation: '光盘行动倡导厉行节约，反对铺张浪费，带动大家珍惜粮食、吃光盘子中的食物。'
  },
  {
    question: '以下哪种行为有助于减少碳足迹？',
    options: ['A. 频繁网购', 'B. 随手关灯', 'C. 使用一次性餐具', 'D. 长时间开空调'],
    answer: 'B',
    explanation: '随手关灯可以节约用电，减少发电产生的碳排放。'
  },
  {
    question: '绿色植物对环境的主要好处是什么？',
    options: ['A. 提供木材', 'B. 吸收二氧化碳释放氧气', 'C. 遮阴', 'D. 美化环境'],
    answer: 'B',
    explanation: '绿色植物通过光合作用吸收二氧化碳并释放氧气，有助于净化空气和减缓气候变化。'
  },
  {
    question: '以下哪种购物方式更环保？',
    options: ['A. 用一次性塑料袋', 'B. 用环保购物袋', 'C. 不买任何东西', 'D. 用商家提供的购物袋'],
    answer: 'B',
    explanation: '使用可重复使用的环保购物袋可以减少塑料袋造成的白色污染。'
  },
  {
    question: '步行或骑自行车代替开车出行，每公里可以减少约多少碳排放？',
    options: ['A. 50克', 'B. 100克', 'C. 200克', 'D. 500克'],
    answer: 'C',
    explanation: '一般私家车每公里碳排放约200克左右，步行或骑车可以完全避免这些排放。'
  },
  {
    question: '以下哪种水的使用方式最节水？',
    options: ['A. 长流水洗手', 'B. 用盆接水洗手', 'C. 感应水龙头', 'D. 不关水龙头'],
    answer: 'B',
    explanation: '用盆接水洗手可以控制用水量，比长流水节约很多水。'
  },
  {
    question: '旧衣服应该怎么处理最环保？',
    options: ['A. 直接扔掉', 'B. 捐赠或回收', 'C. 烧掉', 'D. 扔到海里'],
    answer: 'B',
    explanation: '捐赠给需要的人或送到专门的回收机构进行再利用，是最环保的处理方式。'
  },
  {
    question: '我国的植树节是每年的哪一天？',
    options: ['A. 1月1日', 'B. 3月12日', 'C. 5月1日', 'D. 10月1日'],
    answer: 'B',
    explanation: '我国的植树节是每年3月12日，这一天也是孙中山先生逝世纪念日。'
  },
  {
    question: '世界地球日是每年的哪一天？',
    options: ['A. 4月22日', 'B. 5月1日', 'C. 6月5日', 'D. 9月10日'],
    answer: 'A',
    explanation: '世界地球日是每年4月22日，旨在提高公众对环境问题的意识。'
  },
  {
    question: '世界环境日是每年的哪一天？',
    options: ['A. 3月12日', 'B. 4月22日', 'C. 6月5日', 'D. 12月1日'],
    answer: 'C',
    explanation: '世界环境日是每年6月5日，由联合国设立以促进全球环境保护意识。'
  },
  {
    question: '以下哪种能源是可再生能源？',
    options: ['A. 煤炭', 'B. 石油', 'C. 天然气', 'D. 太阳能'],
    answer: 'D',
    explanation: '太阳能是可再生能源，取之不尽用之不竭，且使用过程中不会产生污染。'
  },
  {
    question: '造成全球气候变暖的主要温室气体是什么？',
    options: ['A. 氧气', 'B. 氮气', 'C. 二氧化碳', 'D. 氢气'],
    answer: 'C',
    explanation: '二氧化碳是最主要的温室气体，人类活动大量燃烧化石燃料导致其浓度上升。'
  },
  {
    question: '以下哪种食物的碳足迹最低？',
    options: ['A. 牛肉', 'B. 猪肉', 'C. 鸡肉', 'D. 蔬菜'],
    answer: 'D',
    explanation: '蔬菜类食物的碳足迹最低，畜牧业尤其是养牛业会产生大量碳排放。'
  },
  {
    question: '"碳中和"是指什么？',
    options: ['A. 不产生任何碳排放', 'B. 产生的碳和吸收的碳平衡', 'C. 只使用煤炭', 'D. 禁止使用碳'],
    answer: 'B',
    explanation: '碳中和是指通过各种方式抵消产生的碳排放，实现碳的净零排放。'
  },
  {
    question: '中国提出要在哪一年前实现"双碳"目标中的碳达峰？',
    options: ['A. 2025年', 'B. 2030年', 'C. 2050年', 'D. 2060年'],
    answer: 'B',
    explanation: '中国提出2030年前实现碳达峰，2060年前实现碳中和的"双碳"目标。'
  },
  {
    question: '以下哪种做法不利于节约用纸？',
    options: ['A. 双面打印', 'B. 电子发票', 'C. 一次性纸巾擦手', 'D. 电子书'],
    answer: 'C',
    explanation: '使用一次性纸巾擦手会消耗大量纸张，可以用毛巾代替更环保。'
  },
  {
    question: '废电池应该投放到哪类垃圾桶？',
    options: ['A. 可回收物', 'B. 厨余垃圾', 'C. 有害垃圾', 'D. 其他垃圾'],
    answer: 'C',
    explanation: '废电池含有重金属等有害物质，属于有害垃圾，需要专门处理。'
  }
]

function getRandomQuestions(count) {
  const shuffled = [...questions].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, count)
}

module.exports = {
  questions,
  getRandomQuestions
}
