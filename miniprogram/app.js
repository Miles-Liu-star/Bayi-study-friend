// app.js
App({
  onLaunch: function () {
    this.globalData = {
      // env 参数说明：
      // env 参数决定接下来小程序发起的云开发调用（wx.cloud.xxx）会请求到哪个云环境的资源
      // 此处请填入环境 ID, 环境 ID 可在微信开发者工具右上顶部工具栏点击云开发按钮打开获取
      // 留空表示暂不使用云能力，此时不会初始化，避免启动时报错导致页面白屏
      env: "",
    };
    if (!wx.cloud) {
      console.error("请使用 2.2.3 或以上的基础库以使用云能力");
      return;
    }
    if (!this.globalData.env) return;
    try {
      wx.cloud.init({
        env: this.globalData.env,
        traceUser: true,
      });
    } catch (error) {
      console.warn("云开发初始化失败，已降级为本地模式：", error);
    }
  },
});
