const KEYS = {
  profile: "study_profile",
  diary: "study_diary",
  points: "study_points",
};

const defaultProfile = {
  nickname: "新同学",
  school: "点此完善学校/年级",
  bio: "认真学习，也欢迎互相鼓励",
  subjects: ["英语", "编程"],
  tags: ["口语练习", "算法"],
  goal: "每天进步一点点",
  goalType: "持续学习",
  schedule: ["工作日晚上", "周末上午"],
  studyMode: ["线上自习"],
  points: 120,
};

const questions = [
  { subject: "英语", question: "Choose the correct word: She has lived here ___ 2020.", options: ["for", "since", "during", "from"], answer: 1, explain: "since + 时间点，表示“自从某时起”。" },
  { subject: "数学", question: "若 f(x)=x²，则 f'(3) 等于？", options: ["3", "6", "9", "12"], answer: 1, explain: "f'(x)=2x，因此 f'(3)=6。" },
  { subject: "编程", question: "在 JavaScript 中，以下哪个方法会返回新数组？", options: ["push()", "splice()", "map()", "sort()"], answer: 2, explain: "map 会映射并返回新数组，不修改原数组。" },
];

function read(key, fallback) {
  const value = wx.getStorageSync(key);
  return value === "" || value === undefined ? fallback : value;
}

function write(key, value) {
  wx.setStorageSync(key, value);
  return value;
}

function getProfile() {
  return Object.assign({}, defaultProfile, read(KEYS.profile, {}));
}

function getDiary() {
  return read(KEYS.diary, []);
}

function getPoints() {
  return Number(read(KEYS.points, 120));
}

function isProfileComplete() {
  return read("study_onboarded", false) === true;
}

module.exports = {
  KEYS,
  questions,
  write,
  getProfile,
  getDiary,
  getPoints,
  isProfileComplete,
};
