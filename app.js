const DATA = window.SENTENCE_TRAINER_DATA;
const STORAGE_KEY = "sentence-flow-progress-v1";

const els = {
  levelNav: document.getElementById("levelNav"),
  overallProgressLabel: document.getElementById("overallProgressLabel"),
  overallProgressFill: document.getElementById("overallProgressFill"),
  lessonKicker: document.getElementById("lessonKicker"),
  lessonTitle: document.getElementById("lessonTitle"),
  promptCard: document.getElementById("promptCard"),
  exerciseMount: document.getElementById("exerciseMount"),
  feedback: document.getElementById("feedback"),
  answerBox: document.getElementById("answerBox"),
  chunkList: document.getElementById("chunkList"),
  tipBox: document.getElementById("tipBox"),
  checkButton: document.getElementById("checkButton"),
  hintButton: document.getElementById("hintButton"),
  nextButton: document.getElementById("nextButton"),
  toggleAnswerButton: document.getElementById("toggleAnswerButton"),
  listenButton: document.getElementById("listenButton"),
  resetProgressButton: document.getElementById("resetProgressButton")
};

const state = {
  level: "A1",
  mode: "arrange",
  lessonIndex: 0,
  selectedWords: [],
  answerVisible: false,
  hintVisible: false,
  translationDirection: "vi-en",
  feedback: "",
  feedbackKind: "",
  reflexStart: Date.now(),
  progress: loadProgress()
};

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved && typeof saved === "object" ? saved : {};
  } catch {
    return {};
  }
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
}

function lessonsForLevel(level) {
  return DATA.lessons.filter((lesson) => lesson.level === level);
}

function currentLesson() {
  const lessons = lessonsForLevel(state.level);
  return lessons[state.lessonIndex % lessons.length];
}

