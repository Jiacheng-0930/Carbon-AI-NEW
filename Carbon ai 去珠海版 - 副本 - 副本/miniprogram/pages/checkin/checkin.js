const util = require('../../utils/util.js')
const UserData = require('../../utils/userData.js')

Page({
  data: {
    totalWalkDistance: 0,
    totalBikeDistance: 0,
    totalCarbon: 0,
    walkTodayPoints: 0,
    bikeTodayPoints: 0,
    showWalkImportModal: false,
    showBikeImportModal: false,
    showTrackingModal: false,
    trackingType: 'walk',
    trackingStarted: false,
    isPaused: false,
    trackDistance: 0,
    trackTime: '00:00',
    trackPace: "0'00\"",
    trackPoints: 0,
    trackStartTime: null,
    trackTimer: null
  },

  onShow() {
    this.loadStats()
  },

  loadStats() {
    const totalStats = UserData.getTotalStats()
    const walkToday = UserData.getTodayWalk()
    const bikeToday = UserData.getTodayBike()

    this.setData({
      totalWalkDistance: totalStats.walkDistance || 0,
      totalBikeDistance: totalStats.bikeDistance || 0,
      totalCarbon: totalStats.carbon || 0,
      walkTodayPoints: walkToday.points || 0,
      bikeTodayPoints: bikeToday.points || 0
    })
  },

  selectWalkImport() {
    this.setData({ showWalkImportModal: true })
  },

  closeWalkImportModal() {
    this.setData({ showWalkImportModal: false })
  },

  selectBikeImport() {
    this.setData({ showBikeImportModal: true })
  },

  closeBikeImportModal() {
    this.setData({ showBikeImportModal: false })
  },

  importFromWechat() {
    const steps = util.randomInt(2000, 8000)
    const km = steps / 1300

    wx.showModal({
      title: '检测到步数',
      content: `检测到微信运动步数：${steps}步（约${km.toFixed(2)}公里），是否导入？`,
      success: (res) => {
        if (res.confirm) {
          this.submitWalkData(km, steps)
        }
      }
    })
  },

  importFromHello() {
    const km = (Math.random() * 5 + 1).toFixed(1)
    const minutes = util.randomInt(10, 40)

    wx.showModal({
      title: '检测到骑行',
      content: `检测到哈啰骑行：${km}公里，用时${minutes}分钟，是否导入？`,
      success: (res) => {
        if (res.confirm) {
          this.submitBikeData(parseFloat(km), minutes)
        }
      }
    })
  },

  importFromMeituan() {
    const km = (Math.random() * 5 + 1).toFixed(1)
    const minutes = util.randomInt(10, 40)

    wx.showModal({
      title: '检测到骑行',
      content: `检测到美团骑行：${km}公里，用时${minutes}分钟，是否导入？`,
      success: (res) => {
        if (res.confirm) {
          this.submitBikeData(parseFloat(km), minutes)
        }
      }
    })
  },

  submitWalkData(km, steps) {
    if (this.data.walkTodayPoints >= 10) {
      wx.showToast({ title: '今日步行积分已达上限10分', icon: 'none' })
      this.closeWalkImportModal()
      return
    }

    if (km < 0.8) {
      wx.showToast({ title: '距离不足0.8公里，不计算积分', icon: 'none' })
      return
    }

    const effectiveKm = Math.ceil(km)
    let points = Math.min(effectiveKm * 2, 10 - this.data.walkTodayPoints)

    UserData.addWalkCheckIn(km, points)

    wx.showToast({
      title: `导入成功！获得${points}积分`,
      icon: 'success'
    })

    this.closeWalkImportModal()
    this.loadStats()
  },

  submitBikeData(km, minutes) {
    const speed = (km / (minutes / 60)).toFixed(1)

    if (speed < 15 || speed > 35) {
      wx.showToast({ title: `速度${speed}km/h不在有效范围内(15-35)`, icon: 'none' })
      return
    }

    if (this.data.bikeTodayPoints >= 15) {
      wx.showToast({ title: '今日骑行积分已达上限15分', icon: 'none' })
      this.closeBikeImportModal()
      return
    }

    const effectiveKm = Math.floor(km)
    if (effectiveKm < 1) {
      wx.showToast({ title: '距离不足1公里，不计算积分', icon: 'none' })
      return
    }

    let points = Math.min(effectiveKm * 1, 15 - this.data.bikeTodayPoints)

    UserData.addBikeCheckIn(km, points)

    wx.showToast({
      title: `导入成功！获得${points}积分`,
      icon: 'success'
    })

    this.closeBikeImportModal()
    this.loadStats()
  },

  startWalkTracking() {
    this.setData({
      showTrackingModal: true,
      trackingType: 'walk',
      trackingStarted: false
    })

    setTimeout(() => {
      wx.showModal({
        title: '开始步行',
        content: '准备好了吗？点击确定开始记录',
        success: (res) => {
          if (res.confirm) {
            this.startTracking('walk')
          } else {
            this.closeTrackingModal()
          }
        }
      })
    }, 1000)
  },

  startBikeTracking() {
    this.setData({
      showTrackingModal: true,
      trackingType: 'bike',
      trackingStarted: false
    })

    setTimeout(() => {
      wx.showModal({
        title: '开始骑行',
        content: '准备好了吗？点击确定开始记录',
        success: (res) => {
          if (res.confirm) {
            this.startTracking('bike')
          } else {
            this.closeTrackingModal()
          }
        }
      })
    }, 1000)
  },

  startTracking(type) {
    this.setData({
      trackingStarted: true,
      isPaused: false,
      trackDistance: 0,
      trackTime: '00:00',
      trackPace: type === 'walk' ? "0'00\"" : '0km/h',
      trackPoints: 0,
      trackStartTime: Date.now()
    })

    this.data.trackTimer = setInterval(() => this.updateTracking(type), 1000)
  },

  updateTracking(type) {
    if (this.data.isPaused) return

    const elapsed = Math.floor((Date.now() - this.data.trackStartTime) / 1000)
    const minutes = Math.floor(elapsed / 60)
    const seconds = elapsed % 60

    let distanceIncrement = type === 'walk'
      ? (Math.random() * 0.001 + 0.002)
      : (Math.random() * 0.004 + 0.008)

    const newDistance = this.data.trackDistance + distanceIncrement
    const hours = elapsed / 3600
    const speed = hours > 0 ? newDistance / hours : 0

    let pace
    if (type === 'walk') {
      const paceMinutes = hours > 0 ? Math.floor(60 / speed) : 0
      const paceSeconds = hours > 0 ? Math.floor((60 / speed - paceMinutes) * 60) : 0
      pace = `${paceMinutes}'${String(paceSeconds).padStart(2, '0')}"`
    } else {
      pace = speed.toFixed(1) + 'km/h'
    }

    const points = Math.floor(newDistance) * (type === 'walk' ? 2 : 1)
    const maxPoints = type === 'walk' ? 10 : 15

    this.setData({
      trackDistance: newDistance,
      trackTime: `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`,
      trackPace: pace,
      trackPoints: Math.min(points, maxPoints)
    })
  },

  toggleTracking() {
    this.setData({ isPaused: !this.data.isPaused })
  },

  stopTracking() {
    if (this.data.trackTimer) {
      clearInterval(this.data.trackTimer)
      this.data.trackTimer = null
    }

    const km = this.data.trackDistance
    const type = this.data.trackingType

    if (km < 0.1) {
      wx.showToast({ title: '运动距离太短了', icon: 'none' })
      this.closeTrackingModal()
      return
    }

    if (type === 'walk') {
      if (km < 0.8) {
        wx.showToast({ title: '距离不足0.8公里，不计算积分', icon: 'none' })
        this.closeTrackingModal()
        return
      }

      const effectiveKm = Math.ceil(km)
      const points = Math.min(effectiveKm * 2, 10 - this.data.walkTodayPoints)

      UserData.addWalkCheckIn(km, points)
      wx.showToast({ title: `步行结束！获得${points}积分`, icon: 'success' })
    } else {
      const elapsed = (Date.now() - this.data.trackStartTime) / 1000 / 60
      const speed = (km / (elapsed / 60)).toFixed(1)

      if (speed < 15 || speed > 35) {
        wx.showToast({ title: `速度${speed}km/h不在有效范围内`, icon: 'none' })
        this.closeTrackingModal()
        return
      }

      const effectiveKm = Math.floor(km)
      if (effectiveKm < 1) {
        wx.showToast({ title: '距离不足1公里，不计算积分', icon: 'none' })
        this.closeTrackingModal()
        return
      }

      const points = Math.min(effectiveKm * 1, 15 - this.data.bikeTodayPoints)

      UserData.addBikeCheckIn(km, points)
      wx.showToast({ title: `骑行结束！获得${points}积分`, icon: 'success' })
    }

    this.closeTrackingModal()
    this.loadStats()
  },

  closeTrackingModal() {
    if (this.data.trackTimer) {
      clearInterval(this.data.trackTimer)
      this.data.trackTimer = null
    }
    this.setData({ showTrackingModal: false })
  },

  goHome() {
    wx.navigateBack()
  },

  empty() { },

  onUnload() {
    if (this.data.trackTimer) {
      clearInterval(this.data.trackTimer)
    }
  }
})
