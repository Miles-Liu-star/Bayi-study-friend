const store = require("../../utils/studyData");

Page({
  data: { text: "", image: "" },
  inputText(e) {
    this.setData({ text: e.detail.value });
  },
  chooseImage() {
    wx.chooseMedia({ count: 1, mediaType: ["image"], sourceType: ["album", "camera"], success: (res) => {
      wx.saveFile({ tempFilePath: res.tempFiles[0].tempFilePath, success: (saved) => {
        this.setData({ image: saved.savedFilePath });
      } });
    } });
  },
  saveDiary() {
    const text = this.data.text.trim();
    if (!text && !this.data.image) {
      wx.showToast({ title: "写点什么或添加一张照片", icon: "none" });
      return;
    }
    const diary = store.getDiary();
    diary.unshift({
      id: `d${Date.now()}`,
      time: "刚刚",
      text,
      image: this.data.image,
    });
    store.write(store.KEYS.diary, diary);
    wx.showToast({ title: "已保存到日常", icon: "success" });
    setTimeout(() => wx.navigateBack(), 500);
  },
});
