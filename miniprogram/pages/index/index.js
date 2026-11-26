const store = require("../../utils/studyData");
const navigation = require("../../utils/navigation");

Page({
  data: { profile: {}, posts: [], points: 0, profileComplete: false },
  onShow() {
    const profile = store.getProfile();
    this.setData({
      profile,
      points: store.getPoints(),
      posts: store.getDiary().slice(0, 2),
      profileComplete: store.isProfileComplete(),
    });
  },
  openPage(e) {
    navigation.navigate(e.currentTarget.dataset.url);
  },
});
