App({
  onLaunch() {
    // 云开发初始化
    if (!wx.cloud) {
      console.error('请使用 2.2.3 或以上的基础库以使用云能力')
    } else {
      wx.cloud.init({
        env: 'cloud1-6gfsnugibac25213',
        traceUser: true
      })
    }
    this.loadUserData();
  },

  globalData: {
    userInfo: null,
    points: 0,
    isLoggedIn: false
  },

  loadUserData() {
    try {
      const userData = wx.getStorageSync('userData');
      if (userData) {
        this.globalData.points = userData.points || 0;
        this.globalData.isLoggedIn = userData.isLoggedIn || false;
      }
    } catch (e) {
      console.error('加载用户数据失败', e);
    }
  },

  saveUserData(data) {
    try {
      wx.setStorageSync('userData', {
        points: this.globalData.points,
        isLoggedIn: this.globalData.isLoggedIn,
        ...data
      });
    } catch (e) {
      console.error('保存用户数据失败', e);
    }
  },

  addPoints(points, reason) {
    this.globalData.points += points;
    this.saveUserData();
    this.recordPointsHistory(points, reason);
    return this.globalData.points;
  },

  recordPointsHistory(points, reason) {
    try {
      let history = wx.getStorageSync('pointsHistory') || [];
      history.unshift({
        points,
        reason,
        date: new Date().toISOString()
      });
      if (history.length > 100) {
        history = history.slice(0, 100);
      }
      wx.setStorageSync('pointsHistory', history);
    } catch (e) {
      console.error('记录积分历史失败', e);
    }
  },

  login() {
    return new Promise((resolve, reject) => {
      wx.getUserProfile({
        desc: '用于完善用户资料',
        success: (res) => {
          this.globalData.userInfo = res.userInfo;
          this.globalData.isLoggedIn = true;
          this.saveUserData();
          resolve(res.userInfo);
        },
        fail: reject
      });
    });
  }
})
