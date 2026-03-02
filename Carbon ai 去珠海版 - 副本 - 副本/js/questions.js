const questions = [
  {
    id: 1,
    category: 'low_carbon',
    difficulty: 'easy',
    question: '以下哪种出行方式最环保？',
    options: ['A. 私家车', 'B. 公交车', 'C. 自行车', 'D. 出租车'],
    answer: 'C',
    explanation: '自行车是零排放的出行方式，完全不消耗化石燃料，是最环保的选择。'
  },
  {
    id: 2,
    category: 'low_carbon',
    difficulty: 'easy',
    question: '全球气候变暖主要是什么原因造成的？',
    options: ['A. 太阳活动', 'B. 火山爆发', 'C. 人类活动排放温室气体', 'D. 自然周期'],
    answer: 'C',
    explanation: '科学研究表明，人类活动尤其是化石燃料燃烧产生的温室气体排放是全球变暖的主要原因。'
  },
  {
    id: 3,
    category: 'low_carbon',
    difficulty: 'easy',
    question: '以下哪种能源是可再生能源？',
    options: ['A. 煤炭', 'B. 石油', 'C. 天然气', 'D. 太阳能'],
    answer: 'D',
    explanation: '太阳能是可再生能源，可以持续利用，而煤炭、石油、天然气都是不可再生的化石燃料。'
  },
  {
    id: 4,
    category: 'low_carbon',
    difficulty: 'medium',
    question: '"碳中和"是什么意思？',
    options: ['A. 完全不产生碳排放', 'B. 产生的碳排放量与吸收量相等', 'C. 只使用可再生能源', 'D. 禁止使用化石燃料'],
    answer: 'B',
    explanation: '碳中和是指企业、团体或个人在一定时间内产生的碳排放量，通过植树造林、节能减排等形式抵消自身产生的二氧化碳排放量，实现二氧化碳"零排放"。'
  },
  {
    id: 5,
    category: 'low_carbon',
    difficulty: 'medium',
    question: '以下哪种行为最能有效减少碳排放？',
    options: ['A. 随手关灯', 'B. 少开一天车', 'C. 减少使用塑料袋', 'D. 节约用水'],
    answer: 'B',
    explanation: '交通运输是碳排放的主要来源之一，少开一天车可以显著减少碳排放，效果远大于其他选项。'
  },
  {
    id: 6,
    category: 'low_carbon',
    difficulty: 'medium',
    question: '中国提出的"双碳目标"是指什么？',
    options: ['A. 2030年碳达峰，2060年碳中和', 'B. 2025年碳达峰，2050年碳中和', 'C. 2035年碳达峰，2070年碳中和', 'D. 2040年碳达峰，2080年碳中和'],
    answer: 'A',
    explanation: '中国提出2030年前实现碳达峰，2060年前实现碳中和的双碳目标。'
  },
  {
    id: 7,
    category: 'low_carbon',
    difficulty: 'hard',
    question: '以下哪种温室气体的温室效应最强？',
    options: ['A. 二氧化碳', 'B. 甲烷', 'C. 氧化亚氮', 'D. 氟利昂'],
    answer: 'D',
    explanation: '氟利昂的温室效应是二氧化碳的数千倍，但由于其在大气中的含量较少，二氧化碳仍是主要的温室气体。'
  },
  {
    id: 8,
    category: 'low_carbon',
    difficulty: 'hard',
    question: '碳交易市场的主要运作机制是什么？',
    options: ['A. 政府直接补贴', 'B. 碳排放配额交易', 'C. 税收减免', 'D. 技术转让'],
    answer: 'B',
    explanation: '碳交易市场通过设定碳排放配额上限，允许企业之间进行配额交易，以市场化手段促进减排。'
  },
  {
    id: 9,
    category: 'low_carbon',
    difficulty: 'easy',
    question: '以下哪种物品可以循环利用？',
    options: ['A. 电池', 'B. 纸巾', 'C. 塑料瓶', 'D. 烟头'],
    answer: 'C',
    explanation: '塑料瓶可以回收再利用，而其他选项中的物品难以回收或属于有害垃圾。'
  },
  {
    id: 10,
    category: 'low_carbon',
    difficulty: 'easy',
    question: '纸张应该放入什么颜色的垃圾桶？',
    options: ['A. 红色', 'B. 蓝色', 'C. 绿色', 'D. 灰色'],
    answer: 'B',
    explanation: '蓝色垃圾桶用于收集可回收物，包括纸张、塑料、玻璃、金属等。'
  },
  {
    id: 11,
    category: 'practice',
    difficulty: 'easy',
    question: '在家做饭时，以下哪种做法更节能？',
    options: ['A. 大火炒菜', 'B. 小火慢炖', 'C. 用微波炉加热', 'D. 提前解冻食材'],
    answer: 'D',
    explanation: '提前解冻食材可以减少烹饪时间，节省能源。'
  },
  {
    id: 12,
    category: 'practice',
    difficulty: 'easy',
    question: '夏天使用空调时，多少度的设置最节能？',
    options: ['A. 18°C', 'B. 22°C', 'C. 26°C', 'D. 30°C'],
    answer: 'C',
    explanation: '26°C是国家推荐的空调温度，既能保持舒适，又能有效节约能源。'
  },
  {
    id: 13,
    category: 'practice',
    difficulty: 'medium',
    question: '购买水果时，以下哪种包装最环保？',
    options: ['A. 塑料保鲜袋', 'B. 自带布袋子', 'C. 塑料托盘', 'D. 保鲜膜'],
    answer: 'B',
    explanation: '自带布袋子可以重复使用，大大减少塑料垃圾。'
  },
  {
    id: 14,
    category: 'practice',
    difficulty: 'medium',
    question: '以下哪种方式处理厨余垃圾最环保？',
    options: ['A. 扔进垃圾桶', 'B. 冲入下水道', 'C. 堆肥处理', 'D. 焚烧'],
    answer: 'C',
    explanation: '堆肥可以将厨余垃圾转化为有机肥料，实现资源循环利用。'
  },
  {
    id: 15,
    category: 'practice',
    difficulty: 'hard',
    question: '选购家电时，哪个能效等级最节能？',
    options: ['A. 一级能效', 'B. 二级能效', 'C. 三级能效', 'D. 四级能效'],
    answer: 'A',
    explanation: '一级能效是最高能效等级，表示产品最节能。'
  },
  {
    id: 16,
    category: 'practice',
    difficulty: 'easy',
    question: '手机充满电后应该怎么做？',
    options: ['A. 继续插着充电', 'B. 拔掉充电器', 'C. 关机充电', 'D. 边玩边充'],
    answer: 'B',
    explanation: '手机充满电后及时拔掉充电器，可以节约待机耗电，延长充电器寿命。'
  },
  {
    id: 17,
    category: 'practice',
    difficulty: 'medium',
    question: '洗衣服时，以下哪种做法最节水？',
    options: ['A. 手洗', 'B. 少量衣服用洗衣机', 'C. 攒够足量再用洗衣机', 'D. 用热水洗'],
    answer: 'C',
    explanation: '攒够足量衣服再用洗衣机可以充分利用每次洗涤，减少总的用水量。'
  },
  {
    id: 18,
    category: 'practice',
    difficulty: 'hard',
    question: 'LED灯比白炽灯节能多少？',
    options: ['A. 约30%', 'B. 约50%', 'C. 约70%', 'D. 约80%以上'],
    answer: 'D',
    explanation: 'LED灯的能效是白炽灯的5-8倍，可节约80%以上的电能。'
  },
  {
    id: 19,
    category: 'low_carbon',
    difficulty: 'medium',
    question: '以下哪种食物的碳足迹最低？',
    options: ['A. 牛肉', 'B. 猪肉', 'C. 鸡肉', 'D. 蔬菜'],
    answer: 'D',
    explanation: '蔬菜的生产过程碳排放远低于肉类，其中牛肉的碳足迹最高。'
  },
  {
    id: 20,
    category: 'low_carbon',
    difficulty: 'hard',
    question: '碳足迹的计算范围Scope 1指的是？',
    options: ['A. 直接排放', 'B. 间接排放（外购能源）', 'C. 价值链上下游排放', 'D. 员工通勤排放'],
    answer: 'A',
    explanation: 'Scope 1指企业拥有或控制的排放源产生的直接温室气体排放。'
  }
];

function getRandomQuestions(count = 5) {
  const lowCarbon = questions.filter(q => q.category === 'low_carbon');
  const practice = questions.filter(q => q.category === 'practice');
  
  const shuffledLowCarbon = [...lowCarbon].sort(() => Math.random() - 0.5);
  const shuffledPractice = [...practice].sort(() => Math.random() - 0.5);
  
  const selected = [
    ...shuffledLowCarbon.slice(0, Math.ceil(count / 2)),
    ...shuffledPractice.slice(0, Math.floor(count / 2))
  ];
  
  return selected.sort(() => Math.random() - 0.5).slice(0, count);
}
