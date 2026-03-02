const UserData = {
  getCurrentUser() {
    const userStr = localStorage.getItem('currentUser');
    return userStr ? JSON.parse(userStr) : null;
  },

  getUserId() {
    const user = this.getCurrentUser();
    return user ? user.id : 'guest';
  },

  getData(key) {
    const userId = this.getUserId();
    const data = localStorage.getItem(`${userId}_${key}`);
    return data ? JSON.parse(data) : null;
  },

  setData(key, value) {
    const userId = this.getUserId();
    localStorage.setItem(`${userId}_${key}`, JSON.stringify(value));
  },

  getPoints() {
    return this.getData('points') || 0;
  },

  addPoints(points, reason) {
    const currentPoints = this.getPoints();
    const newPoints = currentPoints + points;
    this.setData('points', newPoints);
    
    const history = this.getPointsHistory();
    history.unshift({
      points,
      reason,
      date: new Date().toISOString(),
      balance: newPoints
    });
    this.setData('pointsHistory', history.slice(0, 100));
    
    return newPoints;
  },

  getPointsHistory() {
    return this.getData('pointsHistory') || [];
  },

  getTodayAnswerKey() {
    return new Date().toDateString();
  },

  getTodayAnswerData() {
    const key = this.getTodayAnswerKey();
    const dailyAnswers = this.getData('dailyAnswers') || {};
    return dailyAnswers[key] || null;
  },

  saveTodayAnswer(data) {
    const key = this.getTodayAnswerKey();
    const dailyAnswers = this.getData('dailyAnswers') || {};
    dailyAnswers[key] = data;
    this.setData('dailyAnswers', dailyAnswers);
  },

  hasAnsweredToday() {
    const todayData = this.getTodayAnswerData();
    return todayData && todayData.isFirst === false;
  },

  getConsecutiveDays() {
    const dailyAnswers = this.getData('dailyAnswers') || {};
    const dates = Object.keys(dailyAnswers).sort().reverse();
    
    let consecutive = 0;
    const today = new Date();
    
    for (let i = 0; i <= 365; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(today.getDate() - i);
      const dateKey = checkDate.toDateString();
      
      if (dailyAnswers[dateKey]) {
        consecutive++;
      } else if (i > 0) {
        break;
      }
    }
    
    return consecutive;
  },

  getTotalCorrectAnswers() {
    const dailyAnswers = this.getData('dailyAnswers') || {};
    let total = 0;
    Object.values(dailyAnswers).forEach(day => {
      total += day.correctCount || 0;
    });
    return total;
  },

  getHonors() {
    return this.getData('honors') || [];
  },

  addHonor(honorId, honorName) {
    const honors = this.getHonors();
    if (!honors.find(h => h.id === honorId)) {
      honors.push({
        id: honorId,
        name: honorName,
        date: new Date().toISOString()
      });
      this.setData('honors', honors);
      return true;
    }
    return false;
  },

  getWalkCheckIns() {
    return this.getData('walkCheckIns') || [];
  },

  addWalkCheckIn(distance, points) {
    const checkIns = this.getWalkCheckIns();
    checkIns.push({
      distance,
      points,
      date: new Date().toISOString()
    });
    this.setData('walkCheckIns', checkIns);
    this.addPoints(points, '步行打卡');
  },

  getTodayWalkPoints() {
    const checkIns = this.getWalkCheckIns();
    const today = new Date().toDateString();
    let total = 0;
    checkIns.forEach(checkIn => {
      if (new Date(checkIn.date).toDateString() === today) {
        total += checkIn.points;
      }
    });
    return total;
  },

  getBikeCheckIns() {
    return this.getData('bikeCheckIns') || [];
  },

  addBikeCheckIn(distance, points) {
    const checkIns = this.getBikeCheckIns();
    checkIns.push({
      distance,
      points,
      date: new Date().toISOString()
    });
    this.setData('bikeCheckIns', checkIns);
    this.addPoints(points, '骑行打卡');
  },

  getTodayBikePoints() {
    const checkIns = this.getBikeCheckIns();
    const today = new Date().toDateString();
    let total = 0;
    checkIns.forEach(checkIn => {
      if (new Date(checkIn.date).toDateString() === today) {
        total += checkIn.points;
      }
    });
    return total;
  },

  getPlateCheckIns() {
    return this.getData('plateCheckIns') || [];
  },

  addPlateCheckIn(beforePhoto, afterPhoto) {
    const checkIns = this.getPlateCheckIns();
    const today = new Date().toDateString();
    
    const todayCount = checkIns.filter(c => 
      new Date(c.date).toDateString() === today
    ).length;
    
    if (todayCount >= 2) {
      return { success: false, message: '今日已达打卡上限（2次）' };
    }
    
    checkIns.push({
      beforePhoto,
      afterPhoto,
      date: new Date().toISOString()
    });
    this.setData('plateCheckIns', checkIns);
    
    this.addPoints(2, '光盘行动');
    this.checkPlateStreak();
    
    return { success: true, message: '打卡成功！获得2积分' };
  },

  checkPlateStreak() {
    const checkIns = this.getPlateCheckIns();
    const dates = [...new Set(checkIns.map(c => new Date(c.date).toDateString()))].sort().reverse();
    
    let streak = 0;
    const today = new Date();
    
    for (let i = 0; i < 365; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(today.getDate() - i);
      const dateKey = checkDate.toDateString();
      
      if (dates.includes(dateKey)) {
        streak++;
      } else if (i > 0) {
        break;
      }
    }
    
    if (streak === 7 && !this.getHonors().find(h => h.id === 'plate_week')) {
      this.addPoints(5, '光盘行动周满勤');
      this.setData('plate_week_awarded', true);
    }
    
    if (streak === 30 && !this.getHonors().find(h => h.id === 'plate_month')) {
      this.addPoints(30, '光盘行动月满勤');
      this.setData('plate_month_awarded', true);
    }
    
    if (streak === 365 && !this.getHonors().find(h => h.id === 'plate_year')) {
      this.addPoints(500, '光盘行动年满勤');
      this.setData('plate_year_awarded', true);
    }
    
    return streak;
  },

  getPlateStreak() {
    const checkIns = this.getPlateCheckIns();
    const dates = [...new Set(checkIns.map(c => new Date(c.date).toDateString()))].sort().reverse();
    
    let streak = 0;
    const today = new Date();
    
    for (let i = 0; i < 365; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(today.getDate() - i);
      const dateKey = checkDate.toDateString();
      
      if (dates.includes(dateKey)) {
        streak++;
      } else if (i > 0) {
        break;
      }
    }
    
    return streak;
  },

  getTotalCheckInDays() {
    const walk = this.getWalkCheckIns().map(c => new Date(c.date).toDateString());
    const bike = this.getBikeCheckIns().map(c => new Date(c.date).toDateString());
    const plate = this.getPlateCheckIns().map(c => new Date(c.date).toDateString());
    
    return [...new Set([...walk, ...bike, ...plate])].length;
  },

  getTotalCarbonReduction() {
    const walk = this.getWalkCheckIns();
    const bike = this.getBikeCheckIns();
    
    let walkDistance = 0;
    let bikeDistance = 0;
    
    walk.forEach(c => walkDistance += c.distance);
    bike.forEach(c => bikeDistance += c.distance);
    
    return (walkDistance * 0.2 + bikeDistance * 0.15).toFixed(2);
  }
};
