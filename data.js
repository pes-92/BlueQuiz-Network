const APP_DATA = {
  title: "Title Network Quiz",
  introText: "5개의 퀴즈를 모두 해결하면 가운데 핵심 노드가 파란색으로 활성화됩니다.",
  finalMessage: {
    title: "연결완료",
    body: "B전시실의 모든 연결요소를 찾아내었습니다. 퀴즈로 만나지 못한 다른 연결들도 전시물들로 확인해보세요!"
  },
  nodes: [
    {
      id: "core",
      kind: "core",
      label: "연결",
      imageLocked: "https://placehold.co/160x160/e5e7eb/6b7280?text=LOCK",
      imageActive: "https://placehold.co/160x160/2563eb/ffffff?text=CORE"
    },
/* 1번 퀴즈. 타원 */
    {
      id: "quiz1",
      kind: "quiz",
      label: "문제1",
      image: "https://placehold.co/120x120/dbeafe/1d4ed8?text=Q1",
      questionType: "multiple",
      title: "전시물 B05",
      question: "볼타전지는 아연판과 구리판으로 만든 최초의 전지입니다. 볼타전지의 구리판과 아연판 중 이온화경향이 더 큰 것은 무엇일까요?",
      choices: ["1. 아연(Zn)", "2. 구리판(Cu)"],
      answer: 1,
      explanation: "1. 아연(Zn) ",
      explanationImages: ["assets/answer/ionization tendency.jpg"]
    },
    {
      id: "quiz2",
      kind: "quiz",
      label: "문제 2",
      image: "https://placehold.co/120x120/dbeafe/1d4ed8?text=Q2",
      questionType: "short",
      title: "전시물 B12",
      question: "적외선을 발견한 과학자의 이름은?",
      acceptedAnswers: ["허셜", "윌리엄허셜"],
      explanation: "윌리엄 허셜(허셜)",
      explanationImages: []
    },
    {
      id: "quiz3",
      kind: "quiz",
      label: "문제 3",
      image: "https://placehold.co/120x120/dbeafe/1d4ed8?text=Q3",
      questionType: "short",
      title: "전시물 B39",
      question: "타원의 한 초점에서 출발한 원판은 어느 방향으로 보내던지 '이것'을 통과한다. '이것'은 무엇일까요?",
      acceptedAnswers: ["다른 초점", "타원의 다른 초점", "F2"],
      answer: 2,
      explanation: "정답은 타원의 다른 초점(F2)입니다.",
      explanationImages: []
    },
    {
      id: "quiz4",
      kind: "quiz",
      label: "문제 4",
      image: "https://placehold.co/120x120/dbeafe/1d4ed8?text=Q4",
      questionType: "short",
      title: "전시물 B06",
      question: "물리학자 켈빈은 물질의 분자 움직임이 멈추고, 열 에너지가 가장 낮은 상태를 '이것'으로 정했습니다. '이것'은 무엇일까요?",
      acceptedAnswers: ["절대온도", "0K"],
      explanation: "정답은 절대온도입니다.",
      explanationImages: []
    },
    {
      id: "quiz5",
      kind: "quiz",
      label: "문제 5",
      image: "https://placehold.co/120x120/dbeafe/1d4ed8?text=Q5",
      questionType: "short",
      title: "전시물 B16",
      question: "건전지가 없는 교통카드가 정보를 단말기로 보낼 수 있는 이유는 이것 때문이다.",
      acceptedAnswers: ["전자기유도", "전자기유도현상"],
      explanation: "정답은 전자기유도현상입니다.",
      explanationImages: []
    },

    {
      id: "info1",
      kind: "info",
      label: "정보 1",
      image: "https://placehold.co/120x120/f8fafc/475569?text=INFO1",
      title: "배경 정보 1",
      body: `
        <p>처음부터 볼 수 있는 기본 정보입니다.</p>
        <p>여기에 A4 반 페이지 정도의 설명문과 이미지를 넣을 수 있습니다.</p>
      `,
      detailImages: [],
      unlockedContents: [
        {
          requiredSolvedQuizIds: ["quiz1"],
          title: "문제 1 해결 후 열리는 정보",
          body: `<p>quiz1을 맞힌 뒤에만 보이는 추가 설명입니다.</p>`
        },
        {
          requiredSolvedQuizIds: ["quiz1", "quiz3"],
          title: "문제 1과 문제 3 해결 후 열리는 정보",
          body: `<p>quiz1과 quiz3을 모두 맞힌 뒤에 보이는 종합 해설입니다.</p>`
        }
      ],
      showLockedContents: true
    },
    {
      id: "info2",
      kind: "info",
      label: "정보 2",
      image: "https://placehold.co/120x120/f8fafc/475569?text=INFO2",
      title: "배경 정보 2",
      body: `
        <p>두 번째 정보 노드입니다.</p>
        <p>필요하면 이 노드에도 특정 퀴즈 완료 후 열리는 내용을 추가할 수 있습니다.</p>
      `,
      detailImages: [],
      unlockedContents: [
        {
          requiredSolvedQuizIds: ["quiz2"],
          title: "문제 2 해결 후 열리는 정보",
          body: `<p>quiz2를 맞히면 열리는 추가 정보입니다.</p>`
        }
      ],
      showLockedContents: true
    }
  ],

  edges: [
    { from: "core", to: "quiz1" },
    { from: "core", to: "quiz2" },
    { from: "core", to: "quiz3" },
    { from: "core", to: "quiz4" },
    { from: "core", to: "quiz5" },
    { from: "info1", to: "quiz1" },
    { from: "info1", to: "quiz3" },
    { from: "info2", to: "quiz2" }
  ]
};
