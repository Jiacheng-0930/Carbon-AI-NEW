const util = require('../../utils/util.js')
const UserData = require('../../utils/userData.js')
const { getRandomQuestions } = require('../../data/questions.js')

Page({
  data: {
    points: 0,
    quizStatus: '未答题',
    consecutiveDays: 0,
    totalCorrect: 0,
    quizBtnText: '开始今日答题',
    showQuiz: false,
    showResult: false,
    questions: [],
    currentIndex: 0,
    currentQuestion: {},
    earnedPoints: 0,
    answers: [],
    timerLeft: 30,
    timerPercent: 100,
    timerClass: '',
    timer: null,
    correctCount: 0,
    resultIcon: '🎉',
    resultText: '',
    resultExtra: '',
    isPractice: false,
    showRulesModal: false,
    showHistoryModal: false,
    showExplanationModal: false,
    historyList: [],
    leaderboard: [
      { rank: 1, name: '环保达人', score: 350, rankClass: 'gold' },
      { rank: 2, name: '低碳先锋', score: 280, rankClass: 'silver' },
      { rank: 3, name: '绿色使者', score: 245, rankClass: 'bronze' },
      { rank: 4, name: '节能小能手', score: 210, rankClass: 'normal' },
      { rank: 5, name: '地球卫士', score: 195, rankClass: 'normal' },
      { rank: 6, name: '碳减排者', score: 180, rankClass: 'normal' },
      { rank: 7, name: '绿色出行', score: 165, rankClass: 'normal' },
      { rank: 8, name: '光盘达人', score: 150, rankClass: 'normal' },
      { rank: 9, name: '垃圾分类', score: 135, rankClass: 'normal' },
      { rank: 10, name: '新手上路', score: 120, rankClass: 'normal' }
    ],
    showAIChat: false,
    aiMessages: [],
    aiInput: '',
    aiTyping: false,
    chatScrollTop: 0
  },

  onLoad() {
    this.loadStats()
  },

  onShow() {
    this.setData({
      points: UserData.getPoints()
    })
  },

  loadStats() {
    const hasAnswered = UserData.hasAnsweredToday()
    this.setData({
      points: UserData.getPoints(),
      quizStatus: hasAnswered ? '已完成 ✓' : '未答题',
      consecutiveDays: UserData.getConsecutiveDays(),
      totalCorrect: UserData.getTotalCorrectAnswers(),
      quizBtnText: hasAnswered ? '再来练习' : '开始今日答题'
    })
  },

  startQuiz() {
    const hasAnswered = UserData.hasAnsweredToday()
    const questions = getRandomQuestions(5)

    this.setData({
      showQuiz: true,
      showResult: false,
      questions: questions.map(q => ({
        ...q,
        options: q.options.map(opt => ({ text: opt.substring(3), selected: false, correct: false, wrong: false }))
      })),
      currentIndex: 0,
      earnedPoints: 0,
      answers: [],
      isPractice: hasAnswered
    })

    this.loadQuestion()
    this.startTimer()
  },

  loadQuestion() {
    const currentQuestion = this.data.questions[this.data.currentIndex]
    this.setData({
      currentQuestion,
      timerLeft: 30,
      timerPercent: 100,
      timerClass: ''
    })
  },

  startTimer() {
    this.clearTimer()
    this.data.timer = setInterval(() => {
      const timerLeft = this.data.timerLeft - 0.1
      if (timerLeft <= 0) {
        this.clearTimer()
        this.handleAnswer(null)
      } else {
        let timerClass = ''
        if (timerLeft <= 5) timerClass = 'danger'
        else if (timerLeft <= 10) timerClass = 'warning'

        this.setData({
          timerLeft,
          timerPercent: (timerLeft / 30) * 100,
          timerClass
        })
      }
    }, 100)
  },

  clearTimer() {
    if (this.data.timer) {
      clearInterval(this.data.timer)
      this.data.timer = null
    }
  },

  selectOption(e) {
    const optionIndex = e.currentTarget.dataset.index
    if (this.data.questions[this.data.currentIndex].options.some(o => o.selected || o.correct || o.wrong)) {
      return
    }
    this.handleAnswer(optionIndex)
  },

  handleAnswer(selectedIndex) {
    this.clearTimer()

    const q = this.data.questions[this.data.currentIndex]
    const options = [...q.options]
    const correctIndex = ['A', 'B', 'C', 'D'].indexOf(q.answer)
    const isCorrect = selectedIndex === correctIndex

    if (selectedIndex !== null) {
      options[selectedIndex].selected = true
    }
    options[correctIndex].correct = true
    if (selectedIndex !== null && selectedIndex !== correctIndex) {
      options[selectedIndex].wrong = true
    }

    const answers = [...this.data.answers]
    answers.push({
      question: q.question,
      userAnswer: selectedIndex !== null ? ['A', 'B', 'C', 'D'][selectedIndex] : null,
      correctAnswer: q.answer,
      isCorrect,
      explanation: q.explanation
    })

    let earnedPoints = this.data.earnedPoints
    if (isCorrect && !this.data.isPractice) {
      earnedPoints++
    }

    const questions = [...this.data.questions]
    questions[this.data.currentIndex].options = options

    this.setData({
      questions,
      answers,
      earnedPoints
    })

    setTimeout(() => {
      if (this.data.currentIndex < this.data.questions.length - 1) {
        this.setData({ currentIndex: this.data.currentIndex + 1 })
        this.loadQuestion()
        this.startTimer()
      } else {
        this.showResultPage()
      }
    }, 500)
  },

  showResultPage() {
    const correctCount = this.data.answers.filter(a => a.isCorrect).length
    let earnedPoints = this.data.earnedPoints
    let bonusMsg = ''

    if (!this.data.isPractice) {
      if (correctCount === 5) {
        earnedPoints += 2
        bonusMsg = '全对奖励 +2分！'
      }

      const consecutive = UserData.getConsecutiveDays() + 1
      if (consecutive === 7) {
        earnedPoints += 10
        bonusMsg += ' 连续7天奖励 +10分！'
      }
      if (consecutive === 30) {
        earnedPoints += 50
        bonusMsg += ' 连续30天奖励 +50分！'
      }

      if (earnedPoints > 0) {
        UserData.addPoints(Math.min(earnedPoints, 7), '每日答题奖励')
      }

      UserData.saveTodayAnswer({
        correctCount,
        totalQuestions: this.data.questions.length,
        pointsEarned: Math.min(earnedPoints, 7),
        isFirst: true,
        answers: this.data.answers
      })
    }

    let resultIcon = '🎉'
    if (correctCount < 2) resultIcon = '💪'
    else if (correctCount < 4) resultIcon = '👍'

    const resultText = this.data.isPractice
      ? '这是练习模式，继续加油！'
      : `获得 ${Math.min(earnedPoints, 7)} 积分，已连续答题 ${UserData.getConsecutiveDays()} 天`

    this.setData({
      showResult: true,
      correctCount,
      resultIcon,
      resultText,
      resultExtra: bonusMsg ? '🎁 ' + bonusMsg : '',
      points: UserData.getPoints()
    })
  },

  showExplanation() {
    this.setData({ showExplanationModal: true })
  },

  closeExplanation() {
    this.setData({ showExplanationModal: false })
  },

  practiceQuiz() {
    this.setData({
      showResult: false,
      isPractice: true
    })
    this.startQuiz()
  },

  backToMain() {
    this.clearTimer()
    this.setData({
      showQuiz: false,
      showResult: false
    })
    this.loadStats()
  },

  showRules() {
    this.setData({ showRulesModal: true })
  },

  closeRules() {
    this.setData({ showRulesModal: false })
  },

  showHistory() {
    const dailyAnswers = UserData.getData('dailyAnswers') || {}
    const dates = Object.keys(dailyAnswers).sort().reverse()
    const historyList = dates.slice(0, 30).map(date => ({
      date,
      ...dailyAnswers[date]
    }))

    this.setData({
      showHistoryModal: true,
      historyList
    })
  },

  closeHistory() {
    this.setData({ showHistoryModal: false })
  },

  navigateTo(e) {
    const url = e.currentTarget.dataset.url
    wx.navigateTo({ url })
  },

  toggleAIChat() {
    const show = !this.data.showAIChat
    if (show && this.data.aiMessages.length === 0) {
      this.setData({
        aiMessages: [{
          type: 'ai',
          text: '你好呀！我是碳普惠小助手～有什么问题随时问我哦！\n\n✨ 试试问：\n• 坐公交积几分？\n• 怎么获取碳积分？\n• 光盘行动怎么打卡？'
        }]
      })
    }
    this.setData({ showAIChat: show })
  },

  onAIInput(e) {
    this.setData({ aiInput: e.detail.value })
  },

  sendAIMsg() {
    const msg = this.data.aiInput.trim()
    if (!msg) return

    const newMessages = [...this.data.aiMessages, { type: 'user', text: msg }]
    this.setData({
      aiMessages: newMessages,
      aiInput: '',
      aiTyping: true
    })

    // 构建历史消息
    const history = this.data.aiMessages.slice(-6).map(m => ({
      role: m.type === 'ai' ? 'assistant' : 'user',
      content: m.text
    }))

    // 调用云函数
    wx.cloud.callFunction({
      name: 'ai-chat',
      data: {
        message: msg,
        history: history
      },
      success: (res) => {
        if (res.result && res.result.success) {
          this.setData({
            aiMessages: this.data.aiMessages.concat({ type: 'ai', text: res.result.reply }),
            aiTyping: false
          })
        } else {
          const backup = this.getAIReply(msg)
          this.setData({
            aiMessages: this.data.aiMessages.concat({ type: 'ai', text: backup }),
            aiTyping: false
          })
        }
      },
      fail: (err) => {
        console.error('云函数调用失败:', err)
        const backup = this.getAIReply(msg)
        this.setData({
          aiMessages: this.data.aiMessages.concat({ type: 'ai', text: backup }),
          aiTyping: false
        })
      }
    })
  },

  sendQuickQuestion(e) {
    const question = e.currentTarget.dataset.question
    this.setData({ aiInput: question })
    setTimeout(() => this.sendAIMsg(), 100)
  },

  getAIReply(msg) {
    const replies = {
      '坐公交积几分？': '🚌 乘坐公共交通出行的碳减排量计算规则：\n\n• 公交车：每趟约0.5-1积分\n• 地铁：每趟约1-2积分\n\n具体以当地政策为准，建议查看官方碳普惠平台获取最新数据哦！',
      '怎么获取碳积分？': '🌟 获取碳积分的方式有很多：\n\n📚 每日答题 - 答对得积分\n🚶 绿色出行 - 步行/骑行/公交\n🍽️ 光盘行动 - 饭前饭后拍照\n🌱 绿色贴吧 - 发帖互动\n♻️ 垃圾分类 - 正确分类投放\n\n坚持绿色生活，积分自然来！',
      '光盘行动怎么打卡？': '🍽️ 光盘行动打卡很简单：\n\n1. 饭前拍一张照片\n2. 饭后拍一张照片（证明光盘）\n3. 点击提交即可获得2分\n\n💡 小提示：\n• 每天可打卡2次\n• 连续7天额外+5分\n• 连续30天额外+30分'
    }

    const lowerMsg = msg.toLowerCase()
    for (let key in replies) {
      if (lowerMsg.includes(key.replace('？', '').replace('？', ''))) {
        return replies[key]
      }
    }

    if (lowerMsg.includes('公交') || lowerMsg.includes('地铁') || lowerMsg.includes('出行')) {
      return replies['坐公交积几分？']
    }
    if (lowerMsg.includes('积分') || lowerMsg.includes('怎么赚') || lowerMsg.includes('怎么得')) {
      return replies['怎么获取碳积分？']
    }
    if (lowerMsg.includes('光盘') || lowerMsg.includes('吃饭') || lowerMsg.includes('拍照')) {
      return replies['光盘行动怎么打卡？']
    }

    const defaultReplies = [
      '这是个好问题！碳普惠是鼓励绿色生活的平台，通过各种环保行为获得积分，积分可以兑换各种福利哦～',
      '嗯嗯，关于这个问题，建议你可以：\n\n1. 查看各页面的"规则说明"\n2. 点击个人中心了解数据统计\n3. 尝试各种功能亲自体验\n\n有具体问题随时问我！',
      '这个问题让我想想...\n\n简单来说，碳普惠就是让你的绿色生活变得更有价值！走路、骑车、不浪费食物...这些环保行为都能获得积分，积分可以兑换福利哦！'
    ]
    return defaultReplies[Math.floor(Math.random() * defaultReplies.length)]
  },

  empty() { },

  onUnload() {
    this.clearTimer()
  }
})
