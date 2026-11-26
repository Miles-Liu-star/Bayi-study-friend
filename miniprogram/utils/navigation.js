const tabPages = [
  "/pages/index/index",
  "/pages/pk/index",
  "/pages/community/index",
  "/pages/profile/index",
];

function navigate(url) {
  const options = { url };
  if (tabPages.indexOf(url) !== -1) {
    wx.switchTab(options);
    return;
  }
  wx.navigateTo(options);
}

module.exports = { navigate };