function normalizeText(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[.,!?;:']/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function similarityScore(input, target) {
  const inputTokens = normalizeText(input).split(" ").filter(Boolean);
  const targetTokens = normalizeText(target).split(" ").filter(Boolean);
  if (!inputTokens.length || !targetTokens.length) return 0;

  const matched = targetTokens.filter((token) => inputTokens.includes(token)).length;
  const lengthPenalty = Math.abs(inputTokens.length - targetTokens.length) * 4;
  return Math.max(0, Math.min(100, Math.round((matched / targetTokens.length) * 100 - lengthPenalty)));
}

function levelProgress(level) {
  const lessons = lessonsForLevel(level);
  const mastered = lessons.filter((lesson) => state.progress[lesson.id]?.mastered).length;
  return { mastered, total: lessons.length, percent: Math.round((mastered / lessons.length) * 100) };
}

function overallProgress() {
  const mastered = DATA.lessons.filter((lesson) => state.progress[lesson.id]?.mastered).length;
  return Math.round((mastered / DATA.lessons.length) * 100);
}

function markProgress(lesson, score) {
  const previous = state.progress[lesson.id] || {};
  state.progress[lesson.id] = {
    bestScore: Math.max(previous.bestScore || 0, score),
    mastered: score >= 80 || previous.mastered === true,
    updatedAt: new Date().toISOString()
  };
  saveProgress();
}

function setFeedback(message, kind = "") {
  state.feedback = message;
  state.feedbackKind = kind;
  els.feedback.textContent = message;
  els.feedback.className = `feedback${kind ? ` is-${kind}` : ""}`;
}

function resetExerciseState() {
  state.selectedWords = [];
  state.answerVisible = false;
  state.hintVisible = false;
  state.feedback = "";
  state.feedbackKind = "";
  state.reflexStart = Date.now();
}

function renderLevelNav() {
  els.levelNav.innerHTML = DATA.levels
    .map((level) => {
      const progress = levelProgress(level.id);
      const active = level.id === state.level ? " is-active" : "";
      return `
        <button class="level-button${active}" type="button" data-level="${level.id}">
          <span class="level-code">${level.id}</span>
          <span class="level-meta">
            <strong>${escapeHtml(level.name)}</strong>
            <span>${escapeHtml(level.goal)}</span>
          </span>
          <span class="level-progress">${progress.mastered}/${progress.total}</span>
        </button>
      `;
    })
    .join("");

  const overall = overallProgress();
  els.overallProgressLabel.textContent = `${overall}%`;
  els.overallProgressFill.style.width = `${overall}%`;
}

function renderTopbar(lesson) {
  const progress = state.progress[lesson.id];
  els.lessonKicker.textContent = `${lesson.level} - ${lesson.topic} - ${lesson.pattern}`;
  els.lessonTitle.textContent = progress?.mastered
    ? `${lesson.en}  |  Đã nắm ${progress.bestScore}%`
    : lesson.en;
}

function renderPrompt(lesson) {
  let label = "Câu tiếng Việt";
  let main = lesson.vi;
  let sub = "Hãy biến ý này thành câu tiếng Anh tự nhiên.";

  if (state.mode === "cloze") {
    label = "Hoàn thành câu";
    main = lesson.blank.replace("___", "_____");
    sub = "Điền đúng từ hoặc cụm từ còn thiếu.";
  }

  if (state.mode === "translate" && state.translationDirection === "en-vi") {
    label = "Translate to Vietnamese";
    main = lesson.en;
    sub = "Dịch sang tiếng Việt gần nghĩa nhất với câu mẫu.";
  }

  if (state.mode === "reflex") {
    label = "Cue nói nhanh";
    main = lesson.starter;
    sub = "Viết câu bạn sẽ nói trong 10 giây, sau đó so với câu mẫu.";
  }

  els.promptCard.innerHTML = `
    <span class="prompt-label">${label}</span>
    <p class="prompt-main">${escapeHtml(main)}</p>
    <p class="prompt-sub">${escapeHtml(sub)}</p>
  `;
}

function renderExercise(lesson) {
  if (state.mode === "arrange") {
    const selectedMarkup = state.selectedWords.length
      ? state.selectedWords
          .map(
            (word, index) => `
              <button class="ghost-chip" type="button" data-remove-word="${index}" aria-label="Bỏ ${escapeHtml(word)}">
                ${escapeHtml(word)}
              </button>
            `
          )
          .join("")
      : `<span class="small-muted">Chọn các cụm bên dưới để ghép câu.</span>`;

    const chips = lesson.words
      .map((word, index) => {
        const used = state.selectedWords.includes(word);
        return `
          <button class="word-chip" type="button" data-word-index="${index}" ${used ? "disabled" : ""}>
            ${escapeHtml(word)}
          </button>
        `;
      })
      .join("");

    els.exerciseMount.innerHTML = `
      <div class="selected-bank" aria-label="Câu đang ghép">${selectedMarkup}</div>
      <div class="chip-bank" aria-label="Kho từ">${chips}</div>
    `;
    return;
  }

  if (state.mode === "cloze") {
    const parts = lesson.blank.split("___");
    els.exerciseMount.innerHTML = `
      <p class="blank-line">
        ${escapeHtml(parts[0])}<span class="blank-slot" aria-hidden="true"></span>${escapeHtml(parts[1] || "")}
      </p>
      <label class="form-field">
        <span>Tu/cum can dien</span>
        <input id="answerInput" type="text" autocomplete="off" placeholder="${escapeHtml(lesson.blankAnswer[0])}" />
      </label>
    `;
    return;
  }

  if (state.mode === "translate") {
    els.exerciseMount.innerHTML = `
      <div class="translation-toggle" role="group" aria-label="Chiều dịch">
        <button class="direction-button${state.translationDirection === "vi-en" ? " is-active" : ""}" type="button" data-direction="vi-en">
          Việt - Anh
        </button>
        <button class="direction-button${state.translationDirection === "en-vi" ? " is-active" : ""}" type="button" data-direction="en-vi">
          Anh - Việt
        </button>
      </div>
      <label class="form-field">
        <span>Câu dịch của bạn</span>
        <textarea id="answerInput" autocomplete="off" placeholder="${state.translationDirection === "vi-en" ? escapeHtml(lesson.starter) : "Nhập bản dịch tiếng Việt"}"></textarea>
      </label>
    `;
    return;
  }

  els.exerciseMount.innerHTML = `
    <div class="timer-box">
      <span id="timerValue" class="timer-value">10</span>
      <div>
        <strong>Nói nhanh rồi ghi lại</strong>
        <p class="small-muted">Mục tiêu là bắt được khung câu, không cần hoàn hảo ngay từ lần đầu.</p>
      </div>
    </div>
    <label class="form-field">
      <span>Câu của bạn</span>
      <input id="answerInput" type="text" autocomplete="off" placeholder="${escapeHtml(lesson.starter)}" />
    </label>
  `;
}

function renderReference(lesson) {
  const hiddenText = "Bấm Hiện đáp án để xem câu mẫu và bản dịch.";
  els.toggleAnswerButton.textContent = state.answerVisible ? "Ẩn đáp án" : "Hiện đáp án";
  els.answerBox.className = `answer-box${state.answerVisible ? "" : " is-hidden"}`;
  els.answerBox.innerHTML = state.answerVisible
    ? `
      <div class="answer-line">
        <span class="small-muted">English</span>
        <strong>${escapeHtml(lesson.en)}</strong>
      </div>
      <div class="answer-line">
        <span class="small-muted">Tiếng Việt</span>
        <strong>${escapeHtml(lesson.vi)}</strong>
      </div>
      <div class="score-row">
        <span class="score-pill">${state.progress[lesson.id]?.bestScore || 0}%</span>
        <span class="small-muted">Điểm tốt nhất của câu này</span>
      </div>
    `
    : `<span>${hiddenText}</span>`;

  els.chunkList.innerHTML =
    state.answerVisible || state.hintVisible
      ? lesson.chunks
          .map(
            ([en, vi]) => `
              <div class="chunk-item">
                <strong>${escapeHtml(en)}</strong>
                <span>${escapeHtml(vi)}</span>
              </div>
            `
          )
          .join("")
      : `<p class="small-muted">Bấm Gợi ý để xem các chunk chính của câu.</p>`;

  els.tipBox.innerHTML = `
    <strong>Pattern</strong>
    <span>${escapeHtml(lesson.pattern)}</span>
    <strong>Tip</strong>
    <span>${escapeHtml(state.hintVisible ? lesson.tip : "Bấm Gợi ý để xem mẹo dùng câu.")}</span>
    <strong>Lỗi dễ gặp</strong>
    <span>${escapeHtml(state.hintVisible ? lesson.mistake : "Ẩn để bạn tự thử trước.")}</span>
  `;
}

function renderModeTabs() {
  document.querySelectorAll(".mode-tab").forEach((button) => {
    const active = button.dataset.mode === state.mode;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-selected", String(active));
  });
}

function render() {
  const lesson = currentLesson();
  renderLevelNav();
  renderTopbar(lesson);
  renderPrompt(lesson);
  renderExercise(lesson);
  renderReference(lesson);
  renderModeTabs();
  setFeedback(state.feedback, state.feedbackKind);
  refreshIcons();
}

function refreshIcons() {
  if (window.lucide) {
    window.lucide.createIcons({ attrs: { width: 17, height: 17 } });
  }
}

function checkArrange(lesson) {
  const answer = state.selectedWords.join(" ");
  const score = normalizeText(answer) === normalizeText(lesson.en) ? 100 : similarityScore(answer, lesson.en);
  markProgress(lesson, score);
  state.answerVisible = score >= 80;
  if (score === 100) {
    setFeedback("Đúng. Thứ tự câu đã tự nhiên.", "good");
  } else {
    setFeedback(`Mới khớp ${score}%. Kiểm tra chủ ngữ, động từ, rồi phần bổ nghĩa.`, "bad");
  }
  render();
}

function checkCloze(lesson) {
  const input = document.getElementById("answerInput")?.value || "";
  const correct = lesson.blankAnswer.some((answer) => normalizeText(answer) === normalizeText(input));
  const score = correct ? 100 : similarityScore(input, lesson.blankAnswer[0]);
  markProgress(lesson, score);
  state.answerVisible = correct;
  setFeedback(correct ? "Đúng. Cụm này khớp với câu mẫu." : "Chưa đúng. Hãy nhìn lại thì, dạng động từ hoặc giới từ.", correct ? "good" : "bad");
  render();
}

function checkTranslate(lesson) {
  const input = document.getElementById("answerInput")?.value || "";
  const target = state.translationDirection === "vi-en" ? lesson.en : lesson.vi;
  const score = similarityScore(input, target);
  markProgress(lesson, score);
  state.answerVisible = score >= 70;
  if (score >= 90) {
    setFeedback(`Rất ổn (${score}%). Câu của bạn gần với mẫu tự nhiên.`, "good");
  } else if (score >= 70) {
    setFeedback(`Khá gần (${score}%). So sánh với đáp án để làm câu mềm hơn.`, "good");
  } else {
    setFeedback(`Mới khớp ${score}%. Bấm Gợi ý để lấy chunk trước khi dịch lại.`, "bad");
  }
  render();
}

function checkReflex(lesson) {
  const input = document.getElementById("answerInput")?.value || "";
  const seconds = Math.max(1, Math.round((Date.now() - state.reflexStart) / 1000));
  const rawScore = similarityScore(input, lesson.en);
  const speedBonus = seconds <= 12 ? 8 : seconds <= 20 ? 4 : 0;
  const score = Math.min(100, rawScore + speedBonus);
  markProgress(lesson, score);
  state.answerVisible = true;
  setFeedback(`Điểm phản xạ ${score}% trong ${seconds}s. Mục tiêu là nói ra đủ khung câu trước.`, score >= 75 ? "good" : "bad");
  render();
}

function speakCurrentSentence() {
  const lesson = currentLesson();
  if (!("speechSynthesis" in window)) {
    setFeedback("Trình duyệt này chưa hỗ trợ đọc câu.", "bad");
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(lesson.en);
  utterance.lang = "en-US";
  utterance.rate = 0.92;
  window.speechSynthesis.speak(utterance);
}

function nextLesson() {
  const lessons = lessonsForLevel(state.level);
  state.lessonIndex = (state.lessonIndex + 1) % lessons.length;
  resetExerciseState();
  render();
}

document.addEventListener("click", (event) => {
  const levelButton = event.target.closest("[data-level]");
  if (levelButton) {
    state.level = levelButton.dataset.level;
    state.lessonIndex = 0;
    resetExerciseState();
    render();
    return;
  }

  const modeButton = event.target.closest("[data-mode]");
  if (modeButton) {
    state.mode = modeButton.dataset.mode;
    resetExerciseState();
    render();
    return;
  }

  const wordButton = event.target.closest("[data-word-index]");
  if (wordButton) {
    const lesson = currentLesson();
    state.selectedWords.push(lesson.words[Number(wordButton.dataset.wordIndex)]);
    state.feedback = "";
    render();
    return;
  }

  const removeButton = event.target.closest("[data-remove-word]");
  if (removeButton) {
    state.selectedWords.splice(Number(removeButton.dataset.removeWord), 1);
    state.feedback = "";
    render();
    return;
  }

  const directionButton = event.target.closest("[data-direction]");
  if (directionButton) {
    state.translationDirection = directionButton.dataset.direction;
    state.feedback = "";
    render();
  }
});

els.checkButton.addEventListener("click", () => {
  const lesson = currentLesson();
  if (state.mode === "arrange") checkArrange(lesson);
  if (state.mode === "cloze") checkCloze(lesson);
  if (state.mode === "translate") checkTranslate(lesson);
  if (state.mode === "reflex") checkReflex(lesson);
});

els.hintButton.addEventListener("click", () => {
  state.hintVisible = true;
  state.answerVisible = false;
  state.feedback = "Hãy ghép câu theo các chunk trong khung bên phải.";
  state.feedbackKind = "";
  render();
});

els.nextButton.addEventListener("click", nextLesson);

els.toggleAnswerButton.addEventListener("click", () => {
  state.answerVisible = !state.answerVisible;
  render();
});

els.listenButton.addEventListener("click", speakCurrentSentence);

els.resetProgressButton.addEventListener("click", () => {
  const confirmed = window.confirm("Xóa toàn bộ tiến độ học trên trình duyệt này?");
  if (!confirmed) return;
  state.progress = {};
  saveProgress();
  resetExerciseState();
  render();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
    els.checkButton.click();
  }
});

render();
