const fs = require('fs');
const path = require('path');

const BASE_DIR = __dirname;
const DATA_DIR = path.join(BASE_DIR, 'data');
const GUIDES_LIST_PATH = path.join(DATA_DIR, 'guides_list.json');
const TEMPLATE_PATH = path.join(BASE_DIR, 'templates', 'guide_template.html');
const INDEX_PATH = path.join(BASE_DIR, 'index.html');
const GUIDES_SITEMAP_PATH = path.join(DATA_DIR, 'guides_sitemap.json');

// ── 관련 글 ──────────────────────────────────────────────
// 글 열 개가 서로 하나도 안 걸려 있었다 (2026-09-03 측정: 링크 총 1개).
// 검색엔진은 안쪽 링크를 따라 페이지를 찾고 무게를 매기므로, 목록에서만
// 걸린 글은 외따로 떨어진다.
//
// 주제가 실제로 이어지는 것만 건다. 전부 서로 걸면 링크가 흔해져서
// 어느 것도 신호가 되지 않고, 읽는 사람에게도 소음이다.
const RELATED = {
  // 임금 — 못 받은 돈은 월급·퇴직금·출국만기보험이 한 덩어리다
  // 체불금은 본인 명의 계좌로만 나온다. 통장·유심 사기가 그 자리에서 맞닿는다
  guide_unpaid_wages:        ['severance_pay', 'departure_insurance', 'scam_prevention_bank_sim', 'minimum_wage'],
  severance_pay:             ['departure_insurance', 'guide_unpaid_wages'],
  departure_insurance:       ['severance_pay', 'guide_unpaid_wages'],
  // 최저임금보다 적게 받은 차액은 체불이다. 퇴직금은 임금에서 계산된다
  minimum_wage:              ['guide_unpaid_wages', 'severance_pay'],
  // 다침과 죽음 — 같은 산재보험 안의 앞뒤
  industrial_accident:       ['guide_work_death_survivor', 'guide_unpaid_wages'],
  guide_work_death_survivor: ['industrial_accident'],
  // 의료
  guide_hospital_pharmacy:   ['hospital_seoul'],
  hospital_seoul:            ['guide_hospital_pharmacy'],
  // 여행
  travel_seoul_free:         ['travel_incheon_ocean', 'travel_seoraksan_sokcho'],
  travel_incheon_ocean:      ['travel_seoul_free', 'travel_seoraksan_sokcho'],
  travel_seoraksan_sokcho:   ['travel_seoul_free', 'travel_incheon_ocean'],
  // 사기 — 계좌·통장이 임금 수령과 맞닿는다
  scam_prevention_bank_sim:  ['guide_unpaid_wages'],
  // 겨울 — 추위 대비와 보일러·동파는 같은 집 이야기, 축제는 같은 강원 겨울 여행
  korean_winter:              ['winter_boiler_frozen_pipes', 'ice_fishing_festivals'],
  winter_boiler_frozen_pipes: ['korean_winter'],
  ice_fishing_festivals:      ['korean_winter', 'travel_seoraksan_sokcho'],
  // 연말정산 — 퇴사할 때 받는 원천징수영수증, 월급에서 떼는 세금
  year_end_tax_settlement:    ['severance_pay', 'minimum_wage'],
};

const RELATED_LABEL = {
  en: 'Related guides',
  th: 'คู่มือที่เกี่ยวข้อง',
  vi: 'Hướng dẫn liên quan',
};

