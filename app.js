const STORAGE_KEY = "quiz-TitleNetwork-basic-v1";

const defaultProgress = {
  solvedQuizIds: [],
  readInfoIds: [],
  finalOpened: false
};

const state = {
  selectedChoiceIndex: null,
  progress: loadProgress()
};

let network;
let visNodes;
let visEdges;

window.addEventListener("DOMContentLoaded", init);

function init() {
  document.getElementById("app-title").textContent = APP_DATA.title;
  document.getElementById("app-intro").textContent = APP_DATA.introText;

  setupNetwork();
  bindUI();
  updateProgressUI();
}

function loadProgress() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return { ...defaultProgress };

  try {
    return {
      ...defaultProgress,
      ...JSON.parse(saved)
    };
  } catch (error) {
    console.warn("진행 상태를 읽지 못해 초기 상태로 시작합니다.", error);
    return { ...defaultProgress };
  }
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
}

function bindUI() {
  document.getElementById("modal-close").addEventListener("click", closeModal);

  document.getElementById("modal-backdrop").addEventListener("click", (event) => {
    if (event.target.id === "modal-backdrop") closeModal();
  });

  document.getElementById("reset-btn").addEventListener("click", () => {
    const shouldReset = window.confirm("진행 상태를 처음부터 다시 시작할까요?");
    if (!shouldReset) return;

    localStorage.removeItem(STORAGE_KEY);
    state.progress = { ...defaultProgress };
    closeModal();
    redrawNetworkNodes();
    updateProgressUI();
    showToast("진행 상태를 초기화했습니다.");
  });
}

function setupNetwork() {
  const container = document.getElementById("network");

  visNodes = new vis.DataSet(buildVisNodes());
  visEdges = new vis.DataSet(buildVisEdges());

  const options = {
    autoResize: true,
    interaction: {
      dragView: true,
      zoomView: true,
      hover: true
    },
    physics: false,
    nodes: {
      shape: "circularImage",
      size: 42,
      borderWidth: 4,
      font: {
        size: 16,
        face: "Noto Sans KR, sans-serif"
      },
      shadow: true
    },
    edges: {
      smooth: {
        type: "cubicBezier",
        roundness: 0.25
      },
      color: {
        color: "#b7c6dd"
      },
      width: 2
    }
  };

  network = new vis.Network(container, { nodes: visNodes, edges: visEdges }, options);

  network.on("click", (params) => {
    const nodeId = params.nodes[0];
    if (!nodeId) return;

    const node = APP_DATA.nodes.find((item) => item.id === nodeId);
    if (!node) return;

    handleNodeClick(node);
  });
}

function buildVisNodes() {
  const coreUnlocked = isCoreUnlocked();

  return APP_DATA.nodes.map((node) => {
    if (node.kind === "core") {
      return {
        id: node.id,
        label: node.label,
        image: coreUnlocked ? node.imageActive : node.imageLocked,
        x: 0,
        y: 0,
        fixed: true,
        size: 62,
        color: coreUnlocked
          ? { border: "#2563eb", background: "#dbeafe" }
          : { border: "#9ca3af", background: "#e5e7eb" },
        font: {
          color: coreUnlocked ? "#1d4ed8" : "#6b7280",
          size: 18,
          bold: true
        }
      };
    }

    const position = getRadialPosition(node.id);

    if (node.kind === "quiz") {
      const solved = state.progress.solvedQuizIds.includes(node.id);
      return {
        id: node.id,
        label: solved ? `${node.label} ✓` : node.label,
        image: node.image,
        x: position.x,
        y: position.y,
        fixed: true,
        color: solved
          ? { border: "#2563eb", background: "#dbeafe" }
          : { border: "#cbd5e1", background: "#ffffff" }
      };
    }

    if (node.kind === "info") {
      const read = state.progress.readInfoIds.includes(node.id);
      const hasUnlocked = hasAnyUnlockedContent(node);
      return {
        id: node.id,
        label: hasUnlocked ? `${node.label} +` : read ? `${node.label} ✓` : node.label,
        image: node.image,
        x: position.x,
        y: position.y,
        fixed: true,
        color: hasUnlocked
          ? { border: "#2563eb", background: "#eff6ff" }
          : read
            ? { border: "#60a5fa", background: "#eff6ff" }
            : { border: "#cbd5e1", background: "#ffffff" }
      };
    }

    return {
      id: node.id,
      label: node.label,
      image: node.image
    };
  });
}

