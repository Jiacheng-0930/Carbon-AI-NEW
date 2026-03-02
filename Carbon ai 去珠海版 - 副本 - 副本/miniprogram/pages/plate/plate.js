const util = require('../../utils/util.js')
const UserData = require('../../utils/userData.js')

Page({
  data: {
    todayCount: 0,
    streak: 0,
    beforePhoto: '',
    afterPhoto: '',
    canSubmit: false,
    recordList: []
  },

  onShow() {
    this.loadStats()
    this.loadRecords()
  },

  loadStats() {
    const todayCount = UserData.getTodayPlateCount()
    const streak = UserData.getPlateStreak()

    this.setData({
      todayCount,
      streak
    })
  },

  loadRecords() {
    const plateHistory = UserData.getData('plateHistory') || {}
    const dates = Object.keys(plateHistory).sort().reverse()
    const recordList = dates.slice(0, 30).map(date => ({
      date,
      count: plateHistory[date].count
    }))

    this.setData({ recordList })
  },

  chooseBeforePhoto() {
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        this.setData({
          beforePhoto: res.tempFiles[0].tempFilePath
        })
        this.checkCanSubmit()
      }
    })
  },

  chooseAfterPhoto() {
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        this.setData({
          afterPhoto: res.tempFiles[0].tempFilePath
        })
        this.checkCanSubmit()
      }
    })
  },

  checkCanSubmit() {
    const canSubmit = this.data.beforePhoto && this.data.afterPhoto && this.data.todayCount < 2
    this.setData({ canSubmit })
  },

  goHome() {
    wx.navigateBack()
  },

  submitCheckin() {
    if (!this.data.canSubmit) {
      wx.showToast({ title: '请先上传两张照片', icon: 'none' })
      return
    }

    if (this.data.todayCount >= 2) {
      wx.showToast({ title: '今日已达打卡上限', icon: 'none' })
      return
    }

    wx.showLoading({ title: '提交中...' })

    setTimeout(() => {
      wx.hideLoading()

      const result = UserData.addPlateCheckIn()

      if (result.success) {
        let message = `打卡成功！获得${result.points}积分`
        if (result.bonusMsg) {
          message += '\n' + result.bonusMsg
        }

        wx.showModal({
          title: '恭喜',
          content: message,
          showCancel: false,
          success: () => {
            this.setData({
              beforePhoto: '',
              afterPhoto: '',
              canSubmit: false
            })
            this.loadStats()
            this.loadRecords()
          }
        })
      } else {
        wx.showToast({ title: result.message, icon: 'none' })
      }
    }, 1000)
  }
})
