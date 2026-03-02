const util = require('../../utils/util.js')
const UserData = require('../../utils/userData.js')

Page({
  data: {
    postCount: 0,
    likeCount: 0,
    todayCommentScore: 0,
    posts: [],
    showCreateModal: false,
    postImage: '',
    postContent: '',
    canSubmitPost: false,
    commentValues: {}
  },

  onShow() {
    this.loadPosts()
    this.loadStats()
  },

  loadPosts() {
    let posts = UserData.getForumPosts()

    if (posts.length === 0) {
      posts = this.getMockPosts()
    }

    let likeCount = 0
    posts.forEach(post => {
      likeCount += post.likes || 0
      post.showComments = false
    })

    this.setData({
      posts,
      postCount: posts.length,
      likeCount
    })
  },

  loadStats() {
    this.setData({
      todayCommentScore: UserData.getTodayCommentScore()
    })
  },

  getMockPosts() {
    const now = new Date()
    return [
      {
        id: '1',
        avatar: '🌱',
        author: '环保小达人',
        time: '2小时前',
        content: '今天步行去上班，既锻炼身体又环保，还赚了积分！大家一起行动起来吧 💪',
        image: '',
        likes: 8,
        isLiked: false,
        comments: [
          { id: 'c1', avatar: '🌿', author: '绿色出行', text: '我也是！一起加油！' },
          { id: 'c2', avatar: '🍃', author: '低碳生活', text: '真的很棒！' }
        ]
      },
      {
        id: '2',
        avatar: '🌍',
        author: '地球卫士',
        time: '5小时前',
        content: '光盘行动从我做起！今天又把饭吃光了，拒绝浪费粮食 🍚',
        image: '',
        likes: 12,
        isLiked: false,
        comments: [
          { id: 'c3', avatar: '🌱', author: '新人小白', text: '向你学习！' }
        ]
      },
      {
        id: '3',
        avatar: '🚲',
        author: '骑行爱好者',
        time: '昨天',
        content: '周末骑行30公里，风景好空气好心情也好！大家周末都做什么运动呀？',
        image: '',
        likes: 15,
        isLiked: false,
        comments: [
          { id: 'c4', avatar: '🌳', author: '自然之友', text: '太厉害了！' },
          { id: 'c5', avatar: '🏃', author: '跑者', text: '我跑步，你骑行，我们都环保！' },
          { id: 'c6', avatar: '🚴', author: '单车少年', text: '下次一起！' }
        ]
      }
    ]
  },

  openCreatePost() {
    this.setData({
      showCreateModal: true,
      postImage: '',
      postContent: '',
      canSubmitPost: false
    })
  },

  closeCreatePost() {
    this.setData({ showCreateModal: false })
  },

  choosePostImage() {
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        this.setData({
          postImage: res.tempFiles[0].tempFilePath
        })
        this.checkCanSubmitPost()
      }
    })
  },

  onPostInput(e) {
    this.setData({ postContent: e.detail.value })
    this.checkCanSubmitPost()
  },

  checkCanSubmitPost() {
    const canSubmitPost = this.data.postContent.trim().length > 0
    this.setData({ canSubmitPost })
  },

  submitPost() {
    if (!this.data.canSubmitPost) {
      wx.showToast({ title: '请输入内容', icon: 'none' })
      return
    }

    wx.showLoading({ title: '发布中...' })

    setTimeout(() => {
      wx.hideLoading()

      const newPost = {
        id: Date.now().toString(),
        avatar: '😊',
        author: '我',
        time: '刚刚',
        content: this.data.postContent,
        image: this.data.postImage,
        likes: 0,
        isLiked: false,
        comments: []
      }

      const posts = UserData.addForumPost(newPost)

      this.setData({
        posts,
        postCount: posts.length,
        showCreateModal: false,
        postImage: '',
        postContent: '',
        canSubmitPost: false
      })

      wx.showToast({ title: '发布成功！', icon: 'success' })
    }, 1000)
  },

  toggleLike(e) {
    const postId = e.currentTarget.dataset.id
    const posts = UserData.likePost(postId)

    let likeCount = 0
    posts.forEach(post => {
      likeCount += post.likes || 0
    })

    this.setData({ posts, likeCount })
  },

  toggleComment(e) {
    const postId = e.currentTarget.dataset.id
    const posts = this.data.posts.map(post => {
      if (post.id === postId) {
        post.showComments = !post.showComments
      }
      return post
    })
    this.setData({ posts })
  },

  onCommentInput(e) {
    const index = e.currentTarget.dataset.index
    const value = e.detail.value
    const commentValues = { ...this.data.commentValues }
    commentValues[index] = value
    this.setData({ commentValues })
  },

  submitComment(e) {
    const postId = e.currentTarget.dataset.id
    const postIndex = e.currentTarget.dataset.postindex
    const content = this.data.commentValues[postIndex]

    if (!content || !content.trim()) {
      return
    }

    const comment = {
      id: Date.now().toString(),
      avatar: '😊',
      author: '我',
      text: content.trim()
    }

    const posts = UserData.addComment(postId, comment)

    const commentValues = { ...this.data.commentValues }
    commentValues[postIndex] = ''

    this.setData({
      posts,
      commentValues,
      todayCommentScore: UserData.getTodayCommentScore()
    })
  },

  goHome() {
    wx.navigateBack()
  },

  empty() { }
})