function buildVisEdges() {
  return APP_DATA.edges.map((edge) => ({
    from: edge.from,
    to: edge.to
  }));
}

function getRadialPosition(nodeId) {
  const quizzes = APP_DATA.nodes.filter((node) => node.kind === "quiz");
  const infos = APP_DATA.nodes.filter((node) => node.kind === "info");

  const quizIndex = quizzes.findIndex((node) => node.id === nodeId);
  if (quizIndex > -1) {
    const angle = (Math.PI * 2 / quizzes.length) * quizIndex - Math.PI / 2;
    const radius = getResponsiveRadius(210);
    return {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius
    };
  }

  const infoIndex = infos.findIndex((node) => node.id === nodeId);
  if (infoIndex > -1) {
    const angle = (Math.PI * 2 / Math.max(infos.length, 1)) * infoIndex - Math.PI / 2 + 0.35;
    const radius = getResponsiveRadius(340);
    return {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius
    };
  }

  return { x: 0, y: 0 };
}

function getResponsiveRadius(baseRadius) {
  if (window.innerWidth <= 420) return baseRadius * 0.62;
  if (window.innerWidth <= 640) return baseRadius * 0.75;
  return baseRadius;
}

function handleNodeClick(node) {
  if (node.kind === "core") {
    if (!isCoreUnlocked()) {
      openMessageModal("연결이 완성되지 않았습니다.", "모든 퀴즈를 풀어 연결을 완성하면 버튼이 파란색이 됩니다. 모든 퀴즈를 해결해보세요!");
      return;
    }
    openFinalModal();
    return;
  }

function isSolvedConditionMet(requiredIds = []) {
  return requiredIds.every((quizId) =>
    state.progress.solvedQuizIds.includes(quizId)
  );
}

  if (node.kind === "info") {
    markInfoAsRead(node.id);
    openInfoModal(node);
    return;
  }

  if (node.kind === "quiz") {
    openQuizModal(node);
  }
}

function markInfoAsRead(infoId) {
  if (!state.progress.readInfoIds.includes(infoId)) {
    state.progress.readInfoIds.push(infoId);
    saveProgress();
    redrawNetworkNodes();
    updateProgressUI();
  }
}

function markQuizSolved(quizId) {
  const wasAlreadySolved = state.progress.solvedQuizIds.includes(quizId);
  if (!wasAlreadySolved) {
    state.progress.solvedQuizIds.push(quizId);
    saveProgress();
    redrawNetworkNodes();
    updateProgressUI();

    if (isCoreUnlocked()) {
      showToast("핵심 노드가 활성화되었습니다!");
    }
  }
}

function isCoreUnlocked() {
  const totalQuizCount = APP_DATA.nodes.filter((node) => node.kind === "quiz").length;
  return state.progress.solvedQuizIds.length >= totalQuizCount;
}

function isUnlockedBySolvedQuizzes(requiredIds = []) {
  return requiredIds.every((quizId) => state.progress.solvedQuizIds.includes(quizId));
}

function hasAnyUnlockedContent(node) {
  return (node.unlockedContents || []).some((item) => isUnlockedBySolvedQuizzes(item.requiredSolvedQuizIds));
}

function getRequiredQuizLabels(requiredIds = []) {
  return requiredIds.map((id) => {
    const quiz = APP_DATA.nodes.find((node) => node.id === id);
    return quiz ? quiz.label : id;
  }).join(", ");
}

function redrawNetworkNodes() {
  visNodes.clear();
  visNodes.add(buildVisNodes());
}

function updateProgressUI() {
  const solved = state.progress.solvedQuizIds.length;
  const total = APP_DATA.nodes.filter((node) => node.kind === "quiz").length;
  document.getElementById("progress-text").textContent = `${solved} / ${total} 완료`;
}

function openModal(html) {
  document.getElementById("modal-body").innerHTML = html;
  document.getElementById("modal-backdrop").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("modal-backdrop").classList.add("hidden");
  document.getElementById("modal-body").innerHTML = "";
  state.selectedChoiceIndex = null;
}

function openMessageModal(title, body) {
  openModal(`
    <h2>${title}</h2>
    <p>${body}</p>
  `);
}