// HTML 속성용 이스케이프
function escAttr(s) {
  return String(s == null ? '' : s)
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// JSON-LD 문자열용 이스케이프
// script 블록 안에서는 HTML 엔티티가 해석되지 않으므로 &quot; 를 쓰면 안 된다
function escJson(s) {
  return JSON.stringify(String(s == null ? '' : s).replace(/\s+/g, ' ').trim())
    .slice(1, -1)
    .replace(/</g, '\\u003c');
}

function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

// HTML 본문용 이스케이프 (속성이 아닌 텍스트 노드)
function escHtml(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// 화면에 쓰는 문구. 세 언어를 한 곳에 모아 둔다.
const UI = {
  en: {
    home: 'Home', guides: 'Guides', toc: 'In this guide',
    read: n => n + ' min read',
    date: 'Published', updated: 'Updated',
    otherLangs: 'Also available in',
    back: 'Back to Kori Care',
    locale: 'en_US',
    cat: { korea: 'Living in Korea', travel: 'Travel & Leisure', safety: 'Safety & Money' }
  },
  th: {
    home: 'หน้าแรก', guides: 'คู่มือ', toc: 'หัวข้อในคู่มือนี้',
    read: n => 'อ่าน ' + n + ' นาที',
    date: 'เผยแพร่', updated: 'ปรับปรุง',
    otherLangs: 'อ่านภาษาอื่นได้ที่',
    back: 'กลับสู่ Kori Care',
    locale: 'th_TH',
    cat: { korea: 'การใช้ชีวิตในเกาหลี', travel: 'การท่องเที่ยวและการพักผ่อน', safety: 'ความปลอดภัยและการเงิน' }
  },
  vi: {
    home: 'Trang chủ', guides: 'Hướng dẫn', toc: 'Nội dung hướng dẫn',
    read: n => 'Đọc ' + n + ' phút',
    date: 'Đăng ngày', updated: 'Cập nhật',
    otherLangs: 'Cũng có bằng',
    back: 'Quay lại Kori Care',
    locale: 'vi_VN',
    cat: { korea: 'Cuộc sống tại Hàn Quốc', travel: 'Du lịch & Giải trí', safety: 'An toàn & Tài chính' }
  }
};

const LANG_NAME = { en: 'English', th: 'ภาษาไทย', vi: 'Tiếng Việt' };

// 영어판은 /link/ 가 홈이고 나머지는 /link/<lang>/ 이다
function homeUrlFor(lang) {
  return lang === 'en' ? '/link/index.html' : `/link/${lang}/index.html`;
}

function buildGuides() {
  if (!fs.existsSync(GUIDES_LIST_PATH)) {
    console.log('[Info] No guides_list.json found. Skipping guides build.');
    return;
  }
  
  if (!fs.existsSync(TEMPLATE_PATH)) {
    console.error('[Error] templates/guide_template.html missing. Cannot build guides.');
    return;
  }

  const template = fs.readFileSync(TEMPLATE_PATH, 'utf-8');
  let guides = [];
  try {
    guides = JSON.parse(fs.readFileSync(GUIDES_LIST_PATH, 'utf-8'));
  } catch (e) {
    console.error('[Error] Invalid JSON in guides_list.json', e);
    return;
  }

  const sitemapUrls = [];
  const langs = ['en', 'th', 'vi'];
  const hubLinks = { en: [], th: [], vi: [] };

  // 세 언어가 다 차지 않은 원고는 만들지 않는다.
  //
  // 2026-09-01: 태국어·베트남어 본문이 비어 있는 원고가 그대로 빌드에 섞여
  // 3언어 페이지가 생기고 사이트맵에까지 올라갔다. 배포됐으면 태국어·베트남어는
  // 빈 페이지가, 영어 자리에는 한국어가 검색에 열렸을 것이다.
  //
  // 원고를 지우지는 않는다. 다 써지면 다음 빌드에서 저절로 들어간다.
  const MIN_BODY = 300;
  const ready = [];
  for (const g of guides) {
    const thin = langs.filter(l => String(g['content_' + l] || '').length < MIN_BODY);
    const noTitle = langs.filter(l => !String(g['title_' + l] || '').trim());
    if (thin.length || noTitle.length) {
      console.log(`[보류] ${g.id} — ` +
        (thin.length ? `본문이 비었거나 짧다: ${thin.join(', ')}  ` : '') +
        (noTitle.length ? `제목 없음: ${noTitle.join(', ')}` : ''));
      continue;
    }
    ready.push(g);
  }
  if (ready.length !== guides.length) {
    console.log(`[보류] ${guides.length - ready.length}편은 만들지 않는다. ` +
                `세 언어가 다 차면 다음 빌드에서 들어간다.`);
  }
  guides = ready;

  guides.forEach(guide => {
    // Generate for each language
    langs.forEach(lang => {
      const guideDir = path.join(BASE_DIR, lang, 'guides', guide.category, guide.id);
      ensureDir(guideDir);
      
      let html = template;
      
      const canonicalEn = `https://www.koricare.kr/link/en/guides/${guide.category}/${guide.id}/`;
      const canonicalTh = `https://www.koricare.kr/link/th/guides/${guide.category}/${guide.id}/`;
      const canonicalVi = `https://www.koricare.kr/link/vi/guides/${guide.category}/${guide.id}/`;
      const currCanonical = lang === 'en' ? canonicalEn : (lang === 'th' ? canonicalTh : canonicalVi);
      
      html = html.replace(/\{\{LANG\}\}/g, lang);
      html = html.replace(/\{\{CANONICAL_URL\}\}/g, currCanonical);
      html = html.replace(/\{\{CANONICAL_URL_EN\}\}/g, canonicalEn);
      html = html.replace(/\{\{CANONICAL_URL_TH\}\}/g, canonicalTh);
      html = html.replace(/\{\{CANONICAL_URL_VI\}\}/g, canonicalVi);
      
      const t = UI[lang];
      const currTitle = lang === 'en' ? guide.title_en : (lang === 'th' ? guide.title_th : guide.title_vi);
      const titleRaw = currTitle || guide.title_en || '';
      html = html.replace(/\{\{TITLE\}\}/g, escAttr(titleRaw));
      html = html.replace(/\{\{TITLE_EN\}\}/g, escAttr(titleRaw));
      html = html.replace(/\{\{TITLE_JSON\}\}/g, escJson(titleRaw));
      html = html.replace(/\{\{DATE\}\}/g, guide.date || '');
      html = html.replace(/\{\{UPDATED\}\}/g, guide.updated || guide.date || '');
      html = html.replace(/\{\{OG_LOCALE\}\}/g, t.locale);

      const currContent = lang === 'en' ? guide.content_en : (lang === 'th' ? guide.content_th : guide.content_vi);
      const lede = guide['lede_' + lang] || '';
      const toc = guide['toc_' + lang] || [];
      const faq = guide['faq_' + lang] || [];
      const mins = guide['mins_' + lang] || 1;

      // 검색결과 설명문. 글쓴이가 쓴 요약 문단을 먼저 쓴다.
      // 본문 첫 150자를 잘라 쓰면 문장이 중간에서 끊긴 채 검색결과에 나온다.
      let description = guide['description_' + lang] || lede || guide['summary_' + lang];
      if (!description && currContent) description = currContent.replace(/<[^>]*>?/gm, '').trim();
      description = String(description).replace(/\s+/g, ' ').trim();
      if (description.length > 165) {
        const cut = description.slice(0, 165);
        const stop = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('。'), cut.lastIndexOf(', '));
        // 태국어는 마침표를 쓰지 않아 문장 끝을 못 찾는다. 그때는 마지막 띄어쓰기에서 자른다
        // (165번째 글자 바로 뒤가 띄어쓰기면 이미 단어 끝이므로 그 자리에서 자른다)
        const space = description.lastIndexOf(' ', 165);
        if (stop > 90) description = cut.slice(0, stop + 1).trim();
        else if (space > 90) description = description.slice(0, space).trim();
        else description = cut.trim();
      }
      html = html.replace(/\{\{DESCRIPTION\}\}/g, escAttr(description));
      html = html.replace(/\{\{DESCRIPTION_JSON\}\}/g, escJson(description));

      // 날짜 표기 — 고친 날이 있으면 그날을 보여준다
      const showUpdated = guide.updated && guide.updated !== guide.date;
      html = html.replace(/\{\{DATE_LABEL\}\}/g,
        escAttr((showUpdated ? t.updated : t.date) + ' ' + (showUpdated ? guide.updated : guide.date)));
      html = html.replace(/\{\{READ_TIME\}\}/g, escAttr(t.read(mins)));

      // 요약 문단
      html = html.replace(/\{\{LEDE_HTML\}\}/g,
        lede ? '<p class="lede">' + escHtml(lede) + '</p>' : '');

      // 목차 — 항목이 셋 미만이면 넣지 않는다. 목록이 짧으면 방해만 된다.
      let tocHtml = '';
      if (toc.length >= 3) {
        tocHtml = '<details class="toc" open><summary>' + escHtml(t.toc) + '</summary><ol>' +
          toc.map(s => '<li><a href="#' + s.id + '">' + escHtml(s.text) + '</a></li>').join('') +
          '</ol></details>';
      }
      html = html.replace(/\{\{TOC_HTML\}\}/g, tocHtml);

      // og:image 와 구조화 데이터에는 절대주소가 필요하다.
      // 본문 <img> 는 같은 출처의 경로로 둔다 — 절대주소로 두면 브라우저가
      // 굳이 바깥 도메인으로 한 번 더 나갔다 온다.
      // 언어별 그림이 있으면 그것을 쓰고, 없으면 공용 image 로 되돌아간다.
      const langImage = guide['image_' + lang] || guide.image;
      const imgSrc = (langImage && langImage.startsWith('news/'))
        ? '/link/' + langImage
        : (langImage || '');
      const imgUrl = imgSrc.startsWith('/link/') ? 'https://www.koricare.kr' + imgSrc : imgSrc;
      html = html.replace(/\{\{IMAGE_URL\}\}/g, imgUrl);
      html = html.replace(/\{\{IMAGE_SRC\}\}/g, imgSrc);
      
      let catName = guide.tag ? guide.tag : (guide.category.charAt(0).toUpperCase() + guide.category.slice(1));
      html = html.replace(/\{\{CATEGORY_NAME\}\}/g, catName);

      // ── 눈에 보이는 경로 ────────────────────────────────
      // 구조화 데이터의 BreadcrumbList 와 같은 경로여야 한다.
      // 스키마에만 있고 화면에 없으면 구글이 무시한다.
      const hubUrl = `/link/${lang}/guides/`;
      const catLabel = t.cat[guide.category] || catName;
      const crumbHtml =
        '<nav class="crumbs" aria-label="Breadcrumb">' +
        `<a href="${homeUrlFor(lang)}">${escHtml(t.home)}</a>` +
        '<span class="sep" aria-hidden="true">›</span>' +
        `<a href="${hubUrl}">${escHtml(t.guides)}</a>` +
        '<span class="sep" aria-hidden="true">›</span>' +
        `<span class="here">${escHtml(catLabel)}</span>` +
        '</nav>';
      html = html.replace(/\{\{BREADCRUMB_HTML\}\}/g, crumbHtml);

      // ── 구조화 데이터 ──────────────────────────────────
      const articleNode = {
        '@type': 'Article',
        '@id': currCanonical + '#article',
        headline: titleRaw,
        description: description,
        image: imgUrl ? [imgUrl] : undefined,
        datePublished: (guide.date || '') + 'T00:00:00+09:00',
        dateModified: (guide.updated || guide.date || '') + 'T00:00:00+09:00',
        inLanguage: lang,
        isAccessibleForFree: true,
        mainEntityOfPage: { '@type': 'WebPage', '@id': currCanonical },
        author: { '@type': 'Organization', name: 'Kori Care', url: 'https://www.koricare.kr' },
        publisher: {
          '@type': 'Organization',
          name: 'Kori Care',
          url: 'https://www.koricare.kr',
          logo: {
            '@type': 'ImageObject',
            url: 'https://www.koricare.kr/link/koricare_main_logo_nobg.png'
          }
        },
        // 음성 검색이 읽어 줄 부분. 제목과 요약 문단만 지정한다.
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1.main-title', '.lede']
        }
      };
      if (!articleNode.image) delete articleNode.image;

      const breadcrumbNode = {
        '@type': 'BreadcrumbList',
        '@id': currCanonical + '#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t.home, item: 'https://www.koricare.kr' + homeUrlFor(lang) },
          { '@type': 'ListItem', position: 2, name: t.guides, item: 'https://www.koricare.kr' + hubUrl },
          { '@type': 'ListItem', position: 3, name: catLabel, item: currCanonical }
        ]
      };

      const graph = [articleNode, breadcrumbNode];
      // 절차 스키마. 원고에 <!-- HOWTO --> 표시가 있을 때만 붙는다.
      // "어떻게 신청하나" 류의 질문에 검색·AI 가 단계를 그대로 물어 간다.
      const howto = guide['howto_' + lang];
      if (howto && Array.isArray(howto.steps) && howto.steps.length >= 2) {
        graph.push({
          '@type': 'HowTo',
          '@id': currCanonical + '#howto',
          name: howto.name || currTitle,
          inLanguage: lang,
          step: howto.steps.map((s, i) => ({
            '@type': 'HowToStep',
            position: i + 1,
            name: s.name,
            text: s.text
          }))
        });
      }
      if (faq.length) {
        graph.push({
          '@type': 'FAQPage',
          '@id': currCanonical + '#faq',
          mainEntity: faq.map(f => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a }
          }))
        });
      }
      const schemaJson = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2)
        .replace(/</g, '\\u003c');   // script 블록 안에서 태그로 해석되지 않게
      html = html.replace(/\{\{SCHEMA_GRAPH\}\}/g, () => schemaJson);

      let contentHtml = currContent || '';
      contentHtml = contentHtml.replace(/src="news\//g, 'src="/link/news/');
      contentHtml = contentHtml.replace(/href="news\//g, 'href="/link/news/');
      html = html.replace(/\{\{CONTENT\}\}/g, contentHtml);

      // 관련 글. 목록에 없는 id 나 그 언어에 제목이 없는 글은 조용히 건너뛴다 —
      // 나중에 글을 지우거나 이름을 바꿔도 죽은 링크가 남지 않는다.
      {
        const rel = (RELATED[guide.id] || [])
          .map(rid => guides.find(x => x.id === rid))
          .filter(x => x && (x['title_' + lang] || x.title_en));
        let relHtml = '';
        if (rel.length) {
          const items = rel.map(x => {
            const rt = x['title_' + lang] || x.title_en;
            const url = `/link/${lang}/guides/${x.category}/${x.id}/`;
            return `      <a href="${url}">${escHtml(rt)}</a>`;
          }).join('\n');
          relHtml = `<nav class="related" aria-label="${escAttr(RELATED_LABEL[lang])}">\n` +
                    `    <div class="related-label">${escHtml(RELATED_LABEL[lang])}</div>\n` +
                    `    <div class="related-grid">\n${items}\n    </div>\n  </nav>`;
        }
        html = html.replace(/\{\{RELATED_HTML\}\}/g, () => relHtml);
      }

      html = html.replace(/\{\{CATEGORY\}\}/g, guide.category);
      html = html.replace(/\{\{ID\}\}/g, guide.id);
      
      // 언어 전환. 머리의 드롭다운과 글 끝의 줄글 두 곳에 같은 링크를 놓는다.
      // 드롭다운은 눈에 잘 띄고, 글 끝의 링크는 다 읽은 사람이 쓰는 자리다.
      const others = ['en', 'th', 'vi'].filter(l => l !== lang);
      const otherUrl = l => `/link/${l}/guides/${guide.category}/${guide.id}/`;

      html = html.replace(/\{\{CURRENT_LANG_NAME\}\}/g, LANG_NAME[lang]);
      html = html.replace(/\{\{OTHER_LANG_LINKS\}\}/g,
        others.map(l => `<a href="${otherUrl(l)}" class="lang-option" hreflang="${l}">${LANG_NAME[l]}</a>`).join(''));
      html = html.replace(/\{\{FOOT_LANG_LABEL\}\}/g, escHtml(t.otherLangs));
      html = html.replace(/\{\{FOOT_LANG_LINKS\}\}/g,
        others.map(l => `<a href="${otherUrl(l)}" hreflang="${l}">${LANG_NAME[l]}</a>`).join('<span class="sep"> · </span>'));
      html = html.replace(/\{\{BACK_LABEL\}\}/g, escHtml(t.back));
      html = html.replace(/\{\{LANG_HOME_URL\}\}/g, homeUrlFor(lang));

      const outputPath = path.join(guideDir, 'index.html');
      fs.writeFileSync(outputPath, html, 'utf-8');
      
      // lastmod 가 없으면 구글은 이 글이 언제 바뀌었는지 알 수 없어서
      // 다시 긁을 우선순위를 매기지 못한다. 고친 글이 반영되는 데 오래 걸린다.
      // 원고 앞머리의 updated 를 그대로 쓴다 — 없으면 date.
      // 사진 사이트맵. 대표 사진과 본문 사진을 모아 이 페이지에 딸린 이미지로 알린다.
      // 구글 이미지 검색은 페이지를 읽어도 사진을 따로 색인하지 않는 경우가 많다.
      const pageImages = [];
      if (imgUrl) pageImages.push(imgUrl);
      for (const m of contentHtml.matchAll(/<img\s[^>]*src="([^"]+)"/g)) {
        let u = m[1];
        if (u.startsWith('/link/')) u = 'https://www.koricare.kr' + u;
        if (u.startsWith('https://www.koricare.kr/') && !pageImages.includes(u)) pageImages.push(u);
      }
      sitemapUrls.push({
        loc: currCanonical,
        lastmod: guide.updated || guide.date || null,
        changefreq: 'monthly',
        priority: 0.7,
        images: pageImages
      });
      
      // Store link for hub page
      const title = lang === 'en' ? guide.title_en : (lang === 'th' ? guide.title_th : guide.title_vi) || guide.title_en;
      hubLinks[lang].push({
        url: currCanonical,
        title: title,
        date: guide.date,
        category: guide.category,
        id: guide.id,
        image: guide.image,
        desc: description,
        mins: mins
      });
    });
  });

  // Generate Hub pages
  langs.forEach(lang => {
    const hubDir = path.join(BASE_DIR, lang, 'guides');
    ensureDir(hubDir);
    
    // Translations for categories and descriptions
    const t = {
      en: {
        title: "Kori Care Guides",
        back: "← Back to Home",
        korea_title: "Living in Korea",
        korea_desc: "Essential information for a smooth and safe life in South Korea. From navigating healthcare and insurance to understanding your legal labor rights as a foreign resident.",
        safety_title: "Safety & Money",
        safety_desc: "How to protect your money, your identity and yourself in Korea — scams, banking and what to do if something goes wrong.",
        travel_title: "Travel & Leisure",
        travel_desc: "Discover the best places to visit during your weekends and holidays. We provide budget-friendly itineraries, transportation tips, and hidden local gems.",
        desc_hospital: "A comprehensive guide to medical costs, ER usage, and pharmacy rules for foreigners with or without NHIS.",
        desc_severance: "Learn how to claim your EPS Departure Guarantee Insurance legally and safely before leaving Korea.",
        desc_incheon: "A perfect 1-day itinerary to see the ocean, ride the Wolmido Viking, and eat Jajangmyeon in Chinatown.",
        desc_seoul: "Explore Gyeongbokgung, Bukchon, and Cheonggyecheon on a budget with this free photo course.",
        desc_scam: "How voice phishing and identity theft work in Korea, the penalties, and how to protect your account and ARC."
      },
      th: {
        title: "คู่มือ Kori Care",
        back: "← กลับสู่หน้าหลัก",
        korea_title: "การใช้ชีวิตในเกาหลี",
        korea_desc: "ข้อมูลสำคัญเพื่อการใช้ชีวิตที่ราบรื่นและปลอดภัยในเกาหลีใต้ ตั้งแต่การใช้บริการด้านสุขภาพและประกัน ไปจนถึงการทำความเข้าใจสิทธิแรงงานตามกฎหมายของคุณในฐานะชาวต่างชาติ",
        safety_title: "ความปลอดภัยและการเงิน",
        safety_desc: "วิธีปกป้องเงิน ข้อมูลส่วนตัว และตัวคุณเองในเกาหลี ทั้งเรื่องมิจฉาชีพ ธนาคาร และสิ่งที่ต้องทำเมื่อเกิดปัญหา",
        travel_title: "การท่องเที่ยวและการพักผ่อน",
        travel_desc: "ค้นพบสถานที่ท่องเที่ยวที่ดีที่สุดในช่วงวันหยุดสุดสัปดาห์และวันหยุดยาว เรามีแผนการเดินทางที่ประหยัดงบ เคล็ดลับการเดินทาง และสถานที่ลับยอดฮิตของคนท้องถิ่น",
        desc_hospital: "คู่มือที่ครอบคลุมเกี่ยวกับค่ารักษาพยาบาล การใช้ห้องฉุกเฉิน และกฎของร้านขายยาสำหรับชาวต่างชาติที่มีและไม่มี NHIS",
        desc_severance: "เรียนรู้วิธีการขอรับเงินประกันการเดินทางกลับ EPS อย่างถูกต้องตามกฎหมายและปลอดภัยก่อนเดินทางออกจากเกาหลี",
        desc_incheon: "แผนการเดินทาง 1 วันที่สมบูรณ์แบบเพื่อไปดูทะเล เล่นเครื่องเล่นไวกิ้งที่วอลมิโด และกินจาจังมยอนในไชน่าทาวน์",
        desc_seoul: "สำรวจคยองบกกุง บุกชอน และชองกเยชอนแบบประหยัดงบด้วยคอร์สถ่ายรูปฟรีนี้"
      },
      vi: {
        title: "Hướng dẫn Kori Care",
        back: "← Quay lại Trang chủ",
        korea_title: "Cuộc sống tại Hàn Quốc",
        korea_desc: "Thông tin thiết yếu để có một cuộc sống suôn sẻ và an toàn tại Hàn Quốc. Từ việc điều hướng chăm sóc sức khỏe và bảo hiểm đến việc hiểu quyền lợi lao động hợp pháp của bạn với tư cách là người cư trú nước ngoài.",
        safety_title: "An toàn & Tài chính",
        safety_desc: "Cách bảo vệ tiền bạc, danh tính và bản thân bạn tại Hàn Quốc — lừa đảo, ngân hàng và những việc cần làm khi có sự cố.",
        travel_title: "Du lịch & Giải trí",
        travel_desc: "Khám phá những địa điểm tham quan tốt nhất trong những ngày cuối tuần và ngày lễ. Chúng tôi cung cấp các lịch trình tiết kiệm, mẹo di chuyển và những viên ngọc ẩn giấu của địa phương.",
        desc_hospital: "Hướng dẫn toàn diện về chi phí y tế, sử dụng phòng cấp cứu và các quy định tại hiệu thuốc cho người nước ngoài có hoặc không có NHIS.",
        desc_severance: "Tìm hiểu cách yêu cầu Bảo hiểm Bảo lãnh Xuất cảnh EPS của bạn một cách hợp pháp và an toàn trước khi rời khỏi Hàn Quốc.",
        desc_incheon: "Lịch trình 1 ngày hoàn hảo để ngắm biển, đi tàu Viking Wolmido và ăn Jajangmyeon ở Phố Tàu.",
        desc_seoul: "Khám phá Gyeongbokgung, Bukchon và Cheonggyecheon với ngân sách tiết kiệm cùng khóa học chụp ảnh miễn phí này."
      }
    };
    const texts = t[lang];

    const koreaGuides = hubLinks[lang].filter(l => l.category === 'korea').sort((a,b) => new Date(b.date) - new Date(a.date));
    const travelGuides = hubLinks[lang].filter(l => l.category === 'travel').sort((a,b) => new Date(b.date) - new Date(a.date));
    const safetyGuides = hubLinks[lang].filter(l => l.category === 'safety').sort((a,b) => new Date(b.date) - new Date(a.date));
    
    let position = 1;
    const itemListElements = [];

    const buildGuideList = (guides) => {
      return guides.map(l => {
        // 설명문은 글 자체의 요약을 쓴다.
        // 예전에는 id 앞부분으로 고정 문구를 찾았는데, "hospital_seoul" 과
        // "guide_hospital_pharmacy" 가 둘 다 'hospital' 로 걸려 같은 설명이
        // 나왔다. 글이 늘수록 겹칠 수밖에 없는 방식이다.
        let desc = l.desc || '';

        itemListElements.push(`{
          "@type": "ListItem",
          "position": ${position++},
          "item": {
            "@type": "Article",
            "url": "${l.url}",
            "name": "${l.title}"
          }
        }`);

        // 같은 출처의 경로로 둔다. 절대주소로 두면 브라우저가 바깥 도메인으로
        // 한 번 더 나갔다 오고, 로컬에서 확인할 때는 아예 안 뜬다.
        const thumb = l.image ? `/link/${l.image}` : '';
        return `
        <div class="guide-card">
          ${thumb ? `<a href="${l.url}" class="guide-thumb"><img src="${thumb}" alt="" loading="lazy"></a>` : ''}
          <div class="guide-body">
            <a href="${l.url}" class="guide-title">${l.title}</a>
            <p class="guide-desc">${desc}</p>
          </div>
        </div>`;
      }).join('');
    };

    const koreaGuidesHtml = buildGuideList(koreaGuides);
    const travelGuidesHtml = buildGuideList(travelGuides);
    const safetyGuidesHtml = buildGuideList(safetyGuides);

    const hubHtml = `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${texts.title}</title>
<link rel="canonical" href="https://www.koricare.kr/link/${lang}/guides/">
<meta name="description" content="${texts.korea_desc} ${texts.travel_desc}">
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-YESCHJX46K"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-YESCHJX46K');
</script>
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "ItemList",
  "itemListElement": [
    ${itemListElements.join(',\n    ')}
  ]
}
</script>
<style>
  body { font-family: "Inter", system-ui, sans-serif; background: #f8fafc; color: #0f172a; padding: 20px; line-height: 1.6; margin: 0; }
  .container { max-width: 800px; margin: 0 auto; }
  .header-card { background: #002366; color: #ffffff; padding: 20px 22px; border-radius: 14px; margin-bottom: 20px; box-shadow: 0 6px 16px rgba(0,35,102,0.13); }
  .header-card h1 { margin: 0 0 5px 0; font-size: 21px; font-weight: 800; letter-spacing: -0.4px; }
  .header-card p { margin: 0; color: #c7d2fe; font-size: 13.5px; line-height: 1.45; }
  .back-link { display: inline-flex; align-items: center; gap: 8px; padding: 9px 18px 9px 13px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 999px; color: #475569; text-decoration: none; font-weight: 600; font-size: 14px; margin-bottom: 20px; box-shadow: 0 1px 2px rgba(15,23,42,0.05); transition: color .2s, border-color .2s, box-shadow .2s, transform .2s; }
  .back-link svg { width: 16px; height: 16px; flex: none; transition: transform .2s; }
  .back-link:hover { color: #002366; border-color: #c7d7f5; box-shadow: 0 4px 12px rgba(0,35,102,0.13); transform: translateY(-1px); }
  .back-link:hover svg { transform: translateX(-3px); }
  .back-link:active { transform: translateY(0); box-shadow: 0 1px 2px rgba(15,23,42,0.05); }
  .back-link:focus-visible { outline: 2px solid #2f6ad4; outline-offset: 2px; }
  @media (prefers-reduced-motion: reduce) { .back-link, .back-link svg { transition: none; } .back-link:hover { transform: none; } .back-link:hover svg { transform: none; } }
  .section-title { font-size: 22px; font-weight: 800; color: #0f172a; margin: 40px 0 12px 0; border-bottom: 2px solid #e2e8f0; padding-bottom: 10px; }
  .section-desc { font-size: 15px; color: #475569; margin-bottom: 24px; }
</style>
<style>
  .guide-card{display:flex;gap:14px;align-items:flex-start;background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:14px;margin-bottom:14px;box-shadow:0 2px 4px rgba(0,0,0,0.02)}
  .guide-thumb{flex:none;width:96px;height:72px;border-radius:8px;overflow:hidden;display:block;background:#f1f5f9}
  .guide-thumb img{width:100%;height:100%;object-fit:cover;display:block}
  .guide-body{min-width:0;flex:1}
  .guide-title{color:#1e40af;text-decoration:none;font-size:17px;font-weight:700;display:block;margin-bottom:6px;line-height:1.35}
  .guide-desc{color:#475569;font-size:14px;margin:0 0 8px 0;line-height:1.55}
  @media (max-width:480px){
    .guide-thumb{width:76px;height:60px}
    .guide-title{font-size:15.5px}
    .guide-desc{font-size:13.5px}
  }
</style>
</head>
<body>
<div class="container">
  <a href="/link/${lang === 'en' ? 'index.html' : lang + '/index.html'}" class="back-link"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 10H4.6"/><path d="M9.6 15 4.6 10l5-5"/></svg>${texts.back.replace(/^←\s*/, '')}</a>
  
  <div class="header-card">
    <h1>${texts.title}</h1>
    <p>Comprehensive guides for your journey in Korea.</p>
  </div>

  <h2 class="section-title">${texts.korea_title}</h2>
  <p class="section-desc">${texts.korea_desc}</p>
  ${koreaGuidesHtml}

  <h2 class="section-title">${texts.safety_title}</h2>
  <p class="section-desc">${texts.safety_desc}</p>
  ${safetyGuidesHtml}
  <h2 class="section-title">${texts.travel_title}</h2>
  <p class="section-desc">${texts.travel_desc}</p>
  ${travelGuidesHtml}

</div>
</body>
</html>`;
    fs.writeFileSync(path.join(hubDir, 'index.html'), hubHtml, 'utf-8');
    
    // 목록 페이지는 글이 하나라도 바뀌면 같이 바뀐다. 가장 최근 글의 날짜를 쓴다.
    const newest = guides
      .map(g => g.updated || g.date)
      .filter(Boolean)
      .sort()
      .pop() || null;
    sitemapUrls.push({
      loc: `https://www.koricare.kr/link/${lang}/guides/`,
      lastmod: newest,
      changefreq: 'weekly',
      priority: 0.8
    });
  });

  fs.writeFileSync(GUIDES_SITEMAP_PATH, JSON.stringify(sitemapUrls, null, 2), 'utf-8');
  console.log('[Success] Generated data/guides_sitemap.json');

  mergeSitemap(sitemapUrls);
  updateIndexHtml(guides);
}

