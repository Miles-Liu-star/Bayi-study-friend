const store = require("../../utils/studyData");
const navigation = require("../../utils/navigation");

Page({
  data: { profile: {}, points: 0, diaryCount: 0 },
  onShow() {
    this.setData({
      profile: store.getProfile(),
      points: store.getPoints(),
      diaryCount: store.getDiary().length,
    });
  },
  openPage(e) {
    navigation.navigate(e.currentTarget.dataset.url);
  },
});
