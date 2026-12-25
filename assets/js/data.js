/* ============================================================
   CYAN — 사이트 내용 데이터
   ------------------------------------------------------------
   독채·클래스·전시·제품 정보는 모두 이 파일에서 고칩니다.
   ✏️ 표시가 붙은 곳만 바꾸면 각 페이지에 자동으로 반영됩니다.

   · 날짜는 'YYYY-MM-DD' 형식으로 적습니다.
   · 가격은 숫자만 적습니다 (원 단위, 쉼표 없이).
   · 사진은 assets/img/ 에 넣고 경로를 적습니다. 비워두면 빈 액자가 보입니다.
   ============================================================ */

window.CYAN = window.CYAN || {};

window.CYAN.data = {

  /* ✏️ 기본 정보 ------------------------------------------------ */
  site: {
    name: 'CYAN',
    email: 'cyan.gallery.house@gmail.com',
    bizOwner: '전혜경',      // 대표자 — 모든 페이지 맨 아래에 보입니다
    bizNo: '152-02-03073',   // 사업자등록번호 — 모든 페이지 맨 아래에 보입니다
    phone: '',            // 전화번호를 적으면 문의란에 보입니다
    instagram: 'cyan_gallery.house',
    address: '충남 천안시 동남구 광덕면 만복골3길 10',
    postcode: '31220',
    mapUrl: 'https://map.naver.com/p/search/%EC%B6%A9%EB%82%A8%20%EC%B2%9C%EC%95%88%EC%8B%9C%20%EB%8F%99%EB%82%A8%EA%B5%AC%20%EA%B4%91%EB%8D%95%EB%A9%B4%20%EB%A7%8C%EB%B3%B5%EA%B3%A83%EA%B8%B8%2010',

    /* 뉴스레터 구독 신청(홈의 귤 → '귤껍질 작가')을 받을 주소.
       Formspree(https://formspree.io) 등에서 만든 주소를 넣으면 신청 내용이 메일로 옵니다.
       비워두면 방문자의 메일 앱이 열리고 위 email 로 신청 내용이 채워집니다. */
    formEndpoint: '',

    /* ✏️ 홈의 자동차(오시는 길)를 누르면 '시안 가는 길'(drive.html)을 보여줄지.
       false 로 바꾸면 자동차가 예전처럼 시안 소개의 '오시는 길' 안내로 연결됩니다. */
    driveIntro: true,

    /* ✏️ 홈의 귤을 누르면 열리는 '귤껍질 작가' */
    brunch: '',          // 브런치 프로필 주소 (예: 'https://brunch.co.kr/@아이디')
    brunchBooks: [       // 브런치북 — '귤껍질 작가' 창에 버튼으로 보입니다
      { title: '엄마의 집짓기',   url: 'https://brunch.co.kr/brunchbook/cyan' },
      { title: '엄마의 집짓기 2', url: 'https://brunch.co.kr/brunchbook/cyan2' }
    ],
    newsletterUrl: '',   // 뉴스레터 구독 페이지 주소 (스티비 · 메일리 등). 비워두면 구독 신청이 메일로 옵니다

    /* 숍 주문 · 북스테이 예약금 입금 계좌 */
    bankAccount: '○○은행 000-000000-00000 (예금주: 시안)'
  },

  /* ✏️ 시안북스테이 ---------------------------------------------- */
  stay: {
    checkIn: '15:00',
    checkOut: '11:00',

    /* ✏️ 바로 예약하기 — 홈 지도의 노란 말풍선과 북스테이 페이지 맨 위 버튼이 이 주소로 연결됩니다 */
    bookNow: 'https://www.airbnb.co.kr/rooms/1488210354094882942',

    /* ✏️ 예약 링크 — 적은 순서대로 북스테이 페이지에 보입니다.
       날짜 · 인원 · 요금 확인과 예약 · 결제는 각 예약 사이트에서 합니다.
       url 을 비워두면 '곧 열려요'로 보입니다 (스테이폴리오가 열리면 주소만 넣으세요). */
    bookingLinks: [
      { name: '네이버 예약',  url: 'https://naver.me/FeXaVi3J',                               note: '네이버 아이디로 바로 예약' },
      { name: '에어비앤비',   url: 'https://www.airbnb.co.kr/rooms/1488210354094882942',      note: '앱 · 웹에서 예약' },
      { name: '스테이폴리오', url: '',                                                        note: 'STAYFOLIO' }
    ],

    /* 시안북스테이는 붉은 벽돌집 1 · 2층을 통째로 쓰는 독채 하나입니다. */
    rooms: [
      {
        id: 'house',
        name: '독채 (1 · 2층)',
        en: 'The Whole House',
        image: 'assets/img/stay/5467.webp',
        summary: '1 · 2층 독채를 통째로 이용해요.',
        features: ['1층 13평 거실 겸 서재, 욕실, 주방', '2층 침실 (퀸 사이즈 침대 1개)']
      }
    ],

    /* ✏️ 공간 안내 — 북스테이 페이지 '공간 안내'에서 '시간' 아래로 보입니다. (주소는 위 site.address)
       place: 주소 아래 한 줄 · amenities: 구비된 것 · shared: 구비된 것 아래 한 줄 · rules: 이용 규칙 (비워두면 그 줄이 숨겨져요) */
    place: '광덕산 호두마을에 자리 잡은 독채예요.',
    amenities: ['퀸 사이즈 침대', '무선 인터넷', '칫솔 치약 세트', '미니 냉장고', '전자레인지', '간단한 조리 도구', '수건', '드라이기', '차와 제철 간식'],
    shared: '정원과 테라스, 시안 갤러리와 공방도 함께 이용할 수 있어요.',
    rules: [
      '4인까지 묵을 수 있어요. 3인부터 한 분당 1만 원이 더해져요.',
      '기름기가 많거나 향이 강한 음식은 테라스에서만 조리해 주세요.',
      '일회용품은 드리지 않아요. 쓰신 것은 테라스에서 분리수거해 주세요.',
      '조용한 창작과 쉼을 위한 공간이에요. 큰 소리의 음악과 과한 음주는 삼가 주세요.',
      '반려동물은 함께할 수 없고, 모든 공간은 금연이에요.',
      '협의되지 않은 상업 촬영은 제한돼요.'
    ],

    /* ✏️ 집 안 사진 — 북스테이 페이지 '집 안 둘러보기'에 적은 순서대로 보입니다. 누르면 크게 보여요.
       floor: 묶음 ('외관' · '1층' · '2층' · '마당' — 두 가지 이상이면 묶음마다 제목이 붙습니다) · src: 큰 사진 · thumb: 작은 사진(목록용, 없으면 큰 사진)
       wide: 가로 사진이면 true · alt: 사진 설명 */
    photos: [
      { floor: '외관', src: 'assets/img/stay/snow-front.webp', thumb: 'assets/img/stay/snow-front-s.webp', wide: true, alt: '눈 내리는 날, 지붕에 눈이 내려앉은 벽돌 뾰족집과 빨간 벤치' },
      { floor: '외관', src: 'assets/img/stay/snow-front-tall.webp', thumb: 'assets/img/stay/snow-front-tall-s.webp', alt: '눈 덮인 바위 정원 너머 창에 불 켜진 벽돌집' },
      { floor: '외관', src: 'assets/img/stay/snow-entrance.webp', thumb: 'assets/img/stay/snow-entrance-s.webp', wide: true, alt: '해 질 녘 눈 쌓인 데크와 빨간 의자, 시안북스테이 입구' },
      { floor: '외관', src: 'assets/img/stay/snow-bench.webp', thumb: 'assets/img/stay/snow-bench-s.webp', wide: true, alt: '눈 오는 날 벽돌집 앞 빨간 벤치와 정원 등' },
      { floor: '외관', src: 'assets/img/stay/exterior-night.webp', thumb: 'assets/img/stay/exterior-night-s.webp', alt: '밤에 불 밝힌 붉은 벽돌 뾰족집, 시안북스테이 현관' },
      { floor: '외관', src: 'assets/img/stay/spring-garden.webp', wide: true, alt: '봄꽃 핀 정원 너머 붉은 지붕의 벽돌 뾰족집' },
      { floor: '외관', src: 'assets/img/stay/from-above.webp', wide: true, alt: '위에서 내려다본 벽돌집과 데크, 빨간 의자' },
      { floor: '외관', src: 'assets/img/stay/from-gallery.webp', thumb: 'assets/img/stay/from-gallery-s.webp', alt: '갤러리 테라스에서 바라본 북스테이와 소나무 마당' },
      { floor: '외관', src: 'assets/img/stay/night-garden.webp', wide: true, alt: '여름밤 불 켜진 벽돌집과 마당의 하얀 들꽃' },
      { floor: '1층', src: 'assets/img/stay/5467.webp', thumb: 'assets/img/stay/5467-s.webp', wide: true, alt: '책장과 초록 안락의자, 철제 계단과 타일 식탁이 있는 노란 거실' },
      { floor: '1층', src: 'assets/img/stay/reading-above.webp', thumb: 'assets/img/stay/reading-above-s.webp', alt: '위에서 내려다본 책장과 초록 안락의자' },
      { floor: '1층', src: 'assets/img/stay/5509.webp', thumb: 'assets/img/stay/5509-s.webp', alt: '천장이 높은 노란 벽과 책장, 벽등' },
      { floor: '1층', src: 'assets/img/stay/5473.webp', thumb: 'assets/img/stay/5473-s.webp', wide: true, alt: '벽돌 기둥 사이 하얀 커튼 창과 책장, 마당으로 난 통창' },
      { floor: '1층', src: 'assets/img/stay/5550.webp', thumb: 'assets/img/stay/5550-s.webp', alt: '통창 너머 빨간 테이블과 의자, 가을 산' },
      { floor: '1층', src: 'assets/img/stay/5560.webp', thumb: 'assets/img/stay/5560-s.webp', alt: '계단 아래 와인잔과 타일 식탁' },
      { floor: '1층', src: 'assets/img/stay/kitchen-arch.webp', thumb: 'assets/img/stay/kitchen-arch-s.webp', alt: '벽돌 기둥 사이로 보이는 타일 부엌과 커튼 창' },
      { floor: '1층', src: 'assets/img/stay/island-brick.webp', thumb: 'assets/img/stay/island-brick-s.webp', alt: '벽돌을 쌓은 타일 식탁과 나무 문, 자수 액자' },
      { floor: '1층', src: 'assets/img/stay/garland-door.webp', thumb: 'assets/img/stay/garland-door-s.webp', wide: true, alt: '뜨개 눈송이와 양말을 걸어 둔 벽돌 문틀 너머 노란 서재' },
      { floor: '1층', src: 'assets/img/stay/window-books.webp', thumb: 'assets/img/stay/window-books-s.webp', alt: '덧창 달린 창 아래 낮은 책장과 벽시계' },
      { floor: '1층', src: 'assets/img/stay/5493.webp', thumb: 'assets/img/stay/5493-s.webp', alt: '불을 밝힌 복도 끝 작은 부엌' },
      { floor: '1층', src: 'assets/img/stay/kitchen-night-wide.webp', thumb: 'assets/img/stay/kitchen-night-wide-s.webp', wide: true, alt: '등을 밝힌 밤의 작은 부엌, 원목 바 테이블과 하얀 타일' },
      { floor: '1층', src: 'assets/img/stay/kitchen-night.webp', thumb: 'assets/img/stay/kitchen-night-s.webp', alt: '종이 등 아래 창가 바 테이블과 개수대' },
      { floor: '1층', src: 'assets/img/stay/5465.webp', thumb: 'assets/img/stay/5465-s.webp', wide: true, alt: '노란 복도와 나무 문, 벽돌로 테를 두른 부엌 입구' },
      { floor: '1층', src: 'assets/img/stay/5511.webp', thumb: 'assets/img/stay/5511-s.webp', alt: '창가의 주전자와 작은 부엌' },
      { floor: '1층', src: 'assets/img/stay/kitchen-terrace.webp', thumb: 'assets/img/stay/kitchen-terrace-s.webp', wide: true, alt: '테라스 유리문 옆 바 테이블, 창밖 단풍' },
      { floor: '1층', src: 'assets/img/stay/5460.webp', thumb: 'assets/img/stay/5460-s.webp', alt: '하얀 타일 욕실과 놋대야 세면대' },
      { floor: '1층', src: 'assets/img/stay/bath-towels.webp', thumb: 'assets/img/stay/bath-towels-s.webp', alt: '줄무늬 수건과 놋대야 세면대가 있는 타일 욕실' },
      { floor: '1층', src: 'assets/img/stay/rug-terrace.webp', thumb: 'assets/img/stay/rug-terrace-s.webp', alt: '방석과 러그를 깐 벽돌 벽 옆, 테라스로 난 유리문' },
      { floor: '1층', src: 'assets/img/stay/5521.webp', thumb: 'assets/img/stay/5521-s.webp', alt: '유리문 너머 마당 데크와 벽등' },
      { floor: '1층', src: 'assets/img/stay/5410.webp', thumb: 'assets/img/stay/5410-s.webp', alt: '‘CYAN HOME’ 문패와 눈 덮인 시안북스테이 그림' },
      { floor: '1층', src: 'assets/img/stay/5412.webp', thumb: 'assets/img/stay/5412-s.webp', alt: '빨간 줄무늬 하늘색 수납장과 나무 손잡이' },
      { floor: '2층', src: 'assets/img/stay/2f-attic.webp', thumb: 'assets/img/stay/2f-attic-s.webp', alt: '샹들리에 아래 지붕선이 그대로 보이는 다락 침실' },
      { floor: '2층', src: 'assets/img/stay/2f-lattice.webp', thumb: 'assets/img/stay/2f-lattice-s.webp', alt: '살창 문을 열면 보이는 샹들리에와 아래층으로 트인 계단' },
      { floor: '2층', src: 'assets/img/stay/2f-bears.webp', thumb: 'assets/img/stay/2f-bears-s.webp', alt: '아치 창가에 나란히 앉은 곰 인형 둘' },
      { floor: '2층', src: 'assets/img/stay/2f-cabinet.webp', thumb: 'assets/img/stay/2f-cabinet-s.webp', alt: '놋쇠 장식을 두른 오래된 나무장' },
      { floor: '2층', src: 'assets/img/stay/2f-najeon.webp', thumb: 'assets/img/stay/2f-najeon-s.webp', wide: true, alt: '창가의 곰 인형과 꽃새 무늬 자개장' },
      { floor: '2층', src: 'assets/img/stay/2f-mirror.webp', thumb: 'assets/img/stay/2f-mirror-s.webp', alt: '자개 거울과 자개장 위 시계' },
      { floor: '2층', src: 'assets/img/stay/2f-roses.webp', thumb: 'assets/img/stay/2f-roses-s.webp', alt: '장미 그림 액자 앞에 세워 둔 책 두 권' },
      { floor: '2층', src: 'assets/img/stay/2f-lookdown.webp', thumb: 'assets/img/stay/2f-lookdown-s.webp', alt: '2층에서 내려다본 통창 너머 빨간 테이블과 의자' },
      { floor: '2층', src: 'assets/img/stay/2f-shelf.webp', thumb: 'assets/img/stay/2f-shelf-s.webp', alt: '계단에서 내려다본 책장과 ‘세계의 명화’' },
      { floor: '마당', src: 'assets/img/stay/yard-spring.webp', thumb: 'assets/img/stay/yard-spring-s.webp', wide: true, alt: '붉은 꽃 핀 봄날의 벽돌 뾰족집' },
      { floor: '마당', src: 'assets/img/stay/yard-sign.webp', thumb: 'assets/img/stay/yard-sign-s.webp', wide: true, alt: '‘시안북스테이’ 문패가 걸린 벽돌 현관' },
      { floor: '마당', src: 'assets/img/stay/yard-path.webp', thumb: 'assets/img/stay/yard-path-s.webp', wide: true, alt: '장미 핀 초록 정원 길과 손수레' },
      { floor: '마당', src: 'assets/img/stay/yard-mountain.webp', thumb: 'assets/img/stay/yard-mountain-s.webp', wide: true, alt: '산 아래 자갈 마당과 꽃밭' },
      { floor: '마당', src: 'assets/img/stay/yard-fire.webp', thumb: 'assets/img/stay/yard-fire-s.webp', wide: true, alt: '바위 정원 앞 벽돌 굴뚝과 장작더미' },
      { floor: '마당', src: 'assets/img/stay/yard-rocks.webp', thumb: 'assets/img/stay/yard-rocks-s.webp', wide: true, alt: '바위 틈 풀과 담장 위 화분들' },
      { floor: '마당', src: 'assets/img/stay/yard-post.webp', thumb: 'assets/img/stay/yard-post-s.webp', wide: true, alt: '‘건축탐구’ 팻말이 붙은 나무 우체통' },
      { floor: '마당', src: 'assets/img/stay/yard-terrace.webp', thumb: 'assets/img/stay/yard-terrace-s.webp', alt: '빨간 의자 두 개가 놓인 테라스와 유리문' }
    ]
  },

  /* ✏️ 시안 공방 클래스 ------------------------------------------
     정해진 일정 · 수강료 · 신청서 없이, 편하신 시간에 예약하고 시간과 프로그램은 개별 문의로 정해요.
     (문의 안내 문구는 workshop.html 의 '예약 · 문의'에서 고칩니다) */
  workshop: {
    classes: [
      {
        id: 'handbuilding',
        name: '핸드빌딩 도자기',
        en: 'Hand-building Ceramics',
        image: '',
        duration: '2시간',
        summary: '물레 없이 손으로 흙을 주무르고 쌓아 올려, 나만의 그릇을 빚습니다.'
      },
      {
        id: 'mobile',
        name: '계절 도자기 모빌 만들기',
        en: 'Seasonal Ceramic Mobile',
        image: '',
        duration: '2시간 30분',
        summary: '흙으로 작은 조각을 빚어 굽고, 실에 꿰어 모빌로 완성합니다. 계절마다 모양이 바뀌어요.',
        /* ✏️ 계절 모양을 보여 주고 싶으면 seasons 를 적으세요 — 지금 계절에 '지금' 표시가 붙습니다.
           예) seasons: { winter: '눈사람 · 눈송이', spring: '벚꽃잎' }, */
        /* ✏️ 수업 카드 사진 (세 장이 한 줄로, 누르면 크게). 비우면 image 를 씁니다. */
        photos: [
          { src: 'assets/img/workshop/snowman-mobile.webp', thumb: 'assets/img/workshop/snowman-mobile-s.webp', alt: '실에 꿰어 걸어 둔 눈사람 · 조개 모양 도자기 모빌' },
          { src: 'assets/img/workshop/snowman-one.webp', thumb: 'assets/img/workshop/snowman-one-s.webp', alt: '웃는 얼굴을 그린 하얀 눈사람 도자기 조각' },
          { src: 'assets/img/workshop/snowman-table.webp', thumb: 'assets/img/workshop/snowman-table-s.webp', wide: true, alt: '구워 낸 눈사람 조각들과 조개 모양 조각' }
        ]
      }
    ]
  },

  /* ✏️ 갤러리 사진 — 갤러리 페이지 '갤러리 둘러보기'에 적은 순서대로 보입니다. 누르면 크게 보여요.
     src: 사진 · thumb: 작은 사진(목록용, 없으면 src) · wide: 가로 사진이면 true · alt: 사진 설명 */
  galleryPhotos: [
    { src: 'assets/img/gallery/night.webp', thumb: 'assets/img/gallery/night-s.webp', wide: true, alt: '밤에 불 밝힌 하얀 갤러리 건물' },
    { src: 'assets/img/gallery/arch.webp', thumb: 'assets/img/gallery/arch-s.webp', wide: true, alt: '하얀 벽돌 아치 너머 식탁과 산' },
    { src: 'assets/img/gallery/window.webp', thumb: 'assets/img/gallery/window-s.webp', wide: true, alt: '큰 창 너머 산과 나무, 창가의 긴 테이블' },
    { src: 'assets/img/gallery/entrance.webp', thumb: 'assets/img/gallery/entrance-s.webp', wide: true, alt: '조개 모빌이 걸린 유리문과 화분' },
    { src: 'assets/img/gallery/shelf.webp', thumb: 'assets/img/gallery/shelf-s.webp', wide: true, alt: '바위가 보이는 가로창 아래 그릇 선반' },
    { src: 'assets/img/gallery/stove.webp', thumb: 'assets/img/gallery/stove-s.webp', wide: true, alt: '계단 아래 장작 난로와 도자기 테이블' },
    { src: 'assets/img/gallery/stairs.webp', thumb: 'assets/img/gallery/stairs-s.webp', wide: true, alt: '둥근 등이 걸린 계단과 작은 창' },
    { src: 'assets/img/gallery/sign.webp', thumb: 'assets/img/gallery/sign-s.webp', alt: '창가에 매단 화분과 손글씨 팻말' },
    { src: 'assets/img/gallery/wheel.webp', thumb: 'assets/img/gallery/wheel-s.webp', wide: true, alt: '햇살 드는 창가의 물레' },
    { src: 'assets/img/gallery/snow.webp', thumb: 'assets/img/gallery/snow-s.webp', wide: true, alt: '눈 덮인 테라스와 겨울 산' }
  ],

  /* ✏️ 시안 갤러리 전시 ------------------------------------------
     · permanent: true  → 늘 놓여 있는 도자기. '갤러리의 도자기'에 늘 보입니다. when 에 적은 글이 제목 위에 나와요.
     · 기획 전시가 생기면 start / end ('YYYY-MM-DD')를 적어 더하세요. 날짜에 따라 '지금 · 다음 · 지난 전시'로 나뉩니다.
       when → 날짜 대신 보일 글 (예: '2027. 03 예정'). 날짜가 정해지면 start · end 를 적고 지우세요.
     · 다음 전시 · 지난 전시가 하나도 없으면 그 칸은 숨겨집니다. */
  exhibitions: [
    {
      id: 'ceramics',
      permanent: true,
      when: '늘 열려 있어요 · 밤 9시까지',
      title: '시안과 킨요민의 도자기',
      artist: '시안 · 킨요민',
      image: '',
      summary: '시안과 킨요민이 빚은 도자기가 갤러리에 놓여 있어요. 들러서 천천히 구경해 보세요. 마음에 드는 도자기는 바로 사실 수 있어요.',
      text: ''
    }
  ],

  /* ✏️ 숍 구매처 (숍 페이지 '구매 안내') — 두 곳 모두 언제든 직접 와서 살 수 있어요.
     url 에 네이버 쇼핑 주소를 적으면 버튼이 열립니다. 비워두면 '곧 열려요'로 보여요. */
  shopStores: [
    { name: '시안 갤러리', note: '네이버 쇼핑', url: '' },
    { name: '킨요민 공방', note: '네이버 쇼핑', url: '' }
  ],

  /* ✏️ 숍 사진 — 숍 페이지 '시안과 킨요민의 도자기'에 적은 순서대로 보입니다. 누르면 크게 보여요.
     src: 사진 · thumb: 작은 사진(목록용, 없으면 src) · wide: 가로 사진이면 true · alt: 사진 설명 */
  shopPhotos: [
    { src: 'assets/img/shop/pots.webp', thumb: 'assets/img/shop/pots-s.webp', wide: true, alt: '손으로 빚은 점무늬 네모 화분과 둥근 화분들' },
    { src: 'assets/img/shop/pastel-cups.webp', thumb: 'assets/img/shop/pastel-cups-s.webp', wide: true, alt: '노랑 · 연두 · 분홍 · 보라 유약을 입힌 잔과 화분' },
    { src: 'assets/img/shop/white-pots.webp', thumb: 'assets/img/shop/white-pots-s.webp', wide: true, alt: '몽글몽글한 하얀 화분과 땅콩 모양 도자기' },
    { src: 'assets/img/shop/snowmen.webp', thumb: 'assets/img/shop/snowmen-s.webp', wide: true, alt: '웃는 얼굴을 그린 눈사람 도자기와 조개 모양 접시' },
    { src: 'assets/img/shop/mobile-cups.webp', thumb: 'assets/img/shop/mobile-cups-s.webp', wide: true, alt: '조개 모양 도자기 모빌과 하얀 잔 두 개' },
    { src: 'assets/img/shop/plants.webp', thumb: 'assets/img/shop/plants-s.webp', wide: true, alt: '도자기 화분에 심은 접란과 다육이' }
  ],

  /* ✏️ 내가 쓴 글 (홈의 귤 → '귤껍질 작가') — 최근 글을 위에 적으세요. 비워두면 이 칸은 숨겨집니다.
     예) { title: '글 제목', date: '2026-11-20', url: 'https://brunch.co.kr/@아이디/12', summary: '한 줄 소개' }, */
  writings: [
  ],

  /* ✏️ 시안을 짓던 날들 (시안 소개 페이지) — 적은 순서대로 보여요. src: 사진 · thumb: 작은 사진(없으면 src) · caption: 손글씨 한 줄 · alt: 사진 설명 */
  buildPhotos: [
    { src: 'assets/img/about/model.webp', wide: true, caption: '스티로폼 집 모형', alt: '하얀 스티로폼으로 만든 집 모형, 창마다 그려 넣은 그림과 손글씨' },
    { src: 'assets/img/about/foundation.webp', wide: true, caption: '기초를 붓던 날', alt: '산자락 집터에 콘크리트 기초를 부어 둔 모습' },
    { src: 'assets/img/about/village.webp', wide: true, caption: '산자락의 두 집', alt: '산 아래 호두마을, 하얀 갤러리와 붉은 지붕의 북스테이' }
  ],

  /* ✏️ 시안의 사계절 사진첩 (시안 소개 페이지) — 적은 순서대로, group(봄 · 여름 · 가을 · 겨울)마다 묶여요.
     src: 사진 · thumb: 작은 사진 · caption: 사진 아래 손글씨 한 줄 · alt: 사진 설명(크게 볼 때 아래에 나와요)
     지금 계절 묶음에는 '지금' 표시가 붙습니다. */
  seasonPhotos: [
    { group: '봄',   src: 'assets/img/stay/yard-spring.webp', thumb: 'assets/img/stay/yard-spring-s.webp', wide: true, caption: '꽃 핀 벽돌집', alt: '붉은 꽃 핀 봄날의 벽돌 뾰족집' },
    { group: '봄',   src: 'assets/img/gallery/arch.webp', thumb: 'assets/img/gallery/arch-s.webp', wide: true, caption: '아치 너머 봄', alt: '갤러리 벽돌 아치 너머 꽃 핀 나무와 산' },
    { group: '봄',   src: 'assets/img/seasons/spring-strawberry.webp', thumb: 'assets/img/seasons/spring-strawberry-s.webp', wide: true, caption: '갓 딴 딸기', alt: '손으로 빚은 도자기 그릇에 담긴 갓 딴 딸기' },
    { group: '여름', src: 'assets/img/seasons/summer.webp', thumb: 'assets/img/seasons/summer-s.webp', wide: true, caption: '초록 산 아래', alt: '초록 산 아래 여름의 벽돌집' },
    { group: '여름', src: 'assets/img/stay/yard-path.webp', thumb: 'assets/img/stay/yard-path-s.webp', wide: true, caption: '장미 핀 정원 길', alt: '장미 핀 초록 정원 길과 손수레' },
    { group: '여름', src: 'assets/img/seasons/summer-plum.webp', thumb: 'assets/img/seasons/summer-plum-s.webp', wide: true, caption: '자두 한 소쿠리', alt: '소쿠리 가득 딴 빨간 자두' },
    { group: '여름', src: 'assets/img/seasons/summer-night.webp', thumb: 'assets/img/seasons/summer-night-s.webp', wide: true, caption: '불 켜진 여름밤', alt: '해 진 뒤 등불이 켜진 벽돌 뾰족집' },
    { group: '가을', src: 'assets/img/seasons/autumn.webp', thumb: 'assets/img/seasons/autumn-s.webp', wide: true, caption: '하얀 억새', alt: '하얗게 핀 가을 억새' },
    { group: '가을', src: 'assets/img/seasons/autumn-cotton.webp', thumb: 'assets/img/seasons/autumn-cotton-s.webp', wide: true, caption: '창가의 목화', alt: '실에 꿰어 창가에 매단 목화송이' },
    { group: '겨울', src: 'assets/img/seasons/winter.webp', thumb: 'assets/img/seasons/winter-s.webp', wide: true, caption: '눈 오는 날', alt: '눈 내리는 날의 벽돌집' },
    { group: '겨울', src: 'assets/img/seasons/winter-valley.webp', wide: true, caption: '눈 덮인 골짜기', alt: '눈 덮인 호두마을 골짜기와 산, 구름 사이로 내리는 햇살' },
    { group: '겨울', src: 'assets/img/seasons/winter-persimmon.webp', thumb: 'assets/img/seasons/winter-persimmon-s.webp', wide: true, caption: '눈 모자 쓴 감', alt: '눈이 소복이 얹힌 주황 감' },
    { group: '겨울', src: 'assets/img/seasons/winter-sign.webp', thumb: 'assets/img/seasons/winter-sign-s.webp', wide: true, caption: '함박눈 속 공방 간판', alt: '함박눈 속 CYAN 공방 KINYOMIN 구리 간판' },
    { group: '겨울', src: 'assets/img/seasons/winter-jars.webp', thumb: 'assets/img/seasons/winter-jars-s.webp', wide: true, caption: '눈 덮인 장독대', alt: '장작더미 앞 눈 덮인 장독들' },
    { group: '겨울', src: 'assets/img/seasons/winter-stove.webp', thumb: 'assets/img/seasons/winter-stove-s.webp', wide: true, caption: '장작 난로', alt: '불이 타오르는 무쇠 장작 난로' },
    { group: '겨울', src: 'assets/img/seasons/winter-terrace.webp', thumb: 'assets/img/seasons/winter-terrace-s.webp', wide: true, caption: '눈 덮인 테라스', alt: '위에서 내려다본 눈 덮인 테라스와 굴뚝' }
  ]
};
