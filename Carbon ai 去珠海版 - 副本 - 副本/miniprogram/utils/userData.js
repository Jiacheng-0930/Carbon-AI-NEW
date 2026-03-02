const util = require('./util.js')

const UserData = {
  getPoints() {
    try {
      const data = wx.getStorageSync('userData') || {}
      return data.points || 0
    } catch (e) {
      return 0
    }
  },

  setPoints(points) {
    try {
      const data = wx.getStorageSync('userData') || {}
      data.points = points
      wx.setStorageSync('userData', data)
    } catch (e) {
      console.error('设置积分失败', e)
    }
  },

  addPoints(points, reason) {
    const currentPoints = this.getPoints()
    const newPoints = currentPoints + points
    this.setPoints(newPoints)
    this.recordPointsHistory(points, reason)
    return newPoints
  },

  recordPointsHistory(points, reason) {
    try {
      let history = wx.getStorageSync('pointsHistory') || []
      history.unshift({
        points,
        reason,
        date: new Date().toISOString()
      })
      if (history.length > 100) {
        history = history.slice(0, 100)
      }
      wx.setStorageSync('pointsHistory', history)
    } catch (e) {
      console.error('记录积分历史失败', e)
    }
  },

  getPointsHistory() {
    try {
      return wx.getStorageSync('pointsHistory') || []
    } catch (e) {
      return []
    }
  },

  hasAnsweredToday() {
    try {
      const dailyAnswers = wx.getStorageSync('dailyAnswers') || {}
      const today = util.today()
      return !!dailyAnswers[today]
    } catch (e) {
      return false
    }
  },

  saveTodayAnswer(data) {
    try {
      const dailyAnswers = wx.getStorageSync('dailyAnswers') || {}
      const today = util.today()
      dailyAnswers[today] = data
      wx.setStorageSync('dailyAnswers', dailyAnswers)
    } catch (e) {
      console.error('保存今日答题失败', e)
    }
  },

  getTodayAnswer() {
    try {
      const dailyAnswers = wx.getStorageSync('dailyAnswers') || {}
      const today = util.today()
      return dailyAnswers[today] || null
    } catch (e) {
      return null
    }
  },

  getConsecutiveDays() {
    try {
      const dailyAnswers = wx.getStorageSync('dailyAnswers') || {}
      let consecutive = 0
      let date = new Date()

      while (true) {
        const dateStr = util.formatDate(date)
        if (dailyAnswers[dateStr]) {
          consecutive++
          date.setDate(date.getDate() - 1)
        } else {
          break
        }
      }

      return consecutive
    } catch (e) {
      return 0
    }
  },

  getTotalCorrectAnswers() {
    try {
      const dailyAnswers = wx.getStorageSync('dailyAnswers') || {}
      let total = 0
      Object.values(dailyAnswers).forEach(day => {
        if (day.correctCount) {
          total += day.correctCount
        }
      })
      return total
    } catch (e) {
      return 0
    }
  },

  addWalkCheckIn(distance, points) {
    try {
      const walkHistory = wx.getStorageSync('walkHistory') || {}
      const today = util.today()
      if (!walkHistory[today]) {
        walkHistory[today] = { distance: 0, points: 0, records: [] }
      }
      walkHistory[today].distance += distance
      walkHistory[today].points += points
      walkHistory[today].records.push({
        distance,
        points,
        time: new Date().toISOString()
      })
      wx.setStorageSync('walkHistory', walkHistory)
      this.addPoints(points, '步行打卡')
      this.updateTotalStats()
    } catch (e) {
      console.error('保存步行记录失败', e)
    }
  },

  addBikeCheckIn(distance, points) {
    try {
      const bikeHistory = wx.getStorageSync('bikeHistory') || {}
      const today = util.today()
      if (!bikeHistory[today]) {
        bikeHistory[today] = { distance: 0, points: 0, records: [] }
      }
      bikeHistory[today].distance += distance
      bikeHistory[today].points += points
      bikeHistory[today].records.push({
        distance,
        points,
        time: new Date().toISOString()
      })
      wx.setStorageSync('bikeHistory', bikeHistory)
      this.addPoints(points, '骑行打卡')
      this.updateTotalStats()
    } catch (e) {
      console.error('保存骑行记录失败', e)
    }
  },

  getTodayWalk() {
    try {
      const walkHistory = wx.getStorageSync('walkHistory') || {}
      const today = util.today()
      return walkHistory[today] || { distance: 0, points: 0 }
    } catch (e) {
      return { distance: 0, points: 0 }
    }
  },

  getTodayBike() {
    try {
      const bikeHistory = wx.getStorageSync('bikeHistory') || {}
      const today = util.today()
      return bikeHistory[today] || { distance: 0, points: 0 }
    } catch (e) {
      return { distance: 0, points: 0 }
    }
  },

  addPlateCheckIn() {
    try {
      const plateHistory = wx.getStorageSync('plateHistory') || {}
      const today = util.today()
      if (!plateHistory[today]) {
        plateHistory[today] = { count: 0 }
      }
      if (plateHistory[today].count >= 2) {
        return { success: false, message: '今日已达打卡上限' }
      }
      plateHistory[today].count++
      wx.setStorageSync('plateHistory', plateHistory)
      this.addPoints(2, '光盘行动')
      this.updateTotalStats()

      const streak = this.getPlateStreak()
      let bonus = 0
      let bonusMsg = ''
      if (streak === 7) {
        bonus = 5
        bonusMsg = '连续7天奖励 +5分！'
      } else if (streak === 30) {
        bonus = 30
        bonusMsg = '连续30天奖励 +30分！'
      } else if (streak === 365) {
        bonus = 500
        bonusMsg = '连续365天奖励 +500分！'
      }

      if (bonus > 0) {
        this.addPoints(bonus, bonusMsg)
      }

      return { success: true, points: 2, streak, bonusMsg }
    } catch (e) {
      return { success: false, message: '打卡失败' }
    }
  },

  getPlateStreak() {
    try {
      const plateHistory = wx.getStorageSync('plateHistory') || {}
      let streak = 0
      let date = new Date()

      while (true) {
        const dateStr = util.formatDate(date)
        if (plateHistory[dateStr] && plateHistory[dateStr].count > 0) {
          streak++
          date.setDate(date.getDate() - 1)
        } else {
          break
        }
      }

      return streak
    } catch (e) {
      return 0
    }
  },

  getTodayPlateCount() {
    try {
      const plateHistory = wx.getStorageSync('plateHistory') || {}
      const today = util.today()
      return plateHistory[today] ? plateHistory[today].count : 0
    } catch (e) {
      return 0
    }
  },

  getTotalWalk() {
    try {
      const walkHistory = wx.getStorageSync('walkHistory') || {}
      let total = 0
      Object.values(walkHistory).forEach(day => {
        total += day.distance || 0
      })
      return total
    } catch (e) {
      return 0
    }
  },

  getTotalBike() {
    try {
      const bikeHistory = wx.getStorageSync('bikeHistory') || {}
      let total = 0
      Object.values(bikeHistory).forEach(day => {
        total += day.distance || 0
      })
      return total
    } catch (e) {
      return 0
    }
  },

  updateTotalStats() {
    const totalWalk = this.getTotalWalk()
    const totalBike = this.getTotalBike()
    const carbon = (totalWalk + totalBike) * 200
    try {
      wx.setStorageSync('totalStats', {
        walkDistance: totalWalk,
        bikeDistance: totalBike,
        carbon
      })
    } catch (e) {
      console.error('更新统计数据失败', e)
    }
  },

  getTotalStats() {
    try {
      return wx.getStorageSync('totalStats') || { walkDistance: 0, bikeDistance: 0, carbon: 0 }
    } catch (e) {
      return { walkDistance: 0, bikeDistance: 0, carbon: 0 }
    }
  },

  getHonors() {
    try {
      return wx.getStorageSync('honors') || []
    } catch (e) {
      return []
    }
  },

  addHonor(honor) {
    try {
      let honors = wx.getStorageSync('honors') || []
      const exists = honors.some(h => h.id === honor.id)
      if (!exists) {
        honors.unshift(honor)
        wx.setStorageSync('honors', honors)
        return true
      }
      return false
    } catch (e) {
      return false
    }
  },

  getForumPosts() {
    try {
      return wx.getStorageSync('forumPosts') || []
    } catch (e) {
      return []
    }
  },

  addForumPost(post) {
    try {
      let posts = wx.getStorageSync('forumPosts') || []
      posts.unshift(post)
      wx.setStorageSync('forumPosts', posts)
      return posts
    } catch (e) {
      return []
    }
  },

  likePost(postId) {
    try {
      let posts = wx.getStorageSync('forumPosts') || []
      const post = posts.find(p => p.id === postId)
      if (post) {
        if (post.isLiked) {
          post.likes--
          post.isLiked = false
        } else {
          post.likes++
          post.isLiked = true
          if (post.likes === 5) {
            this.addPoints(2, '帖子获5赞奖励')
          }
        }
        wx.setStorageSync('forumPosts', posts)
      }
      return posts
    } catch (e) {
      return []
    }
  },

  addComment(postId, comment) {
    try {
      let posts = wx.getStorageSync('forumPosts') || []
      const post = posts.find(p => p.id === postId)
      if (post) {
        if (!post.comments) post.comments = []
        post.comments.push(comment)
        wx.setStorageSync('forumPosts', posts)

        const todayCommentScore = this.getTodayCommentScore()
        if (todayCommentScore < 1) {
          this.addPoints(0.5, '有效评论')
          this.addTodayCommentScore()
        }
      }
      return posts
    } catch (e) {
      return []
    }
  },

  getTodayCommentScore() {
    try {
      const commentScore = wx.getStorageSync('commentScore') || {}
      const today = util.today()
      return commentScore[today] || 0
    } catch (e) {
      return 0
    }
  },

  addTodayCommentScore() {
    try {
      const commentScore = wx.getStorageSync('commentScore') || {}
      const today = util.today()
      if (!commentScore[today]) commentScore[today] = 0
      commentScore[today] += 0.5
      wx.setStorageSync('commentScore', commentScore)
    } catch (e) {
      console.error('保存评论积分失败', e)
    }
  },

  getData(key) {
    try {
      return wx.getStorageSync(key)
    } catch (e) {
      return null
    }
  },

  setData(key, value) {
    try {
      wx.setStorageSync(key, value)
    } catch (e) {
      console.error('保存数据失败', e)
    }
  }
}

module.exports = UserData
