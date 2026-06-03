const fs = require('fs');
const vm = require('vm');
const assert = require('assert');

class MockClassList {
  add() {}
  remove() {}
}

class MockElement {
  constructor(id = '') {
    this.id = id;
    this.textContent = '';
    this.innerHTML = '';
    this.value = '';
    this.disabled = false;
    this.hidden = false;
    this.children = [];
    this.listeners = {};
    this.classList = new MockClassList();
  }
  appendChild(child) {
    this.children.push(child);
    if (this.id === 'wordbook-select' && !this.value && child.value) this.value = child.value;
    return child;
  }
  addEventListener(type, listener) {
    this.listeners[type] = listener;
  }
  async dispatch(type, event = { target: this }) {
    return this.listeners[type]?.(event);
  }
}

const ids = [
  'home-screen', 'battle-screen', 'result-screen', 'gameclear-screen', 'gameover-screen',
  'csv-file', 'load-wordbook-btn', 'load-csv-btn', 'wordbook-category', 'wordbook-select',
  'start-btn', 'question-count', 'question-mode', 'home-message', 'version-label',
  'hp', 'gold', 'kills', 'encounter', 'target-word', 'hint-btn', 'hint-message',
  'choices', 'result-message', 'answer-message', 'feedback-overlay', 'feedback-card',
  'feedback-icon', 'feedback-title', 'feedback-subtext', 'feedback-gold', 'feedback-answer',
  'next-btn', 'clear-message', 'clear-score', 'clear-retry-btn', 'final-score', 'retry-btn'
];
const elements = Object.fromEntries(ids.map((id) => [id, new MockElement(id)]));
elements['question-count'].value = '10';
elements['question-mode'].value = 'meaning';

const sandbox = {
  console,
  setTimeout,
  clearTimeout,
  document: {
    getElementById: (id) => elements[id] || (elements[id] = new MockElement(id)),
    createElement: () => new MockElement(),
  },
  localStorage: {
    getItem: () => '0',
    setItem: () => {},
  },
  window: {},
  fetch: async (path) => ({
    ok: true,
    text: async () => fs.readFileSync(path, 'utf8'),
  }),
};
sandbox.window = sandbox;

vm.createContext(sandbox);
vm.runInContext(fs.readFileSync('script.js', 'utf8'), sandbox);

(async () => {
  elements['wordbook-select'].value = 'juniorSample';
  await elements['load-wordbook-btn'].dispatch('click');
  assert.ok(elements['home-message'].textContent.startsWith('内蔵単語帳から15語を読み込みました。'));
  assert.strictEqual(elements['start-btn'].disabled, false);

  const csvText = fs.readFileSync('data/important_5000_master.csv', 'utf8');
  const csvFile = { text: async () => csvText };
  await elements['csv-file'].dispatch('change', { target: { files: [csvFile] } });
  assert.ok(elements['home-message'].textContent.startsWith('CSVファイルから7371語を読み込みました。'));
  assert.strictEqual(elements['load-csv-btn'].disabled, false);
  assert.strictEqual(elements['start-btn'].disabled, false);

  elements['question-mode'].value = 'meaning';
  elements['question-count'].value = '10';
  sandbox.startGame();
  assert.strictEqual(elements['battle-screen'].classList instanceof MockClassList, true);
  assert.ok(elements['target-word'].textContent);

  console.log('tests_loadSources: OK');
})();
