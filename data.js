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
/* 1번 퀴즈. 볼타전지 */
    {
      id: "quiz1",
      kind: "quiz",
      label: "문제1",
      image: "assets/exhibits/B05.jpg",
      questionType: "multiple",
      title: "전시물 B05",
      question: "볼타전지는 아연판과 구리판으로 만든 최초의 전지입니다. 볼타전지의 구리판과 아연판 중 이온화경향이 더 큰 것은 무엇일까요?",
      choices: ["1. 아연(Zn)", "2. 구리판(Cu)"],
      answer: 0,
      explanation: "1. 아연(Zn) ",
      explanationImages: ["assets/answer/ionization tendency.jpg"]
    },
    /* 2번 퀴즈. 적외선 */
    {
      id: "quiz2",
      kind: "quiz",
      label: "문제 2",
      image: "assets/exhibits/B12.jpg",
      questionType: "short",
      title: "전시물 B12",
      question: "적외선을 발견한 과학자의 이름은?",
      acceptedAnswers: ["허셜", "윌리엄허셜"],
      explanation: "윌리엄 허셜(허셜)",
      explanationImages: []
    },
    /* 3번 퀴즈. 타원 */
    {
      id: "quiz3",
      kind: "quiz",
      label: "문제 3",
      image: "assets/exhibits/B39.jpg",
      questionType: "short",
      title: "전시물 B39",
      question: "타원의 한 초점에서 출발한 원판은 어느 방향으로 보내던지 '이것'을 통과한다. '이것'은 무엇일까요?",
      acceptedAnswers: ["다른 초점", "타원의 다른 초점", "F2"],
      answer: 2,
      explanation: "정답은 타원의 다른 초점(F2)입니다.",
      explanationImages: []
    },
    /* 4번 퀴즈. 켈빈 */
    {
      id: "quiz4",
      kind: "quiz",
      label: "문제 4",
      image: "assets/exhibits/B06.jpg",
      questionType: "short",
      title: "전시물 B06",
      question: "물리학자 켈빈은 물질의 분자 움직임이 멈추고, 열 에너지가 가장 낮은 상태를 '이것'으로 정했습니다. '이것'은 무엇일까요?",
      acceptedAnswers: ["절대온도", "0K"],
      explanation: "정답은 절대온도입니다.",
      explanationImages: []
    },
    /* 5번 퀴즈. 교통카드 */
    {
      id: "quiz5",
      kind: "quiz",
      label: "문제 5",
      image: "assets/exhibits/B16.jpg",
      questionType: "short",
      title: "전시물 B16",
      question: "건전지가 없는 교통카드가 정보를 단말기로 보낼 수 있는 이유는 이것 때문이다.",
      acceptedAnswers: ["전자기유도", "전자기유도현상"],
      explanation: "정답은 전자기유도현상입니다.",
      explanationImages: []
    },
