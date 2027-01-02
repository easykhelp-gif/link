(function (root) {
  'use strict';

  const DATA = root.DREAM_DATA_V2 || (typeof require !== 'undefined' ? require('./dream_data.js') : null);
  if (!DATA) throw new Error('DREAM_DATA_V2가 먼저 로드되어야 합니다.');

  const {
    FIVE_ELEMENTS,
    SIX_DREAMS,
    DONGUI_BODY,
    INTERACTIONS,
    MODIFIERS,
    ELEMENT_PAIR_TEXT,
    WORDS,
    CONTEXT_LAYERS,
    MASKS,
    SYMBOLS,
    CORE_KO,
  } = DATA;

  const SYM_BY_KO = Object.create(null);
  for (const s of SYMBOLS) {
    SYM_BY_KO[s.ko] = s;
    const koW = [], thW = [], latW = [];
    for (const w of s.words) {
      if (/[가-힣]/.test(w)) koW.push(w);
      else if (/[\u0E00-\u0E7F]/.test(w)) thW.push(w);
      else latW.push(w);
    }
    s._ko = koW;
    s._th = thW;
    s._lat = latW;
  }

  const HOMONYM_MAP = {
    '눈': {
      term: '눈',
      options: [
        { symKo: '비·눈·번개', label: '하늘에서 내리는 눈', query: '하늘에서 하얀 눈이 내리는 꿈' },
        { symKo: '손·발·얼굴', label: '내 눈(얼굴)', query: '내 눈이 아픈 얼굴 꿈' },
      ],
    },
    '배': {
      term: '배',
      options: [
        { symKo: '배', label: '타는 배(선박)', query: '바다 위에서 배를 타는 꿈' },
        { symKo: '손·발·얼굴', label: '몸의 배(복부)', query: '내 배가 부풀거나 아픈 몸 꿈' },
      ],
    },
    '말': {
      term: '말',
      options: [
        { symKo: '말·백마', label: '동물 말·백마', query: '백마 말을 타는 꿈' },
        { symKo: '추격·도망', label: '말이 안 나옴·대화', query: '꿈에서 말이 안 나와서 소리를 못 질렀어요' },
      ],
    },
    '다리': {
      term: '다리',
      options: [
        { symKo: '다리·터널', label: '건너는 다리(교량)', query: '강 위의 다리를 건너는 꿈' },
        { symKo: '손·발·얼굴', label: '몸의 다리(신체)', query: '내 다리가 다치거나 아픈 몸 꿈' },
      ],
    },
    '절': {
      term: '절',
      options: [
        { symKo: '절·성당·교회', label: '사찰 절(불교 사원)', query: '산속 절에 들어가 불상을 보는 꿈' },
        { symKo: '조상', label: '절하기·큰절 인사', query: '어른이나 조상님께 큰절을 올리는 꿈' },
      ],
    },
    '밤': {
      term: '밤',
      options: [
        { symKo: '과일', label: '먹는 밤(열매)', query: '산에서 알밤 밤을 줍는 꿈' },
        { symKo: '하늘·구름', label: '어두운 밤(밤하늘)', query: '어두운 밤하늘을 바라보는 꿈' },
      ],
    },
  };

  function normalizeThai(s) {
    return String(s || '')
      .normalize('NFC')
      .replace(/\u0E4D([\u0E48-\u0E4B]?)\u0E32/g, '$1\u0E33')
      .replace(/([\u0E48-\u0E4B])\u0E4D\u0E32/g, '$1\u0E33');
  }

  function stripViTonesInit(s) {
    return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D');
  }

  function normalizeKoTypos(s) {
    return String(s || '')
      .replace(/벌래/g, '벌레')
      .replace(/핸폰/g, '휴대폰')
      .replace(/연애인/g, '연예인')
      .replace(/부\s+고장/g, '부고장')
      .replace(/차은\s+우/g, '차은우')
      .replace(/꿈\s+에\s+/g, '꿈에 ');
  }

  const COLOR_COMPOUND_PROTECT = /^(?:흰머리|황금빛|백마|흑마|황소|금붕어|청사과|홍옥|황금똥|황금돼지|황금두꺼비|황금거북|황금상자|황금열쇠|노란색|하얀색|흰색|검은색|까만색|빨간색|붉은색|파란색|푸른색|초록색|보라색|분홍색|갈색|회색|은색|금색|황금색)$/;
  function splitKoColorCompound(s) {
    return String(s || '').replace(
      /(^|[\s,])(하얀색|흰색|검은색|까만색|빨간색|붉은색|노란색|황금색|파란색|푸른색|초록색|녹색|보라색|분홍색|갈색|회색|은색|금색|하얀|흰|검은|까만|빨간|붉은|노란|파란|푸른|초록|보라|황금)([가-힣]{1,5})(?=$|[\s,])/g,
      (full, pre, col, noun) => {
        if (COLOR_COMPOUND_PROTECT.test(col + noun)) return full;
        if (noun === '색' || noun === '빛') return full;
        return pre + col + ' ' + noun;
      }
    );
  }

  const MOD_NOUN_PROTECT = /^(?:새벽|새끼|새치|새우|새해|새로|새롭|새삼|내일|내년|내부|내려|내리|내용|내장|내과|내성|내면|큰일|큰길|큰절)$/;
  function splitKoCompactClauses(s) {
    let out = String(s || '');
    out = out.replace(/(^|[\s,])(새|내|큰)(차|집|옷|양복|머리|이빨|손|발|돈|신발|가방|지갑|불|물|개|뱀)(?=$|[\s,]|이|가|을|를|은|는|도|에)/g, (full, pre, mod, noun) => {
      if (MOD_NOUN_PROTECT.test(mod + noun)) return full;
      return pre + mod + ' ' + noun;
    });
    out = out.replace(/([가-힣]{2,})(는|은|던|본|탄|산|난|진|린|핀|낀|민|긴|신|친|틴|힌|된|온|간|한|운)꿈(?=$|[\s,])/g, '$1$2 꿈');
    out = out.replace(/(^|[\s,])(이(?:가|를|는)|비|불|물|피|배|차|집|돈|옷|길|발|손|눈|꽃|뱀|용|똥|밥|술|잠)((?:이|가|을|를|은|는|에)?)(오는|온|왔|내리|내려|맞는|맞은|맞았|빠지|빠졌|빠진|타는|탄|탔|사는|산|샀|짓는|지은|지었|보는|본|봤|뽑는|뽑은|뽑혔|나는|난|났|끄는|끈|껐|먹는|먹은|먹었|마시|마셨|줍는|주운|주웠|받는|받은|받았|잃어버|잃는|잃은|잃었|입는|입은|입었|벗는|벗은|벗었|피는|핀|폈|물리|물렸|잡는|잡은|잡았|죽이|죽는|죽은|죽었|낳는|낳은|낳았|자르|잘라|잘랐|밀었|미는|터지|터졌|쏟아지|쏟아졌|무너지|무너졌)/g, (full, pre, noun, josa, verb) => {
      if (noun === '돈' && verb.startsWith('사')) return full;
      if (noun === '이' && verb.startsWith('사')) return full;
      return pre + noun + josa + ' ' + verb;
    });
    return out;
  }

  function stripQueryFrame(rawSentence) {
    let s = normalizeKoTypos(normalizeThai(String(rawSentence || ''))).trim();
    if (!s) return s;
    s = s.replace(/[-–_]+/g, ' ').replace(/([가-힣a-zA-Z0-9])[.?!]+(?=[가-힣a-zA-Z0-9])/g, '$1 ');
    s = s.replace(/\s+/g, ' ').trim();
    s = s.replace(/([가-힣])\s+(를|을|은|는|의)(?=$|[\s,])/g, '$1$2');
    s = s.replace(/^(?:꿈\s*해몽|꿈에서|꿈속에서|꿈\s*속에서|해몽)\s+/i, '');
    s = s.replace(/\s*(?:에\s*대한\s*꿈\s*해몽|꿈\s*해몽|꿈풀이|꿈\s*풀이|꿈\s*상징|풀이\s*좀\s*해주세요|해주세요|해몽|해석|심리|의미|풀이|인스티즈|레전드|이야기|썰)(?:\s+(?:꿈\s*해몽|해몽|해석|심리|의미|풀이))*\s*$/i, '');
    s = splitKoCompactClauses(s);
    s = s.replace(/^(?:what\s+does\s+it\s+mean\s+(?:to|when\s+you)\s+|dreams?\s+(?:meaning|interpretation)\s+(?:of\s+|about\s+)?)/i, '');
    s = s.replace(/\s+(?:dream\s+)?(?:meaning|interpretation)s?\s*$/i, '');
    s = s.replace(/^ทำนายฝัน\s+/g, '');
    s = s.replace(/\s*(?:ตีเป็นเลขอะไร|ตีเป็นเลขเด็ด|ตีเป็นเลข|พร้อมเลขเด็ด|เลขเด็ด(?:\s*\d+)?|เลขอะไร|แปลว่าอะไร|หมายความว่าอะไร|หมายถึงอะไร|ดีไหม|ดีหรือร้าย|แปลว่า)\s*$/g, '');
    s = s.replace(/^(?:giải\s+mã\s+giấc\s+mơ(?:\s+thấy)?|giai\s+ma\s+giac\s+mo(?:\s+thay)?)\s+/i, '');
    s = s.replace(/\s*(?:đánh\s+con\s+(?:gì|j|đề\s+gì)|danh\s+con\s+(?:gi|j)|đánh\s+số\s+(?:mấy|gì|may|bao\s+nhiêu)|danh\s+so\s+(?:may|gi)|đánh\s+đề(?:\s+con\s+gì|\s+số\s+mấy|\s+gì)?|danh\s+de(?:\s+con\s+gi)?|đánh\s+gì|là\s+con\s+số\s+gì|là\s+số\s+(?:mấy|gì)|la\s+so\s+(?:may|gi)|số\s+bao\s+nhiêu|so\s+bao\s+nhieu|số\s+mấy|là\s+điềm\s+(?:gì|báo\s+gì)|la\s+diem\s+gi|có\s+điềm\s+gì|có\s+ý\s+nghĩa\s+gì|co\s+y\s+nghia\s+gi|có\s+sao\s+không|là\s+sao|điềm\s+báo\s+gì|diem\s+bao\s+gi|tốt\s+hay\s+xấu|tot\s+hay\s+xau)\s*$/gi, '');
    return s.trim();
  }

  const BARE_ALIAS_MAP = Object.create(null);
  const BARE_ALIAS_MAP_VI_PLAIN = Object.create(null);
  const EN_SELF_STOP = new Set(['me', 'myself', 'my', 'i', 'be', 'no', 'so', 'do', 'to', 'in', 'on', 'at', 'up', 'by', 'an', 'as', 'is', 'it', 'he', 'we', 'us', 'am', 'or', 'of', 'if', 'go', 'you', 'him', 'her', 'she', 'they', 'them', 'self', 'yourself', 'himself', 'herself', 'themselves']);
  function regBareAlias(key, symKo, force, targetMap) {
    const map = targetMap || BARE_ALIAS_MAP;
    const k = String(key || '').toLowerCase().trim().replace(/\s+/g, ' ');
    if (!k) return;
    if (map === BARE_ALIAS_MAP && EN_SELF_STOP.has(k)) return;
    if (force || !map[k]) map[k] = symKo;
    const noSp = k.replace(/\s+/g, '');
    if (noSp && noSp !== k && (force || !map[noSp])) {
      if (!(map === BARE_ALIAS_MAP && EN_SELF_STOP.has(noSp))) map[noSp] = symKo;
    }
  }
  for (const s of SYMBOLS) {
    regBareAlias(s.ko, s.ko, true);
    const parts = s.ko.split('·').map(x => x.trim()).filter(Boolean);
    if (parts[0]) regBareAlias(parts[0], s.ko, true);
    for (let i = 1; i < parts.length; i++) {
      regBareAlias(parts[i], s.ko, false);
    }
  }
  for (const s of SYMBOLS) {
    for (const rawW of s.words) {
      const cleanW = rawW.replace(/^\^|\$$|\*$/g, '').trim();
      if (!cleanW) continue;
      regBareAlias(cleanW, s.ko, false);
      const plainVi = stripViTonesInit(cleanW);
      if (plainVi !== cleanW && plainVi.length >= 2) {
        regBareAlias(plainVi, s.ko, false, BARE_ALIAS_MAP_VI_PLAIN);
      }
    }
  }
  const EXTRA_BARE_ALIASES = {
    'fire': '불', 'water': '물', 'snake': '뱀', 'dragon': '용', 'pig': '돼지', 'tiger': '호랑이',
    'dog': '개·강아지', 'cat': '고양이', 'fish': '물고기', 'bird': '새', 'turtle': '거북이',
    'cow': '소·황소', 'horse': '말·백마', 'rat': '쥐', 'mouse': '쥐', 'bear': '곰', 'deer': '사슴',
    'rabbit': '토끼', 'bug': '벌레', 'spider': '거미·거미줄', 'centipede': '지네·다족류',
    'butterfly': '나비·꿀벌', 'bee': '나비·꿀벌', 'ancestor': '조상', 'lover': '연인·애인',
    'ex': '연인·애인', 'family': '가족·부모', 'baby': '아기·출산', 'friend': '친구·지인',
    'boss': '상사·동료', 'ghost': '낯선사람·귀신', 'stranger': '낯선사람·귀신', 'president': '유명인·대통령',
    'teeth': '이빨', 'tooth': '이빨', 'blood': '피·출혈', 'hair': '머리카락', 'poop': '똥',
    'pee': '오줌·소변', 'urine': '오줌·소변', 'rain': '비·눈·번개', 'snow': '비·눈·번개',
    'mountain': '산·나무·숲', 'sun': '해·달·별', 'moon': '해·달·별', 'earthquake': '지진·무너짐',
    'flower': '꽃', 'fruit': '과일', 'apple': '과일', '사과': '과일', 'house': '집·이사', 'home': '집·이사',
    'kitchen': '부엌·주방', 'road': '길·바닥', 'toilet': '화장실', 'school': '회사·학교', 'office': '회사·학교',
    'money': '돈·지폐', 'gold': '금', 'jewel': '보석', 'diamond': '보석', 'ring': '반지',
    'car': '자동차', 'motorcycle': '자동차', 'ship': '배', 'boat': '배', 'airplane': '비행기', 'plane': '비행기',
    'shoes': '신발', 'clothes': '옷', 'naked': '옷', 'key': '열쇠', 'death': '죽음·장례', 'funeral': '죽음·장례',
    'falling': '추락·떨어짐', 'chased': '추격·도망', 'buddha': '부처님·보살', 'god': '신·천사·신령',
    'sky': '하늘·구름', 'temple': '절·성당·교회', 'church': '절·성당·교회', 'lion': '사자', 'elephant': '코끼리',
    'frog': '두꺼비·개구리', 'toad': '두꺼비·개구리', 'wolf': '늑대·여우', 'fox': '늑대·여우',
    'teacher': '스승·귀인', 'hospital': '병원·치료', 'grave': '무덤·산소', 'elevator': '엘리베이터·계단',
    'stairs': '엘리베이터·계단', 'bridge': '다리·터널', 'tunnel': '다리·터널', 'island': '섬·드넓은 바다',
    'food': '음식·밥상·잔치상', 'knife': '칼·무기', 'gun': '칼·무기', 'contract': '문서·계약서',
    'treasure': '보물상자', 'flying': '하늘 비행·날아오름', 'war': '싸움·전쟁·승부', 'fight': '싸움·전쟁·승부',
    'wedding': '결혼·잔치', 'marriage': '결혼·잔치', 'exam': '시험·지각', 'test': '시험·지각',
    'lost': '길 잃음·헤맴', 'thief': '도둑·경찰', 'police': '도둑·경찰', 'gift': '선물', 'monkey': '원숭이',
    'chicken': '닭·병아리', 'octopus': '문어·오징어·게', 'squid': '문어·오징어·게', 'crab': '문어·오징어·게',
    'whale': '고래·돌고래', 'dolphin': '고래·돌고래', 'waterfall': '폭포·우물', 'well': '폭포·우물',
    'cave': '동굴·지하', 'garden': '꽃밭·정원', 'child': '아이·어린이', 'soldier': '군인·운동선수',
    'patient': '환자·아픈사람', 'mirror': '거울·사진', 'photo': '거울·사진', 'phone': '시계·휴대폰',
    'watch': '시계·휴대폰', 'bed': '침대·이불', 'bag': '가방·지갑', 'wallet': '가방·지갑',
    'tears': '눈물·울음', 'crying': '눈물·울음', 'laughter': '웃음·노래', 'singing': '웃음·노래',
    'ไฟ': '불', 'น้ำ': '물', 'งู': '뱀', 'หมู': '돼지', 'ผี': '낯선사람·귀신', 'ฟัน': '이빨', 'นก': '새', 'เกาะ': '섬·드넓은 바다',
    'ทอง': '금', 'พระ': '부처님·보살', 'พยานาค': '용', 'จระเข้': '악어', 'ตุ๊กแก': '도마뱀·이구아나', 'จิ้งจก': '도마뱀·이구아나',
    'ตัวเงินตัวทอง': '도마뱀·이구아나', 'กษัตริย์': '유명인·대통령', 'ข้าวสาร': '채소·곡식', 'ติดคุก': '감옥·구속', 'ผัวเก่า': '연인·애인',
    'มด': '벌레', 'ยุง': '벌레', 'ผม': '머리카락',
    'lửa': '불', 'lua': '불', 'nước': '물', 'nuoc': '물', 'rắn': '뱀', 'ran': '뱀', 'heo': '돼지', 'lợn': '돼지', 'lon': '돼지',
    'vàng': '금', 'xe': '자동차', 'hổ': '호랑이', 'cá': '물고기', 'tôm': '문어·오징어·게', 'ốc': '문어·오징어·게',
    'cá sấu': '악어', 'thằn lằn': '도마뱀·이구아나', 'kem': '아이스크림·간식', 'tù': '감옥·구속', 'ngoại tình': '외도·이혼',
    '차': '자동차', '악어': '악어', 'crocodile': '악어', 'alligator': '악어', '도마뱀': '도마뱀·이구아나', 'lizard': '도마뱀·이구아나',
    '아이스크림': '아이스크림·간식', 'ice cream': '아이스크림·간식', '마늘': '채소·곡식', '고추': '채소·곡식', '파': '채소·곡식',
    '감옥': '감옥·구속', '교도소': '감옥·구속', 'prison': '감옥·구속', 'jail': '감옥·구속',
    '살인': '죽음·장례', '바람피': '외도·이혼', '외도': '외도·이혼', '이혼': '외도·이혼', 'divorce': '외도·이혼', 'cheating': '외도·이혼',
    '목욕': '목욕·씻기', '샤워': '목욕·씻기', '담배': '술·담배', '달리기': '달리기', '마라톤': '달리기',
    '잠자기': '잠자기', '포옹': '포옹·키스', '키스': '포옹·키스', '상처': '다침·상처', '다침': '다침·상처',
    '화': '화·꾸중', '꾸중': '화·꾸중', '청소': '청소·정리', '전화': '전화·연락', '연락': '전화·연락',
    '강': '물', '총': '칼·무기', '약': '병원·치료', '방': '집·이사', '땅': '산·나무·숲',
    '무': '채소·곡식', '죽': '음식·밥상·잔치상', '떡': '음식·밥상·잔치상', '밥': '음식·밥상·잔치상',
    '술': '술·담배', '코': '손·발·얼굴', '입': '손·발·얼굴', '귀': '손·발·얼굴', '털': '머리카락',
    '로': null, '당첨': '돈·지폐',
  };
  for (const [k, v] of Object.entries(EXTRA_BARE_ALIASES)) if (v) regBareAlias(k, v, false);

  function matchBareSymbolQuery(rawSentence) {
    const raw0 = normalizeKoTypos(normalizeThai(String(rawSentence || ''))).trim().replace(/[.!?~…]+$/g, '').trim();
    const raw = stripQueryFrame(raw0) || raw0;
    if (!raw || raw.length > 54) return null;

    const candidates = [];
    const low = raw.toLowerCase();

    let koCore = null;
    const koPatterns = [
      /^(.+?)(?:이|가|을|를|은|는)?\s+(?:나오는|나온|꾸는|보는|본|보이는|등장하는|등장한)\s+(?:꿈\s*해몽|꿈풀이|꿈\s*풀이|꿈)$/,
      /^(.+?)(?:이|가|을|를|은|는)?\s+(?:나오는|나온|꾸는|보는|본|보이는|등장하는|등장한)$/,
      /^(.+?)\s+(?:꿈\s*해몽|꿈풀이|꿈\s*풀이|꿈을\s*꿨어(?:요)?|꿈을\s*꿈|꿈|꾸면|해몽)$/,
      /^(.+?)(?:꿈해몽|꿈풀이|꿈)$/,
    ];
    const VERB_NEUN_PROTECT = /^(?:파는|팔았|팔고|사는|타는|가는|오는|보는|자는|나는|지는|추는|피는|무는|우는|웃는|쓰는|끄는|뜨는|주는|드는|쉬는|뛰는|찌는|까는|짜는|싸는|따는|매는|재는|캐는|패는|베는|세는)$/;
    for (const re of koPatterns) {
      const m = raw.match(re);
      if (m && m[1] && m[1].trim().length >= 1) {
        const unstripped = m[1].trim();
        if (VERB_NEUN_PROTECT.test(unstripped)) {
          koCore = unstripped;
        } else {
          koCore = unstripped.replace(/(?:이|가|을|를|은|는)$/, '').trim();
          if (HOMONYM_MAP[unstripped] || BARE_ALIAS_MAP[unstripped.toLowerCase()]) {
            koCore = unstripped;
          }
        }
        break;
      }
    }
    if (koCore) candidates.push({ term: koCore, isVi: false });
    if (!raw.includes(' ') || raw.length <= 12) candidates.push({ term: raw, isVi: false });

    const enM1 = low.match(/^(?:i\s+)?(?:had\s+a\s+)?(?:dreams?(?:ing|ed|t)?\s+(?:about|of)\s+)(?:a\s+|an\s+|the\s+|my\s+)?([a-z][a-z\s-]{0,28})$/);
    if (enM1) {
      const ec = enM1[1].trim();
      candidates.push({ term: ec, isVi: false });
      if (ec.endsWith('ies') && ec.length > 4) candidates.push({ term: ec.slice(0, -3) + 'y', isVi: false });
      else if (ec.endsWith('es') && ec.length > 3) candidates.push({ term: ec.slice(0, -2), isVi: false });
      else if (ec.endsWith('s') && ec.length > 3) candidates.push({ term: ec.slice(0, -1), isVi: false });
    }
    const enM2 = low.match(/^(?:a\s+|an\s+|the\s+)?([a-z][a-z\s-]{0,28})\s+dream(?:s|\s+meaning|\s+interpretation)?$/);
    if (enM2) {
      const ec = enM2[1].trim();
      candidates.push({ term: ec, isVi: false });
      if (ec.endsWith('ies') && ec.length > 4) candidates.push({ term: ec.slice(0, -3) + 'y', isVi: false });
      else if (ec.endsWith('es') && ec.length > 3) candidates.push({ term: ec.slice(0, -2), isVi: false });
      else if (ec.endsWith('s') && ec.length > 3) candidates.push({ term: ec.slice(0, -1), isVi: false });
    }

    const thM = raw.match(/^(?:ฝันว่าเห็น|ฝันเห็น|ฝันถึง|ฝันเกี่ยวกับ|ทำนายฝัน)\s*(.+)$/);
    if (thM) candidates.push({ term: thM[1].trim(), isVi: false });

    const viM = low.match(/^(?:(?:tôi|toi|mình|minh)\s+)?(?:nằm\s+|nam\s+|ngủ\s+|ngu\s+)?(?:mơ thấy|mo thay|mơ về|mo ve|chiêm bao thấy|chiem bao thay|giải mộng|giai mong)\s+(?:con\s+|cái\s+|cai\s+|cây\s+)?(.+)$/);
    if (viM) {
      const vc = viM[1].trim();
      candidates.push({ term: vc, isVi: true });
      if (!/[\u00C0-\u024F\u1E00-\u1EFF]/.test(vc)) {
        candidates.push({ term: stripViTonesInit(vc), isVi: true });
      }
    }

    for (const item of candidates) {
      const k = String(item && item.term || '').trim();
      if (!k) continue;
      if (HOMONYM_MAP[k]) {
        return { kind: 'homonym', disambiguate: HOMONYM_MAP[k] };
      }
      const kl = k.toLowerCase();
      const hasViTone = /[\u00C0-\u024F\u1E00-\u1EFF]/.test(kl);
      let symKo = BARE_ALIAS_MAP[kl] || BARE_ALIAS_MAP[kl.replace(/\s+/g, '')] || null;
      if (!symKo && item.isVi && !hasViTone) {
        const plain = stripViTonesInit(kl);
        symKo = BARE_ALIAS_MAP[plain] || BARE_ALIAS_MAP_VI_PLAIN[plain] || BARE_ALIAS_MAP_VI_PLAIN[plain.replace(/\s+/g, '')] || null;
      }
      if (symKo) {
        return { kind: 'symbol', symKo, matchedTerm: k };
      }
    }
    return null;
  }

  const NEG_BEFORE = /(^|\s)(안|못)\s?$|\b(not|never|didn't|didnt|wasn't|wasnt|couldn't|couldnt|don't|dont)\s+(\w+\s+)?$/;
  const NEG_AFTER = /^[가-힣]*(?:지\s?(?:는\s?)?|진\s?)(?:않|못|안)|^안\s?(?:하|해|했|함|되|됨|돼)/;
  const KEEP_S_STEM = new Set(['갓', '낫', '맛', '못', '벗', '빗', '솟', '씻', '웃', '옷', '잇', '젖', '짓', '쫏', '첫', '헛', '찾', '붙', '윗', '랫', '뒷', '옛', '뱃', '콧', '곳', '것', '뜻', '숫', '풋', '갯', '냇', '멋', '붓', '긋', '닷', '댓', '릇', '빚', '셋', '넷', '섯']);

  function normPastTypo(s) {
    return s.replace(/([가-힣])(?=[어아음슴스다고지네데는을나니래라요서드당구거길])/g, ch => {
      if (KEEP_S_STEM.has(ch)) return ch;
      const code = ch.charCodeAt(0) - 0xAC00;
      return (code >= 0 && code < 11172 && code % 28 === 19) ? String.fromCharCode(ch.charCodeAt(0) + 1) : ch;
    });
  }

  function applyMask(s, list) {
    if (!list || !list.length) return s;
    return list.reduce((acc, re) => acc.replace(re, m => ' '.repeat(m.length)), s);
  }

  function normalizeText(sentence) {
    const cleaned = splitKoColorCompound(stripQueryFrame(normalizeThai(String(sentence || ''))));
    return normPastTypo(
      ' ' +
      cleaned
        .toLowerCase()
        .replace(/마치\s+[^,.!?\n]{1,30}?(?:하듯이?|듯이?|처럼)(?=\s|$)/g, ' ')
        .replace(/\ba (little )?bit\b/g, ' ')
        .replace(/\b((?:snake|serpent|python|pig|piglet|cow|ox|bull|dragon|turtle|tortoise|cat|kitten|dog|puppy|horse|tiger|bird|deer|rabbit)s?\b[^,.!?\n]{0,16}?)\bfollow(?:ed|s|ing)\s+(?:me|us)\s+(?:back\s+)?(?:home|(?:into|inside|in|to)\s+(?:my|our|the)\s+(?:house|home|room|apartment))\b/g, '$1came into my house')
        .replace(/[-–_]+/g, ' ')
        .replace(/[.,!?~…·]+/g, ' , ')
        .replace(/\s+/g, ' ') +
      ' '
    );
  }

  function stripViTones(s) {
    return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D');
  }

  function expandKoVerb(stem, type) {
    if (type === 'reu') {
      const p = stem.slice(0, -1);
      const map = { '자': '잘' };
      const alt = map[p] || p;
      return [stem + '다', stem + '는', stem + '고', stem + '며', stem + '니', stem + '기',
        alt + '라', alt + '랐', alt + '려', alt + '렸', alt + '린', p + '른'];
    }
    if (type === 'eo') {
      return [stem + '다', stem + '는', stem + '고', stem + '며', stem + '기', stem + '게', stem + '으면',
        stem + '어', stem + '었', stem + '은'];
    }
    if (type === 'ah') {
      return [stem + '다', stem + '는', stem + '고', stem + '며', stem + '기', stem + '으',
        stem + '아', stem + '았', stem + '은'];
    }
    if (type === 'i_yeo') {
      const last = stem.charCodeAt(stem.length - 1) - 0xAC00;
      const cho = Math.floor(last / 588);
      const pre = stem.slice(0, -1);
      const yeo = String.fromCharCode(0xAC00 + cho * 588 + 6 * 28);
      const yeot = String.fromCharCode(0xAC00 + cho * 588 + 6 * 28 + 20);
      const inChar = String.fromCharCode(0xAC00 + cho * 588 + 20 * 28 + 4);
      return [stem + '다', stem + '는', stem + '고', stem + '며', stem + '기', stem + '면',
        pre + yeo, pre + yeot, pre + inChar];
    }
    if (type === 'vowel_a') {
      const last = stem.charCodeAt(stem.length - 1) - 0xAC00;
      const cho = Math.floor(last / 588);
      const pre = stem.slice(0, -1);
      const past = String.fromCharCode(0xAC00 + cho * 588 + 0 * 28 + 20);
      const modN = String.fromCharCode(0xAC00 + cho * 588 + 0 * 28 + 4);
      return [stem + '다', stem + '는', stem + '고', stem + '며', stem + '기', stem + '서', stem + '면',
        pre + past, pre + modN];
    }
    if (type === 'o_wa') {
      const pre = stem.slice(0, -1);
      return [stem + '다', stem + '는', stem + '고', stem + '며', stem + '기',
        pre + '와', pre + '왔', pre + '온'];
    }
    if (type === 'u_wo') {
      const pre = stem.slice(0, -1);
      return [stem + '다', stem + '는', stem + '고', stem + '며', stem + '기',
        pre + '워', pre + '웠', pre + '운'];
    }
    return [stem];
  }

  const KO_VERB_FORMS = {
    cut: expandKoVerb('자르', 'reu'),
    late: expandKoVerb('늦', 'eo'),
    ruin: expandKoVerb('망치', 'i_yeo'),
    drop: expandKoVerb('떨어지', 'i_yeo'),
    birth: expandKoVerb('낳', 'ah'),
    breakout: expandKoVerb('나', 'vowel_a').concat(expandKoVerb('붙', 'eo')),
    ride: expandKoVerb('타', 'vowel_a'),
    buy: expandKoVerb('사', 'vowel_a'),
    lose: expandKoVerb('잃어버리', 'i_yeo').concat(expandKoVerb('잃', 'eo')),
    kill: expandKoVerb('죽이', 'i_yeo'),
    chase: expandKoVerb('쫓아오', 'o_wa').concat(['쫓기', '쫓겨', '쫓겼', '쫓기는', '쫓아다']),
    cheat: expandKoVerb('피우', 'u_wo').concat(['피는', '폈', '핀', '피고', '피다']),
  };

  const NV_CACHE = Object.create(null);
  function matchNounVerb(text, key, nouns, verbForms, allowCompact) {
    let re = NV_CACHE[key];
    if (!re) {
      const nPat = nouns.join('|');
      const vPat = verbForms.join('|');
      const gap = allowCompact ? '(?:\\s*(?:[가-힣]{1,5}\\s+){0,3})' : '(?:\\s+(?:[가-힣]{1,5}\\s+){0,3})';
      re = new RegExp('(?:^|[\\s,])(?:' + nPat + ')(?:이|가|을|를|은|는|에|에서|도|만|까지|로|으로|와|과|랑)?' + gap + '(?:' + vPat + ')');
      NV_CACHE[key] = re;
    }
    return re.test(text);
  }

  const NEW_NOUN_RE = new RegExp('(?:^|[\\s,])새\\s+(?:(?:하얀|흰|검은|까만|빨간|노란|파란|초록|은|검정|빨강|노랑)색?\\s+)?' +
    '(?:집안|집|아파트|주택|건물|방|가게|사무실|회사|직장|학교|자동차|승용차|외제차|스포츠카|오토바이|바이크|자전거|트럭|버스|포르쉐|벤츠|차|' +
    '옷|신발|구두|운동화|양복|정장|드레스|모자|안경|시계|반지|목걸이|신랑|신부|신|가방|지갑|핸드폰|휴대폰|휴대전화|스마트폰|폰|컴퓨터|노트북|냉장고|세탁기|' +
    '침대|이불|가구|책|칼|열쇠|지폐|돈|물건|그릇|장난감|출발|시작|일자리|일|남자친구|여자친구|남친|여친|친구|애인|연인|남편|아내|엄마|아빠|가족|식구|이웃|선생님|' +
    '해|날|아침|사람|생명|것|거|아기|이빨|치아|이(?=가?\\s*(?:나|났|자라|돋))|머리\\s*(?:스타일|모양)|길|문|계약|통장|카드|인생|삶)' +
    '(?!(?:에|으로|로)\\s*(?:안으로\\s*|안에\\s*)?(?:들어오는|들어온|날아|날라|앉|부딪|똥))' +
    '(?=$|[\\s,]|이|가|을|를|은|는|도|에|의|으로|로|랑|와|과|만|까지|처럼)', 'g');

  const CAR_BUY_KO = /(?:^|[\s,])(?:자동차|승용차|외제차|수입차|스포츠카|슈퍼카|트럭|오토바이|포르쉐|포르셰|벤츠|아우디|페라리|람보르기니|차)(?:를|을)?\s*(?:(?:한\s*대|두\s*대|새로|바로|직접|드디어|결국|싸게|비싸게|그냥|현금으로|할부로|망설이지\s*않고|망설임\s*없이|고민\s*없이|큰맘\s*먹고|매장에서|대리점에서)\s*){0,3}(?:샀|사는(?=\s*(?:꿈|거|것|$))|사서|산\s*꿈|구입하|구입했|구입해|구매하|구매했|구매해|계약하|계약했|계약해|뽑았|뽑는)/;
  const CAR_BUY_KO_NOT = /중고|장난감|못\s*(?:샀|사)|안\s*(?:샀|사)|사지\s*(?:못|않)|(?:친구|남편|아내|엄마|아빠|어머니|아버지|동생|오빠|형|누나|언니|남자친구|여자친구|애인|누가|누군가|사람|이웃|동료)(?:가|이|는|은|께서)\s/;
  const CAR_WORD_EN = '(?:car|suv|truck|motorcycle|motorbike|porsche|ferrari|lamborghini|mercedes|bmw)';
  const CAR_BUY_EN = new RegExp('(?:\\bi\\s+(?:just\\s+|finally\\s+|suddenly\\s+)?(?:bought|purchased)|^\\s*(?:i\\s+)?(?:dream(?:ed|t|ing)?\\s+(?:of|about)\\s+|i\\s+was\\s+)?(?:buying|purchasing))\\s+(?:myself\\s+)?(?:an?\\s+|the\\s+|my\\s+)?(?:[a-z-]+\\s+){0,3}?' + CAR_WORD_EN + '\\b(?!\\s+(?:seat|wash|key|keys|part|parts|insurance))', 'i');
  const CAR_BUY_EN_NOT = /\b(?:used|second[- ]?hand|toy|for\s+(?:my|his|her)|from\s+(?:my|his|her))\b/i;
  const CAR_BUY_TH = /(?:ซื้อ|ออก)รถ(?!เข็น|ของเล่น|มือสอง)/;
  const CAR_BUY_TH_NOT = /มือสอง|ของเล่น|ไม่ได้ซื้อ|ไม่ซื้อ|อยากซื้อ|(?:เพื่อน|พ่อ|แม่|แฟน|พี่|น้อง|สามี|ภรรยา|เมีย|ผัว|เขา)\s*(?:ซื้อ|ออก)/;
  const CAR_BUY_VI = /(?:^|[\s,])mua\s+(?:được\s+)?(?:(?:một|1)\s+)?(?:chiếc\s+|cái\s+)?(?:xe|ô\s*tô|oto)(?=$|[\s,])(?!\s+(?:đạp|lăn|đẩy|đồ\s+chơi|cũ))/i;
  const CAR_BUY_VI_NOT = /(?:^|[\s,])(?:không|chưa|muốn|định)\s+mua|xe\s+(?:\S+\s+)?cũ|đồ\s+chơi|(?:bạn\s+(?:tôi|trai|gái|mình|em)|bố|mẹ|chồng|vợ|anh\s+trai|chị\s+gái|người)\s+(?:\S+\s+){0,2}mua/i;
  function isCarBought(s) {
    return (CAR_BUY_KO.test(s) && !CAR_BUY_KO_NOT.test(s)) ||
      (CAR_BUY_EN.test(s) && !CAR_BUY_EN_NOT.test(s)) ||
      (CAR_BUY_TH.test(s) && !CAR_BUY_TH_NOT.test(s)) ||
      (CAR_BUY_VI.test(s) && !CAR_BUY_VI_NOT.test(s));
  }

  const WORD_META_CACHE = Object.create(null);
  function getWordMeta(word) {
    let meta = WORD_META_CACHE[word];
    if (meta) return meta;
    let w = word, left = false, right = false;
    if (w[0] === '^') { left = true; w = w.slice(1); }
    if (w.endsWith('$')) { right = true; w = w.slice(0, -1); }
    if (/^[a-z]/.test(w) && /^[\x20-\x7E]+$/.test(w)) {
      const open = w.endsWith('*');
      const stem = open ? w.slice(0, -1) : w;
      if (!open && /^[a-z]{3,}$/.test(stem) && !/(?:s|ed|ing|ly)$/.test(stem)) {
        if (stem.length >= 4 && /[bcdfghjklmnpqrstvwxz]y$/.test(stem)) {
          const base = stem.slice(0, -1);
          meta = { kind: 'en', stem: base, re: new RegExp('\\b(?:' + stem + '|' + base + 'ies)\\b', 'g') };
        } else if (/(?:ch|sh|x|z)$/.test(stem)) {
          meta = { kind: 'en', stem, re: new RegExp('\\b' + stem + '(?:es)?\\b', 'g') };
        } else {
          meta = { kind: 'en', stem, re: new RegExp('\\b' + stem + 's?\\b', 'g') };
        }
      } else {
        meta = { kind: 'en', stem, re: new RegExp('\\b' + stem + (open ? '' : '\\b'), 'g') };
      }
    } else if (/^[a-z\u00C0-\u024F\u1E00-\u1EFF]/i.test(w)) {
      const escW = w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const plainW = stripViTones(w);
      const reP = (plainW !== w && (plainW.includes(' ') || plainW.length >= 3))
        ? new RegExp('(?:^|[\\s,])' + plainW.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?=$|[\\s,])', 'g')
        : null;
      meta = { kind: 'vi', w, plainW, re: new RegExp('(?:^|[\\s,])' + escW + '(?=$|[\\s,])', 'g'), reP };
    } else {
      const isTh = /[\u0E00-\u0E7F]/.test(w);
      let altKo = null;
      if (!isTh) {
        const pm = w.match(/^([가-힣]{1,4})(?:이|가|을|를|은|는|에)\s+([가-힣]+)$/);
        if (pm && pm[1].length >= 1) {
          altKo = pm[1] + ' ' + pm[2];
        }
      }
      meta = { kind: isTh ? 'th' : 'ko', w: isTh ? normalizeThai(w) : w, altKo, left, right };
    }
    WORD_META_CACHE[word] = meta;
    return meta;
  }

  let _lastHitText = null;
  let _lastHasKo = false;
  let _lastHasTh = false;
  let _lastHasLat = false;
  function hit(text, word) {
    if (text !== _lastHitText) {
      _lastHitText = text;
      _lastHasKo = /[가-힣]/.test(text);
      _lastHasTh = /[\u0E00-\u0E7F]/.test(text);
      _lastHasLat = /[a-z]/i.test(text);
    }
    const meta = getWordMeta(word);
    if (meta.kind === 'en') {
      if (!_lastHasLat || text.indexOf(meta.stem) < 0) return false;
      meta.re.lastIndex = 0;
      for (const m of text.matchAll(meta.re)) {
        if (!NEG_BEFORE.test(text.slice(0, m.index))) return true;
      }
      return false;
    }
    if (meta.kind === 'vi') {
      if (!_lastHasLat) return false;
      if (text.indexOf(meta.w) >= 0) {
        meta.re.lastIndex = 0;
        for (const m of text.matchAll(meta.re)) {
          if (!NEG_BEFORE.test(text.slice(0, m.index))) return true;
        }
      }
      if (meta.reP && text.indexOf(meta.plainW) >= 0 && !/[\u00C0-\u024F\u1E00-\u1EFF]/.test(text) && /\b(mo thay|toi mo|nam mo)\b/.test(text)) {
        meta.reP.lastIndex = 0;
        for (const m of text.matchAll(meta.reP)) {
          if (!NEG_BEFORE.test(text.slice(0, m.index))) return true;
        }
      }
      return false;
    }
    if (meta.kind === 'th' ? !_lastHasTh : !_lastHasKo) return false;
    const w = meta.w, left = meta.left, right = meta.right;
    for (let i = text.indexOf(w); i >= 0; i = text.indexOf(w, i + 1)) {
      if (left && !/[\s른은운한란얀간큰먼런]/.test(text[i - 1])) continue;
      if (right && !/^(떼|들)?(이|가|을|를|은|는|도|와|과|랑|만|에|의|로|으로|처럼|까지|부터)?(?=\s|$)/.test(text.slice(i + w.length))) continue;
      if (NEG_BEFORE.test(text.slice(0, i)) || NEG_AFTER.test(text.slice(i + w.length))) continue;
      return true;
    }
    if (meta.altKo) {
      const aw = meta.altKo;
      for (let i = text.indexOf(aw); i >= 0; i = text.indexOf(aw, i + 1)) {
        if (!/[\s,]/.test(text[i - 1] || ' ')) continue;
        if (NEG_BEFORE.test(text.slice(0, i)) || NEG_AFTER.test(text.slice(i + aw.length))) continue;
        return true;
      }
    }
    return false;
  }

  function maskAllForKind(clauseText, kind, symKo) {
    let t = applyMask(clauseText, MASKS.TRAFFIC);
    if (kind === 'sym' && symKo === '죽음·장례') return applyMask(t, MASKS.DEAD);
    if (kind === 'sym' && symKo === '벌레') return applyMask(t, MASKS.TECH_BUG).replace(/(?:^|[\s,])(?:răng\s+sâu|giếng\s+sâu|hang\s+sâu|nước\s+sâu|hố\s+sâu|sâu\s+sắc|sâu\s+thẳm|sâu\s+lắng)(?=$|[\s,])/gi, m => ' '.repeat(m.length));
    if (kind === 'sym' && symKo === '동굴·지하') return t.replace(/지하철|지하도|지하상가/g, m => ' '.repeat(m.length));
    if (kind === 'sym' && symKo === '이빨') return t.replace(/kiếm\s+lợi|trục\s+lợi|lợi\s+(?:nhuận|ích|dụng|thế|tức)|(?:thuận|quyền|có|tiện|thắng)\s+lợi/gi, m => ' '.repeat(m.length));
    if (kind === 'sym' && symKo === '똥') return applyMask(t, MASKS.POOP);
    if (kind === 'sym' && symKo === '불') return applyMask(t, MASKS.FIRE).replace(/รถไฟ|kiến\s+lửa|kien\s+lua/gi, m => ' '.repeat(m.length));
    if (kind === 'sym' && symKo === '호랑이') return t.replace(/(?:rắn\s+)?hổ\s+mang|(?:ran\s+)?ho\s+mang/gi, m => ' '.repeat(m.length));
    if (kind === 'sym' && symKo === '코끼리') return t.replace(/(?:^|[\s,])cá\s+voi(?=$|[\s,])/gi, m => ' '.repeat(m.length));
    if (kind === 'sym' && symKo === '꽃') return t.replace(/불꽃|눈꽃|솜꽃|꽃게|웃음꽃|(?:^|[\s,])(?:hoa\s+tai|hoa\s+quả|pháo\s+hoa|nước\s+hoa|đào\s+hoa|hoa\s+mắt|văn\s+hoa|tinh\s+hoa)(?=$|[\s,])/gi, m => ' '.repeat(m.length));
    if (kind === 'sym' && symKo === '섬·드넓은 바다') return t.replace(/ทะเลาะ/g, m => ' '.repeat(m.length));
    if (kind === 'sym' && symKo === '칼·무기') return t.replace(/(?:^|[\s,])(?:dao\s+động|giao\s+dao)(?=$|[\s,])/gi, m => ' '.repeat(m.length));
    if (kind === 'sym' && symKo === '하늘 비행·날아오름') return t.replace(/(?:^|[\s,])(?:máy\s+bay|sân\s+bay|chuyến\s+bay|bay\s+hơi|bướm\s+bay|chim\s+bay|ong\s+bay)(?=$|[\s,])/gi, m => ' '.repeat(m.length));
    if (kind === 'sym' && symKo === '상사·동료') return t.replace(/\bfired\s+(?:off|up|at|a\s+(?:gun|shot|bullet|rocket|missile))\b/gi, m => ' '.repeat(m.length));
    if (kind === 'sym' && symKo === '눈물·울음') return t.replace(/전화(?:기)?\s*울|알람(?:이)?\s*울|종이\s*울|사이렌(?:이)?\s*울|배가\s*울|천둥(?:이)?\s*울/g, m => ' '.repeat(m.length));
    if (kind === 'sym' && symKo === '채소·곡식') return t.replace(/콩팥|알콩달콩|(?:^|[\s,])(?:파는|팔았|팔고|팔아|팔려|팔다)(?=$|[\s,])/g, m => ' '.repeat(m.length));
    if (kind === 'sym' && symKo === '결혼·잔치') return t.replace(/파티시에|파티션|파티클/g, m => ' '.repeat(m.length));
    if (kind === 'sym' && symKo === '말·백마') return applyMask(t, MASKS.HORSE_SPEECH);
    if (kind === 'sym' && symKo === '손·발·얼굴') {
      return applyMask(applyMask(applyMask(t, MASKS.SHIP_STOMACH), MASKS.BRIDGE_LEG), MASKS.RAINBOW_BRIDGE)
        .replace(/발을\s*헛디|발을\s*동동|발이\s*안\s*떨어|두\s*손으로|두\s*팔을|รองเท้า|มือถือ|มือสอง/g, m => ' '.repeat(m.length));
    }
    if (kind === 'sym' && symKo === '개·강아지') {
      return applyMask(t, MASKS.COUNT_GAE).replace(/(?:^|[\s,])(?:chó\s+sói|cho\s+soi)(?=$|[\s,])/gi, m => ' '.repeat(m.length));
    }
    if (kind === 'sym' && symKo === '새') {
      return applyMask(t, MASKS.BIRD_SUBSTR).replace(/ฟันกราม|กนก|ชนก/g, m => ' '.repeat(m.length));
    }
    if (kind === 'sym' && symKo === '두꺼비·개구리') {
      return t.replace(/ดอกบัว|ประกอบ|กบฏ|ยกบท/g, m => ' '.repeat(m.length));
    }
    if (kind === 'sym' && symKo === '원숭이') {
      return t.replace(/ปลิง|สลิง|คลิง/g, m => ' '.repeat(m.length));
    }
    if (kind === 'sym' && symKo === '아기·출산') {
      return applyMask(t, MASKS.BABY_ANIMAL)
        .replace(/유산(?:을|이)?\s*(?:상속|물려|받|남기|남겨|분배)|상속\s*유산/g, m => ' '.repeat(m.length));
    }
    if (kind === 'sym' && symKo === '돈·지폐') {
      return applyMask(t, MASKS.MONEY_FOOD).replace(/ตัวเงินตัวทอง/g, m => ' '.repeat(m.length));
    }
    if (kind === 'sym' && symKo === '금') {
      return t.replace(/금이\s*(?:[가-힣]{1,3}\s+)?(?:가|갔|갈|생기|생겼)|금반지|gold\s+ring|แหวนทอง|nhẫn\s+vàng|กุมารทอง|ฟักทอง|ตัวเงินตัวทอง|ปลาทอง|สีทอง|kiến\s+vàng|kien\s+vang|màu\s+vàng|chín\s+vàng|lúa\s+vàng|cá\s+vàng|cá\s+chép\s+vàng|chó\s+vàng|phân\s+vàng|rồng\s+vàng|rắn\s+vàng|hổ\s+vàng|xoài\s+vàng|hoa\s+vàng|lá\s+vàng|tóc\s+vàng|áo\s+vàng|đèn\s+vàng|da\s+vàng|mặt\s+vàng|răng\s+vàng|vàng\s+ươm|vàng\s+óng|vàng\s+rực/gi, m => ' '.repeat(m.length));
    }
    if (kind === 'sym' && symKo === '보석') {
      return t.replace(/다이아(?:몬드)?\s*반지|diamond\s+ring|แหวนเพชร|nhẫn\s+kim\s+cương/gi, m => ' '.repeat(m.length));
    }
    if (kind === 'sym' && symKo === '반지') return t.replace(/\b(phone|alarm|bell|boxing|ear)\s+ring\b/g, m => ' '.repeat(m.length));
    if (kind === 'sym' && symKo === '부처님·보살') {
      return t.replace(/พระอาทิตย์|พระจันทร์|พระเจ้า|พระเยซู|พระเทพ|พระราชา/g, m => ' '.repeat(m.length));
    }
    if (kind === 'sym' && symKo === '비·눈·번개') {
      return applyMask(t, MASKS.RAINBOW_BRIDGE).replace(/\bice\s+cream\b/gi, m => ' '.repeat(m.length));
    }
    if (kind === 'sym' && symKo === '추락·떨어짐') {
      return t.replace(/\b(?:fingernails?|toenails?|nails?|hair|teeth|tooth|eyelash(?:es)?|eyebrows?|skin|scabs?|fingers?|toes?|hands?|feet|foot|arms?|legs?|ears?|nose|lips?|limbs?)\s+(?:were\s+|was\s+|are\s+|is\s+)?(?:falling|fell|fall|falls|dropped|dropping)\s+(?:off|out)\b|\bfalling\s+out\b|\bfell\s+off\s+(?:my\s+|a\s+|the\s+)?(?:bike|bicycle|motorcycle|scooter|horse)\b|(?:손톱|발톱|머리카락|속눈썹|눈썹|딱지|각질|피부|살점|이빨|치아|손가락|발가락|귀|코)(?:이|가|들|들이)?\s*(?:다\s*|막\s*|계속\s*)?떨어[지졌져]/gi, m => ' '.repeat(m.length));
    }
    if (kind === 'sym' && symKo === '자동차') {
      return t.replace(/차(?:를)?\s*마[시셨셔신]|차\s*한\s*잔|녹차|홍차|보리차|유자차|밥상\s*차리|차리는|차이는|발로\s*차|차였/g, m => ' '.repeat(m.length));
    }
    if (kind === 'sym' && symKo === '비행기') return t.replace(/(?:비행기|제트기|전투기|헬기|헬리콥터)\s*(?:처럼|마냥)|\b(?:seats?|back|inside|shaped|looked|looks|was|felt)\s+like\s+(?:in\s+)?(?:an?\s+)?(?:small\s+|fighter\s+|private\s+)?(?:jet|plane|airplane|helicopter)\b|เหมือน(?:กับ)?เครื่องบิน(?:เจ็ต|รบ)?|giống\s+(?:như\s+)?(?:chiếc\s+)?máy\s+bay/gi, m => ' '.repeat(m.length));
    if (kind === 'sym' && symKo === '다리·터널') return applyMask(t, MASKS.RAINBOW_BRIDGE);
    if (kind === 'sym' && symKo === '과일') {
      let ft = applyMask(t, MASKS.APOLOGY);
      if (/사과/.test(ft)) {
        const hasFruitCue = /(먹|따|깎|빨간|파란|초록|청사과|풋사과|홍옥|부사|과일|나무|바구니|한\s*입|상자|복숭아|포도|딸기|귤|수박|달콤|아삭|사과즙|사과주스|사과파이|사과\s*(?:하나|두|한\s*개|꿈)|사과꿈|사과가\s*나오)/.test(ft);
        if (!hasFruitCue) ft = ft.replace(/사과/g, '  ');
      }
      return ft;
    }
    if (kind === 'sym' && symKo === '낯선사람·귀신') {
      if (/(배\s*밑|바다|물속|고래|오징어)/.test(t) && !/(귀신|유령|괴한|낯선\s*사람|모르는\s*사람|저승사자|좀비)/.test(t)) {
        return t.replace(/그림자/g, '   ');
      }
      return t;
    }
    if (kind === 'sym' && symKo === '쥐') return applyMask(t, MASKS.CRAMP);
    if (kind === 'sym' && symKo === '음식·밥상·잔치상') {
      return applyMask(t, MASKS.FISH_MEAT)
        .replace(/대빵|이빵(?=\s*(?:이|가)?\s*(?:빠지|빠졌|빠진|뽑|부러|깨지))/g, m => ' '.repeat(m.length));
    }
    if (kind === 'sym' && symKo === '가족·부모') {
      return applyMask(t, MASKS.VI_BO_COMPOUND)
        .replace(/딸기|딸꾹질|(?:^|[\s,])lấy\s+chồng(?=$|[\s,])|(?:^|[\s,])lấy\s+vợ(?!\s+khác)(?=$|[\s,])|หลวงพ่อ|แท้งลูก|ลูกในท้อง|เด็กในท้อง|คลอดลูกตาย|ลูกตายในท้อง|ลูกบอล|ลูกเห็บ|ลูกโป่ง|ลูกตา|ลูกกุญแจ|ลูกปืน|ลูกธนู|ลูกชิ้น|ลูกอม|ลูกกวาด|ลูกเต๋า|ลูกศร|ลูกแก้ว|ลูกหมู|ลูกหมา|ลูกแมว|ลูกช้าง|ลูกม้า|ลูกเสือ|ลูกกวาง|ลูกเต่า|ลูกวัว|ลูกหมี|ลูกกระต่าย|ลูกลิง|ลูกสิงโต|ลูกอ๊อด|ลูกน้ำ|ลูกน้อง|ลูกจ้าง|ลูกค้า/gi, m => ' '.repeat(m.length));
    }
    if (kind === 'sym' && symKo === '소·황소') {
      return t.replace(/(?:^|[\s,])bò\s+(?:sát|cạp|ra|lên|vào|qua|dưới|lại|đi|theo|trên)(?=$|[\s,])/gi, m => ' '.repeat(m.length));
    }
    if (kind === 'sym' && symKo === '청소·정리') {
      return t.replace(/잃어\s*버리[가-힣]*/g, m => ' '.repeat(m.length));
    }
    if (kind === 'sym' && symKo === '친구·지인') {
      return applyMask(t, MASKS.LOVER_COMPOUND).replace(/(?:^|[\s,])bạn\s+(?:gái|trai|đời)(?=$|[\s,])/gi, m => ' '.repeat(m.length));
    }
    if (kind === 'sym' && symKo === '환자·아픈사람') return t.replace(/ไม่สบายใจ/g, m => ' '.repeat(m.length));
    if (kind === 'sym' && symKo === '산·나무·숲') return t.replace(/หมูป่า|หมาป่า|ไฟป่า|น้ำป่า|ป่าช้า|แมวป่า|ช้างป่า|กระต่ายป่า|กวางป่า/g, m => ' '.repeat(m.length));
    if (kind === 'sym' && symKo === '물') return t.replace(/น้ำตา|น้ำเกลือ|ห้องน้ำ|truyền\s+nước|nước\s+mắt/g, m => ' '.repeat(m.length));
    if (kind === 'sym' && symKo === '길 잃음·헤맴') {
      if (/(불길|화재|물속|강물|바다|자동차|엘리베이터|elevator|lift|fire|water|car)/.test(t) && !/(미로|출구|길\s*잃|길을\s*잃|헤매|헤맸|maze|lost|no exit)/.test(t)) {
        return t.replace(/갇혔|갇혀|\btrapped\b/g, m => ' '.repeat(m.length));
      }
      return t;
    }
    if (kind === 'sym' && symKo === '절·성당·교회') return applyMask(t, MASKS.BOW_JEOL);
    if (kind === 'sym' && symKo === '배') return applyMask(t, MASKS.SHIP_STOMACH).replace(/(?:^|[\s,])(?:táo\s+tàu|tao\s+tau)(?=$|[\s,])/gi, m => ' '.repeat(m.length));
    if (kind === 'sym' && symKo === '물고기') return t.replace(/ปลาวาฬ|ปลาหมึก|ปลาย|cá\s+voi|cá\s+heo|cá\s+sấu|cá\s+nhân|cá\s+tính|cá\s+cược|cá\s+độ/gi, m => ' '.repeat(m.length));
    if (kind === 'sym' && symKo === '이빨') return t.replace(/โดนฟัน|ถูกฟัน|ฟันดาบ/g, m => ' '.repeat(m.length));
    if (kind === 'who' && symKo === '내가') {
      return t.replace(/(?:^|[\s,])(?:bố|ba|cha|mẹ|má|anh|chị|em|chồng|vợ|ông|bà|con|người\s+thân|gia\s+đình|bo|me|ma|chong|vo|ong|nguoi\s+than)\s+(?:mình|minh)(?=$|[\s,])/gi, m => ' '.repeat(m.length));
    }
    if (kind === 'act' && symKo === '받았다') return applyMask(t, MASKS.NEG_RECEIVE);
    if (kind === 'act' && symKo === '날았다') return applyMask(t, MASKS.FLY_NOUN);
    if (kind === 'act' && symKo === '빠졌다') return applyMask(t, MASKS.FALL);
    if (kind === 'act' && symKo === '물었다') return applyMask(t, MASKS.ASK_BITE);
    if (kind === 'act' && symKo === '묻었다') return applyMask(t, MASKS.STOMP_KILL);
    if (kind === 'act' && symKo === '감쌌다') return applyMask(t, MASKS.HAIR_WASH);
    if (kind === 'mood' && symKo === '편안') return applyMask(t, MASKS.COMFORT);
    return t;
  }

  function extractDeceased(rawSentence) {
    const raw = normalizeThai(String(rawSentence || '')).trim();
    const lower = raw.toLowerCase();
    const noToneVi = lower.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');

    const mapRole = tok => {
      const t = String(tok || '').toLowerCase();
      if (/장인|장모|시어머니|시아버지|시부모|father-in-law|mother-in-law|in-law/.test(t)) return { role: 'relative', labelKo: '돌아가신 집안 어른' };
      if (/아버지|아빠|어머니|엄마|부모|father|dad|mother|mom|mum|parent|พ่อ|แม่|bố|ba|cha|mẹ|má|bo|me/.test(t)) return { role: 'parent', labelKo: '돌아가신 부모님' };
      if (/남편|아내|와이프|부인|배우자|husband|wife|spouse|partner|สามี|ภรรยา|chồng|vợ|chong|vo/.test(t)) return { role: 'spouse', labelKo: '돌아가신 배우자' };
      if (/선생님|은사|스승|teacher|professor|mentor|ครู|อาจารย์|thầy|cô giáo|thay/.test(t)) return { role: 'teacher', labelKo: '돌아가신 은사님' };
      if (/친구|지인|선배|후배|friend|เพื่อน|bạn|ban/.test(t)) return { role: 'friend', labelKo: '떠난 친구·지인' };
      if (/강아지|개|고양이|반려|애완|무지개다리|rainbow|dog|cat|pet|หมา|สุนัข|แมว|chó|mèo|cho|meo/.test(t)) return { role: 'pet', labelKo: '떠난 반려동물' };
      if (/할머니|할아버지|외할머니|외할아버지|친할머니|친할아버지|조상|grand|ancestor|ตา|ยาย|ปู่|ย่า|ông|bà|ong|ba/.test(t)) return { role: 'grandparent', labelKo: '돌아가신 조상님' };
      if (/남동생|여동생|큰형|작은형|큰누나|작은누나|친누나|친언니|친오빠|친동생|형제|자매|친형|형|오빠|누나|언니|동생|사촌|삼촌|외삼촌|큰아버지|작은아버지|큰어머니|작은어머니|이모|고모|조카|자식|아들|딸|brother|sister|sibling|uncle|aunt|cousin|nephew|niece|son|daughter|พี่|น้อง|ลุง|ป้า|น้า|อา|หลาน|anh|chi|em|chu|co|di|cau/.test(t)) return { role: 'relative', labelKo: '먼저 떠난 가족' };
      return { role: 'relative', labelKo: '떠난 고인' };
    };

    const koSilent = /말없이|아무\s*말\s*없이|조용히\s*서/.test(raw);
    const koMeal = /밥을\s*차려|밥상|음식을\s*차려|밥을\s*주|차려\s*주/.test(raw);

    if (/무지개\s*다리|rainbow\s+bridge/i.test(raw)) {
      return { role: 'pet', labelKo: '떠난 반려동물', whoWord: '무지개다리', silent: koSilent, meal: koMeal };
    }

    const koMod = '(?:돌아가신|죽은|세상을\\s*(?:떠난|뜨신|뜬)|먼저\\s*(?:간|가신|떠난|떠나신|보낸)|하늘(?:나라)?(?:로)?\\s*(?:간|가신)|고인이\\s*(?:된|되신)|별세한|작고한|떠난)';
    const koRel = '(외할머니|외할아버지|친할머니|친할아버지|할머니|할아버지|조상님|조상|아버지|어머니|아빠|엄마|부모님|부모|장인어른|장인|장모님|장모|시어머니|시아버지|시부모님|시부모|남편|아내|와이프|부인|배우자|남동생|여동생|큰형|작은형|큰누나|작은누나|친누나|친언니|친오빠|친동생|형제|자매|사촌|친형|형|오빠|누나|언니|동생|삼촌|외삼촌|큰아버지|작은아버지|큰어머니|작은어머니|이모|고모|조카|자식|아들|딸|가족|친구|지인|선배|후배|선생님|은사님|은사|스승|강아지|반려견|반려묘|반려동물|애완견|애완동물|고양이|개|분)';
    const koRe1 = new RegExp(koMod + '\\s*(?:우리\\s+|내\\s+|저희\\s+|친\\s*)?' + koRel);
    const km1 = raw.match(koRe1);
    if (km1) {
      const info = mapRole(km1[1]);
      return { ...info, whoWord: km1[1], silent: koSilent, meal: koMeal };
    }
    const koRe2 = new RegExp(koRel + '(?:이|가|은|는)?\\s+(?:(?:작년에|재작년에|오래전에|예전에|몇\\s*년\\s*전에|얼마\\s*전에|일찍)\\s+)?(?:먼저\\s*(?:떠났|갔|가셨|떠나셨)|세상을\\s*(?:떠났|떴|뜨셨)|하늘(?:나라)?(?:로)?\\s*(?:갔|가셨)|돌아가셨는데)');
    const km2 = raw.match(koRe2);
    if (km2 && !/(?:돌아가시는|죽는)\s*꿈/.test(raw)) {
      const info = mapRole(km2[1]);
      return { ...info, whoWord: km2[1], silent: koSilent, meal: koMeal };
    }

    const enRel = '(father-in-law|mother-in-law|father|dad|mother|mom|mum|parents?|husband|wife|spouse|partner|grandmother|grandma|grandfather|grandpa|brother|sister|sibling|son|daughter|uncle|aunt|cousin|nephew|niece|relatives?|teacher|professor|mentor|friend|dog|cat|pet)';
    const enRe1 = new RegExp('\\b(?:my|our|the)?\\s*(?:dead|late|deceased|passed[- ]away|departed)\\s+' + enRel + '\\b', 'i');
    const em1 = lower.match(enRe1);
    if (em1) {
      const info = mapRole(em1[1]);
      return { ...info, whoWord: em1[1], silent: /\bsilent(?:ly)?\b|\bwithout speaking\b|\bsaid nothing\b/.test(lower), meal: /\bcooked\b|\bmade (?:me )?(?:food|a meal|dinner|breakfast)\b/.test(lower) };
    }
    const enRe2 = new RegExp('\\b' + enRel + '\\s+who\\s+(?:passed\\s+away|died)\\b', 'i');
    const em2 = lower.match(enRe2);
    if (em2) {
      const info = mapRole(em2[1]);
      return { ...info, whoWord: em2[1], silent: /\bsilent(?:ly)?\b|\bwithout speaking\b|\bsaid nothing\b/.test(lower), meal: /\bcooked\b|\bmade (?:me )?(?:food|a meal|dinner|breakfast)\b/.test(lower) };
    }

    const thRe = /(?:คุณ)?(บิดา|มารดา|บุพการี|บรรพบุรุษ|อาม่า|ทวด|พ่อ|แม่|ตา|ยาย|ปู่|ย่า|สามี|ภรรยา|แฟน|พี่ชาย|พี่สาว|น้องชาย|น้องสาว|พี่|น้อง|ลุง|ป้า|น้า|อา|หลาน|ครู|อาจารย์|เพื่อน|ญาติ|คนรู้จัก|หมา|สุนัข|แมว)(?:ที่)?(?:เสียชีวิตไปแล้ว|เสียชีวิตแล้ว|เสียไปนานแล้ว|เสียไปแล้ว|ตายไปแล้ว|ล่วงลับไปแล้ว|ล่วงลับ|จากไปแล้ว|จากไปนานแล้ว|เสีย(?=$|\s))/;
    const tm = raw.match(thRe);
    if (tm) {
      const info = mapRole(tm[1]);
      return { ...info, whoWord: tm[1], silent: /เงียบ/.test(raw), meal: /ทำกับข้าว|ทำอาหาร/.test(raw) };
    }

    const viRe = /\b(bo|ba|cha|me|ma|ong noi|ba noi|ong ngoai|ba ngoai|ong|ba|chong|vo|anh trai|chi gai|em trai|em gai|con trai|con gai|anh|chi|em|chu|co|di|cau|thay|ban|nguoi than|nguoi nha|nguoi|cho|meo)(?:\s+minh)?\s+(?:da\s+mat|da\s+khuat|da\s+qua\s+doi|qua\s+co)\b|\b(nguoi than|nguoi nha)\s+minh\s+mat\b|\b(nguoi)\s+mat(?=$|[\s,])/;
    const vm = noToneVi.match(viRe);
    if (vm) {
      const tok = vm[1] || vm[2] || vm[3];
      const info = mapRole(tok);
      return { ...info, whoWord: tok, silent: /\bim lang\b/.test(noToneVi), meal: /\bnau com\b|\bnau an\b/.test(noToneVi) };
    }

    return null;
  }

  function extractHybrids(rawSentence) {
    const clean = String(rawSentence || '').replace(/\s+/g, ' ').trim();
    const found = [];
    const seen = new Set();

    const stripPart = s => String(s || '')
      .replace(/(?:인|이|의|로|으로|처럼|같은|모습|형태).*$/, '')
      .trim();

    const isHumanWord = w => /(사람|여자|남자|여성|여인|아기|아이|애|연인|엄마|아빠|할머니|할아버지|인간)/.test(w);
    const isSnakeWord = w => /(뱀|구렁이|독사|코브라|백사)/.test(w);
    const findAnimal = w => {
      const animals = ['뱀', '호랑이', '용', '돼지', '개', '고양이', '물고기', '새', '거북이', '소', '말', '쥐', '곰', '사슴', '토끼', '벌레', '거미'];
      return animals.find(a => w.includes(a)) || null;
    };

    const pairPatterns = [
      /상반신[은는이가]?\s*([가-힣a-zA-Z]{1,12})[^.\n]{0,10}[,\s]+하반신[은는이가]?\s*([가-힣a-zA-Z]{1,12})/g,
      /위[에는는]?\s*([가-힣]{1,10}).{0,8}아래[에는는]?\s*([가-힣]{1,10})/g,
      /머리[는가]?\s*([가-힣]{1,10}).{0,8}몸[은이가]?\s*([가-힣]{1,10})/g,
      /반[은는]?\s*([가-힣]{1,10}).{0,6}반[은는]?\s*([가-힣]{1,10})/g,
    ];
    for (const re of pairPatterns) {
      for (const m of clean.matchAll(re)) {
        const a = stripPart(m[1]);
        const b = stripPart(m[2]);
        const humanA = isHumanWord(a), humanB = isHumanWord(b);
        const snakeHit = isSnakeWord(a) || isSnakeWord(b);
        const animalHit = findAnimal(a) || findAnimal(b);
        if (humanA || humanB || animalHit) {
          const hid = (humanA || humanB) && snakeHit ? 'human_snake' : 'human_animal';
          if (!seen.has(hid)) {
            seen.add(hid);
            found.push({ id: hid, upper: a, lower: b, matchedText: m[0] });
          }
        }
      }
    }

    if (!seen.has('human_snake') && !seen.has('human_animal')) {
      const lowerPairRe = /(여성|여자|남성|남자|사람|여인|인간|애인|누군가)[이가은는]?\s*(?:있었는데|있었으나|나왔는데|였는데|인데|의)?[^.!\n]{0,20}하반신[은는이가]?\s*([가-힣a-zA-Z]{1,10})/g;
      for (const m of clean.matchAll(lowerPairRe)) {
        const up = stripPart(m[1]) || '사람';
        const lo = stripPart(m[2]);
        const snakeHit = isSnakeWord(lo);
        const animalHit = findAnimal(lo);
        if (snakeHit || animalHit) {
          const hid = snakeHit ? 'human_snake' : 'human_animal';
          if (!seen.has(hid)) {
            seen.add(hid);
            found.push({ id: hid, upper: up, lower: lo, matchedText: m[0] });
          }
        }
      }
    }
    if (!seen.has('human_snake') && !seen.has('human_animal')) {
      const soloLowerRe = /하반신[은는이가]?\s*(뱀|구렁이|독사|코브라|백사|물고기|인어|호랑이|용|짐승|동물|snake)/gi;
      for (const m of clean.matchAll(soloLowerRe)) {
        const lo = stripPart(m[1]);
        const hid = isSnakeWord(lo) ? 'human_snake' : 'human_animal';
        if (!seen.has(hid)) {
          seen.add(hid);
          found.push({ id: hid, upper: '사람', lower: lo, matchedText: m[0] });
        }
      }
    }
    if (!seen.has('human_snake')) {
      const enHybridRe = /\bhalf[- ](?:woman|man|human|person)\b[^.\n]{0,24}\bhalf[- ](snake|serpent)\b|\bupper\s+body\b[^.\n]{0,20}\blower\s+body\b[^.\n]{0,16}(snake|serpent)/gi;
      for (const m of clean.matchAll(enHybridRe)) {
        seen.add('human_snake');
        found.push({ id: 'human_snake', upper: 'person', lower: 'snake', matchedText: m[0] });
        break;
      }
    }

    const transRe = /([가-힣]{1,10})(?:이|가)\s+(?:[가-힣]{1,8}\s+){0,3}([가-힣]{1,10})(?:으?로)\s*(?:변했|변하|변해|바뀌|바꼈|둔갑)/g;
    for (const m of clean.matchAll(transRe)) {
      if (!seen.has('transform')) {
        seen.add('transform');
        found.push({ id: 'transform', from: stripPart(m[1]), to: stripPart(m[2]), matchedText: m[0] });
      }
    }

    const talkRe1 = /(?:말을?\s*하|말하)(?:는|던)\s*(뱀|개|강아지|고양이|호랑이|돼지|용|새|물고기|거북이)/g;
    const talkRe2 = /(뱀|강아지|고양이|호랑이|돼지|용|거북이|개)(?:가|이)?\s+(?:[가-힣]{1,8}\s+){0,4}(?:말을\s*하|말하|말했|말해)/g;
    for (const m of [...clean.matchAll(talkRe1), ...clean.matchAll(talkRe2)]) {
      if (!seen.has('talking_animal')) {
        seen.add('talking_animal');
        found.push({ id: 'talking_animal', animal: m[1], matchedText: m[0] });
      }
    }

    return found;
  }

  function parseClause(clauseNorm) {
    const out = {
      sym: [], color: [], size: [], act: [], who: [], look: [], type: [], mood: [],
      interactions: [], modifiers: [],
    };
    const t = clauseNorm;

    const baseT = applyMask(t, MASKS.TRAFFIC);
    const hasKo = /[가-힣]/.test(baseT);
    const hasTh = /[\u0E00-\u0E7F]/.test(baseT);
    const hasLat = /[a-z]/i.test(baseT);

    for (const s of SYMBOLS) {
      const preHit =
        (hasKo && s._ko.some(w => hit(baseT, w))) ||
        (hasTh && s._th.some(w => hit(baseT, w))) ||
        (hasLat && s._lat.some(w => hit(baseT, w)));
      if (!preHit) continue;
      const src = maskAllForKind(baseT, 'sym', s.ko);
      if (src === baseT ||
        (hasKo && s._ko.some(w => hit(src, w))) ||
        (hasTh && s._th.some(w => hit(src, w))) ||
        (hasLat && s._lat.some(w => hit(src, w)))) {
        out.sym.push(s.ko);
      }
    }

    if (!out.sym.includes('이빨')) {
      if (/(^|\s)(이가|이를|이는)\s+(\S+\s+){0,4}(빠졌|빠졋|빠지|빠져|부러|깨졌|깨지|뽑|흔들|썩|시리|시려|아파|아팠|쏟아)/.test(t)) {
        out.sym.push('이빨');
      } else {
        const tm = t.match(/(?:^|[\s,])(이[가-힣])\s*(?:이|가|을|를)?\s*(?:빠지|빠졌|빠진|뽑|부러|깨지|흔들|쏟아지)/);
        if (tm && !/^(?:이것|이거|이게|이건|이곳|이름|이유|이번|이상|이내|이미|이제|이전|이후|이하|이외|이쪽|이불)$/.test(tm[1])) {
          out.sym.push('이빨');
        }
      }
    }
    if (!out.sym.includes('피·출혈') && /(^|\s)(피가|피를|피도)\s+(?:\S+\s+){0,4}(흐르|흘러|흘렀|흘리|쏟아|튀|터지|터졌|멈추지|안\s*멈|고여|고였)/.test(t)) {
      out.sym.push('피·출혈');
      if (!out.act.includes('피났다')) out.act.push('피났다');
    }

    if (matchNounVerb(t, 'hair_cut', ['머리', '앞머리', '뒷머리', '머리카락', '긴머리'], KO_VERB_FORMS.cut, true)) {
      if (!out.sym.includes('머리카락')) out.sym.push('머리카락');
      if (!out.act.includes('잘랐다')) out.act.push('잘랐다');
    }
    const examDrop = matchNounVerb(t, 'exam_drop', ['시험', '수능', '면접', '테스트', '합격'], KO_VERB_FORMS.drop, false);
    const examFail = examDrop ||
      matchNounVerb(t, 'exam_late', ['시험', '수능', '면접', '테스트', '수업'], KO_VERB_FORMS.late, false) ||
      matchNounVerb(t, 'exam_ruin', ['시험', '수능', '면접', '테스트'], KO_VERB_FORMS.ruin, false);
    if (examFail) {
      if (!out.sym.includes('시험·지각')) out.sym.push('시험·지각');
      if (!out.act.includes('놓쳤다')) out.act.push('놓쳤다');
      if (examDrop && !/(절벽|옥상|건물|하늘|계단|다리|비행기)/.test(t)) {
        out.sym = out.sym.filter(s => s !== '추락·떨어짐');
      }
    }
    if (matchNounVerb(t, 'baby_birth', ['아기', '아이', '아들', '딸', '쌍둥이'], KO_VERB_FORMS.birth, true)) {
      if (!out.sym.includes('아기·출산')) out.sym.push('아기·출산');
      if (!out.act.includes('낳았다')) out.act.push('낳았다');
    }
    if (!out.sym.includes('개·강아지')) {
      const dogSrc = maskAllForKind(t, 'sym', '개·강아지');
      if (/(?:^|[\s,])(?:하얀|흰|검은|까만|누런|갈색|작은|큰|아기|새끼|어린|예쁜|귀여운|사나운|미친|길|유기|떠돌이)\s*개(?:가|를|는|도|와|랑|한테|에게|들이|들|\s|$|,)/.test(dogSrc) ||
          /(?:^|[\s,])개\s+(?:꿈|물|짖|나오|나온|보|봤|쫓|따라|키우|죽|다치|도망|안|쓰다듬|산책|밥)/.test(dogSrc)) {
        out.sym.push('개·강아지');
      }
    }
    if (!out.sym.includes('불') && matchNounVerb(t, 'fire_out', ['불', '화재', '산불', '집불'], KO_VERB_FORMS.breakout, true)) {
      const fireSrc = applyMask(t, MASKS.FIRE);
      if (matchNounVerb(fireSrc, 'fire_out', ['불', '화재', '산불', '집불'], KO_VERB_FORMS.breakout, true)) {
        out.sym.push('불');
      }
    }
    const carSrc = maskAllForKind(t, 'sym', '자동차');
    const carHit = matchNounVerb(carSrc, 'car_act', ['차', '자동차', '승용차', '트럭', '버스', '오토바이'], KO_VERB_FORMS.ride.concat(KO_VERB_FORMS.buy, KO_VERB_FORMS.lose, ['도난', '사고', '충돌', '추돌', '박', '부딪', '고장', '훔치', '훔쳐', '주차', '운전']), true);
    if (carHit) {
      if (!out.sym.includes('자동차')) out.sym.push('자동차');
      if (matchNounVerb(carSrc, 'car_lose', ['차', '자동차', '승용차'], KO_VERB_FORMS.lose.concat(['도난', '훔치', '훔쳐']), true) && !out.act.includes('잃었다')) {
        out.act.push('잃었다');
      }
    }
    if (isCarBought(carSrc)) {
      if (!out.sym.includes('자동차')) out.sym.push('자동차');
      if (!out.act.includes('받았다')) out.act.push('받았다');
      if (!/계약서|서류|문서|도장|서명|사인|contract|document|สัญญา|เอกสาร|hợp đồng|giấy tờ/i.test(t)) out.sym = out.sym.filter(s => s !== '문서·계약서');
    }
    if (matchNounVerb(t, 'person_kill', ['사람', '누군가', '남', '아빠', '엄마', '친구', '적', '괴한', '도둑'], KO_VERB_FORMS.kill, true)) {
      if (!out.sym.includes('죽음·장례')) out.sym.push('죽음·장례');
      if (!out.act.includes('죽였다')) out.act.push('죽였다');
    }
    if (matchNounVerb(t, 'someone_chase', ['누가', '누군가', '괴한', '범인', '사람', '남자', '여자', '도둑', '귀신', '좀비'], KO_VERB_FORMS.chase, true)) {
      if (!out.sym.includes('추격·도망')) out.sym.push('추격·도망');
      if (!out.act.includes('쫓아왔다')) out.act.push('쫓아왔다');
    }
    if (matchNounVerb(t, 'affair_cheat', ['바람'], KO_VERB_FORMS.cheat, true)) {
      if (!out.sym.includes('외도·이혼')) out.sym.push('외도·이혼');
    }

    const SINGLE_CHAR_KO_TABLE = [
      ['금', '금', null],
      ['집', '집·이사', null],
      ['차', '자동차', null],
      ['강', '물', null],
      ['총', '칼·무기', null],
      ['약', '병원·치료', null],
      ['칼', '칼·무기', null],
      ['옷', '옷', null],
      ['문', '집·이사', null],
      ['길', '길·바닥', null],
      ['물', '물', null],
      ['불', '불', null],
      ['꽃', '꽃', null],
      ['소', '소·황소', null],
      ['쥐', '쥐', null],
      ['코', '손·발·얼굴', null],
      ['입', '손·발·얼굴', null],
      ['귀', '손·발·얼굴', null],
      ['발', '손·발·얼굴', null],
      ['손', '손·발·얼굴', null],
      ['털', '머리카락', null],
      ['방', '집·이사', null],
      ['땅', '산·나무·숲', null],
      ['무', '채소·곡식', null],
      ['죽', '음식·밥상·잔치상', null],
      ['떡', '음식·밥상·잔치상', null],
      ['밥', '음식·밥상·잔치상', null],
      ['술', '술·담배', null],
      ['돈', '돈·지폐', null],
      ['피', '피·출혈', null],
      ['똥', '똥', null],
    ];
    for (const [ch, symKo] of SINGLE_CHAR_KO_TABLE) {
      if (out.sym.includes(symKo)) continue;
      const src = maskAllForKind(t, 'sym', symKo);
      const code = ch.charCodeAt(0) - 0xAC00;
      const hasBatchim = code >= 0 && code < 11172 && (code % 28 !== 0);
      const josaPart = hasBatchim
        ? '(?:이|을|은|도|만|에|으로|로|과|랑)'
        : '(?:가|를|는|도|만|에|로|와|랑)';
      const tokenRe = new RegExp('(?:^|[\\s,])' + ch + josaPart + '?(?=$|[\\s,])');
      if (tokenRe.test(src)) {
        if (ch === '강' && /(?:^|[\s,])(?:강의|강도)(?=$|[\s,])/.test(src)) continue;
        if (ch === '약' && (/(?:^|[\s,])약도(?=$|[\s,])/.test(src) || /(?:약\s*\d+)/.test(t))) continue;
        if (ch === '문' && (/(?:교문|시험|고사장|교실|학교|회사|사무실|가게|매장|병원|화장실|엘리베이터|승강기|버스|지하철|기차|비행기|은행|공장)/.test(t) || /(?:^|[\s,])문의(?=$|[\s,])/.test(src))) continue;
        if (ch === '방' && /(?:방\s*금|한\s*방)/.test(t)) continue;
        if (ch === '손' && /(?:손\s*위|손에\s*잡|두\s*손)/.test(t)) continue;
        if (ch === '입' && /(?:한\s*입)/.test(t)) continue;
        if (ch === '피' && !/(?:^|[\s,])피(?:가|를|도|에|로|만|와|과)?(?=$|[\s,])/.test(src)) continue;
        if (ch === '무' && !/(?:^|[\s,])무(?:가|를|도|에|와)?(?=$|[\s,])/.test(src)) continue;
        if (ch === '죽' && !/(?:^|[\s,])죽(?=$|[\s,])|(?:^|[\s,])죽(?:을|이)\s+(?:먹|끓|쑤|주|줬|받|사|샀)/.test(src)) continue;
        if (ch === '밥' && /(?:고양이|강아지|개|물고기|새|돼지|소|말|토끼|햄스터|동물)/.test(t) && /밥\s*(?:주|줬|준|먹이)/.test(t)) continue;
        out.sym.push(symKo);
      }
    }
    if (!out.sym.includes('돈·지폐')) {
      const mSrc = maskAllForKind(t, 'sym', '돈·지폐');
      if (/(?:^|[\s,])돈(?:뭉치|다발|봉투|주웠|줍|받|버는|벌|잃|세는|빌리)/.test(mSrc)) {
        out.sym.push('돈·지폐');
      }
    }
    if (!out.sym.includes('비·눈·번개') && (/(?:^|[\s,])비(?:가|를|는|도)?\s+(?:꿈|오|왔|온|내리|내려|내렸|내린|맞|쏟아|그치|그쳤)/.test(t) || /(?:먹구름|검은|천둥|번개|폭우|소나기)\s+비(?=$|[\s,])/.test(t))) {
      out.sym.push('비·눈·번개');
    }
    if (!out.sym.includes('산·나무·숲') && !/(?:집|차|옷|신발|가방|물건|선물|건물|표)\s*산(?=$|[\s,])/.test(t) && (/(?:^|[\s,])산(?:이|을|에|에서|으로)?\s+(?:꿈|오르|올라|타|탔|넘|건너|무너|정상|속|길)/.test(t) || /(?:큰|높은|푸른|깊은|가파른)\s+산(?=$|[\s,])/.test(t))) {
      out.sym.push('산·나무·숲');
    }
    if (!out.sym.includes('새')) {
      const bSrc = maskAllForKind(t, 'sym', '새')
        .replace(NEW_NOUN_RE, m => ' '.repeat(m.length));
      if (/(?:^|[\s,])새(?:가|를|는|도|와|랑)?(?=$|[\s,])/.test(bSrc)) out.sym.push('새');
    }
    if (!out.sym.includes('배')) {
      const bShipSrc = maskAllForKind(t, 'sym', '배');
      if (/(?:^|[\s,])배(?:를|가|에|는)?\s+(?:타|탔|탄|놓치|놓쳤|가라앉|뒤집|타고|출항|건너)/.test(bShipSrc)) {
        out.sym.push('배');
      }
    }
    if (!out.sym.includes('말·백마')) {
      const hSrc = maskAllForKind(t, 'sym', '말·백마');
      if (/(?:^|[\s,])말(?:을|이|에)?\s+(?:타|탔|탄|달리|뛰|몰)|(?:큰|흰|하얀|검은|갈색)\s+말(?=$|[\s,])/.test(hSrc)) {
        out.sym.push('말·백마');
      }
    }
    if (!out.sym.includes('비·눈·번개') && /(?:^|[\s,])눈(?:이|을)?\s+(?:오|왔|온|내리|내려|내렸|쌓이|쌓였)|(?:하얀|흰|함박)\s+눈(?=$|[\s,])/.test(t)) {
      out.sym.push('비·눈·번개');
    }
    if (!out.sym.includes('과일') && /(?:^|[\s,])밤(?:을|이)?\s+(?:줍|주웠|주운|따|땄|먹|까|삶|굽|구웠)/.test(t)) {
      out.sym.push('과일');
    }
    if (!out.sym.includes('싸움·전쟁·승부') && /(?:^|[\s,])맞는(?:\s*꿈)?(?=$|[\s,])/.test(t) && !/(?:비|주사|침|약|잘|딱|옷|신발)\s*맞는/.test(t)) {
      out.sym.push('싸움·전쟁·승부');
    }
    if (out.sym.length === 0) {
      if (/(?:^|[\s,])놓치는(?:\s*꿈)?(?=$|[\s,])/.test(t)) out.sym.push('길 잃음·헤맴');
      else if (/(?:^|[\s,])부서지/.test(t)) out.sym.push('지진·무너짐');
    }
    if (out.sym.includes('아기·출산') && /태어/.test(t) &&
        !/(?:아기|아이|동생|아들|딸|임신|출산|분만|사람|엄마|아내|부인|여자|쌍둥이|vợ|người)/.test(t) &&
        out.sym.some(s => SYM_BY_KO[s] && SYM_BY_KO[s].cat === '동물')) {
      out.sym = out.sym.filter(s => s !== '아기·출산');
    }
    if (!out.sym.includes('자동차') && /(?:^|[\s,])사고(?=$|[\s,])/.test(t) && !/(?:사과|사고방식|사고력)/.test(t)) {
      out.sym.push('자동차');
    }
    if ((out.sym.includes('상사·동료') || out.sym.includes('회사·학교')) && /(?:해고|권고사직|잘렸|퇴사|사표|\b(?:got|get|getting|was|were|being|been)\s+fired\b|\bfired\s+from\b|laid\s+off|ลาออกจากงาน|ไล่ออก|bị\s+sa\s+thải)/i.test(t)) {
      if (!out.act.includes('잃었다')) out.act.push('잃었다');
      if (!out.mood.includes('힘듦')) out.mood.push('힘듦');
    }
    if (out.sym.includes('화·꾸중')) {
      if (/(?:혼나|혼났|꾸중|야단맞|꾸지람|욕먹|다른\s*사람이\s*화|남이\s*화|상사가\s*화|엄마가\s*화|아빠가\s*화|scolded|โดนดุ|โดนด่า|bị\s+mắng|bị\s+chửi)/i.test(t)) {
        if (!out.act.includes('혼났다')) out.act.push('혼났다');
      } else if (/(?:내가\s*화|화내는|화냈|화를\s*내|소리\s*지르|소리지르|욕하고|욕하는|고함|yelling|shouting|screaming|ตะโกน|la\s+hét)/i.test(t)) {
        if (!out.who.includes('내가')) out.who.push('내가');
      }
    }
    if (out.sym.includes('전화·연락') && /(?:전화가\s*안|전화\s*안\s*되|연락이\s*안|끊겼|끊어졌|안\s*받|못\s*받|โทรศัพท์ไม่ติด)/i.test(t)) {
      if (!out.act.includes('놓쳤다')) out.act.push('놓쳤다');
    }

    if (!out.sym.includes('하늘 비행·날아오름') && !out.sym.includes('벌레') && !out.sym.includes('비행기') && !out.sym.includes('새') && (/(하늘|공중)[을에]?\s*(?:[가-힣]{1,8}\s*){0,3}(날아|날았)/.test(t) || /\b(flew|flying)\b[^,\n]{0,30}\b(air|sky|clouds|freely|high|arms|wings)\b/.test(t))) {
      out.sym.push('하늘 비행·날아오름');
      if (!out.act.includes('날았다')) out.act.push('날았다');
    }

    if ((out.sym.includes('비행기') || out.sym.includes('자동차') || out.sym.includes('배')) && !out.act.includes('빠졌다') && /(추락|고장|사고|부서지|부서졌|넘어지|넘어졌|넘어져|미끄러지|미끄러졌|자빠지|자빠졌|불시착|비상착륙|폭발|침몰|브레이크|운전대|핸들|들이받|충돌|추돌|brake|steering wheel|crash|crashed|skidded|collision|wrecked|accident|fell off|รถชน|เสียหลัก|ชนอย่างแรง|รถคว่ำ|รถล้ม|เกิดอุบัติเหตุ|เบรก|tai nạn|đâm xe|đâm vào|tông xe|va chạm|mất lái|mất phanh|bị ngã xe|té xe)/.test(t)) {
      out.act.push('빠졌다');
      if (out.sym.includes('자동차') && !/(절벽|옥상|건물|하늘|비행기)/.test(t)) {
        out.sym = out.sym.filter(s => s !== '다침·상처' && s !== '추락·떨어짐');
      }
    }
    if ((out.sym.includes('집·이사') || out.sym.includes('지진·무너짐')) && !out.act.includes('빠졌다') && /(무너졌|무너져|무너지|부서지|부서졌|깔렸|깔리|붕괴|collapsed)/.test(t)) {
      out.act.push('빠졌다');
    }
    if (out.sym.includes('칼·무기') && !out.act.includes('피났다') && /(찔렸|찔려|찔림|베였|베여|stabbed|stabbing)/.test(t)) {
      out.act.push('피났다');
    }
    if (out.sym.includes('군인·운동선수') && !out.act.includes('쫓아왔다') && /(군대|재입대|입대|끌려|훈련소|drafted)/.test(t)) {
      out.act.push('쫓아왔다');
    }
    if (out.sym.includes('추격·도망') && !out.mood.includes('힘듦') && /(가위눌|가위에\s*눌|몸이\s*안\s*움직|움직이지\s*않|발이\s*안\s*떨어|발이\s*안\s*움직|다리가\s*안\s*떨어|다리가\s*안\s*움직|말이\s*안\s*나|소리가\s*안\s*나|소리를\s*못\s*질|목소리가\s*안|sleep paralysis|paralyzed|ผีอำ|โดนผีอำ|ขยับตัวไม่ได้|bóng đè|ma đè|bong de|ma de|không cử động được)/.test(t)) {
      out.mood.push('힘듦');
    }
    if (out.sym.includes('시험·지각') && !out.act.includes('놓쳤다') && /(지각|늦잠|교문이\s*닫|못\s*들어|글씨가\s*안\s*보|문제가\s*안|하나도\s*모르|답을\s*못|답이\s*안|백지|못\s*풀|못\s*썼|못\s*쓰|overslept|locked out|late for|มาสาย|ตื่นสาย|ประตูปิด|đi muộn|trễ giờ|ngủ quên|không\s+làm\s+được\s+bài)/.test(t)) {
      out.act.push('놓쳤다');
      if (/(글씨가\s*안\s*보|문제가\s*안|하나도\s*모르|답을\s*못|답이\s*안|백지|못\s*풀|không\s+làm\s+được\s+bài)/.test(t) && !out.mood.includes('힘듦')) {
        out.mood.push('힘듦');
      }
    }
    if (out.sym.includes('시험·지각') && !out.act.includes('놓쳤다') && /(?:문이\s*닫|문\s*닫|đóng\s+cửa)/.test(t)) {
      out.act.push('놓쳤다');
    }
    if (out.sym.includes('길 잃음·헤맴') && !out.act.includes('도망쳤다') && /(출구가\s*없|출구\s*없|출구가\s*안|출구를\s*못|나가는\s*문이\s*없|나갈\s*곳이\s*없|갇혔|갇혀|no exit|trapped|หาทางออกไม่เจอ|không thấy lối ra|bị mắc kẹt)/.test(t)) {
      out.act.push('도망쳤다');
    }
    if (out.sym.includes('도둑·경찰') && !out.act.includes('잃었다') && /(소매치기|날치기|도둑맞|털렸|털리|pickpocket|mugged|mugging|ล้วงกระเป๋า|วิ่งราว|móc túi|giật túi)/.test(t)) {
      out.act.push('잃었다');
    }
    if ((out.sym.includes('산·나무·숲') || out.sym.includes('엘리베이터·계단')) && !out.act.includes('탔다') && /(정상에|올라가|올라갔|등반|climbed)/.test(t)) {
      out.act.push('탔다');
    }
    if (out.sym.includes('엘리베이터·계단') && !out.act.includes('빠졌다') && /(?:떨어|추락|급강하|고장|\bfalling\b|\bfell\b|\bdrop(?:ped|ping)?\b|\bcrash(?:ed|ing)?\b)/i.test(t)) {
      out.act.push('빠졌다');
    }
    if (out.sym.includes('다리·터널') && !out.act.includes('탔다') && /(건넜|건너|crossed)/.test(t)) {
      out.act.push('탔다');
    }
    if (out.sym.includes('해·달·별') && !out.look.includes('맑음') && /(해\s*뜨|해가\s*뜨|일출|보름달|sunrise)/.test(t)) {
      out.look.push('맑음');
    }
    if (out.sym.includes('다침·상처') && !out.act.includes('빠졌다') && /(?:넘어지|넘어졌|넘어져|미끄러지|미끄러졌|미끄러져|자빠지|자빠졌|\btripped\b|\bslipped\b|\bfell\s+down\b|หกล้ม|สะดุดล้ม|vấp\s+ngã|trượt\s+chân)/i.test(t)) {
      out.act.push('빠졌다');
    }
    if (/\b(?:won|winning)\b[^,\n]{0,28}\b(?:match|game|race|tournament|competition|championship|trophy|medal|first\s+place)\b/i.test(t)) {
      if (!out.sym.includes('싸움·전쟁·승부')) out.sym.push('싸움·전쟁·승부');
      if (!out.act.includes('이겼다')) out.act.push('이겼다');
    }
    if (out.sym.includes('거울·사진') && !out.act.includes('빠졌다') && /(깨졌|깨져|금이\s*갔|부서졌|broken|shattered)/.test(t)) {
      out.act.push('빠졌다');
    }

    for (const kind of ['color', 'size', 'act', 'who', 'look', 'type', 'mood']) {
      for (const val of Object.keys(WORDS[kind])) {
        const src = maskAllForKind(t, kind, val);
        if (WORDS[kind][val].some(w => hit(src, w))) {
          out[kind].push(val);
        }
      }
    }

    for (const iKey of Object.keys(INTERACTIONS)) {
      if (INTERACTIONS[iKey].words.some(w => hit(t, w))) {
        out.interactions.push(iKey);
      }
    }

    for (const mKey of Object.keys(MODIFIERS)) {
      if (MODIFIERS[mKey].some(w => hit(t, w))) {
        out.modifiers.push(mKey);
      }
    }

    if (out.sym.includes('이빨') && !out.size.includes('많음') && /(다\s*빠졌|다\s*빠져|전부\s*빠|모두\s*빠)/.test(t)) {
      out.size.push('많음');
    }
    if (out.sym.includes('이빨') && !out.mood.includes('편안') && (
      (/(썩은|아프던|아픈|아프거나|흔들리던|흔들리는|충치|사랑니|앓던)[^,\n]{0,22}(빠졌|빠져|빠지|뽑)/.test(t) && /(시원|후련|개운|홀가분|편안|좋았|기뻤|relieved|relief|felt good)/.test(t)) ||
      (/(ฟันผุ|ปวดฟัน|ฟันโยก)/.test(t) && /(โล่ง|สบาย|เบาใจ)/.test(t)) ||
      (/(răng sâu|đau răng|răng lung lay)/.test(t) && /(nhẹ|thoải mái|đỡ đau)/.test(t))
    )) {
      out.mood.push('편안');
    }

    const swarmT = t.replace(/(어릴|갈|올|잘|먹을|볼|할|있을|없을|그|이|예전)\s*때/g, '     ');
    if (!out.size.includes('많음') && /(벌레|뱀|개미|모기|파리|쥐|돼지|새|물고기|호랑이|거미|구더기)\s*(?:떼|때|들)/.test(swarmT)) {
      out.size.push('많음');
    }

    if (!out.act.includes('피났다')) {
      const pm = t.match(/(^|\s)(피|코피|잇몸피|피가|피도|피는|피를)\s*(?:(?!(?:안|못))[가-힣]{1,3}\s*)?(철철|줄줄|주르륵|뚝뚝|났|낫[음어아고서며다]|나[고서며다든음]|흐르|흘|터)/);
      if (pm) {
        const verbIdx = pm.index + pm[0].length - pm[3].length;
        const before = t.slice(0, verbIdx);
        if (!NEG_BEFORE.test(before) && !/(안|못)$/.test(before) && !NEG_AFTER.test(t.slice(pm.index + pm[0].length))) {
          out.act.push('피났다');
          if (!out.sym.includes('피·출혈') && !out.sym.includes('뱀') && !out.sym.includes('이빨')) {
            out.sym.push('피·출혈');
          }
        }
      }
    }

    if (!out.size.includes('큼') && /(^|\s)크게\s*(?:[가-힣]{0,2}\s*)?(번|나|났|타|터|치)/.test(t)) {
      out.size.push('큼');
    }
    if (out.sym.includes('불') && !out.act.includes('껐다') && ['껐', '끄고', '끄려', '꺼졌', '꺼지', '꺼버', '다꺼', '다 끄', '끄다', '꺼서', '불끄', '불 끄', 'put out', 'put it out'].some(w => hit(t, w))) {
      out.act.push('껐다');
    }
    if (out.sym.includes('똥') && !out.act.includes('쌌다') && ['^쌌', '^싸고', '^싸는', '^싸서', '^싸다', '눴', '누고', '누는', '누다'].some(w => hit(t, w))) {
      out.act.push('쌌다');
    }
    if (!out.act.includes('들어왔다') && /\b(walked|walks|walking|came|comes|coming|ran|runs|running|sneaked|burst|stepped|crawled|crawling|pouring|poured)\b(?:\s+\w+){0,2}\s+(into|inside|in\s+(?:through|thru|my|our|the))\b/.test(t) && !NEG_BEFORE.test(t.split(/\b(?:into|inside|in\s+(?:through|thru|my|our|the))\b/)[0])) {
      out.act.push('들어왔다');
    }
    if (!out.act.includes('안겼다') && /\b(hopped|jumped|leapt|climbed|crawled|ran|came|fell)\b(?:\s+\w+){0,2}\s+(into|in)\s+my\s+arms\b/.test(t)) {
      out.act.push('안겼다');
    }
    if (!out.act.includes('빠졌다') && /\b(fell|fall|falling|fallen)\b(?:\s+\w+){0,2}\s+(into|out)\b/.test(t) && !NEG_BEFORE.test(t.split(/\b(?:fell|fall|falling|fallen)\b/)[0])) {
      out.act.push('빠졌다');
    }
    if (!out.act.includes('받았다') && /เก็บ[^\s]{1,12}ได้/.test(t)) {
      out.act.push('받았다');
    }
    if (!out.mood.includes('좋음') && /(기분[이가은는도]?\s*(?:[가-힣]{1,3}\s*){0,2}좋)/.test(t)) {
      out.mood.push('좋음');
    }
    if (out.mood.includes('싫음') && out.mood.includes('무서움') && WORDS.mood.무서움.filter(w => w !== '소름').every(w => !hit(t, w))) {
      out.mood = out.mood.filter(m => m !== '무서움');
    }

    return out;
  }

  function mergeList(target, items) {
    for (const x of items) if (!target.includes(x)) target.push(x);
  }

  function splitIntoClauses(rawNorm) {
    const rawParts = rawNorm
      .replace(/((?:벌레|뱀|개미|모기|파리|쥐|돼지|새|물고기|호랑이|용|사람|친구|연인)(?:들)?)(?:과|와)\s+/g, '$1 |SPLIT| ')
      .replace(/((?:있었는데|있었으나|싫었으나|나와서|들어와서|느꼈다|행복했다|부쉈다|부셨다|했다))\s+/g, '$1 |SPLIT| ')
      .replace(/\s+(?:그리고|그런데|하지만|그러나|있어서|면서|다가|주변은)\s+/g, ' |SPLIT| ')
      .replace(/\s*,\s*/g, ' |SPLIT| ')
      .split('|SPLIT|')
      .map(p => ' ' + p.trim() + ' ')
      .filter(p => p.trim().length > 0);
    return rawParts.length ? rawParts : [rawNorm];
  }

  function findHighlightTokens(parsed) {
    const tokens = new Set();
    for (const symKo of parsed.sym) {
      const symObj = SYM_BY_KO[symKo];
      if (!symObj) continue;
      for (const w of symObj.words) tokens.add(w.replace(/^\^|\$$|\*$/g, ''));
    }
    for (const h of parsed.hybrids) {
      if (h.upper) tokens.add(h.upper);
      if (h.lower) tokens.add(h.lower);
    }
    for (const p of parsed.places) {
      const def = CONTEXT_LAYERS.places.find(x => x.id === p);
      if (def) for (const w of def.words) tokens.add(w.replace(/^\^|\$$/g, ''));
    }
    for (const per of parsed.persons) {
      const def = CONTEXT_LAYERS.persons.find(x => x.id === per);
      if (def) for (const w of def.words) tokens.add(w.replace(/^\^|\$$/g, ''));
    }
    return [...tokens].filter(t => t && (t.length >= 2 || ['뱀', '용', '똥', '물', '불', '피', '개', '소'].includes(t)));
  }

  function parseDreamV2(sentence) {
    const rawStr = String(sentence || '').trim();
    const rawNorm = normalizeText(rawStr);

    if (/(?:รัชกาลที่|ราชวงศ์|องค์ภา|องค์ที|ในหลวง|กรมหลวง)/.test(rawStr)) {
      return {
        text: rawStr,
        sym: [],
        symBindings: Object.create(null),
        clauses: [],
        global: { sym: [], color: [], size: [], act: [], who: [], look: [], type: [], mood: [], interactions: [], modifiers: [] },
        hybrids: [],
        persons: [],
        places: [],
        narratives: [],
        interactions: [],
        modifiers: [],
        moods: [],
        endMood: null,
        uncertainPair: null,
        isPassingOnly: false,
        deceasedMeta: null,
        disambiguate: null,
      };
    }

    const bareHit = matchBareSymbolQuery(rawStr);
    if (bareHit && bareHit.kind === 'homonym') {
      return {
        text: rawStr,
        sym: [],
        symBindings: Object.create(null),
        clauses: [],
        global: { sym: [], color: [], size: [], act: [], who: [], look: [], type: [], mood: [], interactions: [], modifiers: [] },
        hybrids: [],
        persons: [],
        places: [],
        narratives: [],
        interactions: [],
        modifiers: [],
        moods: [],
        endMood: null,
        uncertainPair: null,
        isPassingOnly: false,
        deceasedMeta: null,
        disambiguate: bareHit.disambiguate,
      };
    }
    if (bareHit && bareHit.kind === 'symbol') {
      const bSym = bareHit.symKo;
      const bp = parseClause(rawNorm);
      const isBareInherit = /유산(?:을|이)?\s*(?:상속|물려|받|남기|남겨|분배)|상속\s*유산/.test(rawNorm);
      const isBareMiscarriage = bSym === '아기·출산' && !isBareInherit && /(?:유산|사산|죽은\s*아기|아기를\s*잃|아기\s*잃|\bmiscarriage\b|\bmiscarried\b|\bmiscarry\b|\bstillbirth\b|\bstillborn\b|\blost\s+(?:my|the|our|a)\s+baby\b|แท้ง|คลอดลูกตาย|(?:^|[\s,])(?:sảy|sẩy|hư)\s*thai(?=$|[\s,])|thai\s+chết\s+lưu)/i.test(rawNorm);
      const bType = isBareMiscarriage
        ? bp.type.filter(x => x !== '임신').concat(bp.type.includes('유산') ? [] : ['유산'])
        : bp.type.slice();
      const bAct = isBareMiscarriage
        ? bp.act.filter(x => x !== '낳았다' && x !== '안겼다')
        : bp.act.slice();
      const bMap = Object.create(null);
      bMap[bSym] = {
        color: bp.color.slice(),
        size: bp.size.slice(),
        act: bAct,
        who: bp.who.slice(),
        look: bp.look.slice(),
        type: bType,
        mood: bp.mood.slice(),
        interactions: bp.interactions.slice(),
        modifiers: bp.modifiers.slice(),
        clauseIdxs: [0],
      };
      return {
        text: rawStr,
        sym: [bSym],
        symBindings: bMap,
        clauses: [{ idx: 0, isLast: true, text: rawNorm.trim(), parsed: { ...bp, sym: [bSym], type: bType, act: bAct } }],
        global: { ...bp, sym: [bSym], type: bType, act: bAct },
        hybrids: [],
        persons: [],
        places: [],
        narratives: [],
        interactions: bp.interactions.slice(),
        modifiers: bp.modifiers.slice(),
        moods: bp.mood.slice(),
        endMood: bp.mood.length ? bp.mood[bp.mood.length - 1] : null,
        uncertainPair: null,
        isPassingOnly: false,
        deceasedMeta: null,
        isMiscarriage: isBareMiscarriage,
        droppedObject: false,
        disambiguate: null,
      };
    }

    const clausesRaw = splitIntoClauses(rawNorm);

    const symBindings = Object.create(null);
    const clauseParsedList = [];
    const global = {
      sym: [], color: [], size: [], act: [], who: [], look: [], type: [], mood: [],
      interactions: [], modifiers: [],
    };
    const orphanMoods = [];

    for (let idx = 0; idx < clausesRaw.length; idx++) {
      const cText = clausesRaw[idx];
      const cp = parseClause(cText);
      clauseParsedList.push({ idx, isLast: idx === clausesRaw.length - 1, text: cText.trim(), parsed: cp });
      for (const k of Object.keys(global)) mergeList(global[k], cp[k]);

      if (cp.sym.length) {
        for (const symKo of cp.sym) {
          if (!symBindings[symKo]) {
            symBindings[symKo] = { color: [], size: [], act: [], who: [], look: [], type: [], mood: [], interactions: [], modifiers: [], clauseIdxs: [] };
          }
          symBindings[symKo].clauseIdxs.push(idx);
          for (const k of ['color', 'size', 'act', 'who', 'look', 'type', 'mood', 'interactions', 'modifiers']) {
            mergeList(symBindings[symKo][k], cp[k]);
          }
        }
      } else if (cp.mood.length) {
        mergeList(orphanMoods, cp.mood);
      }
    }

    const fullParse = parseClause(rawNorm);
    for (const k of Object.keys(global)) mergeList(global[k], fullParse[k]);
    for (const symKo of fullParse.sym) {
      if (!symBindings[symKo]) {
        symBindings[symKo] = { color: [], size: [], act: [], who: [], look: [], type: [], mood: [], interactions: [], modifiers: [], clauseIdxs: [] };
      }
    }

    if (orphanMoods.length) {
      for (const symKo of global.sym) {
        mergeList(symBindings[symKo].mood, orphanMoods);
      }
    }

    const deceasedMeta = extractDeceased(rawStr);
    let finalSyms = global.sym.slice();
    if (deceasedMeta) {
      if (!finalSyms.includes('조상')) finalSyms.unshift('조상');
      if (!symBindings['조상']) {
        symBindings['조상'] = { color: [], size: [], act: [], who: [], look: [], type: [], mood: [], interactions: [], modifiers: [], clauseIdxs: [] };
      }
      for (const k of ['act', 'look', 'mood', 'interactions', 'modifiers']) {
        mergeList(symBindings['조상'][k], global[k]);
      }
      if (deceasedMeta.meal && !symBindings['조상'].look.includes('선물')) {
        symBindings['조상'].look.push('선물');
      }
      const explicitFuneralOrReDeath = /(장례식|관에\s*누|시체|시신|다시\s*죽|다시\s*돌아가|funeral|corpse)/.test(rawNorm);
      if (!explicitFuneralOrReDeath) {
        finalSyms = finalSyms.filter(s => s !== '죽음·장례');
      }
      if (deceasedMeta.role === 'parent' || deceasedMeta.role === 'spouse' || deceasedMeta.role === 'relative' || deceasedMeta.role === 'grandparent') {
        finalSyms = finalSyms.filter(s => s !== '가족·부모');
      }
      if (deceasedMeta.role === 'friend') {
        finalSyms = finalSyms.filter(s => s !== '친구·지인');
      }
      if (deceasedMeta.role === 'teacher') {
        finalSyms = finalSyms.filter(s => s !== '스승·귀인' && s !== '상사·동료');
      }
      if (deceasedMeta.role === 'pet') {
        finalSyms = finalSyms.filter(s => s !== '개·강아지' && s !== '고양이' && s !== '비·눈·번개' && s !== '다리·터널');
      }
    } else if (finalSyms.includes('조상') && finalSyms.includes('죽음·장례')) {
      const explicitDeath = /(죽음|죽었|죽어|죽은|죽는|장례|시체|시신|death|died|dead|funeral|passed\s+away)/.test(rawNorm);
      if (!explicitDeath) finalSyms = finalSyms.filter(s => s !== '죽음·장례');
    }

    const isInheritanceLegacy = /유산(?:을|이)?\s*(?:상속|물려|받|남기|남겨|분배)|상속\s*유산/.test(rawNorm);
    const hasExplicitPregWord = /(?:임신|임산부|태아|만삭|산모|\bpregnant\b|\bpregnancy\b|\bunborn\b|\bfetus\b|\bfoetus\b|\bexpecting\s+a\s+(?:baby|child)\b|\b(?:was|am|is|were)\s+expecting\s+(?:and|when|but)\b|\bbaby\s+bump\b|mang\s+thai|có\s+bầu(?!\s+trời)|có\s+thai|thai\s+nhi|đang\s+bầu|mang\s+bầu|vợ\s+bầu|bầu\s+(?:được\s+)?\d+\s+tháng|khi\s+bầu|lúc\s+bầu|bà\s+bầu|bầu\s+bí|thai\s+kỳ|ตั้งครรภ์|ตั้งท้อง|ตอนท้อง|ขณะท้อง|ระหว่างท้อง|ช่วงท้อง|กำลังท้อง|คนท้อง|ท้องอยู่|ท้องแก่|ท้องอ่อน|ลูกในท้อง|เด็กในท้อง|ทารกในท้อง|ท้อง\s*(?:ได้\s*)?\d+\s*เดือน|(?:^|[\s,])ท้องแล้ว|ท้องโต|(?:ว่า|เมีย|ภรรยา|แฟน|พี่สาว|น้องสาว|ลูกสาว|เพื่อน|ตัวเอง|ฉัน|เรา)\s*ท้อง(?!ฟ้า|เสีย|อืด|ผูก|ร่วง|เดิน|ไส้|มีแผล|เป็นแผล|ถูก|โดน))/i.test(rawNorm);
    const isBellyInjuryOrAche = !hasExplicitPregWord && /(?:배를\s*(?:찔|맞|다쳐|다쳤|베)|복통|배탈|\bstabbed\s+in\s+(?:the\s+|my\s+)?(?:stomach|belly)\b|\bbelly\s+(?:wound|ache)\b|\bstomach\s*ache\b|đâm\s+vào\s+bụng|đau\s+bụng|แทง[^,\n]{0,6}ท้อง|ฟัน[^,\n]{0,6}ท้อง|ยิง[^,\n]{0,6}ท้อง|บาดเจ็บ[^,\n]{0,6}ท้อง|แผล[^,\n]{0,6}ท้อง|ปวดท้อง|ท้องเสีย|ท้องอืด|ท้องผูก|ท้องร่วง)/i.test(rawNorm);
    const hasDirectMiscarriage = !isInheritanceLegacy && !isBellyInjuryOrAche && /(?:유산(?:하|했|한|되|됐|을|이|\s|$|,)|사산|죽은\s*아기|아기가\s*죽|아기를\s*잃|아기\s*잃|태아를\s*잃|태아가\s*죽|(?:배\s*속|뱃속)[^,\n]{0,18}(?:잃|죽|잘못|사라|없어|멈|빠져)|\bmiscarriage\b|\bmiscarried\b|\bmiscarry\b|\bstillbirth\b|\bstillborn\b|\blost\s+(?:my|the|our|a)\s+(?:baby|pregnancy|child|fetus)\b|\blosing\s+(?:my|the|our|a)\s+(?:baby|pregnancy|child|fetus)\b|\bbaby\s+died\b|\bdead\s+baby\b|แท้ง|คลอดลูกตาย|ลูกตายในท้อง|เสียลูกในท้อง|(?:^|[\s,])(?:sảy|sẩy|hư)\s*thai(?=$|[\s,])|thai\s+chết\s+lưu|mất\s+thai|sinh\s+con\s+chết)/i.test(rawNorm);
    const hasPregCue = !isBellyInjuryOrAche && (hasExplicitPregWord || /(?:아기를\s*가|아기\s*가졌|배\s*속|뱃속|배가\s*(?:불러|불렀|부른|불룩)[^\n]{0,20}다리\s*사이|\bin\s+my\s+(?:womb|belly|stomach)\b|trong\s+bụng|ในท้อง)/i.test(rawNorm));
    const lossText = !hasPregCue ? rawNorm : rawNorm
      .replace(/죽은\s+(?!아기|애기|아이|태아)[가-힣]+/g, ' ')
      .replace(/([가-힣]+?)(을|를|이|가|은|는|도)\s+((?:[가-힣]+\s+)?)(잃|사라|없어|빠져나|흘러내|멈췄|잘못되|죽)/g, (m, noun, josa, mid, verb) =>
        (/(?:아기|애기|아이|애|태아|뱃속|속|배|심장|소리|심박|박동|태동|움직임|발길질|임신|자식|쌍둥이|첫째|둘째|셋째|양수|피|핏덩이|덩어리)$/.test(noun) || /^(?:갑자|같|많|깊|높)$/.test(noun)) ? m : ' ')
      .replace(/(?:지갑|가방|휴대폰|핸드폰|폰|반지|목걸이|귀걸이|열쇠|차키|신발|옷|돈|통장|카드|여권|시계|안경|우산|모자|길|남편|아내|엄마|아빠|친구|강아지|고양이)\s+(?:[가-힣]+\s+)?(?:잃|사라|없어|죽)/g, ' ')
      .replace(/\b(?:lost|losing)\s+(?:(?:my|the|a|an|our|his|her|some|all)\s+)*(?:\w+\s+)?(?:keys?|phone|cell\s*phone|wallet|purse|bag|ring|car|money|cash|passport|job|way|shoes?|house|home|dog|cat|husband|wife|mother|father|mom|dad|friend|boyfriend|girlfriend|hair|tooth|teeth|glasses|watch|clothes|luggage|ticket)\b/gi, ' ')
      .replace(/\b(?:my|the|a|an|our|his|her)\s+(?:\w+\s+)?(?:keys?|phone|wallet|purse|bag|ring|car|money|house|dog|cat|snake|bird|husband|wife|mother|father|mom|dad|grandmother|grandfather|grandma|grandpa|friend|boyfriend|girlfriend|neighbou?r|man|woman|people)\s+(?:(?:was|were|is|had|has|got|just|suddenly)\s+)*(?:lost|died|dead|disappeared|vanished|gone)\b/gi, ' ')
      .replace(/\bdead\s+(?:dog|cat|snake|bird|fish|man|woman|people|person|body|animal|relative|grandmother|grandfather|mother|father)\b/gi, ' ')
      .replace(/(?:chồng|vợ|mẹ|bố|ba|ông|bà|bạn|người|ví|điện\s+thoại|túi|xe|nhà|nhẫn|chìa\s+khóa|tiền|chó|mèo|rắn)(?:\s+(?:tôi|em|mình|của\s+tôi|của\s+em))?\s+(?:bị\s+|đã\s+|bỗng\s+)?(?:biến\s+mất|mất\s+tiêu|không\s+còn|trôi\s+mất)/gi, ' ')
      .replace(/(?:กระเป๋า|มือถือ|โทรศัพท์|แหวน|กุญแจ|เงิน|รถ|บ้าน|รองเท้า|สามี|แฟน|พ่อ|แม่|ยาย|ปู่|ย่า|เพื่อน|หมา|แมว|งู|ปลา|นก|ฟัน|ผม)[^,\n]{0,8}(?:หายไป|หลุด|ตาย)/g, ' ');
    const hasLossBleedCue = /(?:유산|사산|하혈|출혈|잃는|잃었|잃어|사라지|사라졌|사라져|없어지|없어졌|없어져|빠져나|흘러내|심장이\s*안|멈췄|잘못되|잘못됐|잘못돼|죽은|죽었|\blost\b|\blosing\b|\bdied\b|\bdead\b|\bdisappeared?\b|\bvanished?\b|\bgone\b|\bended\b|\bno\s+heartbeat\b|\bstopped\s+beating\b|bị\s+sảy|bị\s+sẩy|bị\s+hư|mất\s+con|mất\s+thai|biến\s+mất|mất\s+tiêu|không\s+còn|băng\s+huyết|ngừng\s+đập|trôi\s+mất|แท้ง|ตกเลือด|หายไป|หลุด|เสียลูก|ไม่ดิ้น|ไม่มีหัวใจ|ตาย)/i.test(lossText);
    const hasBloodCue = /(?:(?:^|[^가-힣]|[데서고중때에니은는이가])피(?:가|를|도|만|였|범벅|투성이|\s|$|[,.!?])|피로\s*(?:젖|물들|얼룩|뒤덮|흥건)|핏물|핏덩|\bblood(?:y)?\b|\bbleed(?:ing|s)?\b|\bbled\b|\bhemorrhag(?:e|ing)\b|\bspotting\b|(?:^|\s)(?:máu|huyết)(?=$|[\s,.!?])|เลือด)/i.test(rawNorm);
    const hasSafeBirth = /(?:낳|출산|태어나|태어났|\bgave\s+birth\b|\bwas\s+born\b|\bhealthy\s+baby\b|คลอด|sinh\s+(?:con|em|bé|được)|đẻ)/i.test(rawNorm);
    const isMiscarriage = hasDirectMiscarriage || (!isInheritanceLegacy && hasPregCue && (hasLossBleedCue || (hasBloodCue && !hasSafeBirth)));
    if (isMiscarriage) {
      if (!finalSyms.includes('아기·출산')) finalSyms.unshift('아기·출산');
      if (!symBindings['아기·출산']) {
        symBindings['아기·출산'] = { color: [], size: [], act: [], who: [], look: [], type: [], mood: [], interactions: [], modifiers: [], clauseIdxs: [] };
      }
      symBindings['아기·출산'].type = (symBindings['아기·출산'].type || []).filter(x => x !== '임신');
      if (!symBindings['아기·출산'].type.includes('유산')) symBindings['아기·출산'].type.push('유산');
      symBindings['아기·출산'].act = (symBindings['아기·출산'].act || []).filter(x => x !== '낳았다' && x !== '안겼다' && x !== '잃었다');
      finalSyms = finalSyms.filter(s => s !== '죽음·장례' && s !== '피·출혈');
      if (!/(?:손|발|얼굴|눈|코|입|\bhand\b|\bfoot\b|\bface\b|มือ|เท้า|หน้า|\btay\b|\bchân\b|\bmặt\b)/i.test(rawNorm)) {
        finalSyms = finalSyms.filter(s => s !== '손·발·얼굴');
      }
      if (!/(?:엄마|아빠|부모|남편|아내|동생|가족|mother|father|husband|wife|แม่|พ่อ|mẹ|bố)/.test(rawNorm)) {
        finalSyms = finalSyms.filter(s => s !== '가족·부모');
      }
    } else if (isBellyInjuryOrAche && !/(?:아기|애기|출산|\bbaby\b|\bbirth\b|em\s+bé|sinh\s+con|đẻ|ทารก|คลอด|ลูก|เด็ก)/i.test(rawNorm)) {
      finalSyms = finalSyms.filter(s => s !== '아기·출산');
    }

    const DROP_OBJ_TRANS = /(?:빠뜨|빠트|떨어뜨|떨어트|떨궜|떨구|\bdropped\s+(?:my\s+|the\s+|a\s+)?(?:\w+\s+){0,2}(?:into|in|down)\b|ทำ.{0,12}ตก(?:น้ำ|ท่อ|ส้วม)|làm\s+rơi.{0,16}(?:xuống|vào))/i;
    const DROP_OBJ_INTRANS = /(?:(?:반지|휴대폰|핸드폰|폰|스마트폰|지갑|가방|열쇠|차키|시계|신발|돈|금|보석|안경|모자|옷)(?:이|가|을|를)?[^,.\n]{0,16}(?:빠졌|빠져|빠지|떨어졌|떨어지)|\b(?:ring|phone|smartphone|wallet|bag|purse|keys?|watch|shoes|glasses)\b[^,.\n]{0,20}\b(?:fell|dropped)\s+(?:into|in|down)\b|(?:แหวน|มือถือ|กระเป๋า|กุญแจ)[^,\n]{0,14}(?:ตกน้ำ|ตกท่อ|ตกส้วม)|(?:nhẫn|điện thoại|ví|chìa khóa)[^,\n]{0,14}(?:rơi xuống|rớt xuống))/i;
    const droppedObject = (DROP_OBJ_TRANS.test(rawNorm) || DROP_OBJ_INTRANS.test(rawNorm)) &&
      finalSyms.some(s => SYM_BY_KO[s] && SYM_BY_KO[s].cat === '물건·재물' && s !== '자동차' && s !== '배' && s !== '비행기');
    if (droppedObject) {
      for (const s of finalSyms) {
        if (SYM_BY_KO[s] && SYM_BY_KO[s].cat === '물건·재물' && s !== '자동차' && s !== '배' && s !== '비행기' && symBindings[s]) {
          if (!symBindings[s].act.includes('잃었다')) symBindings[s].act.push('잃었다');
        }
      }
    }

    if (finalSyms.includes('부처님·보살') && global.interactions.includes('rescue')) {
      mergeList(symBindings['부처님·보살'].act, ['안겼다']);
      mergeList(symBindings['부처님·보살'].mood, ['편안']);
    }

    const hybrids = extractHybrids(rawStr);
    const persons = CONTEXT_LAYERS.persons.filter(p => {
      if (deceasedMeta && (p.id === '가족' || p.id === '남자' || p.id === '여자' || p.id === '직장인물')) return false;
      const src = (p.id === '여자' || p.id === '남자') ? applyMask(rawNorm, MASKS.LOVER_COMPOUND) : rawNorm;
      return p.words.some(w => hit(src, w));
    }).map(p => p.id);
    const places = CONTEXT_LAYERS.places.filter(pl => pl.words.some(w => hit(rawNorm, w))).map(pl => pl.id);
    const narratives = CONTEXT_LAYERS.narratives.filter(n => n.words.some(w => hit(rawNorm, w))).map(n => n.id);
    const LAUGH_CUE = /웃(?!옷|돈|어른|음꽃)|\blaugh|\bgiggl|หัวเราะ|(?:^|[\s,])cười(?=$|[\s,.])/i;
    const OTHER_CUE = /누가|누군가|사람|친구|남이|남들|그가|그녀|애들|다들|모두|옆에|someone|somebody|people|\bthey\b|friend|คน|เพื่อน|เขา|người|bạn|ai đó/i;
    if (!narratives.includes('웃음거리') && clauseParsedList.some(c => c.parsed.look.includes('더러움') && LAUGH_CUE.test(c.text) && OTHER_CUE.test((c.idx ? clauseParsedList[c.idx - 1].text + ' ' : '') + c.text) && !/내가\s*(?:크게\s*)?웃/.test(c.text))) {
      narratives.push('웃음거리');
    }
    if (narratives.includes('웃음거리') && finalSyms.length > 1) finalSyms = finalSyms.filter(s => s !== '웃음·노래');
    const narrativeAt = Object.create(null);
    for (const nId of narratives) {
      const def = CONTEXT_LAYERS.narratives.find(n => n.id === nId);
      const at = clauseParsedList.findIndex(c => def.words.some(w => hit(' ' + c.text + ' ', w)) || (nId === '웃음거리' && LAUGH_CUE.test(c.text)));
      narrativeAt[nId] = (at < 0 ? 99 : at) + 0.5;
    }

    if (places.includes('부엌') && symBindings['부엌·주방'] && !symBindings['부엌·주방'].act.includes('일했다') && global.act.includes('일했다')) {
      mergeList(symBindings['부엌·주방'].act, ['일했다']);
    }
    if (persons.includes('연인') && symBindings['연인·애인'] && !symBindings['연인·애인'].act.includes('일했다') && global.act.includes('일했다')) {
      mergeList(symBindings['연인·애인'].act, ['일했다']);
    }

    const guessMatch = rawStr.match(/([가-힣]{1,6})(?:인지|인가)\s+([가-힣]{1,6})(?:인지|인가)/);
    const uncertainPair = guessMatch ? [guessMatch[1], guessMatch[2]] : null;
    const isPassingOnly = /(지나가|지나갔|스쳐|스치고|밑으로|아래로|어른거리)/.test(rawNorm) && !global.interactions.includes('gain');
    if (uncertainPair && (global.interactions.includes('uncertain_shadow') || isPassingOnly)) {
      if (!global.interactions.includes('uncertain_shadow')) global.interactions.push('uncertain_shadow');
    }

    let endMood = null;
    for (let i = clauseParsedList.length - 1; i >= 0; i--) {
      const ms = clauseParsedList[i].parsed.mood;
      if (ms.length) { endMood = ms[ms.length - 1]; break; }
    }
    if (!endMood && global.mood.length) endMood = global.mood[global.mood.length - 1];
    if (global.interactions.includes('rescue') && !endMood) endMood = '편안';

    return {
      text: rawStr,
      sym: finalSyms,
      symBindings,
      clauses: clauseParsedList,
      global,
      hybrids,
      persons,
      places,
      narratives,
      narrativeAt,
      interactions: global.interactions,
      modifiers: global.modifiers,
      moods: global.mood.slice(),
      endMood,
      uncertainPair,
      isPassingOnly,
      deceasedMeta,
      isMiscarriage,
      droppedObject,
    };
  }

  function rankSymbols(activeSyms, parsed) {
    const hasHighTier = activeSyms.some(s => (SYM_BY_KO[s]?.tier || 2) >= 3);
    const hasHumanSnake = parsed.hybrids.some(h => h.id === 'human_snake');
    const hasAnimalOrDivine = activeSyms.some(other => SYM_BY_KO[other]?.cat === '동물' || SYM_BY_KO[other]?.cat === '신성·초월');
    const clauseCount = (parsed.clauses || []).length;
    let lastSymClause = -1;
    if (clauseCount >= 5 && activeSyms.length >= 4) {
      for (const s of activeSyms) for (const ci of (parsed.symBindings[s]?.clauseIdxs || [])) if (ci > lastSymClause) lastSymClause = ci;
    }
    const scored = activeSyms.map(symKo => {
      const symObj = SYM_BY_KO[symKo] || {};
      const bind = parsed.symBindings[symKo] || {};
      let score = (symObj.tier || 2) * 12;
      if (parsed.deceasedMeta && symKo === '조상') score += 45;
      if (parsed.isMiscarriage && symKo === '아기·출산') score += 45;
      if (parsed.droppedObject) {
        if (symObj.cat === '물건·재물') score += 26;
        if (symKo === '물' || symKo === '화장실' || symKo === '폭포·우물') score -= 22;
      }
      if (hasHumanSnake && symKo === '뱀') score += 45;
      if (symKo === '추격·도망' && ((bind.mood || []).includes('힘듦') || ((bind.act || []).includes('도망쳤다') && activeSyms.includes('손·발·얼굴')))) score += 28;
      if (symKo === '길 잃음·헤맴' && (bind.act || []).includes('도망쳤다') && !activeSyms.includes('불') && !activeSyms.includes('물') && !activeSyms.includes('지진·무너짐')) score += 14;
      if (symKo === '옷' && (bind.type || []).includes('알몸')) score += 24;
      if (symKo === '도둑·경찰' && (bind.act || []).includes('잃었다')) score += 16;
      if (symKo === '시험·지각' && ((bind.act || []).includes('놓쳤다') || activeSyms.includes('문서·계약서'))) score += 18;
      if (symKo === '아기·출산' && (bind.act || []).includes('낳았다')) score += 26;
      if (symKo === '죽음·장례' && !parsed.deceasedMeta && activeSyms.includes('조상')) score += 30;
      const isHumanKill = /(?:사람|누군가|남|아빠|엄마|친구|적|괴한|살인|살해|giết\s+người|murder|killed\s+(?:a\s+)?(?:person|man|woman|someone))/.test(parsed.text.toLowerCase());
      const hasHumanOrFuneral = /(?:사람|가족|부모|아빠|엄마|장례|시체|시신|관에|người|xác|quan\s+tài|funeral|corpse|someone|person|people|die|dying|death)/.test(parsed.text.toLowerCase());
      if (symKo === '죽음·장례' && isHumanKill) score += 26;
      if ((symObj.cat === '동물' || symObj.cat === '벌레') && activeSyms.includes('죽음·장례') && !hasHumanOrFuneral) score += 10;
      if (symObj.cat === '동물' && activeSyms.includes('물') && !/(?:홍수|범람|익사|물에\s*빠|chết\s+đuối|flood|drown)/i.test(parsed.text)) score += 6;
      if (symKo === '외도·이혼') score += 22;
      if (symKo === '물' && !parsed.droppedObject && /(?:chết\s+đuối|chet\s+duoi|\bdrowning\b|물에\s*빠|익사)/i.test(parsed.text)) score += 26;
      if (symKo === '반지' && activeSyms.includes('보석')) score += 16;
      const fallIsOnlyEvent = symKo === '추락·떨어짐' && !activeSyms.includes('엘리베이터·계단') && !activeSyms.includes('비행기') && activeSyms.every(o => o === '추락·떨어짐' || SYM_BY_KO[o]?.cat === '장소·공간');
      if (fallIsOnlyEvent) score += 28;
      else if (symKo === '추락·떨어짐' && !hasHighTier && !activeSyms.includes('비행기') && !activeSyms.includes('엘리베이터·계단')) score += 16;
      if (symKo === '하늘 비행·날아오름' && activeSyms.includes('하늘·구름')) score += 8;
      if ((symKo === '섬·드넓은 바다' || symKo === '폭포·우물') && activeSyms.includes('물')) score += 4;
      if (symKo === '지진·무너짐' && (activeSyms.includes('집·이사') || activeSyms.includes('산·나무·숲'))) score += 16;
      if (symKo === '청소·정리' && (activeSyms.includes('집·이사') || activeSyms.includes('화장실') || activeSyms.includes('부엌·주방') || activeSyms.includes('회사·학교'))) score -= 14;
      if (symKo === '전화·연락' && (activeSyms.includes('가족·부모') || activeSyms.includes('연인·애인') || activeSyms.includes('친구·지인') || activeSyms.includes('조상') || activeSyms.includes('상사·동료'))) score -= 14;
      if (symKo === '싸움·전쟁·승부' && /때리|맞는/.test(parsed.text) && !/전쟁|싸움|싸우/.test(parsed.text) && activeSyms.some(o => SYM_BY_KO[o]?.cat === '동물' || SYM_BY_KO[o]?.cat === '사람·관계')) score -= 12;
      if (symKo === '눈물·울음' && (activeSyms.includes('조상') || activeSyms.includes('가족·부모'))) score -= 12;
      if (symKo === '웃음·노래' && (activeSyms.includes('조상') || activeSyms.includes('가족·부모') || activeSyms.includes('연인·애인'))) score -= 12;
      if ((bind.modifiers || []).includes('huge')) score += 10;
      if ((bind.modifiers || []).includes('radiance')) score += 10;
      if ((bind.interactions || []).includes('rescue') || (symObj.tier >= 4 && parsed.interactions.includes('rescue'))) score += 16;
      if ((bind.interactions || []).includes('destroy') && symObj.cat !== '장소·공간') score += 12;
      if ((bind.interactions || []).includes('enter') && symObj.cat !== '장소·공간') score += 8;
      if (lastSymClause > 0 && (symObj.tier || 2) >= 4 && (bind.clauseIdxs || []).includes(lastSymClause)) score += 12;

      let isBackground = false;
      if (symObj.tier === 1 && hasHighTier && !(symKo === '추락·떨어짐' && activeSyms.every(o => o === '추락·떨어짐' || SYM_BY_KO[o]?.cat === '장소·공간'))) {
        isBackground = true;
        score -= 24;
      }
      const hasEventOrObjFocus = activeSyms.some(other => {
        if (other === symKo) return false;
        const o = SYM_BY_KO[other];
        if (!o || (o.tier || 2) < 2) return false;
        return o.cat === '물건·재물' || o.cat === '몸·생리' || o.cat === '벌레' || o.cat === '사건·체험' || o.cat === '사람·관계';
      });
      const placeIsMainAction = (symKo === '집·이사' && !activeSyms.includes('추락·떨어짐') && ((bind.look || []).includes('맑음') || (bind.act || []).includes('빠졌다') || parsed.interactions.includes('destroy')));
      if (symObj.cat === '장소·공간' && !placeIsMainAction && (hasAnimalOrDivine || hasEventOrObjFocus)) {
        score -= 16;
      }
      if (symObj.cat === '사람·관계' && symKo !== '조상' && symKo !== '스승·귀인' && hasAnimalOrDivine) {
        score -= 8;
      }
      return { symKo, score, isBackground, tier: symObj.tier || 2 };
    });
    scored.sort((a, b) => b.score - a.score);
    return scored;
  }

  function matchBestPieceForSymbol(symKo, binding, overrides) {
    const symObj = SYM_BY_KO[symKo];
    if (!symObj || !symObj.pieces || !symObj.pieces.length) return null;
    const bag = {
      color: (binding && binding.color) ? binding.color.slice() : [],
      size: (binding && binding.size) ? binding.size.slice() : [],
      act: (binding && binding.act) ? binding.act.slice() : [],
      who: (binding && binding.who) ? binding.who.slice() : [],
      look: (binding && binding.look) ? binding.look.slice() : [],
      type: (binding && binding.type) ? binding.type.slice() : [],
      mood: (binding && binding.mood) ? binding.mood.slice() : [],
    };
    if (overrides && overrides[symKo]) {
      for (const [k, v] of Object.entries(overrides[symKo])) {
        if (v === null) bag[k] = [];
        else if (v) bag[k] = [v];
      }
    }
    const candidates = symObj.pieces.filter(p =>
      Object.entries(p.when).every(([k, v]) => (bag[k] || []).includes(v))
    );
    if (!candidates.length) return null;
    candidates.sort((a, b) => {
      const lenDiff = Object.keys(b.when).length - Object.keys(a.when).length;
      if (lenDiff !== 0) return lenDiff;
      return (b.weight || 0) - (a.weight || 0);
    });
    return candidates[0];
  }

  const mod = (a, n) => ((a % n) + n) % n;
  function jdn(y, m, d) {
    const a = Math.floor((14 - m) / 12);
    const yy = y + 4800 - a;
    const mm = m + 12 * a - 3;
    return d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045;
  }
  function elRelation(a, b) {
    if (a === b) return 'same';
    if (mod(a + 1, 5) === b) return 'a_sheng_b';
    if (mod(b + 1, 5) === a) return 'b_sheng_a';
    if (mod(a + 2, 5) === b) return 'a_ke_b';
    return 'b_ke_a';
  }

  function computePairElementMeta(primarySymKo, secondarySymKo, arcType) {
    const pObj = SYM_BY_KO[primarySymKo];
    const sObj = secondarySymKo ? SYM_BY_KO[secondarySymKo] : null;
    if (!pObj) return null;
    const pIdx = FIVE_ELEMENTS.byCode[pObj.element];
    if (!sObj) return { primarySymKo, secondarySymKo: null, pIdx, sIdx: null, rel: 'single', arcType };
    const sIdx = FIVE_ELEMENTS.byCode[sObj.element];
    return { primarySymKo, secondarySymKo, pIdx, sIdx, rel: elRelation(pIdx, sIdx), arcType };
  }

  function computePairElementInsight(primarySymKo, secondarySymKo, arcType) {
    const pObj = SYM_BY_KO[primarySymKo];
    const sObj = secondarySymKo ? SYM_BY_KO[secondarySymKo] : null;
    if (!pObj) return '';
    const pIdx = FIVE_ELEMENTS.byCode[pObj.element];
    if (!sObj) {
      return primarySymKo.split('·')[0] + '(' + FIVE_ELEMENTS.plainNames[pIdx] + ')이 꿈의 중심축을 이룹니다.';
    }
    const sIdx = FIVE_ELEMENTS.byCode[sObj.element];
    const rel = elRelation(pIdx, sIdx);
    const pLabel = primarySymKo.split('·')[0] + '(' + FIVE_ELEMENTS.names[pIdx] + ')';
    const sLabel = secondarySymKo.split('·')[0] + '(' + FIVE_ELEMENTS.names[sIdx] + ')';

    if (arcType === 'collision_warning' && (rel === 'a_ke_b' || rel === 'b_ke_a')) {
      const keName = rel === 'a_ke_b' ? (FIVE_ELEMENTS.names[pIdx] + '극' + FIVE_ELEMENTS.names[sIdx]) : (FIVE_ELEMENTS.names[sIdx] + '극' + FIVE_ELEMENTS.names[pIdx]);
      return pLabel + '와 ' + sLabel + '가 ' + keName + ' 충돌 구도로 부딪혔습니다. ' + ELEMENT_PAIR_TEXT.conflict_clash;
    }
    if (arcType === 'reversal_blessing' && (rel === 'a_ke_b' || rel === 'b_ke_a')) {
      const keName = rel === 'a_ke_b' ? (FIVE_ELEMENTS.names[pIdx] + '극' + FIVE_ELEMENTS.names[sIdx]) : (FIVE_ELEMENTS.names[sIdx] + '극' + FIVE_ELEMENTS.names[pIdx]);
      return pLabel + '가 ' + sLabel + '의 불안을 제어하는 ' + keName + ' 보호 구도입니다. ' + ELEMENT_PAIR_TEXT.conflict_guard;
    }
    if (rel === 'a_sheng_b' || rel === 'b_sheng_a') {
      return pLabel + '와 ' + sLabel + '가 서로 돕는 상생 구도입니다. ' + ELEMENT_PAIR_TEXT[rel];
    }
    if (rel === 'same') {
      return pLabel + '와 ' + sLabel + '가 같은 오행으로 겹쳤습니다. ' + ELEMENT_PAIR_TEXT.same;
    }
    return pLabel + ' 기운이 ' + sLabel + ' 위에서 중심을 잡고 작용하는 흐름입니다.';
  }

  function hashNumbers(seedStr) {
    let h = 2166136261;
    for (let i = 0; i < seedStr.length; i++) {
      h ^= seedStr.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    const nums = [];
    let cur = Math.abs(h) || 17;
    while (nums.length < 3) {
      cur = (Math.imul(cur, 1103515245) + 12345) >>> 0;
      const n = (cur % 45) + 1;
      if (!nums.includes(n)) nums.push(n);
    }
    return nums.sort((a, b) => a - b);
  }

  function computeEnergy(parsed, nowDate, primarySymKo, secondarySymKo, arcType) {
    const dt = nowDate instanceof Date ? nowDate : new Date();
    const y = dt.getFullYear(), m = dt.getMonth() + 1, d = dt.getDate();
    const di = mod(jdn(y, m, d) + 49, 60);
    const tStem = di % 10;
    const tBr = di % 12;
    const todayGanZhi = FIVE_ELEMENTS.stemKo[tStem] + FIVE_ELEMENTS.brKo[tBr] + '일';
    const todayElIdx = FIVE_ELEMENTS.brEl[tBr];

    const counts = [0, 0, 0, 0, 0];
    const colorEl = { '파랑': 0, '초록': 0, '빨강': 1, '노랑': 2, '흰색': 3, '검정': 4 };

    for (const symKo of parsed.sym) {
      const symObj = SYM_BY_KO[symKo];
      if (symObj) {
        const idx = FIVE_ELEMENTS.byCode[symObj.element];
        if (idx !== undefined) counts[idx] += (symKo === primarySymKo ? 3 : 2);
      }
    }
    for (const plId of parsed.places) {
      const pl = CONTEXT_LAYERS.places.find(x => x.id === plId);
      if (pl && pl.element) {
        const idx = FIVE_ELEMENTS.byCode[pl.element];
        if (idx !== undefined) counts[idx] += 1;
      }
    }
    for (const c of parsed.global.color) {
      if (colorEl[c] !== undefined) counts[colorEl[c]] += 1;
    }
    if (counts.every(v => v === 0)) counts[todayElIdx] = 1;

    let maxIdx = 0, minIdx = 0;
    for (let i = 1; i < 5; i++) {
      if (counts[i] > counts[maxIdx]) maxIdx = i;
      if (counts[i] < counts[minIdx]) minIdx = i;
    }
    const compIdx = minIdx;
    const rel = elRelation(maxIdx, todayElIdx);
    let todayRelText = '오늘은 꿈에서 올라온 기운과 흐름이 무난하게 어우러지는 날입니다.';
    if (rel === 'b_sheng_a' || rel === 'same') {
      todayRelText = '오늘(' + m + '월 ' + d + '일 · ' + todayGanZhi + ')의 ' + FIVE_ELEMENTS.plainNames[todayElIdx] + '이 꿈의 기운을 밀어 주어 실행에 탄력이 붙는 날입니다.';
    } else if (rel === 'a_sheng_b') {
      todayRelText = '오늘(' + m + '월 ' + d + '일 · ' + todayGanZhi + ')은 꿈에서 받은 기운을 차분히 결과로 풀어내기 좋은 날입니다.';
    } else {
      todayRelText = '오늘(' + m + '월 ' + d + '일 · ' + todayGanZhi + ')은 꿈의 기운과 결이 달라, 서두르기보다 속도 조절과 균형이 유리한 날입니다.';
    }

    const domCode = FIVE_ELEMENTS.names[maxIdx];
    const dateKey = y + '-' + String(m).padStart(2, '0') + '-' + String(d).padStart(2, '0');
    const numbers = hashNumbers(normalizeText(parsed.text).trim() + '|' + dateKey);

    return {
      counts,
      dominantIdx: maxIdx,
      dominantLabel: FIVE_ELEMENTS.plainNames[maxIdx],
      dominantDesc: FIVE_ELEMENTS.plainDesc[maxIdx],
      complementIdx: compIdx,
      complementLabel: FIVE_ELEMENTS.plainNames[compIdx],
      todayLabel: m + '월 ' + d + '일 · ' + todayGanZhi,
      todayRelText,
      tStem,
      tBr,
      todayElIdx,
      todayRel: rel,
      advice: FIVE_ELEMENTS.adviceByComplement[compIdx],
      numbers,
      pairMeta: computePairElementMeta(primarySymKo, secondarySymKo, arcType),
      elementInteraction: computePairElementInsight(primarySymKo, secondarySymKo, arcType),
      bodySignal: DONGUI_BODY[domCode] || '',
    };
  }

  function firstSentence(text) {
    const t = String(text || '').trim();
    const idx = t.indexOf('. ');
    const s = idx >= 0 ? t.slice(0, idx + 1) : t;
    return s.endsWith('.') ? s : (s + '.');
  }

  function hasBatchim(ch) {
    if (!ch) return false;
    const code = ch.charCodeAt(0) - 0xAC00;
    return code >= 0 && code < 11172 && (code % 28) !== 0;
  }

  function josaWaGwa(word) {
    const clean = String(word || '').replace(/[\)\s]+$/g, '');
    return clean + (hasBatchim(clean[clean.length - 1]) ? '과' : '와');
  }

  function josaIGa(word) {
    const clean = String(word || '').replace(/[\)\s]+$/g, '');
    return clean + (hasBatchim(clean[clean.length - 1]) ? '이' : '가');
  }

  function josaUlReul(word) {
    const clean = String(word || '').replace(/[\)\s]+$/g, '');
    return clean + (hasBatchim(clean[clean.length - 1]) ? '을' : '를');
  }

  function josaEunNeun(word) {
    const clean = String(word || '').replace(/[\)\s]+$/g, '');
    return clean + (hasBatchim(clean[clean.length - 1]) ? '은' : '는');
  }

  function bodyPartOf(text) {
    const t = String(text || '').toLowerCase();
    if (/발(?!견|생|표|명|전|송|급|행|랄|톱)|\bfeet\b|\bfoot\b|\btoes?\b|เท้า|chân/.test(t)) return '발';
    if (/얼굴|\bface\b|ใบหน้า|khuôn mặt|mặt bẩn/.test(t)) return '얼굴';
    if (/손(?!님|자|녀|해|실)|\bhands?\b|\bfingers?\b|มือ|tay/.test(t)) return '손';
    return null;
  }
  const SPOKEN_NAMES = {
    '시계·휴대폰': [[/핸드폰|휴대폰|스마트폰|폰/, '휴대폰']],
    '자동차': [[/지하철|버스|기차|택시|오토바이|트럭/, null]],
    '상사·동료': [[/선생님|교수님|사장님|직장\s*동료|선배|후배/, null]],
    '가족·부모': [[/엄마|어머니|아빠|아버지|남편|아내|동생|언니|오빠|누나|아들|딸/, null]],
    '환자·아픈사람': [[/아픈|아팠|아파/, '아픈 모습']],
    '스승·귀인': [[/어르신|할머니|할아버지|선생님|스님/, null]],
    '개·강아지': [[/강아지/, null]],
    '아기·출산': [[/임신/, null]],
    '눈물·울음': [[/울음|우는|울었|울다/, '울음']],
    '죽음·장례': [[/장례/, '장례']],
  };
  const PART_CORE = { '발': '앞으로 나아가는 힘', '손': '일하는 수단', '얼굴': '체면과 평판' };

  function shortSymName(symKo, text) {
    if (symKo === '손·발·얼굴') return bodyPartOf(text) || '손';
    const raw = String(text || '');
    const alias = SPOKEN_NAMES[symKo];
    if (alias) for (const [re, name] of alias) { const m = raw.match(re); if (m) return name || m[0]; }
    const parts = symKo.split('·');
    const seen = parts.filter(p => p.length >= 2 && raw.includes(p)).sort((a, b) => b.length - a.length);
    return seen[0] || parts[0];
  }

  const LOOSE_END_KEYS = new Set(['nar:웃음거리', 'sym:손·발·얼굴']);
  function buildCombo(parsed, breakdown, primarySymKo, hasPrimaryPiece) {
    if (!CORE_KO || !primarySymKo || hasPrimaryPiece || parsed.deceasedMeta || parsed.hybrids.length || parsed.isMiscarriage) return null;
    if (!breakdown[0] || breakdown[0].symKo !== primarySymKo) return null;
    const rest = breakdown.filter(b => b.key !== 'sym:' + primarySymKo && !b.isBgRole);
    const isNar = b => b.key.indexOf('nar:') === 0;
    const at = b => {
      if (isNar(b)) return (parsed.narrativeAt || {})[b.key.slice(4)] || 99;
      const idx = ((parsed.symBindings[b.symKo] || {}).clauseIdxs) || [];
      return idx.length ? Math.min.apply(null, idx) : 99;
    };
    const scenes = rest.filter(b => (b.symKo && b.pieceLabel) || isNar(b)).slice(0, 4);
    const plain = rest.filter(b => b.symKo && !b.pieceLabel);
    if (!scenes.length && !plain.length) return null;
    const warns = scenes.filter(b => b.tone === '주의' || b.tone === '강한 경고');
    const good = (SYM_BY_KO[primarySymKo].polarity || 0) > 0;
    const ordered = scenes.map((b, i) => ({ b, i })).sort((x, y) => (at(x.b) - at(y.b)) || (x.i - y.i)).map(x => x.b);
    const partner = scenes.find(b => b.symKo) || plain[0] || scenes[0];
    const looseEnd = warns.length > 0 && warns.every(b => LOOSE_END_KEYS.has(b.key));
    return {
      kind: (good && warns.length) ? 'turn' : 'overlap',
      looseEnd,
      partnerKey: partner.key,
      sceneKeys: ordered.map(b => b.key),
      plainKeys: plain.slice(0, 2).map(b => b.key),
      warnKey: warns.length ? warns[0].key : null,
      bodyPart: bodyPartOf(parsed.text),
      withMoney: parsed.sym.includes('돈·지폐'),
    };
  }

  function coreOfCard(b, bodyPart) {
    if (b.key.indexOf('nar:') === 0) {
      const def = CONTEXT_LAYERS.narratives.find(x => x.id === b.key.slice(4));
      return (def && def.core) || '';
    }
    if (b.symKo === '손·발·얼굴' && bodyPart) return PART_CORE[bodyPart];
    return CORE_KO[b.symKo] || '';
  }

  function splitTwoSentences(koText) {
    const t = String(koText || '').trim();
    const idx = t.indexOf('. ');
    if (idx >= 0) return { meaning: t.slice(0, idx + 1).trim(), action: t.slice(idx + 2).trim() };
    return { meaning: t, action: '' };
  }

  function buildPersonSnippet(pId) {
    const def = CONTEXT_LAYERS.persons.find(x => x.id === pId);
    return def ? { kindLabel: '인물', title: def.title, oneLine: firstSentence(def.meaning), detail: def.meaning, action: def.action, area: '사람', tone: '양면', verified: false, grade: '맥락' } : null;
  }

  function buildPlaceSnippet(plId) {
    const def = CONTEXT_LAYERS.places.find(x => x.id === plId);
    return def ? { kindLabel: '장소', title: def.title, oneLine: firstSentence(def.meaning), detail: def.meaning, opposite: def.opposite || '', area: '일·돈', tone: '양면', verified: false, grade: '맥락' } : null;
  }

  function buildNarrativeSnippet(nId) {
    const def = CONTEXT_LAYERS.narratives.find(x => x.id === nId);
    return def ? { kindLabel: '상황·흐름', title: def.title, oneLine: firstSentence(def.meaning), detail: def.meaning, opposite: def.opposite || '', action: def.action || '', area: def.area, tone: def.tone, verified: false, grade: '맥락' } : null;
  }

  function determineArc(parsed, rankedSyms) {
    const ix = parsed.interactions;
    const primary = rankedSyms[0] ? SYM_BY_KO[rankedSyms[0].symKo] : null;
    const hasDestroy = ix.includes('destroy');
    const hasRescue = ix.includes('rescue');
    const hasSinkOrThreat = ix.includes('sink') || ix.includes('threat') || parsed.sym.includes('추락·떨어짐');
    const hasEnterOrGain = ix.includes('enter') || ix.includes('gain');
    const hasOvercome = ix.includes('overcome');
    const hasLoss = ix.includes('loss');
    const positiveEnd = parsed.endMood === '좋음' || parsed.endMood === '편안' || parsed.modifiers.includes('bright');

    if (parsed.isMiscarriage) return 'standard';
    if (parsed.hybrids.length > 0) return 'hybrid_duality';
    if (hasDestroy && !hasOvercome) return 'collision_warning';
    if (hasSinkOrThreat && (hasRescue || (primary && primary.tier >= 5 && positiveEnd)) && !hasDestroy) return 'reversal_blessing';
    if (parsed.narratives.includes('억지통과')) return 'breakthrough';
    if (ix.includes('uncertain_shadow') && !hasDestroy && !hasRescue && !hasOvercome && !ix.includes('gain')) return 'uncertain_shadow';
    if (hasEnterOrGain && !hasDestroy && !ix.includes('threat') && positiveEnd && primary && primary.polarity >= 1) return 'auspicious_entry';
    if (hasLoss && !hasRescue && !hasOvercome && primary && primary.polarity >= 1) return 'loss_warning';
    return 'standard';
  }

  function pickSixDreamKey(arcType, parsed, tone) {
    if (arcType === 'reversal_blessing') return '반몽';
    if (arcType === 'collision_warning') return '악몽';
    if (arcType === 'auspicious_entry') return '희몽';
    if (arcType === 'hybrid_duality') return '사몽';
    if (arcType === 'breakthrough') return '사몽';
    if (arcType === 'uncertain_shadow') return parsed.moods.includes('무서움') ? '구몽' : '사몽';
    if (arcType === 'loss_warning') return '구몽';
    if (parsed.isMiscarriage && tone === '양면') return '사몽';
    if (tone === '대길몽' || tone === '길몽') return parsed.endMood === '좋음' ? '희몽' : '정몽';
    if (tone === '주의' || tone === '강한 경고') return parsed.moods.includes('무서움') ? '구몽' : '사몽';
    return '정몽';
  }

  function synthesizeDream(rawText, options) {
    const opts = options || {};
    const parsed = parseDreamV2(rawText);
    const overrides = opts.overrides || null;
    const hiddenItems = new Set(opts.hiddenItems || []);

    const activeSyms = parsed.sym.filter(s => !hiddenItems.has('sym:' + s));
    const rankedSyms = rankSymbols(activeSyms, parsed);
    const primarySymKo = rankedSyms[0] ? rankedSyms[0].symKo : null;
    const secondarySymObj = rankedSyms.find(r => r.symKo !== primarySymKo && r.symKo !== '하늘·구름') || rankedSyms[1];
    const secondarySymKo = secondarySymObj ? secondarySymObj.symKo : null;

    const arcType = determineArc(parsed, rankedSyms);

    const breakdown = [];
    const matchedPiecesBySym = Object.create(null);

    const suppressedSyms = new Set();

    for (const h of parsed.hybrids) {
      if (hiddenItems.has('hybrid:' + h.id)) continue;
      const hDef = CONTEXT_LAYERS.hybrids.find(x => x.id === h.id);
      if (hDef) {
        if (h.id === 'human_snake' && activeSyms.includes('뱀') && !hiddenItems.has('sym:뱀')) {
          const snakeObj = SYM_BY_KO['뱀'];
          suppressedSyms.add('뱀');
          breakdown.push({
            key: 'sym:뱀',
            symKo: '뱀',
            hybridId: h.id,
            hybridUpper: h.upper || '사람',
            hybridLower: h.lower || '뱀',
            kindLabel: '핵심 주인공 · 반인반사',
            title: '뱀의 형상화 (' + (h.upper || '사람') + ' + ' + (h.lower || '뱀') + ')',
            area: hDef.area,
            tone: hDef.tone,
            verified: true,
            grade: '맥락',
            oneLine: firstSentence(hDef.meaning),
            detail: '이 꿈의 중심 상징은 단순한 인물이 아니라 "뱀"이 사람 모습을 빌려 나타난 형상입니다. ' + hDef.meaning + ' ' + hDef.detail,
            opposite: hDef.opposite,
            action: hDef.action,
            branches: snakeObj ? snakeObj.base : null,
            _prio: 130,
          });
        } else {
          const extra = (h.upper && h.lower) ? ' (' + h.upper + ' + ' + h.lower + ')' : '';
          breakdown.push({
            key: 'hybrid:' + h.id,
            hybridId: h.id,
            hybridUpper: h.upper || '',
            hybridLower: h.lower || '',
            hybridFrom: h.from || '',
            hybridTo: h.to || '',
            hybridAnimal: h.animal || '',
            kindLabel: '결합·변형',
            title: hDef.title + extra,
            area: hDef.area,
            tone: hDef.tone,
            verified: false,
            grade: '맥락',
            oneLine: firstSentence(hDef.meaning),
            detail: hDef.meaning + ' ' + hDef.detail,
            opposite: hDef.opposite,
            action: hDef.action,
            _prio: 130,
          });
        }
      }
    }

    if (arcType === 'reversal_blessing' && !hiddenItems.has('arc:rescue')) {
      const pName = primarySymKo ? primarySymKo.split('·')[0] : '귀한 존재';
      breakdown.push({
        key: 'arc:rescue',
        kindLabel: '서사 전환 · 구원',
        title: pName + '의 보호와 포근한 안착',
        area: '몸·마음',
        tone: '대길몽',
        verified: false,
        grade: '계산',
        oneLine: '추락의 위기 속에서 ' + josaIGa(pName) + ' 받아 주며 포근함으로 마무리된 반전 흐름입니다.',
        detail: '꿈 앞부분의 위기감을 ' + josaIGa(pName) + ' 손이나 품으로 받쳐 잠재워 준 것은, 혼자 버티기 어렵던 현실 고민에 예상치 못한 든든한 조력자와 해법이 붙는다는 반몽(反夢) 길조입니다.',
        action: '도움의 손길이나 주변 조언을 부담스러워하지 말고 감사히 받아들이세요.',
        _prio: 100,
      });
    } else if (arcType === 'collision_warning' && !hiddenItems.has('arc:destroy')) {
      const pName = primarySymKo ? primarySymKo.split('·')[0] : '강한 기운';
      const targetName = parsed.places.includes('집') ? '우리 집(생활 터전)' : (secondarySymKo ? secondarySymKo.split('·')[0] : '주변 기반');
      breakdown.push({
        key: 'arc:destroy',
        kindLabel: '서사 전환 · 파괴 충돌',
        title: pName + '가 ' + targetName + '을 부숨',
        area: '일·돈',
        tone: '강한 경고',
        verified: false,
        grade: '계산',
        oneLine: '길한 상징이라도 공간과 터전을 정면으로 부수는 결말은 강한 충돌 경고로 봅니다.',
        detail: josaIGa(pName) + ' ' + targetName + '을 부수고 흐트러뜨린 장면은, 외부의 거센 압박이나 무리한 변화 욕구가 기존의 안정·재산·가족 관계를 깨뜨릴 수 있음을 알리는 악몽(강한 대비 신호)입니다.',
        opposite: '매우 낡아 무너지던 곳을 부쉈다면 기존 틀을 완전히 깨고 새로 세워야 하는 과감한 재편을 뜻하기도 합니다.',
        action: '큰 투자·갈등·무리한 변화 결정은 즉시 멈추고 집안과 일터의 안전선부터 먼저 지키세요.',
        _prio: 100,
      });
    } else if (arcType === 'auspicious_entry' && !hiddenItems.has('arc:entry')) {
      const pName = primarySymKo ? primarySymKo.split('·')[0] : '길한 존재';
      const targetName = parsed.places.includes('집') ? '우리 집' : '내 생활 영역';
      breakdown.push({
        key: 'arc:entry',
        kindLabel: '서사 조화 · 희몽(喜夢)',
        title: pName + '의 순조로운 유입과 행복감',
        area: '사람',
        tone: '대길몽',
        verified: false,
        grade: '계산',
        oneLine: pName + '의 큰 복이 충돌 없이 ' + targetName + '에 자리 잡아 기쁨으로 완성된 길조입니다.',
        detail: '부수거나 위협하지 않고 순순히 들어와 행복·평안으로 마무리된 꿈은, 그 상징이 품은 명예·재물·인연이 내 현실 울타리 안에 무탈하게 뿌리내림을 뜻합니다.',
        _prio: 100,
      });
    } else if (arcType === 'uncertain_shadow' && !hiddenItems.has('arc:shadow')) {
      const pairStr = parsed.uncertainPair ? (parsed.uncertainPair[0] + '·' + parsed.uncertainPair[1]) : (primarySymKo ? primarySymKo.split('·')[0] : '미지의 존재');
      const shadowTone = (parsed.moods.includes('무서움') || parsed.moods.includes('힘듦')) ? '주의' : '양면';
      breakdown.push({
        key: 'arc:shadow',
        kindLabel: '핵심 판정 · 실체 미확인',
        title: '잡지 못하고 스쳐 간 거대한 그림자 (' + pairStr + ' 추정)',
        area: '일·돈',
        tone: shadowTone,
        verified: false,
        grade: '계산',
        oneLine: '직접 만지거나 잡지 못한 채 그림자만 스쳐 지나간 장면은 확정된 길몽이 아니라 미지의 큰 변수 앞에서의 경계 신호로 봅니다.',
        detail: '전통 해몽에서는 대상을 손에 쥐거나 뚜렷하게 마주했는지 여부가 길흉을 가릅니다. 윤곽만 비치고 정체가 불분명한 상태에서 놀람과 식은땀이 따랐다면, 섣불리 대길조로 단정하기보다 실체가 드러날 때까지 내 기반을 지키는 대비가 우선입니다.',
        opposite: '두려움이 크지 않고 그림자가 잔잔히 지나갔다면, 아직 손에 잡히지 않았을 뿐 스케일이 큰 기회나 환경 변화가 가까이 다가오고 있다는 예고로도 읽습니다.',
        action: '실체가 확인되지 않은 큰 제안이나 소문에 바로 뛰어들지 말고, 사실관계를 먼저 확인하세요.',
        _prio: 120,
      });
    }

    const uncertainSymSet = new Set();
    if (arcType === 'uncertain_shadow') {
      if (parsed.uncertainPair && parsed.uncertainPair.length) {
        for (const s of activeSyms) {
          const sObj = SYM_BY_KO[s];
          if (!sObj) continue;
          if (parsed.uncertainPair.some(tok => s.includes(tok) || sObj.words.some(w => w.replace(/^\^|\$$|\*$/g, '') === tok))) {
            uncertainSymSet.add(s);
          }
        }
      } else if (primarySymKo) {
        uncertainSymSet.add(primarySymKo);
      }
    }

    const placeSymOverlap = { '부엌': '부엌·주방', '길': '길·바닥', '집': '집·이사', '화장실': '화장실', '직장': '회사·학교', '학교': '회사·학교', '물가': '물' };
    const personSymOverlap = { '연인': '연인·애인', '전애인': '연인·애인', '가족': '가족·부모', '직장인물': '상사·동료' };

    for (const plId of parsed.places) {
      if (plId === '물가' && activeSyms.includes('물')) continue;
      if (plId === '집' && parsed.places.includes('부엌')) { suppressedSyms.add('집·이사'); continue; }
      const sn = placeSymOverlap[plId];
      if (sn && activeSyms.includes(sn)) suppressedSyms.add(sn);
    }
    for (const pId of parsed.persons) {
      const sn = personSymOverlap[pId];
      if (sn && activeSyms.includes(sn)) suppressedSyms.add(sn);
    }
    if ((activeSyms.includes('비행기') || activeSyms.includes('엘리베이터·계단')) && activeSyms.includes('추락·떨어짐') && arcType === 'standard') {
      suppressedSyms.add('추락·떨어짐');
    }

    for (const r of rankedSyms) {
      const symKo = r.symKo;
      if (suppressedSyms.has(symKo)) continue;
      const symObj = SYM_BY_KO[symKo];
      if (!symObj) continue;
      const binding = parsed.symBindings[symKo] || {};
      const piece = matchBestPieceForSymbol(symKo, binding, overrides);
      matchedPiecesBySym[symKo] = piece;

      const isUncertainCand = arcType === 'uncertain_shadow' && uncertainSymSet.has(symKo);
      const split = piece ? splitTwoSentences(piece.ko) : null;
      const isBgRole = r.isBackground && (arcType === 'reversal_blessing' || rankedSyms.length >= 2);
      const roleTag = isUncertainCand
        ? ('추정 대상 (미확인) · ' + symObj.cat)
        : (symKo === primarySymKo
          ? ('핵심 주인공 · ' + symObj.cat)
          : (isBgRole ? ('도입 배경 · ' + symObj.cat) : ('상징 · ' + symObj.cat)));

      let detailText = split ? split.meaning : symObj.base['일·돈'];
      let titleText = piece ? (symKo + ' · ' + piece.label) : (symKo + ' · 기본 풀이');
      let areaText = piece ? piece.area : '일·돈';
      let toneText = isUncertainCand ? '양면' : (isBgRole ? '배경' : (piece ? piece.tone : '양면'));
      const hasRadiance = Boolean((parsed.symBindings[symKo]?.modifiers || []).includes('radiance'));
      if (symKo === primarySymKo && hasRadiance && !isUncertainCand) {
        if (!titleText.includes('금색') && !titleText.includes('황금')) titleText = '빛나는·금색 ' + titleText;
      }
      if (isUncertainCand) {
        const shortN = symKo.split('·')[0];
        titleText = symKo + ' (추정 후보)';
        detailText = '실체가 확인되지 않은 그림자 후보 중 하나입니다. 만약 ' + josaIGa(shortN) + ' 맞았다면: ' + (symObj.base['일·돈'] || detailText);
      } else if (isBgRole && symKo === '추락·떨어짐' && arcType === 'reversal_blessing') {
        titleText = '추락 위기 (도입 배경)';
        detailText = '앞부분의 떨어지는 장면은 꿈의 주인공이 아니라, 뒤이어 나오는 구원과 보호(' + (primarySymKo ? primarySymKo.split('·')[0] : '귀인') + ')를 돋보이게 하는 도입 배경입니다.';
      } else if (arcType === 'collision_warning' && symKo === primarySymKo) {
        titleText = symKo + ' · 거센 힘과 충돌';
        detailText = symObj.base['몸·마음'] || (symObj.essence + ' 기운이 거칠게 폭발한 상태입니다.');
        areaText = '일·돈';
        toneText = '강한 경고';
      }

      const symPrio = isUncertainCand
        ? 90
        : (symKo === primarySymKo
          ? 115
          : (isBgRole ? 15 : ((symObj.cat === '동물' || symObj.cat === '신성·초월') ? 85 : 70)));

      breakdown.push({
        key: 'sym:' + symKo,
        symKo,
        pieceLabel: piece ? piece.label : null,
        pieceWhen: piece ? piece.when : null,
        rawTone: toneText,
        rawCat: symObj.cat,
        isBgRole,
        isUncertainCand,
        hasRadiance,
        kindLabel: roleTag,
        title: titleText,
        area: areaText,
        tone: toneText,
        verified: piece ? Boolean(piece.verified) : Boolean(symObj.verified),
        grade: piece ? piece.grade : (symObj.verified ? '바탕' : '통설'),
        oneLine: detailText,
        detail: detailText,
        opposite: piece && piece.opposite ? piece.opposite : '',
        action: isBgRole ? '' : (split ? split.action : ''),
        branches: symObj.base,
        _prio: symPrio,
      });
    }

    for (const plId of parsed.places) {
      if (hiddenItems.has('place:' + plId)) continue;
      if (plId === '물가' && activeSyms.includes('물')) continue;
      if (plId === '집' && parsed.places.includes('부엌')) continue;
      const sn = placeSymOverlap[plId];
      const card = buildPlaceSnippet(plId);
      if (card) {
        const sp = sn ? matchBestPieceForSymbol(sn, parsed.symBindings[sn], overrides) : null;
        if (sp) {
          const split = splitTwoSentences(sp.ko);
          card.oneLine = split.meaning;
          card.detail = split.meaning + ' ' + card.detail;
          if (!card.opposite && sp.opposite) card.opposite = sp.opposite;
          card.action = split.action;
          card.tone = sp.tone || card.tone;
          card.pieceLabel = sp.label;
          card.pieceWhen = sp.when;
          card.overlapSym = sn;
        }
        card.key = 'place:' + plId;
        if (plId === '부엌' && parsed.persons.includes('연인')) card.title = '연인의 집 부엌·생활 공간';
        card._prio = 60;
        breakdown.push(card);
      }
    }

    for (const pId of parsed.persons) {
      if (hiddenItems.has('person:' + pId)) continue;
      if ((pId === '여자' || pId === '남자') && parsed.hybrids.length > 0 && parsed.persons.length > 1) continue;
      const sn = personSymOverlap[pId];
      const card = buildPersonSnippet(pId);
      if (card) {
        const sp = sn ? matchBestPieceForSymbol(sn, parsed.symBindings[sn], overrides) : null;
        if (sp) {
          const split = splitTwoSentences(sp.ko);
          card.oneLine = split.meaning;
          card.detail = split.meaning + ' ' + card.detail;
          card.action = split.action || card.action;
          card.tone = sp.tone || card.tone;
          card.pieceLabel = sp.label;
          card.pieceWhen = sp.when;
          card.overlapSym = sn;
        }
        card.key = 'person:' + pId;
        card._prio = 58;
        breakdown.push(card);
      }
    }

    for (const nId of parsed.narratives) {
      if (hiddenItems.has('nar:' + nId)) continue;
      if (nId === '날아다님' && (activeSyms.includes('하늘 비행·날아오름') || activeSyms.includes('새') || activeSyms.includes('비행기') || activeSyms.includes('용') || (activeSyms.includes('벌레') && (parsed.symBindings['벌레']?.act || []).includes('날았다')))) continue;
      if (nId === '일함·살림' && parsed.places.includes('부엌') && (parsed.symBindings['부엌·주방']?.act || []).includes('일했다')) continue;
      if (nId === '길막힘' && parsed.places.includes('길') && (parsed.symBindings['길·바닥']?.mood || []).includes('싫음')) continue;
      const card = buildNarrativeSnippet(nId);
      if (card && nId === '모험' && activeSyms.includes('돈·지폐')) {
        const mv = CONTEXT_LAYERS.narratives.find(x => x.id === nId).meaningMoney;
        card.oneLine = firstSentence(mv);
        card.detail = mv;
        card.withMoney = true;
      }
      if (card) {
        card.key = 'nar:' + nId;
        card._prio = nId === '억지통과' ? 88 : 55;
        breakdown.push(card);
      }
    }

    breakdown.sort((a, b) => (b._prio || 0) - (a._prio || 0));

    const MOOD_LABELS_KO = {
      '좋음': '행복·기쁨',
      '편안': '평온·포근함',
      '무서움': '두려움·불안',
      '힘듦': '답답·힘듦',
      '슬픔': '슬픔·서러움',
      '싫음': '불쾌·찝찝함',
    };
    const MOOD_EFFECT_KO = {
      '좋음': '꿈속 기쁨이 뚜렷해 긍정적인 성취와 좋은 인연의 힘이 순조롭게 이어집니다.',
      '편안': '분위기가 평온했으므로 큰 충돌 없이 상황이 안정적으로 자리 잡는 흐름입니다.',
      '무서움': '두려움이 컸다면 상징 자체보다 현재 겪는 압박감과 실수 경계심이 크게 비친 것입니다.',
      '힘듦': '유독 답답하고 버거웠다면 지금 일정과 책임이 체력을 넘어서고 있다는 신호입니다.',
      '슬픔': '꿈속 슬픔과 서러움은 눌러 둔 감정 피로가 풀려 나오는 신호이므로 쉬어 갈 때입니다.',
      '싫음': '불쾌하고 찝찝했다면 내키지 않는 부탁이나 신경을 긁는 요소를 정리할 때입니다.',
    };

    const activeMood = opts.pickedMood || parsed.endMood || (parsed.moods.length ? parsed.moods[parsed.moods.length - 1] : null);
    if (opts.pickedMood && !parsed.moods.includes(opts.pickedMood)) {
      parsed.moods.push(opts.pickedMood);
      parsed.endMood = opts.pickedMood;
    }

    let tone = '안내';
    let summary = '';
    let leadVerdict = '';
    let summaryBody = '';
    let todayAction = '';
    let moodLoweredFromGood = false;
    let combo = null;
    let actionPiece = null;
    const energy = computeEnergy(parsed, opts.nowDate, primarySymKo, secondarySymKo, arcType);
    const curPrimaryPiece = primarySymKo ? matchedPiecesBySym[primarySymKo] : null;
    const isBareSingleSym = Boolean(
      arcType === 'standard' &&
      activeSyms.length === 1 &&
      !curPrimaryPiece &&
      !activeMood &&
      parsed.places.length === 0 &&
      parsed.persons.length === 0 &&
      parsed.narratives.length === 0 &&
      parsed.hybrids.length === 0
    );

    if (arcType === 'reversal_blessing') {
      tone = '대길몽';
      const pName = primarySymKo ? primarySymKo.split('·')[0] : '귀한 존재';
      const pEssence = (primarySymKo && SYM_BY_KO[primarySymKo]) ? SYM_BY_KO[primarySymKo].essence : '든든한 보호와 큰 귀인의 도움';
      const skyNote = activeSyms.includes('하늘·구름') ? ' 맑은 하늘과 구름도 앞길의 장애물이 걷힘을 받쳐 줍니다.' : '';
      leadVerdict = pName + ' 손에 포근히 안겨 위기가 뒤집히는 반몽 대길몽입니다.';
      summaryBody = '떨어지는 장면은 도입 배경일 뿐이며 핵심은 ' + pName + '(' + pEssence + ')의 보호에 있습니다. 혼자 버티던 불안에 뜻밖의 귀인과 해법이 붙는 흐름입니다.' + skyNote;
      summary = leadVerdict + ' ' + summaryBody;
      todayAction = '혼자 안고 있던 고민 하나를 오늘 믿을 만한 조력자에게 털어놓으세요.';
    } else if (arcType === 'collision_warning') {
      tone = '강한 경고';
      const pName = primarySymKo ? primarySymKo.split('·')[0] : '강한 기운';
      const pEssence = (primarySymKo && SYM_BY_KO[primarySymKo]) ? SYM_BY_KO[primarySymKo].essence : '강한 기세와 권위';
      const shortTarget = parsed.places.includes('집') ? '집' : '기반';
      leadVerdict = josaIGa(pName) + ' ' + josaUlReul(shortTarget) + ' 부순 이 꿈은 강한 충돌 경고입니다.';
      summaryBody = '편안히 들어오면 길몽이나, 터전을 부수면 거센 외부 압박(' + pEssence + ')이 기존 질서를 흔든다는 뜻입니다. ' + energy.elementInteraction;
      summary = leadVerdict + ' ' + summaryBody;
      todayAction = '무리한 추진과 감정 다툼을 오늘 멈추고 재산·가정 안전선부터 지키세요.';
    } else if (arcType === 'auspicious_entry') {
      tone = '대길몽';
      const pName = primarySymKo ? primarySymKo.split('·')[0] : '복스러운 존재';
      const pEssence = (primarySymKo && SYM_BY_KO[primarySymKo]) ? SYM_BY_KO[primarySymKo].essence : '큰 복과 성과';
      const spaceName = parsed.places.includes('집') ? '우리 집' : (parsed.places.includes('부엌') ? '부엌' : '내 터전');
      leadVerdict = josaIGa(pName) + ' ' + spaceName + '에 들어와 기쁨으로 완성된 대길몽입니다.';
      summaryBody = pName + '의 좋은 기운(' + pEssence + ')이 충돌 없이 내 터전에 뿌리내리는 희몽입니다. ' + energy.elementInteraction;
      summary = leadVerdict + ' ' + summaryBody;
      todayAction = '오늘 미뤄 둔 중요한 지원이나 반가운 일정을 기쁘게 먼저 챙기세요.';
    } else if (arcType === 'hybrid_duality') {
      const h = parsed.hybrids[0];
      const hDef = CONTEXT_LAYERS.hybrids.find(x => x.id === h.id);
      tone = hDef ? hDef.tone : '양면';
      const hasKitchen = parsed.places.includes('부엌');
      const hasLover = parsed.persons.includes('연인');
      const hasWork = parsed.narratives.includes('일함·살림') || parsed.global.act.includes('일했다');
      const hasIntimate = parsed.interactions.includes('intimate_third');
      const spaceText = (hasLover && hasKitchen) ? '연인의 집 부엌에서 ' :
        (hasKitchen ? '생활 공간인 부엌에서 ' : (hasLover ? '가까운 연인 장면에서 ' : ''));
      const actText = hasWork ? '묵묵히 일을 하고 있었다면, ' : '';
      if (h.id === 'human_snake') {
        if (hasLover && hasIntimate) {
          leadVerdict = '사람 모습을 빌린 뱀이 연인과 어울린 양면 신호입니다.';
          summaryBody = spaceText + '뱀이 상징하는 유혹·재물·숨은 속내가 가까운 생활 영역으로 스며든다고 느끼는 심리입니다. 분위기가 평온했다면 생활 기반에 재물이나 새 인연 변수가 다가오는 조짐이기도 합니다.';
          todayAction = '연인과 생활 방식 중 신경 쓰였던 경계 한 가지를 오늘 부드럽게 짚어 보세요.';
        } else {
          leadVerdict = '사람 상반신과 뱀 하반신이 겹친 강한 양면 신호입니다.';
          summaryBody = spaceText + actText + '가까운 관계 안에서 겉의 친밀함과 아래 깔린 현실적 계산·경계심을 동시에 보고 있다는 뜻입니다. 두려움보다 기이했다면 뜻밖의 재물이나 생활 변화를 먼저 알아챈 흐름입니다.';
          todayAction = '가까운 상대의 말 중 신경 쓰였으나 넘긴 부분 하나를 오늘 차분히 확인하세요.';
        }
      } else {
        leadVerdict = '겉모습과 속마음, 두 기운이 한 대상에 겹친 양면 꿈입니다.';
        summaryBody = spaceText + actText + firstSentence(hDef.meaning);
        todayAction = hDef.action;
      }
      summary = leadVerdict + ' ' + summaryBody;
    } else if (arcType === 'breakthrough') {
      tone = '돌파';
      const hasRoad = parsed.places.includes('길');
      const firstDesc = activeSyms.includes('벌레')
        ? '징그러운 벌레 떼'
        : (breakdown[0] ? breakdown[0].title : (primarySymKo || '장애물'));
      const secondDesc = activeSyms.includes('뱀') ? '앞길의 뱀들' : '';
      const obstacleStr = secondDesc ? (josaWaGwa(firstDesc) + ' ' + secondDesc) : firstDesc;
      leadVerdict = '피하고 싶은 방해가 겹쳤지만 끝내 뚫고 지나가는 돌파 꿈입니다.';
      summaryBody = (hasRoad ? '가는 길 위에 ' : '') + obstacleStr + ' 같은 부담이 놓였지만 결국 그 구간을 건너는 흐름입니다. 성가신 잡무와 눈치 싸움이 찝찝해도 멈추지 않고 넘어가게 됩니다.';
      summary = leadVerdict + ' ' + summaryBody;
      todayAction = '신경을 긁는 사소한 일 2가지를 오전에 먼저 처리해 짐부터 덜어 내세요.';
    } else if (arcType === 'uncertain_shadow') {
      const scaryShadow = activeMood === '무서움' || activeMood === '힘듦' || activeMood === '싫음';
      tone = scaryShadow ? '주의' : '양면';
      const hasBoatSea = activeSyms.includes('배') || parsed.places.includes('물가');
      const pairText = parsed.uncertainPair ? (parsed.uncertainPair[0] + '인지 ' + parsed.uncertainPair[1] + '인지') : '';
      if (hasBoatSea && pairText) {
        leadVerdict = '그림자만 스쳐 간 꿈은 확정된 길몽이 아니라 경계 신호입니다.';
        summaryBody = '넓은 바다를 항해하는 주도권은 살아 있으나, ' + pairText + ' 확인되지 않은 실루엣은 큰 기회일 수도 얽히는 부담일 수도 있습니다. 잡지 못한 채 식은땀이 났다면 실체가 분명해질 때까지 내 균형부터 지키세요.';
      } else if (pairText) {
        leadVerdict = '추정만 된 그림자 꿈은 확정된 길몽이 아니라 대비 신호입니다.';
        summaryBody = pairText + ' 손에 잡지 못한 채 스쳐 지나가 한쪽 길조로 단정할 수 없습니다. 실체가 선명해질 때까지 기존 기반을 흔들지 말고 차분히 살피세요.';
      } else {
        leadVerdict = '그림자만 스쳐 간 꿈은 확정된 길몽이 아니라 변수 경계입니다.';
        summaryBody = '윤곽이 흐릿한 대상 앞에서 긴장이 컸다면 불확실한 정보나 변화에 압박을 느끼고 있다는 뜻입니다. 사실관계가 분명해질 때까지 속도를 늦추세요.';
      }
      summary = leadVerdict + ' ' + summaryBody;
      todayAction = '윤곽이 흐릿한 제안이나 소문에 뛰어들지 말고 사실부터 확인하세요.';
    } else if (arcType === 'loss_warning') {
      tone = '주의';
      const pName = primarySymKo ? primarySymKo.split('·')[0] : '기회';
      leadVerdict = '다가왔던 ' + pName + '의 좋은 기운을 손끝에서 놓칠 수 있는 경고입니다.';
      summaryBody = '큰 화가 닥친다기보다 마무리가 느슨해져 눈앞의 몫을 흘릴 수 있는 흐름입니다. 이미 잡힌 약속과 조건을 한 번 더 조여야 할 때입니다.';
      summary = leadVerdict + ' ' + summaryBody;
      todayAction = '마무리가 덜 된 계약·결제·약속 한 건의 시간과 숫자를 오늘 다시 확인하세요.';
    } else if (breakdown.length >= 1) {
      if (parsed.deceasedMeta && primarySymKo === '조상') {
        const dm = parsed.deceasedMeta;
        const ancBind = parsed.symBindings['조상'] || {};
        const ovAnc = overrides && overrides['조상'];
        const hasSmile = (ovAnc && ovAnc.look) ? (ovAnc.look === '웃음') : ancBind.look.includes('웃음');
        const hasAngry = (ovAnc && ovAnc.look) ? (ovAnc.look === '화남') : ancBind.look.includes('화남');
        const hasGiftOrMeal = (ovAnc && ovAnc.look) ? (ovAnc.look === '선물') : (dm.meal || ancBind.look.includes('선물'));
        const hasHug = (ovAnc && ovAnc.look) ? false : ancBind.act.includes('안겼다');
        const whoLbl = dm.labelKo;

        if (hasAngry) {
          tone = '주의';
          leadVerdict = josaIGa(whoLbl) + ' 어둡거나 화난 모습은 놓친 문제를 살피라는 경고입니다.';
          summaryBody = '마음 한쪽에 걸리던 집안일이나 무리한 일정이 없는지 점검할 때입니다. 서두르기보다 가까운 일부터 하나씩 정돈하세요.';
          todayAction = '오래 미뤄 둔 집안일이나 걸리던 약속 한 건을 오늘 차분히 정리하세요.';
        } else if (hasGiftOrMeal) {
          tone = '길몽';
          leadVerdict = dm.meal
            ? (josaIGa(whoLbl) + ' 밥을 차려 주신 꿈은 따뜻한 보살핌과 식복의 길몽입니다.')
            : (josaIGa(whoLbl) + ' 무언가를 건네주신 꿈은 든든한 도움과 결실의 길몽입니다.');
          summaryBody = '그리움과 함께 요즘 지친 몸과 마음을 잘 챙기라는 뜻이 담겨 있습니다. 들어오는 좋은 기운을 놓치지 않도록 일상 리듬을 지키세요.';
          todayAction = '오늘은 따뜻한 식사 한 끼를 챙기며 고인을 떠올리는 시간을 잠시 가지세요.';
        } else if (hasSmile) {
          tone = '양면';
          leadVerdict = josaIGa(whoLbl) + ' 웃으신 꿈은 반가운 소식일 수도, 휴식 신호일 수도 있습니다.';
          summaryBody = '표정이 환하고 마음이 편안했다면 그리움이 풀리고 경사가 닿는 길조로 봅니다. 반대로 쓸쓸하거나 따라오라는 느낌이 강했다면 건강과 일상을 돌아볼 때입니다.';
          todayAction = '고인과의 좋은 기억을 떠올리고 오늘 무리한 일정과 컨디션부터 살피세요.';
        } else if (hasHug) {
          tone = '길몽';
          leadVerdict = josaWaGwa(whoLbl) + ' 따뜻하게 안긴 꿈은 외로움과 피로가 위로받는 길몽입니다.';
          summaryBody = '혼자 버텨 온 시간의 긴장이 꿈속 온기로 풀려 나오는 장면입니다. 마음이 한결 가벼워지며 일상을 다시 추스를 힘이 생깁니다.';
          todayAction = '오늘은 스스로를 몰아붙이지 말고 따뜻한 차 한 잔으로 마음을 쉬게 하세요.';
        } else if (dm.silent) {
          tone = '양면';
          leadVerdict = josaIGa(whoLbl) + ' 말없이 서 계신 꿈은 지금의 길을 돌아보라는 신호입니다.';
          summaryBody = '불길한 징조라기보다 최근 겪는 고민이나 갈림길 앞에서 잠시 멈추라는 뜻으로 봅니다. 그리움과 함께 지금 마음가짐을 차분히 가다듬을 때입니다.';
          todayAction = '조용한 시간에 고인을 떠올리며 가장 마음 쓰이는 고민 하나를 적어 보세요.';
        } else if (dm.role === 'friend') {
          tone = '양면';
          leadVerdict = '먼저 떠난 친구가 나온 꿈은 소중한 기억과 그리움이 비친 장면입니다.';
          summaryBody = '예전에 함께 나누었던 가치나 초심을 다시 떠올리게 하는 계기로도 읽습니다. 깨어난 뒤 마음이 따뜻했다면 위로의 신호에 가깝습니다.';
          todayAction = '친구와의 좋은 추억을 떠올리고 지금 곁의 소중한 인연들과 약속을 챙기세요.';
        } else if (dm.role === 'pet') {
          tone = '길몽';
          leadVerdict = '떠난 반려동물이 나타난 꿈은 깊은 정과 그리움이 위로로 찾아온 길몽입니다.';
          summaryBody = '함께했던 따뜻한 기억이 마음을 어루만지며 빈자리가 천천히 아물어 가는 흐름입니다. 일상의 평온을 회복하고 있다는 부드러운 신호로 읽습니다.';
          todayAction = '함께했던 사진을 한 번 보고 오늘 내 몸과 마음을 포근하게 쉬게 해 주세요.';
        } else if (dm.role === 'spouse') {
          tone = '양면';
          leadVerdict = '돌아가신 배우자가 나온 꿈은 그리움과 함께 마음을 돌보라는 신호입니다.';
          summaryBody = '분위기가 편안했다면 곁을 지켜 주는 위로로, 마음이 무거웠다면 혼자 짊어진 무게를 잠시 내려놓으라는 뜻으로 읽습니다.';
          todayAction = '오늘은 할 일을 하나 줄이고 식사와 휴식부터 정성껏 챙겨 주세요.';
        } else {
          tone = '양면';
          leadVerdict = josaIGa(whoLbl) + ' 나타난 꿈은 그리움과 집안 흐름을 비추는 신호입니다.';
          summaryBody = '표정이 밝고 편안했다면 든든한 보살핌과 안정을 뜻합니다. 어딘가 근심이 느껴졌다면 미뤄 둔 집안일이나 건강을 살피라는 알림입니다.';
          todayAction = '고인께 감사의 마음을 전하고 오늘 식사와 생활 리듬을 차분히 챙기세요.';
        }
        summary = leadVerdict + ' ' + summaryBody;
      } else if (isBareSingleSym && primarySymKo && SYM_BY_KO[primarySymKo]) {
        const sObj = SYM_BY_KO[primarySymKo];
        tone = '양면';
        const spoken = shortSymName(primarySymKo, parsed.text || rawText);
        leadVerdict = spoken + ' 꿈은 상황과 기분에 따라 길흉이 크게 달라집니다.';
        summaryBody = josaEunNeun(spoken) + ' ' + josaUlReul(sObj.essence) + ' 뜻합니다. 아래 갈래와 깨어날 때 기분을 맞춰 보시면 더 정확하게 읽힙니다.';
        summary = leadVerdict + ' ' + summaryBody;
        todayAction = '꿈속 움직임과 깨어날 때 기분부터 아래에서 맞춰 보세요.';
      } else {
        const tones = breakdown.map(b => b.tone).filter(t => t !== '배경');
        if (tones.includes('주의') && (tones.includes('길몽') || tones.includes('대길몽'))) tone = '양면';
        else if (tones.includes('주의')) tone = '주의';
        else if (tones.includes('대길몽')) tone = '대길몽';
        else if (tones.includes('길몽')) tone = '길몽';
        else if (tones.includes('해소')) tone = '해소';
        else tone = '양면';

        const pieceUsedMood = Boolean(curPrimaryPiece && curPrimaryPiece.when && curPrimaryPiece.when.mood);
        const toneBeforeMood = tone;
        if (activeMood === '좋음' || activeMood === '편안') {
          if (tone === '양면') tone = '길몽';
        } else if ((activeMood === '무서움' || activeMood === '힘듦') && !pieceUsedMood) {
          if (tone === '길몽' || tone === '대길몽') tone = '양면';
          else if (tone === '양면') tone = '주의';
        } else if (activeMood === '싫음' && tone === '양면' && !pieceUsedMood) {
          tone = '주의';
        }
        if (parsed.isMiscarriage && primarySymKo === '아기·출산' && (tone === '길몽' || tone === '대길몽')) {
          tone = '양면';
        }

        const isGoodT = t => t === '길몽' || t === '대길몽' || t === '해소' || t === '돌파';
        const isNegMood = activeMood === '무서움' || activeMood === '힘듦' || activeMood === '슬픔' || activeMood === '싫음';
        moodLoweredFromGood = Boolean(isNegMood && !pieceUsedMood && isGoodT(toneBeforeMood) && !isGoodT(tone));

        if (!moodLoweredFromGood) combo = buildCombo(parsed, breakdown, primarySymKo, Boolean(curPrimaryPiece));
        if (combo && combo.kind === 'turn' && combo.looseEnd && tone === '주의' && !isNegMood) tone = '양면';

        const sObjPrimary = primarySymKo ? SYM_BY_KO[primarySymKo] : null;
        const makeShortBaseLead = (p1Str) => {
          if (!p1Str || p1Str.length <= 45) return { lead: p1Str, movedToBody: '' };
          if (sObjPrimary) {
            const shortS = primarySymKo.split('·')[0];
            const cand = shortS + ' 꿈은 ' + josaUlReul(sObjPrimary.essence) + ' 뜻하는 흐름입니다.';
            return {
              lead: cand.length <= 45 ? cand : (shortS + ' 꿈은 ' + josaUlReul(CORE_KO[primarySymKo] || sObjPrimary.essence) + ' 비추는 꿈입니다.'),
              movedToBody: p1Str,
            };
          }
          return { lead: p1Str, movedToBody: '' };
        };
        const makeLoweredLeadKo = (origP1) => {
          const shortS = primarySymKo ? primarySymKo.split('·')[0] : '이';
          const toneEnd = tone === '주의' ? '주의로 봅니다.' : '양면으로 봅니다.';
          const moodTailMap = {
            '무서움': '두려움이 커 ' + toneEnd,
            '힘듦': '지치고 버거워 ' + toneEnd,
            '슬픔': '슬픔이 짙어 ' + toneEnd,
            '싫음': '거부감이 커 ' + toneEnd,
          };
          const tail = moodTailMap[activeMood] || ('기분이 무거워 ' + toneEnd);
          let goodKind = '길몽';
          if (/태몽/.test(origP1)) goodKind = '태몽 길몽';
          else if (/재물|돈|수익|계약|이권|사업|소득|보상|횡재/.test(origP1)) goodKind = '재물 길몽';
          else if (/승진|합격|출세|명예|지위|인정|우위/.test(origP1)) goodKind = '명예 길몽';
          else if (/인연|귀인|화목|결혼|경사|조력|후원|손님/.test(origP1)) goodKind = '인연 길몽';
          else if (/보호|가호|구원|안정|회복|위로|해소/.test(origP1)) goodKind = '안정 길몽';
          else if (curPrimaryPiece && curPrimaryPiece.area === '일·돈') goodKind = '재물 길몽';
          else if (curPrimaryPiece && curPrimaryPiece.area === '사람') goodKind = '인연 길몽';
          const p1Clean = String(origP1 || '');
          const mDream = p1Clean.match(/^([^,]{2,18}?꿈은)\s/);
          const mCond = !mDream && p1Clean.match(/^([^,]{2,16}?(?:다면|으면|면))\s/);
          const mTopic = !mDream && !mCond && p1Clean.match(/^([^,]{2,15}?(?:은|는))\s/);
          let head = shortS + ' 꿈은';
          if (mDream) head = mDream[1];
          else if (mCond) head = mCond[1];
          else if (mTopic && !/(?:하는|되는|오는|가는|있는|없는|리는|지는|치는|피는|부는|타는|나는|먹는|잡는|보는|주는|받는|우는|웃는|드는|앉는|서는|뛰는|쫓는|걷는|입는|신는|쓰는|따는|끼는|여는|모르는)$/.test(mTopic[1])) {
            head = mTopic[1];
          }
          const c1 = head + ' 본래 ' + goodKind + '이나, ' + tail;
          if (c1.length <= 45) return c1;
          const c2 = head + ' 본래 길몽이나, ' + tail;
          if (c2.length <= 45) return c2;
          const c3 = shortS + ' 꿈은 본래 ' + goodKind + '이나, ' + tail;
          if (c3.length <= 45) return c3;
          return shortS + ' 꿈은 본래 길몽이나, ' + tail;
        };
        const LOWERED_BODY_MOOD_KO = {
          '무서움': '상징 자체는 좋지만 현실의 압박감이나 실수에 대한 경계심이 크게 비친 상태입니다.',
          '힘듦': '좋은 흐름이 열려도 지금 일정과 책임이 체력을 넘어서고 있으니 속도 조절이 먼저입니다.',
          '슬픔': '겉 흐름은 긍정적이나 눌러 둔 감정 피로가 올라온 상태이므로 마음을 먼저 다독일 때입니다.',
          '싫음': '기회가 닿더라도 내키지 않는 조건이나 거슬리는 요소를 먼저 정리할 필요가 있습니다.',
        };
        if (combo) {
          const byKey = key => breakdown.find(b => b.key === key);
          const coreA = coreOfCard(breakdown[0], combo.bodyPart);
          const coreB = coreOfCard(byKey(combo.partnerKey), combo.bodyPart);
          if (combo.kind === 'turn') {
            leadVerdict = josaIGa(coreA) + ' 보이지만, ' + (combo.looseEnd ? '빈틈부터 챙기라는 꿈입니다.' : (coreOfCard(byKey(combo.warnKey), combo.bodyPart) || '걸리는 일') + '부터 살피라는 꿈입니다.');
          } else {
            leadVerdict = coreB ? (coreA + '에 ' + josaIGa(coreB) + ' 겹쳐 비친 꿈입니다.') : makeShortBaseLead(breakdown[0].oneLine).lead;
          }
          const means = symKo => josaEunNeun(shortSymName(symKo, parsed.text)) + ' ' + josaUlReul(SYM_BY_KO[symKo].essence.replace(/\s*\([^)]*\)\s*$/, '')) + ' 뜻합니다.';
          const lines = [means(primarySymKo)]
            .concat(combo.sceneKeys.map(k => combo.bodyPart ? byKey(k).oneLine.replace(/^손발이나 얼굴이/, josaIGa(combo.bodyPart)).replace(/^손발이나 얼굴을/, josaUlReul(combo.bodyPart)) : byKey(k).oneLine))
            .concat(combo.plainKeys.map(k => means(byKey(k).symKo)));
          const kept = [];
          for (const ln of lines) {
            if (kept.length && (kept.join(' ').length + 1 + ln.length) > 185) continue;
            kept.push(ln);
          }
          summaryBody = kept.join(' ');
          summary = leadVerdict + ' ' + summaryBody;
        } else if (breakdown.length >= 2) {
          const p1 = breakdown[0].oneLine;
          const p2 = breakdown[1].oneLine;
          if (moodLoweredFromGood) {
            leadVerdict = makeLoweredLeadKo(p1);
            let p2Text = '';
            if (p2 && p2 !== p1) {
              const s2 = breakdown[1].symKo ? breakdown[1].symKo.split('·')[0] : '';
              p2Text = (!s2 || p2.slice(0, 20).includes(s2)) ? p2 : ('함께 나온 ' + breakdown[1].symKo + ' 꿈도 보면, ' + p2);
            }
            summaryBody = p2Text;
            summary = leadVerdict + (summaryBody ? ' ' + summaryBody : '');
          } else {
            const { lead, movedToBody } = makeShortBaseLead(p1);
            leadVerdict = lead;
            let p2Text = '';
            if (p2 && p2 !== p1) {
              const s2 = breakdown[1].symKo ? breakdown[1].symKo.split('·')[0] : '';
              p2Text = (!s2 || p2.slice(0, 20).includes(s2)) ? p2 : ('함께 나온 ' + breakdown[1].symKo + ' 꿈도 보면, ' + p2);
            }
            const bodyParts = [];
            if (movedToBody) bodyParts.push(movedToBody);
            if (p2Text) bodyParts.push(p2Text);
            summaryBody = bodyParts.join(' ');
            summary = leadVerdict + (summaryBody ? ' ' + summaryBody : '');
          }
        } else {
          const p1 = breakdown[0].oneLine;
          if (moodLoweredFromGood) {
            leadVerdict = makeLoweredLeadKo(p1);
            const bodyParts = [];
            if (sObjPrimary && sObjPrimary.base && sObjPrimary.base['사람'] && sObjPrimary.base['사람'] !== leadVerdict) {
              bodyParts.push(sObjPrimary.base['사람']);
            }
            summaryBody = bodyParts.join(' ');
            summary = leadVerdict + (summaryBody ? ' ' + summaryBody : '');
          } else {
            const { lead, movedToBody } = makeShortBaseLead(p1);
            leadVerdict = lead;
            const bodyParts = [];
            if (movedToBody) bodyParts.push(movedToBody);
            if (sObjPrimary && sObjPrimary.base && sObjPrimary.base['사람'] && sObjPrimary.base['사람'] !== leadVerdict && sObjPrimary.base['사람'] !== movedToBody) {
              bodyParts.push(sObjPrimary.base['사람']);
            }
            summaryBody = bodyParts.join(' ');
            summary = leadVerdict + (summaryBody ? ' ' + summaryBody : '');
          }
        }

        if (activeMood && MOOD_EFFECT_KO[activeMood]) {
          const moodBodyLine = moodLoweredFromGood ? (LOWERED_BODY_MOOD_KO[activeMood] || MOOD_EFFECT_KO[activeMood]) : MOOD_EFFECT_KO[activeMood];
          if (parsed.moods.includes('싫음') && primarySymKo === '벌레' && !summary.includes('싫') && !summary.includes('불쾌')) {
            const bugMood = '징그럽고 싫은 기분이 컸다면 사소한 방해를 빨리 털어내고 싶은 마음입니다.';
            summaryBody = summaryBody ? (summaryBody + ' ' + bugMood) : bugMood;
            summary = leadVerdict + ' ' + summaryBody;
          } else if (!pieceUsedMood) {
            const nextBody = summaryBody ? (summaryBody + ' ' + moodBodyLine) : moodBodyLine;
            if (nextBody.length <= 180) {
              summaryBody = nextBody;
            } else {
              const firstBody = firstSentence(summaryBody);
              summaryBody = (firstBody + ' ' + moodBodyLine).length <= 180
                ? (firstBody + ' ' + moodBodyLine)
                : moodBodyLine;
            }
            summary = leadVerdict + ' ' + summaryBody;
          }
        }

        const primaryCard = breakdown.find(b => b.symKo === primarySymKo) || breakdown[0];
        let pickedAction = (primaryCard && primaryCard.action) ? primaryCard.action : '';
        if (combo && combo.kind === 'turn' && combo.warnKey) {
          const warnCard = breakdown.find(b => b.key === combo.warnKey);
          if (warnCard && warnCard.action) pickedAction = warnCard.action;
        }
        if (!pickedAction && primarySymKo && SYM_BY_KO[primarySymKo] && SYM_BY_KO[primarySymKo].pieces) {
          const isGoodVerdict = tone === '길몽' || tone === '대길몽' || tone === '해소' || tone === '돌파';
          const isWarnVerdict = tone === '주의' || tone === '강한 경고';
          const toneMatchPiece = SYM_BY_KO[primarySymKo].pieces.find(pc => {
            if (isGoodVerdict) return pc.tone === '길몽' || pc.tone === '대길몽' || pc.tone === '해소';
            if (isWarnVerdict) return pc.tone === '주의' || pc.tone === '강한 경고';
            return true;
          }) || SYM_BY_KO[primarySymKo].pieces[0];
          if (toneMatchPiece && toneMatchPiece.ko) {
            pickedAction = splitTwoSentences(toneMatchPiece.ko).action || '';
            actionPiece = { symKo: primarySymKo, label: toneMatchPiece.label, when: toneMatchPiece.when, tone: toneMatchPiece.tone };
          }
        }
        if (!pickedAction) {
          const isGoodVerdict = tone === '길몽' || tone === '대길몽' || tone === '해소' || tone === '돌파';
          const alignedCard = breakdown.find(b => b.action && (!isGoodVerdict || b.tone !== '주의'));
          pickedAction = (alignedCard && alignedCard.action) || (breakdown.find(b => b.action)?.action) || '오늘 미루던 작은 일 한 건을 끝내며 마음을 정돈해 보세요.';
        }
        todayAction = pickedAction;
        if ((activeMood === '힘듦' || activeMood === '무서움') && !pieceUsedMood && !parsed.isMiscarriage) {
          todayAction = '무리하게 밀어붙이지 말고 오늘 가장 부담되는 일의 속도부터 늦추세요.';
        }
      }
    } else if (parsed.disambiguate) {
      const dm = parsed.disambiguate;
      tone = '안내';
      leadVerdict = '"' + dm.term + '"은 뜻이 두 가지라 꿈에 나온 쪽을 골라 주세요.';
      summaryBody = dm.options.map(o => o.label).join(' / ') + ' 가운데 해당하는 쪽을 누르면 맞춤 풀이를 바로 보여 드립니다.';
      summary = leadVerdict + ' ' + summaryBody;
      todayAction = '아래 두 선택지 중 어젯밤 꿈에 나온 쪽을 눌러 주세요.';
    } else {
      tone = '안내';
      leadVerdict = '아직 풀이가 없는 꿈입니다.';
      summaryBody = '아래에서 가까운 분야를 골라 보시거나, 꿈에 나온 다른 대상과 기분을 함께 적어 주시면 맞춤 풀이를 보여 드립니다.';
      summary = leadVerdict + ' ' + summaryBody;
      todayAction = '인상 깊었던 대상이나 깨어난 직후 기분부터 아래에서 골라 보세요.';
    }

    const hasDepartedCue = Boolean(parsed.deceasedMeta) || /(?:떠난|먼저\s*보낸|보낸\s*(?:가족|동생|형|오빠|누나|언니|부모|친구|사람)|등진|돌아가신|세상을\s*(?:뜬|떠난|뜨신)|하늘(?:나라)?로\s*간|무지개\s*다리)/.test(String(parsed.text || ''));
    if (hasDepartedCue && /안부\s*전화|안부\s*연락|가족에게.*안부/.test(todayAction || '')) {
      todayAction = '꿈에 나온 그 사람을 떠올리며 마음에 남은 말을 짧게 적어 보세요.';
    }

    if (!leadVerdict && summary) {
      const sIdx = summary.indexOf('. ');
      if (sIdx > 0) {
        leadVerdict = summary.slice(0, sIdx + 1).trim();
        summaryBody = summary.slice(sIdx + 2).trim();
      } else {
        leadVerdict = summary;
        summaryBody = '';
      }
      if (activeMood && MOOD_EFFECT_KO[activeMood] && arcType !== 'reversal_blessing' && arcType !== 'auspicious_entry') {
        if (activeMood === '힘듦' || activeMood === '슬픔') {
          summaryBody = summaryBody ? (summaryBody + ' ' + MOOD_EFFECT_KO[activeMood]) : MOOD_EFFECT_KO[activeMood];
        }
      }
    }

    const isLossScene = Boolean(parsed.isMiscarriage && primarySymKo === '아기·출산' && arcType === 'standard' && !parsed.disambiguate);
    if (isLossScene) {
      summaryBody = '꿈속 장면이 그대로 일어난다는 뜻이 아니라, 마음에 둔 걱정이 놀란 장면으로 비친 것으로 봅니다. 지금 임신 중이고 실제로 피가 비치거나 배가 아프면 꿈풀이와 상관없이 바로 산부인과에 연락하세요.';
      summary = leadVerdict + ' ' + summaryBody;
    }

    const sixKey = pickSixDreamKey(arcType, parsed, tone);
    const sixDream = SIX_DREAMS[sixKey] || SIX_DREAMS['정몽'];

    let headline = '';
    if (parsed.disambiguate) {
      headline = parsed.disambiguate.term + ' 꿈 · 뜻 고르기';
    } else if (arcType === 'reversal_blessing') {
      headline = (primarySymKo ? primarySymKo.split('·')[0] : '귀인') + ' 구원 반전 · 대길몽';
    } else if (arcType === 'collision_warning') {
      headline = (primarySymKo ? primarySymKo.split('·')[0] : '충돌') + ' 파괴 충돌 · 강한 경고';
    } else if (arcType === 'auspicious_entry') {
      headline = (primarySymKo ? primarySymKo.split('·')[0] : '길상') + ' 유입 조화 · 대길몽';
    } else if (arcType === 'uncertain_shadow') {
      const pairStr = parsed.uncertainPair ? (parsed.uncertainPair[0] + '·' + parsed.uncertainPair[1] + ' 추정') : (primarySymKo ? primarySymKo.split('·')[0] + ' 추정' : '실체 미확인');
      headline = '미지의 거대한 그림자 · ' + pairStr + ' · ' + tone;
    } else if (parsed.deceasedMeta && primarySymKo === '조상') {
      headline = parsed.deceasedMeta.labelKo + ' · ' + tone;
    } else {
      const visibleSyms = rankedSyms.map(r => r.symKo).filter(s => !suppressedSyms.has(s) || (arcType === 'hybrid_duality' && s === primarySymKo));
      const CONFLICT_HEADLINE_SYMS = new Set(['외도·이혼', '싸움·전쟁·승부', '화·꾸중', '감옥·구속', '다침·상처', '도둑·경찰', '추격·도망', '추락·떨어짐', '지진·무너짐', '환자·아픈사람', '길 잃음·헤맴', '시험·지각', '눈물·울음']);
      const isGoodTone = tone === '길몽' || tone === '대길몽' || tone === '해소' || tone === '돌파';
      const isWarnTone = tone === '주의' || tone === '강한 경고';
      const symPolarityForHeadline = s => {
        const mp = matchedPiecesBySym[s];
        if (mp && mp.tone) {
          if (mp.tone === '길몽' || mp.tone === '대길몽' || mp.tone === '해소' || mp.tone === '돌파') return 1;
          if (mp.tone === '주의' || mp.tone === '강한 경고') return -1;
          return 0;
        }
        if (CONFLICT_HEADLINE_SYMS.has(s)) return -1;
        return (SYM_BY_KO[s] && SYM_BY_KO[s].polarity) || 0;
      };
      let orderedHeadlineSyms = visibleSyms.slice();
      if (orderedHeadlineSyms.length > 1 && (isGoodTone || isWarnTone)) {
        const first = orderedHeadlineSyms[0];
        const rest = orderedHeadlineSyms.slice(1);
        if (isGoodTone) {
          const aligned = rest.filter(s => symPolarityForHeadline(s) > 0);
          const neutral = rest.filter(s => symPolarityForHeadline(s) === 0);
          orderedHeadlineSyms = [first, ...aligned, ...neutral];
        } else if (isWarnTone) {
          const aligned = rest.filter(s => symPolarityForHeadline(s) < 0);
          const neutral = rest.filter(s => symPolarityForHeadline(s) === 0);
          orderedHeadlineSyms = [first, ...aligned, ...neutral];
        }
      }
      const parts = [];
      if (parsed.hybrids.length) parts.push(parsed.hybrids[0].id === 'human_snake' ? '반인반사' : '반인반수·결합');
      if (arcType === 'hybrid_duality' && primarySymKo) parts.push(primarySymKo.split('·')[0]);
      if (parsed.places.includes('부엌')) parts.push('부엌');
      for (const s of orderedHeadlineSyms) {
        if (parts.length >= 3) break;
        const shortS = shortSymName(s, parsed.text);
        if (!parts.includes(shortS)) parts.push(shortS);
      }
      if (!parts.length && parsed.places.length) parts.push(parsed.places[0]);
      headline = (parts.length ? parts.join(' · ') : '꿈해몽 안내') + ' · ' + tone;
    }

    const followUps = [];
    const shouldAsk = !parsed.hybrids.length && arcType === 'standard' && activeSyms.length === 1 && parsed.narratives.length === 0 && breakdown.length <= 2;
    if (shouldAsk) {
      const symKo = activeSyms[0];
      const symObj = SYM_BY_KO[symKo];
      const binding = parsed.symBindings[symKo] || {};
      const curPiece = matchedPiecesBySym[symKo];
      const curLen = curPiece ? Object.keys(curPiece.when).length : 0;
      if (symObj && symObj.ask) {
        for (const a of symObj.ask) {
          const alreadyHas = (binding[a.kind] && binding[a.kind].length > 0) || (overrides && overrides[symKo] && overrides[symKo][a.kind]);
          if (alreadyHas) continue;
          const validOpts = a.options.filter(opt => {
            const testBind = { ...binding, [a.kind]: [opt] };
            const nextP = matchBestPieceForSymbol(symKo, testBind, overrides);
            return nextP && (!curPiece || Object.keys(nextP.when).length > curLen);
          });
          if (validOpts.length) {
            followUps.push({ symKo, kind: a.kind, q: a.q, options: validOpts });
            if (followUps.length >= 2) break;
          }
        }
      }
    }

    energy.sixDream = sixDream;
    const highlightTokens = findHighlightTokens(parsed);
    const primarySymObj = primarySymKo ? SYM_BY_KO[primarySymKo] : null;
    let primaryBranches = null;
    if (arcType === 'uncertain_shadow') {
      const pA = parsed.uncertainPair ? parsed.uncertainPair[0] : (primarySymKo ? primarySymKo.split('·')[0] : '큰 기회');
      const pB = parsed.uncertainPair ? parsed.uncertainPair[1] : '복잡한 부담';
      primaryBranches = {
        '일·돈': '눈앞을 스쳐 가는 큰 변수나 제안의 실체가 아직 확인되지 않은 국면입니다. 큰 기회(' + pA + ')인지 얽히는 부담(' + pB + ')인지 분명해지기 전까지는 성급한 투자·계약을 미루고 내 기반을 지키는 편이 안전합니다.',
        '사람': '상대방이나 주변 환경의 속내가 완전히 드러나지 않아 은근한 경계심이 생길 수 있는 흐름입니다. 추측으로 단정하지 말고 실제 행동을 차분히 지켜보세요.',
        '몸·마음': '자유롭게 나아가려는 의욕 아래에 "예상 밖의 큰 변수를 감당할 수 있을까" 하는 긴장이 쌓여 있다는 신호입니다. 무리한 속도를 늦추고 컨디션부터 챙기세요.',
      };
    } else if (parsed.deceasedMeta && primarySymKo === '조상') {
      const dmLbl = parsed.deceasedMeta.labelKo;
      primaryBranches = {
        '일·돈': dmLbl + '의 등장 자체가 즉각적인 손실을 뜻하지는 않습니다. 지금 밟고 있는 일과 생활 기반이 흔들리지 않도록 차분히 내실을 점검하는 계기로 삼으세요.',
        '사람': '깊은 그리움과 함께 마음의 뿌리를 돌아보는 시간입니다. 지금 곁에 있는 소중한 인연들과의 약속을 정성껏 돌보세요.',
        '몸·마음': '꿈속 표정과 분위기가 편안했다면 정서적 위로와 안정을, 무거웠다면 요즘 누적된 피로와 마음을 먼저 다독이라는 신호입니다.',
      };
    } else if (primarySymObj && curPrimaryPiece) {
      const pMeaning = splitTwoSentences(curPrimaryPiece.ko).meaning;
      const pTone = curPrimaryPiece.tone || tone;
      const isGood = pTone === '길몽' || pTone === '대길몽' || pTone === '해소' || pTone === '돌파';
      const isWarn = pTone === '주의' || pTone === '강한 경고';
      const built = {};
      if (curPrimaryPiece.branches) {
        for (const k of ['일·돈', '사람', '몸·마음']) {
          const val = curPrimaryPiece.branches[k];
          if (val && val !== pMeaning && val !== leadVerdict) built[k] = val;
        }
      } else {
        for (const k of ['일·돈', '사람', '몸·마음']) {
          if (k === curPrimaryPiece.area) continue;
          const baseTxt = primarySymObj.base && primarySymObj.base[k];
          if (!baseTxt || baseTxt === pMeaning || baseTxt === leadVerdict) continue;
          if (isWarn && /(대표\s*길몽|큰\s*길조|대길몽|행운이\s*따|재물\s*길몽)/.test(baseTxt)) continue;
          if (isGood && /(경고성\s*흉몽|강한\s*경고|불길한\s*징조)/.test(baseTxt)) continue;
          built[k] = baseTxt;
        }
      }
      primaryBranches = Object.keys(built).length ? built : null;
    } else if (primarySymObj && primarySymObj.base) {
      const built = {};
      for (const k of ['일·돈', '사람', '몸·마음']) {
        const baseTxt = primarySymObj.base[k];
        if (!baseTxt || baseTxt === leadVerdict || baseTxt === summaryBody) continue;
        built[k] = baseTxt;
      }
      primaryBranches = Object.keys(built).length ? built : null;
    }
    const scenarioBranches = (arcType === 'standard' && primarySymObj && primarySymObj.pieces)
      ? primarySymObj.pieces.slice(0, 4).map(p => ({
          symKo: primarySymKo,
          label: p.label,
          tone: p.tone,
          area: p.area,
          when: p.when,
          oneLine: splitTwoSentences(p.ko).meaning,
          isCurrent: Boolean(curPrimaryPiece && curPrimaryPiece.label === p.label),
        }))
      : [];

    const appliedClues = [];
    if (parsed.hybrids.length) {
      appliedClues.push({ kind: 'hybrid', ko: parsed.hybrids[0].id === 'human_snake' ? '반인반사(사람+뱀)' : '변형·결합' });
    }
    if (arcType === 'uncertain_shadow') {
      appliedClues.push({ kind: 'arc', arcId: 'uncertain_shadow', ko: '그림자 · 실체 미확인' });
    }
    for (const s of activeSyms.slice(0, 2)) {
      if (!suppressedSyms.has(s) || s === primarySymKo) {
        appliedClues.push({ kind: 'sym', symKo: s, ko: s });
      }
    }
    if (curPrimaryPiece) {
      appliedClues.push({ kind: 'piece', symKo: primarySymKo, pieceLabel: curPrimaryPiece.label, pieceWhen: curPrimaryPiece.when, ko: curPrimaryPiece.label });
    } else if (parsed.places.length) {
      const plDef = CONTEXT_LAYERS.places.find(x => x.id === parsed.places[0]);
      if (plDef) appliedClues.push({ kind: 'place', placeId: plDef.id, ko: plDef.title });
    }
    if (activeMood && MOOD_LABELS_KO[activeMood]) {
      appliedClues.push({ kind: 'mood', moodKey: activeMood, ko: '기분 · ' + MOOD_LABELS_KO[activeMood] });
    }

    return {
      parsed,
      primarySym: primarySymKo,
      secondarySym: secondarySymKo,
      arcType,
      isBareSingleSym,
      activeMood,
      moodLoweredFromGood,
      combo,
      actionPiece,
      isLossScene,
      moodLabel: activeMood ? MOOD_LABELS_KO[activeMood] : null,
      moodEffect: activeMood ? MOOD_EFFECT_KO[activeMood] : '',
      sixDreamKey: sixKey,
      sixDream,
      tone,
      headline,
      leadVerdict,
      summaryBody,
      summary,
      todayAction,
      primaryBranches,
      scenarioBranches,
      appliedClues,
      breakdown,
      energy,
      followUps,
      disambiguate: parsed.disambiguate || null,
      highlightTokens,
    };
  }

  function formatCopySummary(result) {
    if (!result) return '';
    const lines = [];
    lines.push('[코리케어 꿈해몽 요약]');
    lines.push('흐름: ' + result.headline + ' (' + result.sixDream.name + ')');
    lines.push('');
    lines.push(result.summary);
    if (result.todayAction) lines.push('오늘 할 일: ' + result.todayAction);
    lines.push('');
    lines.push('기운: ' + result.energy.dominantLabel + ' / 추천 색: ' + result.energy.advice.color + ' / 숫자: ' + result.energy.numbers.join(', '));
    return lines.join('\n');
  }

  root.DREAM_ENGINE_V2 = {
    DATA,
    SYM_BY_KO,
    parseDreamV2,
    synthesizeDream,
    formatCopySummary,
    computeEnergy,
  };

  if (typeof module !== 'undefined') module.exports = root.DREAM_ENGINE_V2;
})(typeof window !== 'undefined' ? window : global);
