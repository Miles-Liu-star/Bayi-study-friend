const wordCards = [
  { word: "focus", meaning: "专注" },
  { word: "review", meaning: "复习" },
  { word: "curious", meaning: "好奇的" },
  { word: "focus", meaning: "专注" },
  { word: "review", meaning: "复习" },
  { word: "curious", meaning: "好奇的" },
];

Page({
  data: { mode: "flash", words: wordCards, wordIndex: 0, revealed: false, cards: [], attempts: 0, matches: 0, locked: false },
  onLoad() {
    this.resetCards();
  },
  onUnload() {
    if (this.hideTimer) clearTimeout(this.hideTimer);
  },
  setMode(e) {
    this.setData({ mode: e.currentTarget.dataset.mode });
  },
  toggleMeaning() {
    this.setData({ revealed: !this.data.revealed });
  },
  nextWord() {
    this.setData({ wordIndex: (this.data.wordIndex + 1) % 3, revealed: false });
  },
  resetCards() {
    const cards = wordCards.map((card, index) => ({
      id: index,
      pair: card.word,
      label: index < 3 ? card.word : card.meaning,
      revealed: false,
      matched: false,
    })).sort(() => Math.random() - 0.5);
    this.setData({ cards, attempts: 0, matches: 0, locked: false });
  },
  flipCard(e) {
    const id = Number(e.currentTarget.dataset.id);
    if (this.data.locked) return;
    const cards = this.data.cards.map((card) => Object.assign({}, card));
    const card = cards.find((item) => item.id === id);
    if (!card || card.revealed || card.matched) return;
    card.revealed = true;
    const openCards = cards.filter((item) => item.revealed && !item.matched);
    if (openCards.length === 2) {
      const attempts = this.data.attempts + 1;
      if (openCards[0].pair === openCards[1].pair) {
        openCards.forEach((item) => { item.matched = true; });
        const matches = this.data.matches + 1;
        this.setData({ cards, attempts, matches });
        if (matches === 3) wx.showToast({ title: "全部配对完成！", icon: "success" });
      } else {
        this.setData({ cards, attempts, locked: true });
        this.hideTimer = setTimeout(() => {
          const hiddenCards = this.data.cards.map((item) => {
            if (!item.matched) return Object.assign({}, item, { revealed: false });
            return item;
          });
          this.setData({ cards: hiddenCards, locked: false });
        }, 700);
      }
      return;
    }
    this.setData({ cards });
  },
});