function openInfoModal(node) {
  const imagesHtml = (node.detailImages || [])
    .map((src) => `<img class="detail-image" src="${src}" alt="">`)
    .join("");

  const unlockedHtml = (node.unlockedContents || [])
    .filter((item) => isUnlockedBySolvedQuizzes(item.requiredSolvedQuizIds))
    .map((item) => `
      <section class="unlocked-info">
        <h3>${item.title}</h3>
        <div>${item.body}</div>
      </section>
    `)
    .join("");

  const lockedHtml = node.showLockedContents
    ? (node.unlockedContents || [])
      .filter((item) => !isUnlockedBySolvedQuizzes(item.requiredSolvedQuizIds))
      .map((item) => `
        <section class="locked-info">
          <strong>아직 열리지 않은 정보</strong>
          <p>${getRequiredQuizLabels(item.requiredSolvedQuizIds)} 완료 후 열립니다.</p>
        </section>
      `)
      .join("")
    : "";

  openModal(`
    <h2>${node.title}</h2>
    ${imagesHtml}
    <div>${node.body}</div>
    ${unlockedHtml}
    ${lockedHtml}
  `);
}

function openQuizModal(node) {
  state.selectedChoiceIndex = null;

  let content = `<h2>${node.title}</h2><p>${node.question}</p>`;

  if (state.progress.solvedQuizIds.includes(node.id)) {
    content += `
      <div class="result-box correct">
        <strong>이미 해결한 문제입니다.</strong>
        <p>${node.explanation}</p>
      </div>
    `;
    openModal(content);
    return;
  }

  if (node.questionType === "multiple") {
    content += `
      <div class="quiz-choice-list">
        ${node.choices.map((choice, index) => `
          <button class="quiz-choice-btn" type="button" data-choice-index="${index}">
            ${choice}
          </button>
        `).join("")}
      </div>
      <div class="short-answer-wrap">
        <button class="quiz-submit-btn" id="quiz-submit-btn" type="button">제출</button>
      </div>
      <div id="quiz-result"></div>
    `;
  }

  if (node.questionType === "short") {
    content += `
      <div class="short-answer-wrap">
        <input
          id="short-answer-input"
          class="short-answer-input"
          type="text"
          maxlength="5"
          placeholder="정답 입력"
          autocomplete="off"
        />
        <button class="quiz-submit-btn" id="quiz-submit-btn" type="button">제출</button>
      </div>
      <div id="quiz-result"></div>
    `;
  }

  openModal(content);

  if (node.questionType === "multiple") {
    document.querySelectorAll(".quiz-choice-btn").forEach((button) => {
      button.addEventListener("click", () => {
        document.querySelectorAll(".quiz-choice-btn").forEach((btn) => btn.classList.remove("selected"));
        button.classList.add("selected");
        state.selectedChoiceIndex = Number(button.dataset.choiceIndex);
      });
    });
  }

  document.getElementById("quiz-submit-btn").addEventListener("click", () => {
    submitQuiz(node);
  });

  const shortInput = document.getElementById("short-answer-input");
  if (shortInput) {
    shortInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") submitQuiz(node);
    });
  }
}

function submitQuiz(node) {
  let isCorrect = false;

  if (node.questionType === "multiple") {
    if (state.selectedChoiceIndex === null) {
      showQuizResult("wrong", "보기를 먼저 선택해주세요.");
      return;
    }
    isCorrect = state.selectedChoiceIndex === node.answer;
  }

  if (node.questionType === "short") {
    const input = document.getElementById("short-answer-input").value;
    const normalized = normalizeAnswer(input);
    isCorrect = node.acceptedAnswers.some((answer) => normalizeAnswer(answer) === normalized);
  }

  if (isCorrect) {
    markQuizSolved(node.id);

    const imagesHtml = (node.explanationImages || [])
      .map((src) => `<img class="explanation-image" src="${src}" alt="">`)
      .join("");

    showQuizResult("correct", `
      <strong>정답입니다.</strong>
      <p>${node.explanation}</p>
      ${imagesHtml}
    `);
  } else {
    showQuizResult("wrong", "<strong>다시 시도해보세요.</strong>");
  }
}

function showQuizResult(type, html) {
  const result = document.getElementById("quiz-result");
  result.innerHTML = `<div class="result-box ${type}">${html}</div>`;
}

function normalizeAnswer(value) {
  return value.replace(/\s+/g, "").trim();
}

function openFinalModal() {
  state.progress.finalOpened = true;
  saveProgress();

  openModal(`
    <h2>${APP_DATA.finalMessage.title}</h2>
    <p>${APP_DATA.finalMessage.body}</p>
    <div class="result-box correct">
      모든 퀴즈를 해결해 가운데 핵심 요소가 활성화되었습니다.
    </div>
  `);
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.remove("hidden");

  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    toast.classList.add("hidden");
  }, 2200);
}
