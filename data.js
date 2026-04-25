const APP_DATA = {
  title: "과거와 현재의 연결고리!",
  introText: "B전시실에서 과거와 현재를 잇는 모든 전시물들을 확인해보세요. 퀴즈를 모두 맞춘 후, 가운데 '연결'을 활성화해 B전시실 씽긋(안내데스크)으로 가져오시면 소정의 기념품을 드립니다.",
  finalMessage: {
    title: "연결완료",
    body: "B전시실의 모든 연결요소를 찾아내었습니다. 가운데 활성화된 '연결'을 누른 화면을 B전시실 씽긋(안내데스크)에서 보여주시고, 기념품을 받아가세요."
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
      answer: 0,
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
      label: "subway",
      image: "assets/details/subway.jpg",
      title: "지하철",
      body: `
       <p><b> 19세기와 최초의 지하철 </b></p>
       <p>최초의 지하철은 19세기(1863년) 런던에서 처음 만들어진 런던 메트로폴리탄입니다.<br>
        당시 지하철은 석탄을 이용한 화력발전으로 움직였으며, 속도도 지금에 비해서 아주 느렸습니다.<br>
        지금보면 대단하지 않은 것 같지만 많은 승객을 동시에 수송하는 교통체계가 없던 당시 혁신적인 이동수단이 되었습니다.<br>
        즉, 지하철은 수 많은 노동자가 이동해야했던, 산업혁명이라는 빠른 변화 속에 태어난 새로운 교통수단이었습니다. <br>
        </p>
        <br>

      `,
       hideAfterSolvedContents: [
     {
       requiredSolvedQuizIds: ["quiz5"],
       body: `
        <p><b>그럼, 한국은?</b></p>
        <p>한국 최초의 지하철은 서울의 지하철 1호선이며, 1974년에 개통했습니다. 런던 지하철에 비해 111년이나 늦은 시기이지만 지금의 지하철과도 조금 달랐습니다.<br>
        당시 지하철을 탈 때는 종이 티켓을 구매해야 했으니까요.</p>
        <p>(주의) 다음 정보는 B16 전시물과 연결되어있습니다. 전시물 문제를 풀고 내용을 다시 확인해주세요</p>
       `
     },
    ],
      detailImages: [],
      unlockedContents: [
        {
          requiredSolvedQuizIds: ["quiz5"],
          title: "21세기 한국의 지하철의 교통카드",
          body: 
          `
        <p><b>그럼, 한국은?</b></p>
        <p>한국 최초의 지하철은 서울의 지하철 1호선이며, 1974년에 개통했습니다. 런던 지하철에 비해 111년이나 늦은 시기죠? 이 지하철은 비교적 최근임에도 지금의 지하철하고도 달랐습니다.<br>
        당시 지하철을 탈 때는 종이 티켓을 구매해야 했거든요.<br>
        우리는 지금 너무나 당연하게 교통카드를 쓰고 있죠?<br>
        교통카드는 2000년대 들어서야 제대로 쓰이기 시작했습니다.<br>
        교통카드 덕분에 외국인 모두가 부러워하는 환승시스템도 제대로 자리를 잡았죠.<br>
        환승과 결제를 위해서는 카드가 쓰인 시간과 장소, 그리고 충전하거나 사용한 금액에 대한 정보를 카드에 저장해둬야 합니다.<br>
        정보는 당연히 카드 속 칩이 저장하고 있죠.<br>
        이 칩이 작동을 위한 전기는 카드 속 유도코일이 일종의 발전기 역할을 하며 만들어냅니다.<br>
        자기장을 만들고 있는 단말기와 카드가 가까워지면 유도코일에 유도전류가 만들어지고, 그 전기로 카드는 잠깐씩 칩의 정보를 읽고 쓸 수 있게 되는 것입니다.<br></p>

        <p><b>21세기에도 쓰이는 19세기의 발견</b></p>
        <p> 21세기 우리가 너무 익숙하게 쓰는 카드 작동에 필수인 유도전류는 사실 19세기에 이미 발견된 현상입니다.<br>
        마이클 패러데이가 1831년에 자기장과 전류 사이의 관계를 설명하는 패러데이의 법칙을 정리했거든요.<br>
        전기가 자기장을 만들고, 자기장이 전기를 만드는 이 신기한 원리!<br>
        움직임을 이용해 전기를 만든 카드와 반대로, 전기를 이용해 움직임을 만드는 모터는 또 어떤 모습일까요?<br>
        B13번 전시물, "복잡한 교통시스템, 어떻게 연결되어있을까? (1) 지하철에 대한 모든 것"도 한 번 확인해보세요! </p>
        
        `
        }
      ],
      showLockedContents: true
    },
    
    {
      id: "info2",
      kind: "info",
      label: "정보 2",
      image: "https://placehold.co/120x120/f8fafc/475569?text=INFO2",
      title: "한국의 교통카드 시스템",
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
    {
      id: "info3",
      kind: "info",
      label: "정보 3",
      image: "https://placehold.co/120x120/f8fafc/475569?text=INFO2",
      title: "한국의 교통카드 시스템",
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