function mergeSitemap(sitemapUrls) {
  const SITEMAP_PATH = path.join(BASE_DIR, 'sitemap.xml');
  if (!fs.existsSync(SITEMAP_PATH)) return;
  let content = fs.readFileSync(SITEMAP_PATH, 'utf-8');
  
  // Remove all existing guide URLs from sitemap
  content = content.replace(/<url>\s*<loc>[^<]*\/guides\/[^<]*<\/loc>[\s\S]*?<\/url>/g, '');
  
  // Remove any double blank lines left behind
  content = content.replace(/^\s*[\r\n]/gm, '');
  if (!content.endsWith('\n')) content += '\n';
  
  // Create XML for new URLs
  // 사진을 넣으려면 urlset 에 image 이름공간이 선언돼 있어야 한다
  if (!content.includes('xmlns:image=')) {
    content = content.replace('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"');
  }

  const xmlEsc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const newXml = sitemapUrls.map(u => {
    const lm = u.lastmod ? `\n    <lastmod>${u.lastmod}</lastmod>` : '';
    const im = (u.images || []).map(src => `\n    <image:image><image:loc>${xmlEsc(src)}</image:loc></image:image>`).join('');
    return `  <url>\n    <loc>${u.loc}</loc>${lm}\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>${im}\n  </url>`;
  }).join('\n');
  
  // Insert before </urlset>
  content = content.replace('</urlset>', newXml + '\n</urlset>');
  
  fs.writeFileSync(SITEMAP_PATH, content, 'utf-8');
  console.log('[Success] Merged guides into sitemap.xml');
}

