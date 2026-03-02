const util = require('../../utils/util.js')
const UserData = require('../../utils/userData.js')
const app = getApp()

Page({
  data: {
    userInfo: {},
    isLoggedIn: false,
    points: 0,
    totalWalk: 0,
    totalBike: 0,
    totalCarbon: 0,
    answerDays: 0,
    pointsHistory: []
  },

  onShow() {
    this.loadData()
  },

  loadData() {
    const userData = UserData.getData('userData') || {}
    const totalStats = UserData.getTotalStats()
    const dailyAnswers = UserData.getData('dailyAnswers') || {}
    const history = UserData.getPointsHistory() || []

    const pointsHistory = history.slice(0, 50).map(item => ({
      ...item,
      dateText: this.formatDateText(item.date)
    }))

    this.setData({
      userInfo: app.globalData.userInfo || userData.userInfo || {},
      isLoggedIn: app.globalData.isLoggedIn || userData.isLoggedIn || false,
      points: UserData.getPoints(),
      totalWalk: totalStats.walkDistance || 0,
      totalBike: totalStats.bikeDistance || 0,
      totalCarbon: totalStats.carbon || 0,
      answerDays: Object.keys(dailyAnswers).length,
      pointsHistory
    })
  },

  formatDateText(dateStr) {
    if (!dateStr) return ''
    const date = new Date(dateStr)
    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const itemDate = new Date(date.getFullYear(), date.getMonth(), date.getDate())
    const diffDays = Math.floor((today - itemDate) / (1000 * 60 * 60 * 24))

    if (diffDays === 0) {
      return '今天 ' + util.formatNumber(date.getHours()) + ':' + util.formatNumber(date.getMinutes())
    } else if (diffDays === 1) {
      return '昨天 ' + util.formatNumber(date.getHours()) + ':' + util.formatNumber(date.getMinutes())
    } else if (diffDays < 7) {
      return diffDays + '天前'
    } else {
      return date.getFullYear() + '-' + util.formatNumber(date.getMonth() + 1) + '-' + util.formatNumber(date.getDate())
    }
  },

  handleLogin() {
    wx.getUserProfile({
      desc: '用于完善用户资料',
      success: (res) => {
        app.globalData.userInfo = res.userInfo
        app.globalData.isLoggedIn = true

        UserData.setData('userData', {
          userInfo: res.userInfo,
          isLoggedIn: true
        })

        this.setData({
          userInfo: res.userInfo,
          isLoggedIn: true
        })

        wx.showToast({ title: '登录成功！', icon: 'success' })
      },
      fail: () => {
        wx.showToast({ title: '登录失败', icon: 'none' })
      }
    })
  },

  goHome() {
    wx.navigateBack()
  },

  clearData() {
    wx.showModal({
      title: '确认清除',
      content: '确定要清除所有数据吗？此操作不可恢复。',
      success: (res) => {
        if (res.confirm) {
          wx.clearStorageSync()
          wx.showToast({ title: '数据已清除', icon: 'success' })
          setTimeout(() => {
            this.loadData()
          }, 1000)
        }
      }
    })
  }
})
