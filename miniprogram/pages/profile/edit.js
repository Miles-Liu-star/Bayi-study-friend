const store = require("../../utils/studyData");

Page({
  data: {
    profile: {},
    goalTypes: ["持续学习", "入门/基础", "提分", "备考", "求职/项目"],
    goalTypeIndex: 0,
    tagOptions: [],
    modeOptions: [],
    subjectOptions: [],
    scheduleOptions: [],
  },
  onLoad() {
    const profile = store.getProfile();
    const subjects = ["英语", "数学", "编程", "考证", "其他"];
    const tags = ["IELTS", "口语练习", "词汇", "高数", "线代", "算法", "前端", "Python", "法考", "CPA", "每日打卡", "基础巩固"];
    const schedules = ["工作日早上", "工作日晚上", "周末上午", "周末下午", "周末晚上"];
    const modes = ["线上自习", "讨论答疑", "互相打卡"];
    this.setData({
      profile,
      goalTypeIndex: this.data.goalTypes.indexOf(profile.goalType),
      tagOptions: tags.map((value) => ({ value, checked: profile.tags.indexOf(value) !== -1 })),
      modeOptions: modes.map((value) => ({ value, checked: profile.studyMode.indexOf(value) !== -1 })),
      subjectOptions: subjects.map((value) => ({ value, checked: profile.subjects.indexOf(value) !== -1 })),
      scheduleOptions: schedules.map((value) => ({ value, checked: profile.schedule.indexOf(value) !== -1 })),
    });
  },
  inputField(e) {
    const field = e.currentTarget.dataset.field;
    this.setData({ [`profile.${field}`]: e.detail.value });
  },
  chooseSubjects(e) {
    const selected = e.detail.value;
    this.setData({
      "profile.subjects": selected,
      subjectOptions: this.data.subjectOptions.map((option) => Object.assign({}, option, { checked: selected.indexOf(option.value) !== -1 })),
    });
  },
  chooseTags(e) {
    let selected = e.detail.value;
    if (selected.length > 5) {
      selected = selected.slice(0, 5);
      wx.showToast({ title: "最多选择 5 个标签", icon: "none" });
    }
    this.setData({
      "profile.tags": selected,
      tagOptions: this.data.tagOptions.map((option) => Object.assign({}, option, { checked: selected.indexOf(option.value) !== -1 })),
    });
  },
  chooseGoalType(e) {
    const goalTypeIndex = Number(e.detail.value);
    this.setData({
      goalTypeIndex,
      "profile.goalType": this.data.goalTypes[goalTypeIndex],
    });
  },
  chooseModes(e) {
    const selected = e.detail.value;
    this.setData({
      "profile.studyMode": selected,
      modeOptions: this.data.modeOptions.map((option) => Object.assign({}, option, { checked: selected.indexOf(option.value) !== -1 })),
    });
  },
  chooseSchedules(e) {
    const selected = e.detail.value;
    this.setData({
      "profile.schedule": selected,
      scheduleOptions: this.data.scheduleOptions.map((option) => Object.assign({}, option, { checked: selected.indexOf(option.value) !== -1 })),
    });
  },
  save() {
    const profile = this.data.profile;
    if (!profile.nickname.trim() || !profile.subjects.length || !profile.schedule.length || !profile.goal.trim() || !profile.studyMode.length) {
      wx.showToast({ title: "请填写昵称、方向、目标和时段", icon: "none" });
      return;
    }
    store.write(store.KEYS.profile, profile);
    store.write("study_onboarded", true);
    wx.showToast({ title: "资料已保存", icon: "success" });
    setTimeout(() => wx.navigateBack(), 500);
  },
});
