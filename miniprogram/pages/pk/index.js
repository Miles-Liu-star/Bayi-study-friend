const store = require("../../utils/studyData");

Page({
  data: { started: false, index: 0, questions: store.questions, letters: ["A", "B", "C", "D"], currentAnswer: 0, selected: -1, finished: false, correct: 0, points: 0, profileName: "", answerState: "" },
  onShow() {
    this.setData({ points: store.getPoints(), profileName: store.getProfile().nickname });
  },
  startQuiz() {
    this.setData({ started: true, index: 0, currentAnswer: this.data.questions[0].answer, selected: -1, finished: false, correct: 0, answerState: "" });
  },
  chooseAnswer(e) {
    if (this.data.selected !== -1) return;
    const selected = Number(e.currentTarget.dataset.index);
    const question = this.data.questions[this.data.index];
    const right = selected === question.answer;
    this.setData({ selected, answerState: right ? "答对了！" : `正确答案：${question.options[question.answer]}。${question.explain}`, correct: this.data.correct + (right ? 1 : 0) });
  },
  nextQuestion() {
    const index = this.data.index + 1;
    if (index >= this.data.questions.length) {
      const earned = this.data.correct * 10;
      const points = store.getPoints() + earned;
      store.write(store.KEYS.points, points);
      this.setData({ finished: true, points, earned });
      return;
    }
    this.setData({ index, currentAnswer: this.data.questions[index].answer, selected: -1, answerState: "" });
  },
  restart() {
    this.startQuiz();
  },
});