/* 정보 노드 양식 */
/* 
   {
      id: "info1",
      kind: "info",
      label: "subway",
      image: "assets/details/subway.jpg",
      title: "제목",
      body: `
       <p><b> 제목 </b></p>
       <p>내용기재.<br>
        내용기재
        </p>
        <br>

      `,
       hideAfterSolvedContents: [
     {
       requiredSolvedQuizIds: ["quiz5"],
       body: `
        <p><b>두번째 제목</b></p>
        <p>내용기재</p>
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
        <p><b>두번째 제목</b></p>
        <p>내용기재 </p>
        
        `
        }
      ],
      showLockedContents: true
    },
    */
   {
      id: "info1",
      kind: "info",
      label: "scientist",
      image: "assets/details/InfoIcons/peroson2.PNG",
      title: "과학자",
      body: `
       <p><b> 과학자 </b></p>
       <p>과거부터 지금까지 수 많은 과학자들이 있어왔습니다.<br>
       과학관에 전시된 전시물들이 보여주는 다양한 이론들도, 결국 그러한 과학자들이 연구해 알아낸 것들이죠.<br>
       여러분이 풀고 있는 이 퀴즈에는 전기를 연구했던<span style="color:blue"> 알렉산드로 볼타, 마이클 패러데이, 물리학자인 윌리엄 톰슨, 천문학자인 요하네스 케플러</span> 등, 다양한 과학자들의 연구 결과가 숨어있어요.<br>
        </p>

      `,
    },
     {
           id: "info2",
      kind: "info",
      label: "Volta",
      image: "assets/details/TEXTICON/volta.PNG",
      title: "알렉산드로 볼타",
      body: `
       <p><b> 알렉산드로 볼타(1745~1827) </b></p>
       <p>이탈리아 물리학자로, 1800년에 세계 최초의 전지인 볼타<span style=“color:blue”>전지</span>를 발명했다.
        전압의 단위인 V(볼트)도 볼타의 이름에서 따온 것이다.<br>
        </p>
      `,
     },

     {
           id: "info3",
      kind: "info",
      label: "kepler",
      image: "assets/details/TEXTICON/kepler.PNG",
      title: "요하네스 케플러",
      body: `
       <p><b>요하네스 케플러(1571~1630)</b></p>
       <p><span style=“color:blue”>17세기</span> 천문학자이자 수학자이다.<br>
       스승인 티코 브라헤에게 받은 어마어마한 관측 자료를 바탕으로 행성의 움직임에 대해 수학적으로 정리해냈다.<br>
       당시 많은 천문학자들이 완벽한 원형일 것이라 예측했던 지구의 공전 궤도가 사실 <span style=“color:blue”>타원</span>이란 사실을 알고 충격을 받은 그는 화성을 연구함에 따라 행성의 공전 주기가 원형이 아님을 밝혀낸다.<br>
       이렇게 관측자료를 바탕으로 실제 행성의 움직임을 수학적으로 정리한 것이 케플러의 법칙이다.<br>
       케플러의 제 1법칙은 타원의 법칙으로, 모든 행성은 태양을 초점 중 하나로 둔 <span style=“color:blue”>타원</span> 궤도를 돌고 있다는 내용이다.<br><p>
        </p>
      `,
     },

     {
      id: "info4",
      kind: "info",
      label: "faraday",
      image: "assets/details/TEXTICON/faraday.PNG",
      title: "마이클 패러데이",
      body: `
       <<span style=“color:blue”>19세기</span>의 물리학자이자 화학자이다.<br>
       패러데이는 대중 강연에도 관심이 많은 과학자로, 인기 있는 강사이기도 했다.<br>
       어린시절의 자신처럼 가난하더라도 아이들이 강연을 보기 바라는 마음에 크리스마스에 아이들과 청소년 대상의 무료 강연을 진행했었고, 그것이 영국 화폐에 그 그림이 남겨져있다.<br>
       이 패러데이의 크리스마스 강연에서 시작된 왕립연구소 주최의 크리스마스 강연은 200여년이 지난 지금도 이어지고 있다.<br>
        </p>
        <br>

      `,
       hideAfterSolvedContents: [
     {
       requiredSolvedQuizIds: ["quiz5"],
       body: `
        <p>패러데이의 가장 위대한 성과는...<span style=“color:red”>관련된 퀴즈를 모두 풀지 않아 아직 알려드릴 수가 없네요!<br>
        <b>(B16전시물의 퀴즈를 푼 후 다시 확인해주세요.)</b></span><br></p>
       `
     },
    ],
      detailImages: [],
      unlockedContents: [
        {
          requiredSolvedQuizIds: ["quiz5"],
          title: "전자기학의 아버지",
          body: 
          `
        <p>패러데이의 가장 위대한 업적은 그의 이름을 딴 패러데이의 법칙을 발견한 것이다.<br>
        패러데이의 법칙은 도체를 통과하는 자기장의 변화가 <span style=“color:blue”>유도전류</span>를 만들어낸다는 것으로, 전자기유도법칙이라고도 한다.<br>
        이처럼 전기와 자기(자기장)가 서로 관련이 있음이 밝혀진 후에야 전자기학이라는 학문이 만들어졌기에 패러데이를 전자기학의 아버지라고 부른다.<br></p>
        `
        }
      ],
      showLockedContents: true
    },


     {
      id: "info5",
      kind: "info",
      label: "tomson",
      image: "assets/details/TEXTICON/tomson.PNG",
      title: "윌리엄 톰슨",
      body: `
       <p><b>윌리엄 톰슨(1824~1907)</b></p>
       <p><span style=“color:blue”>19세기</span> 물리학자이다.<br>
       <span style=“color:blue”>페러데이</span>의 전기력선에 대한 개념을 수학적으로 입증해냈다.<br>
       1대 켈빈 남작이라 켈빈경이라고도 부른다.<br>
       열역학 제2법칙을 정의해낸 업적을 기리며 열역학적 온도 단위인 켈빈에 그의 작위 명이 붙게 되었다.<br></p>
      `,
     },

     {
      id: "info6",
      kind: "info",
      label: "17C",
      image: "assets/details/TEXTICON/17C.PNG",
      title: "17세기",
      body: `
       <p><b>17세기 과학혁명</b></p>
       <p>17세기 이전에는 아리스토텔레스의 이론을 기반으로 한 자연철학이 대세였으나, 16~17세기부터는 실험과 관찰, 수학적 증명을 통해 입증하는 과학이 확립되게 되었습니다.<br>
       즉, 과학이 철학에서 분리되어 실험과 관찰을 통해 증명을 하게 된 것입니다.<br>
       이때는 <span style=“color:blue”>케플러</span>, 갈릴레이, 뉴턴과 같은 과학자들이 연구하던 때입니다.<br>
       B전시실 곳곳에는 갈릴레이가 연구한 진자, 뉴턴이 연구한 빛에 대한 전시물들이 있으니 한 번 찾아보세요!</p>
      `,
     },

     {
      id: "info7",
      kind: "info",
      label: "19C",
      image: "assets/details/TEXTICON/19C.PNG",
      title: "19세기",
      body: `
       <p><b>과학과 기술의 콜라보, 19세기</b></p>
       <p>19세기에는 산업혁명이 있었습니다.<br>
       그리고 ‘과학자(scientist)’라는 단어가 만들어진 시기(1833년)이기도 하죠.<br>
       17세기부터 이어져온 관찰과 증명의 과학이 더욱 발전해서 물리, 화학의 분야가 크게 발전하게 되었습니다.<br>
       이 무렵에는 물리학 중에서도 전자기에 대한 연구가 매우 활발했습니다.<br>
       최초의 전지를 만든 <span style=“color:blue”>알렉산드로 볼타</span>, 빛의 파동성을 입증한 토마스 영, 전류가 흐르는 도체에는 자기장이 생긴단 사실을 발견해낸 한스 외르스테드, 같은 방향으로 전류가 흐르면 자석처럼 밀어낸단 사실을 찾아낸 앙드레 앙페르, <span style=“color:blue”>페러데이 법칙</span>을 발견한 <span style=“color:blue”>마이클 페러데이</span> 등등.<br>
       과연, 여러분은 B전시실에서 이 수많은 과학자들의 연구 성과를 찾아낼 수 있으신가요?<br></p>
      `,
     },

     {
      id: "info8",
      kind: "info",
      label: "20C",
      image: "assets/details/TEXTICON/20C.PNG",
      title: "20세기",
      body: `
       <p><b>과학기술의 20세기</b></p>
       <p>19세기 기술과 만나기 시작한 과학이, 드디어 과학기술 혁명의 시기를 맞아 일상에도 영향을 줄 정도로 변화했습니다.<br>
       그 유명한 노벨상도 생겨났고(1901년), 라이트형제의 최초의 동력비행(1903)도, 그리고 아이러니하게도 인류 최초로 달에 발을 디딘 아폴로 11호 달착륙도 20세기의 일이죠.<br>
       지금은 핸드폰으로 너무 쉽게 쓰는 무선통신도 20세기에 처음 성공했고, 심지어 최초의 컴퓨터 에니악도 이때 생겼습니다.<br>
       재미있게도, 우리나라가 미터협약에 가입한건 20세기의 일이고, 현재 쓰이는 기준으로 미터의 기준이 바뀐 것도 20세기의 일입니다.<br>
       왜냐하면, 미터를 빛의 속도로 규정하게 된 것은 20세기에 발표된 아인슈타인의 상대성이론 덕분이거든요.<br>
       혹시 아폴로 11호에 대한 것이나 옛날옛적 미터의 시작은 어땠는지 궁금하시다면 B전시실에서 한 번 찾아보세요!<br></p>
      `,
     },

     {
      id: "info9",
      kind: "info",
      label: "21C",
      image: "assets/details/TEXTICON/21C.PNG",
      title: "21세기",
      body: `
       <p><b>지금, 21세기</b></p>
       <p>지금은 21세기입니다.<br>
       17세기부터 21세기까지 과연 얼마나 발전했을지 되짚어볼까요?<br></p>
       <p>17세기 케플러가 찾아낸 케플러의 법칙에서 더 나아가 행성과 위성, 별의 움직임을 예측할 수 있고, 19세기 허셜이 발견한 적외선을 활용해 우주를 보는 제임스웹 우주망원경이 우주를 관측하며, 20세기보다 더 발전한 기술로 만들어진 새로운 우주복을 입은 우주인들이 아르테미스 프로젝트를 통해 다시 한 번 달에 갔다왔습니다.</P>
       <p>19세기 볼타가 만든 볼타전지에 비할 바 없는 성능의 2차전지를 넣고, 19세기 컴퓨터보다 훨씬 뛰어난 성능을 가진 핸드폰을 이용해 “지금” 이 퀴즈를 풀고 계시는 당신!<br>
       미래에는 어떤 과학이 당신의 일상과 연결되어 있을까요?</p>
      `,
     },

   {
      id: "info10",
      kind: "info",
      label: "subway",
      image: "assets/details/subway.jpg",
      title: "지하철",
      body: `
       <h1>지하철</h1>
       <h2>19세기와 최초의 지하철</h2>
       <p>최초의 지하철은 19세기(1863년) 런던에서 처음 만들어진 런던 메트로폴리탄입니다.<br>
       당시 지하철은 석탄을 이용한 화력발전으로 움직였으며, 속도도 지금에 비해서 아주 느렸습니다.<br>
       지금보면 대단하지 않은 것 같지만 많은 승객을 동시에 수송하는 교통체계가 없던 당시 혁신적인 이동수단이 되었습니다.<br>
       즉, 지하철은 수 많은 노동자가 이동해야했던, 산업혁명이라는 빠른 변화 속에 태어난 새로운 교통수단이었습니다. <br>
       </p>

      `,
       hideAfterSolvedContents: [
     {
       requiredSolvedQuizIds: ["quiz5"],
       body: `
        <h2>그럼, 한국은?</h2>
        <p>한국 최초의 지하철은 서울의 지하철 1호선이며, 1974년에 개통했습니다. 런던 지하철에 비해 111년이나 늦은 시기이지만 지금의 지하철과도 조금 달랐습니다.<br>
        뭐가 달랐는지는 <span style=“color:red”>관련된 퀴즈를 모두 풀지 않아 아직 알려드릴 수가 없네요!<b>(연결된 퀴즈를 모두 푼 후 다시 확인해주세요.)</b></span>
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
        <h2>그럼, 한국은?</h2>
        <p>한국 최초의 지하철은 서울의 지하철 1호선이며, 1974년에 개통했습니다. 런던 지하철에 비해 111년이나 늦은 시기죠? 이 지하철은 비교적 최근임에도 지금의 지하철하고도 다릅니다.<br>
        당시 지하철을 탈 때는 종이 티켓을 구매해야 했거든요.<br>
        우리는 지금 너무나 당연하게 교통카드를 쓰고 있죠?<br>
        교통카드는 2000년대 들어서야 제대로 쓰이기 시작했습니다.<br>
        교통카드 덕분에 외국인 모두가 부러워하는 환승시스템도 제대로 자리를 잡았죠.<br>
        환승과 결제를 위해서는 카드가 쓰인 시간과 장소, 그리고 충전하거나 사용한 금액에 대한 정보를 카드에, 정확히는 그 안의 칩에 저장해둬야 합니다.<br>
        그리고 이 칩이 작동을 위해 필요한 전기는 카드 속 유도코일이 만들어냅니다.<br>
        자기장을 만들고 있는 단말기와 카드가 가까워지면 유도코일에 유도전류가 만들어지죠. 유도코일이 카드 속 초 미니 발전기인 셈입니다.<br></p>

        <h2>21세기에도 쓰이는 19세기의 발견</h2>
        <p> 21세기 우리가 너무 익숙하게 쓰는 카드 작동에도 쓰이는 유도전류는 사실 19세기에 이미 발견된 현상입니다.<br>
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
      id: "info11",
      kind: "info",
      label: "electric",
      image: "assets/details/InfoIcons/electric.PNG",
      title: "전기",
      body: `
       <h1>전기</h1>
       <h2>전기가 뭔지 아시나요?</h2>
       <p>방금 누른 아이콘과 같은 번개?<br>
       지금 들고있는 핸드폰을 쓰기위해 충전한 그것?<br>
       겨울철 스웨터 벗으면 따끔거리는 그거?<br></p>
       <p>다 맞는 이야기이긴 하지만 뭔가 시원하게 정답같지는 않죠?<br>
       전기는 원자 속의 아주 작은 입자인 ‘전자’라는 것이 움직이며 만들어내는 에너지나 현상을 통틀어 말하는 것입니다.<br>
       그래서 하늘의 구름과 땅, 또는 내 몸과 스웨터 사이에서 전자가 이동하는 번개나 정전기도, 전자가 움직이는 에너지로 작동하는 핸드폰 속 그것도 모두 전기가 맞습니다.<br>
        </p>
       <p>그럼 처음 전기를 발견한 사람은 누구일까요?</p>
       <p>사실, 자연에서 쉽게 보는 번개나 정전기도 전기의 일종이라 정확히 누가 처음 발견했다 짚기는 어렵겠지만, 그 이름을 지은 사람은 알려져있습니다.<br>
       고대 그리스 철학자인 탈레스가 보석인 호박에서 생겨난 정전기를 보고 ‘elektron’이라고 말한 것이 전기(electric)의 어원이 되었거든요.</p>

      `,
       hideAfterSolvedContents: [
     {
       requiredSolvedQuizIds: ["quiz1"],
       body: `
        <p>그리고 이 정전기도, 번개도, 건전지에 저장된 에너지도 모두 같은 전기란 것을 알아낸 것은...<br>
        <span style=“color:red”>관련된 퀴즈를 모두 풀지 않아 아직 알려드릴 수가 없네요!<b> (연결된 퀴즈를 모두 푼 후 다시 확인해주세요.)</b></span></p>
       `
     },
    ],
      detailImages: [],
      unlockedContents: [
        {
          requiredSolvedQuizIds: ["quiz1"],
          title: "벤자민 프랭클린의 발견",
          body: 
          `
        <p>그리고 이 정전기도, 번개도, 건전지에 저장된 에너지도 모두 같은 전기란 것을 알아낸 것은 수 많은 과학자들의 연구가 이어진 덕분입니다.</p>
        <p>먼저, 번개가 전기의 일종이란 것을 밝혀낸 사람부터 알아볼까요?<br>
        그 사람은 미국의 정치인이기도 했던 벤자민 프랭클린입니다.<p>
        <p>그가 실제 실험을 위해 만들었던 물건 중에는 프랭클린의 종(Franklin’s bells)이라는 것이 있습니다.<br>
        집에 뾰족한 금속막대를 달아두고, 막대에 연결한 전선을 이용해 집 안으로 끌어들여 그 끝에 금속 종을 달아둡니다. 그리고 땅과 연결된 또 다른 종과 가까이 두고, 그 사이에 쇠구슬을 달아두는거에요.<br>
        만약 번개가 치면 사이에 달려있던 쇠구슬이 좌우로 요동치며 종이 울리고, 그러면 프랭클린은 라이덴병이란 도구에 번개를 모아두었죠.<br>
        이미 라이덴병은 정전기를 모아두는 용도로 쓰이고 있어서 그 라이덴병을 이용한 몇가지 실험들을 통해 번개가 전기와 똑같단 사실을 밝혀낼 수 있었습니다.<br>
        <br>
        이때만 하더라도 전기를 저장할 때는 물리적 방식으로 저장하는 라이덴병이 최선이었어요.<br>
        그런데 지금 우리는 전혀 다른 방식을 쓰고 있답니다.<br>
        건전지에 대한 것은 건전지 모양 버튼 눌러 한 번 확인해보세요!</p>
        
        `
        }
      ],
      showLockedContents: true
    },

   {
      id: "info12",
      kind: "info",
      label: "battery",
      image: "assets/details/InfoIcons/battery.PNG",
      title: "건전지",
      body: `
       <p><b> 건전지 </b></p>
       <p>최초의 전지는 알렉산드로 볼타가 만든 볼타전지입니다.<br>
       구리판과 아연판을 층층이 쌓고, 그 사이사이에 묽은 황산용액을 적신 솜을 끼워넣어 만들었죠.<br>
       여기서 황산 용액은 두 금속 사이에 전자가 원활히 움직이고, 또 이온이 된 금속이 녹아들어갈 수 있는 용매를 제공하는 역할입니다.<br>
        </p>

      `,
       hideAfterSolvedContents: [
     {
       requiredSolvedQuizIds: ["quiz1"],
       body: `
        <p>고작 이런 재료로 전지가 될 수 있는 이유는...<span style=“color:red”>잠깐, B05번 전시물 퀴즈를 풀지 않으셨네요. 퀴즈 풀고 다시 와주세요.<b>(연결된 퀴즈를 모두 푼 후 다시 확인해주세요.)</b></span></p>
       `
     },
    ],
      detailImages: [],
      unlockedContents: [
        {
          requiredSolvedQuizIds: ["quiz1"],
          title: "볼타전지의 원리와 1차 전지",
          body: 
          `
        <p>그리고 구리판과 아연판은 각각 전자를 내보내며 양이온이 되거나, 아니면 전자를 받아들였다가, 그걸 황산용액 속 수소에게 전달하는 역할을 합니다.<br>
        퀴즈의 정답이었던, <span style="color:blue">이온화경향</span>이 높은 금속인 아연이 이온이 될겁니다.<br>
        그럼 이 전지는 쓰면 쓸수록 점차 아연이 닳아 사라지겠죠?<br>
        그리고 닳아버린 아연을 원래대로 돌릴 수 없으니 1회용이 될겁니다.<br></p>

        <p>이 원리가 우리가 요즘도 사용하는 1회용 건전지에도 쓰입니다.<br>
        차이점이라면 안에 액체를 넣진 않는 ‘건’조한 전지라는 것 뿐이죠.<br>
        그래서 건전지도 서로 다른 이온화경향을 가진 금속물질이 섞여있어요. 그리고 쓰고나면 충전할 수 없다는 단점이 있죠.<br>
        볼타전지와 같은 방식을 쓰는 이런 전지들을 1차전지라고 부릅니다.<br>
        그리고 1차전지의 ‘다시 쓸 수 없다’는 단점을 보완해서 전자를 내보냈던 금속이 다시 전자를 받아들여 재활용되는, 즉 ‘충전’이 가능하게 만든 것이 지금 들고 있는 핸드폰에도 들어가는 2차전지랍니다.</b></p>
        
        `
        }
      ],
      showLockedContents: true
    },

     {
      id: "info13",
      kind: "info",
      label: "Orange battery",
      image: "assets/details/TEXTICON/21C.PNG",
      title: "과일전지",
      body: `
       https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Mandarin_Orange_Battery.jpg/960px-Mandarin_Orange_Battery.jpg
       <p>볼타 전지의 황산을 대신해 오렌지, 정확히는 그 속의 이온성 물질을 사용한 과일 전지입니다.<br>
       전압계를 보면 1.8V의 전류가 흐르는 것이 보이죠?<br>
       이것도 재료만 달라진 1차 전지랍니다.<br>
       사실, 감자와 같은 야채에도 다양한 이온이 있어서 야채로도 실험할 수 있어요.</p>
      `,
     },

    ],

  edges: [
    { from: "core", to: "quiz1" },
    { from: "core", to: "quiz2" },
    { from: "core", to: "quiz3" },
    { from: "core", to: "quiz4" },
    { from: "core", to: "quiz5" },
    { from: "info1", to: "info2" },//과학자, 볼타
    { from: "info1", to: "info3" },//과학자, 케플러
    { from: "info1", to: "info4" },//과학자, 패러데이
    { from: "info1", to: "info5" },//과학자, 톰슨(켈빈)
    { from: "info2", to: "info7" },//볼타, 19세기
    { from: "info2", to: "info12" },//볼타, 건전지
    { from: "info4", to: "info7" },//패러데이, 19세기
    { from: "info4", to: "quiz5" },//패러데이, 교통카드
    { from: "info5", to: "info7" },//톰슨, 19세기
    { from: "info5", to: "info4" },//톰슨, 패러데이
    { from: "info5", to: "quiz4" },//톰슨, 켈빈
    { from: "info6", to: "info7" },//17세기, 19세기
    { from: "info7", to: "info8" },//19세기, 20세기
    { from: "info8", to: "info9" },//20세기, 21세기
    { from: "info10", to: "info7" },//지하철, 19세기
    { from: "info10", to: "info9" },//지하철, 21세기
    { from: "info10", to: "quiz5" },//지하철, 교통카드
    { from: "info10", to: "info4" },//지하철, 패러데이
    { from: "info11", to: "info12" },//전기, 건전지
    { from: "info12", to: "quiz1" },//건전지, 이온화경향
    { from: "info12", to: "info13" },//건전지, 오랜지


  ]
};