function updateIndexHtml(guides) {
  if (!fs.existsSync(INDEX_PATH)) return;
  
  let content = fs.readFileSync(INDEX_PATH, 'utf-8');
  const startM = '<!-- GUIDE_START -->';
  const endM = '<!-- GUIDE_END -->';
  const sIdx = content.indexOf(startM);
  const eIdx = content.indexOf(endM);

  if (sIdx !== -1 && eIdx !== -1) {
    const sortedGuides = guides.slice().sort((a, b) => new Date(b.date) - new Date(a.date));
    const top3 = sortedGuides.slice(0, 3);
    const cardsHtml = top3.map(item => {
      let thumb = item.image || 'https://www.koricare.kr/link/koricare_main_logo_nobg.webp';
      if (thumb.startsWith('news/')) thumb = '/link/' + thumb;
      const title = item.title_en || item.title_ko || item.title_th || item.title_vi;
      let badgeHtml = item.tag ? `<div style="font-size:11px; font-weight:800; color:#2563eb; background:#eff6ff; padding:2px 6px; border-radius:4px; margin-bottom:4px; display:inline-block;">${item.tag}</div>` : '';
      const dateStr = item.date || '';
      
      return `    <a href="en/guides/${item.category}/${item.id}/" class="list-item-card" style="display:flex; flex-direction:row; padding:14px 0; border-bottom:1px solid var(--line); text-decoration:none; transition:all 0.2s ease; align-items:center;">
      <div class="list-thumb" style="width:96px; height:72px; flex-shrink:0; border-radius:12px; background:#f1f5f9; overflow:hidden; margin-right:14px;">
        <img src="${thumb}" alt="${title}" onerror="this.onerror=null;this.src='https://www.koricare.kr/link/koricare_main_logo_nobg.webp';" style="width:100%; height:100%; object-fit:cover; display:block;">
      </div>
      <div style="display:flex; flex-direction:column; flex:1; justify-content:center;">
        <div>${badgeHtml}</div>
        <div class="list-title" style="font-size:16px; font-weight:700; color:var(--ink); line-height:1.4; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; word-break:break-word;">${title}</div>
        <div style="font-size:13px; color:var(--sub); margin-top:6px; font-weight:500;">Kori Care Guide &middot; ${dateStr}</div>
      </div>
    </a>`;
    }).join('\n');

    const updated = content.slice(0, sIdx + startM.length) + 
      '\n  <div class="news-list" id="guide-list" style="display:flex; flex-direction:column; margin-bottom:28px;">\n' + 
      cardsHtml + 
      '\n    <a href="en/guides/index.html" style="display:flex; justify-content:center; align-items:center; gap:8px; padding:14px; background:#ffffff; color:#1e40af; border:1.5px solid #bfdbfe; border-radius:14px; font-weight:800; font-size:15px; text-decoration:none; margin-top:16px; transition:all 0.2s ease; box-shadow:0 2px 6px rgba(37,99,235,0.06);" onmouseover="this.style.background=\'#eff6ff\'; this.style.transform=\'translateY(-2px)\'; this.style.boxShadow=\'0 4px 12px rgba(37,99,235,0.12)\';" onmouseout="this.style.background=\'#ffffff\'; this.style.transform=\'translateY(0)\'; this.style.boxShadow=\'0 2px 6px rgba(37,99,235,0.06)\';">View All Guides ➔</a>\n  </div>\n  ' + content.slice(eIdx);
    
    fs.writeFileSync(INDEX_PATH, updated, 'utf-8');
    
    // Also update th/index.html and vi/index.html
    ['th', 'vi'].forEach(lang => {
      const p = path.join(BASE_DIR, lang, 'index.html');
      if (fs.existsSync(p)) {
        let c = fs.readFileSync(p, 'utf-8');
        let langCards = top3.map(item => {
          let thumb = item.image || 'https://www.koricare.kr/link/koricare_main_logo_nobg.webp';
          if (thumb.startsWith('news/')) thumb = '/link/' + thumb;
          const title = (lang === 'th' ? item.title_th : item.title_vi) || item.title_en;
          let badgeHtml = item.tag ? `<div style="font-size:11px; font-weight:800; color:#2563eb; background:#eff6ff; padding:2px 6px; border-radius:4px; margin-bottom:4px; display:inline-block;">${item.tag}</div>` : '';
          const dateStr = item.date || '';

          return `    <a href="guides/${item.category}/${item.id}/" class="list-item-card" style="display:flex; flex-direction:row; padding:14px 0; border-bottom:1px solid var(--line); text-decoration:none; transition:all 0.2s ease; align-items:center;">
          <div class="list-thumb" style="width:96px; height:72px; flex-shrink:0; border-radius:12px; background:#f1f5f9; overflow:hidden; margin-right:14px;">
            <img src="${thumb}" alt="${title}" onerror="this.onerror=null;this.src='https://www.koricare.kr/link/koricare_main_logo_nobg.webp';" style="width:100%; height:100%; object-fit:cover; display:block;">
          </div>
          <div style="display:flex; flex-direction:column; flex:1; justify-content:center;">
            <div>${badgeHtml}</div>
            <div class="list-title" style="font-size:16px; font-weight:700; color:var(--ink); line-height:1.4; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; word-break:break-word;">${title}</div>
            <div style="font-size:13px; color:var(--sub); margin-top:6px; font-weight:500;">Kori Care Guide &middot; ${dateStr}</div>
          </div>
        </a>`;
        }).join('\n');
        
        let viewAllText = lang === 'th' ? 'ดูคู่มือทั้งหมด ➔' : 'Xem tất cả Hướng dẫn ➔';
        let up = c.slice(0, c.indexOf(startM) + startM.length) + 
          '\n  <div class="news-list" id="guide-list" style="display:flex; flex-direction:column; margin-bottom:28px;">\n' + 
          langCards + 
          `\n    <a href="guides/index.html" style="display:flex; justify-content:center; align-items:center; gap:8px; padding:14px; background:#ffffff; color:#1e40af; border:1.5px solid #bfdbfe; border-radius:14px; font-weight:800; font-size:15px; text-decoration:none; margin-top:16px; transition:all 0.2s ease; box-shadow:0 2px 6px rgba(37,99,235,0.06);" onmouseover="this.style.background='#eff6ff'; this.style.transform='translateY(-2px)'; this.style.boxShadow='0 4px 12px rgba(37,99,235,0.12)';" onmouseout="this.style.background='#ffffff'; this.style.transform='translateY(0)'; this.style.boxShadow='0 2px 6px rgba(37,99,235,0.06)';">${viewAllText}</a>\n  </div>\n  ` + c.slice(c.indexOf(endM));
        fs.writeFileSync(p, up, 'utf-8');
      }
    });

    console.log('[Success] index.html and lang/index.html guide cards synced!');
  }
}

buildGuides();
