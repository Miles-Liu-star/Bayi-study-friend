const store = require("../../utils/studyData");

Page({
  data: { diary: [] },
  onShow() {
    this.setData({ diary: store.getDiary() });
  },
  createDiary() {
    wx.navigateTo({ url: "/pages/community/create" });
  },
});
