const util = require('../../utils/util.js')
const UserData = require('../../utils/userData.js')

Page({
  data: {
    honors: [],
    totalPoints: 0,
    allHonors: []
  },

  onShow() {
    this.loadHonors()
    this.loadStats()
  },

  loadHonors() {
    const unlockedHonors = UserData.getHonors() || []
    const unlockedIds = new Set(unlockedHonors.map(h => h.id))

    const allHonors = [
      { id: 'first_answer', icon: '📚', name: '初出茅庐', requirement: '完成第一次答题', unlocked: false },
      { id: 'answer_7', icon: '🎯', name: '答题达人', requirement: '连续答题7天', unlocked: false },
      { id: 'answer_30', icon: '🏆', name: '坚持不懈', requirement: '连续答题30天', unlocked: false },
      { id: 'walk_10', icon: '🚶', name: '步行新手', requirement: '累计步行10公里', unlocked: false },
      { id: 'walk_100', icon: '🥇', name: '步行健将', requirement: '累计步行100公里', unlocked: false },
      { id: 'bike_50', icon: '🚴', name: '骑行新手', requirement: '累计骑行50公里', unlocked: false },
      { id: 'bike_500', icon: '🏅', name: '骑行达人', requirement: '累计骑行500公里', unlocked: false },
      { id: 'plate_7', icon: '🍽️', name: '光盘先锋', requirement: '连续光盘打卡7天', unlocked: false },
      { id: 'plate_30', icon: '🌟', name: '节约标兵', requirement: '连续光盘打卡30天', unlocked: false },
      { id: 'points_100', icon: '💎', name: '积分达人', requirement: '累计获得100积分', unlocked: false },
      { id: 'points_1000', icon: '👑', name: '碳金会员', requirement: '累计获得1000积分', unlocked: false },
      { id: 'post_5', icon: '📝', name: '分享达人', requirement: '发布5篇帖子', unlocked: false }
    ]

    const totalStats = UserData.getTotalStats()
    const consecutiveDays = UserData.getConsecutiveDays()
    const plateStreak = UserData.getPlateStreak()
    const totalPoints = UserData.getPoints()
    const hasAnswered = UserData.getData('dailyAnswers') && Object.keys(UserData.getData('dailyAnswers')).length > 0
    const postCount = UserData.getForumPosts().length

    allHonors.forEach(honor => {
      if (unlockedIds.has(honor.id)) {
        honor.unlocked = true
        return
      }

      let shouldUnlock = false
      switch (honor.id) {
        case 'first_answer':
          shouldUnlock = hasAnswered
          break
        case 'answer_7':
          shouldUnlock = consecutiveDays >= 7
          break
        case 'answer_30':
          shouldUnlock = consecutiveDays >= 30
          break
        case 'walk_10':
          shouldUnlock = totalStats.walkDistance >= 10
          break
        case 'walk_100':
          shouldUnlock = totalStats.walkDistance >= 100
          break
        case 'bike_50':
          shouldUnlock = totalStats.bikeDistance >= 50
          break
        case 'bike_500':
          shouldUnlock = totalStats.bikeDistance >= 500
          break
        case 'plate_7':
          shouldUnlock = plateStreak >= 7
          break
        case 'plate_30':
          shouldUnlock = plateStreak >= 30
          break
        case 'points_100':
          shouldUnlock = totalPoints >= 100
          break
        case 'points_1000':
          shouldUnlock = totalPoints >= 1000
          break
        case 'post_5':
          shouldUnlock = postCount >= 5
          break
      }

      if (shouldUnlock) {
        honor.unlocked = true
        const newHonor = {
          id: honor.id,
          icon: honor.icon,
          name: honor.name,
          desc: honor.requirement,
          date: util.today()
        }
        UserData.addHonor(newHonor)
        unlockedHonors.push(newHonor)
      }
    })

    const honors = allHonors.filter(h => h.unlocked).map(h => ({
      id: h.id,
      icon: h.icon,
      name: h.name,
      desc: h.requirement,
      unlocked: true,
      date: unlockedHonors.find(uh => uh.id === h.id)?.date || ''
    }))

    this.setData({
      honors,
      allHonors,
      totalPoints
    })
  },

  loadStats() {
    this.setData({
      totalPoints: UserData.getPoints()
    })
  },

  goHome() {
    wx.navigateBack()
  }
})
