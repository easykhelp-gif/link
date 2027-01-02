(function (root) {
  'use strict';

  const LANGS = ['ko', 'en', 'th', 'vi'];
  const LANG_MENU_ITEMS = [
    { code: 'ko', short: 'KO', label: '한국어' },
    { code: 'en', short: 'EN', label: 'English' },
    { code: 'th', short: 'TH', label: 'ภาษาไทย' },
    { code: 'vi', short: 'VI', label: 'Tiếng Việt' },
  ];

  const UI = {
    ko: {
      brandName: 'Kori Care · 꿈해몽',
      pageTitle: '코리케어 꿈해몽',
      kicker: '코리케어 전통 꿈해몽',
      h1: '어젯밤 꾼 꿈, 어떤 의미일까요?',
      sub: '꿈마다 담긴 성격과 숨은 뜻을 짚어 드립니다. 꿈의 해석과 함께 그 안에 흐르는 기운을 분석해, 오늘 하루에 도움이 될 방향까지 확인해 보세요.',
      placeholder: '생각나는 대로 꿈의 장면을 자유롭게 적어 주세요.',
      analyzeBtn: '풀이 보기',
      pickerTitle: '정확한 장면이 잘 떠오르지 않나요? 키워드로 골라 풀기',
      step1Title: '1. 꿈에 나온 핵심 대상 (1~2개 선택)',
      step2Title: '2. 어떤 상황·모습이었나요? (1개 선택)',
      step2Empty: '위에서 대상을 고르면 그 대상에 맞는 상황으로 바뀝니다.',
      step3Title: '3. 꿈속에서 느낀 기분은 어땠나요? (필수)',
      builderNeed: (n, needMood) => needMood
        ? ('단서 ' + n + '/3 선택됨 · 상황과 꿈속 기분까지 최소 3가지를 골라 주세요')
        : ('단서 ' + n + '/3 선택됨 · 최소 3가지를 선택해 주세요'),
      builderRun: n => '선택한 ' + n + '가지 단서로 꿈 풀이 보기',
      clearSelBtn: '선택 초기화',
      domainTitle: '영역별 핵심 의미',
      verdictKicker: '최종 핵심 풀이',
      tabDomains: '영역별 풀이',
      tabScenes: '장면별 풀이',
      energyCardTitle: '오늘의 기운 · 오행 밸런스',
      branchCompareTitle: '같은 상징, 장면이 달랐다면?',
      branchCompareSub: '다른 장면을 누르면 해당 상황 풀이로 바로 바뀝니다.',
      extraScenesTitle: '함께 읽힌 배경·인물',
      currentTag: '현재 풀이',
      editBtn: '수정',
      chipsEmpty: '잡힌 장면 없음 · 아래에서 분야를 선택해 주세요',
      actionLabel: '오늘 해볼 일',
      accordionTitle: '장면별 상세 풀이 (눌러서 펼치기)',
      oppositeLabel: '다른 해석:',
      branchWork: '일·돈:',
      branchPeople: '사람:',
      branchBody: '몸·마음:',
      miniDom: '꿈 기운',
      miniDay: '오늘 일진',
      miniColor: '도움 색',
      miniNum: '행운 숫자',
      energyFoot: '꿈의 성격·기운 분석·조언 자세히 보기 ▾',
      sixLbl: '꿈의 성격',
      elPairLbl: '기운 상호작용:',
      bodyLbl: '몸·컨디션 참고:',
      todayLbl: '오늘 흐름:',
      compLbl: '보완 조언',
      recActionLbl: '추천 행동:',
      rawAcc: '내 꿈 문장에서 짚은 낱말 보기',
      copyBtn: '요약 복사',
      copiedBtn: '복사되었습니다',
      resetBtn: '다른 꿈 풀기',
      fallbackTitle: '분야를 눌러 나온 상징을 직접 골라 보세요',
      footer: '전통 해몽을 바탕으로 한 풀이',
      sceneCount: n => '장면 ' + n + '개 종합',
      directPick: '직접 고르기',
      copyHeader: '[코리케어 꿈해몽 요약]',
      flowLbl: '흐름:',
      dayEnergyLbl: '기운:',
      colorLbl: '추천 색:',
      numLbl: '숫자:',
      followAskTitle: '조금 더 자세히 짚어 볼까요?',
      chipExclude: '제외',
      langMenuLabel: '언어 선택',
    },
    en: {
      brandName: 'Kori Care · Dream',
      pageTitle: 'Kori Care Dream Interpretation',
      kicker: 'Korean Traditional Dream Reading',
      h1: 'What does last night\'s dream mean?',
      sub: 'Every dream carries its own character and quiet message. Alongside the core interpretation, we analyze the energy flowing through the scene and offer helpful direction for today.',
      placeholder: 'Write the scenes from your dream freely as you remember them.',
      analyzeBtn: 'Interpret Dream',
      pickerTitle: 'Hard to describe in sentences? Pick keywords to interpret',
      step1Title: '1. Main subject in the dream (Pick 1 to 2)',
      step2Title: '2. What happened in that scene? (Pick 1)',
      step2Empty: 'Pick a subject above to see tailored situations.',
      step3Title: '3. How did you feel in the dream? (Required)',
      builderNeed: (n, needMood) => needMood
        ? (n + '/3 clues selected · Pick at least 3 including your dream mood')
        : (n + '/3 clues selected · Pick at least 3 clues total'),
      builderRun: n => 'Interpret with ' + n + ' selected clues',
      clearSelBtn: 'Reset',
      domainTitle: 'Key Areas at a Glance',
      verdictKicker: 'Core Reading',
      tabDomains: 'By Area',
      tabScenes: 'By Scene',
      energyCardTitle: 'Today\'s Energy & Five Elements',
      branchCompareTitle: 'Same Symbol, Different Scene?',
      branchCompareSub: 'Tap another scene to compare how the meaning shifts.',
      extraScenesTitle: 'Other Scenes & Context',
      currentTag: 'Current',
      editBtn: 'Edit',
      chipsEmpty: 'No scene matched yet · Pick a category below',
      actionLabel: 'Today\'s Action',
      accordionTitle: 'Scene-by-Scene Breakdown (Tap to expand)',
      oppositeLabel: 'Alternative reading:',
      branchWork: 'Work & Wealth:',
      branchPeople: 'Relationships:',
      branchBody: 'Body & Mind:',
      miniDom: 'Dream Energy',
      miniDay: 'Today Pillar',
      miniColor: 'Helpful Color',
      miniNum: 'Lucky Numbers',
      energyFoot: 'Dream Character, Energy Flow & Advice ▾',
      sixLbl: 'Dream Character',
      elPairLbl: 'Element Interaction:',
      bodyLbl: 'Body & Condition Note:',
      todayLbl: 'Today\'s Flow:',
      compLbl: 'Balance Advice',
      recActionLbl: 'Suggested Action:',
      rawAcc: 'View matched keywords in your text',
      copyBtn: 'Copy Summary',
      copiedBtn: 'Copied',
      resetBtn: 'Try Another Dream',
      fallbackTitle: 'Tap a category below to select what appeared in your dream',
      footer: 'Based on traditional Korean dream interpretation',
      sceneCount: n => n + ' scene' + (n > 1 ? 's' : '') + ' combined',
      directPick: 'Direct pick',
      copyHeader: '[Kori Care Dream Summary]',
      flowLbl: 'Reading:',
      dayEnergyLbl: 'Energy:',
      colorLbl: 'Color:',
      numLbl: 'Lucky Numbers:',
      followAskTitle: 'Narrow down one detail for a closer reading',
      chipExclude: 'Remove',
      langMenuLabel: 'Choose language',
    },
    th: {
      brandName: 'Kori Care · ทำนายฝัน',
      pageTitle: 'Kori Care ทำนายฝันเกาหลี',
      kicker: 'ทำนายฝันแบบดั้งเดิมของเกาหลี',
      h1: 'ความฝันเมื่อคืนสื่อความหมายว่าอะไร?',
      sub: 'ทุกความฝันมีลักษณะเฉพาะและข้อความที่ซ่อนอยู่ นอกจากคำทำนายหลักแล้ว เรายังวิเคราะห์พลังที่ไหลเวียนในฝันพร้อมแนวทางที่เป็นประโยชน์สำหรับวันนี้',
      placeholder: 'เขียนเล่าฉากในความฝันตามที่คุณจำได้อย่างอิสระ',
      analyzeBtn: 'ดูคำทำนาย',
      pickerTitle: 'นึกเป็นประโยคไม่ออก? เลือกคำสำคัญเพื่อทำนาย',
      step1Title: '1. สิ่งสำคัญที่เห็นในฝัน (เลือก 1-2 อย่าง)',
      step2Title: '2. เกิดเหตุการณ์แบบไหนขึ้น? (เลือก 1 อย่าง)',
      step2Empty: 'เลือกสิ่งสำคัญด้านบนเพื่อดูสถานการณ์ที่ตรงกับสัญลักษณ์นั้น',
      step3Title: '3. ความรู้สึกในฝันเป็นอย่างไร? (จำเป็น)',
      builderNeed: (n, needMood) => needMood
        ? ('เลือกแล้ว ' + n + '/3 · กรุณาเลือกอย่างน้อย 3 อย่างรวมความรู้สึกในฝัน')
        : ('เลือกแล้ว ' + n + '/3 · กรุณาเลือกอย่างน้อย 3 อย่าง'),
      builderRun: n => 'ดูคำทำนายจาก ' + n + ' องค์ประกอบที่เลือก',
      clearSelBtn: 'ล้างที่เลือก',
      domainTitle: 'ความหมายหลักแยกตามด้าน',
      verdictKicker: 'สรุปคำทำนายหลัก',
      tabDomains: 'แยกตามด้าน',
      tabScenes: 'แยกตามฉาก',
      energyCardTitle: 'พลังวันนี้และสมดุลธาตุทั้ง 5',
      branchCompareTitle: 'สัญลักษณ์เดียวกัน แต่ต่างเหตุการณ์',
      branchCompareSub: 'แตะฉากอื่นเพื่อสลับเปรียบเทียบคำทำนายทันที',
      extraScenesTitle: 'บริบทและบุคคลร่วมฉาก',
      currentTag: 'ฉากปัจจุบัน',
      editBtn: 'แก้ไข',
      chipsEmpty: 'ยังไม่พบคำสำคัญ · เลือกหมวดด้านล่างได้',
      actionLabel: 'สิ่งที่ควรทำวันนี้',
      accordionTitle: 'รายละเอียดแต่ละฉาก (แตะเพื่อเปิดอ่าน)',
      oppositeLabel: 'มุมมองอีกด้าน:',
      branchWork: 'การงานและการเงิน:',
      branchPeople: 'ความสัมพันธ์:',
      branchBody: 'ร่างกายและจิตใจ:',
      miniDom: 'พลังความฝัน',
      miniDay: 'วันธาตุวันนี้',
      miniColor: 'สีเสริมพลัง',
      miniNum: 'เลขมงคล',
      energyFoot: 'ดูลักษณะความฝัน พลังธาตุ และคำแนะนำ ▾',
      sixLbl: 'ลักษณะความฝัน',
      elPairLbl: 'ความสัมพันธ์ของธาตุ:',
      bodyLbl: 'สัญญาณร่างกาย:',
      todayLbl: 'กระแสพลังวันนี้:',
      compLbl: 'คำแนะนำปรับสมดุล',
      recActionLbl: 'การปฏิบัติที่แนะนำ:',
      rawAcc: 'ดูคำที่ระบบจับได้จากข้อความความฝัน',
      copyBtn: 'คัดลอกสรุป',
      copiedBtn: 'คัดลอกแล้ว',
      resetBtn: 'ทำนายฝันอื่น',
      fallbackTitle: 'เลือกหมวดหมู่ด้านล่างเพื่อระบุสิ่งที่ปรากฏในฝัน',
      footer: 'อ้างอิงจากการทำนายฝันแบบดั้งเดิมของเกาหลี',
      sceneCount: n => 'สรุปรวม ' + n + ' ฉาก',
      directPick: 'เลือกด้วยตนเอง',
      copyHeader: '[สรุปคำทำนายฝัน Kori Care]',
      flowLbl: 'แนวโน้ม:',
      dayEnergyLbl: 'พลังหลัก:',
      colorLbl: 'สีแนะนำ:',
      numLbl: 'เลขมงคล:',
      followAskTitle: 'ระบุรายละเอียดเพิ่มอีกนิดเพื่อความแม่นยำ',
      chipExclude: 'ตัดออก',
      langMenuLabel: 'เลือกภาษา',
    },
    vi: {
      brandName: 'Kori Care · Giải Mộng',
      pageTitle: 'Kori Care Giải Mộng Truyền Thống',
      kicker: 'Giải Mộng Truyền Thống Hàn Quốc',
      h1: 'Giấc mơ đêm qua mang ý nghĩa gì?',
      sub: 'Mỗi giấc mơ đều mang tính chất và thông điệp riêng. Bên cạnh phần giải nghĩa cốt lõi, chúng tôi phân tích nguồn khí trong giấc mơ và gợi ý hướng đi hữu ích cho hôm nay.',
      placeholder: 'Hãy viết lại những cảnh bạn nhớ trong giấc mơ một cách tự nhiên.',
      analyzeBtn: 'Xem giải mã',
      pickerTitle: 'Khó diễn tả thành câu? Chọn từ khóa để giải mã',
      step1Title: '1. Hình ảnh chính trong mơ (Chọn 1-2 mục)',
      step2Title: '2. Chuyện gì đã xảy ra? (Chọn 1)',
      step2Empty: 'Chọn hình ảnh phía trên để hiện các tình huống sát hơn.',
      step3Title: '3. Cảm xúc của bạn trong mơ ra sao? (Bắt buộc)',
      builderNeed: (n, needMood) => needMood
        ? ('Đã chọn ' + n + '/3 · Hãy chọn tối thiểu 3 yếu tố gồm cả cảm xúc')
        : ('Đã chọn ' + n + '/3 · Hãy chọn tối thiểu 3 yếu tố'),
      builderRun: n => 'Xem giải mã với ' + n + ' yếu tố đã chọn',
      clearSelBtn: 'Chọn lại',
      domainTitle: 'Ý nghĩa chính theo từng mặt',
      verdictKicker: 'Kết luận cốt lõi',
      tabDomains: 'Theo từng mặt',
      tabScenes: 'Từng cảnh mơ',
      energyCardTitle: 'Khí hôm nay & Ngũ Hành',
      branchCompareTitle: 'Cùng biểu tượng, khác tình huống?',
      branchCompareSub: 'Chạm vào tình huống khác để đối chiếu ngay lập tức.',
      extraScenesTitle: 'Bối cảnh & Nhân vật đi kèm',
      currentTag: 'Đang xem',
      editBtn: 'Sửa',
      chipsEmpty: 'Chưa nhận diện từ khóa · Hãy chọn nhóm bên dưới',
      actionLabel: 'Việc nên làm hôm nay',
      accordionTitle: 'Chi tiết từng cảnh mơ (Chạm để mở rộng)',
      oppositeLabel: 'Góc nhìn khác:',
      branchWork: 'Công việc & Tài chính:',
      branchPeople: 'Quan hệ:',
      branchBody: 'Thân & Tâm:',
      miniDom: 'Khí giấc mơ',
      miniDay: 'Nhật trụ hôm nay',
      miniColor: 'Màu trợ vận',
      miniNum: 'Con số may mắn',
      energyFoot: 'Xem tính chất mơ, ngũ hành & lời khuyên ▾',
      sixLbl: 'Tính chất giấc mơ',
      elPairLbl: 'Tương tác Ngũ Hành:',
      bodyLbl: 'Lưu ý thể trạng:',
      todayLbl: 'Dòng chảy hôm nay:',
      compLbl: 'Bổ sung cân bằng',
      recActionLbl: 'Hành động gợi ý:',
      rawAcc: 'Xem các từ khóa đã nhận diện trong câu mơ',
      copyBtn: 'Sao chép tóm tắt',
      copiedBtn: 'Đã sao chép',
      resetBtn: 'Giải giấc mơ khác',
      fallbackTitle: 'Chọn một danh mục bên dưới để chỉ định chi tiết trong mơ',
      footer: 'Dựa trên giải mộng truyền thống Hàn Quốc',
      sceneCount: n => 'Tổng hợp ' + n + ' chi tiết',
      directPick: 'Tự chọn',
      copyHeader: '[Tóm tắt Giải Mộng Kori Care]',
      flowLbl: 'Xu hướng:',
      dayEnergyLbl: 'Ngũ hành:',
      colorLbl: 'Màu hợp:',
      numLbl: 'Con số may mắn:',
      followAskTitle: 'Chọn thêm 1 chi tiết để giải sát hơn',
      chipExclude: 'Bỏ',
      langMenuLabel: 'Chọn ngôn ngữ',
    },
  };

  const CAT_I18N = {
    '신성·초월': { ko: '신·부처·하늘', en: 'Divine & Sky', th: 'พระ·เทพ·ท้องฟ้า', vi: 'Phật·Thần·Trời' },
    '동물': { ko: '동물·물고기', en: 'Animals & Fish', th: 'สัตว์·ปลา', vi: 'Động vật·Cá' },
    '벌레': { ko: '벌레·곤충', en: 'Insects', th: 'แมลง', vi: 'Côn trùng' },
    '사람·관계': { ko: '사람·가족', en: 'People & Family', th: 'ผู้คน·ครอบครัว', vi: 'Người thân' },
    '몸·생리': { ko: '내 몸·대소변', en: 'Body & Relief', th: 'ร่างกาย·ขับถ่าย', vi: 'Cơ thể·Bài tiết' },
    '자연·날씨': { ko: '물·불·자연', en: 'Water, Fire & Nature', th: 'น้ำ·ไฟ·ธรรมชาติ', vi: 'Nước·Lửa·Tự nhiên' },
    '장소·공간': { ko: '집·장소', en: 'Home & Places', th: 'บ้าน·สถานที่', vi: 'Nhà cửa·Địa điểm' },
    '물건·재물': { ko: '돈·물건·탈것', en: 'Money, Items & Vehicles', th: 'เงิน·สิ่งของ·ยานพาหนะ', vi: 'Tiền·Đồ vật·Xe' },
    '사건·체험': { ko: '상황·행동', en: 'Actions & Events', th: 'เหตุการณ์·การกระทำ', vi: 'Tình huống·Sự việc' },
  };

  const CAT_DESC_I18N = {
    '신성·초월': { ko: '부처님, 신·천사, 해·달·별, 절·교회', en: 'Buddha, deities, sun/moon/stars, temples', th: 'พระพุทธรูป เทพเจ้า ดวงอาทิตย์ วัด โบสถ์', vi: 'Đức Phật, thần linh, mặt trời, chùa chiền' },
    '동물': { ko: '뱀, 용, 호랑이, 돼지, 개, 고양이, 물고기', en: 'Snake, dragon, tiger, pig, dog, cat, fish', th: 'งู มังกร เสือ หมู สุนัข แมว ปลา', vi: 'Rắn, rồng, hổ, lợn, chó, mèo, cá' },
    '벌레': { ko: '벌레, 거미, 지네, 나비·벌', en: 'Bugs, spider, centipede, butterfly, bee', th: 'แมลง แมงมุม ตะขาบ ผีเสื้อ ผึ้ง', vi: 'Côn trùng, nhện, rết, bướm, ong' },
    '사람·관계': { ko: '조상, 부모·가족, 연인, 아기, 친구, 직장동료', en: 'Ancestors, parents, partner, baby, friend, boss', th: 'บรรพบุรุษ ครอบครัว แฟน ทารก เพื่อน หัวหน้า', vi: 'Tổ tiên, gia đình, người yêu, em bé, bạn bè' },
    '몸·생리': { ko: '이빨, 피, 머리카락, 똥·소변, 눈물·웃음', en: 'Teeth, blood, hair, excrement, tears, laughter', th: 'ฟัน เลือด ผม อุจจาระ น้ำตา เสียงหัวเราะ', vi: 'Răng, máu, tóc, phân, nước mắt, tiếng cười' },
    '자연·날씨': { ko: '물, 불, 비·눈, 산·나무, 꽃, 과일', en: 'Water, fire, rain/snow, mountain, flower, fruit', th: 'น้ำ ไฟ ฝน หิมะ ภูเขา ดอกไม้ ผลไม้', vi: 'Nước, lửa, mưa tuyết, núi rừng, hoa, trái cây' },
    '장소·공간': { ko: '집, 부엌, 화장실, 길, 직장·학교, 바다', en: 'House, kitchen, restroom, road, office, sea', th: 'บ้าน ห้องครัว ห้องน้ำ ถนน ที่ทำงาน ทะเล', vi: 'Nhà, bếp, nhà vệ sinh, đường đi, công ty' },
    '물건·재물': { ko: '돈, 금, 보석, 반지, 신발, 옷, 자동차, 배, 비행기', en: 'Money, gold, jewels, ring, shoes, clothes, car, ship, plane', th: 'เงิน ทอง เพชร แหวน รองเท้า เสื้อผ้า รถ เรือ เครื่องบิน', vi: 'Tiền, vàng, đá quý, nhẫn, giày, áo, xe, tàu, máy bay' },
    '사건·체험': { ko: '떨어짐, 하늘 날기, 죽음·장례, 쫓김, 결혼, 시험', en: 'Falling, flying, funeral, chased, wedding, exam', th: 'ตกจากที่สูง บิน งานศพ ถูกไล่ตาม แต่งงาน สอบ', vi: 'Ngã, bay, đám tang, bị đuổi, đám cưới, thi cử' },
  };

  const MOOD_I18N = {
    '좋음': {
      ko: '행복·기쁨', en: 'Happy / Joyful', th: 'มีความสุข·ยินดี', vi: 'Hạnh phúc·Vui vẻ',
      effect: {
        en: 'Clear happiness in the dream strengthens the symbol\'s positive momentum and smooth real-life reception.',
        th: 'ความสุขที่ชัดเจนในฝันช่วยหนุนพลังด้านบวกของสัญลักษณ์ให้เกิดผลราบรื่นในชีวิตจริง',
        vi: 'Niềm vui rõ nét trong mơ củng cố năng lượng tích cực giúp mọi việc diễn ra thuận hòa.',
      },
    },
    '편안': {
      ko: '평온·포근함', en: 'Calm / Cozy', th: 'สงบ·อุ่นใจ', vi: 'Bình yên·Ấm áp',
      effect: {
        en: 'A calm, comforting atmosphere signals gentle stability rather than sudden disruption.',
        th: 'บรรยากาศที่สงบอบอุ่นสื่อถึงความมั่นคงที่ค่อยๆ ลงตัวโดยไร้แรงปะทะ',
        vi: 'Không khí êm ả ấm áp báo hiệu sự ổn định dịu dàng thay vì biến động đột ngột.',
      },
    },
    '무서움': {
      ko: '두려움·불안', en: 'Scared / Anxious', th: 'กลัว·กังวล', vi: 'Sợ hãi·Lo âu',
      effect: {
        en: 'Strong fear in the dream reveals real-life pressure, caution, or worry about losing control.',
        th: 'ความกลัวและกังวลในฝันสะท้อนแรงกดดันหรือความระมัดระวังต่อความเสี่ยงในชีวิตจริง',
        vi: 'Nỗi sợ và lo âu mạnh phản ánh áp lực thực tế hoặc tâm lý e ngại trước rủi ro.',
      },
    },
    '힘듦': {
      ko: '답답·힘듦', en: 'Exhausted / Heavy', th: 'เหนื่อย·อึดอัด', vi: 'Mệt mỏi·Ngột ngạt',
      effect: {
        en: 'Feeling drained or overwhelmed warns that your pace or duties currently exceed your energy margin.',
        th: 'ความรู้สึกหนักอึ้งเหนื่อยล้าเตือนว่าภาระหรือความเร็วตอนนี้กำลังเกินกำลังใจและกายของคุณ',
        vi: 'Cảm giác nặng nề mệt mỏi nhắc rằng gánh nặng và nhịp độ hiện tại đang vượt quá sức chịu đựng.',
      },
    },
    '슬픔': {
      ko: '슬픔·서러움', en: 'Sad / Tearful', th: 'เศร้า·สะเทือนใจ', vi: 'Buồn bã·Tủi thân',
      effect: {
        en: 'Sadness in sleep acts as emotional release, signaling it is time to care gently for quiet fatigue.',
        th: 'ความเศร้าในฝันเป็นการระบายความอัดอั้นภายใน เตือนให้หันมาปลอบโยนดูแลใจตัวเอง',
        vi: 'Nỗi buồn trong giấc mơ là quá trình giải tỏa cảm xúc dồn nén, nhắc bạn tự vỗ về bản thân.',
      },
    },
    '싫음': {
      ko: '불쾌·찝찝함', en: 'Uneasy / Disgusted', th: 'อึดอัด·ไม่สบายใจ', vi: 'Khó chịu·Bất an',
      effect: {
        en: 'Lingering discomfort signals an urge to set clear boundaries against petty nuisances.',
        th: 'ความอึดอัดไม่สบายใจสื่อถึงความต้องการขีดเส้นแบ่งและเคลียร์สิ่งกวนใจรอบตัว',
        vi: 'Cảm giác khó chịu kéo dài cho thấy bạn cần đặt ranh giới rõ ràng trước điều phiền toái.',
      },
    },
  };

  const TONE_I18N = {
    ko: { '대길몽': '대길몽', '길몽': '길몽', '해소': '해소', '양면': '양면', '주의': '주의', '강한 경고': '강한 경고', '돌파': '돌파', '배경': '배경', '안내': '안내' },
    en: { '대길몽': 'Great Fortune', '길몽': 'Auspicious', '해소': 'Relief', '양면': 'Dual-Sided', '주의': 'Caution', '강한 경고': 'Strong Warning', '돌파': 'Breakthrough', '배경': 'Backdrop', '안내': 'Guide' },
    th: { '대길몽': 'มงคลใหญ่', '길몽': 'ฝันดี', '해소': 'คลี่คลาย', '양면': 'สองด้าน', '주의': 'ควรระวัง', '강한 경고': 'เตือนระดับสูง', '돌파': 'ฝ่าฟันสำเร็จ', '배경': 'ฉากหลัง', '안내': 'แนะนำ' },
    vi: { '대길몽': 'Đại Cát', '길몽': 'Cát Mộng', '해소': 'Giải Tỏa', '양면': 'Hai Mặt', '주의': 'Lưu Ý', '강한 경고': 'Cảnh Báo Mạnh', '돌파': 'Vượt Qua', '배경': 'Bối Cảnh', '안내': 'Gợi Ý' },
  };

  const AREA_I18N = {
    ko: { '일·돈': '일·돈', '사람': '사람', '몸·마음': '몸·마음' },
    en: { '일·돈': 'Work & Wealth', '사람': 'Relationships', '몸·마음': 'Body & Mind' },
    th: { '일·돈': 'การงาน·การเงิน', '사람': 'ความสัมพันธ์', '몸·마음': 'กาย·ใจ' },
    vi: { '일·돈': 'Công việc & Tài chính', '사람': 'Quan hệ', '몸·마음': 'Thân & Tâm' },
  };

  const SIX_I18N = {
    '정몽': {
      en: { name: 'Jeongmong (Direct Reflection)', desc: 'A calm reflection of real-life readiness and clear energy flow.' },
      th: { name: 'ชองมง (ฝันสะท้อนตรง)', desc: 'ภาพสะท้อนที่สงบและตรงไปตรงมาของสถานการณ์จริงและกระแสพลังในชีวิต' },
      vi: { name: 'Chính Mộng (Điềm thẳng)', desc: 'Sự phản ánh điềm tĩnh và rõ nét về dòng chảy thực tế trước mắt.' },
    },
    '희몽': {
      en: { name: 'Huimong (Joyful Dream)', desc: 'Rising vitality and harmony bringing welcome progress and good news.' },
      th: { name: 'ฮีมง (ฝันแห่งความยินดี)', desc: 'พลังชีวิตที่สดใสและความกลมกลืนซึ่งนำข่าวดีและความก้าวหน้ามาให้' },
      vi: { name: 'Hỷ Mộng (Giấc mơ vui)', desc: 'Sinh khí dâng cao và sự hài hòa mang lại tin vui cùng tiến triển thuận lợi.' },
    },
    '반몽': {
      en: { name: 'Banmong (Reversal Dream)', desc: 'A tense opening that resolves peacefully, signaling crisis turning into support.' },
      th: { name: 'พันมง (ฝันพลิกผันเป็นดี)', desc: 'เริ่มต้นด้วยความตึงเครียดแต่จบลงอย่างปลอดภัย หมายถึงวิกฤตพลิกเป็นความช่วยเหลือ' },
      vi: { name: 'Phản Mộng (Chuyển hung hóa cát)', desc: 'Mở đầu căng thẳng nhưng kết thúc bình an, báo hiệu nguy cơ chuyển thành quý nhân trợ giúp.' },
    },
    '사몽': {
      en: { name: 'Samong (Reflective Dream)', desc: 'Daily thoughts, caution, and complex relationship dynamics emerging as symbols.' },
      th: { name: 'ซามง (ฝันสะท้อนใจ)', desc: 'ความคิด ความกังวล และความซับซ้อนในความสัมพันธ์ที่ปรากฏผ่านสัญลักษณ์' },
      vi: { name: 'Tư Mộng (Giấc mơ suy tư)', desc: 'Nỗi bận tâm thường nhật và sự đan xen tâm lý hiện lên qua hình tượng biểu trưng.' },
    },
    '구몽': {
      en: { name: 'Gumong (Alert Dream)', desc: 'Mental tension asking you to double-check details so nothing slips away.' },
      th: { name: 'กูมง (ฝันเตือนสติ)', desc: 'ความกังวลภายในที่เตือนให้ตรวจเช็กนัดหมาย เอกสาร หรือเงื่อนไขให้รอบคอบ' },
      vi: { name: 'Cụ Mộng (Giấc mơ cảnh giác)', desc: 'Căng thẳng tâm lý nhắc bạn rà soát lại các cam kết để không bỏ lỡ cơ hội.' },
    },
    '악몽': {
      en: { name: 'Angmong (Warning Dream)', desc: 'A sharp warning sign telling you to pause forceful moves and protect your base.' },
      th: { name: 'อักมง (ฝันเตือนแรง)', desc: 'สัญญาณเตือนชัดเจนให้ชะลอเรื่องเสี่ยงและปกป้องฐานความมั่นคงของบ้านและงาน' },
      vi: { name: 'Ác Mộng (Cảnh báo mạnh)', desc: 'Tín hiệu nhắc dừng các bước đi quá sức để bảo vệ nền tảng gia đình và công việc.' },
    },
  };

  const GANZHI_I18N = {
    en: {
      stems: ['Gap', 'Eul', 'Byeong', 'Jeong', 'Mu', 'Gi', 'Gyeong', 'Sin', 'Im', 'Gye'],
      branches: ['Ja', 'Chuk', 'In', 'Myo', 'Jin', 'Sa', 'O', 'Mi', 'Sin', 'Yu', 'Sul', 'Hae'],
    },
    th: {
      stems: ['กับ', 'อึล', 'พยอง', 'จอง', 'มู', 'กี', 'คยอง', 'ซิน', 'อิม', 'คเย'],
      branches: ['จา', 'ชุก', 'อิน', 'มโย', 'จิน', 'ซา', 'โอ', 'มี', 'ซิน', 'ยู', 'ซุล', 'แฮ'],
    },
    vi: {
      stems: ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'],
      branches: ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'],
    },
  };

  const EL_META = {
    en: {
      names: ['Wood', 'Fire', 'Earth', 'Metal', 'Water'],
      plain: ['Wood (Growth)', 'Fire (Expansion)', 'Earth (Grounding)', 'Metal (Clarity)', 'Water (Wisdom & Flow)'],
      desc: [
        'Wood energy drives new beginnings, planning, and upward growth.',
        'Fire energy warms momentum, expression, visibility, and rapid change.',
        'Earth energy anchors stability, family foundations, home, and steady rewards.',
        'Metal energy brings clear boundaries, decisive action, precision, and structure.',
        'Water energy deepens intuition, wealth circulation, reflection, and adaptability.',
      ],
      body: {
        '목': 'Wood relates to liver vitality and tension; ease eye and shoulder strain today.',
        '화': 'Fire relates to heart warmth and sleep rhythm; cool down overheated thoughts.',
        '토': 'Earth relates to digestion and worry; eat regular warm meals today.',
        '금': 'Metal relates to breathing and tension; take slow deep breaths outdoors.',
        '수': 'Water relates to rest and stamina; protect sleep and warm hydration.',
      },
      adv: [
        { color: 'Green or Blue', food: 'Fresh leafy greens', dir: 'East', action: 'Start one small creative outline or take a morning walk.' },
        { color: 'Red or Coral', food: 'Warm soup or tea', dir: 'South', action: 'Speak warmly first and bring light into a stalled conversation.' },
        { color: 'Yellow or Beige', food: 'Grains or sweet root foods', dir: 'Center / Near home', action: 'Tidy your desk or kitchen to restore grounded balance.' },
        { color: 'White or Silver', food: 'Crisp pear or radish soup', dir: 'West', action: 'Cut one unnecessary task and keep only clear priorities.' },
        { color: 'Black or Deep Navy', food: 'Black sesame or warm broth', dir: 'North', action: 'Observe calmly before reacting and rest early tonight.' },
      ],
    },
    th: {
      names: ['ไม้', 'ไฟ', 'ดิน', 'ทอง', 'น้ำ'],
      plain: ['พลังไม้ (เติบโต)', 'พลังไฟ (ขยายตัว)', 'พลังดิน (มั่นคง)', 'พลังทอง (ชัดเจน)', 'พลังน้ำ (ลื่นไหล)'],
      desc: [
        'พลังธาตุไม้เด่นเรื่องการเริ่มต้น การวางแผน และการเติบโตอย่างต่อเนื่อง',
        'พลังธาตุไฟเด่นเรื่องแรงผลักดัน ชื่อเสียง และการเปลี่ยนแปลงที่รวดเร็ว',
        'พลังธาตุดินเด่นเรื่องรากฐาน บ้าน ครอบครัว และผลตอบแทนที่หนักแน่น',
        'พลังธาตุทองเด่นเรื่องขอบเขต การตัดสินใจ ความเฉียบขาด และระเบียบวินัย',
        'พลังธาตุน้ำเด่นเรื่องสัญชาตญาณ การหมุนเวียนทรัพย์ และความยืดหยุ่น',
      ],
      body: {
        '목': 'ธาตุไม้เชื่อมโยงกับความตึงเครียดและสายตา วันนี้ควรพักสายตาและยืดเหยียด',
        '화': 'ธาตุไฟเชื่อมโยงกับจังหวะหัวใจและการนอน ควรผ่อนคลายอารมณ์ไม่ให้เร่งเกินไป',
        '토': 'ธาตุดินเชื่อมโยงกับระบบย่อยและความกังวล ควรทานอาหารอุ่นให้ตรงเวลา',
        '금': 'ธาตุทองเชื่อมโยงกับการหายใจ ควรออกไปสูดอากาศบริสุทธิ์และหายใจลึกๆ',
        '수': 'ธาตุน้ำเชื่อมโยงกับการพักผ่อนและกำลังกาย ควรเข้านอนเร็วและดื่มน้ำอุ่น',
      },
      adv: [
        { color: 'สีเขียวหรือฟ้า', food: 'ผักสดและอาหารอ่อนโยน', dir: 'ทิศตะวันออก', action: 'เริ่มต้นวางแผนเล็กๆ 1 อย่าง หรือเดินรับลมยามเช้า' },
        { color: 'สีแดงหรือโทนอุ่น', food: 'ชาอุ่นหรือน้ำซุปอุ่น', dir: 'ทิศใต้', action: 'ทักทายหรือสื่อสารด้วยน้ำเสียงอบอุ่นเพื่อคลี่คลายบรรยากาศ' },
        { color: 'สีเหลืองหรือเบจ', food: 'ธัญพืชหรือมันเทศอุ่น', dir: 'ส่วนกลางของบ้าน', action: 'จัดระเบียบโต๊ะทำงานหรือห้องครัวให้โล่งสบายตา' },
        { color: 'สีขาวหรือเงิน', food: 'ผลไม้รสสดชื่นอย่างสาลี่', dir: 'ทิศตะวันตก', action: 'ตัดงานที่ไม่จำเป็นออก 1 อย่างและยึดตามหลักการที่ชัดเจน' },
        { color: 'สีดำหรือกรมท่า', food: 'งาดำหรือซุปร้อน', dir: 'ทิศเหนือ', action: 'สังเกตสถานการณ์อย่างใจเย็นก่อนตอบสนอง และพักผ่อนให้เพียงพอ' },
      ],
    },
    vi: {
      names: ['Mộc', 'Hỏa', 'Thổ', 'Kim', 'Thủy'],
      plain: ['Khí Mộc (Sinh trưởng)', 'Khí Hỏa (Lan tỏa)', 'Khí Thổ (Vững chãi)', 'Khí Kim (Rạch ròi)', 'Khí Thủy (Linh hoạt)'],
      desc: [
        'Khí Mộc chủ về khởi đầu mới, lập kế hoạch và sự vươn lên bền bỉ.',
        'Khí Hỏa chủ về động lực mạnh, sự chú ý và chuyển biến nhanh chóng.',
        'Khí Thổ chủ về nền tảng gia đình, nhà cửa và thành quả chắc chắn.',
        'Khí Kim chủ về ranh giới rõ ràng, quyết đoán và kỷ luật.',
        'Khí Thủy chủ về trực giác, luân chuyển tài lộc và khả năng thích ứng.',
      ],
      body: {
        '목': 'Hành Mộc liên hệ với sự căng thẳng và mắt; hôm nay nên thư giãn vai gáy.',
        '화': 'Hành Hỏa liên hệ với nhịp tim và giấc ngủ; nên giữ tâm thế dịu lại.',
        '토': 'Hành Thổ liên hệ với tiêu hóa và lo âu; nên ăn uống ấm nóng đúng bữa.',
        '금': 'Hành Kim liên hệ với hô hấp; hãy hít thở sâu nơi thoáng đãng.',
        '수': 'Hành Thủy liên hệ với nghỉ ngơi và sinh lực; hãy ngủ sớm hơn thường lệ.',
      },
      adv: [
        { color: 'Xanh lá hoặc xanh dương', food: 'Rau xanh tươi mát', dir: 'Hướng Đông', action: 'Khởi động một ý tưởng nhỏ hoặc đi dạo buổi sáng.' },
        { color: 'Đỏ hoặc cam ấm', food: 'Trà ấm hoặc canh nóng', dir: 'Hướng Nam', action: 'Chủ động mở lời ấm áp để tháo gỡ sự ngượng ngập.' },
        { color: 'Vàng hoặc màu be', food: 'Ngũ cốc hoặc khoai ấm', dir: 'Trung tâm nhà', action: 'Thu dọn lại bàn làm việc hoặc gian bếp cho gọn gàng.' },
        { color: 'Trắng hoặc bạc', food: 'Lê tươi hoặc canh củ cải', dir: 'Hướng Tây', action: 'Gạt bỏ một việc rườm rà và giữ nguyên tắc rõ ràng.' },
        { color: 'Đen hoặc xanh đậm', food: 'Mè đen hoặc súp ấm', dir: 'Hướng Bắc', action: 'Quan sát điềm tĩnh trước khi quyết định và nghỉ ngơi sớm.' },
      ],
    },
  };

  const SYM_I18N = {
    '뱀': { en: 'Snake', th: 'งู', vi: 'Rắn', essence: { en: 'wealth, strong attachment, allure, and hidden motives', th: 'โชคลาภ เสน่ห์ แรงยึดติด และเจตนาที่ซ่อนอยู่', vi: 'tài lộc, sức hút, sự ràng buộc và tâm ý ẩn giấu' } },
    '용': { en: 'Dragon', th: 'มังกร', vi: 'Rồng', essence: { en: 'breakthrough success, authority, and major achievement', th: 'ความสำเร็จยิ่งใหญ่ อำนาจวาสนา และการก้าวกระโดด', vi: 'công danh hiển hách, quyền uy và bước ngoặt lớn' } },
    '돼지': { en: 'Pig', th: 'หมู', vi: 'Lợn / Heo', essence: { en: 'abundance, unexpected income, and household blessings', th: 'ความมั่งคั่ง โชคด้านการเงิน และความอุดมสมบูรณ์', vi: 'tài lộc tự tìm đến và sự sung túc' } },
    '호랑이': { en: 'Tiger', th: 'เสือ', vi: 'Hổ', essence: { en: 'powerful authority, honor, and bold momentum', th: 'อำนาจบารมี เกียรติยศ และพลังขับเคลื่อนอันกล้าแกร่ง', vi: 'quyền uy mạnh mẽ, danh vọng và khí thế lớn' } },
    '개·강아지': { en: 'Dog / Puppy', th: 'สุนัข / ลูกสุนัข', vi: 'Chó / Cún', essence: { en: 'loyalty, close allies, or alertness around people', th: 'ความซื่อสัตย์ คนใกล้ชิด หรือความระแวงในความสัมพันธ์', vi: 'người thân cận trung thành hoặc sự cảnh giác trong quan hệ' } },
    '고양이': { en: 'Cat', th: 'แมว', vi: 'Mèo', essence: { en: 'intuition, independent charm, or subtle rivalry', th: 'สัญชาตญาณ เสน่ห์เฉพาะตัว หรือเรื่องจุกจิกระหว่างคนใกล้ตัว', vi: 'trực giác nhạy bén, nét duyên hoặc sự cạnh tranh ngầm' } },
    '물고기': { en: 'Fish', th: 'ปลา', vi: 'Cá', essence: { en: 'harvest, exam success, and fruitful results', th: 'ผลลัพธ์จากความพยายาม ความสำเร็จ และทรัพย์สิน', vi: 'thành quả lao động, tài lộc và thi cử đỗ đạt' } },
    '새': { en: 'Bird', th: 'นก', vi: 'Chim', essence: { en: 'news arriving from afar, freedom, and new spirit', th: 'ข่าวสารจากแดนไกล อิสรภาพ และแรงบันดาลใจใหม่', vi: 'tin tức từ xa, tự do và nguồn cảm hứng mới' } },
    '거북이': { en: 'Turtle', th: 'เต่า', vi: 'Rùa', essence: { en: 'longevity, steady fortune, and patient progress', th: 'อายุยืน โชคลาภที่มั่นคง และความก้าวหน้าทีละขั้น', vi: 'trường thọ, phúc lộc bền vững và tiến triển chắc chắn' } },
    '소·황소': { en: 'Cow / Ox', th: 'วัว', vi: 'Bò / Trâu', essence: { en: 'ancestral backing, real property, and honest toil', th: 'ทรัพย์สินมั่นคง รากฐานครอบครัว และผู้ช่วยที่ซื่อสัตย์', vi: 'điền sản vững chắc và sự giúp đỡ chân thành' } },
    '말·백마': { en: 'Horse / White Horse', th: 'ม้า / ม้าขาว', vi: 'Ngựa / Bạch mã', essence: { en: 'fast mobility, career advancement, and decisive news', th: 'ความคล่องตัว การเลื่อนตำแหน่ง และข่าวดีที่รวดเร็ว', vi: 'tiến bước nhanh, thăng tiến và tin vui' } },
    '쥐': { en: 'Mouse / Rat', th: 'หนู', vi: 'Chuột', essence: { en: 'small gains, sharp instincts, or minor leakage', th: 'ผลประโยชน์เล็กๆ ไหวพริบ หรือเรื่องรั่วไหลที่ต้องระวัง', vi: 'lợi nhỏ, sự nhanh nhạy hoặc hao hụt lặt vặt' } },
    '곰': { en: 'Bear', th: 'หมี', vi: 'Gấu', essence: { en: 'heavy protection, high rank, and enduring strength', th: 'การปกป้องคุ้มครอง ตำแหน่งสูง และพละกำลังที่มั่นคง', vi: 'chỗ dựa vững chắc, địa vị và sức mạnh bền bỉ' } },
    '사슴': { en: 'Deer', th: 'กวาง', vi: 'Hươu / Nai', essence: { en: 'honor, academic success, and noble gentle luck', th: 'เกียรติยศ ความสำเร็จด้านการเรียน และโชคลาภอันงดงาม', vi: 'danh dự, đỗ đạt và quý nhân nho nhã' } },
    '토끼': { en: 'Rabbit', th: 'กระต่าย', vi: 'Thỏ', essence: { en: 'kind connection, lively growth, and sweet fortune', th: 'มิตรภาพแสนดี การเติบโต และโชคเล็กๆ ที่น่ายินดี', vi: 'nhân duyên dịu dàng và sự phát triển thuận lợi' } },
    '벌레': { en: 'Insects / Bugs', th: 'แมลง / หนอน', vi: 'Côn trùng / Sâu bọ', essence: { en: 'petty chores, nagging worries, and irritating distractions', th: 'เรื่องจุกจิกกวนใจ งานยิบย่อย และความกังวลเล็กๆ ที่สะสม', vi: 'việc vặt phiền toái và nỗi bận tâm nhỏ nhặt' } },
    '거미·거미줄': { en: 'Spider / Cobweb', th: 'แมงมุม / ใยแมงมุม', vi: 'Nhện / Mạng nhện', essence: { en: 'tangled obligations or strategic patience', th: 'ภาระผูกพันที่พันตัว หรือการวางแผนอย่างอดทน', vi: 'sự ràng buộc chằng chịt hoặc kiên nhẫn chờ thời' } },
    '지네·다족류': { en: 'Centipede', th: 'ตะขาบ', vi: 'Rết', essence: { en: 'sharp vitality alongside tense caution in wealth or health', th: 'พลังแฝงและเรื่องเงินทองที่ต้องระวังความขัดแย้ง', vi: 'tài lộc đi kèm sự cần thận trọng trong quan hệ' } },
    '나비·꿀벌': { en: 'Butterfly / Bee', th: 'ผีเสื้อ / ผึ้ง', vi: 'Bướm / Ong', essence: { en: 'pleasant meetings, creative inspiration, and rewards of diligence', th: 'การพบปะที่น่ายินดี แรงบันดาลใจ และผลจากความขยัน', vi: 'cuộc gặp vui vẻ, cảm hứng và thành quả siêng năng' } },
    '조상': { en: 'Ancestors', th: 'บรรพบุรุษ', vi: 'Tổ tiên / Ông bà', essence: { en: 'family roots, elder protection, and household guidance', th: 'รากฐานตระกูล ความเมตตาคุ้มครองจากผู้ใหญ่ และข่าวดีในบ้าน', vi: 'cội nguồn gia đạo, sự che chở và điềm báo gia đình' } },
    '연인·애인': { en: 'Lover / Partner', th: 'คนรัก / แฟน', vi: 'Người yêu', essence: { en: 'intimacy, shared daily life, and unspoken feelings in love', th: 'ความใกล้ชิด ชีวิตประจำวันร่วมกัน และความรู้สึกที่ซ่อนในใจ', vi: 'sự gắn bó, sinh hoạt chung và tâm tư trong tình cảm' } },
    '가족·부모': { en: 'Family / Parents', th: 'ครอบครัว / พ่อแม่', vi: 'Gia đình / Cha mẹ', essence: { en: 'household responsibility, care, and family ties', th: 'ความรับผิดชอบในบ้าน ความห่วงใย และสายสัมพันธ์ครอบครัว', vi: 'trách nhiệm gia đình, sự quan tâm và gắn kết' } },
    '아기·출산': { en: 'Baby / Birth', th: 'ทารก / การคลอด', vi: 'Em bé / Sinh nở', essence: { en: 'new life, fresh project fruit, and tender responsibility', th: 'การเริ่มต้นใหม่ ผลผลิตที่ตั้งใจ และความรับผิดชอบใหม่', vi: 'khởi đầu mới, thành quả ấp ủ và trách nhiệm mới' } },
    '친구·지인': { en: 'Friend / Acquaintance', th: 'เพื่อน / คนรู้จัก', vi: 'Bạn bè / Người quen', essence: { en: 'social exchange, peer collaboration, or quiet comparison', th: 'การร่วมมือ ข่าวคราวจากเพื่อน หรือความรู้สึกเปรียบเทียบ', vi: 'hợp tác, tin tức từ người quen hoặc sự so sánh ngầm' } },
    '상사·동료': { en: 'Boss / Colleague', th: 'หัวหน้า / เพื่อนร่วมงาน', vi: 'Sếp / Đồng nghiệp', essence: { en: 'work pressure, recognition, and workplace dynamics', th: 'แรงกดดันในงาน การยอมรับ และบรรยากาศที่ทำงาน', vi: 'áp lực công việc, mong muốn được ghi nhận và quan hệ nơi làm việc' } },
    '낯선사람·귀신': { en: 'Stranger / Spirit', th: 'คนแปลกหน้า / วิญญาณ', vi: 'Người lạ / Bóng ma', essence: { en: 'unfamiliar change, inner anxiety, or hidden confrontation', th: 'ความเปลี่ยนแปลงที่ไม่คุ้นเคย หรือความกังวลที่ซ่อนอยู่ในใจ', vi: 'biến số xa lạ hoặc nỗi lo âu ẩn sâu trong tâm trí' } },
    '유명인·대통령': { en: 'VIP / Leader', th: 'บุคคลสำคัญ / ผู้นำ', vi: 'Người nổi tiếng / Lãnh đạo', essence: { en: 'high ambition, public recognition, and influential backing', th: 'ความทะเยอทะยาน เกียรติยศ และแรงสนับสนุนจากผู้มีอำนาจ', vi: 'khát vọng vươn cao, danh tiếng và quý nhân có vị thế' } },
    '이빨': { en: 'Teeth', th: 'ฟัน', vi: 'Răng', essence: { en: 'family stability, personal pillars, and life transitions', th: 'ความมั่นคงของครอบครัว เสาหลักชีวิต และช่วงเปลี่ยนผ่าน', vi: 'sự vững vàng của gia đạo và giai đoạn chuyển giao' } },
    '피·출혈': { en: 'Blood', th: 'เลือด', vi: 'Máu', essence: { en: 'vital circulation turning into real wealth or emotional release', th: 'พลังชีวิตที่หมุนเป็นโชคลาภจริง หรือการระบายความอัดอั้น', vi: 'sinh khí chuyển thành tài lộc thực tế hoặc sự giải tỏa' } },
    '머리카락': { en: 'Hair', th: 'เส้นผม', vi: 'Tóc', essence: { en: 'vitality, pride, tangled thoughts, and renewal', th: 'พละกำลัง ศักดิ์ศรี ความคิดที่พันกัน และการเริ่มต้นใหม่', vi: 'sinh lực, tự tôn, suy nghĩ rối ren và sự làm mới' } },
    '똥': { en: 'Excrement', th: 'อุจจาระ', vi: 'Phân', essence: { en: 'traditional folk symbol of sudden financial gain and relief', th: 'สัญลักษณ์พื้นบ้านของโชคลาภทางการเงินและการพ้นทุกข์', vi: 'biểu tượng dân gian về tài lộc bất ngờ và sự nhẹ nhõm' } },
    '오줌·소변': { en: 'Urine', th: 'ปัสสาวะ', vi: 'Nước tiểu', essence: { en: 'emotional release and clearing pent-up frustration', th: 'การปลดปล่อยความอัดอั้นและความเครียดที่สะสม', vi: 'sự giải tỏa bức bối và căng thẳng tích tụ' } },
    '손·발·얼굴': { en: 'Hands / Feet / Face', th: 'มือ / เท้า / ใบหน้า', vi: 'Tay / Chân / Khuôn mặt', essence: { en: 'ability to act, personal honor, and practical support', th: 'ความสามารถในการลงมือทำ ชื่อเสียง และผู้ช่วยเหลือ', vi: 'năng lực hành động, thể diện và cộng sự đắc lực' } },
    '물': { en: 'Water', th: 'น้ำ', vi: 'Nước', essence: { en: 'wealth flow, emotional depth, and environmental change', th: 'กระแสทรัพย์ ความลึกของอารมณ์ และความเปลี่ยนแปลง', vi: 'dòng chảy tài lộc, chiều sâu cảm xúc và biến chuyển' } },
    '불': { en: 'Fire', th: 'ไฟ', vi: 'Lửa', essence: { en: 'rising momentum, rapid prosperity, or urgent caution', th: 'แรงพุ่งทะยาน ความรุ่งเรืองรวดเร็ว หรือเหตุให้ต้องรีบระวัง', vi: 'khí thế bùng nổ, hưng thịnh nhanh hoặc cảnh báo gấp' } },
    '비·눈·번개': { en: 'Rain / Snow / Lightning', th: 'ฝน / หิมะ / ฟ้าผ่า', vi: 'Mưa / Tuyết / Sét', essence: { en: 'timely blessing, sudden awakening, or cleansing', th: 'ความชุ่มฉ่ำทันเวลา การตื่นรู้ฉับพลัน หรือการชะล้าง', vi: 'cơn mưa đúng lúc, bước ngoặt bất ngờ và gột rửa' } },
    '산·나무·숲': { en: 'Mountain / Tree / Forest', th: 'ภูเขา / ต้นไม้ / ป่า', vi: 'Núi / Cây / Rừng', essence: { en: 'big goals, steady growth, and grounded shelter', th: 'เป้าหมายใหญ่ การเติบโตมั่นคง และที่พึ่งพิงอันแข็งแกร่ง', vi: 'mục tiêu lớn, phát triển bền vững và chỗ dựa vững' } },
    '해·달·별': { en: 'Sun / Moon / Stars', th: 'ดวงอาทิตย์ / ดวงจันทร์ / ดาว', vi: 'Mặt trời / Trăng / Sao', essence: { en: 'highest honor, radiant reputation, and noble destiny', th: 'เกียรติยศสูงสุด ชื่อเสียงเจิดจรัส และวาสนาอันสูงส่ง', vi: 'vinh quang cao nhất, danh tiếng rực rỡ và quý mệnh' } },
    '지진·무너짐': { en: 'Earthquake / Collapse', th: 'แผ่นดินไหว / พังทลาย', vi: 'Động đất / Đổ sập', essence: { en: 'shaken security calling for careful structural review', th: 'ความมั่นคงที่สั่นคลอน เตือนให้ทบทวนแผนและฐานชีวิต', vi: 'nền tảng lung lay nhắc bạn kiểm tra lại kế hoạch' } },
    '꽃': { en: 'Flower', th: 'ดอกไม้', vi: 'Hoa', essence: { en: 'blooming honor, celebration, and joyful affection', th: 'ชื่อเสียงที่เบ่งบาน การเฉลิมฉลอง และความรักสดใส', vi: 'danh vọng nở rộ, tin vui và nhân duyên tươi sáng' } },
    '과일': { en: 'Fruit', th: 'ผลไม้', vi: 'Trái cây', essence: { en: 'tangible harvest, income, and sweet fruition of effort', th: 'ผลเก็บเกี่ยวที่เป็นรูปธรรม รายรับ และความสำเร็จที่สุกงอม', vi: 'thành quả thực tế, thu hoạch và kết trái ngọt' } },
    '집·이사': { en: 'House / Moving', th: 'บ้าน / การย้ายบ้าน', vi: 'Nhà cửa / Chuyển nhà', essence: { en: 'life foundation, household harmony, and vessel of fortune', th: 'รากฐานชีวิต ความสงบสุขในบ้าน และภาชนะรองรับโชคลาภ', vi: 'nền tảng cuộc sống, gia đạo và nơi tụ phúc' } },
    '부엌·주방': { en: 'Kitchen', th: 'ห้องครัว', vi: 'Nhà bếp', essence: { en: 'household livelihood, shared daily life, and intimate living sphere', th: 'ความเป็นอยู่ของบ้าน ปากท้อง และพื้นที่ชีวิตอันใกล้ชิด', vi: 'nếp sống gia đình, tài lộc ăn ở và không gian sinh hoạt riêng tư' } },
    '길·바닥': { en: 'Road / Floor', th: 'ถนน / พื้นทางเดิน', vi: 'Con đường / Mặt đất', essence: { en: 'life path ahead, daily footing, and practical progress', th: 'เส้นทางข้างหน้า แผนงาน และก้าวเดินในชีวิตจริง', vi: 'hướng đi phía trước, nền tảng bước đi và tiến độ công việc' } },
    '화장실': { en: 'Restroom', th: 'ห้องน้ำ', vi: 'Nhà vệ sinh', essence: { en: 'private wealth flow and releasing stale tension', th: 'โชคลาภลับๆ และการระบายความเครียดเก่าออก', vi: 'tài lộc kín đáo và sự giải phóng áp lực cũ' } },
    '회사·학교': { en: 'Office / School', th: 'ที่ทำงาน / โรงเรียน', vi: 'Công ty / Trường học', essence: { en: 'social duties, performance review, and learning tasks', th: 'หน้าที่ความรับผิดชอบ การประเมินผลงาน และการเรียนรู้', vi: 'trách nhiệm công việc, đánh giá năng lực và thử thách' } },
    '돈·지폐': { en: 'Money / Cash', th: 'เงิน / ธนบัตร', vi: 'Tiền bạc / Tiền giấy', essence: { en: 'tangible reward, work flow, and personal worth', th: 'ผลตอบแทน งานที่เข้ามา และคุณค่าในตัวเอง', vi: 'giá trị thực tế, thù lao và lòng tự trọng' } },
    '금': { en: 'Gold', th: 'ทองคำ', vi: 'Vàng', essence: { en: 'enduring wealth, firm honor, and high contract value', th: 'ทรัพย์สินมั่นคง เกียรติยศ และคุณค่าที่ยั่งยืน', vi: 'tài sản bền vững, danh dự và giá trị chắc chắn' } },
    '보석': { en: 'Jewel / Diamond', th: 'อัญมณี / เพชร', vi: 'Đá quý / Kim cương', essence: { en: 'shining talent, public acclaim, and rare achievement', th: 'ความสามารถโดดเด่น เกียรติยศ และผลสำเร็จอันล้ำค่า', vi: 'tài năng tỏa sáng, đỗ đạt và thành tựu quý giá' } },
    '반지': { en: 'Ring', th: 'แหวน', vi: 'Nhẫn', essence: { en: 'marriage vows, loyal partnership, and formal contracts', th: 'คำมั่นสัญญา การแต่งงาน และข้อตกลงที่ผูกพันแน่นแฟ้น', vi: 'hôn ước, sự gắn kết bền chặt và hợp đồng chính thức' } },
    '자동차': { en: 'Car / Driving', th: 'รถยนต์ / การขับรถ', vi: 'Ô tô / Lái xe', essence: { en: 'daily work momentum, speed, and personal control', th: 'แรงขับเคลื่อนงาน จังหวะความเร็ว และการควบคุมทิศทาง', vi: 'đà công việc thường ngày, tốc độ và quyền chủ động' } },
    '배': { en: 'Ship / Boat', th: 'เรือ / การเดินเรือ', vi: 'Tàu / Thuyền', essence: { en: 'shared long-term venture, team voyage, and tide of change', th: 'โครงการระยะยาวที่ร่วมเดินทางกับทีมและกระแสความเปลี่ยนแปลง', vi: 'dự án dài hạn cùng tập thể và làn sóng chuyển biến' } },
    '비행기': { en: 'Airplane', th: 'เครื่องบิน', vi: 'Máy bay', essence: { en: 'major leap upward, distant opportunity, or pressure before high goals', th: 'การก้าวกระโดดครั้งใหญ่ โอกาสทางไกล หรือแรงกดดันจากเป้าหมายสูง', vi: 'bước nhảy vọt lớn, cơ hội đi xa hoặc áp lực trước mục tiêu cao' } },
    '신발': { en: 'Shoes', th: 'รองเท้า', vi: 'Giày dép', essence: { en: 'career footing, dependable partner, and daily foundation', th: 'ฐานการงาน คู่ครองหรือผู้สนับสนุนที่พึ่งพาได้', vi: 'chỗ đứng công việc, người đồng hành và nền tảng thực tế' } },
    '옷': { en: 'Clothes', th: 'เสื้อผ้า', vi: 'Quần áo', essence: { en: 'social status, reputation, and outward role', th: 'สถานะทางสังคม ชื่อเสียง และบทบาทภายนอก', vi: 'địa vị xã hội, uy tín và vai trò bên ngoài' } },
    '열쇠': { en: 'Key', th: 'กุญแจ', vi: 'Chìa khóa', essence: { en: 'decisive solution, authority, and opening stalled doors', th: 'ทางออกสำคัญ อำนาจตัดสินใจ และกุญแจเปิดทางที่ติดขัด', vi: 'chìa khóa giải quyết bế tắc, thẩm quyền và cơ hội mở lối' } },
    '죽음·장례': { en: 'Death / Funeral', th: 'ความตาย / งานศพ', vi: 'Cái chết / Đám tang', essence: { en: 'closing an old chapter and auspicious rebirth', th: 'การปิดฉากเรื่องเก่าและเริ่มต้นบทใหม่ที่ดีขึ้น', vi: 'khép lại chặng cũ để mở ra bước chuyển mới cát lành' } },
    '추락·떨어짐': { en: 'Falling', th: 'การร่วงหล่น', vi: 'Rơi / Ngã từ trên cao', essence: { en: 'temporary groundlessness or pressure before support arrives', th: 'ความรู้สึกเคว้งหรือแรงกดดันชั่วคราวก่อนได้รับความช่วยเหลือ', vi: 'cảm giác chông chênh tạm thời hoặc áp lực trước khi được nâng đỡ' } },
    '추격·도망': { en: 'Chased / Escaping', th: 'ถูกไล่ตาม / วิ่งหนี', vi: 'Bị đuổi / Chạy trốn', essence: { en: 'pressure from unfinished tasks or avoided responsibilities', th: 'แรงกดดันจากงานค้างหรือสิ่งที่อยากหลีกเลี่ยง', vi: 'áp lực từ việc dang dở hoặc trách nhiệm đang né tránh' } },
    '부처님·보살': { en: 'Buddha / Bodhisattva', th: 'พระพุทธรูป / พระโพธิสัตว์', vi: 'Đức Phật / Bồ Tát', essence: { en: 'supreme compassion, divine shelter, and life-saving benefactor', th: 'พระเมตตาสูงสุด การคุ้มครองศักดิ์สิทธิ์ และผู้ใหญ่อุปถัมภ์', vi: 'lòng từ bi tối thượng, sự gia hộ và quý nhân cứu giúp' } },
    '신·천사·신령': { en: 'Deity / Angel / Spirit', th: 'เทพเจ้า / นางฟ้า', vi: 'Thần linh / Thiên thần', essence: { en: 'heavenly assistance and bright turning points', th: 'ความช่วยเหลือจากเบื้องบนและจุดเปลี่ยนที่สดใส', vi: 'trợ lực cao cả và bước ngoặt tươi sáng' } },
    '하늘·구름': { en: 'Sky & Clouds', th: 'ท้องฟ้าและเมฆ', vi: 'Bầu trời & Mây', essence: { en: 'clearing outlook, broad vision, and calm harmony', th: 'ทัศนวิสัยที่โปร่งใส มุมมองกว้างไกล และความสงบราบรื่น', vi: 'tầm nhìn rộng mở, quang đãng và sự hài hòa' } },
    '절·성당·교회': { en: 'Temple / Church', th: 'วัด / โบสถ์', vi: 'Chùa / Nhà thờ', essence: { en: 'spiritual sanctuary, peace, and fulfilled prayers', th: 'ที่พึ่งทางใจ ความสงบ และความปรารถนาที่สมหวัง', vi: 'chốn bình yên tâm linh và sở cầu như ý' } },
    '사자': { en: 'Lion', th: 'สิงโต', vi: 'Sư tử', essence: { en: 'strong leadership, bold authority, and influential backing', th: 'ภาวะผู้นำ อำนาจบารมี และแรงหนุนจากผู้มีอำนาจ', vi: 'lãnh đạo mạnh mẽ, uy quyền và quý nhân có tầm ảnh hưởng' } },
    '코끼리': { en: 'Elephant', th: 'ช้าง', vi: 'Voi', essence: { en: 'heavy steady wealth, dignity, and enduring foundation', th: 'ความมั่งคั่งหนักแน่น ความสง่างาม และรากฐานมั่นคง', vi: 'phú quý bền vững, đức độ và chỗ dựa vững chắc' } },
    '두꺼비·개구리': { en: 'Toad / Frog', th: 'คางคก / กบ', vi: 'Cóc / Ếch', essence: { en: 'traditional home fortune and lively positive news', th: 'โชคลาภเข้าบ้านแบบดั้งเดิมและข่าวดีที่มีชีวิตชีวา', vi: 'phúc lộc giữ nhà cổ truyền và tin vui sinh động' } },
    '늑대·여우': { en: 'Wolf / Fox', th: 'หมาป่า / สุนัขจิ้งจอก', vi: 'Sói / Cáo', essence: { en: 'sharp wit, cautious rivalry, or deceptive charm', th: 'ไหวพริบ การแข่งขัน หรือเสน่ห์ลวงที่ต้องรู้ทัน', vi: 'sự sắc sảo, cạnh tranh ngầm hoặc sức hút cần tỉnh táo' } },
    '스승·귀인': { en: 'Mentor / Benefactor', th: 'ครูอาจารย์ / ผู้มีพระคุณ', vi: 'Thầy / Quý nhân', essence: { en: 'wise guidance opening locked doors', th: 'คำแนะนำอันทรงปัญญาที่ช่วยเปิดทางที่ติดขัด', vi: 'lời chỉ dẫn sáng suốt khai thông bế tắc' } },
    '병원·치료': { en: 'Hospital / Healing', th: 'โรงพยาบาล / การรักษา', vi: 'Bệnh viện / Chữa trị', essence: { en: 'recovery, rest, and repairing neglected gaps', th: 'การฟื้นฟู การพักผ่อน และซ่อมแซมจุดที่ละเลย', vi: 'hồi phục, nghỉ ngơi và chỉnh sửa chỗ thiếu sót' } },
    '무덤·산소': { en: 'Grave / Tomb', th: 'สุสาน / หลุมศพ', vi: 'Mộ phần / Nghĩa trang', essence: { en: 'ancestral roots, past chapter closure, and deep fortune', th: 'รากเหง้าบรรพบุรุษ การปิดเรื่องเก่า และโชคที่ซ่อนอยู่', vi: 'phúc phần tổ tiên, khép lại quá khứ và chuyển vận' } },
    '엘리베이터·계단': { en: 'Elevator / Stairs', th: 'ลิฟต์ / บันได', vi: 'Thang máy / Cầu thang', essence: { en: 'rising or shifting rank and pace of progress', th: 'การเลื่อนระดับขึ้นลงและจังหวะความก้าวหน้า', vi: 'thăng trầm vị thế và nhịp độ tiến bước' } },
    '다리·터널': { en: 'Bridge / Tunnel', th: 'สะพาน / อุโมงค์', vi: 'Cầu / Đường hầm', essence: { en: 'crossing a transitional passage toward a new stage', th: 'การก้าวข้ามช่วงเปลี่ยนผ่านไปสู่ระยะใหม่', vi: 'bước chuyển tiếp qua giai đoạn thử thách sang chặng mới' } },
    '섬·드넓은 바다': { en: 'Island / Open Sea', th: 'เกาะ / ทะเลกว้าง', vi: 'Hòn đảo / Biển rộng', essence: { en: 'need for solitude, wide horizon, and deeper perspective', th: 'ความต้องการพื้นที่ส่วนตัวและขอบฟ้าที่กว้างไกลขึ้น', vi: 'khoảng lặng riêng tư và chân trời rộng mở' } },
    '음식·밥상·잔치상': { en: 'Meal / Feast', th: 'อาหาร / โต๊ะจัดเลี้ยง', vi: 'Bữa ăn / Tiệc', essence: { en: 'sustenance, shared joy, and gathering blessings', th: 'ความอุดมสมบูรณ์ การเฉลิมฉลอง และมิตรภาพ', vi: 'lộc ăn uống, sum vầy và niềm vui chung' } },
    '칼·무기': { en: 'Knife / Weapon', th: 'มีด / อาวุธ', vi: 'Dao / Vũ khí', essence: { en: 'cutting away obstacles, sharp judgment, or tension', th: 'การตัดขาดอุปสรรค การตัดสินใจเฉียบขาด หรือความตึงเครียด', vi: 'dứt khoát cắt bỏ trở ngại hoặc sự căng thẳng sắc bén' } },
    '문서·계약서': { en: 'Document / Contract', th: 'เอกสาร / สัญญา', vi: 'Hồ sơ / Hợp đồng', essence: { en: 'formal approval, exam pass, and official rights', th: 'การอนุมัติ เอกสารสำคัญ และสิทธิ์ตามสัญญา', vi: 'phê duyệt chính thức, đỗ đạt và quyền lợi hợp đồng' } },
    '보물상자': { en: 'Treasure Chest', th: 'หีบสมบัติ', vi: 'Rương kho báu', essence: { en: 'hidden talent, deserved bonus, and prized reward', th: 'คุณค่าที่ซ่อนอยู่ รางวัลอันคู่ควร และผลตอบแทนพิเศษ', vi: 'giá trị tiềm ẩn và phần thưởng xứng đáng' } },
    '하늘 비행·날아오름': { en: 'Flying in the Sky', th: 'การบินขึ้นสู่ท้องฟ้า', vi: 'Bay lên bầu trời', essence: { en: 'liberation, rising status, and soaring confidence', th: 'ความเป็นอิสระ การยกระดับฐานะ และความมั่นใจที่พุ่งสูง', vi: 'sự giải phóng, thăng tiến và tự tin bay cao' } },
    '싸움·전쟁·승부': { en: 'Fight / Contest', th: 'การต่อสู้ / การแข่งขัน', vi: 'Chiến đấu / Thi đấu', essence: { en: 'inner conflict resolution and competitive breakthrough', th: 'การคลี่คลายความขัดแย้งและการเอาชนะการแข่งขัน', vi: 'giải quyết xung đột và vượt qua cạnh tranh' } },
    '결혼·잔치': { en: 'Wedding / Banquet', th: 'งานแต่งงาน / งานเลี้ยง', vi: 'Đám cưới / Tiệc mừng', essence: { en: 'new partnership, formal contract, and milestone celebration', th: 'พันธสัญญาใหม่ ความร่วมมือสำคัญ และการเฉลิมฉลอง', vi: 'hợp tác mới, cam kết trọng đại và bước ngoặt vui' } },
    '시험·지각': { en: 'Exam / Running Late', th: 'การสอบ / มาสาย', vi: 'Thi cử / Trễ giờ', essence: { en: 'self-evaluation pressure and fear of missing timing', th: 'แรงกดดันจากการถูกประเมินและความกังวลเรื่องเวลา', vi: 'áp lực tự kiểm tra và nỗi lo trễ nhịp' } },
    '길 잃음·헤맴': { en: 'Lost / Wandering', th: 'หลงทาง', vi: 'Lạc đường', essence: { en: 'pause to clarify direction before rushing ahead', th: 'จังหวะที่ควรหยุดทบทวนทิศทางก่อนเร่งก้าวต่อ', vi: 'tạm dừng xác định lại hướng đi trước khi vội vàng' } },
    '도둑·경찰': { en: 'Thief / Police', th: 'โจร / ตำรวจ', vi: 'Trộm / Cảnh sát', essence: { en: 'guarding boundaries, clearing rumors, and fair order', th: 'การรักษาขอบเขต ความยุติธรรม และการเคลียร์ความเข้าใจผิด', vi: 'giữ ranh giới, trật tự công bằng và hóa giải hiểu lầm' } },
    '선물': { en: 'Gift', th: 'ของขวัญ', vi: 'Quà tặng', essence: { en: 'warm goodwill, recognition, and pleasant reward', th: 'น้ำใจ การยอมรับ และข่าวดีที่น่าประทับใจ', vi: 'thiện chí ấm áp, sự ghi nhận và tin vui' } },
    '원숭이': { en: 'Monkey', th: 'ลิง', vi: 'Khỉ', essence: { en: 'clever wit alongside caution against petty tricks', th: 'ความเฉลียวฉลาดและคำเตือนเรื่องเล่ห์เหลี่ยมรอบตัว', vi: 'sự lanh lợi đi kèm lời nhắc đề phòng mánh khóe' } },
    '닭·병아리': { en: 'Chicken / Chick', th: 'ไก่ / ลูกเจี๊ยบ', vi: 'Gà / Gà con', essence: { en: 'fresh dawn, household prosperity, and steady gains', th: 'รุ่งอรุณใหม่ ความอุดมสมบูรณ์ในบ้าน และรายได้มั่นคง', vi: 'bình minh mới, lộc gia đình và thu nhập ổn định' } },
    '문어·오징어·게': { en: 'Octopus / Crab', th: 'ปลาหมึก / ปู', vi: 'Bạch tuộc / Cua', essence: { en: 'tangible profit or tangled obligations pulling at once', th: 'ผลกำไรที่เป็นชิ้นเป็นอัน หรือภาระหลายทางที่พันตัว', vi: 'lợi lộc thực tế hoặc nhiều việc ràng buộc cùng lúc' } },
    '고래·돌고래': { en: 'Whale / Dolphin', th: 'วาฬ / โลมา', vi: 'Cá voi / Cá heo', essence: { en: 'grand stage, sweeping momentum, and big-hearted backing', th: 'เวทีใหญ่ พลังสนับสนุนอันกว้างขวาง และความสำเร็จใหญ่', vi: 'sân chơi lớn, thành tựu nặng ký và quý nhân rộng lượng' } },
    '폭포·우물': { en: 'Waterfall / Well', th: 'น้ำตก / บ่อน้ำ', vi: 'Thác nước / Giếng', essence: { en: 'clear breakthrough in wealth, clarity, and renewal', th: 'ทางออกที่สดชื่น กระแสทรัพย์ไหลลื่น และความปลอดโปร่ง', vi: 'khơi thông tài lộc, tinh thần sáng rõ và tươi mới' } },
    '동굴·지하': { en: 'Cave / Underground', th: 'ถ้ำ / ใต้ดิน', vi: 'Hang động / Tầng hầm', essence: { en: 'quiet inner preparation and hidden worries seeking light', th: 'การเตรียมตัวเงียบๆ และความกังวลที่กำลังหาทางออก', vi: 'sự chuẩn bị âm thầm và trăn trở cần ánh sáng' } },
    '꽃밭·정원': { en: 'Flower Garden', th: 'สวนดอกไม้', vi: 'Vườn hoa', essence: { en: 'harmonious gathering, fruition, and gentle recovery', th: 'การพบปะอันรื่นรมย์ ดอกผลที่งดงาม และการเยียวยาใจ', vi: 'sum vầy hài hòa, kết quả tốt đẹp và phục hồi tâm trí' } },
    '아이·어린이': { en: 'Child', th: 'เด็ก', vi: 'Trẻ em', essence: { en: 'fresh beginnings, pure curiosity, and nurturing care', th: 'การเริ่มต้นบริสุทธิ์ ความอยากรู้อยากเห็น และสิ่งที่ต้องดูแล', vi: 'khởi đầu trong sáng và điều cần được chăm chút' } },
    '군인·운동선수': { en: 'Soldier / Athlete', th: 'ทหาร / นักกีฬา', vi: 'Quân nhân / Vận động viên', essence: { en: 'discipline, direct courage, and competitive victory', th: 'วินัย ความกล้าเผชิญหน้า และชัยชนะจากการแข่งขัน', vi: 'kỷ luật, lòng dũng cảm và chiến thắng cạnh tranh' } },
    '환자·아픈사람': { en: 'Patient / Sick Person', th: 'ผู้ป่วย', vi: 'Bệnh nhân', essence: { en: 'need to replenish energy and care for close bonds', th: 'สัญญาณให้พักฟื้นกำลังและดูแลคนใกล้ตัวให้มากขึ้น', vi: 'nhắc nhở bồi bổ sức khỏe và quan tâm người thân' } },
    '거울·사진': { en: 'Mirror / Photo', th: 'กระจก / รูปถ่าย', vi: 'Gương / Ảnh', essence: { en: 'self-reflection, reputation, and clear incoming news', th: 'การทบทวนตัวเอง ภาพลักษณ์ และข่าวสารที่ชัดเจน', vi: 'soi chiếu bản thân, uy tín và tin tức rõ ràng' } },
    '시계·휴대폰': { en: 'Clock / Smartphone', th: 'นาฬิกา / โทรศัพท์', vi: 'Đồng hồ / Điện thoại', essence: { en: 'deadlines, precious timing, and vital communication', th: 'กำหนดเวลา จังหวะสำคัญ และการติดต่อสื่อสาร', vi: 'đúng hẹn, thời điểm quý giá và kết nối quan trọng' } },
    '침대·이불': { en: 'Bed / Blanket', th: 'เตียง / ผ้าห่ม', vi: 'Giường / Chăn', essence: { en: 'household comfort, intimacy, and deep rest', th: 'ความอบอุ่นในบ้าน ความใกล้ชิด และการพักผ่อนเต็มที่', vi: 'sự êm ấm gia đình, gần gũi và nghỉ ngơi sâu' } },
    '가방·지갑': { en: 'Bag / Wallet', th: 'กระเป๋า / กระเป๋าสตางค์', vi: 'Túi xách / Ví', essence: { en: 'vessel of resources, responsibilities, and personal credit', th: 'ภาชนะแห่งทรัพย์ ภาระหน้าที่ และการดูแลเครดิต', vi: 'nơi giữ tài sản, trách nhiệm và uy tín cá nhân' } },
    '눈물·울음': { en: 'Tears / Crying', th: 'น้ำตา / การร้องไห้', vi: 'Nước mắt / Khóc', essence: { en: 'cathartic release turning heaviness into good news', th: 'การปลดปล่อยความอัดอั้นให้คลี่คลายเป็นเรื่องน่ายินดี', vi: 'giải tỏa dồn nén chuyển nặng nề thành tin nhẹ nhõm' } },
    '웃음·노래': { en: 'Laughter / Song', th: 'เสียงหัวเราะ / เสียงเพลง', vi: 'Tiếng cười / Tiếng hát', essence: { en: 'celebration, cheerful recognition, and rising energy', th: 'การเฉลิมฉลอง การได้รับการยอมรับ และพลังบวกที่เบ่งบาน', vi: 'niềm vui chúc mừng, sự công nhận và sinh khí dồi dào' } },
    '악어': { en: 'Crocodile / Alligator', th: 'จระเข้', vi: 'Cá sấu', essence: { en: 'hidden threat, fierce competitor, or a high-stakes breakthrough', th: 'แรงกดดันที่ซ่อนอยู่ คู่แข่งที่แข็งแกร่ง หรือโอกาสใหญ่ที่ต้องระวัง', vi: 'rủi ro ẩn giấu, đối thủ mạnh hoặc bước ngoặt lớn cần tỉnh táo' } },
    '도마뱀·이구아나': { en: 'Lizard / Gecko', th: 'ตุ๊กแก / จิ้งจก / ตัวเงินตัวทอง', vi: 'Thằn lằn / Tắc kè', essence: { en: 'sudden small gains, sharp vigilance, or shifting situations', th: 'โชคลาภเล็กๆ สัญญาณเตือนสติ หรือความเปลี่ยนแปลงฉับพลัน', vi: 'lộc nhỏ bất ngờ, sự nhạy bén hoặc biến chuyển nhanh' } },
    '아이스크림·간식': { en: 'Ice Cream / Sweets', th: 'ไอศกรีม / ของหวาน', vi: 'Kem / Đồ ngọt', essence: { en: 'short-term pleasure, emotional comfort, or desire for rest', th: 'ความสุขเล็กๆ การปลอบโยนใจ หรือความอยากพักผ่อน', vi: 'niềm vui ngắn hạn, sự an ủi tinh thần hoặc nhu cầu thư giãn' } },
    '채소·곡식': { en: 'Vegetables / Grains', th: 'ผัก / ข้าวสาร / ธัญพืช', vi: 'Rau củ / Ngũ cốc', essence: { en: 'household livelihood, steady harvest, and grounded savings', th: 'ปากท้อง ผลผลิตที่มั่นคง และการสะสมทรัพย์ทีละน้อย', vi: 'sinh kế gia đình, mùa màng đủ đầy và tích lũy bền bỉ' } },
    '감옥·구속': { en: 'Prison / Confinement', th: 'คุก / การถูกกักขัง', vi: 'Nhà tù / Sự gò bó', essence: { en: 'heavy obligations, feeling boxed in, or a turning point to break free', th: 'ภาระผูกพันที่อึดอัด ความรู้สึกถูกจำกัด หรือจุดเปลี่ยนเพื่อปลดปล่อยตัวเอง', vi: 'áp lực trách nhiệm, cảm giác bị gò bó hoặc bước ngoặt thoát ra' } },
    '외도·이혼': { en: 'Infidelity / Divorce', th: 'การนอกใจ / การหย่าร้าง', vi: 'Ngoại tình / Ly hôn', essence: { en: 'anxiety over trust, unspoken distance, or re-examining a close bond', th: 'ความกังวลเรื่องความไว้ใจ ระยะห่างในใจ หรือการทบทวนความสัมพันธ์ใกล้ชิด', vi: 'nỗi lo về niềm tin, khoảng cách ngầm hoặc dịp nhìn lại mối quan hệ' } },
    '목욕·씻기': { en: 'Bathing / Washing', th: 'การอาบน้ำ / ชำระล้าง', vi: 'Tắm rửa / Gột sạch', essence: { en: 'washing off stress and fatigue to reset cleanly', th: 'การชะล้างความเหนื่อยล้าและความกังวลเพื่อเริ่มต้นใหม่', vi: 'gột bỏ mệt mỏi, lo âu để làm mới tinh thần' } },
    '술·담배': { en: 'Drinking / Smoking', th: 'ดื่มเหล้า / สูบบุหรี่', vi: 'Uống rượu / Hút thuốc', essence: { en: 'desire to unwind from pressure or a cue for moderation', th: 'ความอยากคลายเครียดจากแรงกดดัน หรือสัญญาณให้ระวังความพอดี', vi: 'mong muốn xả áp lực hoặc lời nhắc giữ chừng mực' } },
    '달리기': { en: 'Running / Sprinting', th: 'การวิ่ง / เร่งฝีเท้า', vi: 'Chạy bộ / Bứt tốc', essence: { en: 'drive toward a goal or feeling rushed by tight deadlines', th: 'แรงผลักดันสู่เป้าหมาย หรือความรู้สึกเร่งรีบแข่งกับเวลา', vi: 'động lực tiến tới mục tiêu hoặc cảm giác gấp gáp thời gian' } },
    '잠자기': { en: 'Sleeping / Napping', th: 'การนอนหลับ / พักผ่อน', vi: 'Ngủ / Nghỉ ngơi', essence: { en: 'deep need for rest and stepping back to recharge', th: 'สัญญาณว่าร่างกายและจิตใจต้องการพักผ่อนและชะลอจังหวะ', vi: 'nhu cầu nghỉ ngơi sâu và tạm dừng để hồi phục' } },
    '포옹·키스': { en: 'Hugging / Kissing', th: 'การกอด / จูบ', vi: 'Ôm / Hôn', essence: { en: 'warm emotional closeness, comfort, and mutual goodwill', th: 'ความอบอุ่นใกล้ชิด การปลอบโยนใจ และไมตรีจิตต่อกัน', vi: 'sự gần gũi ấm áp, an ủi và thiện cảm đôi bên' } },
    '다침·상처': { en: 'Injury / Wound', th: 'การบาดเจ็บ / บาดแผล', vi: 'Bị thương / Vết thương', essence: { en: 'caution against hasty mistakes and tending emotional or physical strain', th: 'สัญญาณเตือนให้ลดความเร่งรีบและใส่ใจดูแลทั้งกายและใจ', vi: 'nhắc chậm lại để tránh sơ suất và chăm sóc tổn thương' } },
    '화·꾸중': { en: 'Anger / Scolding', th: 'ความโกรธ / การถูกดุ', vi: 'Tức giận / Bị mắng', essence: { en: 'releasing pent-up frustration or feeling pressured by evaluation', th: 'การระบายความอึดอัดที่เก็บไว้ หรือแรงกดดันจากการถูกประเมิน', vi: 'giải tỏa bức xúc dồn nén hoặc áp lực từ sự đánh giá' } },
    '청소·정리': { en: 'Cleaning / Tidying', th: 'การทำความสะอาด / จัดระเบียบ', vi: 'Dọn dẹp / Sắp xếp', essence: { en: 'clearing away old worries to welcome a fresh start', th: 'การสะสางความกังวลเก่าเพื่อเปิดทางให้สิ่งใหม่เข้ามา', vi: 'dọn sạch bận tâm cũ để đón khởi đầu mới nhẹ nhàng' } },
    '전화·연락': { en: 'Phone Call / Contact', th: 'การโทรศัพท์ / ติดต่อสื่อสาร', vi: 'Gọi điện / Liên lạc', essence: { en: 'anticipated news, communication needs, or feeling unheard', th: 'ข่าวสารที่รอคอย ความต้องการสื่อสาร หรือความรู้สึกติดต่อไม่ถึง', vi: 'tin tức mong chờ, nhu cầu kết nối hoặc cảm giác khó liên lạc' } },
  };

  const PLACES_I18N = {
    '부엌': {
      en: { title: 'Kitchen Space', partnerTitle: 'Partner\'s Kitchen & Living Sphere', one: 'In traditional interpretation, the kitchen represents livelihood, food fortune, and shared home rhythm.', detail: 'Seeing someone act in a partner\'s or family kitchen reflects deep involvement in daily life affairs or a new influence entering the household.', opp: 'If the kitchen felt uneasy or dark, check hidden tension around household routines and finances.' },
      th: { title: 'ห้องครัว·พื้นที่ชีวิต', partnerTitle: 'ห้องครัวในบ้านคนรัก', one: 'ตามตำราทำนายฝัน ห้องครัวหมายถึงความเป็นอยู่ ปากท้อง และจังหวะชีวิตประจำวันในบ้าน', detail: 'การเห็นฉากในห้องครัวบ้านคนรักสะท้อนความเกี่ยวพันกับพื้นที่ชีวิตจริงหรือตัวแปรใหม่ที่เข้ามาใกล้ชิดบ้าน', opp: 'หากบรรยากาศในครัวอึดอัด ควรใส่ใจเรื่องรายจ่ายและความตึงเครียดเล็กๆ ในบ้าน' },
      vi: { title: 'Nhà bếp·Không gian sống', partnerTitle: 'Gian bếp nhà người yêu', one: 'Theo giải mộng truyền thống, nhà bếp tượng trưng cho sinh kế, lộc ăn ở và nhịp sống gia đình.', detail: 'Hình ảnh diễn ra trong bếp nhà người yêu phản ánh sự gắn kết đời sống thực tế hoặc yếu tố mới bước vào không gian chung.', opp: 'Nếu căn bếp mang cảm giác bất an, hãy lưu ý chi tiêu hoặc căng thẳng ngầm trong sinh hoạt.' },
    },
    '길': {
      en: { title: 'Path / Road Ahead', one: 'The road represents your direction in life, plans, and the path of current work.', detail: 'Obstacles on the ground or road reflect realistic hurdles along your active goals.', opp: 'Even when blocked, walking past the obstacle signals steady execution power.' },
      th: { title: 'ถนน·เส้นทางเดิน', one: 'ถนนในฝันหมายถึงทิศทางชีวิต แผนงาน และเส้นทางที่กำลังก้าวเดิน', detail: 'สิ่งกีดขวางบนทางเดินสะท้อนอุปสรรคเล็กน้อยในชีวิตจริงที่ต้องจัดการ', opp: 'หากคุณเดินผ่านไปได้ แปลว่ายังมีพลังใจที่จะฝ่าไปต่อ' },
      vi: { title: 'Con đường·Mặt đất', one: 'Con đường tượng trưng cho hướng đi, kế hoạch và tiến trình công việc trước mắt.', detail: 'Chướng ngại nằm trên lối đi phản ánh những vướng mắc thực tế cần xử lý.', opp: 'Nếu bạn vẫn đi qua được, đó là dấu hiệu của bản lĩnh vượt khó.' },
    },
    '집': {
      en: { title: 'House & Living Base', one: 'A house mirrors your inner stability, living foundation, and family boundary.', detail: 'Being inside a partner\'s or family home reflects how closely your lives and private boundaries overlap.', opp: 'An uninvited or unsettling guest inside points to boundaries you need to protect.' },
      th: { title: 'บ้าน·รากฐานชีวิต', one: 'บ้านสะท้อนสภาพจิตใจ รากฐานชีวิต และครอบครัวของคุณ', detail: 'การอยู่ในบ้านของตัวเองหรือบ้านคนรักสะท้อนความใกล้ชิดและขอบเขตชีวิตส่วนตัว', opp: 'หากมีสิ่งไม่พึงประสงค์เข้ามาในบ้าน เตือนให้ระวังการรุกล้ำความเป็นส่วนตัว' },
      vi: { title: 'Ngôi nhà·Nền tảng sống', one: 'Ngôi nhà soi chiếu tâm thế nội tại, nền tảng sống và gia đình.', detail: 'Ở trong nhà mình hoặc nhà người yêu cho thấy mức độ gắn kết và ranh giới riêng tư hiện tại.', opp: 'Nếu có vị khách lạ gây bất an trong nhà, hãy chú ý bảo vệ ranh giới cá nhân.' },
    },
    '화장실': {
      en: { title: 'Restroom', one: 'Traditionally, a restroom holds both hidden financial luck and emotional release.', detail: 'Clean and smooth relief means resolution; blocked or dirty scenes point to lingering delays.', opp: 'Avoid messy or rushed arrangements if the space felt unusable.' },
      th: { title: 'ห้องน้ำ', one: 'ห้องน้ำสื่อถึงโชคลาภทางอ้อมและการระบายความเครียดที่ค้างคา', detail: 'หากสะอาดและโล่งใจคือการคลี่คลาย แต่หากสกปรกหรือหาไม่เจออาจมีเรื่องติดขัดชั่วคราว', opp: 'หากใช้การไม่ได้เลยให้ตรวจเช็กงานที่กำลังค้าง' },
      vi: { title: 'Nhà vệ sinh', one: 'Nhà vệ sinh tượng trưng cho tài lộc kín đáo và việc giải tỏa cảm xúc dồn nén.', detail: 'Sạch sẽ thông thoáng là điềm hanh thông; bẩn hoặc tắc nghẽn báo hiệu sự trì trệ.', opp: 'Nếu quá bẩn khiến bạn né tránh, hãy rà soát vướng mắc nhỏ trong kế hoạch.' },
    },
    '직장': {
      en: { title: 'Office / Workplace', one: 'Mirrors current work duties, responsibility, and performance tension.', detail: 'Dreaming of your office often aligns with upcoming changes in tasks or evaluation.', opp: 'An empty or unfamiliar office suggests reviewing your career direction.' },
      th: { title: 'ที่ทำงาน·สำนักงาน', one: 'สะท้อนบทบาทหน้าที่ ความรับผิดชอบ และความตึงเครียดเรื่องงาน', detail: 'มักปรากฏเมื่อกำลังมีเรื่องประเมินผลงานหรือการปรับเปลี่ยนหน้าที่', opp: 'หากที่ทำงานดูแปลกตา อาจถึงเวลาทบทวนทิศทางงานใหม่' },
      vi: { title: 'Nơi làm việc·Văn phòng', one: 'Phản ánh vai trò, trách nhiệm và áp lực đánh giá trong công việc.', detail: 'Thường xuất hiện khi bạn đang chuẩn bị thay đổi vị trí hoặc nhiệm vụ.', opp: 'Nếu nơi làm việc trở nên xa lạ, đã đến lúc xem xét lại định hướng.' },
    },
    '학교': {
      en: { title: 'School / Exam Room', one: 'Appears when you feel tested, unprepared, or facing a learning challenge.', detail: 'Classrooms and exam halls highlight self-standards and pressure to perform well.', opp: 'A calm old classroom can signal revisiting early talents with fresh focus.' },
      th: { title: 'โรงเรียน·ห้องเรียน', one: 'มักฝันถึงเมื่อรู้สึกเหมือนกำลังถูกทดสอบหรือยังไม่พร้อมเต็มที่', detail: 'สะท้อนความกดดันจากมาตรฐานของตัวเองหรือโจทย์ใหม่ที่ต้องเรียนรู้', opp: 'หากบรรยากาศสงบดี อาจหมายถึงการนำทักษะเดิมกลับมาใช้ให้เกิดประโยชน์' },
      vi: { title: 'Trường học·Phòng thi', one: 'Xuất hiện khi bạn cảm thấy đang bị kiểm tra năng lực hoặc áp lực chuẩn bị.', detail: 'Phòng học và phòng thi phản ánh kỳ vọng bản thân đối với thử thách mới.', opp: 'Nếu lớp học cũ mang lại cảm giác bình yên, hãy tận dụng lại sở trường vốn có.' },
    },
    '물가': {
      en: { title: 'River / Ocean / Shore', one: 'Mirrors deep emotion alongside broad financial or environmental shifts.', detail: 'Calm clear water indicates smooth expansion; dark rough waves warn against emotional drain.', opp: 'Feeling cold and wet can signal physical fatigue needing rest.' },
      th: { title: 'ริมน้ำ·แม่น้ำ·ทะเล', one: 'สะท้อนความลึกซึ้งของอารมณ์และการเปลี่ยนแปลงใหญ่ด้านทรัพย์หรือสิ่งแวดล้อม', detail: 'น้ำใสสงบคือความราบรื่น ส่วนคลื่นแรงมืดครึ้มเตือนให้ระวังความเหนื่อยล้าทางใจ', opp: 'หากหนาวสั่นเพราะเปียกน้ำ ควรพักผ่อนฟื้นฟูร่างกาย' },
      vi: { title: 'Bờ sông·Biển·Mặt nước', one: 'Phản ánh chiều sâu cảm xúc cùng chuyển biến lớn về tài lộc và môi trường.', detail: 'Nước êm trong là điềm mở rộng thuận lợi; sóng dữ tối màu nhắc tránh hao tổn tâm sức.', opp: 'Nếu bị ướt lạnh sợ hãi, hãy chú ý bồi bổ lại thể lực.' },
    },
  };

  const PERSONS_I18N = {
    '연인': {
      en: { title: 'Lover / Partner', one: 'Mirrors closeness, shared lifestyle concerns, or unspoken feelings toward your partner.', act: 'Open a gentle, everyday conversation with your partner today.' },
      th: { title: 'คนรัก·แฟน', one: 'สะท้อนความใกล้ชิด ความมั่นคง หรือความรู้สึกในใจเกี่ยวกับวิถีชีวิตของคนรัก', act: 'เปิดบทสนทนานุ่มนวลเรื่องชีวิตประจำวันกับคนรักวันนี้' },
      vi: { title: 'Người yêu·Bạn đời', one: 'Phản ánh sự gắn bó, nếp sống chung và tâm tư chưa nói với người yêu.', act: 'Chủ động mở một cuộc trò chuyện nhẹ nhàng về thói quen thường ngày hôm nay.' },
    },
    '전애인': {
      en: { title: 'Former Partner', one: 'Often reflects unmet current needs or solitude rather than longing for the past.', act: 'Focus on your present routine and the people beside you today.' },
      th: { title: 'คนรักเก่า', one: 'มักสะท้อนความเหงาหรือความต้องการในปัจจุบันมากกว่าการโหยหาอดีต', act: 'หันกลับมาดูแลงานวันนี้และคนรอบข้างในปัจจุบัน' },
      vi: { title: 'Người yêu cũ', one: 'Thường phản ánh khoảng trống cảm xúc hiện tại hơn là mong muốn quay lại.', act: 'Tập trung vào nhịp sống hiện tại và những người đang ở bên bạn.' },
    },
    '여자': {
      en: { title: 'Woman Figure', one: 'Reflects care, sensitivity, or a female connection, helper, or rival nearby.', act: 'Check for subtle misunderstandings in conversations with women around you.' },
      th: { title: 'ผู้หญิงในฝัน', one: 'สื่อถึงความละเอียดอ่อน การดูแล หรือคนรู้จักฝ่ายหญิงที่มีบทบาทช่วงนี้', act: 'สังเกตน้ำเสียงหรือข้อตกลงในการพูดคุยกับผู้หญิงรอบตัว' },
      vi: { title: 'Nhân vật nữ', one: 'Biểu thị sự tinh tế, chăm sóc hoặc nhân duyên, cộng sự nữ quanh bạn.', act: 'Lưu ý sự rõ ràng trong lời nói và hẹn ước với người quen nữ giới.' },
    },
    '남자': {
      en: { title: 'Man Figure', one: 'Reflects drive, authority, or an outside collaborator in your plans.', act: 'Confirm alignment with decision-makers or male colleagues on active work.' },
      th: { title: 'ผู้ชายในฝัน', one: 'สื่อถึงพลังขับเคลื่อน ผู้ใหญ่ หรือผู้ร่วมงานภายนอก', act: 'เช็กความเข้าใจตรงกันกับหัวหน้าหรือเพื่อนร่วมงานในเรื่องที่เดินหน้าอยู่' },
      vi: { title: 'Nhân vật nam', one: 'Biểu thị động lực công việc, cấp trên hoặc đối tác bên ngoài.', act: 'Xác nhận lại sự thống nhất ý kiến với cộng sự hoặc người quyết định.' },
    },
    '직장인물': {
      en: { title: 'Boss / Colleague', one: 'Direct reflection of workload, desire for recognition, and office tension.', act: 'Summarize one key update clearly for your team or lead today.' },
      th: { title: 'หัวหน้า·เพื่อนร่วมงาน', one: 'สะท้อนภาระงาน ความต้องการการยอมรับ และบรรยากาศตึงเครียดในออฟฟิศ', act: 'สรุปใจความสำคัญของงานที่รับผิดชอบให้ชัดเจนวันนี้' },
      vi: { title: 'Sếp·Đồng nghiệp', one: 'Phản ánh trực tiếp áp lực công việc và sự nhạy cảm nơi công sở.', act: 'Chốt gọn kết luận chính cho một đầu việc phối hợp hôm nay.' },
    },
    '가족': {
      en: { title: 'Family Members', one: 'Calls attention to shared household care, elders, or family memories.', act: 'Take a quiet moment to recall a warm memory or unspoken thought about that person today.' },
      th: { title: 'ครอบครัว·คนในบ้าน', one: 'สะท้อนความผูกพันในบ้าน ความทรงจำ หรือความห่วงใยที่มีต่อคนในครอบครัว', act: 'ลองใช้เวลาเงียบๆ จดบันทึกความรู้สึกดีๆ หรือคำที่ค้างอยู่ในใจต่อคนคนนั้นวันนี้' },
      vi: { title: 'Gia đình·Người thân', one: 'Phản ánh sự gắn kết gia đình, kỷ niệm hoặc tâm tư dành cho người thân.', act: 'Dành ít phút tĩnh lặng ghi lại kỷ niệm ấm áp hoặc điều bạn muốn nhắn gửi trong lòng hôm nay.' },
    },
  };

  const WORD_TR = {
    '사람': { en: 'Human', th: 'คน', vi: 'Người' },
    '여성': { en: 'Woman', th: 'ผู้หญิง', vi: 'Phụ nữ' },
    '여자': { en: 'Woman', th: 'ผู้หญิง', vi: 'Phụ nữ' },
    '남자': { en: 'Man', th: 'ผู้ชาย', vi: 'Đàn ông' },
    '남성': { en: 'Man', th: 'ผู้ชาย', vi: 'Đàn ông' },
    '인간': { en: 'Human', th: 'มนุษย์', vi: 'Con người' },
    '뱀': { en: 'Snake', th: 'งู', vi: 'Rắn' },
    '구렁이': { en: 'Serpent', th: 'งูใหญ่', vi: 'Rắn lớn' },
    '호랑이': { en: 'Tiger', th: 'เสือ', vi: 'Hổ' },
    '용': { en: 'Dragon', th: 'มังกร', vi: 'Rồng' },
    '돼지': { en: 'Pig', th: 'หมู', vi: 'Lợn' },
    '개': { en: 'Dog', th: 'สุนัข', vi: 'Chó' },
    '강아지': { en: 'Puppy', th: 'ลูกสุนัข', vi: 'Cún' },
    '고양이': { en: 'Cat', th: 'แมว', vi: 'Mèo' },
    '물고기': { en: 'Fish', th: 'ปลา', vi: 'Cá' },
    '거북이': { en: 'Turtle', th: 'เต่า', vi: 'Rùa' },
    '새': { en: 'Bird', th: 'นก', vi: 'Chim' },
    '친구': { en: 'Friend', th: 'เพื่อน', vi: 'Bạn bè' },
    'person': { en: 'Person', th: 'คน', vi: 'Người' },
    'snake': { en: 'Snake', th: 'งู', vi: 'Rắn' },
  };
  function trWord(w, lang) {
    if (!w) return '';
    if (WORD_TR[w] && WORD_TR[w][lang]) return WORD_TR[w][lang];
    for (const [k, obj] of Object.entries(WORD_TR)) {
      if (w.includes(k) && obj[lang]) return obj[lang];
    }
    return SYM_I18N[w] ? SYM_I18N[w][lang] : (lang === 'en' ? 'Figure' : lang === 'th' ? 'ร่าง' : 'Hình tượng');
  }

  const HYBRIDS_I18N = {
    human_snake: {
      en: {
        kind: 'Primary Focus · Human-Snake Hybrid',
        title: 'Snake Embodied',
        one: 'The central symbol is the Snake taking human form, pointing to hidden motives, strong allure, or subtle attachment inside a close setting.',
        detail: 'Rather than an ordinary person, the Snake borrows a human face to show a mix of familiar warmth on the surface and guarded real-world calculation beneath.',
        opp: 'In folk tradition, a calm half-snake figure doing domestic work can also foretell unusual support or unexpected fortune.',
        act: 'Calmly verify one matter with a close person instead of jumping to accusations.',
      },
      th: {
        kind: 'จุดศูนย์กลาง · กึ่งคนกึ่งงู',
        title: 'การจำแลงของงู',
        one: 'แก่นของฉากนี้คือสัญลักษณ์งูที่แฝงในร่างคน สื่อถึงแรงดึงดูด ความผูกพัน หรือเจตนาที่ซ่อนไว้',
        detail: 'งูใช้รูปลักษณ์มนุษย์เพื่อสะท้อนความอบอุ่นภายนอกที่ปะปนกับความระแวดระวังภายใน',
        opp: 'หากบรรยากาศสงบ อาจหมายถึงโชคลาภแปลกใหม่หรือความช่วยเหลือที่ไม่คาดคิด',
        act: 'พูดคุยตรวจสอบข้อเท็จจริงอย่างใจเย็นแทนการคิดไปเองฝ่ายเดียว',
      },
      vi: {
        kind: 'Trọng tâm chính · Nửa người nửa rắn',
        title: 'Hình tượng Rắn',
        one: 'Trung tâm của cảnh này là biểu tượng Rắn mượn hình hài con người, báo hiệu tâm ý ẩn giấu hoặc sức hút gắn bó.',
        detail: 'Biểu tượng Rắn mượn dáng vẻ quen thuộc để phản ánh sự đan xen giữa nét gần gũi bên ngoài và toan tính hoặc cảnh giác bên trong.',
        opp: 'Nếu giấc mơ êm ả, dân gian cũng xem đây là điềm tài lộc bất ngờ hoặc quý nhân đặc biệt.',
        act: 'Bình tĩnh trao đổi xác nhận một vấn đề với người thân thay vì suy diễn căng thẳng.',
      },
    },
    human_animal: {
      en: {
        kind: 'Hybrid Form',
        title: 'Human & Animal Combined',
        one: 'Shows rational surface appearance mixed with raw instinct or strong symbolic energy in one figure.',
        detail: 'Often emerges when you sense someone close wearing two contrasting faces or hiding strong desires behind polite manners.',
        opp: 'If it did not feel terrifying, it can symbolize creatively adapting to an unfamiliar role.',
        act: 'Jot down one mixed feeling you brushed off recently to see the situation clearly.',
      },
      th: {
        kind: 'รูปลักษณ์ผสม',
        title: 'กึ่งคนกึ่งสัตว์',
        one: 'สะท้อนเหตุผลภายนอกที่ผสานกับสัญชาตญาณหรือพลังแฝงของสัตว์ในร่างเดียว',
        detail: 'มักเกิดเมื่อรู้สึกว่าคนรอบตัวมีสองด้านที่แตกต่างกันหรือกำลังซ่อนความต้องการลึกๆ',
        opp: 'หากไม่น่ากลัวเกินไป สื่อถึงการปรับตัวเข้ากับบทบาทใหม่ได้อย่างสร้างสรรค์',
        act: 'จดความรู้สึกที่ค้างคาใจลงในบันทึกสั้นๆ วันนี้เพื่อมองให้ชัดเจนขึ้น',
      },
      vi: {
        kind: 'Hình tượng kết hợp',
        title: 'Nửa người nửa thú',
        one: 'Cho thấy lý trí bề ngoài đang song hành với bản năng hoặc năng lượng biểu tượng mạnh mẽ.',
        detail: 'Thường xuất hiện khi bạn cảm nhận ai đó mang hai mặt đối lập hoặc đang giấu cảm xúc thật.',
        opp: 'Nếu không quá đáng sợ, đây cũng là dấu hiệu thích nghi sáng tạo với vai trò mới.',
        act: 'Ghi nhanh ra giấy một băn khoăn bạn vừa bỏ qua để nhìn nhận rõ ràng hơn.',
      },
    },
    transform: {
      en: {
        kind: 'Transformation',
        title: 'Shapeshifting Transformation',
        one: 'Signals a turning point where a situation, role, or someone\'s attitude shifts sharply.',
        detail: 'Growing into a stronger form leans auspicious, while turning frightening warns you to guard trust and reputation.',
        opp: 'Strong fear of change itself can magnify shapeshifting imagery in sleep.',
        act: 'Re-check key terms and agreements today in case conditions are about to shift.',
      },
      th: {
        kind: 'การเปลี่ยนร่าง',
        title: 'การกลายร่าง·เปลี่ยนสภาพ',
        one: 'หมายถึงจุดเปลี่ยนสำคัญที่สถานการณ์หรือท่าทีของคนรอบข้างกำลังเปลี่ยนไป',
        detail: 'หากเปลี่ยนเป็นสิ่งที่ยิ่งใหญ่ขึ้นถือเป็นลางดี แต่หากน่ากลัวควรระวังเรื่องความไว้วางใจ',
        opp: 'บางครั้งเป็นเพียงความกังวลต่อความเปลี่ยนแปลงที่กำลังจะมาถึง',
        act: 'ทบทวนเงื่อนไขและข้อตกลงสำคัญวันนี้เผื่อมีการปรับเปลี่ยน',
      },
      vi: {
        kind: 'Biến hình',
        title: 'Biến hóa hình dạng',
        one: 'Báo hiệu bước ngoặt khi cục diện công việc hoặc thái độ của người khác thay đổi rõ rệt.',
        detail: 'Biến thành hình tượng lớn mạnh là điềm mở vận; hóa thành dáng vẻ đáng ngại nhắc giữ uy tín.',
        opp: 'Nỗi e ngại trước thay đổi cũng có thể phóng đại cảnh biến hình trong mơ.',
        act: 'Kiểm tra lại các thỏa thuận hiện tại để chủ động trước biến động.',
      },
    },
    talking_animal: {
      en: {
        kind: 'Talking Animal',
        title: 'Animal Speaking to You',
        one: 'Highlights strong intuition, an urgent inner message, or unexpected inspiration.',
        detail: 'Notice whether the voice felt warm or threatening, as that tone marks where guidance or hesitation lies.',
        opp: 'If the words were unclear, you may be hesitating over an upcoming decision.',
        act: 'Spend five quiet minutes reflecting on what choice that feeling reminds you of.',
      },
      th: {
        kind: 'สัตว์พูดได้',
        title: 'สัตว์เอ่ยคำพูดในฝัน',
        one: 'เน้นถึงสัญชาตญาณที่แม่นยำ ข่าวสารสำคัญ หรือแรงบันดาลใจที่จิตใต้สำนึกส่งถึง',
        detail: 'น้ำเสียงที่อบอุ่นหรือดุดันในฝันจะเป็นกุญแจบอกทิศทางของคำเตือนนั้น',
        opp: 'หากฟังไม่ชัด อาจสะท้อนความลังเลใจในการตัดสินใจเรื่องสำคัญ',
        act: 'ใช้เวลาสั้นๆ 5 นาทีทบทวนว่าความรู้สึกในฝันเชื่อมโยงกับการตัดสินใจใดอยู่',
      },
      vi: {
        kind: 'Thú biết nói',
        title: 'Con vật cất tiếng nói',
        one: 'Nhấn mạnh trực giác nhạy bén, lời nhắc từ tiềm thức hoặc tin tức bất ngờ.',
        detail: 'Sự ấm áp hay đe dọa trong giọng nói chính là chìa khóa định hướng thông điệp.',
        opp: 'Nếu lời nói mơ hồ khó nghe, có thể bạn đang phân vân trước một lựa chọn.',
        act: 'Dành 5 phút tĩnh tâm xem cảm giác đó gắn với quyết định nào bạn đang trì hoãn.',
      },
    },
  };

  const NARRATIVES_I18N = {
    '모험': {
      en: { kind: 'Flow · New Venture', title: 'Setting Out on an Adventure', core: 'a leap into something new', one: 'Setting out on an adventure means your heart has moved toward something with no sure result yet.', oneMoney: 'An adventure for profit means your heart has moved first toward money that is not certain yet.', detail: 'The excitement is real, and so is the preparation still left to do.', opp: 'If the adventure ended happily, you feel ready to handle something new.', act: 'Write down the cost and terms of the new thing you are drawn to today.' },
      th: { kind: 'กระแสเรื่อง · เรื่องใหม่', title: 'ออกผจญภัย', core: 'การกระโจนเข้าหาเรื่องใหม่', one: 'การออกผจญภัยสื่อว่าใจของคุณไปก่อนแล้วกับเรื่องที่ยังไม่รู้ผล', oneMoney: 'การผจญภัยเพื่อผลประโยชน์สื่อว่าใจของคุณไปก่อนแล้วกับเรื่องเงินที่ยังไม่แน่นอน', detail: 'ความตื่นเต้นมีจริง และสิ่งที่ต้องเตรียมก็ยังเหลืออยู่', opp: 'ถ้าการผจญภัยจบลงอย่างสนุก แปลว่าคุณเริ่มมั่นใจที่จะรับเรื่องใหม่', act: 'วันนี้ลองเขียนค่าใช้จ่ายและเงื่อนไขของเรื่องใหม่ที่สนใจเป็นตัวเลข' },
      vi: { kind: 'Mạch chuyện · Việc mới', title: 'Lên đường phiêu lưu', core: 'bước nhảy vào điều mới', one: 'Cảnh phiêu lưu cho thấy lòng bạn đã nghiêng về một việc chưa rõ kết quả.', oneMoney: 'Phiêu lưu để kiếm lợi cho thấy lòng bạn đã nghiêng trước về chuyện tiền bạc chưa chắc chắn.', detail: 'Sự háo hức là thật, và phần chuẩn bị còn thiếu cũng là thật.', opp: 'Nếu chuyến phiêu lưu kết thúc vui vẻ, bạn đang đủ tự tin để nhận việc mới.', act: 'Hôm nay hãy ghi ra chi phí và điều kiện của việc mới đang khiến bạn chú ý.' },
    },
    '웃음거리': {
      en: { kind: 'Flow · Being Seen', title: 'Someone Laughs at You', core: 'worry about how others see you', one: 'Being laughed at shows you are uneasy about a weak spot others might notice.', detail: 'It is not a sign that you will be shamed. It is the soft spot you already know about, shown as a scene.', opp: 'If you laughed together and felt at ease, it points to a close bond instead.', act: 'Fix the one thing that bothers you before anyone else sees it today.' },
      th: { kind: 'กระแสเรื่อง · สายตาคนอื่น', title: 'มีคนเห็นแล้วหัวเราะ', core: 'ความกังวลเรื่องสายตาคนอื่น', one: 'การถูกคนอื่นหัวเราะสื่อว่าคุณกังวลว่าจุดอ่อนของตัวเองจะมีคนสังเกตเห็น', detail: 'ไม่ได้แปลว่าจะต้องอับอายจริง แต่เป็นจุดที่คุณรู้อยู่แล้วและออกมาเป็นภาพในฝัน', opp: 'ถ้าหัวเราะด้วยกันอย่างสบายใจ จะหมายถึงความสนิทสนมแทน', act: 'วันนี้แก้จุดที่กวนใจสัก 1 อย่างก่อนที่คนอื่นจะเห็น' },
      vi: { kind: 'Mạch chuyện · Ánh mắt người khác', title: 'Bị người khác cười', core: 'nỗi lo về ánh mắt người khác', one: 'Bị người khác cười cho thấy bạn đang ngại rằng chỗ yếu của mình sẽ bị để ý.', detail: 'Đây không phải điềm báo sẽ bị xấu hổ. Đó là chỗ yếu bạn đã biết sẵn, hiện ra thành một cảnh trong mơ.', opp: 'Nếu cùng cười thoải mái với nhau, cảnh này lại nói về sự thân thiết.', act: 'Hôm nay hãy sửa một điều khiến bạn bận tâm trước khi người khác nhìn thấy.' },
    },
    '억지통과': {
      en: { kind: 'Flow · Breakthrough', title: 'Pushing Through Discomfort', one: 'Stepping forward past unpleasant hurdles reflects strong real-life follow-through.', detail: 'Even with nagging burdens ahead, finishing the walk shows you will handle tough tasks and social friction head-on.', opp: 'While perseverance is strong, clear away small draining hassles rather than enduring everything silently.', act: 'Finish one annoying delayed task right away today to lighten your mind.' },
      th: { kind: 'กระแสเรื่อง · ฝ่าฟัน', title: 'ฝืนใจก้าวผ่านอุปสรรค', one: 'แม้จะมีสิ่งรบกวนตรงหน้าแต่คุณยังเดินผ่านไปได้ สะท้อนพลังความมุ่งมั่นในชีวิตจริง', detail: 'แสดงถึงความสามารถในการรับมือเรื่องจุกจิกหรือความสัมพันธ์ที่อึดอัดจนผ่านพ้นไปได้', opp: 'นอกจากอดทนแล้ว ควรเคลียร์ภาระเล็กๆ ที่บั่นทอนใจออกด้วย', act: 'จัดการเรื่องที่ค้างคาและกวนใจให้จบ 1 เรื่องทันทีในวันนี้' },
      vi: {
        kind: 'Mạch chuyện · Vượt khó',
        title: 'Cố gắng đi qua trở ngại',
        one: 'Dù khó chịu nhưng bạn vẫn bước tiếp tới cùng, thể hiện bản lĩnh giải quyết việc khó.',
        detail: 'Cho thấy dù vướng việc vặt hay va chạm giao tiếp, bạn vẫn đủ lực đi xuyên qua giai đoạn này.',
        opp: 'Sức chịu đựng lớn cũng dễ tích tụ mệt mỏi, nên chủ động dọn bớt việc rườm rà.',
        act: 'Giải quyết dứt điểm một việc lặt vặt gây bực bội ngay hôm nay.',
      },
    },
    '길막힘': {
      en: { kind: 'Flow · Obstruction', title: 'Blocked Path Ahead', one: 'Hurdles blocking your road reflect minor delays, social tension, or items needing clearing.', detail: 'Pay attention to small schedule or relationship snags along your current route.', opp: 'If a way past remained open, a slight pace adjustment solves the blockage.', act: 'Double-check today\'s commute, meetings, and payments ahead of time.' },
      th: { kind: 'กระแสเรื่อง · ทางติดขัด', title: 'มีสิ่งขวางทางเดินข้างหน้า', one: 'สิ่งกีดขวางบนถนนสะท้อนตัวแปรเล็กน้อยหรืออุปสรรคที่ต้องเคลียร์ระหว่างทาง', detail: 'เตือนให้ใส่ใจรายละเอียดงาน นัดหมาย และความสัมพันธ์ในช่วงนี้', opp: 'หากยังพอเดินอ้อมหรือผ่านได้ แค่ปรับจังหวะให้ช้าลงก็คลี่คลาย', act: 'ตรวจเช็กตารางเดินทาง นัดหมาย และรายการโอนจ่ายก่อนเริ่มงาน' },
      vi: { kind: 'Mạch chuyện · Cản trở', title: 'Chướng ngại chắn lối', one: 'Vật cản trên đường phản ánh trục trặc nhỏ hoặc vướng mắc cần tháo gỡ.', detail: 'Nhắc bạn để ý các chi tiết phát sinh trong lịch trình hoặc giao tiếp hiện tại.', opp: 'Nếu vẫn còn khe hở để bước qua, chỉ cần điều chỉnh nhịp độ là thông suốt.', act: 'Rà soát lại lịch di chuyển, cuộc hẹn và thanh toán trước khi bắt đầu.' },
    },
    '일함·살림': {
      en: { kind: 'Flow · Daily Duty', title: 'Working Inside Home / Kitchen', one: 'Someone working steadily mirrors practical duties, livelihood, and shared role balance.', detail: 'Combined with a kitchen setting, it highlights financial upkeep and daily partnership harmony.', opp: 'If an eerie figure worked inside your space, unspoken discomfort over shared roles may exist.', act: 'Gently align expectations on shared chores or duties today.' },
      th: { title: 'กำลังทำงาน·ดูแลบ้าน', kind: 'กระแสเรื่อง · หน้าที่', one: 'ภาพการทำงานต่อเนื่องในฝันสื่อถึงภาระงานจริง ปากท้อง และการแบ่งบทบาทในชีวิตคู่', detail: 'เมื่อเกิดในห้องครัวจะเชื่อมโยงกับการจัดการความเป็นอยู่และความลงตัวในความสัมพันธ์', opp: 'หากรู้สึกแปลกกับผู้ที่ทำงานอยู่ อาจมีความไม่สบายใจเล็กๆ เรื่องการแบ่งหน้าที่', act: 'พูดคุยปรับความเข้าใจเรื่องหน้าที่หรือภาระที่รับผิดชอบร่วมกันอย่างนุ่มนวล' },
      vi: { title: 'Làm việc·Lo toan sinh hoạt', kind: 'Mạch chuyện · Trách nhiệm', one: 'Cảnh làm việc miệt mài phản ánh công việc thực tế, sinh kế và sự phân chia vai trò.', detail: 'Gắn với nhà bếp cho thấy sự bận tâm về kinh tế gia đình và nếp sống lứa đôi.', opp: 'Nếu nhân vật lạ làm việc trong không gian của bạn, có thể bạn đang gượng ép chịu đựng.', act: 'Trao đổi nhẹ nhàng về sự chia sẻ trách nhiệm thường ngày với người thân.' },
    },
    '날아다님': {
      en: { kind: 'Flow · Distraction', title: 'Swarming & Flying Around', one: 'Small creatures buzzing across your sight mirror nagging stress and scattered focus.', detail: 'Unlike soaring high in the sky, low buzzing reflects mental noise and petty annoyances.', opp: 'Clearing tiny interruptions restores sharp concentration fast.', act: 'Mute non-urgent messages and clear two minor distractions this morning.' },
      th: { title: 'บินว่อนรบกวนสายตา', kind: 'กระแสเรื่อง · สมาธิกระเจิง', one: 'แมลงหรือสัตว์เล็กบินว่อนตรงหน้าสื่อถึงความกังวลจุกจิกและสิ่งรบกวนสมาธิ', detail: 'ต่างจากการบินสูงบนท้องฟ้า การบินต่ำตรงหน้าคือความเหนื่อยล้าทางประสาทจากเรื่องเล็กน้อย', opp: 'การตัดเสียงรบกวนจะช่วยให้กลับมาโฟกัสได้เร็ว', act: 'เคลียร์แจ้งเตือนหรือเรื่องจุกจิก 2-3 อย่างให้จบตั้งแต่ช่วงเช้า' },
      vi: { title: 'Bay lượn gây nhiễu mắt', kind: 'Mạch chuyện · Phân tâm', one: 'Vật nhỏ bay loạn trước mặt tượng trưng cho lo âu vụn vặt và tin đồn gây xao nhãng.', detail: 'Khác với bay cao trên trời, bay thấp trước mắt thiên về áp lực tinh thần lặt vặt.', opp: 'Dọn dẹp bớt các gián đoạn nhỏ sẽ giúp bạn lấy lại sự tập trung nhanh chóng.', act: 'Tắt bớt thông báo không cần thiết và xử lý gọn 2 việc nhỏ ngay buổi sáng.' },
    },
  };

  const EXACT_PIECES_I18N = {
    '손·발·얼굴::덜 씻겨 더러움': {
      en: { label: 'Not Quite Clean', one: 'Unwashed or dusty hands, feet, or face point to something left half-finished on your mind.', act: 'Finish the one loose end other people would notice first today.' },
      th: { label: 'ล้างไม่สะอาด·มีฝุ่น', one: 'มือ เท้า หรือใบหน้าที่ล้างไม่สะอาดหรือมีฝุ่น สื่อถึงเรื่องที่ยังทำไม่เสร็จและค้างคาใจ', act: 'วันนี้จัดการจุดที่คนอื่นจะเห็นก่อนให้เรียบร้อยสัก 1 เรื่อง' },
      vi: { label: 'Chưa rửa sạch·Dính bụi', one: 'Tay, chân hay mặt chưa rửa sạch, còn dính bụi cho thấy có việc làm dở đang vướng trong lòng.', act: 'Hôm nay hãy làm xong một chỗ còn dở mà người khác dễ thấy nhất.' },
    },
    '뱀::물렸다': {
      en: { label: 'Bitten by Snake', one: 'Being bitten by a snake is read as a positive omen where financial reward or a timely opportunity attaches to you.', act: 'Check today if there are any unpaid settlements or overdue rewards waiting to clear.' },
      th: { label: 'ถูกงูกัด', one: 'การถูกงูกัดเป็นลางดีด้านโชคลาภหรือโอกาสสำคัญที่จะเข้ามาผูกพันกับคุณ', act: 'วันนี้ลองตรวจสอบยอดค้างรับหรือผลประโยชน์ที่รอการสรุป' },
      vi: { label: 'Bị rắn cắn', one: 'Bị rắn cắn trong mơ thường là cát mộng báo hiệu tài lộc hoặc cơ hội tốt sắp gắn với bạn.', act: 'Hôm nay hãy kiểm tra lại các khoản thu hoặc quyết toán đang chờ xử lý.' },
    },
    '뱀::물려 피가 남': {
      en: { label: 'Bitten & Bleeding', one: 'Although startling, bleeding from a snakebite is considered a strong fortune omen bringing tangible income.', act: 'Review estimates, pricing, or contract terms carefully today.' },
      th: { label: 'ถูกงูกัดจนเลือดออก', one: 'แม้จะดูน่าตกใจแต่การถูกงูกัดจนมีเลือดออกถือเป็นนิมิตดีเด่นชัดเรื่องรายรับและผลประโยชน์ก้อนโต', act: 'ตรวจทานใบเสนอราคาและเงื่อนไขสัญญาที่กำลังเดินหน้าให้รอบคอบ' },
      vi: { label: 'Bị rắn cắn chảy máu', one: 'Dù giật mình, bị rắn cắn chảy máu lại được xem là điềm tài lộc mạnh mang về lợi ích thực tế.', act: 'Rà soát kỹ báo giá và điều khoản hợp đồng đang thực hiện hôm nay.' },
    },
    '뱀::감쌌다': {
      en: { label: 'Coiled Around Body', one: 'A snake coiling around you signals a major deal, contract, or close tie coming together profitably.', act: 'Send a warm message to a past client or acquaintance to reopen stalled talks.' },
      th: { label: 'งูรัดตัว', one: 'งูรัดตัวสื่อถึงผลประโยชน์ใหญ่ สัญญา หรือความสัมพันธ์สำคัญที่กำลังคลี่คลายไปในทางดี', act: 'ลองทักทายคู่ค้าหรือคนรู้จักที่ห่างหายเพื่อเปิดโอกาสใหม่' },
      vi: { label: 'Rắn quấn quanh người', one: 'Rắn quấn người báo hiệu hợp đồng lớn, lợi ích hoặc nhân duyên quan trọng đang thành hình.', act: 'Chủ động hỏi thăm đối tác hoặc người quen cũ để nối lại việc dang dở.' },
    },
    '뱀::집에 들어옴': {
      en: { label: 'Entered House', one: 'A snake entering your home foretells growing household resources or a valuable new connection.', act: 'Spend ten minutes tidying your entryway and living room today.' },
      th: { label: 'งูเข้าบ้าน', one: 'งูเลื้อยเข้าบ้านหมายถึงทรัพย์สินที่เพิ่มขึ้นหรือสมาชิกและมิตรภาพใหม่ๆ ในครอบครัว', act: 'จัดเก็บหน้าบ้านและห้องรับแขกให้สะอาดโปร่งสัก 10 นาทีวันนี้' },
      vi: { label: 'Rắn bò vào nhà', one: 'Rắn vào nhà báo hiệu gia sản tăng trưởng, thêm thành viên hoặc quý nhân gắn bó.', act: 'Dành 10 phút dọn gọn lối vào và phòng khách cho thông thoáng.' },
    },
    '뱀::뒤쫓아옴': {
      en: { label: 'Chasing You', one: 'Being chased by a snake warns of interpersonal friction or unexpected financial loss.', act: 'Postpone uncomfortable money requests or rushed promises for a day.' },
      th: { label: 'งูไล่ตาม', one: 'ถูกงูไล่ตามเตือนให้ระวังความขัดแย้งกับคนใกล้ตัวหรือรายจ่ายที่ไม่คาดคิด', act: 'ชะลอการให้ยืมเงินหรือคำสัญญาที่ยังรู้สึกตะขิดตะขวงใจออกไปก่อน' },
      vi: { label: 'Rắn đuổi theo', one: 'Bị rắn đuổi nhắc đề phòng va chạm quan hệ hoặc tổn thất tài chính ngoài dự tính.', act: 'Tạm hoãn một ngày với các đề nghị vay mượn hoặc cam kết vội vàng.' },
    },
    '뱀::뱀 여러 마리': {
      en: { label: 'Many Snakes Swarming', one: 'Swarming snakes warn against domestic disharmony, rumors, or getting tangled in gossip.', act: 'Stay quiet today and avoid joining behind-the-scenes talk or rumors.' },
      th: { label: 'งูหลายตัว', one: 'ฝันเห็นงูจำนวนมากเตือนเรื่องความสงบในบ้านหรือข่าวลือคำนินทาที่อาจเข้ามาพัวพัน', act: 'วันนี้ควรพูดให้น้อยลงและไม่คล้อยตามคำซุบซิบ' },
      vi: { label: 'Nhiều rắn lúc nhúc', one: 'Thấy nhiều rắn cảnh báo gia đạo dễ xáo trộn hoặc vướng vào lời đồn thị phi.', act: 'Hôm nay giữ lời ăn tiếng nói và tránh tham gia chuyện bàn tán sau lưng.' },
    },
    '뱀::큰 뱀·구렁이': {
      en: { label: 'Giant Snake / Serpent', one: 'Seeing a huge snake signifies profitable large-scale projects and steady household wealth.', act: 'Write down your bigger budget or long-term plan cleanly on paper today.' },
      th: { label: 'งูใหญ่', one: 'งูตัวใหญ่สื่อถึงงานใหญ่ที่มีกำไรและความมั่งคั่งมั่นคงของครอบครัว', act: 'จดแผนงานใหญ่หรืองบประมาณที่ตั้งใจไว้ลงกระดาษให้เป็นระบบ' },
      vi: { label: 'Rắn lớn / Trăn', one: 'Thấy rắn lớn tượng trưng cho dự án sinh lời cao và nền tảng tài lộc vững chắc.', act: 'Viết rõ kế hoạch lớn hoặc ngân sách đang ấp ủ ra giấy trong hôm nay.' },
    },
    '용::승천·비상': {
      en: { label: 'Ascending to the Sky', one: 'A dragon soaring into the heavens is a premier omen of advancement, public acclaim, and breakthrough success.', act: 'Step forward confidently on an application, pitch, or exam you hesitated over.' },
      th: { label: 'มังกรทะยานสู่ฟ้า', one: 'มังกรบินขึ้นฟ้าเป็นมงคลสูงสุดด้านการเลื่อนตำแหน่ง ชื่อเสียง และความสำเร็จครั้งใหญ่', act: 'กล้าก้าวไปข้างหน้าในงานเสนอโปรเจกต์ การสมัครงาน หรือการสอบที่เตรียมไว้' },
      vi: { label: 'Rồng bay lên trời', one: 'Rồng thăng thiên là điềm đại cát về thăng tiến, danh tiếng vang xa và bứt phá lớn.', act: 'Tự tin nộp hồ sơ, trình bày đề xuất hoặc bước vào kỳ thi bạn đã chuẩn bị.' },
    },
    '용::몸을 감쌈': {
      en: { label: 'Dragon Coiled Around', one: 'A dragon wrapping around you signals deep loyalty, career backing, or an honorable tie.', act: 'Express appreciation first to a key mentor or partner.' },
      th: { label: 'มังกรโอบล้อมตัว', one: 'มังกรโอบตัวสื่อถึงแรงหนุนจากผู้ใหญ่หรือพันธมิตรที่มั่นคง', act: 'แสดงความขอบคุณต่อผู้สนับสนุนหรือคนสำคัญของคุณในวันนี้' },
      vi: { label: 'Rồng quấn quanh người', one: 'Rồng quấn thân báo hiệu sự nâng đỡ đắc lực hoặc mối liên kết danh giá.', act: 'Chủ động bày tỏ sự trân trọng với người đồng hành hoặc quý nhân.' },
    },
    '돼지::집에 들어옴': {
      en: { label: 'Pig Entered Home', one: 'Pigs walking smoothly into your home represent wealth and fruitful work arriving naturally.', act: 'Tidy your workspace and confirm upcoming invoices or income schedules.' },
      th: { label: 'หมูเดินเข้าบ้าน', one: 'หมูเข้าบ้านเป็นสัญลักษณ์ของเงินทองและงานดีๆ ที่เดินเข้ามาหาถึงที่', act: 'จัดโต๊ะทำงานให้เรียบร้อยและตรวจเช็กตารางรายรับที่กำลังเข้ามา' },
      vi: { label: 'Lợn vào nhà', one: 'Lợn điềm nhiên vào nhà là điềm tiền bạc và công việc sinh lời tự tìm đến.', act: 'Dọn gọn bàn làm việc và kiểm tra lịch thu nhập sắp tới.' },
    },
    '돼지::집에서 도망침': {
      en: { label: 'Pig Escaped Out', one: 'A pig escaping warns that an expected deal or financial chance could slip away at the last step.', act: 'Re-check unfinished contracts or appointment timings today.' },
      th: { label: 'หมูวิ่งหนีออกไป', one: 'หมูหนีออกจากบ้านเตือนว่าโอกาสทางการเงินหรือข้อตกลงที่ใกล้สำเร็จอาจหลุดมือได้', act: 'ตรวจสอบเอกสารและกำหนดเวลาของดีลที่ค้างอยู่ให้รัดกุม' },
      vi: { label: 'Lợn chạy trốn ra ngoài', one: 'Lợn bỏ chạy cảnh báo cơ hội tài lộc hoặc thỏa thuận dễ tuột mất ở phút cuối.', act: 'Rà soát ngay thời gian và con số của cam kết còn dang dở.' },
    },
    '돼지::품에 안김': {
      en: { label: 'Held in Arms', one: 'Holding a pig in your arms foretells rewarding news, a bright birth omen, or joyful gains.', act: 'Share happy energy with someone close and support one good plan today.' },
      th: { label: 'อุ้มหมูไว้ในอ้อมแขน', one: 'การกอดหมูไว้ในอ้อมแขนเป็นนิมิตดีเรื่องข่าวดีด้านครอบครัว บุตรหลาน หรือผลตอบแทนที่น่ายินดี', act: 'แบ่งปันพลังใจดีๆ กับคนใกล้ชิดและลงมือสานต่อแผนที่ดีวันนี้' },
      vi: { label: 'Ôm lợn vào lòng', one: 'Ôm lợn vào lòng báo hiệu tin vui gia đạo, quý tử hoặc thành quả ngọt ngào.', act: 'Chia sẻ niềm vui với người thân và bắt tay vào kế hoạch tốt đẹp.' },
    },
    '호랑이::집·마당에 들어옴': {
      en: { label: 'Tiger Entered Calmly', one: 'A tiger entering peacefully signals strong authority, honor, or bold family blessings taking root.', act: 'Lead an important conversation or decision today with calm confidence.' },
      th: { label: 'เสือเข้าบ้านอย่างสงบ', one: 'เสือเข้ามาในบ้านอย่างราบรื่นสื่อถึงอำนาจบารมี เกียรติยศ และพลังปกป้องคุ้มครอง', act: 'ตัดสินใจหรือเดินหน้าเรื่องสำคัญด้วยความมั่นใจอย่างสงบ' },
      vi: { label: 'Hổ vào nhà bình an', one: 'Hổ bước vào nhà êm ả báo hiệu uy tín, thăng tiến hoặc phúc lớn vào cửa.', act: 'Tự tin dẫn dắt một quyết định hoặc cuộc trao đổi quan trọng hôm nay.' },
    },
    '이빨::이빨이 빠짐': {
      en: { label: 'Tooth Fell Out', one: 'Losing a tooth traditionally points to family transitions, worrying about elders, or letting go of old strain.', act: 'Check in gently on family members\' health and rest your own mind.' },
      th: { label: 'ฟันหลุด', one: 'ฝันว่าฟันหลุดมักเชื่อมโยงกับการเปลี่ยนแปลงในครอบครัว ความเป็นห่วงผู้ใหญ่ หรือการปล่อยวางภาระเก่า', act: 'โทรถามไถ่สุขภาพคนในครอบครัวและดูแลการพักผ่อนของตัวเอง' },
      vi: { label: 'Rụng răng', one: 'Rụng răng theo truyền thống liên hệ tới biến chuyển gia đình, nỗi lo cho người lớn tuổi hoặc buông áp lực cũ.', act: 'Hỏi thăm sức khỏe người thân và dành thời gian nghỉ ngơi.' },
    },
    '이빨::빠지며 피남': {
      en: { label: 'Tooth Fell & Bled', one: 'Tooth loss with bleeding calls for extra care around family changes, contracts, and sudden friction.', act: 'Delay sharp arguments or major contract signatures briefly for review.' },
      th: { label: 'ฟันหลุดมีเลือดออก', one: 'ฟันหลุดพร้อมเลือดออกเตือนให้รอบคอบเรื่องความเปลี่ยนแปลงในครอบครัวและเอกสารสำคัญ', act: 'ทบทวนข้อตกลงให้ละเอียดก่อนลงนามหรือโต้เถียงเรื่องสำคัญ' },
      vi: { label: 'Rụng răng chảy máu', one: 'Rụng răng kèm chảy máu nhắc thận trọng trước biến động gia đình, va chạm và giấy tờ.', act: 'Chậm lại để kiểm tra kỹ trước khi ký kết hay tranh luận gay gắt.' },
    },
    '벌레::벌레가 많음·우글거림': {
      en: { label: 'Swarming Bugs', one: 'Swarming insects reflect accumulated minor chores, social friction, and tiring worries.', act: 'Pick two tiny annoying tasks and clear them off your list early.' },
      th: { label: 'แมลงยั้วเยี้ยจำนวนมาก', one: 'ฝันเห็นแมลงจำนวนมากสะท้อนงานยิบย่อยและความกังวลเล็กๆ ที่สะสมจนเหนื่อยใจ', act: 'เลือกจัดการงานจุกจิก 2 อย่างให้เสร็จก่อนเพื่อให้ใจเบาลง' },
      vi: { label: 'Côn trùng lúc nhúc nhiều', one: 'Nhiều côn trùng bò lúc nhúc phản ánh việc vặt chồng chất và nỗi phiền lòng nhỏ.', act: 'Chọn dọn dẹp 2 việc lặt vặt khó chịu ngay đầu ngày để nhẹ đầu.' },
    },
    '부처님·보살::금색·황금빛 부처님': {
      en: { label: 'Golden Buddha', one: 'A golden Buddha is a rare and highly auspicious dream: wealth, honor, and a long-held wish arriving together.', act: 'Take one confident step today toward the big goal you keep postponing.' },
      th: { label: 'พระพุทธรูปสีทอง', one: 'ฝันเห็นพระพุทธรูปสีทองเป็นฝันมงคลที่หาได้ยาก หมายถึงทรัพย์ เกียรติ และความปรารถนาที่สมหวังพร้อมกัน', act: 'วันนี้ลงมือทำเป้าหมายใหญ่ที่ผัดไว้หนึ่งก้าวอย่างมั่นใจ' },
      vi: { label: 'Đức Phật ánh vàng', one: 'Mơ thấy Phật vàng là điềm đại cát hiếm gặp: tài lộc, danh vọng và điều mong ước cùng đến.', act: 'Hôm nay hãy tự tin bước một bước tới mục tiêu lớn bạn vẫn trì hoãn.' },
    },
    '부처님·보살::집에 부처님이 오심': {
      en: { label: 'Buddha Visits Your Home', one: 'When Buddha or a monk visits your home, it points to family harmony and a great blessing settling in.', act: 'Greet your family warmly today and leave the house neat.' },
      th: { label: 'พระเสด็จมาที่บ้าน', one: 'ฝันว่าพระพุทธรูปหรือพระสงฆ์มาที่บ้าน หมายถึงครอบครัวปรองดองและมีบุญใหญ่เข้ามาในบ้าน', act: 'วันนี้ทักทายคนในบ้านอย่างอบอุ่นและจัดบ้านให้เรียบร้อย' },
      vi: { label: 'Phật đến nhà', one: 'Mơ thấy Phật hoặc nhà sư đến nhà báo hiệu gia đình hòa thuận và phúc lớn vào nhà.', act: 'Hôm nay hãy hỏi han người nhà và giữ nhà cửa gọn gàng.' },
    },
    '부처님·보살::손·품 위 안착 및 가호': {
      en: { label: 'Held by Buddha', one: 'Resting safely in Buddha\'s hands or arms is a highly auspicious sign of protection that calms a serious crisis.', act: 'Put down one worry you carry alone and accept the help offered today.' },
      th: { label: 'อยู่ในพระหัตถ์อย่างปลอดภัย', one: 'ฝันว่าได้อยู่ในพระหัตถ์หรืออ้อมแขนของพระอย่างปลอดภัย เป็นฝันมงคลยิ่ง หมายถึงการคุ้มครองที่ทำให้วิกฤตสงบลง', act: 'วันนี้วางเรื่องที่แบกไว้คนเดียวลงหนึ่งเรื่อง แล้วรับความช่วยเหลือที่เข้ามา' },
      vi: { label: 'Được Phật che chở', one: 'Nằm yên trong tay hoặc vòng tay Phật là điềm đại cát, được che chở qua cơn nguy khó.', act: 'Hôm nay hãy đặt xuống một nỗi lo và nhận sự giúp đỡ đang đến.' },
    },
    '호랑이::집·방에 들어옴': {
      en: { label: 'Tiger Entered Home', one: 'A tiger entering your home brings great honor to the family, or announces a precious baby on the way.', act: 'Sort out the family event or important meeting on your calendar first today.' },
      th: { label: 'เสือเข้ามาในบ้าน', one: 'เสือเข้ามาในบ้านหมายถึงเกียรติยศใหญ่ของครอบครัว หรือเป็นฝันบอกข่าวลูกที่มีค่า', act: 'วันนี้จัดเรื่องงานครอบครัวหรือนัดสำคัญให้เรียบร้อยก่อน' },
      vi: { label: 'Hổ vào nhà', one: 'Hổ vào nhà báo hiệu danh dự lớn cho gia đình, hoặc là điềm báo sắp có con quý.', act: 'Hôm nay hãy sắp xếp trước việc gia đình hoặc cuộc hẹn quan trọng.' },
    },
    '호랑이::쫓아옴': {
      en: { label: 'Chased by a Tiger', one: 'Being chased by a tiger warns of a heavy task or tension with someone in authority.', act: 'Ask today to move the deadline of one task you took on reluctantly.' },
      th: { label: 'ถูกเสือไล่', one: 'ฝันว่าถูกเสือไล่เตือนถึงงานที่หนักเกินไป หรือความตึงเครียดกับผู้มีอำนาจ', act: 'วันนี้ลองขอเลื่อนกำหนดงานที่ฝืนรับไว้หนึ่งเรื่อง' },
      vi: { label: 'Bị hổ đuổi', one: 'Mơ bị hổ đuổi nhắc bạn về việc quá sức hoặc căng thẳng với người có quyền.', act: 'Hôm nay hãy xin dời hạn một việc bạn đã miễn cưỡng nhận.' },
    },
    '호랑이::물렸다': {
      en: { label: 'Bitten by a Tiger', one: 'A tiger bite is a good sign: strong authority and luck attach to you, pointing to promotion or passing an exam.', act: 'Check the first line of your interview or presentation notes today.' },
      th: { label: 'ถูกเสือกัด', one: 'ฝันว่าถูกเสือกัดเป็นฝันดี หมายถึงบารมีและโชคเข้ามาหา นำไปสู่การเลื่อนตำแหน่งหรือสอบผ่าน', act: 'วันนี้ตรวจประโยคแรกของเอกสารสัมภาษณ์หรืองานนำเสนอ' },
      vi: { label: 'Bị hổ cắn', one: 'Bị hổ cắn lại là điềm lành: uy thế và vận may đến với bạn, dễ thăng chức hoặc thi đỗ.', act: 'Hôm nay hãy xem lại câu mở đầu bài phỏng vấn hoặc thuyết trình.' },
    },
    '호랑이::흰 호랑이(백호)': {
      en: { label: 'White Tiger', one: 'A white tiger is a rare and auspicious dream of great power and noble honor.', act: 'Take one step today toward the exam, application, or big role you have put off.' },
      th: { label: 'เสือขาว', one: 'ฝันเห็นเสือขาวเป็นฝันมงคลที่หาได้ยาก หมายถึงอำนาจใหญ่และเกียรติอันสูงส่ง', act: 'วันนี้เริ่มก้าวแรกกับการสอบ ใบสมัคร หรือตำแหน่งใหญ่ที่ผัดไว้' },
      vi: { label: 'Hổ trắng', one: 'Hổ trắng là điềm lành hiếm gặp, tượng trưng cho quyền thế lớn và danh dự cao quý.', act: 'Hôm nay hãy bước một bước tới kỳ thi, hồ sơ hoặc vị trí lớn bạn còn trì hoãn.' },
    },
    '호랑이::호랑이를 안음': {
      en: { label: 'Holding a Tiger', one: 'Holding a tiger in your arms is a good sign of a strong child to come or a dependable supporter.', act: 'Ask a senior or partner you trust for advice today.' },
      th: { label: 'กอดเสือ', one: 'ฝันว่าได้กอดเสือเป็นฝันดี หมายถึงจะได้ลูกที่เข้มแข็งหรือมีผู้สนับสนุนที่พึ่งได้', act: 'วันนี้ลองปรึกษารุ่นพี่หรือคนร่วมงานที่ไว้ใจ' },
      vi: { label: 'Ôm hổ', one: 'Ôm hổ trong lòng là điềm lành, báo hiệu sắp có con khỏe mạnh hoặc có người nâng đỡ vững vàng.', act: 'Hôm nay hãy hỏi ý kiến một người đi trước mà bạn tin tưởng.' },
    },
    '돼지::안김·안음': {
      en: { label: 'Holding a Pig', one: 'Holding a pig is a good sign of a precious baby or a large share of money coming to your hands.', act: 'Send a hello first today to someone you have grown close to.' },
      th: { label: 'กอดหมู', one: 'ฝันว่าได้กอดหมูเป็นฝันดี หมายถึงข่าวลูกน้อยหรือเงินก้อนใหญ่ที่จะมาถึงมือ', act: 'วันนี้ทักทายคนที่เริ่มสนิทกันก่อน' },
      vi: { label: 'Ôm lợn', one: 'Ôm lợn là điềm lành, báo hiệu có con quý hoặc một khoản tiền lớn về tay.', act: 'Hôm nay hãy chủ động hỏi thăm người bạn vừa thân hơn.' },
    },
    '돼지::돼지 떼·여러 마리': {
      en: { label: 'Many Pigs', one: 'A crowd of pigs means money and results arriving from several directions at once.', act: 'Look at two or more income options today instead of tying yourself to one.' },
      th: { label: 'หมูหลายตัว', one: 'ฝันเห็นหมูมาหลายตัวหมายถึงเงินและผลงานเข้ามาพร้อมกันจากหลายทาง', act: 'วันนี้ลองดูช่องทางรายได้มากกว่าหนึ่งทาง ไม่ผูกไว้ทางเดียว' },
      vi: { label: 'Đàn lợn', one: 'Đàn lợn kéo đến báo hiệu tiền bạc và kết quả cùng về từ nhiều hướng.', act: 'Hôm nay hãy xem hơn một nguồn thu nhập, đừng chỉ dựa vào một nơi.' },
    },
    '돼지::뒤따라옴': {
      en: { label: 'Followed by a Pig', one: 'A pig following you means money, a job, or a promotion is already close behind.', act: 'Read the terms of any offer that comes today before turning it down.' },
      th: { label: 'หมูเดินตาม', one: 'ฝันว่ามีหมูเดินตามหมายถึงเงิน งาน หรือการเลื่อนตำแหน่งอยู่ใกล้ตัวแล้ว', act: 'วันนี้อ่านเงื่อนไขของข้อเสนอที่เข้ามาก่อนจะปฏิเสธ' },
      vi: { label: 'Lợn đi theo', one: 'Lợn đi theo sau báo hiệu tiền bạc, việc làm hoặc cơ hội thăng chức đã đến gần.', act: 'Hôm nay hãy đọc kỹ điều kiện của lời đề nghị trước khi từ chối.' },
    },
    '돼지::물렸다': {
      en: { label: 'Bitten by a Pig', one: 'A pig bite is a good sign: money and a good position hold on to you and do not let go.', act: 'Check your rights and contract papers for the work in progress today.' },
      th: { label: 'ถูกหมูกัด', one: 'ฝันว่าถูกหมูกัดเป็นฝันดี หมายถึงเงินและตำแหน่งดีจะติดตัวไม่หลุดไป', act: 'วันนี้ตรวจสิทธิ์และเอกสารสัญญาของงานที่ทำอยู่' },
      vi: { label: 'Bị lợn cắn', one: 'Bị lợn cắn lại là điềm lành: tiền bạc và vị trí tốt bám chặt lấy bạn.', act: 'Hôm nay hãy kiểm tra quyền lợi và giấy tờ hợp đồng đang làm.' },
    },
    '돼지::잡거나 죽임': {
      en: { label: 'Catching a Pig', one: 'Catching or killing a pig means you collect the full result and money your work has earned.', act: 'Finish one overdue task today and settle the result.' },
      th: { label: 'จับหมูได้', one: 'ฝันว่าจับหรือฆ่าหมูหมายถึงได้รับผลงานและเงินจากที่ลงแรงไว้อย่างเต็มที่', act: 'วันนี้ทำงานที่ค้างให้เสร็จหนึ่งอย่าง' },
      vi: { label: 'Bắt được lợn', one: 'Bắt hoặc giết lợn báo hiệu bạn nhận trọn thành quả và tiền bạc từ công sức bỏ ra.', act: 'Hôm nay hãy làm xong một việc còn tồn đọng.' },
    },
    '돼지::도망감·놓침': {
      en: { label: 'The Pig Ran Away', one: 'A pig running away warns that money or work in front of you may slip through your hands.', act: 'Check the contract or payment you are about to decide on once more today.' },
      th: { label: 'หมูหนีไป', one: 'ฝันว่าหมูหนีไปเตือนว่าเงินหรืองานที่อยู่ตรงหน้าอาจหลุดมือ', act: 'วันนี้ตรวจสัญญาหรือรายจ่ายที่กำลังจะตัดสินใจอีกครั้ง' },
      vi: { label: 'Lợn chạy mất', one: 'Lợn chạy mất nhắc rằng tiền bạc hoặc công việc trước mắt có thể tuột khỏi tay.', act: 'Hôm nay hãy xem lại hợp đồng hoặc khoản chi sắp quyết định.' },
    },
    '부처님·보살::품에 안김·손위에 떨어짐': {
      en: { label: 'Held in Sacred Hands', one: 'Landing safely in the hands of a giant Buddha marks profound protection turning fear into peace.', act: 'Accept kind guidance or help from a wise elder today without hesitation.' },
      th: { label: 'อยู่ในอ้อมพระหัตถ์อย่างปลอดภัย', one: 'การร่วงลงบนพระหัตถ์ของพระพุทธรูปหมายถึงความคุ้มครองอันยิ่งใหญ่ที่เปลี่ยนความกลัวเป็นความอุ่นใจ', act: 'เปิดใจรับคำชี้แนะและความช่วยเหลือจากผู้ใหญ่ด้วยความขอบคุณ' },
      vi: { label: 'Nằm gọn trong bàn tay Phật', one: 'Rơi vào bàn tay Phật khổng lồ báo hiệu sự che chở lớn chuyển hung thành an.', act: 'Đón nhận lời khuyên hoặc sự giúp đỡ từ bậc trưởng thượng với lòng trân trọng.' },
    },
    '부처님·보살::빛나거나 금색임': {
      en: { label: 'Golden / Radiant Buddha', one: 'A radiant golden Buddha indicates bright reputation, spiritual clarity, and decisive help.', act: 'Set a clear, honest intention for the goal you care about most today.' },
      th: { label: 'พระพุทธรูปสีทองเปล่งประกาย', one: 'พระพุทธรูปทองคำเรืองรองสื่อถึงชื่อเสียงที่สว่างไสว สติปัญญา และการอุปถัมภ์ที่เด่นชัด', act: 'ตั้งเจตนาที่ชัดเจนและซื่อตรงต่อเป้าหมายสำคัญของคุณในวันนี้' },
      vi: { label: 'Phật vàng rực rỡ', one: 'Tượng Phật ánh vàng rực rỡ báo hiệu danh vọng sáng ngời, tâm trí minh mẫn và đại quý nhân.', act: 'Xác lập một mục tiêu rõ ràng và ngay thẳng nhất cho bản thân hôm nay.' },
    },
    '똥::똥을 밟거나 묻음': {
      en: { label: 'Stepped In / Stained', one: 'Traditionally, getting stained by excrement is one of Korea\'s clearest folk omens for sudden cash gain.', act: 'Review pending refunds, bonuses, or practical work proposals today.' },
      th: { label: 'เหยียบหรือเปื้อนอุจจาระ', one: 'ตามความเชื่อพื้นบ้านเกาหลี การเปื้อนอุจจาระเป็นนิมิตดีเด่นชัดเรื่องโชคการเงินหรือรายได้พิเศษ', act: 'ตรวจเช็กเงินคืน โบนัส หรือข้อเสนอรายได้ใหม่ที่ค้างอยู่' },
      vi: { label: 'Dẫm hoặc dính phân', one: 'Theo quan niệm dân gian Hàn Quốc, dính phân lại là điềm báo tài lộc bất ngờ rất rõ nét.', act: 'Kiểm tra các khoản hoàn tiền, thưởng hoặc cơ hội thu nhập thực tế.' },
    },
    '조상::밝게 웃으심': {
      en: { label: 'Ancestor Smiling Warmly', one: 'A late ancestor smiling brightly brings household joy, harmony, and smooth progress.', act: 'Check in warmly with family elders today.' },
      th: { label: 'บรรพบุรุษยิ้มอย่างอบอุ่น', one: 'บรรพบุรุษที่ล่วงลับยิ้มแย้มแจ่มใสหมายถึงข่าวดีในบ้านและความราบรื่นในชีวิต', act: 'ส่งคำทักทายอบอุ่นถึงผู้ใหญ่ในครอบครัววันนี้' },
      vi: { label: 'Tổ tiên mỉm cười rạng rỡ', one: 'Ông bà quá cố mỉm cười tươi tắn báo hiệu tin vui trong nhà và mọi việc hanh thông.', act: 'Gửi lời hỏi thăm ấm áp tới bậc lớn tuổi trong gia đình hôm nay.' },
    },
    '비행기::하늘 높이 시원하게 이륙·비행함': {
      en: { label: 'Soaring High into Clear Sky', one: 'An airplane taking off smoothly into open sky foretells promotion, breakthroughs, or wide opportunities opening ahead.', act: 'Step confidently into a bigger plan or distant opportunity today.' },
      th: { label: 'เครื่องบินทะยานขึ้นสู่ท้องฟ้าโปร่ง', one: 'เครื่องบินบินขึ้นอย่างราบรื่นเป็นนิมิตดีของการเลื่อนขั้น การเติบโต และโอกาสทางไกลที่เปิดกว้าง', act: 'ขยายมุมมองและเริ่มวางแผนก้าวต่อไปที่ใหญ่ขึ้นวันนี้' },
      vi: { label: 'Máy bay cất cánh vút cao', one: 'Máy bay bay vút lên bầu trời quang đãng báo hiệu thăng tiến, bứt phá hoặc cơ hội đi xa rộng mở.', act: 'Mạnh dạn mở rộng tầm nhìn cho mục tiêu lớn tiếp theo hôm nay.' },
    },
    '비행기::비행기에 탑승해 목적지로 향함': {
      en: { label: 'Boarding & Traveling Smoothly', one: 'Boarding an airplane smoothly signifies stepping onto a larger stage such as a new role, trip, or major transition.', act: 'Prepare documents and essentials neatly for your upcoming change.' },
      th: { label: 'ขึ้นเครื่องบินมุ่งหน้าสู่จุดหมาย', one: 'การขึ้นเครื่องบินอย่างมั่นคงสื่อถึงการย้ายงาน การเดินทาง หรือการก้าวสู่เวทีใหม่ที่ราบรื่น', act: 'เตรียมเอกสารและสิ่งจำเป็นสำหรับความเปลี่ยนแปลงที่กำลังจะมาถึงให้พร้อม' },
      vi: { label: 'Lên máy bay hướng tới đích mới', one: 'Lên máy bay ổn định báo hiệu bước chuyển sang môi trường mới như công việc mới, chuyến đi hoặc dự án lớn.', act: 'Chuẩn bị chu đáo giấy tờ và hành trang cho giai đoạn chuyển đổi.' },
    },
    '자동차::새 자동차를 얻거나 선물 받음': {
      en: { label: 'Getting a New Car', one: 'Buying or being given a new car is read as a good sign: a new role or a solid way to earn is coming your way.', act: 'Put a new role or tool you recently took on to real use today.' },
      th: { label: 'ได้รถคันใหม่', one: 'การซื้อหรือได้รับรถคันใหม่ถือเป็นฝันดี สื่อถึงหน้าที่ใหม่หรือช่องทางทำมาหากินที่มั่นคง', act: 'วันนี้ลองใช้หน้าที่หรือเครื่องมือใหม่ที่เพิ่งได้มาให้เต็มที่' },
      vi: { label: 'Có xe mới', one: 'Mua hoặc được tặng xe mới được xem là điềm lành: một vai trò mới hoặc phương tiện làm ăn vững chắc đang đến.', act: 'Hôm nay hãy tận dụng vai trò hoặc công cụ mới mà bạn vừa nhận.' },
    },
    '비행기::비행기가 추락·고장·비상착륙함': {
      en: { label: 'Crash / Malfunction / Emergency Landing', one: 'An airplane crashing or making an emergency landing warns of heavy anxiety over overstretched goals or sudden shifts.', act: 'Pause overambitious commitments today and reinforce practical safety margins first.' },
      th: { label: 'เครื่องบินตก·ขัดข้อง·ลงจอดฉุกเฉิน', one: 'เครื่องบินตกหรือขัดข้องเตือนว่าเป้าหมายที่สูงเกินไปหรือความเปลี่ยนแปลงฉับพลันกำลังสร้างแรงกดดันหนัก', act: 'ชะลอแผนที่เร่งเกินกำลังและตรวจระบบความปลอดภัยของแผนงานก่อน' },
      vi: { label: 'Máy bay rơi·Trục trặc·Hạ cánh khẩn', one: 'Máy bay rơi hoặc gặp sự cố cảnh báo áp lực quá lớn từ mục tiêu cao hoặc biến động đột ngột.', act: 'Tạm dừng mở rộng quá sức và kiểm tra lại phương án an toàn trước tiên.' },
    },
    '비행기::비행기를 놓치거나 탑승하지 못함': {
      en: { label: 'Missed Flight / Could Not Board', one: 'Missing a flight reflects worry about being unprepared or slipping past an important timing window.', act: 'Double-check deadlines, tickets, and essential items twice today.' },
      th: { label: 'ตกเครื่อง·ขึ้นเครื่องไม่ทัน', one: 'การตกเครื่องสะท้อนความกังวลเรื่องความพร้อมหรือกลัวพลาดจังหวะสำคัญ', act: 'ตรวจเช็กกำหนดส่ง เอกสาร และนัดหมายสำคัญซ้ำสองรอบวันนี้' },
      vi: { label: 'Lỡ chuyến bay·Không kịp lên máy bay', one: 'Lỡ chuyến bay phản ánh nỗi lo chuẩn bị chưa đủ hoặc lỡ nhịp cơ hội quan trọng.', act: 'Kiểm tra lại lịch hạn chót và giấy tờ thiết yếu hai lần trong hôm nay.' },
    },
    '반지::반지를 선물 받거나 손가락에 낌': {
      en: { label: 'Receiving / Wearing a Ring', one: 'Receiving a fitting ring signals loyal romantic commitment, marriage news, or a binding contract coming through.', act: 'Express warm trust first to a close partner or collaborator today.' },
      th: { label: 'ได้รับหรือสวมแหวนพอดีนิ้ว', one: 'การได้รับหรือสวมแหวนสื่อถึงความรักที่ลงตัว ข่าวดีเรื่องแต่งงาน หรือสัญญาที่ตกลงกันได้สำเร็จ', act: 'แสดงความจริงใจและเชื่อมั่นต่อคนรักหรือคู่ร่วมงานวันนี้' },
      vi: { label: 'Nhận hoặc đeo nhẫn vừa tay', one: 'Nhận và đeo chiếc nhẫn vừa vặn báo hiệu nhân duyên bền chặt, tin vui cưới hỏi hoặc ký kết thành công.', act: 'Chủ động bày tỏ sự tin cậy chân thành với người yêu hoặc đối tác.' },
    },
    '반지::반지를 잃어버리거나 손에서 빠짐': {
      en: { label: 'Ring Slipped Off / Lost', one: 'Losing a ring cautions you to tend neglected promises or quiet tension in a close bond.', act: 'Check in kindly with a loved one so small misunderstandings do not grow.' },
      th: { label: 'ทำแหวนหล่นหาย', one: 'แหวนหลุดหายเตือนให้ใส่ใจคำสัญญาและความรู้สึกเล็กๆ ในความสัมพันธ์ใกล้ตัว', act: 'พูดคุยดูแลความรู้สึกของคนใกล้ชิดไม่ให้เกิดความน้อยใจสะสม' },
      vi: { label: 'Rơi mất nhẫn', one: 'Mất nhẫn nhắc bạn quan tâm lại lời hứa và những tủi thân nhỏ trong mối quan hệ thân thiết.', act: 'Hỏi han tinh tế để tháo gỡ hiểu lầm nhỏ với người thân cận.' },
    },
    '아기·출산::유산·사산·아기를 잃는 장면': {
      en: { label: 'Miscarriage / Loss During Pregnancy', one: 'Miscarriage dreams reflect deep worry over your health or a cherished plan, not a bad omen.', act: 'Calm your nerves, cut heavy tasks today, and give yourself gentle rest.' },
      th: { label: 'ฝันว่าแท้งหรือสูญเสียลูก', one: 'ความฝันนี้สะท้อนความกังวลลึกๆ ต่อสุขภาพหรือแผนสำคัญ ไม่ใช่ลางร้ายโดยตรง', act: 'ตั้งสติ ลดภาระหนักในวันนี้ แล้วพักผ่อนกายใจให้เต็มที่' },
      vi: { label: 'Sảy thai / Mất em bé trong mơ', one: 'Mơ sảy thai phản ánh nỗi lo sâu về sức khỏe hay kế hoạch quý giá, không phải điềm xấu.', act: 'Trấn tĩnh lại, giảm bớt việc nặng hôm nay và nghỉ ngơi nhẹ nhàng.' },
    },
    '싸움·전쟁·승부::경기·시합에서 이김': {
      en: { label: 'Winning a Match / First Place', one: 'Winning a race, sports day, or match foretells steady effort being recognized and pulling ahead of competition.', act: 'Finish an important submission or challenge you postponed with quiet confidence today.' },
      th: { label: 'ชนะการแข่งขัน·ได้ที่ 1', one: 'การชนะกีฬาหรือได้ที่หนึ่งในการแข่งขันสื่อว่าความพยายามที่สั่งสมไว้จะได้รับการยอมรับและก้าวข้ามคู่แข่งได้', act: 'ลงมือปิดงานหรือส่งข้อเสนอสำคัญที่ค้างอยู่ด้วยความมั่นใจในวันนี้' },
      vi: { label: 'Thắng cuộc thi / Giành hạng nhất', one: 'Giành chiến thắng hay về nhất trong cuộc thi báo hiệu nỗ lực bền bỉ được ghi nhận và bạn vượt lên trong cạnh tranh.', act: 'Tự tin hoàn tất một thử thách hoặc hạn chót quan trọng bạn đang chuẩn bị hôm nay.' },
    },
    '달리기::달리기 시합에서 이김·1등': {
      en: { label: 'Winning a Running Race', one: 'Pulling ahead to win a footrace signals strong momentum turning into visible results ahead of rivals.', act: 'Complete your top priority task briskly while your momentum is strong today.' },
      th: { label: 'ชนะการแข่งวิ่ง·เข้าเส้นชัยที่ 1', one: 'การวิ่งนำเข้าเส้นชัยเป็นที่หนึ่งสื่อว่าพลังขับเคลื่อนของคุณกำลังเปลี่ยนเป็นผลงานชัดเจนและนำหน้าการแข่งขัน', act: 'เร่งปิดงานสำคัญอันดับหนึ่งให้เสร็จเรียบร้อยขณะที่จังหวะกำลังดี' },
      vi: { label: 'Về nhất cuộc thi chạy', one: 'Dẫn đầu và thắng cuộc đua chạy cho thấy đà tiến của bạn đang chuyển hóa thành kết quả rõ rệt.', act: 'Hoàn thành gọn gàng mục tiêu quan trọng nhất ngay trong hôm nay.' },
    },
    '다침·상처::넘어지거나 미끄러져 다침': {
      en: { label: 'Tripped or Slipped', one: 'Tripping or slipping while walking cautions you to slow down rushed plans so small carelessness does not cause trouble.', act: 'Give yourself a calm extra margin on errands and important tasks today.' },
      th: { label: 'หกล้ม·ลื่นล้ม', one: 'การสะดุดหรือลื่นล้มเตือนให้ผ่อนความเร่งรีบเพื่อไม่ให้เกิดความผิดพลาดเล็กๆ จากความประมาท', act: 'เผื่อเวลาและตรวจเช็กความเรียบร้อยในการเดินทางหรืองานสำคัญวันนี้' },
      vi: { label: 'Vấp ngã / Trượt chân', one: 'Mơ thấy vấp ngã hay trượt chân nhắc bạn chậm lại giữa lịch trình gấp gáp để tránh sơ suất nhỏ.', act: 'Chừa thêm khoảng dư thời gian khi di chuyển và làm việc quan trọng hôm nay.' },
    },
  };

  const WHEN_I18N = {
    'act:물었다': {
      en: { lbl: 'Biting / Grabbing', desc: 'biting or locking onto you, signaling a decisive hold or strong attachment', act: 'Check upcoming contracts or unspoken expectations today.' },
      th: { lbl: 'กัด·ยึดไว้', desc: 'กัดหรือยึดจับไว้ สื่อถึงโอกาสหรือความผูกพันที่เข้ามาอย่างชัดเจน', act: 'ตรวจสอบเงื่อนไขข้อตกลงหรือความคาดหวังใกล้ตัววันนี้' },
      vi: { lbl: 'Cắn·Bám chặt', desc: 'cắn hoặc giữ chặt, báo hiệu cơ hội hoặc sự ràng buộc rõ nét', act: 'Kiểm tra lại điều khoản công việc hoặc cam kết quan trọng.' },
    },
    'act:피났다': {
      en: { lbl: 'With Bleeding', desc: 'drawing blood, showing tangible flow turning vivid in real life', act: 'Confirm financial figures and avoid impulsive reactions today.' },
      th: { lbl: 'มีเลือดออก', desc: 'มีเลือดออกร่วมด้วย สะท้อนกระแสพลังหรือเรื่องเงินที่เคลื่อนไหวชัดเจน', act: 'ตรวจตัวเลขการเงินและหลีกเลี่ยงอารมณ์ร้อนวันนี้' },
      vi: { lbl: 'Chảy máu', desc: 'kèm theo chảy máu, biểu thị dòng chảy thực tế hoặc cảnh báo va chạm', act: 'Rà soát con số tài chính và giữ bình tĩnh khi trao đổi.' },
    },
    'act:감쌌다': {
      en: { lbl: 'Wrapping Around', desc: 'wrapping around you, tying an important bond or responsibility closer', act: 'Check whether an obligation feels supportive or overly tight today.' },
      th: { lbl: 'พัน·โอบล้อม', desc: 'พันหรือโอบรอบตัว สื่อถึงความผูกพัน สัญญา หรือภาระที่ใกล้ตัวเข้ามา', act: 'แยกแยะว่าภาระหรือความสัมพันธ์นั้นช่วยให้มั่นคงหรืออึดอัดเกินไป' },
      vi: { lbl: 'Quấn quanh', desc: 'quấn lấy người, gắn kết chặt một mối quan hệ hoặc trách nhiệm', act: 'Xem xét xem sự ràng buộc hiện tại đang hỗ trợ hay gò bó bạn.' },
    },
    'act:들어왔다': {
      en: { lbl: 'Entered Inside', desc: 'entering your space, bringing that symbol\'s influence directly into your life', act: 'Organize your home or desk space so good energy settles cleanly.' },
      th: { lbl: 'เข้ามาข้างใน', desc: 'เข้ามาในบ้านหรือพื้นที่ส่วนตัว นำอิทธิพลของสัญลักษณ์นั้นเข้ามาใกล้ตัว', act: 'จัดพื้นที่บ้านหรือโต๊ะทำงานให้เป็นระเบียบรับสิ่งดีๆ' },
      vi: { lbl: 'Bước vào trong', desc: 'tiến vào không gian của bạn, đưa trực tiếp ảnh hưởng vào đời sống thực', act: 'Thu dọn nhà cửa hoặc bàn làm việc cho gọn gàng hôm nay.' },
    },
    'act:쫓아왔다': {
      en: { lbl: 'Chasing After', desc: 'chasing behind you, reflecting pressure from unfinished duties or tension', act: 'Hold off on risky promises and tackle one overdue item calmly.' },
      th: { lbl: 'ไล่ตามหลัง', desc: 'วิ่งไล่ตามหลัง สื่อถึงแรงกดดันจากเรื่องค้างคาหรือความตึงเครียดกับคนรอบข้าง', act: 'หลีกเลี่ยงคำสัญญารีบร้อนและสะสางงานค้าง 1 อย่างอย่างใจเย็น' },
      vi: { lbl: 'Đuổi theo', desc: 'đuổi bám phía sau, phản ánh áp lực từ việc dang dở hoặc va chạm', act: 'Tránh hứa hẹn vội và xử lý gọn một việc tồn đọng trong bình tĩnh.' },
    },
    'act:죽였다': {
      en: { lbl: 'Overcome / Eliminated', desc: 'overcoming or cutting down the obstacle, marking clear resolution', act: 'Finish one lingering annoyance you kept putting off.' },
      th: { lbl: 'กำจัด·เอาชนะได้', desc: 'ปราบหรือจัดการลงได้ หมายถึงการคลี่คลายปัญหาที่ค้างคามานาน', act: 'สะสางเรื่องที่กวนใจและผัดผ่อนมานานให้จบเสียวันนี้' },
      vi: { lbl: 'Chế ngự·Loại bỏ', desc: 'hạ gục hoặc vượt qua, đánh dấu việc tháo gỡ được nút thắt lâu ngày', act: 'Hoàn tất dứt điểm một chuyện khó chịu bạn từng trì hoãn.' },
    },
    'act:도망쳤다': {
      en: { lbl: 'Fled / Slipped Away', desc: 'slipping away out of reach, warning against losing a close opportunity', act: 'Follow up early on pending replies or appointments today.' },
      th: { lbl: 'หนีหายไป', desc: 'หลุดหนีหายไป เตือนให้ระวังโอกาสหรือข้อตกลงที่กำลังจะหลุดมือ', act: 'รีบติดตามผลนัดหมายหรือคำตอบที่รออยู่ให้เรียบร้อย' },
      vi: { lbl: 'Bỏ chạy·Tuột mất', desc: 'trốn mất khỏi tầm tay, nhắc coi chừng bỏ lỡ cơ hội ngay trước mắt', act: 'Chủ động xác nhận lại lịch hẹn hoặc phản hồi đang chờ.' },
    },
    'act:날았다': {
      en: { lbl: 'Soaring / Flying', desc: 'rising through the air, symbolizing visibility, momentum, or stirring worries', act: 'Take bold yet grounded steps on an active plan today.' },
      th: { lbl: 'บินทะยาน', desc: 'ลอยหรือบินขึ้น สื่อถึงแรงผลักดัน ชื่อเสียง หรือเรื่องกวนใจที่ลอยวน', act: 'ลงมือทำแผนที่ตั้งใจด้วยความมั่นคงไม่ประมาท' },
      vi: { lbl: 'Bay lên', desc: 'bay vút lên không trung, biểu thị bứt phá vị thế hoặc tâm trí xao động', act: 'Bước đi tự tin nhưng vẫn giữ nền tảng chắc chắn hôm nay.' },
    },
    'act:안겼다': {
      en: { lbl: 'Embraced / Held Close', desc: 'nestling warmly in your arms, signaling comfort, trust, and welcome fortune', act: 'Share a warm word with someone close and welcome incoming support.' },
      th: { lbl: 'โผเข้าสู่อ้อมกอด', desc: 'เข้ามาอยู่ในอ้อมแขนอย่างอบอุ่น สื่อถึงความไว้วางใจ ข่าวดี และโชคที่จับต้องได้', act: 'ส่งต่อความรู้สึกดีๆ ให้คนใกล้ตัวและเปิดรับความช่วยเหลือ' },
      vi: { lbl: 'Sà vào lòng·Ôm ấp', desc: 'sà vào vòng tay ấm áp, báo hiệu niềm tin, sự nâng đỡ và lộc lành', act: 'Dành lời ấm áp cho người thân và đón nhận thiện chí hôm nay.' },
    },
    'act:받았다': {
      en: { lbl: 'Received in Hand', desc: 'receiving directly, symbolizing recognition, reward, or assigned responsibility', act: 'Acknowledge goodwill clearly and review details of what you accept.' },
      th: { lbl: 'ได้รับมา', desc: 'รับมอบสิ่งสำคัญเข้ามา สื่อถึงผลตอบแทน การยอมรับ หรือบทบาทใหม่', act: 'ขอบคุณน้ำใจและตรวจเช็กรายละเอียดสิ่งที่รับผิดชอบให้ชัดเจน' },
      vi: { lbl: 'Nhận được', desc: 'được trao tận tay, tượng trưng cho thành quả, sự công nhận hoặc trọng trách mới', act: 'Trân trọng thiện chí và xem kỹ chi tiết việc bạn tiếp nhận.' },
    },
    'act:먹었다': {
      en: { lbl: 'Eating / Absorbing', desc: 'taking nourishment in, reflecting digestion of experience, wealth, or joy', act: 'Eat a calm warm meal and let good news sink in gently.' },
      th: { lbl: 'รับประทาน·ดูดซับ', desc: 'การกินหรือรับเข้าสู่ร่างกาย สื่อถึงการเก็บเกี่ยวผลลัพธ์และกำลังกายใจ', act: 'ทานอาหารอุ่นๆ อย่างไม่เร่งรีบเพื่อเติมพลังให้ตัวเอง' },
      vi: { lbl: 'Ăn uống·Tiếp nhận', desc: 'thưởng thức hoặc hấp thu, phản ánh việc gặt hái thành quả và bồi bổ tinh thần', act: 'Dùng một bữa ăn ấm áp thong thả để tái tạo năng lượng.' },
    },
    'act:잃었다': {
      en: { lbl: 'Lost / Misplaced', desc: 'losing something valuable, signaling worry over missed timing or carelessness', act: 'Check keys, wallet, and critical calendar reminders today.' },
      th: { lbl: 'สูญหาย·ทำหล่น', desc: 'ทำของสำคัญหาย สื่อถึงความกังวลเรื่องจังหวะเวลาหรือความประมาทเล็กๆ', act: 'ตรวจเช็กกระเป๋า เอกสาร และเวลานัดหมายสำคัญในวันนี้' },
      vi: { lbl: 'Đánh mất·Thất lạc', desc: 'làm rơi mất đồ quan trọng, nhắc đề phòng lỡ nhịp hoặc sơ suất nhỏ', act: 'Kiểm tra lại ví, giấy tờ và lịch nhắc việc quan trọng hôm nay.' },
    },
    'act:빠졌다': {
      en: { lbl: 'Falling / Sinking In', desc: 'dropping or sinking down, mirroring shaken footing or heavy pressure', act: 'Slow down decisions and give yourself breathing room today.' },
      th: { lbl: 'ตกลง·จมลง', desc: 'ร่วงลงหรือจมลง สะท้อนความรู้สึกเคว้งหรือแรงกดดันในสถานการณ์ปัจจุบัน', act: 'ชะลอเรื่องเร่งด่วนและพักให้ใจนิ่งลงสักหน่อย' },
      vi: { lbl: 'Rơi·Chìm xuống', desc: 'rơi hụt hoặc chìm xuống, phản ánh cảm giác chông chênh hay áp lực', act: 'Chậm lại trước các quyết định và dành thời gian lấy lại thăng bằng.' },
    },
    'act:씻었다': {
      en: { lbl: 'Washing Clean', desc: 'washing away residue, marking emotional cleansing and a fresh slate', act: 'Declutter one lingering worry and start fresh today.' },
      th: { lbl: 'ชะล้างทำความสะอาด', desc: 'การล้างให้สะอาด หมายถึงการคลี่คลายเรื่องอึดอัดและเริ่มต้นใหม่อย่างปลอดโปร่ง', act: 'ปล่อยวางความกังวลเก่าและจัดระเบียบวันใหม่ให้สดใส' },
      vi: { lbl: 'Tẩy rửa sạch sẽ', desc: 'gột rửa bụi bẩn, báo hiệu giải tỏa muộn phiền và khởi đầu nhẹ nhàng', act: 'Gạt bỏ một bận tâm cũ để bắt đầu ngày mới thoáng đạt hơn.' },
    },
    'act:쌌다': {
      en: { lbl: 'Full Release', desc: 'unblocking and releasing naturally, a strong folk sign of wealth and relief', act: 'Let go of hesitation and act decisively on an active plan.' },
      th: { lbl: 'ปลดปล่อยโล่งสบาย', desc: 'การระบายออกอย่างราบรื่น ตามความเชื่อพื้นบ้านเป็นสัญญาณที่ดีเรื่องการเงินและความโล่งใจ', act: 'ลงมือจัดการสิ่งที่ค้างคาด้วยความมั่นใจ' },
      vi: { lbl: 'Giải tỏa thông suốt', desc: 'trút bỏ nhẹ nhõm, là điềm dân gian cát lành về tài lộc và khai thông bế tắc', act: 'Mạnh dạn xử lý dứt điểm kế hoạch đang chần chừ.' },
    },
    'act:껐다': {
      en: { lbl: 'Extinguished / Put Out', desc: 'putting out flames, signaling stalled momentum or resolving an urgent risk', act: 'Pause to see whether a stalled plan just needs safer pacing.' },
      th: { lbl: 'ดับไฟลง', desc: 'การดับไฟลงอาจหมายถึงพลังที่ชะลอตัวหรือการควบคุมความเสี่ยงให้สงบลงได้', act: 'ตรวจสอบว่าเรื่องที่ชะลอนั้นแค่ต้องการจังหวะที่ปลอดภัยขึ้นหรือไม่' },
      vi: { lbl: 'Dập tắt', desc: 'dập lửa xuống, báo hiệu đà việc chững lại hoặc đã kiểm soát được rủi ro', act: 'Xem lại kế hoạch đang chậm xem cần điều chỉnh nhịp an toàn hơn không.' },
    },
    'act:잡았다': {
      en: { lbl: 'Caught Firmly', desc: 'catching firmly in hand, foretelling secured earnings or clear victory', act: 'Lock in terms clearly on an ongoing deal or task.' },
      th: { lbl: 'คว้าจับไว้ได้', desc: 'จับไว้ได้มั่นคงในมือ สื่อถึงผลลัพธ์และโอกาสที่คว้ามาครองได้สำเร็จ', act: 'สรุปข้อตกลงหรือรายละเอียดงานที่กำลังเจรจาให้ชัดเจน' },
      vi: { lbl: 'Nắm bắt được', desc: 'bắt gọn trong tay, báo hiệu nắm chắc thành quả và phần thắng', act: 'Chốt rõ các điều khoản cho công việc hoặc giao dịch hiện tại.' },
    },
    'act:이겼다': {
      en: { lbl: 'Won / Prevailed', desc: 'prevailing in a contest, signaling breakthrough over rivals and pressure', act: 'Carry steady confidence into today\'s test or pitch.' },
      th: { lbl: 'ชนะ·ผ่านพ้น', desc: 'เอาชนะการแข่งขันได้ หมายถึงการผ่านบททดสอบและแรงกดดันอย่างสง่างาม', act: 'พกความมั่นใจลงสนามสอบหรืองานสำคัญในวันนี้' },
      vi: { lbl: 'Chiến thắng·Vượt qua', desc: 'giành phần thắng, báo hiệu vượt qua cạnh tranh và áp lực', act: 'Giữ vững sự tự tin cho buổi thử thách hoặc trình bày hôm nay.' },
    },
    'act:주웠다': {
      en: { lbl: 'Picked Up / Found', desc: 'finding something along the way, signaling unexpected bonus or help', act: 'Stay alert to small helpful hints or offers around you today.' },
      th: { lbl: 'เก็บได้ระหว่างทาง', desc: 'พบเจอและเก็บขึ้นมาได้ สื่อถึงผลประโยชน์เล็กๆ หรือความช่วยเหลือที่คาดไม่ถึง', act: 'สังเกตโอกาสหรือคำแนะนำดีๆ จากคนรอบข้างในวันนี้' },
      vi: { lbl: 'Nhặt được', desc: 'tình cờ nhặt được giữa đường, báo hiệu lộc nhỏ bất ngờ hoặc trợ lực', act: 'Chú ý lắng nghe gợi ý hoặc cơ hội nhỏ xuất hiện quanh bạn.' },
    },
    'act:싸웠다': {
      en: { lbl: 'Clashed / Struggled', desc: 'clashing directly, releasing pent-up friction so blocked issues can move', act: 'Choose calm facts over heated tones in conversations today.' },
      th: { lbl: 'ต่อสู้·ปะทะกัน', desc: 'การปะทะกันเพื่อระบายความอึดอัดและปลดล็อกปัญหาที่สะสมอยู่', act: 'เลือกสื่อสารด้วยเหตุผลที่นุ่มนวลแทนการใช้อารมณ์ในวันนี้' },
      vi: { lbl: 'Giằng co·Va chạm', desc: 'đối đầu trực diện, giải phóng căng thẳng tích tụ để tháo gỡ bế tắc', act: 'Giữ giọng điệu bình tĩnh và dựa trên sự việc cụ thể hôm nay.' },
    },
    'act:일했다': {
      en: { lbl: 'Steady Work', desc: 'steadily handling duties, mirroring everyday responsibilities and upkeep', act: 'Review shared tasks so nothing silently piles onto one person.' },
      th: { lbl: 'ทำงานต่อเนื่อง', desc: 'การลงมือทำงานอย่างขยันขันแข็ง สะท้อนหน้าที่และความรับผิดชอบในชีวิตจริง', act: 'ทบทวนการแบ่งงานเพื่อไม่ให้ภาระไปกองอยู่ที่คนเดียว' },
      vi: { lbl: 'Làm việc chăm chỉ', desc: 'miệt mài xử lý công việc, phản ánh trách nhiệm và nếp sống hàng ngày', act: 'Cân đối lại phần việc chung để tránh dồn gánh nặng một phía.' },
    },
    'act:탔다': {
      en: { lbl: 'Riding / Boarding', desc: 'boarding or riding smoothly, signaling steady progress into the next stage', act: 'Keep your schedule structured as momentum picks up today.' },
      th: { lbl: 'ขึ้นโดยสาร·ขับขี่', desc: 'การขึ้นโดยสารหรือขับเคลื่อนไปข้างหน้า สื่อถึงความคืบหน้าสู่ระยะถัดไป', act: 'จัดเตรียมแผนงานให้เป็นระบบตามจังหวะที่กำลังก้าวหน้า' },
      vi: { lbl: 'Lên xe·Di chuyển thuận lợi', desc: 'lên phương tiện và tiến bước êm ả, báo hiệu bước sang chặng mới', act: 'Sắp xếp lịch trình gọn gàng theo đà tiến triển hôm nay.' },
    },
    'act:놓쳤다': {
      en: { lbl: 'Missed Timing', desc: 'missing a departure or chance, warning to tighten schedules and preparation', act: 'Verify deadlines and backup plans ahead of time today.' },
      th: { lbl: 'พลาดจังหวะ·ไปไม่ทัน', desc: 'พลาดรอบเดินทางหรือโอกาส เตือนให้ตรวจเช็กเวลาและความพร้อมล่วงหน้า', act: 'ตรวจเช็กกำหนดเวลาและแผนสำรองล่วงหน้าในวันนี้' },
      vi: { lbl: 'Lỡ nhịp·Không kịp giờ', desc: 'bỏ lỡ chuyến đi hoặc cơ hội, nhắc kiểm tra kỹ giờ giấc và sự chuẩn bị', act: 'Xác nhận lại hạn chót và phương án dự phòng ngay hôm nay.' },
    },
    'act:낳았다': {
      en: { lbl: 'Gave Birth / New Offspring', desc: 'giving birth to new life, signifying budding ideas, income streams, or added duties', act: 'Nurture one new plan calmly while keeping daily tasks tidy.' },
      th: { lbl: 'คลอดลูก·ออกลูก', desc: 'การกำเนิดชีวิตใหม่ สื่อถึงไอเดีย รายได้ใหม่ หรือภาระที่เพิ่มขึ้นพร้อมกัน', act: 'ค่อยๆ ดูแลแผนงานใหม่ควบคู่กับการจัดระเบียบเรื่องรอบตัว' },
      vi: { lbl: 'Sinh nở·Đẻ con', desc: 'sự ra đời của mầm sống mới, biểu thị ý tưởng, nguồn thu mới hoặc trách nhiệm mới', act: 'Chăm chút kế hoạch mới một cách điềm tĩnh và gọn gàng hôm nay.' },
    },
    'act:잘랐다': {
      en: { lbl: 'Cut / Trimmed Clean', desc: 'cutting cleanly to clear old worries and turn a fresh page', act: 'Let go of one lingering habit or overdue errand today.' },
      th: { lbl: 'ตัดแต่ง·เริ่มต้นใหม่', desc: 'การตัดทิ้งเรื่องค้างคาเพื่อเปิดหน้าใหม่ให้ปลอดโปร่ง', act: 'สะสางนิสัยหรือภาระเก่าที่ค้างคาออก 1 อย่างวันนี้' },
      vi: { lbl: 'Cắt tỉa·Khởi đầu mới', desc: 'cắt gọn nỗi bận tâm cũ để sang trang mới nhẹ nhàng hơn', act: 'Dứt khoát bỏ qua một thói quen hoặc việc cũ còn vướng bận.' },
    },
    'mood:힘듦': {
      en: { lbl: 'Felt Exhausted / Heavy', desc: 'feeling drained or suffocated, warning that pace and duties exceed your rest', act: 'Cut one non-essential obligation today to recover breathing room.' },
      th: { lbl: 'รู้สึกเหนื่อย·อึดอัด', desc: 'ความรู้สึกหนักอึ้งเหนื่อยล้า เตือนว่าภาระกำลังเกินกำลังกายใจ', act: 'ลดภาระที่ไม่เร่งด่วนออก 1 อย่างวันนี้เพื่อพักหายใจ' },
      vi: { lbl: 'Mệt mỏi·Nặng nề', desc: 'cảm giác đuối sức ngột ngạt, nhắc bạn đang gánh vượt mức nghỉ ngơi', act: 'Bớt một việc chưa gấp trong hôm nay để lấy lại khoảng thở.' },
    },
    'size:큼': {
      en: { lbl: 'Giant / Huge Scale', desc: 'appearing huge in size, amplifying both impact and responsibility', act: 'Outline your main goal clearly so big energy stays structured.' },
      th: { lbl: 'ขนาดใหญ่โต', desc: 'มีขนาดใหญ่เป็นพิเศษ ช่วยขยายทั้งพลังส่งและน้ำหนักความรับผิดชอบให้เด่นชัด', act: 'วางกรอบเป้าหมายใหญ่ให้เป็นลำดับขั้นชัดเจนวันนี้' },
      vi: { lbl: 'Kích thước khổng lồ', desc: 'hình dáng to lớn vượt thường, khuếch đại cả tầm ảnh hưởng lẫn trách nhiệm', act: 'Lập dàn ý rõ ràng để định hướng nguồn năng lượng lớn này.' },
    },
    'size:많음': {
      en: { lbl: 'Many / Abundant', desc: 'appearing in large numbers, pointing to multiple streams or crowded thoughts', act: 'Prioritize just the top one or two items today.' },
      th: { lbl: 'จำนวนมาก', desc: 'ปรากฏหลายตัวหรือหลายชิ้นพร้อมกัน สื่อถึงหลายช่องทางหรือเรื่องรุมเร้าพร้อมกัน', act: 'จัดลำดับความสำคัญเลือกทำเพียง 1-2 เรื่องหลักก่อน' },
      vi: { lbl: 'Số lượng nhiều', desc: 'xuất hiện hàng loạt, chỉ nhiều đầu mối hoặc nhiều nỗi lo cùng lúc', act: 'Ưu tiên chọn lọc 1 đến 2 việc quan trọng nhất cho hôm nay.' },
    },
    'color:노랑': {
      en: { lbl: 'Golden / Yellow', desc: 'shining yellow or gold, highlighting prosperity, earth stability, and esteem', act: 'Check your budget or savings neatly today.' },
      th: { lbl: 'สีเหลือง·สีทอง', desc: 'สีทองหรือเหลืองสว่าง เสริมความหมายด้านทรัพย์สิน ความมั่นคง และเกียรติยศ', act: 'ตรวจดูรายรับรายจ่ายหรือแผนออมเงินให้เป็นระเบียบ' },
      vi: { lbl: 'Màu vàng·Ánh kim', desc: 'sắc vàng rực rỡ, nhấn mạnh tài lộc, sự vững vàng và uy tín', act: 'Xem lại kế hoạch chi tiêu hoặc tích lũy một cách gọn gàng.' },
    },
    'color:흰색': {
      en: { lbl: 'White / Pure', desc: 'pure white color, pointing to honor, clarity, and noble timing', act: 'Refine your proposal or portfolio cleanly.' },
      th: { lbl: 'สีขาวบริสุทธิ์', desc: 'สีขาวสว่างสื่อถึงความบริสุทธิ์ เกียรติยศ และความช่วยเหลืออันงดงาม', act: 'ขัดเกลาผลงานหรือเอกสารสำคัญให้เรียบร้อยพร้อมโอกาสใหม่' },
      vi: { lbl: 'Màu trắng thuần khiết', desc: 'sắc trắng tinh khôi, hướng tới danh dự, sự minh bạch và quý nhân', act: 'Trau chuốt lại hồ sơ hoặc đề xuất công việc cho sắc nét.' },
    },
    'color:검정': {
      en: { lbl: 'Black / Deep', desc: 'deep black tone, mixing quiet hidden benefit with caution against fear', act: 'Step back calmly before trusting unfamiliar offers.' },
      th: { lbl: 'สีดำ·เข้มขรึม', desc: 'โทนสีดำที่รวมทั้งโอกาสลับๆ และความระมัดระวังไม่ให้หลงเชื่ออะไรง่ายๆ', act: 'สังเกตสถานการณ์อยู่ห่างๆ อย่างรอบคอบก่อนตัดสินใจเรื่องใหม่' },
      vi: { lbl: 'Màu đen·Sâu thẳm', desc: 'sắc đen huyền bí, đan xen lợi ích kín đáo và lời nhắc tỉnh táo', act: 'Lùi lại quan sát kỹ trước khi tin theo lời mời gọi lạ.' },
    },
    'color:초록': {
      en: { lbl: 'Green / Emerald', desc: 'fresh green color, signifying growth, learning, and budding projects', act: 'Write down a fresh idea or skill you want to grow.' },
      th: { lbl: 'สีเขียว·มรกต', desc: 'สีเขียวสดชื่นสื่อถึงการเริ่มต้นใหม่ การเรียนรู้ และโครงการที่กำลังแตกหน่อ', act: 'จดบันทึกไอเดียใหม่หรือสิ่งที่อยากเรียนรู้ไว้สัก 1 ข้อ' },
      vi: { lbl: 'Màu xanh ngọc', desc: 'sắc xanh tươi mới, biểu thị sự nảy mầm, học hỏi và dự án mới', act: 'Ghi lại một ý tưởng mới hoặc kỹ năng bạn muốn phát triển.' },
    },
    'mood:무서움': {
      en: { lbl: 'Felt Scared', desc: 'accompanied by fear, signaling stress or boundaries needing protection', act: 'Avoid rushing stressful commitments today and rest early.' },
      th: { lbl: 'รู้สึกกลัว', desc: 'มาพร้อมความหวาดกลัว สะท้อนความเครียดหรือขอบเขตที่ต้องระมัดระวัง', act: 'หลีกเลี่ยงภาระที่กดดันเกินจำเป็นและพักผ่อนให้เร็วขึ้น' },
      vi: { lbl: 'Cảm giác sợ hãi', desc: 'đi kèm nỗi sợ, phản ánh căng thẳng hoặc ranh giới cần được bảo vệ', act: 'Tránh nhận thêm cam kết gây áp lực và nghỉ ngơi sớm hôm nay.' },
    },
    'mood:싫음': {
      en: { lbl: 'Felt Disgusted / Uneasy', desc: 'unpleasant discomfort reflecting petty irritations you want cleared away', act: 'Remove one small source of friction right away.' },
      th: { lbl: 'รู้สึกอึดอัด·ไม่ชอบ', desc: 'ความรู้สึกขยะแขยงหรือไม่สบายใจ สะท้อนเรื่องกวนใจที่อยากรีบปัดทิ้ง', act: 'จัดการเรื่องเล็กๆ ที่กวนใจให้จบออกไปทีละอย่าง' },
      vi: { lbl: 'Khó chịu·Ghê sợ', desc: 'cảm giác bất an khó chịu, phản ánh điều phiền toái bạn muốn gạt bỏ', act: 'Loại bỏ ngay một nguyên nhân nhỏ gây bực dọc quanh bạn.' },
    },
    'mood:좋음': {
      en: { lbl: 'Felt Happy / Bright', desc: 'bright joy sealing the scene as a smooth, auspicious flow', act: 'Share warmth first and take one cheerful step forward today.' },
      th: { lbl: 'รู้สึกดี·มีความสุข', desc: 'ความสุขสดใสในฝันช่วยยืนยันกระแสที่เป็นมงคลและราบรื่น', act: 'ส่งต่อพลังบวกและลงมือทำเรื่องดีๆ ที่ตั้งใจไว้วันนี้' },
      vi: { lbl: 'Vui vẻ·Hân hoan', desc: 'niềm vui rạng rỡ khẳng định dòng chảy thuận hòa và cát lành', act: 'Lan tỏa sự ấm áp và bước tới một việc tốt đẹp trong hôm nay.' },
    },
    'mood:슬픔': {
      en: { lbl: 'Felt Sad / Tearful', desc: 'sadness helping release quiet grief or hidden exhaustion', act: 'Give yourself gentle rest and talk kindly with someone you trust.' },
      th: { lbl: 'รู้สึกเศร้า', desc: 'ความเศร้าที่ช่วยระบายความเหนื่อยล้าหรือความรู้สึกค้างคาในใจ', act: 'อนุญาตให้ตัวเองได้พักอย่างอ่อนโยนและคุยกับคนที่ไว้ใจ' },
      vi: { lbl: 'Buồn bã·Xúc động', desc: 'nỗi buồn giúp giải tỏa mỏi mệt và tâm sự cất giữ bấy lâu', act: 'Cho bản thân nghỉ ngơi dịu dàng và trò chuyện cùng người tin cậy.' },
    },
    'mood:편안': {
      en: { lbl: 'Felt Calm & Peaceful', desc: 'peaceful ease turning even intense scenes into calm stability', act: 'Keep this unhurried rhythm throughout your day.' },
      th: { lbl: 'รู้สึกสงบ·สบายใจ', desc: 'ความสบายใจช่วยเปลี่ยนฉากที่เข้มข้นให้กลายเป็นความมั่นคงราบรื่น', act: 'รักษาจังหวะชีวิตที่สงบไม่เร่งรีบนี้ไว้ตลอดวัน' },
      vi: { lbl: 'Bình yên·Thư thái', desc: 'cảm giác an yên chuyển hóa cả cảnh dữ dội thành sự ổn định dịu êm', act: 'Giữ nhịp sống điềm tĩnh và thong thả trong suốt hôm nay.' },
    },
    'look:맑음': {
      en: { lbl: 'Clear & Bright', desc: 'crystal clear appearance, promising honest clarity and rising fortune', act: 'Act openly on your main plan without second-guessing.' },
      th: { lbl: 'ใสสะอาด·สว่าง', desc: 'ความใสสะอาดชัดเจน สื่อถึงความโปร่งใสและโชคลาภที่ปลอดโปร่ง', act: 'เดินหน้าแผนงานหลักอย่างเปิดเผยและมั่นใจ' },
      vi: { lbl: 'Trong sáng·Rõ nét', desc: 'vẻ trong trẻo sáng sủa, báo hiệu sự minh bạch và vận khí hanh thông', act: 'Tiến hành kế hoạch chính một cách quang minh và tự tin.' },
    },
    'look:흐림': {
      en: { lbl: 'Murky / Cloudy', desc: 'muddy or unclear appearance, warning to clear doubts before moving fast', act: 'Verify facts slowly before trusting vague news today.' },
      th: { lbl: 'ขุ่นมัว·ไม่ชัดเจน', desc: 'ความขุ่นมัวเตือนให้ตรวจสอบความชัดเจนก่อนเร่งตัดสินใจ', act: 'เช็กข้อมูลให้ชัวร์ก่อนเชื่อข่าวลือหรือคำพูดคลุมเครือ' },
      vi: { lbl: 'Đục·Mờ mịt', desc: 'vẻ đục ngầu mờ ảo, nhắc kiểm tra rõ ràng trước khi đi bước nhanh', act: 'Xác minh kỹ thông tin thay vì vội tin điều còn mơ hồ.' },
    },
    'look:웃음': {
      en: { lbl: 'Bright Smile', desc: 'a warm smile bringing joyful household tidings and relief', act: 'Greet family or an elder kindly today.' },
      th: { lbl: 'รอยยิ้มอบอุ่น', desc: 'รอยยิ้มสดใสสื่อถึงข่าวดีและความสบายใจในครอบครัว', act: 'ทักทายผู้ใหญ่หรือคนในบ้านด้วยความอบอุ่นวันนี้' },
      vi: { lbl: 'Nụ cười rạng rỡ', desc: 'nụ cười ấm áp báo hiệu tin vui gia đạo và sự an lòng', act: 'Gửi lời chào hỏi ấm áp tới người thân trong hôm nay.' },
    },
    'look:화남': {
      en: { lbl: 'Stern / Angry Look', desc: 'a stern or upset expression reminding you to fix neglected habits', act: 'Check an overdue family duty or careful habit today.' },
      th: { lbl: 'สีหน้าดุ·ไม่พอใจ', desc: 'ท่าทีจริงจังหรือดุเตือนให้หันมาทบทวนพฤติกรรมหรือเรื่องที่ละเลย', act: 'ดูแลหน้าที่หรือคำสัญญาในครอบครัวที่ค้างอยู่ให้เรียบร้อย' },
      vi: { lbl: 'Vẻ giận·Nghiêm khắc', desc: 'vẻ mặt nghiêm khắc nhắc bạn rà soát lại thói quen hoặc việc bị bỏ bê', act: 'Chăm lo lại bổn phận gia đình hoặc điều còn thiếu sót.' },
    },
    'look:선물': {
      en: { lbl: 'Handing Over Gift', desc: 'handing over a gift or fortune, foretelling warm help and income', act: 'Show gratitude and keep your schedule open for good news.' },
      th: { lbl: 'มอบของให้', desc: 'การยื่นมอบของขวัญหรือทรัพย์ สื่อถึงความเมตตาและโชคลาภที่เข้ามา', act: 'แสดงความกตัญญูและเตรียมพร้อมรับข่าวดี' },
      vi: { lbl: 'Trao quà·Ban lộc', desc: 'trao tặng vật quý, báo hiệu sự che chở và tài lộc đang tới', act: 'Giữ lòng biết ơn và sẵn sàng đón nhận tin vui.' },
    },
    'look:연기만': {
      en: { lbl: 'Only Smoke Rising', desc: 'smoke without bright flames, advising caution against rumors or wasted heat', act: 'Focus energy on solid facts rather than loud rumors today.' },
      th: { lbl: 'มีแต่ควันไฟ', desc: 'เห็นเพียงควันไร้เปลวไฟ เตือนเรื่องข่าวลือหรือความเหนื่อยเปล่า', act: 'ยึดมั่นในข้อเท็จจริงมากกว่าคำพูดลอยๆ' },
      vi: { lbl: 'Chỉ thấy khói', desc: 'chỉ có khói mờ không bùng lửa, nhắc tránh tin đồn hay hao công vô ích', act: 'Bám sát sự thật cụ thể thay vì chạy theo lời đồn.' },
    },
    'who:내가': {
      en: { lbl: 'Self Involved', desc: 'happening directly to you, marking personal life transition', act: 'Care for your own stamina and schedule closely today.' },
      th: { lbl: 'เกิดขึ้นกับตัวเอง', desc: 'เหตุการณ์เกิดกับตัวคุณเองโดยตรง สะท้อนการเปลี่ยนผ่านชีวิตส่วนตัว', act: 'ดูแลสุขภาพและตารางชีวิตของตัวเองให้ดี' },
      vi: { lbl: 'Chính bản thân', desc: 'xảy ra trực tiếp với chính bạn, đánh dấu bước chuyển cá nhân', act: 'Chăm sóc kỹ thể lực và nhịp sinh hoạt riêng hôm nay.' },
    },
    'who:가족': {
      en: { lbl: 'Family Involved', desc: 'involving family, pointing to shared household news or care', act: 'Check in with family members briefly today.' },
      th: { lbl: 'เกี่ยวข้องกับครอบครัว', desc: 'เชื่อมโยงกับคนในครอบครัว ชี้ถึงข่าวคราวและความห่วงใยร่วมกัน', act: 'ถามไถ่สารทุกข์สุกดิบคนในครอบครัววันนี้' },
      vi: { lbl: 'Liên quan gia đình', desc: 'gắn với người thân, hướng sự quan tâm tới chuyện chung trong nhà', act: 'Hỏi thăm người trong gia đình một câu ngắn hôm nay.' },
    },
    'who:모르는사람': {
      en: { lbl: 'With a Stranger', desc: 'featuring a stranger, often symbolizing new chapters and renewal', act: 'Stay open to unfamiliar yet healthy opportunities.' },
      th: { lbl: 'คนแปลกหน้า', desc: 'มีคนแปลกหน้าร่วมฉาก สื่อถึงบทใหม่และการเปลี่ยนแปลงที่ไม่คุ้นเคย', act: 'เปิดใจรับโอกาสใหม่ๆ อย่างมีสติรอบคอบ' },
      vi: { lbl: 'Người xa lạ', desc: 'có người lạ xuất hiện, thường tượng trưng cho chặng mới và đổi mới', act: 'Mở lòng đón cơ hội mới nhưng vẫn giữ sự tỉnh táo.' },
    },
    'type:구더기': {
      en: { lbl: 'Larvae / White Grubs', desc: 'wriggling larvae in folk dreams, surprisingly tied to growing yield and savings', act: 'Check steady income streams or pending payments neatly.' },
      th: { lbl: 'หนอนขาว', desc: 'ตามตำราโบราณ หนอนขาวจำนวนมากมักหมายถึงผลประโยชน์และเงินทองที่งอกเงย', act: 'ตรวจเช็กช่องทางรายได้หรือเงินออมที่กำลังเติบโต' },
      vi: { lbl: 'Giòi·Ấu trùng', desc: 'theo giải mộng cổ truyền lại thường gắn với tiền bạc và nguồn lợi sinh sôi', act: 'Kiểm tra lại các nguồn thu ổn định hoặc khoản tiền chờ về.' },
    },
    'type:해충': {
      en: { lbl: 'Pests / Creepy Bugs', desc: 'bothersome pests reflecting nagging chores and small social nuisances', act: 'Clear petty distractions early so your day feels light.' },
      th: { lbl: 'แมลงรบกวน', desc: 'แมลงศัตรูพืชหรือสัตว์รบกวน สะท้อนงานจุกจิกและเรื่องกวนใจเล็กน้อย', act: 'รีบเคลียร์สิ่งรบกวนเล็กๆ ออกตั้งแต่ต้นวัน' },
      vi: { lbl: 'Sâu bọ gây hại', desc: 'loài sâu bọ phiền toái phản ánh việc vặt và rắc rối nhỏ gây mệt mỏi', act: 'Dọn gọn những phiền nhiễu nhỏ từ đầu ngày cho nhẹ đầu.' },
    },
    'type:임신': {
      en: { lbl: 'Pregnancy / Growing Fruit', desc: 'carrying new life, symbolizing projects and goals maturing toward harvest', act: 'Outline the next concrete step for a project you are nurturing.' },
      th: { lbl: 'ตั้งครรภ์·ผลิดอกออกผล', desc: 'สื่อถึงโครงการหรือความตั้งใจที่กำลังเติบโตสู่ความสำเร็จและโชคลาภ', act: 'วางแผนขั้นถัดไปของงานที่กำลังฟูมฟักอย่างใจเย็น' },
      vi: { lbl: 'Mang thai·Đơm hoa kết trái', desc: 'tượng trưng cho kế hoạch và công sức đang chín muồi thành quả ngọt', act: 'Viết ra bước tiếp theo cụ thể cho dự án bạn đang ấp ủ.' },
    },
    'type:유산': {
      en: { lbl: 'Miscarriage / Loss Scene', desc: 'deep anxiety over a cherished plan or health surfacing in sleep rather than a fixed bad omen', act: 'Calm your startled heart and give your body and mind gentle rest today.' },
      th: { lbl: 'แท้ง·สูญเสียในฝัน', desc: 'ความกังวลลึกๆ ต่อแผนสำคัญหรือสุขภาพที่สะท้อนออกมา ไม่ใช่ลางร้ายที่ฟันธง', act: 'ทำใจให้สงบ ลดงานหนัก และพักผ่อนร่างกายกับจิตใจให้เต็มที่วันนี้' },
      vi: { lbl: 'Sảy thai·Mất mát trong mơ', desc: 'nỗi lo sâu kín về kế hoạch trân quý hoặc sức khỏe bộc lộ trong giấc ngủ chứ không phải điềm xấu cố định', act: 'Trấn tĩnh lại, giảm bớt việc nặng và nghỉ ngơi nhẹ nhàng hôm nay.' },
    },
    'act:이겼다': {
      en: { lbl: 'Won / First Place', desc: 'winning a competition or race, signaling effort recognized and pulling ahead', act: 'Finish an important challenge or deadline with confidence today.' },
      th: { lbl: 'ชนะ·ได้ที่ 1', desc: 'ชนะการแข่งขันหรือได้ที่หนึ่ง สื่อถึงความพยายามที่เห็นผลและก้าวข้ามคู่แข่ง', act: 'ปิดงานหรือเป้าหมายสำคัญที่ตั้งใจไว้ด้วยความมั่นใจวันนี้' },
      vi: { lbl: 'Chiến thắng·Hạng nhất', desc: 'giành thắng lợi hoặc về nhất trong thi đấu, báo hiệu nỗ lực được đền đáp', act: 'Tự tin hoàn tất mục tiêu hoặc hạn chót quan trọng ngay hôm nay.' },
    },
  };

  const ASK_KIND_Q = {
    act: { en: 'What happened in the dream?', th: 'ในฝันเกิดอะไรขึ้น?', vi: 'Điều gì đã xảy ra trong mơ?' },
    size: { en: 'How big or how many?', th: 'ขนาดหรือจำนวนเป็นอย่างไร?', vi: 'Kích thước hoặc số lượng thế nào?' },
    color: { en: 'What color stood out?', th: 'เห็นเป็นสีอะไรเด่นชัด?', vi: 'Màu sắc nào nổi bật?' },
    mood: { en: 'How did you feel?', th: 'ความรู้สึกในฝันเป็นอย่างไร?', vi: 'Cảm giác của bạn lúc đó thế nào?' },
    look: { en: 'What did it look like?', th: 'ลักษณะที่เห็นเป็นอย่างไร?', vi: 'Hình dáng lúc đó ra sao?' },
    who: { en: 'Who was involved?', th: 'เกี่ยวข้องกับใคร?', vi: 'Liên quan đến ai?' },
    type: { en: 'Which type was closer?', th: 'เป็นแบบไหนมากที่สุด?', vi: 'Thuộc dạng nào hơn?' },
  };

  const ASK_OPT_I18N = {
    '물었다': { en: 'Bit me', th: 'กัด', vi: 'Cắn' },
    '피났다': { en: 'Bled', th: 'เลือดออก', vi: 'Chảy máu' },
    '감쌌다': { en: 'Coiled / Wrapped', th: 'รัด·โอบ', vi: 'Quấn quanh' },
    '들어왔다': { en: 'Came inside', th: 'เข้ามาข้างใน', vi: 'Đi vào trong' },
    '쫓아왔다': { en: 'Chased me', th: 'ไล่ตาม', vi: 'Đuổi theo' },
    '죽였다': { en: 'Killed / Overcame', th: 'กำจัด', vi: 'Hạ gục' },
    '도망쳤다': { en: 'Ran away', th: 'หนีไป', vi: 'Chạy mất' },
    '큼': { en: 'Very huge', th: 'ใหญ่มาก', vi: 'Rất to' },
    '많음': { en: 'Many / Swarming', th: 'จำนวนมาก', vi: 'Rất nhiều' },
    '노랑': { en: 'Yellow / Gold', th: 'เหลือง·ทอง', vi: 'Vàng' },
    '흰색': { en: 'White', th: 'ขาว', vi: 'Trắng' },
    '검정': { en: 'Black', th: 'ดำ', vi: 'Đen' },
    '초록': { en: 'Green', th: 'เขียว', vi: 'Xanh lá' },
    '무서움': { en: 'Scared', th: 'กลัว', vi: 'Sợ hãi' },
    '날았다': { en: 'Flew', th: 'บิน', vi: 'Bay lên' },
    '안겼다': { en: 'Hugged / Held', th: 'โผเข้ากอด', vi: 'Sà vào lòng' },
    '받았다': { en: 'Received', th: 'ได้รับ', vi: 'Nhận được' },
    '먹었다': { en: 'Ate', th: 'กิน', vi: 'Ăn' },
    '달렸다': { en: 'Ran fast', th: 'วิ่งเร็ว', vi: 'Chạy nhanh' },
    '구더기': { en: 'Larvae', th: 'หนอน', vi: 'Giòi·Ấu trùng' },
    '해충': { en: 'Pests', th: 'แมลงรบกวน', vi: 'Sâu bọ' },
    '임신': { en: 'Pregnant', th: 'ตั้งครรภ์', vi: 'Mang thai' },
    '낳았다': { en: 'Gave birth', th: 'คลอดลูก', vi: 'Sinh nở' },
    '잘랐다': { en: 'Cut clean', th: 'ตัดผม', vi: 'Cắt gọn' },
    '놓쳤다': { en: 'Missed / Failed', th: 'พลาด·สอบตก', vi: 'Lỡ·Trượt' },
    '탔다': { en: 'Climbed / Rode', th: 'ปีนขึ้น·โดยสาร', vi: 'Leo lên·Đi qua' },
    '힘듦': { en: 'Exhausted / Stuck', th: 'เหนื่อย·อึดอัด', vi: 'Mệt mỏi·Bị đè' },
    '묻었다': { en: 'Got stained', th: 'เปื้อน', vi: 'Bị dính' },
    '웃음': { en: 'Smiling', th: 'ยิ้ม', vi: 'Mỉm cười' },
    '화남': { en: 'Angry', th: 'โกรธ·ดุ', vi: 'Giận dữ' },
    '선물': { en: 'Gave gift', th: 'ให้ของ', vi: 'Tặng quà' },
    '싸웠다': { en: 'Fought', th: 'ต่อสู้', vi: 'Đánh nhau' },
    '일했다': { en: 'Worked', th: 'ทำงาน', vi: 'Làm việc' },
    '잃었다': { en: 'Lost it', th: 'ทำหาย', vi: 'Đánh mất' },
    '빠졌다': { en: 'Fell in', th: 'ตกลงไป', vi: 'Rơi vào' },
    '편안': { en: 'Calm / Peaceful', th: 'สงบสบายใจ', vi: 'Bình yên' },
    '씻었다': { en: 'Washed clean', th: 'ล้างสะอาด', vi: 'Rửa sạch' },
    '쌌다': { en: 'Relieved', th: 'ปลดปล่อย', vi: 'Giải tỏa' },
    '맑음': { en: 'Clear / Bright', th: 'ใสสว่าง', vi: 'Trong sáng' },
    '흐림': { en: 'Murky / Cloudy', th: 'ขุ่นมัว', vi: 'Đục mờ' },
    '껐다': { en: 'Put out fire', th: 'ดับไฟ', vi: 'Dập tắt' },
    '연기만': { en: 'Only smoke', th: 'มีแต่ควัน', vi: 'Chỉ có khói' },
    '내가': { en: 'Myself', th: 'ตัวเอง', vi: 'Chính mình' },
    '가족': { en: 'Family', th: 'ครอบครัว', vi: 'Gia đình' },
    '모르는사람': { en: 'Stranger', th: 'คนแปลกหน้า', vi: 'Người lạ' },
    '좋음': { en: 'Happy / Good', th: 'ดี·มีความสุข', vi: 'Vui vẻ' },
    '잡았다': { en: 'Caught it', th: 'จับได้', vi: 'Bắt được' },
    '슬픔': { en: 'Sad', th: 'เศร้า', vi: 'Buồn bã' },
    '이겼다': { en: 'Won', th: 'ชนะ', vi: 'Thắng' },
    '싫음': { en: 'Disliked', th: 'ไม่ชอบ', vi: 'Khó chịu' },
    '주웠다': { en: 'Picked up', th: 'เก็บได้', vi: 'Nhặt được' },
    '탔다': { en: 'Boarded / Rode', th: 'ขึ้นโดยสาร', vi: 'Lên xe / Đi' },
    '놓쳤다': { en: 'Missed it', th: 'พลาดไปไม่ทัน', vi: 'Bỏ lỡ' },
    '힘듦': { en: 'Exhausted / Heavy', th: 'เหนื่อย·อึดอัด', vi: 'Mệt mỏi' },
  };

  function getSymName(ko, lang) {
    if (!ko) return '';
    if (lang === 'ko') return ko;
    return (SYM_I18N[ko] && SYM_I18N[ko][lang]) || ko;
  }

  function getSymEssence(ko, lang) {
    if (!ko) return '';
    const entry = SYM_I18N[ko];
    return (entry && entry.essence && entry.essence[lang]) || '';
  }

  function getCatLabel(catId, lang) {
    return (CAT_I18N[catId] && CAT_I18N[catId][lang]) || catId;
  }

  function getCatDesc(catId, lang) {
    return (CAT_DESC_I18N[catId] && CAT_DESC_I18N[catId][lang]) || '';
  }

  function translatePieceLabel(symKo, piece, lang) {
    if (!piece) return '';
    if (lang === 'ko') return piece.label;
    const exactKey = symKo + '::' + piece.label;
    const exact = EXACT_PIECES_I18N[exactKey] && EXACT_PIECES_I18N[exactKey][lang];
    if (exact) return exact.label;
    const entries = Object.entries(piece.when || {});
    const primaryEntry = entries[entries.length - 1] || entries[0];
    const wKey = primaryEntry ? (primaryEntry[0] + ':' + primaryEntry[1]) : '';
    const wTr = wKey && WHEN_I18N[wKey] && WHEN_I18N[wKey][lang];
    return wTr ? wTr.lbl : getSymName(symKo, lang);
  }

  const PART_I18N = {
    '발': { en: { name: 'feet', core: 'the strength to move forward' }, th: { name: 'เท้า', core: 'แรงก้าวไปข้างหน้า' }, vi: { name: 'bàn chân', core: 'sức bước tới' } },
    '손': { en: { name: 'hands', core: 'your means of work' }, th: { name: 'มือ', core: 'เครื่องมือทำมาหากิน' }, vi: { name: 'bàn tay', core: 'phương tiện làm việc' } },
    '얼굴': { en: { name: 'a face', core: 'reputation' }, th: { name: 'ใบหน้า', core: 'หน้าตาและชื่อเสียง' }, vi: { name: 'khuôn mặt', core: 'thể diện' } },
  };

  function plainName(symKo, lang, bodyPart, text) {
    if (symKo === '손·발·얼굴' && bodyPart && PART_I18N[bodyPart]) return PART_I18N[bodyPart][lang].name;
    const names = getSymName(symKo, lang).split(/\s*\/\s*/), low = String(text || '').toLowerCase();
    const first = names.find(n => n.length >= 3 && low.includes(n.toLowerCase())) || names[0];
    return (lang === 'th' || /^[A-Z]{2,}/.test(first)) ? first : (first[0] ? first[0].toLowerCase() + first.slice(1) : first);
  }

  function buildPieceTranslation(symKo, b, lang) {
    const sName = getSymName(symKo, lang);
    const sEss = getSymEssence(symKo, lang);
    const tTone = (TONE_I18N[lang] && TONE_I18N[lang][b.tone]) || b.tone;
    const pLabel = b.pieceLabel;
    const exactKey = pLabel ? (symKo + '::' + pLabel) : '';
    const exact = exactKey && EXACT_PIECES_I18N[exactKey] && EXACT_PIECES_I18N[exactKey][lang];
    if (exact) {
      const essNote = sEss ? (
        lang === 'en' ? (sName + ' traditionally reflects ' + sEss + '.') :
        lang === 'th' ? (sName + 'ตามตำราสื่อถึง' + sEss) :
        (sName + ' theo giải mộng tượng trưng cho ' + sEss + '.')
      ) : '';
      return {
        label: exact.label,
        oneLine: exact.one,
        bodyNote: essNote,
        detail: exact.one + (essNote ? ' ' + essNote : ''),
        action: exact.act || '',
      };
    }

    if (b.pieceWhen) {
      const entries = Object.entries(b.pieceWhen);
      const primaryEntry = entries[entries.length - 1] || entries[0];
      const wKey = primaryEntry ? (primaryEntry[0] + ':' + primaryEntry[1]) : '';
      const wTr = wKey && WHEN_I18N[wKey] && WHEN_I18N[wKey][lang];
      if (wTr) {
        const one = lang === 'en'
          ? (sName + ' ' + wTr.desc + ' carries ' + (/^[aeiou]/i.test(tTone) ? 'an ' : 'a ') + tTone.toLowerCase() + ' signal.')
          : lang === 'th'
            ? (sName + 'ในลักษณะ' + wTr.desc + ' เป็นสัญญาณ' + tTone)
            : (sName + ' khi ' + wTr.desc + ' mang tín hiệu ' + tTone + '.');
        const essNote = sEss ? (
          lang === 'en' ? (sName + ' traditionally reflects ' + sEss + '.') :
          lang === 'th' ? (sName + 'ตามตำราสื่อถึง' + sEss) :
          (sName + ' theo giải mộng tượng trưng cho ' + sEss + '.')
        ) : '';
        return {
          label: wTr.lbl,
          oneLine: one,
          bodyNote: essNote,
          detail: one + (essNote ? ' ' + essNote : ''),
          action: wTr.act || '',
        };
      }
    }

    const baseLbl = lang === 'en' ? 'Core Meaning' : lang === 'th' ? 'ความหมายหลัก' : 'Ý nghĩa gốc';
    const one = lang === 'en'
      ? ('“' + sName.split(/\s*\/\s*/)[0] + '” in a dream points to ' + sEss + '.')
      : lang === 'th'
        ? ('ฝันถึง' + plainName(symKo, lang) + 'สื่อถึง' + sEss)
        : ('Mơ thấy ' + plainName(symKo, lang) + ' tượng trưng cho ' + sEss + '.');
    return {
      label: baseLbl,
      oneLine: one,
      bodyNote: '',
      detail: one,
      action: '',
    };
  }

  function translateBreakdownCard(b, res, lang) {
    const tTone = (TONE_I18N[lang] && TONE_I18N[lang][b.tone]) || b.tone;
    const tArea = (AREA_I18N[lang] && AREA_I18N[lang][b.area]) || b.area;
    const sKo = b.symKo;
    const sName = sKo ? getSymName(sKo, lang) : '';
    const sEss = sKo ? getSymEssence(sKo, lang) : '';
    const pName = getSymName(res.primarySym, lang) || sName;

    if (b.key === 'sym:뱀' && res.arcType === 'hybrid_duality') {
      const hTr = HYBRIDS_I18N.human_snake[lang];
      const upTr = trWord(b.hybridUpper || '사람', lang);
      const loTr = trWord(b.hybridLower || '뱀', lang);
      return {
        ...b,
        kindLabel: hTr.kind,
        title: hTr.title + ' (' + upTr + ' + ' + loTr + ')',
        area: tArea,
        tone: tTone,
        oneLine: hTr.one,
        detail: hTr.detail,
        opposite: hTr.opp,
        action: hTr.act,
        branches: {
          '일·돈': lang === 'en' ? 'Signals sharp financial instincts, hidden gains, or careful review of shared interests.' : lang === 'th' ? 'สัญชาตญาณด้านผลประโยชน์หรือเรื่องการเงินที่ต้องดูเงื่อนไขให้รอบคอบ' : 'Nhạy bén với tài lộc, lợi ích thực tế hoặc điều khoản cần rà soát.',
          '사람': lang === 'en' ? 'Highlights unspoken tension, charm, or jealousy needing calm communication.' : lang === 'th' ? 'ความตึงเครียดเล็กๆ หรือเสน่ห์และแรงหึงหวงในความสัมพันธ์ใกล้ตัว' : 'Sự căng thẳng ngầm, sức hút hoặc ghen tuông cần trao đổi nhẹ nhàng.',
          '몸·마음': lang === 'en' ? 'Inner alertness sensing something beneath appearances.' : lang === 'th' ? 'ความรู้สึกไวต่อสิ่งผิดปกติที่ซ่อนอยู่ใต้พื้นผิว' : 'Trực giác cảnh báo sớm về điều chưa bộc lộ rõ.',
        },
      };
    }

    if (b.key && b.key.startsWith('hybrid:')) {
      const hid = b.hybridId || b.key.slice(7);
      const hTr = (HYBRIDS_I18N[hid] && HYBRIDS_I18N[hid][lang]) || HYBRIDS_I18N.human_animal[lang];
      const extra = (b.hybridUpper && b.hybridLower) ? (' (' + trWord(b.hybridUpper, lang) + ' + ' + trWord(b.hybridLower, lang) + ')') : '';
      return {
        ...b,
        kindLabel: hTr.kind,
        title: hTr.title + extra,
        area: tArea,
        tone: tTone,
        oneLine: hTr.one,
        detail: hTr.detail,
        opposite: hTr.opp,
        action: hTr.act,
      };
    }

    if (b.key && b.key.startsWith('arc:')) {
      const targetName = (res.parsed && res.parsed.places && res.parsed.places.includes('집'))
        ? (lang === 'en' ? 'your home' : lang === 'th' ? 'บ้านของคุณ' : 'ngôi nhà của bạn')
        : (lang === 'en' ? 'your base' : lang === 'th' ? 'ฐานชีวิต' : 'nền tảng sống');
      const arcMap = {
        en: {
          'arc:rescue': { k: 'Narrative Shift · Rescue', t: pName + ' Protects & Grounds You', one: 'A sudden fall ending in gentle protection signals crisis turning into strong support.', act: 'Accept kind help and wise advice gracefully today.' },
          'arc:destroy': { k: 'Narrative Shift · Collision', t: pName + ' Breaks ' + targetName, one: 'Even a strong symbol smashing your home warns against reckless pressure or conflict.', opp: 'If breaking an old decaying place, it can also signify tearing down outdated structures to rebuild.', act: 'Pause risky spending and guard stability at home and work first.' },
          'arc:entry': { k: 'Narrative Harmony · Huimong', t: pName + ' Enters Smoothly in Joy', one: 'A strong omen entering peacefully marks blessings rooting cleanly into ' + targetName + '.' },
          'arc:shadow': { k: 'Core Verdict · Unconfirmed Shadow', t: 'Huge Shadow Passing Untouched', one: 'Seeing only a passing shadow without touching or catching it is not a confirmed lucky omen, but an alert toward an unseen big variable.', opp: 'If the shadow passed calmly without heavy fear, it can hint that a large opportunity is still taking shape nearby.', act: 'Verify facts before acting on big unconfirmed offers or rumors today.' },
        },
        th: {
          'arc:rescue': { k: 'จุดพลิกผัน · ได้รับการคุ้มครอง', t: pName + ' ประคองไว้ได้อย่างปลอดภัย', one: 'วิกฤตตกจากที่สูงที่จบลงอย่างอบอุ่น หมายถึงผู้ใหญ่หรือโอกาสดีเข้ามาช่วยทันเวลา', act: 'น้อมรับคำแนะนำและความช่วยเหลือจากคนรอบข้างด้วยความขอบคุณ' },
          'arc:destroy': { k: 'จุดพลิกผัน · ปะทะทำลาย', t: pName + ' ทำลาย' + targetName, one: 'แม้เป็นสัตว์มงคลแต่การพังบ้านคือคำเตือนให้ระวังแรงกดดันและความขัดแย้ง', opp: 'หากเป็นการพังสถานที่เก่าผุพัง อาจหมายถึงการรื้อระบบเก่าเพื่อสร้างใหม่', act: 'ชะลอเรื่องเสี่ยงและดูแลความสงบในบ้านกับงานเป็นอันดับแรก' },
          'arc:entry': { k: 'ความกลมกลืน · ฮีมง', t: pName + ' เข้ามาอย่างราบรื่น', one: 'พลังดีเข้ามาใน' + targetName + 'โดยไม่กระทบกระทั่ง หมายถึงโชคลาภตั้งมั่น' },
          'arc:shadow': { k: 'คำตัดสินหลัก · ยังไม่ชัดเจน', t: 'เงาขนาดใหญ่ที่ผ่านไปโดยไม่ได้สัมผัส', one: 'การเห็นเพียงเงาผ่านไปโดยไม่ได้จับหรือยืนยันตัวตน ไม่ใช่ฝันดีแบบฟันธง แต่เป็นสัญญาณเตือนให้ระวังตัวแปรใหญ่ที่ยังไม่เปิดเผย', opp: 'หากไม่รู้สึกหวาดกลัวมาก อาจหมายถึงโอกาสขนาดใหญ่ที่กำลังก่อตัวอยู่ใกล้ๆ', act: 'ตรวจสอบข้อเท็จจริงให้ชัดเจนก่อนตัดสินใจในข้อเสนอใหญ่ที่ยังไม่แน่นอน' },
        },
        vi: {
          'arc:rescue': { k: 'Chuyển mạch · Cứu giúp', t: pName + ' Che Chở & Đón Đỡ', one: 'Cơn nguy hiểm kết thúc êm ấm báo hiệu quý nhân kịp thời nâng đỡ.', act: 'Đón nhận sự giúp đỡ và lời khuyên chân thành hôm nay.' },
          'arc:destroy': { k: 'Chuyển mạch · Xung đột', t: pName + ' Phá Vỡ ' + targetName, one: 'Biểu tượng mạnh phá nhà là lời cảnh báo dừng bước đi quá sức.', opp: 'Nếu phá nơi đã cũ nát, cũng có thể là phá bỏ khuôn khổ cũ để làm lại.', act: 'Dừng quyết định rủi ro và bảo vệ sự ổn định trong nhà trước tiên.' },
          'arc:entry': { k: 'Hòa hợp · Hỷ Mộng', t: pName + ' Vào Nhà Thuận Hòa', one: 'Khí lành điềm đạm bước vào mang phúc lộc bén rễ vững vàng.' },
          'arc:shadow': { k: 'Phán đoán cốt lõi · Chưa xác thực', t: 'Bóng Lớn Lướt Qua Không Chạm Tới', one: 'Chỉ thấy chiếc bóng lướt qua mà không chạm hay bắt được không phải đại cát chắc chắn, mà là tín hiệu cảnh giác trước biến số lớn còn ẩn khuất.', opp: 'Nếu bóng lướt qua êm ả ít sợ hãi, đây cũng có thể là cơ hội lớn đang dần hình thành.', act: 'Xác minh rõ thông tin trước khi lao vào lời mời hay tin đồn lớn hôm nay.' },
        },
      };
      const hitArc = arcMap[lang] && arcMap[lang][b.key];
      if (hitArc) {
        return {
          ...b,
          kindLabel: hitArc.k,
          title: hitArc.t,
          area: tArea,
          tone: tTone,
          oneLine: hitArc.one,
          detail: hitArc.one,
          opposite: hitArc.opp || '',
          action: hitArc.act || '',
        };
      }
    }

    if (b.key && b.key.startsWith('place:')) {
      const pid = b.key.slice(6);
      const hasLover = res.parsed && res.parsed.persons && res.parsed.persons.includes('연인');
      const entry = PLACES_I18N[pid] && PLACES_I18N[pid][lang];
      const title = entry ? ((pid === '부엌' && hasLover && entry.partnerTitle) ? entry.partnerTitle : entry.title) : (lang === 'en' ? 'Dream Setting' : lang === 'th' ? 'สถานที่ในฝัน' : 'Bối cảnh');
      const pieceTr = (b.pieceLabel && b.overlapSym) ? buildPieceTranslation(b.overlapSym, b, lang) : null;
      const line = pieceTr ? pieceTr.oneLine : (entry ? entry.one : '');
      const detail = entry ? (pieceTr ? (pieceTr.oneLine + ' ' + entry.detail) : entry.detail) : line;
      return {
        ...b,
        kindLabel: lang === 'en' ? 'Setting' : lang === 'th' ? 'สถานที่' : 'Bối cảnh',
        title,
        area: tArea,
        tone: tTone,
        oneLine: line,
        detail,
        opposite: entry ? (entry.opp || '') : '',
        action: pieceTr ? pieceTr.action : '',
      };
    }

    if (b.key && b.key.startsWith('person:')) {
      const perId = b.key.slice(7);
      const entry = PERSONS_I18N[perId] && PERSONS_I18N[perId][lang];
      const pieceTr = (b.pieceLabel && b.overlapSym) ? buildPieceTranslation(b.overlapSym, b, lang) : null;
      const title = entry ? entry.title : (lang === 'en' ? 'Person' : lang === 'th' ? 'บุคคล' : 'Nhân vật');
      const one = pieceTr ? pieceTr.oneLine : (entry ? entry.one : '');
      const detail = entry ? (pieceTr ? (pieceTr.oneLine + ' ' + entry.one) : entry.one) : one;
      return {
        ...b,
        kindLabel: lang === 'en' ? 'Person' : lang === 'th' ? 'บุคคล' : 'Nhân vật',
        title,
        area: tArea,
        tone: tTone,
        oneLine: one,
        detail,
        opposite: '',
        action: (pieceTr && pieceTr.action) || (entry ? entry.act : ''),
      };
    }

    if (b.key && b.key.startsWith('nar:')) {
      const nid = b.key.slice(4);
      const entry = NARRATIVES_I18N[nid] && NARRATIVES_I18N[nid][lang];
      if (entry) {
        return {
          ...b,
          kindLabel: entry.kind,
          title: entry.title,
          area: tArea,
          tone: tTone,
          oneLine: (b.withMoney && entry.oneMoney) || entry.one,
          detail: ((b.withMoney && entry.oneMoney) || entry.one) + ' ' + entry.detail,
          opposite: entry.opp || '',
          action: entry.act || '',
        };
      }
    }

    if (sKo) {
      const rawCat = b.rawCat || (b.kindLabel || '').split(' · ')[1] || '';
      const catTr = rawCat ? getCatLabel(rawCat, lang) : '';
      const rolePrefix = b.key === ('sym:' + res.primarySym)
        ? (lang === 'en' ? 'Primary Symbol' : lang === 'th' ? 'สัญลักษณ์หลัก' : 'Biểu tượng chính')
        : (b.isBgRole
          ? (lang === 'en' ? 'Opening Backdrop' : lang === 'th' ? 'ฉากนำเรื่อง' : 'Bối cảnh mở đầu')
          : (lang === 'en' ? 'Dream Symbol' : lang === 'th' ? 'สัญลักษณ์ในฝัน' : 'Biểu tượng phụ'));

      if (b.isBgRole && sKo === '추락·떨어짐' && res.arcType === 'reversal_blessing') {
        const bgOne = lang === 'en'
          ? ('Falling at the start is merely the backdrop highlighting the rescue by ' + pName + '.')
          : lang === 'th'
            ? ('ฉากตกจากที่สูงตอนต้นเป็นเพียงฉากนำ เพื่อขับเน้นการช่วยเหลือจาก ' + pName)
            : ('Cảnh rơi lúc đầu chỉ là nền mở để tôn lên sự che chở từ ' + pName + '.');
        return {
          ...b,
          kindLabel: rolePrefix + (catTr ? ' · ' + catTr : ''),
          title: lang === 'en' ? 'Falling (Opening Backdrop)' : lang === 'th' ? 'ร่วงหล่น (ฉากนำเรื่อง)' : 'Cảnh rơi (Nền mở đầu)',
          area: tArea,
          tone: tTone,
          oneLine: bgOne,
          detail: bgOne,
          opposite: '',
          action: '',
          branches: b.branches ? {
            '일·돈': lang === 'en' ? 'Temporary pressure before solid support arrives.' : lang === 'th' ? 'แรงกดดันชั่วคราวก่อนได้รับความช่วยเหลือ' : 'Áp lực tạm thời trước khi được trợ giúp.',
            '사람': lang === 'en' ? 'Feeling overwhelmed by expectations turns into relief.' : lang === 'th' ? 'ความกังวลต่อความคาดหวังคลี่คลายลง' : 'Nỗi lo áp lực kỳ vọng được xoa dịu.',
            '몸·마음': lang === 'en' ? 'Daytime tension releasing safely during sleep.' : lang === 'th' ? 'ความตึงเครียดระหว่างวันได้ผ่อนคลายลง' : 'Căng thẳng ban ngày được giải tỏa an toàn.',
          } : null,
        };
      }

      if (res.arcType === 'collision_warning' && sKo === res.primarySym) {
        const colOne = lang === 'en'
          ? (sName + ' energy (' + sEss + ') erupting sharply into direct conflict.')
          : lang === 'th'
            ? ('พลังของ' + sName + ' (' + sEss + ') ปะทุขึ้นอย่างรุนแรงจนเกิดแรงปะทะ')
            : ('Khí thế của ' + sName + ' (' + sEss + ') bùng phát dữ dội gây xung đột.');
        return {
          ...b,
          kindLabel: rolePrefix + (catTr ? ' · ' + catTr : ''),
          title: sName + ' · ' + tTone,
          area: tArea,
          tone: tTone,
          oneLine: colOne,
          detail: colOne,
          opposite: '',
          action: '',
          branches: b.branches ? {
            '일·돈': lang === 'en' ? ('Connects to ' + sEss + ' in work and finances.') : lang === 'th' ? ('เชื่อมโยงกับ' + sEss + 'ด้านการงานและการเงิน') : ('Liên hệ tới ' + sEss + ' trong công việc và tài chính.'),
            '사람': lang === 'en' ? ('Reflects strong pressure in relationships needing calm boundaries.') : lang === 'th' ? ('สะท้อนแรงกดดันในความสัมพันธ์ที่ต้องรักษาระยะ') : ('Phản ánh áp lực quan hệ cần giữ ranh giới bình tĩnh.'),
            '몸·마음': lang === 'en' ? ('High tension calling for rest and cooling down.') : lang === 'th' ? ('ความตึงเครียดสูงที่ควรพักผ่อนให้สงบลง') : ('Căng thẳng cao độ cần được hạ nhiệt và nghỉ ngơi.'),
          } : null,
        };
      }

      const pt = buildPieceTranslation(sKo, b, lang);
      if (b.isUncertainCand) {
        const candRole = lang === 'en' ? 'Unconfirmed Candidate' : lang === 'th' ? 'ตัวเลือกที่คาดเดา' : 'Khả năng phỏng đoán';
        const candTitle = lang === 'en' ? (sName + ' (Unconfirmed)') : lang === 'th' ? (sName + ' (ยังไม่ยืนยัน)') : (sName + ' (Phỏng đoán)');
        const candLine = lang === 'en'
          ? ('One unconfirmed possibility for the shadow. If it truly were ' + sName + ': ' + pt.oneLine)
          : lang === 'th'
            ? ('หนึ่งในความเป็นไปได้ที่ยังไม่ชัดเจน หากเงาดังกล่าวคือ' + sName + 'จริง: ' + pt.oneLine)
            : ('Một khả năng chưa xác thực của chiếc bóng. Nếu đúng là ' + sName + ': ' + pt.oneLine);
        return {
          ...b,
          kindLabel: candRole + (catTr ? ' · ' + catTr : ''),
          title: candTitle,
          area: tArea,
          tone: tTone,
          oneLine: candLine,
          detail: candLine,
          opposite: '',
          action: '',
          branches: null,
        };
      }
      const radPrefix = b.hasRadiance
        ? (lang === 'en' ? 'Golden / Radiant ' : lang === 'th' ? 'สีทองสว่าง · ' : 'Ánh vàng · ')
        : '';
      const branches = b.branches ? {
        '일·돈': lang === 'en' ? ('Connects to ' + sEss + ' in work and finances.') : lang === 'th' ? ('เชื่อมโยงกับ' + sEss + 'ด้านการงานและการเงิน') : ('Liên hệ tới ' + sEss + ' trong công việc và tài chính.'),
        '사람': lang === 'en' ? ('Reflects how ' + sName + ' influences close relationships and trust.') : lang === 'th' ? ('สะท้อนบทบาทของ' + sName + 'ต่อความสัมพันธ์รอบข้าง') : ('Phản ánh ảnh hưởng của ' + sName + ' trong quan hệ gần gũi.'),
        '몸·마음': lang === 'en' ? ('Mirrors your current mental energy and rest balance.') : lang === 'th' ? ('สะท้อนสมดุลพลังใจและการพักผ่อนช่วงนี้') : ('Soi chiếu trạng thái tinh thần và nhu cầu nghỉ ngơi.'),
      } : null;

      return {
        ...b,
        kindLabel: rolePrefix + (catTr ? ' · ' + catTr : ''),
        title: radPrefix + sName + ' · ' + pt.label,
        area: tArea,
        tone: tTone,
        oneLine: pt.oneLine,
        bodyNote: pt.bodyNote || '',
        detail: pt.detail,
        opposite: '',
        action: b.isBgRole ? '' : pt.action,
        branches,
      };
    }

    return {
      ...b,
      kindLabel: lang === 'en' ? 'Scene Detail' : lang === 'th' ? 'รายละเอียดฉาก' : 'Chi tiết giấc mơ',
      title: pName || UI[lang].brandName,
      area: tArea,
      tone: tTone,
      oneLine: '',
      detail: '',
      opposite: '',
      action: '',
    };
  }

  function translateCombo(res, cards, lang) {
    const c = res.combo;
    const byKey = key => cards.find(b => b.key === key);
    const head = card => {
      if (card.key.indexOf('nar:') === 0) {
        const entry = NARRATIVES_I18N[card.key.slice(4)];
        return (entry && entry[lang] && entry[lang].core) || '';
      }
      if (card.symKo === '손·발·얼굴' && c.bodyPart) return PART_I18N[c.bodyPart][lang].core;
      const ess = getSymEssence(card.symKo, lang);
      return lang === 'th' ? ess.split(/\s+/)[0] : ess.split(lang === 'en' ? /,|\s+(?:and|or|alongside)\s+/ : /,|\s+(?:và|hoặc|hay)\s+/)[0].trim();
    };
    const means = symKo => {
      const name = plainName(symKo, lang, c.bodyPart, res.parsed && res.parsed.text), ess = getSymEssence(symKo, lang);
      return lang === 'en' ? ('“' + name[0].toUpperCase() + name.slice(1) + '” in a dream points to ' + ess + '.')
        : lang === 'th' ? ('ฝันถึง' + name + 'สื่อถึง' + ess)
        : ('Mơ thấy ' + name + ' tượng trưng cho ' + ess + '.');
    };
    const a = head(byKey('sym:' + res.primarySym) || cards[0]);
    const partner = byKey(c.partnerKey);
    const p = partner ? head(partner) : '';
    if (!a) return null;
    const w = c.warnKey && byKey(c.warnKey) ? head(byKey(c.warnKey)) : '';
    let lead;
    if (c.kind === 'turn') {
      lead = lang === 'en' ? ('There are signs of ' + a + ', but ' + (c.looseEnd ? 'fix the loose end first.' : w ? 'check on ' + w + ' first.' : 'something needs your attention first.'))
        : lang === 'th' ? ('ฝันนี้มีแววเรื่อง' + a + ' แต่' + (c.looseEnd ? 'ควรเก็บจุดที่ยังไม่เรียบร้อยก่อน' : w ? 'ควรดูเรื่อง' + w + 'ให้ดีก่อน' : 'มีเรื่องที่ควรดูให้ดีก่อน'))
        : ('Giấc mơ này có dấu hiệu của ' + a + ', nhưng ' + (c.looseEnd ? 'hãy sửa chỗ còn sơ hở trước.' : w ? 'hãy để ý ' + w + ' trước.' : 'có việc cần để ý trước.'));
    } else {
      if (!p) return null;
      lead = lang === 'en' ? ('This dream ties ' + a + ' to ' + p + '.')
        : lang === 'th' ? ('ฝันนี้ผูกเรื่อง' + a + 'เข้ากับเรื่อง' + p)
        : ('Giấc mơ này gắn ' + a + ' với ' + p + '.');
    }
    const lines = [means(res.primarySym)]
      .concat(c.sceneKeys.map(k => (byKey(k) || {}).oneLine))
      .concat(c.plainKeys.map(k => { const b = byKey(k); return b ? means(b.symKo) : ''; }))
      .filter(Boolean);
    const kept = [];
    for (const ln of lines) {
      if (kept.length && (kept.join(' ').length + 1 + ln.length) > 340) continue;
      kept.push(ln);
    }
    const warn = c.kind === 'turn' && c.warnKey ? byKey(c.warnKey) : null;
    return { lead, body: kept.join(' '), summary: lead + ' ' + kept.join(' '), todayAction: warn && warn.action ? warn.action : '' };
  }

  function actionFromPiece(res, lang) {
    const ap = res.actionPiece;
    if (!ap) return '';
    return buildPieceTranslation(ap.symKo, { pieceLabel: ap.label, pieceWhen: ap.when, tone: ap.tone }, lang).action || '';
  }

  function translateTextPair(arcType, res, translatedBreakdown, lang) {
    const base = translateTextPairBase(arcType, res, translatedBreakdown, lang);
    if (arcType !== 'standard' || !translatedBreakdown.length) return base;
    const own = translatedBreakdown.find(x => x.action);
    const act = (own && own.action) || actionFromPiece(res, lang) || base.todayAction;
    const out = { ...base, todayAction: act };
    const combo = res.combo ? translateCombo(res, translatedBreakdown, lang) : null;
    if (!combo) return out;
    return { ...combo, todayAction: combo.todayAction || act };
  }

  function translateTextPairBase(arcType, res, translatedBreakdown, lang) {
    const pKo = res.primarySym || '';
    const pName = getSymName(pKo, lang) || (lang === 'en' ? 'key figure' : lang === 'th' ? 'สัญลักษณ์หลัก' : 'biểu tượng chính');
    const pEss = getSymEssence(pKo, lang);
    const parsed = res.parsed || { places: [], persons: [], hybrids: [], interactions: [], narratives: [], global: { act: [] }, moods: [], sym: [] };
    const hasKitchen = parsed.places.includes('부엌');
    const hasLover = parsed.persons.includes('연인');
    const hasIntimate = parsed.interactions.includes('intimate_third');
    const hasWork = parsed.narratives.includes('일함·살림') || (parsed.global.act || []).includes('일했다');
    const hasRoad = parsed.places.includes('길');
    const elInter = translateEnergy(res.energy, res.sixDreamKey, lang).elementInteraction;

    if (lang === 'en') {
      if (arcType === 'reversal_blessing') {
        const skyNote = (parsed.sym || []).includes('하늘·구름') ? ' The clear sky and clouds reinforce obstacles clearing ahead.' : '';
        return {
          lead: 'Landing safely in ' + pName + '\'s care turns a crisis into a major blessing.',
          body: 'Falling is only the opening backdrop; ' + pName + ' (' + pEss + ') signals heavy worries reversing into timely help.' + skyNote,
          summary: 'Landing safely in ' + pName + '\'s care turns a crisis into a major blessing. Falling is only the opening backdrop; ' + pName + ' (' + pEss + ') signals heavy worries reversing into timely help.' + skyNote,
          todayAction: 'Share one heavy worry with a trusted mentor today and accept help.',
        };
      }
      if (arcType === 'collision_warning') {
        const target = parsed.places.includes('집') ? 'your home' : 'your stability';
        return {
          lead: pName + ' smashing ' + target + ' is a sharp warning against collision.',
          body: 'Unlike a calm entry, intense external pressure (' + pEss + ') can clash with home peace or finances. ' + elInter,
          summary: pName + ' smashing ' + target + ' is a sharp warning against collision. Unlike a calm entry, intense external pressure (' + pEss + ') can clash with home peace or finances. ' + elInter,
          todayAction: 'Pause risky moves and heated talks today; protect your base first.',
        };
      }
      if (arcType === 'auspicious_entry') {
        const space = parsed.places.includes('집') ? 'your home' : (hasKitchen ? 'your household' : 'your life');
        return {
          lead: pName + ' entering ' + space + ' in joy is a strong auspicious omen.',
          body: 'Its bright energy (' + pEss + ') settles cleanly without friction. ' + elInter,
          summary: pName + ' entering ' + space + ' in joy is a strong auspicious omen. Its bright energy (' + pEss + ') settles cleanly without friction. ' + elInter,
          todayAction: 'Move forward today on an important plan or message you postponed.',
        };
      }
      if (arcType === 'hybrid_duality') {
        const space = (hasLover && hasKitchen) ? 'In your partner\'s kitchen, ' : (hasKitchen ? 'In the kitchen, ' : (hasLover ? 'Around your partner, ' : ''));
        if (parsed.hybrids[0] && parsed.hybrids[0].id === 'human_snake') {
          if (hasLover && hasIntimate) {
            return {
              lead: 'A snake in human form beside your partner signals mixed motives.',
              body: space + 'the Snake (' + pEss + ') reflects sensing temptation or unspoken calculation nearby. A calm tone can also hint at a material or relational shift.',
              summary: 'A snake in human form beside your partner signals mixed motives. ' + space + 'the Snake (' + pEss + ') reflects sensing temptation or unspoken calculation nearby. A calm tone can also hint at a material or relational shift.',
              todayAction: 'Gently check one unspoken boundary with your partner today.',
            };
          }
          return {
            lead: 'A human-snake hybrid highlights surface warmth with hidden calculation.',
            body: space + (hasWork ? 'quietly working, ' : '') + 'the core symbol is the Snake (' + pEss + '), showing familiarity paired with sharp real-world guard.',
            summary: 'A human-snake hybrid highlights surface warmth with hidden calculation. ' + space + (hasWork ? 'quietly working, ' : '') + 'the core symbol is the Snake (' + pEss + '), showing familiarity paired with sharp real-world guard.',
            todayAction: 'Clarify one daily habit or expectation calmly today.',
          };
        }
        const hCard = translatedBreakdown[0];
        return {
          lead: 'Two contrasting energies overlap in one dream figure.',
          body: space + (hCard ? hCard.detail : 'Mixed imagery highlights contrasting forces acting together.'),
          summary: 'Two contrasting energies overlap in one dream figure. ' + space + (hCard ? hCard.detail : 'Mixed imagery highlights contrasting forces acting together.'),
          todayAction: (hCard && hCard.action) || 'Write down one mixed feeling you brushed aside today.',
        };
      }
      if (arcType === 'breakthrough') {
        return {
          lead: 'Walking past unpleasant hurdles signals real grit to break through.',
          body: (hasRoad ? 'Along your path, ' : '') + 'annoying obstacles blocked the way, yet finishing the walk shows you can push through friction and finish.',
          summary: 'Walking past unpleasant hurdles signals real grit to break through. ' + (hasRoad ? 'Along your path, ' : '') + 'annoying obstacles blocked the way, yet finishing the walk shows you can push through friction and finish.',
          todayAction: 'Clear two small irritating tasks early this morning.',
        };
      }
      if (arcType === 'uncertain_shadow') {
        return {
          lead: 'A passing shadow is a caution signal, not a confirmed lucky omen.',
          body: 'You did not touch or catch it, so it could be either a big opportunity or an entangling burden. Hold your balance until the facts become clear.',
          summary: 'A passing shadow is a caution signal, not a confirmed lucky omen. You did not touch or catch it, so it could be either a big opportunity or an entangling burden. Hold your balance until the facts become clear.',
          todayAction: 'Verify the facts before jumping into vague offers or rumors today.',
        };
      }
      if (parsed.deceasedMeta && pKo === '조상') {
        const whoMap = { parent: 'your late parent', spouse: 'your late spouse', friend: 'your late friend', pet: 'your late pet', grandparent: 'your late grandparent', relative: 'your late loved one' };
        const whoEn = whoMap[parsed.deceasedMeta.role] || 'your late loved one';
        if (res.tone === '주의') {
          return {
            lead: 'A solemn or angry visit from ' + whoEn + ' warns of an overlooked issue.',
            body: 'Check unfinished household duties or overstretched plans before rushing ahead.',
            summary: 'A solemn or angry visit from ' + whoEn + ' warns of an overlooked issue. Check unfinished household duties or overstretched plans before rushing ahead.',
            todayAction: 'Settle one lingering household matter or promise calmly today.',
          };
        }
        if (res.tone === '길몽') {
          return {
            lead: 'Warm care or a gift from ' + whoEn + ' signals blessing and stability.',
            body: 'Along with remembrance, it encourages you to protect your daily rhythm and accept steady support.',
            summary: 'Warm care or a gift from ' + whoEn + ' signals blessing and stability. Along with remembrance, it encourages you to protect your daily rhythm and accept steady support.',
            todayAction: 'Enjoy a proper warm meal today and pause to honor warm memories.',
          };
        }
        return {
          lead: 'Seeing ' + whoEn + ' reflects remembrance and a cue to check your balance.',
          body: 'A bright, calm mood leans toward comfort and good news, while a heavy mood reminds you to rest and check your health.',
          summary: 'Seeing ' + whoEn + ' reflects remembrance and a cue to check your balance. A bright, calm mood leans toward comfort and good news, while a heavy mood reminds you to rest and check your health.',
          todayAction: 'Honor warm memories today and care gently for your rest.',
        };
      }
      if (arcType === 'loss_warning') {
        return {
          lead: 'A favorable ' + pName + ' chance may slip away at the finish.',
          body: 'Tighten loose follow-through so an almost-ready deal or promise does not escape.',
          summary: 'A favorable ' + pName + ' chance may slip away at the finish. Tighten loose follow-through so an almost-ready deal or promise does not escape.',
          todayAction: 'Double-check times and figures on one active commitment today.',
        };
      }
      if (translatedBreakdown.length) {
        const b0 = translatedBreakdown[0];
        const b1 = translatedBreakdown[1];
        const lcFirst = s => (s && !/^I(?:\s|'|$)/.test(s) && !/^[A-Z]{2,}/.test(s)) ? (s[0].toLowerCase() + s.slice(1)) : s;
        let body = (b1 && b1.oneLine && b1.oneLine !== b0.oneLine)
          ? ('Alongside this, ' + lcFirst(b1.oneLine))
          : (b0.bodyNote || '');
        if ((parsed.moods || []).includes('싫음') && pKo === '벌레') {
          body = (body ? body + ' ' : '') + 'Strong disgust highlights an urge to clear petty nuisances fast.';
        }
        const act = (translatedBreakdown.find(x => x.action)?.action) || 'Finish one small overdue task calmly today.';
        return { lead: b0.oneLine, body, summary: b0.oneLine + (body ? ' ' + body : ''), todayAction: act };
      }
      return {
        lead: 'No specific reading for this dream yet.',
        body: 'Pick the closest category below or add another detail and feeling from your dream.',
        summary: 'No specific reading for this dream yet. Pick the closest category below or add another detail and feeling from your dream.',
        todayAction: 'Pick one standout symbol or setting below.',
      };
    }

    if (lang === 'th') {
      if (arcType === 'reversal_blessing') {
        const skyNote = (parsed.sym || []).includes('하늘·구름') ? ' ท้องฟ้าโปร่งยังช่วยเสริมว่าอุปสรรคกำลังคลี่คลาย' : '';
        return {
          lead: 'การมี' + pName + 'ประคองไว้ช่วยพลิกวิกฤตเป็นมงคลใหญ่',
          body: 'ฉากตกเป็นเพียงจุดเริ่มต้น ส่วน' + pName + ' (' + pEss + ') สื่อว่าความกังวลจะเปลี่ยนเป็นความช่วยเหลือจากผู้ใหญ่' + skyNote,
          summary: 'การมี' + pName + 'ประคองไว้ช่วยพลิกวิกฤตเป็นมงคลใหญ่ ฉากตกเป็นเพียงจุดเริ่มต้น ส่วน' + pName + ' (' + pEss + ') สื่อว่าความกังวลจะเปลี่ยนเป็นความช่วยเหลือจากผู้ใหญ่' + skyNote,
          todayAction: 'ปรึกษาเรื่องที่หนักใจ 1 เรื่องกับคนที่ไว้ใจได้วันนี้',
        };
      }
      if (arcType === 'collision_warning') {
        const target = parsed.places.includes('집') ? 'บ้านและรากฐาน' : 'ความมั่นคง';
        return {
          lead: pName + 'ทำลาย' + target + 'เป็นสัญญาณเตือนการปะทะรุนแรง',
          body: 'แรงกดดันหรือการเร่งเปลี่ยนอย่างรุนแรง (' + pEss + ') อาจกระทบความสงบและฐานะ ' + elInter,
          summary: pName + 'ทำลาย' + target + 'เป็นสัญญาณเตือนการปะทะรุนแรง แรงกดดันหรือการเร่งเปลี่ยนอย่างรุนแรง (' + pEss + ') อาจกระทบความสงบและฐานะ ' + elInter,
          todayAction: 'หยุดการตัดสินใจเสี่ยงและดูแลความปลอดภัยในบ้านก่อนวันนี้',
        };
      }
      if (arcType === 'auspicious_entry') {
        const space = parsed.places.includes('집') ? 'บ้าน' : (hasKitchen ? 'ครัวเรือน' : 'ชีวิต');
        return {
          lead: pName + 'เข้ามาใน' + space + 'อย่างมีความสุขคือฝันมงคลใหญ่',
          body: 'พลังดีด้าน' + pEss + 'กำลังหยั่งรากในชีวิตจริงอย่างราบรื่น ' + elInter,
          summary: pName + 'เข้ามาใน' + space + 'อย่างมีความสุขคือฝันมงคลใหญ่ พลังดีด้าน' + pEss + 'กำลังหยั่งรากในชีวิตจริงอย่างราบรื่น ' + elInter,
          todayAction: 'รีบเดินหน้าเรื่องสำคัญหรือข่าวดีที่วางแผนไว้ตั้งแต่วันนี้',
        };
      }
      if (arcType === 'hybrid_duality') {
        const space = (hasLover && hasKitchen) ? 'ในห้องครัวบ้านแฟน ' : (hasKitchen ? 'ในห้องครัว ' : (hasLover ? 'ในฉากที่เกี่ยวกับคนรัก ' : ''));
        if (parsed.hybrids[0] && parsed.hybrids[0].id === 'human_snake') {
          if (hasLover && hasIntimate) {
            return {
              lead: 'งูจำแลงร่างคนคุยกับคนรักเป็นสัญญาณสองด้านที่ควรสังเกต',
              body: space + 'งู (' + pEss + ') สะท้อนแรงดึงดูดหรือเงื่อนไขที่ซ่อนอยู่ใกล้ตัว หากบรรยากาศสงบอาจสื่อถึงตัวแปรด้านทรัพย์หรือความสัมพันธ์ใหม่',
              summary: 'งูจำแลงร่างคนคุยกับคนรักเป็นสัญญาณสองด้านที่ควรสังเกต ' + space + 'งู (' + pEss + ') สะท้อนแรงดึงดูดหรือเงื่อนไขที่ซ่อนอยู่ใกล้ตัว หากบรรยากาศสงบอาจสื่อถึงตัวแปรด้านทรัพย์หรือความสัมพันธ์ใหม่',
              todayAction: 'พูดคุยกับคนรักอย่างนุ่มนวลถึงเรื่องเล็กๆ ที่ค้างคาใจวันนี้',
            };
          }
          return {
            lead: 'ร่างครึ่งคนครึ่งงูสื่อถึงความคุ้นเคยภายนอกกับเงื่อนไขที่ซ่อนอยู่',
            body: space + (hasWork ? 'ขณะที่กำลังทำงาน ' : '') + 'จุดศูนย์กลางอยู่ที่งู (' + pEss + ') ซึ่งรวมทั้งความใกล้ชิดและความระแวดระวังไว้ด้วยกัน',
            summary: 'ร่างครึ่งคนครึ่งงูสื่อถึงความคุ้นเคยภายนอกกับเงื่อนไขที่ซ่อนอยู่ ' + space + (hasWork ? 'ขณะที่กำลังทำงาน ' : '') + 'จุดศูนย์กลางอยู่ที่งู (' + pEss + ') ซึ่งรวมทั้งความใกล้ชิดและความระแวดระวังไว้ด้วยกัน',
            todayAction: 'ตรวจสอบข้อตกลงหรือความคาดหวังกับคนใกล้ชิดอย่างใจเย็นวันนี้',
          };
        }
        const hCard = translatedBreakdown[0];
        return {
          lead: 'ภาพสัญลักษณ์ผสมสะท้อนแรงผลักดันสองด้านที่ทำงานพร้อมกัน',
          body: space + (hCard ? hCard.detail : 'สะท้อนความรู้สึกสองขั้วที่ทับซ้อนอยู่ในสถานการณ์เดียวกัน'),
          summary: 'ภาพสัญลักษณ์ผสมสะท้อนแรงผลักดันสองด้านที่ทำงานพร้อมกัน ' + space + (hCard ? hCard.detail : 'สะท้อนความรู้สึกสองขั้วที่ทับซ้อนอยู่ในสถานการณ์เดียวกัน'),
          todayAction: (hCard && hCard.action) || 'จดความรู้สึกที่ค้างคาใจไว้สั้นๆ เพื่อแยกแยะให้ชัดวันนี้',
        };
      }
      if (arcType === 'breakthrough') {
        return {
          lead: 'การเดินฝ่าสิ่งกีดขวางไปจนได้คือสัญญาณพลังใจที่จะผ่านพ้นอุปสรรค',
          body: (hasRoad ? 'บนเส้นทางที่เดินอยู่ ' : '') + 'แม้มีเรื่องจุกจิกกวนใจขวางหน้า แต่คุณมีแรงพอจะก้าวผ่านไปจนสำเร็จ',
          summary: 'การเดินฝ่าสิ่งกีดขวางไปจนได้คือสัญญาณพลังใจที่จะผ่านพ้นอุปสรรค ' + (hasRoad ? 'บนเส้นทางที่เดินอยู่ ' : '') + 'แม้มีเรื่องจุกจิกกวนใจขวางหน้า แต่คุณมีแรงพอจะก้าวผ่านไปจนสำเร็จ',
          todayAction: 'จัดการงานจุกจิกที่ค้างคา 2 อย่างให้จบตั้งแต่ช่วงเช้า',
        };
      }
      if (arcType === 'uncertain_shadow') {
        return {
          lead: 'เงาที่ผ่านไปโดยไม่ได้จับไม่ใช่ฝันดีฟันธง แต่เป็นสัญญาณให้ระวัง',
          body: 'เงานั้นอาจเป็นได้ทั้งโอกาสใหญ่หรือภาระที่พันธนาการ ควรประคองฐานเดิมและสังเกตจนกว่าข้อเท็จจริงจะชัด',
          summary: 'เงาที่ผ่านไปโดยไม่ได้จับไม่ใช่ฝันดีฟันธง แต่เป็นสัญญาณให้ระวัง เงานั้นอาจเป็นได้ทั้งโอกาสใหญ่หรือภาระที่พันธนาการ ควรประคองฐานเดิมและสังเกตจนกว่าข้อเท็จจริงจะชัด',
          todayAction: 'ตรวจสอบข้อเท็จจริงก่อนรีบรับข้อเสนอหรือข่าวลือที่ยังไม่ชัด',
        };
      }
      if (parsed.deceasedMeta && pKo === '조상') {
        if (res.tone === '주의') {
          return {
            lead: 'ผู้ล่วงลับทำหน้าเคร่งขรึมเตือนให้ตรวจเรื่องที่มองข้ามในบ้านหรือชีวิต',
            body: 'ควรทบทวนธุระที่ค้างคาหรือตารางงานที่ฝืนเกินกำลังก่อนรีบตัดสินใจ',
            summary: 'ผู้ล่วงลับทำหน้าเคร่งขรึมเตือนให้ตรวจเรื่องที่มองข้ามในบ้านหรือชีวิต ควรทบทวนธุระที่ค้างคาหรือตารางงานที่ฝืนเกินกำลังก่อนรีบตัดสินใจ',
            todayAction: 'สะสางธุระในบ้านหรือนัดหมายที่ค้างคาใจ 1 เรื่องวันนี้',
          };
        }
        if (res.tone === '길몽') {
          return {
            lead: 'ผู้ล่วงลับดูแลหรือมอบของให้เป็นนิมิตดีด้านความคุ้มครองและความอุดมสมบูรณ์',
            body: 'สะท้อนความคิดถึงพร้อมคำอวยพรให้ดูแลจังหวะชีวิตและสุขภาพให้มั่นคง',
            summary: 'ผู้ล่วงลับดูแลหรือมอบของให้เป็นนิมิตดีด้านความคุ้มครองและความอุดมสมบูรณ์ สะท้อนความคิดถึงพร้อมคำอวยพรให้ดูแลจังหวะชีวิตและสุขภาพให้มั่นคง',
            todayAction: 'ทานอาหารอุ่นๆ ให้ครบมื้อและระลึกถึงความทรงจำดีๆ วันนี้',
          };
        }
        return {
          lead: 'การฝันถึงผู้ล่วงลับสะท้อนความคิดถึงและเตือนให้ทบทวนสมดุลชีวิต',
          body: 'หากบรรยากาศสงบอบอุ่นถือเป็นพลังปลอบโยน แต่หากรู้สึกหนักใจควรพักผ่อนและดูแลสุขภาพ',
          summary: 'การฝันถึงผู้ล่วงลับสะท้อนความคิดถึงและเตือนให้ทบทวนสมดุลชีวิต หากบรรยากาศสงบอบอุ่นถือเป็นพลังปลอบโยน แต่หากรู้สึกหนักใจควรพักผ่อนและดูแลสุขภาพ',
          todayAction: 'นึกถึงความทรงจำดีๆ และดูแลมื้ออาหารกับการพักผ่อนให้เต็มที่',
        };
      }
      if (arcType === 'loss_warning') {
        return {
          lead: 'โอกาสดีของ' + pName + 'อาจหลุดมือหากปล่อยปละช่วงท้าย',
          body: 'ควรตรวจทวนข้อตกลงและรายละเอียดสำคัญให้รัดกุมก่อนปิดงาน',
          summary: 'โอกาสดีของ' + pName + 'อาจหลุดมือหากปล่อยปละช่วงท้าย ควรตรวจทวนข้อตกลงและรายละเอียดสำคัญให้รัดกุมก่อนปิดงาน',
          todayAction: 'ตรวจเช็กวันเวลาและตัวเลขของนัดหมายสำคัญอีกครั้งวันนี้',
        };
      }
      if (translatedBreakdown.length) {
        const b0 = translatedBreakdown[0];
        const b1 = translatedBreakdown[1];
        let body = (b1 && b1.oneLine && b1.oneLine !== b0.oneLine)
          ? ('นอกจากนี้ ' + b1.oneLine)
          : (b0.bodyNote || '');
        if ((parsed.moods || []).includes('싫음') && pKo === '벌레') {
          body = (body ? body + ' ' : '') + 'ความรู้สึกขยะแขยงชัดสื่อว่าคุณอยากสะสางเรื่องกวนใจโดยเร็ว';
        }
        const act = (translatedBreakdown.find(x => x.action)?.action) || 'เลือกสะสางงานที่ค้างไว้ 1 เรื่องให้เรียบร้อยวันนี้';
        return { lead: b0.oneLine, body, summary: b0.oneLine + (body ? ' ' + body : ''), todayAction: act };
      }
      return {
        lead: 'ยังไม่มีคำทำนายเฉพาะสำหรับความฝันนี้',
        body: 'ลองเลือกหมวดที่ใกล้เคียงด้านล่าง หรือพิมพ์รายละเอียดและความรู้สึกเพิ่มเติม',
        summary: 'ยังไม่มีคำทำนายเฉพาะสำหรับความฝันนี้ ลองเลือกหมวดที่ใกล้เคียงด้านล่าง หรือพิมพ์รายละเอียดและความรู้สึกเพิ่มเติม',
        todayAction: 'เลือกสัญลักษณ์หรือสถานที่ที่จำได้ชัดจากด้านล่าง',
      };
    }

    if (arcType === 'reversal_blessing') {
      const skyNote = (parsed.sym || []).includes('하늘·구름') ? ' Trời quang mây lành càng củng cố điềm tan trở ngại.' : '';
      return {
        lead: 'Được ' + pName + ' nâng đỡ ấm áp giúp chuyển nguy thành đại cát.',
        body: 'Cảnh rơi chỉ là nền mở đầu; ' + pName + ' (' + pEss + ') báo hiệu nỗi lo sắp đổi thành sự che chở của quý nhân.' + skyNote,
        summary: 'Được ' + pName + ' nâng đỡ ấm áp giúp chuyển nguy thành đại cát. Cảnh rơi chỉ là nền mở đầu; ' + pName + ' (' + pEss + ') báo hiệu nỗi lo sắp đổi thành sự che chở của quý nhân.' + skyNote,
        todayAction: 'Chia sẻ một nỗi lo với người đáng tin và đón nhận sự giúp đỡ hôm nay.',
      };
    }
    if (arcType === 'collision_warning') {
      const target = parsed.places.includes('집') ? 'ngôi nhà' : 'nền tảng hiện tại';
      return {
        lead: pName + ' đập phá ' + target + ' là cảnh báo va chạm mạnh.',
        body: 'Khác với điềm vào nhà bình an, áp lực lớn (' + pEss + ') dễ va chạm với gia đình và tài chính. ' + elInter,
        summary: pName + ' đập phá ' + target + ' là cảnh báo va chạm mạnh. Khác với điềm vào nhà bình an, áp lực lớn (' + pEss + ') dễ va chạm với gia đình và tài chính. ' + elInter,
        todayAction: 'Tạm dừng quyết định mạo hiểm và giữ an toàn trong nhà trước hôm nay.',
      };
    }
    if (arcType === 'auspicious_entry') {
      const space = parsed.places.includes('집') ? 'ngôi nhà' : (hasKitchen ? 'nếp nhà' : 'cuộc sống');
      return {
        lead: pName + ' vào ' + space + ' trong niềm vui là điềm đại cát.',
        body: 'Khí lành về ' + pEss + ' đang bén rễ thuận lợi vào đời thực. ' + elInter,
        summary: pName + ' vào ' + space + ' trong niềm vui là điềm đại cát. Khí lành về ' + pEss + ' đang bén rễ thuận lợi vào đời thực. ' + elInter,
        todayAction: 'Chủ động triển khai kế hoạch hay cuộc hẹn quan trọng hôm nay.',
      };
    }
    if (arcType === 'hybrid_duality') {
      const space = (hasLover && hasKitchen) ? 'Trong bếp nhà người yêu, ' : (hasKitchen ? 'Trong nhà bếp, ' : (hasLover ? 'Quanh người yêu, ' : ''));
      if (parsed.hybrids[0] && parsed.hybrids[0].id === 'human_snake') {
        if (hasLover && hasIntimate) {
          return {
            lead: 'Rắn mang hình người bên người yêu là tín hiệu hai mặt.',
            body: space + 'Rắn (' + pEss + ') phản ánh sức hút hoặc tính toán ẩn khuất gần đời sống chung. Không khí êm ả cũng có thể báo biến số tài lộc hay nhân duyên mới.',
            summary: 'Rắn mang hình người bên người yêu là tín hiệu hai mặt. ' + space + 'Rắn (' + pEss + ') phản ánh sức hút hoặc tính toán ẩn khuất gần đời sống chung. Không khí êm ả cũng có thể báo biến số tài lộc hay nhân duyên mới.',
            todayAction: 'Nhẹ nhàng trao đổi với người yêu về một băn khoăn nhỏ hôm nay.',
          };
        }
        return {
          lead: 'Hình tượng nửa người nửa rắn báo sự gần gũi kèm tính toán ẩn.',
          body: space + (hasWork ? 'khi lặng lẽ làm việc, ' : '') + 'trọng tâm là Rắn (' + pEss + '), cho thấy cả sự thân quen lẫn cảnh giác thực tế.',
          summary: 'Hình tượng nửa người nửa rắn báo sự gần gũi kèm tính toán ẩn. ' + space + (hasWork ? 'khi lặng lẽ làm việc, ' : '') + 'trọng tâm là Rắn (' + pEss + '), cho thấy cả sự thân quen lẫn cảnh giác thực tế.',
          todayAction: 'Trao đổi bình tĩnh về thói quen hay kỳ vọng chung hôm nay.',
        };
      }
      const hCard = translatedBreakdown[0];
      return {
        lead: 'Hai luồng khí đối lập đang cùng xuất hiện trong một hình ảnh.',
        body: space + (hCard ? hCard.detail : 'Hình ảnh kết hợp phản ánh hai luồng cảm xúc song hành.'),
        summary: 'Hai luồng khí đối lập đang cùng xuất hiện trong một hình ảnh. ' + space + (hCard ? hCard.detail : 'Hình ảnh kết hợp phản ánh hai luồng cảm xúc song hành.'),
        todayAction: (hCard && hCard.action) || 'Viết ngắn vài dòng cảm xúc bạn vừa bỏ qua hôm nay.',
      };
    }
    if (arcType === 'breakthrough') {
      return {
        lead: 'Vượt qua chướng ngại khó chịu báo hiệu bản lĩnh bứt phá.',
        body: (hasRoad ? 'Trên con đường đang đi, ' : '') + 'dù việc vặt hay va chạm chắn lối, bạn vẫn đủ lực đi xuyên qua và hoàn thành.',
        summary: 'Vượt qua chướng ngại khó chịu báo hiệu bản lĩnh bứt phá. ' + (hasRoad ? 'Trên con đường đang đi, ' : '') + 'dù việc vặt hay va chạm chắn lối, bạn vẫn đủ lực đi xuyên qua và hoàn thành.',
        todayAction: 'Giải quyết gọn 2 việc nhỏ gây vướng bận ngay sáng nay.',
      };
    }
    if (arcType === 'uncertain_shadow') {
      return {
        lead: 'Chiếc bóng lướt qua chưa rõ thực hư là tín hiệu cảnh giác, chưa phải cát mộng.',
        body: 'Chưa chạm hay bắt được nên đó có thể là cơ hội lớn hoặc gánh nặng rắc rối. Hãy giữ vững nền tảng và quan sát tới khi rõ ràng.',
        summary: 'Chiếc bóng lướt qua chưa rõ thực hư là tín hiệu cảnh giác, chưa phải cát mộng. Chưa chạm hay bắt được nên đó có thể là cơ hội lớn hoặc gánh nặng rắc rối. Hãy giữ vững nền tảng và quan sát tới khi rõ ràng.',
        todayAction: 'Xác minh thông tin trước khi lao vào lời mời hay tin đồn chưa rõ.',
      };
    }
    if (parsed.deceasedMeta && pKo === '조상') {
      if (res.tone === '주의') {
        return {
          lead: 'Người thân đã khuất tỏ vẻ nghiêm khắc nhắc xem lại việc đang bỏ sót.',
          body: 'Hãy kiểm tra việc nhà còn dang dở hoặc lịch trình quá sức trước khi vội vã.',
          summary: 'Người thân đã khuất tỏ vẻ nghiêm khắc nhắc xem lại việc đang bỏ sót. Hãy kiểm tra việc nhà còn dang dở hoặc lịch trình quá sức trước khi vội vã.',
          todayAction: 'Thu xếp gọn một việc nhà hay lời hứa còn vướng hôm nay.',
        };
      }
      if (res.tone === '길몽') {
        return {
          lead: 'Người thân đã khuất chăm sóc hay trao quà là điềm che chở và an ổn.',
          body: 'Cùng với nỗi nhớ, giấc mơ nhắc bạn giữ nhịp sống đều đặn và đón nhận phúc lành.',
          summary: 'Người thân đã khuất chăm sóc hay trao quà là điềm che chở và an ổn. Cùng với nỗi nhớ, giấc mơ nhắc bạn giữ nhịp sống đều đặn và đón nhận phúc lành.',
          todayAction: 'Ăn một bữa ấm nóng trọn vẹn và dành phút tưởng nhớ kỷ niệm đẹp.',
        };
      }
      return {
        lead: 'Mơ thấy người thân đã khuất phản ánh nỗi nhớ và dịp soi lại nhịp sống.',
        body: 'Không khí ấm áp mang ý nghĩa an ủi, còn cảm giác nặng lòng nhắc bạn chú ý sức khỏe và nghỉ ngơi.',
        summary: 'Mơ thấy người thân đã khuất phản ánh nỗi nhớ và dịp soi lại nhịp sống. Không khí ấm áp mang ý nghĩa an ủi, còn cảm giác nặng lòng nhắc bạn chú ý sức khỏe và nghỉ ngơi.',
        todayAction: 'Tưởng nhớ kỷ niệm đẹp và chăm sóc bữa ăn, giấc ngủ của mình hôm nay.',
      };
    }
    if (arcType === 'loss_warning') {
      return {
        lead: 'Cơ hội tốt từ ' + pName + ' dễ tuột mất ở khâu chốt cuối.',
        body: 'Hãy siết chặt các chi tiết dang dở để không để lỡ phần việc đã nắm chắc.',
        summary: 'Cơ hội tốt từ ' + pName + ' dễ tuột mất ở khâu chốt cuối. Hãy siết chặt các chi tiết dang dở để không để lỡ phần việc đã nắm chắc.',
        todayAction: 'Kiểm tra lại lịch hẹn và con số của cam kết quan trọng hôm nay.',
      };
    }
    if (translatedBreakdown.length) {
      const b0 = translatedBreakdown[0];
      const b1 = translatedBreakdown[1];
      let body = (b1 && b1.oneLine && b1.oneLine !== b0.oneLine)
        ? ('Bên cạnh đó, ' + b1.oneLine)
        : (b0.bodyNote || '');
      if ((parsed.moods || []).includes('싫음') && pKo === '벌레') {
        body = (body ? body + ' ' : '') + 'Cảm giác ghê sợ cho thấy bạn muốn gạt sạch phiền nhiễu nhỏ.';
      }
      const act = (translatedBreakdown.find(x => x.action)?.action) || 'Hoàn tất một việc nhỏ còn dang dở hôm nay.';
      return { lead: b0.oneLine, body, summary: b0.oneLine + (body ? ' ' + body : ''), todayAction: act };
    }
    return {
      lead: 'Hiện chưa có bài giải riêng cho giấc mơ này.',
      body: 'Chọn nhóm gần nhất bên dưới hoặc ghi thêm chi tiết và cảm xúc trong mơ.',
      summary: 'Hiện chưa có bài giải riêng cho giấc mơ này. Chọn nhóm gần nhất bên dưới hoặc ghi thêm chi tiết và cảm xúc trong mơ.',
      todayAction: 'Chọn hình ảnh hoặc địa điểm ấn tượng nhất bên dưới.',
    };
  }

  function translatePairInsight(pairMeta, lang) {
    if (!pairMeta) return '';
    const meta = EL_META[lang];
    const pName = getSymName(pairMeta.primarySymKo, lang);
    const pEl = meta.names[pairMeta.pIdx] || '';
    if (!pairMeta.secondarySymKo || pairMeta.sIdx === null) {
      return lang === 'en'
        ? (pName + ' (' + meta.plain[pairMeta.pIdx] + ') forms the main energy axis of this dream.')
        : lang === 'th'
          ? (pName + ' (' + meta.plain[pairMeta.pIdx] + ') เป็นแกนพลังหลักของความฝันนี้')
          : (pName + ' (' + meta.plain[pairMeta.pIdx] + ') tạo thành trục khí chính của giấc mơ.');
    }
    const sName = getSymName(pairMeta.secondarySymKo, lang);
    const sEl = meta.names[pairMeta.sIdx] || '';
    const pLabel = pName + ' (' + pEl + ')';
    const sLabel = sName + ' (' + sEl + ')';
    const rel = pairMeta.rel;

    if (pairMeta.arcType === 'collision_warning' && (rel === 'a_ke_b' || rel === 'b_ke_a')) {
      const kePair = rel === 'a_ke_b' ? (pEl + ' over ' + sEl) : (sEl + ' over ' + pEl);
      const kePairTh = rel === 'a_ke_b' ? (pEl + 'ข่ม' + sEl) : (sEl + 'ข่ม' + pEl);
      const kePairVi = rel === 'a_ke_b' ? (pEl + ' khắc ' + sEl) : (sEl + ' khắc ' + pEl);
      return lang === 'en'
        ? (pLabel + ' and ' + sLabel + ' collide in a ' + kePair + ' clash, warning against pushing stable foundations too hard.')
        : lang === 'th'
          ? (pLabel + ' และ ' + sLabel + ' ปะทะกันในคู่ธาตุ' + kePairTh + ' เตือนให้ระวังแรงกดดันต่อฐานชีวิต')
          : (pLabel + ' và ' + sLabel + ' xung đột theo thế ' + kePairVi + ', nhắc tránh gây sức ép mạnh lên nền tảng sẵn có.');
    }
    if (pairMeta.arcType === 'reversal_blessing' && (rel === 'a_ke_b' || rel === 'b_ke_a')) {
      const kePair = rel === 'a_ke_b' ? (pEl + ' steadying ' + sEl) : (sEl + ' steadying ' + pEl);
      const kePairTh = rel === 'a_ke_b' ? (pEl + 'คุม' + sEl) : (sEl + 'คุม' + pEl);
      const kePairVi = rel === 'a_ke_b' ? (pEl + ' chế ngự ' + sEl) : (sEl + ' chế ngự ' + pEl);
      return lang === 'en'
        ? (pLabel + ' steadies the unrest of ' + sLabel + ' (' + kePair + '), restoring calm control over fear.')
        : lang === 'th'
          ? (pLabel + ' ช่วยประคองความกังวลของ ' + sLabel + ' (' + kePairTh + ') ให้กลับมามั่นคงและสงบลง')
          : (pLabel + ' kiềm giữ sự bất an của ' + sLabel + ' (' + kePairVi + '), giúp ổn định lại tâm thế.');
    }
    if (rel === 'a_sheng_b' || rel === 'b_sheng_a') {
      return lang === 'en'
        ? (pLabel + ' and ' + sLabel + ' nourish each other in harmony, helping energy flow smoothly forward.')
        : lang === 'th'
          ? (pLabel + ' และ ' + sLabel + ' เกื้อหนุนกันอย่างกลมกลืน ทำให้กระแสพลังเดินหน้าได้ราบรื่น')
          : (pLabel + ' và ' + sLabel + ' tương sinh hỗ trợ lẫn nhau, giúp dòng khí vận hành thuận lợi.');
    }
    if (rel === 'same') {
      return lang === 'en'
        ? (pLabel + ' and ' + sLabel + ' share the same element, doubling the clarity of this message.')
        : lang === 'th'
          ? (pLabel + ' และ ' + sLabel + ' อยู่ในธาตุเดียวกัน จึงช่วยเน้นย้ำสารของฝันให้เด่นชัดยิ่งขึ้น')
          : (pLabel + ' và ' + sLabel + ' đồng hành cùng ngũ hành, làm nổi bật thông điệp giấc mơ.');
    }
    return lang === 'en'
      ? (pLabel + ' sets the active tone while interacting gently with ' + sLabel + '.')
      : lang === 'th'
        ? ('พลังของ ' + pLabel + ' เป็นตัวนำและประสานจังหวะกับ ' + sLabel + ' ในฉากนี้')
        : ('Khí của ' + pLabel + ' đóng vai trò chủ đạo và tương tác cùng ' + sLabel + '.');
  }

  function translateEnergy(energy, sixKey, lang) {
    if (!energy || lang === 'ko') return energy;
    const meta = EL_META[lang];
    const domIdx = energy.dominantIdx || 0;
    const compIdx = energy.complementIdx || 0;
    const domCode = ['목', '화', '토', '금', '수'][domIdx] || '토';
    const gz = GANZHI_I18N[lang];
    const pillarShort = (gz && typeof energy.tStem === 'number' && typeof energy.tBr === 'number')
      ? (lang === 'vi' ? (gz.stems[energy.tStem] + ' ' + gz.branches[energy.tBr]) : (gz.stems[energy.tStem] + '-' + gz.branches[energy.tBr]))
      : 'Pillar';
    const todayElIdx = typeof energy.todayElIdx === 'number' ? energy.todayElIdx : 0;
    const tRel = energy.todayRel || 'same';
    let todayRel = '';
    if (tRel === 'b_sheng_a' || tRel === 'same') {
      todayRel = lang === 'en'
        ? ('Today\'s pillar (' + pillarShort + ', ' + meta.names[todayElIdx] + ') supports your dream\'s energy, giving momentum to action.')
        : lang === 'th'
          ? ('พลังวันนี้ (' + pillarShort + ' · ธาตุ' + meta.names[todayElIdx] + ') ช่วยส่งเสริมพลังจากความฝัน ให้ลงมือทำได้คล่องตัว')
          : ('Nhật trụ hôm nay (' + pillarShort + ', hành ' + meta.names[todayElIdx] + ') trợ lực cho khí giấc mơ, thuận lợi triển khai việc.');
    } else if (tRel === 'a_sheng_b') {
      todayRel = lang === 'en'
        ? ('Today (' + pillarShort + ') favors turning insights from your dream into steady tangible output.')
        : lang === 'th'
          ? ('วันนี้ (' + pillarShort + ') เหมาะแก่การนำแรงบันดาลใจจากฝันมาลงมือทำให้เกิดผลลัพธ์จริง')
          : ('Hôm nay (' + pillarShort + ') thích hợp chuyển cảm hứng từ giấc mơ thành kết quả cụ thể.');
    } else {
      todayRel = lang === 'en'
        ? ('Today (' + pillarShort + ') carries a contrasting rhythm, so measured pacing and balance serve best.')
        : lang === 'th'
          ? ('วันนี้ (' + pillarShort + ') มีจังหวะต่างจากฝัน จึงควรเดินอย่างพอดีและรักษาสมดุล')
          : ('Hôm nay (' + pillarShort + ') có nhịp khác với giấc mơ, nên điềm tĩnh giữ cân bằng là tốt nhất.');
    }

    return {
      ...energy,
      elementNames: meta.names,
      dominantLabel: meta.plain[domIdx],
      dominantDesc: meta.desc[domIdx],
      complementLabel: meta.plain[compIdx],
      todayLabel: pillarShort,
      todayShort: pillarShort,
      todayRelText: todayRel,
      advice: meta.adv[compIdx],
      elementInteraction: translatePairInsight(energy.pairMeta, lang),
      bodySignal: meta.body[domCode] || '',
      numbers: energy.numbers || [],
    };
  }

  function translateFollowUps(followUps, lang) {
    if (!followUps || !followUps.length || lang === 'ko') return followUps || [];
    return followUps.map(fq => ({
      ...fq,
      qText: (ASK_KIND_Q[fq.kind] && ASK_KIND_Q[fq.kind][lang]) || fq.q,
      optionsView: (fq.options || []).map(opt => ({
        val: opt,
        label: (ASK_OPT_I18N[opt] && ASK_OPT_I18N[opt][lang]) || opt,
      })),
    }));
  }

  function translateResult(result, lang) {
    if (!result) return null;
    if (!lang || lang === 'ko') {
      return {
        ...result,
        lang: 'ko',
        toneLabel: result.tone,
        followUps: (result.followUps || []).map(fq => ({
          ...fq,
          qText: fq.q,
          optionsView: (fq.options || []).map(opt => ({ val: opt, label: opt })),
        })),
      };
    }
    const toneLabel = (TONE_I18N[lang] && TONE_I18N[lang][result.tone]) || result.tone;
    const pName = getSymName(result.primarySym, lang);
    let disambiguateTr = null;
    if (result.disambiguate) {
      const termMap = {
        '눈': { en: 'Nun (Snow / Eye)', th: 'นุน (หิมะ / ดวงตา)', vi: 'Nun (Tuyết / Mắt)' },
        '배': { en: 'Bae (Boat / Belly)', th: 'แพ (เรือ / ท้อง)', vi: 'Bae (Thuyền / Bụng)' },
        '말': { en: 'Mal (Horse / Speech)', th: 'มัล (ม้า / คำพูด)', vi: 'Mal (Ngựa / Lời nói)' },
        '다리': { en: 'Dari (Bridge / Leg)', th: 'ทารี (สะพาน / ขา)', vi: 'Dari (Cây cầu / Đôi chân)' },
        '절': { en: 'Jeol (Temple / Bow)', th: 'ชอล (วัด / การคำนับ)', vi: 'Jeol (Chùa / Cúi chào)' },
        '밤': { en: 'Bam (Chestnut / Night)', th: 'พัม (เกาลัด / กลางคืน)', vi: 'Bam (Hạt dẻ / Ban đêm)' },
      };
      const optLabelMap = {
        '하늘에서 내리는 눈': { en: 'Snow falling from the sky', th: 'หิมะตกจากท้องฟ้า', vi: 'Tuyết rơi từ trên trời' },
        '내 눈(얼굴)': { en: 'My eye (body)', th: 'ดวงตาของฉัน', vi: 'Đôi mắt của mình' },
        '타는 배(선박)': { en: 'Boat / Ship', th: 'เรือที่โดยสาร', vi: 'Tàu / Thuyền' },
        '몸의 배(복부)': { en: 'Stomach / Belly', th: 'หน้าท้องของร่างกาย', vi: 'Bụng của cơ thể' },
        '동물 말·백마': { en: 'Horse / White horse', th: 'ม้า / ม้าขาว', vi: 'Con ngựa / Bạch mã' },
        '말이 안 나옴·대화': { en: 'Unable to speak / Conversation', th: 'พูดไม่ออก / การสนทนา', vi: 'Không nói thành lời / Trò chuyện' },
        '건너는 다리(교량)': { en: 'Bridge to cross', th: 'สะพานสำหรับข้าม', vi: 'Cây cầu bắc qua' },
        '몸의 다리(신체)': { en: 'Leg (body)', th: 'ขาของร่างกาย', vi: 'Đôi chân của cơ thể' },
        '사찰 절(불교 사원)': { en: 'Buddhist temple', th: 'วัดทางศาสนา', vi: 'Ngôi chùa' },
        '절하기·큰절 인사': { en: 'Bowing to elders / ancestors', th: 'การก้มกราบผู้ใหญ่หรือบรรพบุรุษ', vi: 'Cúi lạy tổ tiên / người lớn' },
        '먹는 밤(열매)': { en: 'Chestnut (fruit/nut)', th: 'ลูกเกาลัด', vi: 'Hạt dẻ' },
        '어두운 밤(밤하늘)': { en: 'Night / Night sky', th: 'ยามค่ำคืน', vi: 'Ban đêm / Bầu trời đêm' },
      };
      const tLbl = (termMap[result.disambiguate.term] && termMap[result.disambiguate.term][lang]) || 'Meaning';
      disambiguateTr = {
        term: tLbl,
        options: (result.disambiguate.options || []).map(o => ({
          ...o,
          label: (optLabelMap[o.label] && optLabelMap[o.label][lang]) || getSymName(o.symKo, lang),
        })),
      };
    }

    let headline = '';
    if (disambiguateTr) {
      headline = disambiguateTr.term + ' · ' + (lang === 'en' ? 'Choose Meaning' : lang === 'th' ? 'เลือกความหมาย' : 'Chọn ý nghĩa');
    } else if (result.arcType === 'reversal_blessing') {
      headline = (pName || 'Rescue') + ' · ' + toneLabel;
    } else if (result.arcType === 'collision_warning') {
      headline = (pName || 'Warning') + ' · ' + toneLabel;
    } else if (result.arcType === 'auspicious_entry') {
      headline = (pName || 'Blessing') + ' · ' + toneLabel;
    } else if (result.arcType === 'uncertain_shadow') {
      const shLabel = lang === 'en' ? 'Unconfirmed Shadow' : lang === 'th' ? 'เงาปริศนาขนาดใหญ่' : 'Bóng Lớn Chưa Rõ';
      headline = shLabel + ' · ' + toneLabel;
    } else if (result.breakdown && result.breakdown.length) {
      const prefix = (result.parsed && result.parsed.hybrids && result.parsed.hybrids.some(h => h.id === 'human_snake'))
        ? (lang === 'en' ? 'Human-Snake Hybrid' : lang === 'th' ? 'กึ่งคนกึ่งงู' : 'Nửa người nửa rắn')
        : '';
      const headParts = [];
      if (prefix) headParts.push(prefix);
      if (pName && !headParts.includes(pName)) headParts.push(pName);
      if (!headParts.length && result.breakdown[0] && result.breakdown[0].title) {
        headParts.push(translateBreakdownCard(result.breakdown[0], result, lang).title);
      }
      if (!headParts.length) headParts.push(UI[lang].brandName);
      headline = headParts.join(' · ') + ' · ' + toneLabel;
    } else {
      headline = UI[lang].brandName + ' · ' + toneLabel;
    }

    const translatedBreakdown = (result.breakdown || []).map(b => translateBreakdownCard(b, result, lang));
    const pair = translateTextPair(result.arcType, result, translatedBreakdown, lang);
    const sixObj = (SIX_I18N[result.sixDreamKey] && SIX_I18N[result.sixDreamKey][lang])
      || (SIX_I18N['정몽'][lang]);

    const moodEntry = result.activeMood && MOOD_I18N[result.activeMood];
    const moodLabelTr = moodEntry ? moodEntry[lang] : null;
    const moodEffectTr = moodEntry && moodEntry.effect ? moodEntry.effect[lang] : '';

    let leadVerdict = '';
    let summaryBody = '';
    if (disambiguateTr) {
      leadVerdict = lang === 'en'
        ? 'This word has two dream meanings; pick the one you saw.'
        : lang === 'th'
          ? 'คำนี้มีความหมายในฝันสองแบบ เลือกแบบที่ตรงกับฝันของคุณ'
          : 'Từ này có hai nghĩa trong mơ; hãy chọn đúng hình ảnh bạn thấy.';
      summaryBody = disambiguateTr.options.map(o => o.label).join(' / ');
    } else if (result.isBareSingleSym && result.primarySym) {
      const pEss = getSymEssence(result.primarySym, lang);
      leadVerdict = lang === 'en'
        ? (pName + ' dreams shift sharply depending on the scene and mood.')
        : lang === 'th'
          ? ('ฝันเกี่ยวกับ' + pName + 'เปลี่ยนความหมายมากตามเหตุการณ์และอารมณ์')
          : ('Giấc mơ về ' + pName + ' đổi nghĩa rõ rệt tùy tình huống và cảm xúc.');
      summaryBody = lang === 'en'
        ? (pName + ' symbolizes ' + pEss + '. Match a closer scenario and dream mood below for a sharper reading.')
        : lang === 'th'
          ? (pName + 'สื่อถึง' + pEss + ' เลือกเหตุการณ์และความรู้สึกด้านล่างเพื่อให้คำทำนายแม่นยำขึ้น')
          : (pName + ' tượng trưng cho ' + pEss + '. Chọn thêm tình huống và cảm xúc bên dưới để xem sát hơn.');
    } else if (result.moodLoweredFromGood && result.activeMood) {
      const b0 = translatedBreakdown[0];
      const scenePart = b0 && b0.title && b0.title.includes(' · ') ? b0.title.split(' · ').slice(1).join(' · ') : '';
      const subj = scenePart ? (pName + ' (' + scenePart + ')') : pName;
      const toneLow = lang === 'en' ? toneLabel.toLowerCase() : lang === 'vi' ? toneLabel.toLowerCase() : toneLabel;
      const loweredReason = {
        en: {
          '무서움': 'strong fear shifts it to a ' + toneLow + ' signal.',
          '힘듦': 'heavy exhaustion shifts it to a ' + toneLow + ' signal.',
          '슬픔': 'lingering sadness shifts it to a ' + toneLow + ' signal.',
          '싫음': 'strong discomfort shifts it to a ' + toneLow + ' signal.',
        },
        th: {
          '무서움': 'ความกลัวที่ชัดทำให้ลดระดับเป็นสัญญาณ' + toneLabel,
          '힘듦': 'ความเหนื่อยล้าหนักทำให้ลดระดับเป็นสัญญาณ' + toneLabel,
          '슬픔': 'ความเศร้าที่ค้างใจทำให้ลดระดับเป็นสัญญาณ' + toneLabel,
          '싫음': 'ความไม่สบายใจที่ชัดทำให้ลดระดับเป็นสัญญาณ' + toneLabel,
        },
        vi: {
          '무서움': 'nỗi sợ rõ rệt khiến giấc mơ hạ xuống mức ' + toneLow + '.',
          '힘듦': 'sự mệt mỏi nặng nề khiến giấc mơ hạ xuống mức ' + toneLow + '.',
          '슬픔': 'nỗi buồn kéo dài khiến giấc mơ hạ xuống mức ' + toneLow + '.',
          '싫음': 'cảm giác khó chịu rõ rệt khiến giấc mơ hạ xuống mức ' + toneLow + '.',
        },
      };
      const loweredNote = {
        en: {
          '무서움': 'The symbol itself is favorable, yet daytime pressure or caution over mistakes is weighing heavily.',
          '힘듦': 'Even with a positive opening, current demands are exceeding your energy margin so pacing comes first.',
          '슬픔': 'The outer sign leans positive, yet built-up emotional fatigue needs gentle care first.',
          '싫음': 'Opportunity is present, yet irritating terms or friction need clearing before you commit.',
        },
        th: {
          '무서움': 'ตัวสัญลักษณ์เดิมเป็นไปในทางดี แต่แรงกดดันและความระแวดระวังในชีวิตจริงกำลังส่งผลชัด',
          '힘듦': 'แม้จังหวะภาพรวมจะดี แต่ภาระช่วงนี้เกินกำลังกายใจ ควรผ่อนจังหวะพักก่อน',
          '슬픔': 'ภาพรวมมีแนวโน้มดี แต่ความล้าทางใจที่สะสมไว้กำลังส่งสัญญาณให้ดูแลตัวเอง',
          '싫음': 'แม้มีโอกาสเข้ามา แต่ควรเคลียร์เงื่อนไขหรือเรื่องกวนใจให้เรียบร้อยก่อนตัดสินใจ',
        },
        vi: {
          '무서움': 'Bản thân biểu tượng mang ý tốt, nhưng áp lực thực tế và sự cảnh giác đang đè nặng tâm lý.',
          '힘듦': 'Dù chiều hướng chung thuận lợi, khối lượng việc hiện tại đang quá sức nên cần giảm nhịp trước.',
          '슬픔': 'Tín hiệu bên ngoài tích cực, nhưng mệt mỏi cảm xúc tích tụ cần được xoa dịu trước.',
          '싫음': 'Cơ hội vẫn mở, song cần dọn gọn điều kiện gượng ép hoặc vướng mắc trước khi tiến tới.',
        },
      };
      const reasonTxt = (loweredReason[lang] && loweredReason[lang][result.activeMood]) || (loweredReason[lang] && loweredReason[lang]['무서움']);
      const noteTxt = (loweredNote[lang] && loweredNote[lang][result.activeMood]) || '';
      leadVerdict = lang === 'en'
        ? (subj + ' is normally a favorable omen, but ' + reasonTxt)
        : lang === 'th'
          ? (subj + ' เดิมเป็นลางดี แต่' + reasonTxt)
          : (subj + ' vốn là điềm lành, nhưng ' + reasonTxt);
      const baseBody = pair.body || '';
      summaryBody = baseBody ? (baseBody + (noteTxt ? ' ' + noteTxt : '')) : noteTxt;
    } else {
      if (pair.lead) {
        leadVerdict = pair.lead;
        summaryBody = pair.body || '';
      } else {
        const sText = pair.summary || '';
        const dotIdx = sText.indexOf('. ');
        if (dotIdx > 0) {
          leadVerdict = sText.slice(0, dotIdx + 1).trim();
          summaryBody = sText.slice(dotIdx + 2).trim();
        } else {
          leadVerdict = sText;
          summaryBody = '';
        }
      }
      if (moodEffectTr && result.arcType !== 'uncertain_shadow' && !summaryBody.includes(moodEffectTr)) {
        summaryBody = summaryBody ? (summaryBody + ' ' + moodEffectTr) : moodEffectTr;
      }
    }
    if (result.isLossScene) {
      summaryBody = lang === 'en'
        ? 'It does not mean the scene will happen. It reads as a worry you are carrying, shown in a frightening way. If you are pregnant and have real bleeding or pain, contact a maternity clinic right away, whatever the dream says.'
        : lang === 'th'
          ? 'ไม่ได้แปลว่าเหตุการณ์ในฝันจะเกิดขึ้นจริง แต่เป็นความกังวลในใจที่ออกมาเป็นภาพน่าตกใจ หากตอนนี้คุณตั้งครรภ์และมีเลือดออกหรือปวดท้องจริง ให้ติดต่อแผนกสูตินรีเวชทันที'
          : 'Điều này không có nghĩa là cảnh trong mơ sẽ xảy ra. Đó là nỗi lo bạn đang mang, hiện ra dưới hình ảnh đáng sợ. Nếu bạn đang mang thai và thật sự bị ra máu hoặc đau bụng, hãy liên hệ khoa sản ngay.';
    }

    const pEss = getSymEssence(result.primarySym, lang);
    const isGoodTone = ['길몽', '대길몽', '해소', '돌파'].includes(result.tone);
    const isWarnTone = ['주의', '강한 경고'].includes(result.tone);
    let primaryBranches = null;
    if (result.primaryBranches) {
      const fullTr = {
        '일·돈': isGoodTone
          ? (lang === 'en' ? ('Favorable ' + pName + ' flow supporting work progress, contracts, and steady gains.') : lang === 'th' ? ('กระแสดีของ' + pName + 'ช่วยหนุนการงาน ข้อตกลง และผลตอบแทนให้ราบรื่น') : ('Dòng chảy thuận lợi của ' + pName + ' giúp công việc và tài chính hanh thông.'))
          : isWarnTone
            ? (lang === 'en' ? ('Caution around ' + pName + ': review terms carefully and pause rushed spending or commitments.') : lang === 'th' ? ('สัญญาณเตือนจาก' + pName + ': ควรตรวจเงื่อนไขให้รอบคอบและชะลอการใช้จ่ายเร่งด่วน') : ('Tín hiệu lưu ý từ ' + pName + ': hãy rà soát kỹ điều khoản và hoãn chi tiêu vội.'))
            : (lang === 'en' ? ('Connects to ' + pEss + ' in work, goals, and finances.') : lang === 'th' ? ('เชื่อมโยงกับ' + pEss + 'ในด้านการงานและทรัพย์สิน') : ('Liên hệ tới ' + pEss + ' trong công việc và tài chính.')),
        '사람': isGoodTone
          ? (lang === 'en' ? ('Warm support and constructive ties tend to gather smoothly around you.') : lang === 'th' ? ('ความสัมพันธ์รอบข้างเปิดรับและมีผู้สนับสนุนเข้ามาอย่างราบรื่น') : ('Các mối quan hệ gần gũi thuận hòa và dễ nhận được sự hỗ trợ.'))
          : isWarnTone
            ? (lang === 'en' ? ('Keep calm boundaries and avoid hasty words or emotional clashes in close ties.') : lang === 'th' ? ('รักษาระยะอย่างใจเย็นและหลีกเลี่ยงคำพูดหรืออารมณ์ปะทะกับคนใกล้ชิด') : ('Giữ ranh giới bình tĩnh, tránh lời nói vội vàng hay va chạm cảm xúc.'))
            : (lang === 'en' ? ('Reflects how ' + pName + ' shapes close ties, support, or unspoken dynamics.') : lang === 'th' ? ('สะท้อนบทบาทของ' + pName + 'ต่อความสัมพันธ์และคนรอบข้าง') : ('Phản ánh ảnh hưởng của ' + pName + ' tới quan hệ gần gũi và sự tin cậy.')),
        '몸·마음': isGoodTone
          ? (lang === 'en' ? ('Mental pressure eases, restoring confidence and steady daily vitality.') : lang === 'th' ? ('ภาระใจคลี่คลายลง ทำให้ความมั่นใจและพลังชีวิตฟื้นตัวดีขึ้น') : ('Áp lực tinh thần dịu xuống, giúp sự tự tin và năng lượng phục hồi.'))
          : isWarnTone
            ? (lang === 'en' ? ('Accumulated fatigue or tension is surfacing; pace yourself and rest first.') : lang === 'th' ? ('ความเหนื่อยล้าและความตึงเครียดสะสมกำลังแสดงออก ควรผ่อนจังหวะและพักผ่อนก่อน') : ('Mệt mỏi và căng thẳng tích tụ đang bộc lộ; hãy chậm lại và nghỉ ngơi trước.'))
            : (lang === 'en' ? ('Mirrors your current energy margin, tension, and emotional balance.') : lang === 'th' ? ('สะท้อนสมดุลพลังใจ ความตึงเครียด และการพักผ่อนช่วงนี้') : ('Soi chiếu trạng thái năng lượng, căng thẳng và cân bằng cảm xúc.')),
      };
      const picked = {};
      for (const k of ['일·돈', '사람', '몸·마음']) {
        if (result.primaryBranches[k]) picked[k] = fullTr[k];
      }
      primaryBranches = Object.keys(picked).length ? picked : null;
    }
    if (result.arcType === 'uncertain_shadow') {
      primaryBranches = {
        '일·돈': lang === 'en'
          ? 'A large passing variable is still unconfirmed. Hold off on rushed investments or deals until you see whether it is a real opportunity or a tangled burden.'
          : lang === 'th'
            ? 'ตัวแปรใหญ่ที่ผ่านเข้ามายังไม่ยืนยันตัวตน ชะลอการลงทุนหรือข้อตกลงเร่งด่วนไว้ก่อนจนกว่าจะชัดว่าเป็นโอกาสหรือภาระ'
            : 'Biến số lớn lướt qua vẫn chưa rõ thực hư. Hãy tạm hoãn quyết định đầu tư hay cam kết vội cho đến khi rõ là cơ hội hay gánh nặng.',
        '사람': lang === 'en'
          ? 'Hidden intentions or unfamiliar dynamics around you call for calm observation instead of guessing.'
          : lang === 'th'
            ? 'เจตนาหรือบรรยากาศรอบข้างที่ยังไม่เปิดเผยควรสังเกตอย่างใจเย็นแทนการคาดเดา'
            : 'Ý định hay tình huống quanh bạn chưa bộc lộ rõ, nên bình tĩnh quan sát thay vì suy đoán vội.',
        '몸·마음': lang === 'en'
          ? 'Sudden fear and cold sweat point to underlying tension about handling unexpected big shifts. Slow down and protect your energy first.'
          : lang === 'th'
            ? 'อาการตกใจและเหงื่อแตกสะท้อนความตึงเครียดลึกๆ ต่อความเปลี่ยนแปลงใหญ่ ชะลอจังหวะและดูแลร่างกายก่อน'
            : 'Cảm giác giật mình và mồ hôi lạnh phản ánh áp lực ngầm trước biến động lớn. Hãy chậm lại và chăm sóc sức khỏe trước.',
      };
    }

    const scenarioBranches = (result.scenarioBranches || []).map(sb => {
      const pt = buildPieceTranslation(sb.symKo, { pieceLabel: sb.label, pieceWhen: sb.when, tone: sb.tone }, lang);
      return {
        ...sb,
        label: pt.label,
        toneLabel: (TONE_I18N[lang] && TONE_I18N[lang][sb.tone]) || sb.tone,
        oneLine: pt.oneLine,
      };
    });

    const appliedClues = (result.appliedClues || []).map(cl => {
      if (cl.kind === 'hybrid') {
        return { ...cl, label: lang === 'en' ? 'Human-Snake Hybrid' : lang === 'th' ? 'กึ่งคนกึ่งงู' : 'Nửa người nửa rắn' };
      }
      if (cl.kind === 'arc') {
        return { ...cl, label: lang === 'en' ? 'Shadow · Unconfirmed' : lang === 'th' ? 'เงา · ยังไม่ยืนยัน' : 'Bóng lớn · Chưa rõ' };
      }
      if (cl.kind === 'sym') return { ...cl, label: getSymName(cl.symKo, lang) };
      if (cl.kind === 'piece') {
        const pt = buildPieceTranslation(cl.symKo, { pieceLabel: cl.pieceLabel, pieceWhen: cl.pieceWhen, tone: result.tone }, lang);
        return { ...cl, label: pt.label };
      }
      if (cl.kind === 'place') {
        const pe = PLACES_I18N[cl.placeId] && PLACES_I18N[cl.placeId][lang];
        return { ...cl, label: pe ? pe.title : (lang === 'en' ? 'Setting' : lang === 'th' ? 'สถานที่' : 'Bối cảnh') };
      }
      if (cl.kind === 'mood') {
        const me = MOOD_I18N[cl.moodKey];
        return { ...cl, label: me ? me[lang] : '' };
      }
      return { ...cl, label: '' };
    }).filter(x => x.label);

    return {
      ...result,
      lang,
      toneLabel,
      headline,
      moodLabel: moodLabelTr,
      moodEffect: moodEffectTr,
      leadVerdict,
      summaryBody,
      sixDream: sixObj,
      summary: leadVerdict + (summaryBody ? ' ' + summaryBody : ''),
      todayAction: disambiguateTr ? (lang === 'en' ? 'Tap one of the two options below to view the matching reading.' : lang === 'th' ? 'แตะตัวเลือกด้านล่างเพื่อดูคำทำนายที่ตรงกับฝันของคุณ' : 'Chạm một trong hai lựa chọn bên dưới để xem giải mã phù hợp.') : pair.todayAction,
      disambiguate: disambiguateTr,
      primaryBranches,
      scenarioBranches,
      appliedClues,
      breakdown: translatedBreakdown,
      energy: translateEnergy(result.energy, result.sixDreamKey, lang),
      followUps: translateFollowUps(result.followUps, lang),
    };
  }

  function formatCopySummaryI18n(translatedRes, lang) {
    if (!translatedRes) return '';
    const u = UI[lang] || UI.ko;
    const lines = [];
    lines.push(u.copyHeader);
    lines.push(u.flowLbl + ' ' + translatedRes.headline + (translatedRes.sixDream ? ' (' + translatedRes.sixDream.name + ')' : ''));
    lines.push('');
    lines.push(translatedRes.summary);
    if (translatedRes.todayAction) lines.push(u.actionLabel + ': ' + translatedRes.todayAction);
    lines.push('');
    const e = translatedRes.energy;
    lines.push(u.dayEnergyLbl + ' ' + e.dominantLabel + ' / ' + u.colorLbl + ' ' + e.advice.color + (e.numbers && e.numbers.length ? ' / ' + u.numLbl + ' ' + e.numbers.join(', ') : ''));
    return lines.join('\n');
  }

  root.DREAM_I18N_V2 = {
    LANGS,
    LANG_MENU_ITEMS,
    UI,
    CAT_I18N,
    CAT_DESC_I18N,
    MOOD_I18N,
    TONE_I18N,
    AREA_I18N,
    SIX_I18N,
    SYM_I18N,
    getSymName,
    getSymEssence,
    getCatLabel,
    getCatDesc,
    translatePieceLabel,
    translateResult,
    formatCopySummaryI18n,
  };

  if (typeof module !== 'undefined') module.exports = root.DREAM_I18N_V2;
})(typeof window !== 'undefined' ? window : global);
