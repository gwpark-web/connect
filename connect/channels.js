// ── 채널 데이터 ──────────────────────────────────────────────────────
const channels = [
  { emoji:'🎬', name:'궁금해소',   handle:'@궁금해소', cid:'',       cat:'엔터테인먼트', platform:'yt', subsNum:997000,  subs:'99.7만', views:'85만',  rate:12.4, repeat:4 },
  { emoji:'🍜', name:'평양냉면',   handle:'@pyeongyang', cid:'',     cat:'엔터테인먼트', platform:'yt', subsNum:350000,  subs:'35만',   views:'42만',  rate:9.8,  repeat:0 },
  { emoji:'🌊', name:'지우멍',     handle:'@jiwumung', cid:'',       cat:'커뮤니티·썰', platform:'yt', subsNum:125000,  subs:'12.5만', views:'18만',  rate:14.2, repeat:2 },
  { emoji:'😸', name:'확고냥쇼츠', handle:'@hwakgocat', cid:'',      cat:'엔터테인먼트', platform:'yt', subsNum:67000,   subs:'6.7만',  views:'9만',   rate:11.1, repeat:0 },
  { emoji:'🎤', name:'쇼쇼짱',     handle:'@showshowjjang', cid:'',  cat:'음악',         platform:'ig', subsNum:24000,   subs:'2.4만',  views:'3.2만', rate:8.7,  repeat:1 },
  { emoji:'👗', name:'패피소희',   handle:'@fashionsohi', cid:'',    cat:'패션·뷰티',   platform:'ig', subsNum:180000,  subs:'18만',   views:'22만',  rate:13.5, repeat:0 },
  { emoji:'🎮', name:'겜쟁이남자', handle:'@gameman', cid:'',        cat:'게임·IT',      platform:'yt', subsNum:440000,  subs:'44만',   views:'61만',  rate:10.2, repeat:3 },
  { emoji:'🍳', name:'요리하는곰', handle:'@cooking_bear', cid:'',   cat:'음식·요리',   platform:'yt', subsNum:270000,  subs:'27만',   views:'38만',  rate:15.1, repeat:0 },
  { emoji:'💪', name:'헬스왕김씨', handle:'@healthking', cid:'',     cat:'운동·헬스',   platform:'ig', subsNum:91000,   subs:'9.1만',  views:'13만',  rate:11.8, repeat:1 },
  { emoji:'📱', name:'썰전쟁',     handle:'@ssul_wars', cid:'',      cat:'커뮤니티·썰', platform:'yt', subsNum:530000,  subs:'53만',   views:'71만',  rate:16.3, repeat:0 },
  { emoji:'🌸', name:'뷰티일기',   handle:'@beauty_diary', cid:'',   cat:'패션·뷰티',   platform:'ig', subsNum:112000,  subs:'11.2만', views:'14만',  rate:12.9, repeat:2 },
  { emoji:'🎵', name:'뮤직박스',   handle:'@musicbox_kr', cid:'',    cat:'음악',         platform:'yt', subsNum:83000,   subs:'8.3만',  views:'11만',  rate:9.4,  repeat:0 },
  { emoji:'🎯', name:'삽시간',     handle:'@asaptime',      cid:'UCnLwQwwn3Q4NaTjfEPB9Brg', cat:'미분류',       platform:'yt', subsNum:274,     subs:'274',    views:'87.2만', rate:0,    repeat:0 },
  { emoji:'🎞', name:'씬스틸러',   handle:'@scenestealer', cid:'',    cat:'영화·드라마', platform:'yt', subsNum:610000,  subs:'61만',   views:'78만',  rate:13.8, repeat:2 },
  { emoji:'📼', name:'옛날예능',   handle:'@oldvariety', cid:'',       cat:'방송·예능',   platform:'yt', subsNum:380000,  subs:'38만',   views:'47만',  rate:11.6, repeat:0 },
  { emoji:'🤣', name:'빵터짐',     handle:'@bbangteo', cid:'',         cat:'유머·이슈',   platform:'ig', subsNum:220000,  subs:'22만',   views:'29만',  rate:15.4, repeat:1 },
  { emoji:'🧠', name:'지식한입',   handle:'@knowbite', cid:'',         cat:'지식·정보',   platform:'yt', subsNum:470000,  subs:'47만',   views:'52만',  rate:12.2, repeat:3 },
  { emoji:'🎸', name:'인디사운드', handle:'@indisound', cid:'',        cat:'음악',         platform:'ig', subsNum:150000,  subs:'15만',   views:'19만',  rate:10.8, repeat:0 },
  { emoji:'🍜', name:'한끼요리',   handle:'@onemeal', cid:'',          cat:'음식·요리',   platform:'yt', subsNum:330000,  subs:'33만',   views:'41만',  rate:14.7, repeat:1 },
  { emoji:'🐶', name:'멍냥일기',   handle:'@mungnyang', cid:'',        cat:'동물',         platform:'ig', subsNum:740000,  subs:'74만',   views:'88만',  rate:16.8, repeat:2 },
  { emoji:'⚽', name:'풋살왕',     handle:'@futsalking', cid:'',       cat:'운동·헬스',   platform:'yt', subsNum:190000,  subs:'19만',   views:'24만',  rate:9.6,  repeat:0 },
  { emoji:'💄', name:'데일리뷰티', handle:'@dailybeauty', cid:'',      cat:'패션·뷰티',   platform:'ig', subsNum:290000,  subs:'29만',   views:'35만',  rate:12.5, repeat:1 },
  { emoji:'🎧', name:'플리마스터', handle:'@plimaster', cid:'',        cat:'음악',         platform:'ig', subsNum:110000,  subs:'11만',   views:'16만',  rate:13.1, repeat:0 },
];

let GOAL = 30;   // 캠페인마다 다르다(새 프리미엄 캠페인은 등록한 영상 목표 수)
let _chActiveTab = 0;

// ── 짤 회원 데이터 ──────────────────────────────────────────────────
// 아래는 폴백용 샘플. 실데이터는 data-zeal.json 을 두면 통째로 대체된다
// (수집 도구가 관리자 어드민에서 뽑아 만든 파일 — 저장소에는 커밋하지 않는다).
const ZEAL_MEMBERS = {
  '@궁금해소':    { id:'gung9@zeal.kr',     nick:'궁해소',   phone:'010-2341-5678', channels:['@궁금해소'],                 note:'VIP · 재참여 2회' },
  '@jiwumung':    { id:'jiwu@zeal.kr',       nick:'지우멍',   phone:'010-9876-1234', channels:['@jiwumung'],                  note:'' },
  '@gameman':     { id:'gameman@zeal.kr',    nick:'겜쟁남',   phone:'010-5555-7890', channels:['@gameman','@gameman_shorts'], note:'재참여 3회' },
  '@ssul_wars':   { id:'ssul@zeal.kr',       nick:'썰전쟁',   phone:'010-1111-3344', channels:['@ssul_wars'],                 note:'' },
  '@fashionsohi': { id:'sohi2@zeal.kr',      nick:'패피소희', phone:'010-7788-2211', channels:['@fashionsohi','@sohi_ig'],    note:'패션 카테고리 전문' },
};

// data-zeal.json 은 로컬(localhost) 에만 둔다. 공개 배포에는 없으므로
// 거기서는 fetch 자체를 건너뛰어 404 콘솔 노이즈를 남기지 않는다.
(async function loadZealMembers() {
  // 서버가 있으면 짤 회원은 서버에서만(관리자 로그인 후 zealSyncFromServer) 받는다 — 광고주 브라우저에는 내려보내지 않는다.
  // 서버가 없을 때만(로컬 데모) 아래 파일을 읽는다.
  if (typeof Api !== 'undefined' && Api.enabled && await Api.ping()) return;
  var h = location.hostname;
  if (h !== 'localhost' && h !== '127.0.0.1') return;   // 공개 배포 → 샘플 폴백
  try {
    const r = await fetch('data-zeal.json', { cache: 'no-store' });
    if (!r.ok) return;
    const data = await r.json();
    if (!data || typeof data !== 'object' || !Object.keys(data).length) return;
    Object.keys(ZEAL_MEMBERS).forEach(k => delete ZEAL_MEMBERS[k]);
    Object.assign(ZEAL_MEMBERS, data);
    // 관리자가 이미 결과 화면을 보고 있으면 새 데이터로 다시 그린다
    if (document.getElementById('chResultContent') && typeof renderResultPanel === 'function') {
      try { renderResultPanel(); } catch (e) {}
    }
  } catch (e) { /* 폴백 유지 */ }
})();

// 짤 회원 정보를 화면 메모리·패널에서 모두 지운다(로그아웃하거나 관리자가 아닌 계정으로 바뀔 때)
function zealClear() {
  Object.keys(ZEAL_MEMBERS).forEach(k => delete ZEAL_MEMBERS[k]);
  ['zealPanelNick', 'zealPanelId', 'zealPanelPhone', 'zealPanelCid', 'zealPanelNote'].forEach(id => { const el = document.getElementById(id); if (el) el.textContent = ''; });
  const memo = document.getElementById('zealMemoHistory'); if (memo) memo.innerHTML = '';
  const input = document.getElementById('zealMemoInput'); if (input) input.value = '';
  try { closeZealPanel(); } catch (e) {}
}

// 서버의 짤 회원 목록(관리자만 받을 수 있다)으로 화면 데이터를 바꾼다
async function zealSyncFromServer() {
  if (typeof Api === 'undefined' || !Api.enabled || !Api.isAdmin()) return false;
  const r = await Api.req('/api/zeal/members');
  if (!r.ok || !r.data) return false;
  Object.keys(ZEAL_MEMBERS).forEach(k => delete ZEAL_MEMBERS[k]);
  Object.assign(ZEAL_MEMBERS, r.data.members || {});
  if (document.getElementById('chResultContent') && typeof renderResultPanel === 'function') {
    try { renderResultPanel(); } catch (e) {}
  }
  return true;
}

// 상세 페이지는 광고주·관리자가 공유하므로 진입 경로로 역할을 판정한다.
// 짤 회원 정보는 연락처·이메일을 포함하므로 광고주 화면에는 마크업 자체를 내보내지 않는다.
function isAdminViewer() {
  return document.body.dataset.viewerRole === 'admin';
}

// 짤 회원 조회 키 — CID(유튜브 채널 ID) 우선, 없으면 핸들(데모 폴백).
// 실데이터 data-zeal.json 은 CID 로 키가 잡히고, 샘플은 핸들로 잡혀 둘 다 맞는다.
function zealKey(ch) {
  if (ch && ch.cid && ZEAL_MEMBERS[ch.cid]) return ch.cid;
  if (ch && ZEAL_MEMBERS[ch.handle]) return ch.handle;
  return '';
}

function zealBadgeHtml(ch) {
  if (!isAdminViewer()) return '';
  const key = zealKey(ch);
  if (key) {
    return `<button class="zeal-badge zeal-badge--member" data-fn="openZealPanel" data-stop="1" data-args="${encodeURIComponent(key)}">짤</button>`;
  }
  return `<span class="zeal-badge zeal-badge--none">-</span>`;
}

// ── 짤 회원 사이드패널 함수 (channels.js에서 공유 — admin/site 양쪽) ──
function openZealPanel(keyEnc) {
  if (!isAdminViewer()) return;
  const handle = decodeURIComponent(keyEnc);
  const m = ZEAL_MEMBERS[handle];
  if (!m) return;
  document.getElementById('zealPanelNick').textContent     = m.nick;
  document.getElementById('zealPanelId').textContent       = m.id;
  document.getElementById('zealPanelPhone').textContent    = m.phone;
  document.getElementById('zealPanelNote').textContent     = m.note || '-';
  // CID 는 내부 기록용이라 표에는 두지 않고, 짤 회원을 열었을 때만 보여 준다
  const chRow = (typeof channels !== 'undefined' ? channels : []).find(c => zealKey(c) === handle);
  const cidTxt = (chRow && chRow.cid) || (/^UC[0-9A-Za-z_-]{22}$/.test(handle) ? handle : '');
  document.getElementById('zealPanelCid').textContent      = cidTxt || '-';
  document.getElementById('zealPanelHandle').value         = handle;
  _renderZealMemoHistory(handle);
  document.getElementById('zealSheet').removeAttribute('hidden');
}

function closeZealPanel() {
  const el = document.getElementById('zealSheet');
  if (el) el.setAttribute('hidden', '');
}

// 서버 모드(관리자 로그인): 메모를 서버에 저장해 다른 관리자·다른 PC에서도 보이게 한다.
// 서버가 없으면 이 브라우저(localStorage)에만 저장한다(데모).
const _zealServerMode = async () => Api.enabled && Api.isLoggedIn() && Api.isAdmin() && (Api.isUp() || await Api.ping());
const _fmtMemoDate = iso => {
  const d = new Date(iso); if (isNaN(d)) return String(iso || '');
  const pad = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

async function saveZealMemo() {
  const handle = document.getElementById('zealPanelHandle').value;
  const ta = document.getElementById('zealMemoInput');
  const text = (ta.value || '').trim();
  if (!text) return;
  if (await _zealServerMode()) {
    const r = await Api.req('/api/zeal-memos', { method: 'POST', body: { key: handle, text } });
    if (!r.ok) { alert(r.error || '메모 저장에 실패했습니다.'); return; }
    ta.value = '';
    _renderZealMemoItems((r.data.memos || []).map(m => ({ text: m.text, date: _fmtMemoDate(m.date) })));
    return;
  }
  const key = 'zealMemo:' + handle;
  let history = [];
  try { history = JSON.parse(localStorage.getItem(key) || '[]'); } catch(_) {}
  history.unshift({ text, date: _fmtMemoDate(new Date()) });
  try { localStorage.setItem(key, JSON.stringify(history)); } catch(_) {}
  ta.value = '';
  _renderZealMemoItems(history);
}

async function _renderZealMemoHistory(handle) {
  if (await _zealServerMode()) {
    const r = await Api.req('/api/zeal-memos?key=' + encodeURIComponent(handle));
    _renderZealMemoItems(r.ok ? (r.data.memos || []).map(m => ({ text: m.text, date: _fmtMemoDate(m.date) })) : []);
    return;
  }
  let history = [];
  try { history = JSON.parse(localStorage.getItem('zealMemo:' + handle) || '[]'); } catch(_) {}
  _renderZealMemoItems(history);
}

function _renderZealMemoItems(history) {
  const el = document.getElementById('zealMemoHistory');
  if (!el) return;
  if (!history.length) {
    el.innerHTML = '<div class="zeal-memo-empty">작성된 메모가 없습니다.</div>';
    return;
  }
  el.innerHTML = history.map(h => `
    <div class="zeal-memo-item">
      <div class="zeal-memo-date">${h.date}</div>
      <div class="zeal-memo-text">${String(h.text).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/\n/g,'<br>')}</div>
    </div>`).join('');
}

// ── 채널별 검토용 영상 더미 데이터 (드라이브 링크) ──────────────────
const CH_VIDEO = {
  0: { url: 'https://drive.google.com/file/d/dummy_0/view', title: '궁금해소 × 토이스토리5 공식 협업 영상', dur: '12:34' },
  2: { url: 'https://drive.google.com/file/d/dummy_2/view', title: '지우멍 × 토이스토리5 브이로그 영상',  dur: '8:17'  },
  6: { url: 'https://drive.google.com/file/d/dummy_6/view', title: '겜쟁이남자 × 토이스토리5 협업 영상', dur: '15:02' },
  9: { url: null }, // 영상 준비 중
};

// ── 채널별 배포 링크 더미 데이터 (게시물 URL + 업로드 시각) ─────────────
// TODO: 어드민 구축 시 API 응답으로 대체
const CH_POST = {
  0:  { url: 'https://www.youtube.com/shorts/dR7kGv2x3Hs', uploadedAt: '2025-07-18 10:30' },
  1:  { url: 'https://www.youtube.com/shorts/pLm4nQ8rWZo', uploadedAt: '2025-07-18 14:20' },
  2:  { url: 'https://www.youtube.com/shorts/tKc9bJ6vNxY', uploadedAt: '2025-07-19 09:15' },
  3:  { url: 'https://www.youtube.com/shorts/aHs5mR2pQeL', uploadedAt: '2025-07-19 11:00' },
  4:  { url: 'https://www.instagram.com/reel/Cxk7mNpWqR8/', uploadedAt: '2025-07-19 15:30' },
  5:  { url: 'https://www.instagram.com/reel/Dyk9pLqVwS3/', uploadedAt: '2025-07-20 08:30' },
  6:  { url: 'https://www.youtube.com/shorts/gVr3hM7nBwP', uploadedAt: '2025-07-20 11:45' },
  7:  { url: 'https://www.youtube.com/shorts/jFq8sN4mCkE', uploadedAt: '2025-07-20 14:20' },
  8:  { url: 'https://www.tiktok.com/@healthking/video/7259384710234', uploadedAt: '2025-07-21 10:00' },
  9:  { url: 'https://www.youtube.com/shorts/nWx2vB6kHrT', uploadedAt: '2025-07-21 13:15' },
  10: { url: 'https://www.instagram.com/reel/Ezp4qMsRtU7/', uploadedAt: '2025-07-22 09:00' },
  11: { url: 'https://www.youtube.com/shorts/oBn5tC9jLqM', uploadedAt: '2025-07-22 12:30' },
};

// 서버 없이(데모) 영상 링크가 들어간 채널 인덱스. 처음엔 비어 있다 — 승인된 채널은 리포트를 올리기 전까지 '-' 행으로만 보인다(11-30 흐름).
let _simPosted = new Set();

// ── 채널별 수정 요청 히스토리 (더미: 시간순 누적) ────────────────────
// 채널별 의견(광고주·관리자가 수정 요청과 별개로 남기는 글): { 채널 index: [{by, name, text, ts, sid?}] }
const chComments = {};

const chRevisions = {
  0: [
    { round: 1, ts: '2025-07-14 14:32', text: '인트로 부분 브랜드 로고 노출 시간이 짧습니다. 3초 이상으로 늘려주세요.' },
  ],
  6: [
    { round: 1, ts: '2025-07-10 11:15', text: '제품 클로즈업 씬이 누락되었습니다. 편집본에 추가 부탁드립니다.' },
    { round: 2, ts: '2025-07-12 16:48', text: '브랜드 멘션 타이밍이 영상 초반으로 당겨져야 합니다. 1분 이내 언급 부탁드려요.' },
  ],
  16: [
    { round: 1, ts: '2025-07-16 09:40', text: '자막 글씨가 작아 모바일에서 읽기 어렵습니다. 크기를 키워주세요.' },
  ],
  20: [
    { round: 1, ts: '2025-07-17 13:05', text: '경기 장면에 사용된 배경음악이 저작권 확인이 필요합니다. 교체 부탁드립니다.' },
  ],
  21: [
    { round: 1, ts: '2025-07-17 15:22', text: '제품 사용 장면이 너무 짧습니다. 최소 5초 이상 노출해 주세요.' },
    { round: 2, ts: '2025-07-18 10:05', text: '컷 전환이 빨라 제품명이 보이지 않습니다. 해당 구간 속도를 낮춰주세요.' },
  ],
  22: [
    { round: 1, ts: '2025-07-18 16:50', text: '영상 마지막 브랜드 로고가 누락되었습니다. 아웃트로에 추가해 주세요.' },
  ],
};

// ── 상태 ─────────────────────────────────────────────────────────────
const chState = {};
channels.forEach((_, i) => { chState[i] = 'pending'; });

const chReviewState = {}; // '최종 확정 중'→'제작 중'→'검토 필요'→[수정시]'수정 중'→'검토 필요'→[승인]'업로드 대기'→'업로드 완료'

// ── 데모 초기 상태 (탭2·탭3 바로 확인 가능하도록 일부 시딩) ─────────────
// 검토 현황(탭2)의 다섯 상태를 모두 볼 수 있도록 상태별로 채널을 배분한다
[0, 2, 5, 6, 9, 11, 12].forEach(i => { chState[i] = 'selected'; chReviewState[i] = '승인 완료'; });
[1, 3, 4, 7].forEach(i => { chState[i] = 'selected'; chReviewState[i] = '제작 중'; });
[13, 14, 15].forEach(i => { chState[i] = 'selected'; chReviewState[i] = '최종 확정 중'; });
[16, 17, 18, 19].forEach(i => { chState[i] = 'selected'; chReviewState[i] = '검토 필요'; });
[20, 21, 22].forEach(i => { chState[i] = 'selected'; chReviewState[i] = '수정 중'; });

let _chChecked      = new Set();
let _chPendingIdx   = null;
// 캠페인 제작 영상 링크 — 채널 개별이 아니라 캠페인 1개 통일. 검토 시 이 링크를 연다.
const CH_VIDEO_LINK_KEY = 'cs_ch_video_link';
let _chVideoLink = '';
try { _chVideoLink = localStorage.getItem(CH_VIDEO_LINK_KEY) || ''; } catch (e) {}
let _chFilterStatus = '';
let _chReviewFilter = '';
let _chSort         = 'subs';
let _chSortDir      = 'desc';


// ── 프리미엄 캠페인별 상태 ────────────────────────────────────────────
// 채널 선정·검토·결과 3단계 화면(#p-channels)은 한 장짜리라, 캠페인을 바꿔 열 때 이 화면이 쓰는 상태를 통째로 바꿔 끼운다.
//  · 'demo' : 기본 예시 캠페인(원래 데이터)
//  · 그 외  : 관리자가 보고서로 등록한 새 프리미엄 캠페인 — 채널 0개로 시작해서 [채널 업로드]로 채운다
// 상태는 이 브라우저 탭 안에서만 유지된다(서버 저장은 아직 없다 — 선정·검토 상태 저장은 별도 작업).
const PM = { current: 'demo', store: new Map(), demoHeader: null };
const _pmObjs = () => ({ chState, chReviewState, CH_VIDEO, CH_POST, chRevisions, chComments, CH_PREMIUM });

function _pmCapture() {
  const snap = {
    channels: channels.slice(), goal: GOAL, simPosted: new Set(_simPosted), checked: new Set(_chChecked),
    filter: _chFilterStatus, rvFilter: _chReviewFilter, sort: _chSort, sortDir: _chSortDir,
    tab: _chActiveTab, platFilter: _pmPlatformFilter, subTab: _pmActiveSubTab, videoLink: _chVideoLink,
  };
  const o = _pmObjs();
  Object.keys(o).forEach(k => { snap[k] = Object.assign({}, o[k]); });
  return snap;
}

function _pmApply(s) {
  channels.length = 0; channels.push(...s.channels);
  const o = _pmObjs();
  Object.keys(o).forEach(k => { Object.keys(o[k]).forEach(key => { delete o[k][key]; }); Object.assign(o[k], s[k]); });
  GOAL = s.goal; _simPosted = new Set(s.simPosted); _chChecked = new Set(s.checked);
  _chFilterStatus = s.filter; _chReviewFilter = s.rvFilter; _chSort = s.sort; _chSortDir = s.sortDir;
  _chActiveTab = s.tab; _pmPlatformFilter = s.platFilter; _pmActiveSubTab = s.subTab; _chVideoLink = s.videoLink;
}

const _pmEmpty = goal => ({
  channels: [], goal, simPosted: new Set(), checked: new Set(), filter: '', rvFilter: '', sort: 'subs', sortDir: 'desc',
  tab: 0, platFilter: 'all', subTab: 'videos', videoLink: '',
  chState: {}, chReviewState: {}, CH_VIDEO: {}, CH_POST: {}, chRevisions: {}, chComments: {}, CH_PREMIUM: {},
});

// 헤더(이름·상태·목표·플랫폼)와 "/ 30" 같은 정적 문구를 현재 캠페인에 맞춘다. vals 가 없으면 데모 원래 문구로 되돌린다.
function _pmApplyHeader(vals) {
  const root = document.getElementById('p-channels');
  if (!root) return;
  const q = s => root.querySelector(s);
  if (!PM.demoHeader) {
    PM.demoHeader = {
      name: q('.cd-name')?.textContent, badge: q('#chCampaignBadge')?.textContent, badgeCls: q('#chCampaignBadge')?.className,
      meta: q('.cd-meta')?.textContent, plats: q('[data-platforms]')?.dataset.platforms,
      tax: q('#taxBtnPremium')?.dataset.args,
    };
  }
  const d = PM.demoHeader;
  const BADGE = { recruiting: ['모집 중', 'running'], 'channel-select': ['채널 선정 중', 'running'], progress: ['진행 중', 'running'], done: ['완료', 'done'] };
  const nameEl = q('.cd-name'), badge = q('#chCampaignBadge'), meta = q('.cd-meta'), hd = q('[data-platforms]'), tax = q('#taxBtnPremium');
  if (vals) {
    const [bt, bc] = BADGE[vals.status] || BADGE['channel-select'];
    if (nameEl) nameEl.textContent = vals.title;
    if (badge) { badge.textContent = bt; badge.className = 'cd-badge ' + bc; }
    if (meta) meta.textContent = `프리미엄 채널 · 영상 목표 ${GOAL}개`;
    if (hd) hd.dataset.platforms = (vals.platforms || []).join(',');
    if (tax) tax.dataset.args = '집계 예정|taxBtnPremium';
  } else {
    if (nameEl) nameEl.textContent = d.name;
    if (badge) { badge.textContent = d.badge; badge.className = d.badgeCls; }
    if (meta) meta.textContent = d.meta;
    if (hd) hd.dataset.platforms = d.plats || '';
    if (tax && d.tax) tax.dataset.args = d.tax;
  }
  root.querySelectorAll('.ch-tab-hero-div').forEach(el => { el.textContent = ' / ' + GOAL; });
  const banner = document.getElementById('chCompleteBanner');
  if (banner) banner.textContent = `✅ ${GOAL}개 선정이 완료되었습니다. 선정된 채널부터 순차적으로 제작이 진행됩니다.`;
}

// 보여 줄 캠페인으로 전환한다. key='demo' 또는 새 캠페인 키, vals={title,status,goalVids,platforms}
function pmEnsureContext(key, vals) {
  const sameKey = PM.current === key;
  if (!sameKey) {
    PM.store.set(PM.current, _pmCapture());
    _pmApply(PM.store.get(key) || _pmEmpty(vals ? vals.goalVids : 30));
    PM.current = key;
  }
  if (key !== 'demo' && vals) GOAL = vals.goalVids || 30;     // 카드에서 목표를 고쳤다면 반영
  if (!sameKey || vals) {
    _pmApplyHeader(key === 'demo' ? null : vals);
    if (!sameKey && typeof chSwitchTab === 'function') chSwitchTab(_chActiveTab);
  }
}

// 로그아웃·계정 전환 때: 새 캠페인에서 만든 채널·선정 상태를 버리고 데모로 돌아간다
function pmReset() {
  _pmSrv.clear(); _pmZealAsked.clear();
  PM.store.forEach((_, k) => { if (k !== 'demo') PM.store.delete(k); });
  if (PM.current !== 'demo') { pmEnsureContext('demo'); }
}

// 카드(data-pm-key)에서 열기 — 등록한 프리미엄 캠페인의 3단계 화면
function openPremiumCampaign(key) {
  const card = document.querySelector(`.campaign-card[data-pm-key="${CSS.escape(key)}"]`);
  const v = card && typeof window.cardValuesFromCard === 'function' ? window.cardValuesFromCard(card) : null;
  const goal = v ? (parseInt(v.goalValue, 10) || 0) : 0;
  window._pmNextCtx = { key, vals: { title: (v && v.title) || '프리미엄 캠페인', status: (v && v.status) || 'channel-select', goalVids: goal || 30, platforms: (v && v.platforms) || [] } };
  goTo('p-channels');
}

// ── 유틸 ──────────────────────────────────────────────────────────────
function fmtSubs(n) {
  if (n >= 1000000) { const v = n / 1000000; return parseFloat(v.toFixed(1)) + 'M'; }
  if (n >= 1000)    { const v = n / 1000;    return parseFloat(v.toFixed(1)) + 'K'; }
  return String(n);
}

// ── 플랫폼 아이콘 ─────────────────────────────────────────────────────
const PLAT_ICON = {
  yt: `<span class="ch-plat-icon ch-plat-icon--yt" title="유튜브">
    <svg viewBox="0 0 20 14" width="18" height="13" fill="none">
      <rect width="20" height="14" rx="4" fill="#FF0000"/>
      <polygon points="8,3.5 8,10.5 14.5,7" fill="#fff"/>
    </svg>
  </span>`,
  ig: `<span class="ch-plat-icon ch-plat-icon--ig" title="인스타그램"></span>`,
  tt: `<span class="ch-plat-icon ch-plat-icon--tt" title="틱톡">
    <svg viewBox="0 0 20 20" width="15" height="15" fill="none">
      <rect width="20" height="20" rx="5" fill="#010101"/>
      <path d="M13.5 4.5c.3 1.8 1.5 2.8 3 3v2.2c-1.1 0-2.1-.4-3-1v4.3a4 4 0 1 1-2.5-3.7V11.5a2 2 0 1 0 1.5 1.9V4.5h1z" fill="#fff"/>
    </svg>
  </span>`,
};
function platBadge(p) { return PLAT_ICON[p] || `<span class="ch-plat-icon">${p}</span>`; }
const PLAT_NAME_KO = { yt: '유튜브', ig: '인스타그램', tt: '틱톡' };

// ── 참여 영상 / 프리미엄 지표 플랫폼 필터 ───────────────────────────────
// 플랫폼이 1개뿐인 캠페인에서는 칩 자체를 만들지 않는다(renderResultPanel 참고)
let _pmPlatformFilter = 'all';   // 'all' | 'yt' | 'ig' | 'tt'
let _pmActiveSubTab   = 'videos'; // 'videos' | 'metrics' — 필터를 바꿔도 보던 탭 유지
function pmSetPlatformFilter(p) {
  _pmPlatformFilter = p;
  renderResultPanel();
}

// 참여 영상 행 삭제 버튼 — 정적 표(site.html)와 같은 마크업을 쓴다
const VID_DEL_BTN = `<button class="vid-del-btn" title="영상 삭제" aria-label="영상 삭제"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg></button>`;

// ── ER 바 ─────────────────────────────────────────────────────────────
function erBar(rate) {
  const pct = Math.min(rate / 20 * 100, 100).toFixed(1);
  const cls = rate >= 12 ? 'hi' : rate >= 8 ? 'mid' : 'lo';
  return `<div class="ch-er-wrap">
    <div class="ch-er-bar-bg"><div class="ch-er-bar-fill ch-er-bar-fill--${cls}" style="width:${pct}%"></div></div>
    <span class="ch-er-val ch-er-val--${cls}">${rate.toFixed(1)}%</span>
  </div>`;
}

// 평균 조회수의 숫자값 — 실제 조회로 채운 채널은 viewsNum, 예시 데이터는 "85만"·"1.2억" 표기를 읽는다
function chViewsNum(ch) {
  if (typeof ch.viewsNum === 'number') return ch.viewsNum;
  const m = String(ch.views || '').replace(/,/g, '').match(/([\d.]+)\s*(억|만)?/);
  if (!m) return 0;
  return parseFloat(m[1]) * (m[2] === '억' ? 1e8 : m[2] === '만' ? 1e4 : 1);
}
// 평균 조회수 표기: 1만 미만은 그대로(3,744), 이상은 만·억 단위
function fmtViewsAvg(n) {
  n = Number(n) || 0;
  if (n >= 100000000) return parseFloat((n / 100000000).toFixed(1)) + '억';
  if (n >= 10000)     return parseFloat((n / 10000).toFixed(1)) + '만';
  return n.toLocaleString();
}

// ── 정렬·필터된 인덱스 ───────────────────────────────────────────────
function filteredIndices() {
  let list = channels.map((ch, i) => ({ ch, i }));
  if (_chFilterStatus) list = list.filter(({ i }) => chState[i] === _chFilterStatus);

  const d = _chSortDir === 'asc' ? 1 : -1;
  list.sort((a, b) => {
    let diff = 0;
    if      (_chSort === 'repeat') diff = (a.ch.repeat || 0) - (b.ch.repeat || 0);
    else if (_chSort === 'views')  diff = chViewsNum(a.ch) - chViewsNum(b.ch);
    else if (_chSort === 'rate')   diff = a.ch.rate - b.ch.rate;
    else                           diff = a.ch.subsNum - b.ch.subsNum;
    return diff * d;
  });
  return list;
}

// ── 테이블 렌더 ──────────────────────────────────────────────────────
function renderChannels() {
  const tbody = document.getElementById('chTable');
  if (!tbody) return;

  const list = filteredIndices();
  const rcEl = document.getElementById('chResultCount');
  if (rcEl) rcEl.textContent = `${list.length}개 채널`;

  if (!list.length) {
    const noneYet = !channels.length;
    const msg = !noneYet ? '검색 결과가 없습니다.'
      : (isAdminViewer() ? '아직 등록된 채널이 없습니다. 위의 [채널 업로드]로 후보 채널을 추가해 주세요.' : '관리자가 후보 채널을 등록하면 이곳에서 선정할 수 있습니다.');
    tbody.innerHTML = `<tr><td colspan="9" style="text-align:center;padding:32px;color:var(--gray-light)">${msg}</td></tr>`;
    return;
  }

  tbody.innerHTML = list.map(({ ch, i }) => {
    const state = chState[i];
    const rowCls = state === 'selected' ? 'ch-row--selected' : state === 'rejected' ? 'ch-row--rejected' : '';

    // 체크는 모든 행에서 할 수 있다(채널 보기용). 선정은 체크한 것 중 '미검토' 채널만 대상이 된다.
    const isChecked = _chChecked.has(i);
    const checkCell = `<td class="ch-check-cell">
      <input type="checkbox" class="ch-row-check" data-fn="toggleChCheck" data-args="${i}" aria-label="${escHtml(ch.name)} 선택"
        ${isChecked ? 'checked' : ''}>
    </td>`;

    let actionHtml = '';
    if (state === 'pending') {
      actionHtml = `<button class="ch-action-btn ch-action-select" data-fn="openChSelectModal" data-args="${i}">선정</button><button class="ch-action-btn ch-action-reject" data-fn="rejectCh" data-args="${i}">반려</button>`;
    } else if (state === 'selected') {
      actionHtml = `<span class="ch-action-done">✓ 선정됨</span>`;
    } else {
      actionHtml = `<span class="ch-action-rej">반려됨</span><button class="ch-undo-btn" data-fn="undoCh" data-args="${i}">되돌리기</button>`;
    }

    return `
      <tr class="${rowCls}" id="chtr${i}">
        ${checkCell}
        <td style="text-align:center;padding:0 4px">${platBadge(ch.platform)}</td>
        <td><div class="ch-name">${(() => { const u = chChannelUrl(ch); return u ? `<a class="ch-name-link" href="${escHtml(u)}" target="_blank" rel="noopener noreferrer" title="${escHtml(PLAT_NAME_KO[ch.platform] || '')} 채널 열기">${escHtml(ch.name)}</a>` : escHtml(ch.name); })()}</div></td>
        <td style="text-align:center"><span class="cat-tag">${ch.cat}</span></td>
        <td class="n-cell">${fmtSubs(ch.subsNum)}</td>
        <td class="n-cell"${ch.shortsCounted ? ` title="최근 쇼츠 ${ch.shortsCounted}개의 평균 조회수"` : ''}>${ch.views}<div class="n-sub">평균</div></td>
        <td style="text-align:center">${ch.repeat ? `<span class="ch-hist-val ch-hist-val--on">${ch.repeat}</span>` : `<span class="ch-hist-val ch-hist-val--off">-</span>`}</td>
        <td class="zeal-col" style="text-align:center">${zealBadgeHtml(ch)}</td>
        <td class="ch-action-cell">${actionHtml}</td>
      </tr>`;
  }).join('');
  updateChActionBar();   // 머리글 체크박스 상태도 목록에 맞춘다
}

// ── 채널 리스트 업로드 (관리자) ───────────────────────────────────────
// CID(유튜브 채널 ID)만 받아 두 소스를 따로 조회해 한 행으로 합친다.
// 소스가 서로 독립이라 DB에 이력이 없는 채널도 유튜브 값만으로 행이 만들어진다.
const CH_CID_RE = /UC[0-9A-Za-z_-]{22}/g;

let _chuCids = [];      // 조회 대기 중인 신규 CID
let _chuDupCount = 0;   // 이미 목록에 있어 제외된 수

// 85만 · 1.2억 표기 (표의 평균 조회수 칸과 같은 단위)
function fmtKoUnit(n) {
  n = Number(n) || 0;
  if (n >= 100000000) return parseFloat((n / 100000000).toFixed(1)) + '억';
  if (n >= 10000)     return parseFloat((n / 10000).toFixed(1)) + '만';
  return String(n);
}

// CID 문자열에서 만든 고정 시드 — 같은 CID면 항상 같은 더미 값이 나온다
function _chuSeed(cid) {
  let h = 0;
  for (let i = 0; i < cid.length; i++) h = (h * 31 + cid.charCodeAt(i)) >>> 0;
  return h;
}

/* ① 유튜브 소스 — 채널명 · 구독자 · 평균 쇼츠 조회수(최근 5개)
   서버가 있으면 서버가 YouTube Data API(channels / playlistItems / videos)로 조회한다.
   서버가 없으면(데모) 아래 CID 고정 더미를 쓴다. */
async function chUploadFetchYouTube(cids) {
  if (Api.enabled && (Api.isUp() || await Api.ping())) {
    if (!Api.isLoggedIn() || !Api.isAdmin()) throw new Error('관리자 계정으로 로그인해야 채널을 불러올 수 있습니다.');
    const r = await Api.req('/api/youtube/channels', { method: 'POST', body: { cids } });
    if (!r.ok) throw new Error(r.error || 'YouTube 조회에 실패했습니다.');
    const out = {};
    Object.entries(r.data.results || {}).forEach(([cid, v]) => {
      if (!v.ok) return;                       // 유튜브에 없는 CID는 행을 만들지 않는다
      const h = v.handle ? (v.handle.startsWith('@') ? v.handle : '@' + v.handle) : '@' + cid.slice(2, 10).toLowerCase();
      out[cid] = {
        name: v.name, handle: h,
        subsNum: v.subscribers || 0,
        subs: v.subscribers == null ? '비공개' : fmtKoUnit(v.subscribers),
        views: v.avgShortsViews == null ? '-' : fmtViewsAvg(v.avgShortsViews),
        viewsNum: v.avgShortsViews || 0, shortsCounted: v.shortsCounted || 0,
      };
    });
    return out;
  }
  const out = {};
  cids.forEach(cid => {
    const s = _chuSeed(cid);
    const subsNum = 3000 + (s % 900000);
    const views   = Math.round(subsNum * (0.6 + (s >>> 8) % 90 / 100));
    out[cid] = {
      name:    '채널 ' + cid.slice(2, 8),
      handle:  '@' + cid.slice(2, 10).toLowerCase(),
      subsNum,
      subs:    fmtKoUnit(subsNum),
      views:   fmtKoUnit(views), viewsNum: views,
    };
  });
  return out;
}

const CH_DB_CATS = ['엔터테인먼트', '커뮤니티·썰', '음악', '패션·뷰티', '게임·IT', '음식·요리', '운동·헬스'];

/* ② 기존 DB 소스 — 평균 참여율 · 카테고리 · 참여 이력 · 짤 여부
   카테고리·참여율·이력은 아직 연결할 DB가 없다 → 서버 모드에서는 지어낸 값을 넣지 않고
   '미분류·0'으로 둔다(데모에서만 CID 고정 더미). 짤 여부는 항상 실제 회원 DB(ZEAL_MEMBERS)를 조회한다. */
// 짤 회원 확인 — 서버가 있으면 저장된 목록 + 짤 어드민 직접 조회(CID 기준), 없으면 이 화면의 목록만 본다.
// 조회된 회원 정보는 ZEAL_MEMBERS 에 합쳐 표의 짤 배지·짤 패널이 바로 쓴다. 경고(로그인 만료 등)는 _chZealWarning 에 남긴다.
let _chZealWarning = '';
async function chZealLookup(cids) {
  _chZealWarning = '';
  const valid = [...new Set(cids)].filter(c => /^UC[0-9A-Za-z_-]{22}$/.test(c));
  if (!valid.length || !(Api.enabled && Api.isLoggedIn() && Api.isAdmin() && (Api.isUp() || await Api.ping()))) return;
  for (let k = 0; k < valid.length; k += 60) {
    const r = await Api.req('/api/zeal/lookup', { method: 'POST', body: { cids: valid.slice(k, k + 60) } });
    if (!r.ok) { _chZealWarning = r.error || '짤 회원 조회에 실패했습니다.'; return; }
    Object.assign(ZEAL_MEMBERS, r.data.members || {});
    if (r.data.warning) _chZealWarning = r.data.warning;
  }
}

async function chUploadFetchDb(cids) {
  const serverMode = Api.enabled && (Api.isUp() || await Api.ping());
  await chZealLookup(cids);
  const out = {};
  cids.forEach(cid => {
    const s = _chuSeed(cid);
    const hasRecord = !serverMode && s % 3 !== 0;   // 데모 전용 더미
    out[cid] = hasRecord
      ? {
          cat:    CH_DB_CATS[s % CH_DB_CATS.length],
          rate:   Math.round((8 + (s >>> 4) % 90 / 10) * 10) / 10,
          repeat: (s >>> 12) % 5,
          hit:    true,
        }
      : { cat: '미분류', rate: 0, repeat: 0, hit: false };
    out[cid].zeal = !!zealKey({ cid });
  });
  return out;
}

// ── 모달 ──
function openChUploadModal() {
  const ta = document.getElementById('chuCidText');
  if (ta) ta.value = '';
  const fi = document.getElementById('chuFileInput');
  if (fi) fi.value = '';
  const label = document.getElementById('chuFileLabel');
  if (label) label.textContent = 'CSV·TXT 파일을 클릭하여 선택';
  chUploadSwitchTab(0);
  chUploadParse('');
  document.getElementById('chUploadModal').classList.add('open');
}

function closeChUploadModal() {
  document.getElementById('chUploadModal').classList.remove('open');
}

function chUploadSwitchTab(idx) {
  const i = Number(idx);
  document.querySelectorAll('#chUploadModal .ru-tab').forEach((btn, j) => {
    btn.classList.toggle('ru-tab--active', j === i);
  });
  [0, 1].forEach(j => {
    const pane = document.getElementById(`chuPane${j}`);
    if (pane) pane.style.display = j === i ? '' : 'none';
  });
}

// 붙여넣은 텍스트든 CSV든 CID 패턴만 뽑아내므로 구분자·따옴표를 안 가린다
function chUploadParse(text) {
  const found = String(text || '').match(CH_CID_RE) || [];
  const have = new Set(channels.map(c => c.cid).filter(Boolean));
  const seen = new Set();
  _chuCids = [];
  _chuDupCount = 0;
  found.forEach(cid => {
    if (seen.has(cid)) return;
    seen.add(cid);
    if (have.has(cid)) { _chuDupCount++; return; }
    _chuCids.push(cid);
  });

  const btn = document.getElementById('chuSubmitBtn');
  if (btn) {
    btn.disabled = !_chuCids.length;
    btn.textContent = `불러오기 (${_chuCids.length}개)`;
  }
  const status = document.getElementById('chuStatus');
  if (status) {
    if (!found.length) {
      status.style.display = 'none';
    } else {
      status.style.display = '';
      status.innerHTML = `<strong>${_chuCids.length}개</strong> 신규 CID` +
        (_chuDupCount ? ` · 이미 등록된 <strong>${_chuDupCount}개</strong> 제외` : '');
    }
  }
}

async function chUploadRun() {
  if (!_chuCids.length) return;
  const cids = _chuCids.slice();
  const btn = document.getElementById('chuSubmitBtn');
  if (btn) { btn.disabled = true; btn.textContent = '조회 중…'; }

  // 두 소스는 서로 기다릴 필요가 없다
  let yt, db;
  try {
    [yt, db] = await Promise.all([chUploadFetchYouTube(cids), chUploadFetchDb(cids)]);
  } catch (e) {
    // 키 미설정·할당량 초과·권한 없음 등 — 이유를 보여주고 모달은 그대로 둔다
    if (btn) { btn.disabled = !_chuCids.length; btn.textContent = `불러오기 (${_chuCids.length}개)`; }
    alert(e.message || '채널 정보를 불러오지 못했습니다.');
    return;
  }

  let added = 0, missing = 0, dbHit = 0, zealHit = 0;
  cids.forEach(cid => {
    const y = yt[cid];
    if (!y) { missing++; return; }   // 유튜브에 없는 CID는 행을 만들지 않는다
    const d = db[cid] || {};
    if (d.hit) dbHit++;
    if (d.zeal) zealHit++;
    channels.push({
      emoji: '🎬', name: y.name, handle: y.handle, cid, cat: d.cat || '미분류',
      platform: 'yt', subsNum: y.subsNum, subs: y.subs, views: y.views, viewsNum: y.viewsNum, shortsCounted: y.shortsCounted,
      rate: d.rate || 0, repeat: d.repeat || 0,
    });
    chState[channels.length - 1] = 'pending';
    added++;
  });

  renderChannels();
  updateChSummary();
  closeChUploadModal();
  showToast(`${added}개 채널 추가 · 짤 회원 ${zealHit}명` + (missing ? ` · 조회 실패 ${missing}개` : '') + (_chZealWarning ? ` · ⚠ ${_chZealWarning}` : ''));
}


// ── 구독자·평균 조회수 갱신 (관리자) ──────────────────────────────────
// 목록에 있는 유튜브 채널 중 CID 가 있는 채널을 YouTube 에서 다시 조회해 구독자와 "최근 쇼츠 5개 평균 조회수"를 채운다.
// 채널마다 API 를 여러 번 부르므로(채널 + 업로드 목록 + 영상 통계) 자동으로 돌리지 않고 버튼을 눌렀을 때만 한다.
let _chStatsBusy = false;
async function chRefreshStats() {
  if (_chStatsBusy) return;
  if (!(Api.enabled && Api.isLoggedIn() && Api.isAdmin() && (Api.isUp() || await Api.ping()))) {
    alert('서버에 연결된 관리자 계정으로 로그인해야 YouTube에서 가져올 수 있습니다.'); return;
  }
  const targets = channels.map((ch, i) => ({ ch, i })).filter(({ ch }) => (ch.platform || 'yt') === 'yt' && /^UC[0-9A-Za-z_-]{22}$/.test(ch.cid || ''));
  if (!targets.length) { showToast('CID가 있는 유튜브 채널이 없어 갱신할 수 없습니다. (채널 업로드로 추가한 채널만 가능)'); return; }
  const btn = document.getElementById('chRefreshBtn');
  const orig = btn ? btn.innerHTML : '';
  _chStatsBusy = true;
  if (btn) { btn.disabled = true; btn.textContent = '가져오는 중…'; }
  let ok = 0, fail = 0;
  try {
    for (let k = 0; k < targets.length; k += 20) {
      const chunk = targets.slice(k, k + 20);
      const r = await Api.req('/api/youtube/channels', { method: 'POST', body: { cids: chunk.map(t => t.ch.cid) } });
      if (!r.ok) { alert(r.error || 'YouTube 조회에 실패했습니다.'); break; }
      chunk.forEach(({ ch }) => {
        const v = (r.data.results || {})[ch.cid];
        if (!v || !v.ok) { fail++; return; }
        if (v.subscribers != null) { ch.subsNum = v.subscribers; ch.subs = fmtKoUnit(v.subscribers); }
        ch.viewsNum = v.avgShortsViews || 0;
        ch.views = v.avgShortsViews == null ? '-' : fmtViewsAvg(v.avgShortsViews);
        ch.shortsCounted = v.shortsCounted || 0;
        ok++;
      });
    }
  } finally {
    _chStatsBusy = false;
    if (btn) { btn.disabled = false; btn.innerHTML = orig; }
  }
  await chZealLookup(targets.map(t => t.ch.cid));
  renderChannels();
  showToast(`${ok}개 채널을 갱신했습니다` + (fail ? ` · 조회 실패 ${fail}개` : '') + (channels.length > targets.length ? ` · CID가 없는 ${channels.length - targets.length}개는 그대로` : '') + (_chZealWarning ? ` · ⚠ ${_chZealWarning}` : ''));
}

// 소통 창: ⌘/Ctrl + Enter 로 의견 등록
document.addEventListener('keydown', e => {
  if (e.target && e.target.id === 'chRevLogInput' && (e.metaKey || e.ctrlKey) && e.key === 'Enter') { e.preventDefault(); postRevLogComment(); }
});

(function initChUpload() {
  const ta = document.getElementById('chuCidText');
  if (ta) ta.addEventListener('input', () => chUploadParse(ta.value));

  const fi = document.getElementById('chuFileInput');
  if (fi) fi.addEventListener('change', async () => {
    const file = fi.files && fi.files[0];
    if (!file) return;
    const label = document.getElementById('chuFileLabel');
    if (label) label.textContent = file.name;
    chUploadParse(await file.text());
  });
})();

// ── 탭 전환 ──────────────────────────────────────────────────────────
function chSwitchTab(idx) {
  _chActiveTab = Number(idx);
  document.querySelectorAll('.ch-tab-card').forEach((el, i) => {
    el.classList.toggle('ch-tab-card--active', i === _chActiveTab);
  });
  [0, 1, 2].forEach(i => {
    const p = document.getElementById(`chPanel${i}`);
    if (p) p.style.display = i === _chActiveTab ? '' : 'none';
  });
}

// ── 요약 갱신 ────────────────────────────────────────────────────────
// ── 캠페인 지정 플랫폼 ───────────────────────────────────────────────
// 캠페인 생성 시 지정한 집행 플랫폼만 보여준다. 값은 #p-channels 헤더의 data-platforms("yt,ig")이며,
// 비어 있으면 모든 플랫폼을 보여준다(기존 동작).
function chCampaignPlatforms() {
  const el = document.querySelector('#p-channels [data-platforms]');
  const list = ((el && el.dataset.platforms) || '').split(',').map(v => v.trim()).filter(Boolean);
  return list.length ? list : ['yt', 'ig', 'tt'];
}

// 채널 선정 탭 카드의 플랫폼별 수량 — 지정된 플랫폼만 남기고 사이 점(·)도 다시 맞춘다
function renderChPlatformDist() {
  const dist = document.querySelector('#p-channels .ch-tab-card-dist');
  if (!dist) return;
  const plats = chCampaignPlatforms();
  let shown = 0;
  [...dist.children].forEach(el => {
    if (el.classList.contains('ch-tab-dist-sep')) { el.hidden = true; return; }
    const on = plats.includes(el.dataset.plat);
    el.hidden = !on;
    if (on) {
      if (shown > 0) { const sep = el.previousElementSibling; if (sep && sep.classList.contains('ch-tab-dist-sep')) sep.hidden = false; }
      shown++;
    }
  });
}

function updateChSummary() {
  const selCount  = Object.values(chState).filter(s => s === 'selected').length;
  const pendCount = Object.values(chState).filter(s => s === 'pending').length;

  // 완료 배너
  const bannerEl = document.getElementById('chCompleteBanner');
  if (bannerEl) bannerEl.style.display = selCount >= GOAL ? '' : 'none';

  // ① 탭 히어로 숫자
  const heroSel = document.getElementById('chTabHeroSel');
  if (heroSel) heroSel.textContent = selCount;
  // ② 탭 히어로 + 분포
  const rvCounts = { '최종 확정 중': 0, '제작 중': 0, '검토 필요': 0, '수정 중': 0, '승인 완료': 0 };
  channels.forEach((_, i) => {
    if (chState[i] === 'selected') {
      const rs = chReviewState[i] || '최종 확정 중';
      if (rvCounts[rs] !== undefined) rvCounts[rs]++;
    }
  });
  const hero2 = document.getElementById('chTabHero2Sel');
  if (hero2) hero2.textContent = rvCounts['검토 필요'];
  const eConf = document.getElementById('chT2Confirming');
  const eProd = document.getElementById('chT2Producing');
  const eDone = document.getElementById('chT2Done');
  if (eConf) eConf.textContent = `최종 확정 중 ${rvCounts['최종 확정 중']}`;
  if (eProd) eProd.textContent = `제작 중 ${rvCounts['제작 중']}`;
  if (eDone) eDone.textContent = `승인 ${rvCounts['승인 완료']}`;

  // 플랫폼별 선정 수 (분포 텍스트)
  const platSel = { yt: 0, ig: 0, tt: 0 };
  channels.forEach((ch, i) => {
    if (chState[i] === 'selected') platSel[ch.platform] = (platSel[ch.platform] || 0) + 1;
  });
  const ytEl = document.getElementById('chBdYtNum');
  const igEl = document.getElementById('chBdIgNum');
  const ttEl = document.getElementById('chBdTtNum');
  if (ytEl) ytEl.textContent = platSel.yt || 0;
  if (igEl) igEl.textContent = platSel.ig || 0;
  if (ttEl) ttEl.textContent = platSel.tt || 0;
  renderChPlatformDist();

  renderReviewPanel();
  renderResultPanel();
}

// ── 검토 현황 패널 ────────────────────────────────────────────────────
const REVIEW_ORDER = ['최종 확정 중', '제작 중', '검토 필요', '수정 중'];
const REVIEW_BADGE_CLS = {
  '최종 확정 중': 'ch-rv-badge--confirming',
  '제작 중':      'ch-rv-badge--producing',
  '검토 필요':    'ch-rv-badge--needcheck',
  '수정 중':      'ch-rv-badge--revision',
};
const PLAT_LABEL = { yt: 'YT', ig: 'IG', tt: 'TT' };

function renderReviewPanel() {
  const container = document.getElementById('chReviewList');
  if (!container) return;

  const isAdmin = document.body.dataset.viewerRole === 'admin';

  // 캠페인 영상 링크 입력값 동기화 (편집 중이 아닐 때만)
  const linkInput = document.getElementById('chVideoLink');
  if (linkInput && document.activeElement !== linkInput) linkInput.value = _chVideoLink;

  // 상태별 카운트 집계
  const counts = { '': 0, '최종 확정 중': 0, '제작 중': 0, '검토 필요': 0, '수정 중': 0 };
  channels.forEach((_, i) => {
    if (chState[i] === 'selected' && (chReviewState[i] || '최종 확정 중') !== '승인 완료') {
      const rs = chReviewState[i] || '최종 확정 중';
      counts['']++;
      if (counts[rs] !== undefined) counts[rs]++;
    }
  });

  // 칩 카운트 텍스트 + 비활성 처리
  const CHIP_LABELS = { '': '전체', '최종 확정 중': '최종 확정 중', '제작 중': '제작 중', '검토 필요': '검토 필요', '수정 중': '수정 중' };
  document.querySelectorAll('#chReviewChipsRow .ch-chip').forEach(btn => {
    const key = btn.dataset.args || '';
    const cnt = counts[key] ?? 0;
    btn.textContent = cnt > 0 ? `${CHIP_LABELS[key]} ${cnt}` : CHIP_LABELS[key];
    btn.classList.toggle('ch-chip--active', key === _chReviewFilter);
    btn.classList.toggle('ch-chip--zero', cnt === 0 && key !== '');
  });

  const allItems = channels
    .map((ch, i) => ({ ch, i }))
    .filter(({ i }) => chState[i] === 'selected' && (chReviewState[i] || '최종 확정 중') !== '승인 완료')
    .sort((a, b) => {
      const oa = REVIEW_ORDER.indexOf(chReviewState[a.i] || '최종 확정 중');
      const ob = REVIEW_ORDER.indexOf(chReviewState[b.i] || '최종 확정 중');
      return oa - ob;
    });

  const items = _chReviewFilter
    ? allItems.filter(({ i }) => (chReviewState[i] || '최종 확정 중') === _chReviewFilter)
    : allItems;

  // 총계 카운트
  const cntEl = document.getElementById('chReviewResultCount');
  if (cntEl) cntEl.textContent = `${items.length}개 채널`;

  if (!items.length) {
    container.innerHTML = `<div class="ch-placeholder">
      <div class="ch-placeholder-icon">📋</div>
      <div class="ch-placeholder-title">검토 현황</div>
      <div class="ch-placeholder-desc">채널을 선정하면 여기서 크리에이터별 진행 상황을 확인할 수 있습니다.</div>
    </div>`;
    return;
  }

  container.innerHTML = items.map(({ ch, i }) => {
    const rs = chReviewState[i] || '최종 확정 중';
    const badgeCls = REVIEW_BADGE_CLS[rs] || '';
    // 관리자 = 진행을 움직이는 버튼, 광고주 = 영상 검토(승인·수정 요청)
    // 거절·철회는 모두 1단계의 '반려됨'으로 되돌린다
    const WITHDRAW = `<button class="ch-rv-sim-btn ch-rv-sim-btn--reject" data-fn="creatorRejectCh" data-args="${i}">철회</button>`;
    const ADMIN_BTN = {
      '최종 확정 중': `<button class="ch-rv-sim-btn" data-fn="advanceReviewState" data-args="${i}">확정 →</button><button class="ch-rv-sim-btn ch-rv-sim-btn--reject" data-fn="creatorRejectCh" data-args="${i}">크리에이터 거절</button>`,
      '제작 중':      `<button class="ch-rv-sim-btn" data-fn="advanceReviewState" data-args="${i}">검토 요청 →</button>${WITHDRAW}`,
      '검토 필요':    WITHDRAW,
      '수정 중':      `<button class="ch-rv-sim-btn" data-fn="advanceReviewState" data-args="${i}">재제작 완료 →</button>${WITHDRAW}`,
    };
    const revs = chRevisions[i] || [];
    const unchecked = revs.filter(r => !_revChecked.has(`${i}-${r.round}`)).length;
    // 영상은 채널별이 아니라 캠페인 공통 드라이브 링크 1개를 그대로 연다
    const VIEW_BTN = _chVideoLink
      ? `<a class="ch-rv-view-btn" href="${_chVideoLink}" target="_blank" rel="noopener">영상 보기 →</a>`
      : `<span class="ch-rv-view-btn ch-rv-view-btn--off" title="관리자가 캠페인 영상 링크를 등록해야 합니다">영상 보기 →</span>`;
    const BRAND_BTN = {
      '검토 필요': `${VIEW_BTN}<button class="ch-rv-review-btn" data-fn="approveReview" data-args="${i}">승인</button>`,
      '수정 중':   `${VIEW_BTN}<button class="ch-rv-review-btn" data-fn="approveReview" data-args="${i}">승인</button>`,
    };
    // [수정 요청] 버튼: 관리자·광고주 모두, '검토 필요'·'수정 중'일 때만 — 누르면 오른쪽 수정 요청 창이 열린다(건수는 작은 배지)
    // 수정 중이어도 수정 요청을 다시 보낼 수 있어야 한다
    const LOG_BTN = (rs === '검토 필요' || rs === '수정 중')
      ? `<button class="ch-rv-log-btn" data-fn="openRevLogPanel" data-args="${i}">수정 요청${revs.length ? `<span class="ch-rv-log-count">${revs.length}</span>` : ''}${isAdmin && unchecked ? `<span class="ch-rv-log-dot"></span>` : ''}</button>`
      : '';
    const simBtns = ADMIN_BTN[rs] || `<span class="ch-rv-sim-inactive">진행 중</span>`;
    return `<div class="ch-rv-item">
      <div class="ch-rv-left">
        <div class="ch-thumb">${ch.emoji}</div>
        <div class="ch-rv-info">
          <div class="ch-rv-name">${ch.name}${isAdminViewer() && zealKey(ch) ? ' <span class="zeal-rv-badge">짤</span>' : ''}</div>
          <div class="ch-rv-meta">${ch.handle} · ${PLAT_LABEL[ch.platform] || ch.platform} · 구독자 ${fmtSubs(ch.subsNum)}</div>
        </div>
      </div>
      <span class="ch-rv-badge ${badgeCls}">${rs}</span>
      ${isAdmin
        ? `<div class="ch-rv-sim">${LOG_BTN}<span class="ch-rv-sim-label">시뮬</span>${simBtns}</div>`
        : `<div class="ch-rv-sim">${LOG_BTN}${BRAND_BTN[rs] || ''}</div>`}
    </div>`;
  }).join('');
}

// ── 결과(3단계) 표: 조회수당·업로드당과 같은 열 구성 ─────────────────────────────
// 서버에 연결된 상태에서는 게시물(영상 링크)과 프리미엄 지표를 서버에 저장한다 — 관리자가 [광고주 연동]을 누르면 광고주도 같은 내용을 본다.
// 서버가 없으면(미리보기) 이 화면에만 임시로 반영한다.
const _pmSrv = new Map();                  // 캠페인 key → { rows: 서버 게시물 행, metrics: { CID: 지표 } }
const _pmSrvOn = () => _logServer() && _pmSrv.has(_logKey());
const _pmSrvGet = () => _pmSrv.get(_logKey()) || null;
let _pmShownMetrics = null;     // 마지막으로 그린 화면이 프리미엄 지표 탭을 보였는지(null=아직 그린 적 없음)
function pmSyncMetricsTab() {
  if (_pmShownMetrics === null || !document.getElementById('chResultContent')) return;
  const want = ((window._colsByKey || {})[_logKey()] || {}).premium !== false;
  if (want !== _pmShownMetrics) renderResultPanel();
}
const _pmNm = v => String(v == null ? '' : v).trim().replace(/\s+/g, ' ');

// 한 채널(또는 게시물)의 프리미엄 지표. 서버에 연결되어 있으면 서버에 올라온 리포트에서 CID 로 찾고, 아니면 예시 값(이 화면 전용)을 쓴다
const _PM_EMPTY = { watch: null, reach: null, shares: null, age: null, country: null, gender: null };
// CID 가 없는 채널(인스타그램·틱톡 등)은 '플랫폼|채널명' 대체 키로 지표를 저장·조회한다(서버는 키 글자만 본다)
const _pmAltKey = (plat, name) => ('ch:' + (plat || 'yt') + '|' + _pmNm(name)).slice(0, 60);
function _pmMetricOf(cid, i, alt) {
  if (_pmSrvOn()) { const m = _pmSrvGet().metrics; const k = cid && m[cid] ? cid : (alt && m[alt] ? alt : ''); return k ? Object.assign({}, _PM_EMPTY, m[k]) : null; }
  return i >= 0 && CH_PREMIUM[i] ? CH_PREMIUM[i] : null;
}

// 등록된 게시물의 채널 ID(CID)로 짤 회원 여부를 조회한다(관리자만). 채널 목록에 CID 가 없어도 영상에서 알아낸 채널 ID 로 확인한다.
const _pmZealAsked = new Set();
async function pmZealSync(rows, force) {
  if (!(Api.enabled && Api.isLoggedIn() && Api.isAdmin())) return;
  const cids = [...new Set((rows || []).map(r => r.cid).filter(c => /^UC[0-9A-Za-z_-]{22}$/.test(c || '') && (force || (!ZEAL_MEMBERS[c] && !_pmZealAsked.has(c)))))];
  if (!cids.length) return;
  cids.forEach(c => _pmZealAsked.add(c));
  await chZealLookup(cids);
  if (_chZealWarning) showToast(_chZealWarning);
  if (document.getElementById('chResultContent')) renderResultPanel();
}

async function pmLoadServer() {
  if (!_logServer()) return;
  const key = _logKey();
  const r = await Api.req('/api/videos?campaign=' + encodeURIComponent(key));
  if (!r.ok || !r.data || _logKey() !== key) return;
  _pmSrv.set(key, { rows: r.data.rows || [], metrics: r.data.metrics || {} });
  if (r.data.pub && typeof ruNotePub === 'function') ruNotePub(key, r.data.pub);
  if (document.getElementById('chResultContent')) renderResultPanel();
  pmZealSync(r.data.rows);
}
function pmSetServerRows(rows, pub) {
  const key = _logKey();
  const cur = _pmSrv.get(key) || { rows: [], metrics: {} };
  cur.rows = rows || []; _pmSrv.set(key, cur);
  if (pub && typeof ruNotePub === 'function') ruNotePub(key, pub);
  renderResultPanel();
}
const pmIsResultTable = t => !!(t && t.id === 'pmResultTable');

// 서버 없이(데모) 리포트로 영상 링크가 들어간 채널의 행 — 영상 제목~광고문구는 유튜브에서 읽어야 하므로(서버 필요) '-' 로 둔다
function _pmLocalRow(ch, i) {
  const p = CH_POST[i] || {};
  const row = { name: ch.name, '플랫폼': ch.platform, '영상 URL': p.url && p.url !== '#' ? p.url : '' };
  if (ch.subsNum != null) row['구독자'] = fmtSubs(ch.subsNum);
  if (ch.cid) row.cid = ch.cid;
  return row;
}

// 상태(공개/비공개)는 영상 링크가 있고 유튜브에서 읽어 온(=갱신된) 행에만 보인다. 그 전에는 '-'
function _pmRowRead(row) {
  return !!(row && /^https?:\/\//i.test(String(row['영상 URL'] || '')) && ruParseNumber(row['조회수']) !== null);
}

// 표에 넣을 행: 등록된 게시물 + 아직 등록 전인 승인 채널
function _pmResultRows(doneItems) {
  const posted = [], used = new Set();
  const match = r => doneItems.find(({ ch }) => (r.chKey && r.chKey === chKey(ch)) || (ruRowPlat(r) === ch.platform && _pmNm(r.name) === _pmNm(ch.name)));
  if (_pmSrvOn()) {
    _pmSrvGet().rows.forEach(r => { const hit = match(r); posted.push({ row: r, i: hit ? hit.i : -1 }); if (hit) used.add(hit.i); });
  } else {
    doneItems.forEach(({ ch, i }) => { if (_simPosted.has(i)) { posted.push({ row: _pmLocalRow(ch, i), i }); used.add(i); } });
  }
  return { posted, pending: doneItems.filter(({ i }) => !used.has(i)) };
}

// 열 구성은 업로드당 표의 머리글을 그대로 쓰고, 검토 항목 열(유료광고·#광고·시청유도·광고문구) 오른쪽에 프리미엄 지표 5개 열(공유·평균 시청·국가·연령대·성별)을 더한다.
// 열이 늘어도 표가 넘치지 않도록 이 표는 고정 폭 열을 더 좁게 잡고, 남는 폭은 영상 제목(2줄까지)이 받는다.
const PM_COLS = [['공유', 42], ['평균 시청', 50], ['국가', 48], ['연령대', 52], ['성별', 42]];
const PM_TIGHT = { '플랫폼': 36, '업로드일': 62, '채널명': 76, '구독자': 46, '영상 길이': 44, '조회수': 62, '참여율': 46, '좋아요': 48, '댓글': 40, '유료광고': 44, '#광고': 36, '시청유도': 44, '광고문구': 44, '짤': 40 };
function _pmTheadHtml() {
  const src = document.querySelector('#p-detail-upload .vid-table thead');
  if (!src) return '';
  const th = src.cloneNode(true);
  const ths = [...th.querySelectorAll('th')];
  const label = h => h.textContent.replace(/[↓↕↑]/g, '').trim();
  ths.forEach(h => { const w = PM_TIGHT[label(h)]; if (w) h.style.width = w + 'px'; });
  const after = ths.find(h => label(h) === '광고문구') || ths.find(h => label(h) === '#광고');   // 검토 항목 열(유료광고~광고문구) 오른쪽
  PM_COLS.slice().reverse().forEach(([t, w]) => {
    const n = document.createElement('th');
    n.className = 'col-premium'; n.style.cssText = `width:${w}px;text-align:center`; n.textContent = t;
    if (after) after.after(n);
  });
  return th.outerHTML;
}

function _pmPendingRow(table, ch, i, isAdmin, d) {
  const tr = document.createElement('tr');
  [...table.querySelectorAll('thead th')].forEach(th => tr.appendChild(ruBuildPlaceholderCell(th, ch.name)));
  const td = label => tr.children[ruTableColIndex(table, label)];
  tr.dataset.platform = ch.platform; tr.dataset.chIdx = i; tr.classList.add('pm-row-pending');
  const cb = tr.querySelector('.vid-row-cb'); if (cb) cb.dataset.cid = encodeURIComponent(ch.handle || ch.name);
  const pc = td('플랫폼'); if (pc) pc.innerHTML = platBadge(ch.platform);
  const nc = td('채널명'); if (nc) { nc.textContent = ch.name; nc.title = ch.name; }
  const sc = td('구독자'); if (sc && ch.subsNum != null) sc.textContent = fmtSubs(ch.subsNum);
  // 영상 링크가 들어오기 전(리포트 업로드 전)에는 플랫폼·채널명·구독자·짤만 채우고 나머지는 모두 '-'
  const vc = td('영상 제목'); if (vc) vc.textContent = '-';
  const zc = td('짤'); if (zc) zc.innerHTML = zealBadgeHtml(ch);
  _pmFillMetricCells(table, tr, null);
  const st = td('상태'); if (st) st.innerHTML = '<span class="vid-vis vid-vis--none">-</span>';
  const dc = tr.querySelector('.vid-del-col'); if (dc) dc.innerHTML = '';   // 지울 게시물이 아직 없다
  return tr;
}

// 프리미엄 지표 5개 열을 채운다(값이 없으면 -)
function _pmFillMetricCells(table, tr, d) {
  _pmMetricParts(d).forEach((html, k) => {
    const c = tr.children[ruTableColIndex(table, PM_COLS[k][0])];
    if (c) c.innerHTML = html;
  });
}

function _pmFillResultTable(table, posted, pending, doneCount, isAdmin) {
  if (!table) return;
  const tbody = table.tBodies[0];
  if (posted.length) {
    ruApplyRowsToTable(table, posted.map(x => x.row), { replaceAll: true });    // 표 아래의 요약(총 조회수 등)도 여기서 다시 계산된다
    [...tbody.children].forEach((tr, k) => {
      const x = posted[k]; if (!x) return;
      if (x.i >= 0) tr.dataset.chIdx = x.i;
      // 짤 회원 여부 — 채널 목록의 CID 가 없어도 영상의 채널 ID 로 확인한다
      const zc = tr.children[ruTableColIndex(table, '짤')];
      if (zc) zc.innerHTML = zealBadgeHtml({ cid: x.cid, handle: x.i >= 0 ? channels[x.i].handle : '' });
      _pmFillMetricCells(table, tr, x.d);
      // 제목이 없는 영상(링크만 저장한 인스타그램·틱톡)은 '영상 보기'로 링크가 보이게 한다
      const a = tr.querySelector('.vid-table-link');
      if (a && a.textContent.trim() === '-') a.textContent = '영상 보기';
      // 상태: 유튜브에서 읽어 온 행만 공개/비공개, 아니면 '-'
      const st = tr.children[ruTableColIndex(table, '상태')];
      if (st) {
        if (!_pmRowRead(x.row)) st.innerHTML = '<span class="vid-vis vid-vis--none">-</span>';
        else { const priv = /비공개/.test(String(x.row['상태'] || '')); st.innerHTML = `<span class="vid-vis ${priv ? 'vid-vis--private' : 'vid-vis--public'}">${priv ? '비공개' : '공개'}</span>`; }
      }
    });
  }
  pending.forEach(({ ch, i, d }) => tbody.appendChild(_pmPendingRow(table, ch, i, isAdmin, d)));
  const card = table.closest('.vid-card');
  const first = card && card.querySelector('.vid-stat-strip .vid-stat-num');
  if (first) first.textContent = doneCount;      // '완료 영상'은 승인 완료된 채널 수(게시물 등록 수가 아니다)
  if (typeof vidApplyColumns === 'function') vidApplyColumns(table);
  if (typeof vidApplyLimit === 'function') vidApplyLimit(card);
}

// ── 게시물 등록 팝업 ─────────────────────────────────────────────────
let _pmPostIdx = null;
function openPmPostModal(idx) {
  const i = Number(idx), ch = channels[i];
  if (!ch) return;
  _pmPostIdx = i;
  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  set('pmPostSub', `${ch.name} · ${PLAT_NAME_KO[ch.platform] || ch.platform}`);
  const input = document.getElementById('pmPostUrl');
  if (input) { input.value = ''; input.placeholder = ch.platform === 'ig' ? 'https://www.instagram.com/reel/…' : ch.platform === 'tt' ? 'https://www.tiktok.com/@…/video/…' : 'https://www.youtube.com/shorts/…'; }
  const st = document.getElementById('pmPostStatus'); if (st) { st.hidden = true; st.textContent = ''; }
  const btn = document.getElementById('pmPostSubmit'); if (btn) btn.disabled = false;
  document.getElementById('pmPostModal').classList.add('open');
  if (input) setTimeout(() => input.focus(), 30);
}
function closePmPostModal() { document.getElementById('pmPostModal')?.classList.remove('open'); _pmPostIdx = null; }

async function submitPmPost() {
  const i = _pmPostIdx, ch = channels[i];
  const input = document.getElementById('pmPostUrl'), st = document.getElementById('pmPostStatus'), btn = document.getElementById('pmPostSubmit');
  if (!ch || !input) return;
  const url = input.value.trim();
  const say = (msg, bad) => { if (st) { st.hidden = false; st.textContent = msg; st.classList.toggle('pm-modal-status--bad', !!bad); } };
  if (!/^https?:\/\/\S+$/i.test(url)) { say('영상 링크는 http:// 또는 https:// 로 시작하는 주소를 넣어주세요.', true); return; }
  if (_pmSrvOn() && Api.isAdmin()) {
    btn.disabled = true; say('영상 정보를 가져오는 중…');
    const r = await Api.req('/api/premium/post?campaign=' + encodeURIComponent(_logKey()), { method: 'POST', body: { chKey: chKey(ch), name: ch.name, cid: ch.cid || '', platform: ch.platform, url } });
    btn.disabled = false;
    if (!r.ok) { say(r.error || '등록하지 못했습니다.', true); return; }
    closePmPostModal();
    pmSetServerRows(r.data.rows, r.data.pub);
    showToast(r.data.note || '게시물을 등록했습니다. 광고주 화면에는 [연동]을 누르면 반영됩니다.');
    pmZealSync([r.data.row], true);       // 짤 회원 여부 조회(영상의 채널 ID 기준)
    return;
  }
  // 서버가 없으면 이 화면에만 남긴다
  CH_POST[i] = { url, uploadedAt: new Date().toISOString().replace('T', ' ').slice(0, 16) };
  _simPosted.add(i);
  closePmPostModal();
  renderResultPanel();
}

// 표의 삭제 버튼 — 등록한 게시물(영상 링크)을 지우면 그 채널은 다시 [+ 등록] 상태가 된다
async function pmDeletePost(row) {
  const i = row.dataset.chIdx !== undefined ? Number(row.dataset.chIdx) : -1;
  if (_pmSrvOn() && Api.isAdmin()) {
    const nameCell = row.children[ruTableColIndex(row.closest('table'), '채널명')];
    const key = i >= 0 ? chKey(channels[i]) : '';
    // 채널 목록에 없는 행(리포트로 올린 행)은 이름·플랫폼으로 지운다
    const r = i >= 0
      ? await Api.req('/api/premium/post/delete?campaign=' + encodeURIComponent(_logKey()), { method: 'POST', body: { chKey: key, name: channels[i].name, platform: channels[i].platform } })
      : await Api.req('/api/videos/delete?campaign=' + encodeURIComponent(_logKey()), { method: 'POST', body: { name: _pmNm(nameCell && (nameCell.title || nameCell.textContent)), platform: row.dataset.platform || 'yt' } });
    if (!r.ok) { alert(r.error || '서버에 삭제를 반영하지 못했습니다.'); return; }
    const cur = _pmSrvGet(); if (cur && r.data.rows) cur.rows = r.data.rows;
    else if (cur) cur.rows = cur.rows.filter(x => !(ruRowPlat(x) === (row.dataset.platform || 'yt') && _pmNm(x.name) === _pmNm(nameCell && (nameCell.title || nameCell.textContent))));
    if (r.data.pub && typeof ruNotePub === 'function') ruNotePub(_logKey(), r.data.pub);
    renderResultPanel();
    showToast('삭제했습니다. 광고주 화면에는 [연동]을 누르면 반영됩니다.');
    return;
  }
  if (i >= 0) { _simPosted.delete(i); delete CH_POST[i]; }
  renderResultPanel();
}

// ── 프리미엄 리포트 업로드: 행마다 채널(채널명 또는 CID) + 영상 링크 + 프리미엄 지표(공유·평균 시청·국가·연령대·성별) ──
// (11-30 흐름) 예전의 '프리미엄 지표' 탭·업로드를 이 업로드 하나로 합쳤다. 함수 이름(openPmMetricsModal 등)과 모달(#pmMetricsModal)은 그대로 쓴다.
//  · 채널은 이 캠페인의 승인 채널과 CID → 채널명 순서로 맞춘다(맞지 않는 행은 건너뛰고 알려 준다)
//  · 영상 링크는 서버의 /api/premium/post 로 저장 — 유튜브 링크면 서버가 업로드일·영상 제목·길이·조회수·참여율·좋아요·댓글·유료광고·#광고를 읽어 채운다
//  · 지표는 /api/premium/metrics 로 저장(키 = CID, 없으면 '플랫폼|채널명' 대체 키)
//  · 서버가 없으면(데모) 이 화면에만 반영 — 영상 제목~광고문구는 '-' 로 남는다
// 헤더 이름으로 열을 찾는다 — 열 순서·대소문자·공백·괄호 안 설명((초) 등)은 상관없고, 모르는 열은 무시한다
const PM_METRIC_HEADS = {
  cid: ['cid', '채널id', '채널아이디', 'channelid', '채널코드'],
  name: ['채널명', '채널', '채널이름', 'channel', 'channelname', 'name'],
  url: ['영상url', 'url', '영상링크', '링크', '영상주소', 'videourl', 'link', '게시물url', '게시물링크'],
  shares: ['공유', '공유수', '공유횟수', 'shares', 'share'],
  watch: ['평균시청', '평균시청시간', '평균시청초', '평균시청시간초', '시청시간', 'avgwatch', 'avgwatchtime', 'watchtime'],
  reach: ['도달', '도달수', 'reach'],
  country: ['국가', '국가명', 'country', '지역'],
  age: ['연령대', '연령', '나이', 'age', 'agegroup'],
  gender: ['성별', 'gender', 'sex'],
};
const PM_METRIC_FIELDS = ['shares', 'watch', 'reach', 'country', 'age', 'gender'];
const _pmHeadKey = h => String(h == null ? '' : h).toLowerCase().replace(/\([^)]*\)|（[^）]*）/g, '').replace(/[\s_\-./]/g, '');
let _pmMetricRows = null;      // 파일에서 읽은 행 [{cid, name, url, shares…}]

// 서버의 cleanMetric 과 같은 규칙(서버 없이 데모로 쓸 때만 쓴다)
const _PM_COUNTRY = { '한국': 'KR', '대한민국': 'KR', korea: 'KR', 'south korea': 'KR', '미국': 'US', usa: 'US', 'united states': 'US', '일본': 'JP', japan: 'JP' };
function _pmCleanMetric(raw) {
  const o = {};
  const num = v => { const t = String(v == null ? '' : v).trim(); const ms = t.match(/^(\d+):(\d{1,2})$/); if (ms) return +ms[1] * 60 + +ms[2]; const m = t.replace(/,/g, '').match(/-?\d+(\.\d+)?/); return m ? Math.round(+m[0]) : null; };
  const sh = num(raw.shares); if (sh !== null) o.shares = sh;
  const w = num(raw.watch); if (w !== null) o.watch = w;
  const rc = num(raw.reach); if (rc !== null) o.reach = rc;
  const c = String(raw.country == null ? '' : raw.country).trim().toLowerCase();
  if (c) { const k = _PM_COUNTRY[c] || (/^[a-z]{2}$/.test(c) ? c.toUpperCase() : ''); if (k) o.country = k; }
  const a = String(raw.age == null ? '' : raw.age).match(/\d+/);
  if (a) { const n = +a[0]; o.age = n < 25 ? '18-24' : n < 35 ? '25-34' : n < 45 ? '35-44' : n < 55 ? '45-54' : '55+'; }
  const g = String(raw.gender == null ? '' : raw.gender).trim().toLowerCase();
  if (/^(f|female|여|여성|여자)$/.test(g)) o.gender = 'F'; else if (/^(m|male|남|남성|남자)$/.test(g)) o.gender = 'M';
  return o;
}

function openPmMetricsModal() {
  _pmMetricRows = null;
  const fi = document.getElementById('pmMetricsFile'); if (fi) fi.value = '';
  const lb = document.getElementById('pmMetricsLabel'); if (lb) lb.textContent = '엑셀(.xlsx)·CSV 파일을 클릭하여 선택';
  const st = document.getElementById('pmMetricsStatus'); if (st) { st.hidden = true; st.textContent = ''; }
  const btn = document.getElementById('pmMetricsSubmit'); if (btn) { btn.disabled = true; btn.textContent = '올리기 (0개)'; }
  document.getElementById('pmMetricsModal').classList.add('open');
}
function closePmMetricsModal() { document.getElementById('pmMetricsModal')?.classList.remove('open'); }

function downloadPmMetricsSample() {
  ruSaveBlob('프리미엄_리포트_업로드_샘플.xlsx', Xlsx.write([
    ['채널명', 'CID', '영상 URL', '공유', '평균 시청', '국가', '연령대', '성별'],
    ['삽시간', 'UCnLwQwwn3Q4NaTjfEPB9Brg', 'https://www.youtube.com/shorts/영상ID11자리', '412', '34', '한국', '25-34', '여성'],
    ['패피소희', '', 'https://www.instagram.com/reel/게시물ID/', '133', '21', '한국', '35-44', '남성'],
  ], { numericCols: ['공유', '평균 시청'], sheetName: '프리미엄리포트' }));
}

async function pmMetricsFileChosen(input) {
  const file = input.files && input.files[0];
  const lb = document.getElementById('pmMetricsLabel'), btn = document.getElementById('pmMetricsSubmit'), st = document.getElementById('pmMetricsStatus');
  _pmMetricRows = null;
  if (btn) { btn.disabled = true; btn.textContent = '올리기 (0개)'; }
  if (st) st.hidden = true;
  if (!file) return;
  let rows;
  try { rows = await ruReadFile(file); } catch (e) { if (lb) lb.textContent = e.message || '파일을 읽을 수 없습니다.'; return; }
  // 제목 줄이 먼저 있어도 되도록 위쪽 10줄 안에서 채널명 또는 CID 헤더가 있는 줄을 머리글로 본다
  const isKey = c => PM_METRIC_HEADS.cid.includes(_pmHeadKey(c)) || PM_METRIC_HEADS.name.includes(_pmHeadKey(c));
  const hi = rows.slice(0, 10).findIndex(r => r.some(isKey));
  if (hi < 0) { if (lb) lb.textContent = '"채널명" 또는 "CID" 열을 찾을 수 없습니다. 샘플 파일 형식을 확인해주세요.'; return; }
  const head = rows[hi].map(_pmHeadKey);
  const idx = {};
  Object.keys(PM_METRIC_HEADS).forEach(k => { idx[k] = head.findIndex(h => PM_METRIC_HEADS[k].includes(h)); });
  if (idx.url < 0 && !PM_METRIC_FIELDS.some(k => idx[k] >= 0)) { if (lb) lb.textContent = '영상 URL 열과 지표 열(공유·평균 시청·국가·연령대·성별)이 하나도 없습니다.'; return; }
  _pmMetricRows = rows.slice(hi + 1).map(r => {
    const o = {};
    Object.keys(idx).forEach(k => { if (idx[k] >= 0) o[k] = String(r[idx[k]] == null ? '' : r[idx[k]]).trim(); });
    return o;
  }).filter(r => r.cid || r.name);
  if (lb) lb.textContent = `${file.name} 선택됨 (${_pmMetricRows.length}행 인식)`;
  if (btn) { btn.disabled = !_pmMetricRows.length; btn.textContent = `올리기 (${_pmMetricRows.length}개)`; }
}

// 파일의 한 행을 이 캠페인의 승인 채널에 맞춘다 — CID 우선, 없으면 채널명. 서버에 이미 저장된 게시물의 채널 ID 로도 찾는다.
function _pmMatchChannel(r, doneItems) {
  if (r.cid) {
    const hit = doneItems.find(({ ch }) => ch.cid && ch.cid === r.cid);
    if (hit) return hit;
    const srvRow = _pmSrvOn() ? _pmSrvGet().rows.find(x => x.cid === r.cid) : null;
    if (srvRow) { const h2 = doneItems.find(({ ch }) => (srvRow.chKey && srvRow.chKey === chKey(ch)) || (ruRowPlat(srvRow) === ch.platform && _pmNm(srvRow.name) === _pmNm(ch.name))); if (h2) return h2; }
  }
  if (r.name) { const nm = _pmNm(r.name); return doneItems.find(({ ch }) => _pmNm(ch.name) === nm) || null; }
  return null;
}

async function runPmMetrics() {
  if (!_pmMetricRows || !_pmMetricRows.length) return;
  const btn = document.getElementById('pmMetricsSubmit'), st = document.getElementById('pmMetricsStatus');
  const say = (msg, bad) => { if (st) { st.hidden = false; st.textContent = msg; st.classList.toggle('pm-modal-status--bad', !!bad); } };
  const doneItems = channels.map((ch, i) => ({ ch, i })).filter(({ i }) => chState[i] === 'selected' && chReviewState[i] === '승인 완료');
  const matched = [], miss = [];
  _pmMetricRows.forEach(r => { const hit = _pmMatchChannel(r, doneItems); if (hit) matched.push({ r, ...hit }); else miss.push(r.name || r.cid); });
  if (!matched.length) { say('이 캠페인의 승인 채널과 맞는 행이 없습니다. 채널명(또는 CID)이 ③ 결과 표의 채널명과 같은지 확인해주세요.', true); return; }
  const badUrl = matched.filter(x => x.r.url && !/^https?:\/\/\S+$/i.test(x.r.url));
  const missText = miss.length ? ` · 맞지 않은 행 ${miss.length}개(${miss.slice(0, 2).join(', ')}${miss.length > 2 ? ' …' : ''})` : '';

  // ── 서버 연결(관리자): 영상 링크 → /api/premium/post, 지표 → /api/premium/metrics ──
  if (_pmSrvOn()) {
    if (!Api.isAdmin()) { say('관리자 계정으로 로그인해야 리포트를 올릴 수 있습니다.', true); return; }
    btn.disabled = true;
    const fails = [];
    const cidOf = {};     // 채널 index → 영상에서 알아낸 채널 ID
    let posted = 0, lastRows = null, lastPub = null;
    const withUrl = matched.filter(x => x.r.url && !badUrl.includes(x));
    for (let k = 0; k < withUrl.length; k++) {
      const { r, ch, i } = withUrl[k];
      say(`영상 정보를 가져오는 중… (${k + 1}/${withUrl.length})`);
      const res = await Api.req('/api/premium/post?campaign=' + encodeURIComponent(_logKey()), { method: 'POST', body: { chKey: chKey(ch), name: ch.name, cid: ch.cid || '', platform: ch.platform, url: r.url } });
      if (!res.ok) { fails.push(`${ch.name}: ${res.error || '저장 실패'}`); continue; }
      posted++; lastRows = res.data.rows; lastPub = res.data.pub;
      if (res.data.row && res.data.row.cid) cidOf[i] = res.data.row.cid;
    }
    if (lastRows) { const cur = _pmSrvGet(); cur.rows = lastRows; if (lastPub && typeof ruNotePub === 'function') ruNotePub(_logKey(), lastPub); }
    // 지표 — CID(채널 목록 → 영상의 채널 ID → 파일의 CID) 가 없으면 '플랫폼|채널명' 대체 키로 저장한다
    const mRows = matched.map(({ r, ch, i }) => {
      const o = { cid: ch.cid || cidOf[i] || r.cid || _pmAltKey(ch.platform, ch.name) };
      let has = false; PM_METRIC_FIELDS.forEach(f => { if (r[f]) { o[f] = r[f]; has = true; } });
      return has ? o : null;
    }).filter(Boolean);
    let savedM = 0;
    if (mRows.length) {
      say('지표를 저장하는 중…');
      const res = await Api.req('/api/premium/metrics?campaign=' + encodeURIComponent(_logKey()), { method: 'POST', body: mRows });
      if (res.ok) { _pmSrvGet().metrics = res.data.metrics || {}; savedM = res.data.saved; if (res.data.pub && typeof ruNotePub === 'function') ruNotePub(_logKey(), res.data.pub); }
      else fails.push('지표: ' + (res.error || '저장 실패'));
    }
    btn.disabled = false;
    renderResultPanel();
    pmZealSync(lastRows || [], true);
    badUrl.forEach(x => fails.push(`${x.ch.name}: 영상 링크는 http:// 또는 https:// 로 시작해야 합니다`));
    const msg = `영상 링크 ${posted}건 · 지표 ${savedM}건 저장${missText} · 광고주 화면에는 [연동] 후 반영됩니다.`;
    if (fails.length) { say(msg + '\n못 올린 것: ' + fails.slice(0, 5).join(' / ') + (fails.length > 5 ? ' …' : ''), true); return; }
    closePmMetricsModal();
    showToast(msg);
    return;
  }

  // ── 서버 없음(데모): 이 화면에만 반영 ──
  matched.forEach(({ r, i }) => {
    if (r.url && /^https?:\/\/\S+$/i.test(r.url)) { CH_POST[i] = { url: r.url }; _simPosted.add(i); }
    const mt = _pmCleanMetric(r);
    if (Object.keys(mt).length) CH_PREMIUM[i] = Object.assign({}, _PM_EMPTY, mt);
  });
  closePmMetricsModal();
  renderResultPanel();
  showToast(`${matched.length}개 채널에 반영했습니다(이 화면에만)${missText}`);
}
document.addEventListener('change', function(e) { if (e.target && e.target.id === 'pmMetricsFile') pmMetricsFileChosen(e.target); });

// [갱신](조회수 갱신 버튼) 때 프리미엄 표에서 먼저 하는 일 — 영상 링크는 있는데 유튜브에서 아직 읽지 못한 행(업로드 때 키가 없었거나 실패)을 다시 읽어 채운다.
// /api/premium/post 를 같은 링크로 다시 부르므로 하루 1회 한도와 상관없다. 읽은 개수를 돌려준다.
async function pmActivateUnread() {
  if (!_pmSrvOn() || !Api.isAdmin()) return 0;
  const cur = _pmSrvGet();
  const todo = (cur.rows || []).filter(r => r.chKey && ruRowPlat(r) === 'yt' && /^https?:\/\//i.test(String(r['영상 URL'] || '')) && ruParseNumber(r['조회수']) === null);
  let n = 0;
  for (const r of todo) {
    const res = await Api.req('/api/premium/post?campaign=' + encodeURIComponent(_logKey()), { method: 'POST', body: { chKey: r.chKey, name: r.name, cid: r.cid || '', platform: 'yt', url: r['영상 URL'] } });
    if (res.ok && res.data.rows) { cur.rows = res.data.rows; if (_pmRowRead(res.data.row)) n++; }
  }
  return n;
}

// ── 결과 패널 렌더 ────────────────────────────────────────────────────
function renderResultPanel() {
  const container = document.getElementById('chResultContent');
  if (!container) return;

  const isAdmin = document.body.dataset.viewerRole === 'admin';

  // 프리미엄 지표는 별도 탭 없이 참여 영상 표의 열(공유~성별)로만 보인다(11-30). [표시 설정]의 켜고 끄기는 열(data-hide-premium)이 따른다.
  _pmShownMetrics = ((window._colsByKey || {})[_logKey()] || {}).premium !== false;
  _pmActiveSubTab = 'videos';
  const doneItems = channels
    .map((ch, i) => ({ ch, i }))
    .filter(({ i }) => chState[i] === 'selected' && chReviewState[i] === '승인 완료');

  const doneCount = doneItems.length;
  const res = _pmResultRows(doneItems);                 // 등록된 게시물 행 + 등록 전인 승인 채널
  const postedCount = res.posted.length;
  const totalViews = res.posted.reduce((n, x) => n + (ruParseNumber(x.row['조회수']) || 0), 0);
  const hasViews = res.posted.some(x => ruParseNumber(x.row['조회수']) !== null);
  const pct = GOAL > 0 ? Math.round(postedCount / GOAL * 100) : 0;

  // 플랫폼이 복수인 캠페인에서만 필터 칩을 보여준다. 상단 완료/집계 통계는
  // 캠페인 전체 기준을 유지하고, 테이블 행 + 프리미엄 지표만 필터를 반영한다.
  const donePlatforms = [...new Set([...doneItems.map(({ i }) => channels[i].platform), ...res.posted.map(x => ruRowPlat(x.row))])];
  if (_pmPlatformFilter !== 'all' && !donePlatforms.includes(_pmPlatformFilter)) _pmPlatformFilter = 'all';
  const filteredItems = _pmPlatformFilter === 'all'
    ? doneItems
    : doneItems.filter(({ i }) => channels[i].platform === _pmPlatformFilter);
  // 프리미엄 지표는 CID 로 찾는다 — 게시물 행은 영상의 채널 ID(없으면 채널 목록의 CID), 등록 전 채널은 채널 목록의 CID
  const postedShown = res.posted.filter(x => _pmPlatformFilter === 'all' || ruRowPlat(x.row) === _pmPlatformFilter)
    .map(x => {
      const cid = x.row.cid || (x.i >= 0 && channels[x.i].cid) || '';
      const alt = _pmAltKey(ruRowPlat(x.row), x.i >= 0 ? channels[x.i].name : x.row.name);
      return { ...x, cid, d: _pmMetricOf(cid, x.i, alt) };
    });
  // 영상 링크가 아직 없는 승인 채널 — 지표도 '-'(업로드 전)
  const pendingShown = res.pending.filter(({ ch }) => _pmPlatformFilter === 'all' || ch.platform === _pmPlatformFilter)
    .map(it => ({ ...it, d: null }));
  const platFilterHtml = donePlatforms.length > 1 ? `
    <div class="vid-plat-filter" role="tablist" aria-label="플랫폼 필터">
      <button class="vid-plat-chip${_pmPlatformFilter === 'all' ? ' active' : ''}" data-fn="pmSetPlatformFilter" data-args="all">전체</button>
      ${donePlatforms.map(p => `<button class="vid-plat-chip${_pmPlatformFilter === p ? ' active' : ''}" data-fn="pmSetPlatformFilter" data-args="${p}">${platBadge(p)}${PLAT_NAME_KO[p] || p}</button>`).join('')}
    </div>` : '';
  // 조회수 갱신 대상 선택 — 복수 플랫폼일 때만 노출
  const refreshSelectHtml = donePlatforms.length > 1 ? `
    <select class="vid-plat-select" id="pmRefreshPlat" aria-label="갱신 대상 플랫폼">
      <option value="all">전체 플랫폼</option>
      ${donePlatforms.map(p => `<option value="${p}">${PLAT_NAME_KO[p] || p}</option>`).join('')}
    </select>` : '';

  // 탭3 카드 카운트 + 뱃지 갱신
  const hero3 = document.getElementById('chTabHero3Sel');
  if (hero3) hero3.textContent = postedCount;
  const badge3 = document.getElementById('chTab3Badge');
  if (badge3) {
    const isDone = postedCount >= GOAL;
    badge3.textContent = isDone ? '완료' : '진행 중';
    badge3.className = isDone ? 'ch-tab3-badge ch-tab3-badge--done' : 'ch-tab3-badge ch-tab3-badge--progress';
  }

  // 헤더 액션 버튼 + 뱃지 갱신
  const headerActions = document.getElementById('chHeaderActions');
  const campaignBadge = document.getElementById('chCampaignBadge');
  if (headerActions) headerActions.style.display = doneCount > 0 ? '' : 'none';
  if (campaignBadge) {
    // 캠페인 상태는 광고주 카드와 동일하게 표기(채널 선정 중). 양쪽 상태값 통일.
    // 실서비스에선 카드와 같은 캠페인 상태값을 그대로 읽어 온다.
    campaignBadge.textContent = '채널 선정 중';
    campaignBadge.className   = 'cd-badge running';
  }

  if (!doneCount && !res.posted.length) {
    container.innerHTML = `<div class="ch-placeholder">
      <div class="ch-placeholder-icon">📊</div>
      <div class="ch-placeholder-title">캠페인 결과</div>
      <div class="ch-placeholder-desc">승인된 영상이 생기면 결과 리포트가 표시됩니다.</div>
      ${isAdmin ? `<button class="cd-btn cd-btn-edit" style="margin-top:14px" data-fn="openVidColsModal" title="유료광고·#광고 열을 보일지 정합니다">표시 설정</button>` : ''}
    </div>`;
    return;
  }

  container.innerHTML = `
    <div class="cd-report-row">

      <!-- 1열: 포스터 이미지 -->
      <div class="cd-poster-col">
        <div class="cd-poster-placeholder">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="color:var(--gray-light)"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>
          <span>포스터 이미지</span>
        </div>
      </div>

      <!-- 2열: 리포트 타임라인 -->
      <div class="cd-timeline-card">
        <div class="cd-timeline-head">
          <span>리포트 타임라인</span>
          <button class="cd-add-round-btn admin-only" data-fn="openAddRoundModal">+ 회차 추가</button>
        </div>
        <div class="cd-tl-track-row">
          <span class="cd-timeline-period">성과 집계 예정</span>
          <div class="cd-tl-progress">
          <div class="cd-tl-prog-track">
            <div class="cd-tl-prog-fill" style="width:${pct >= 100 ? 84 : 0}%"></div>
            <div class="cd-tl-marker" style="left:25%">
              <div class="cd-tl-marker-dot"></div>
              <div class="cd-tl-marker-lbl">1차</div>
              <div class="cd-tl-marker-tip">1차 · 전체 완료 시점</div>
            </div>
            <div class="cd-tl-marker" style="left:70%">
              <div class="cd-tl-marker-dot"></div>
              <div class="cd-tl-marker-lbl">2차</div>
              <div class="cd-tl-marker-tip">2차 · 완료 2주 후</div>
            </div>
            <div class="cd-tl-marker cd-tl-marker--final" style="left:100%">
              <div class="cd-tl-marker-dot"></div>
              <div class="cd-tl-marker-lbl">최종</div>
              <div class="cd-tl-marker-tip">최종 · 완료 4주 후</div>
            </div>
          </div>
          </div><!-- /cd-tl-progress -->
        </div><!-- /cd-tl-track-row -->
        <div class="cd-tl-list">
          <div class="cd-tl-row">
            <div class="cd-tl-num">1</div>
            <div class="cd-tl-info">
              <div class="cd-tl-title">1차 <span class="cd-tl-pct">집계 예정</span></div>
              <div class="cd-tl-meta">전체 승인 완료 시점 기준</div>
            </div>
          
            <div class="cd-tl-act admin-only">
              <button class="cd-tl-act-btn" data-tl-act="edit" title="수정" aria-label="회차 수정"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg></button>
              <button class="cd-tl-act-btn cd-tl-act-btn--del" data-tl-act="delete" title="삭제" aria-label="회차 삭제"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg></button>
            </div>
          </div>
          <div class="cd-tl-row">
            <div class="cd-tl-num">2</div>
            <div class="cd-tl-info">
              <div class="cd-tl-title">2차 <span class="cd-tl-pct">집계 예정</span></div>
              <div class="cd-tl-meta">완료 2주 후 기준</div>
            </div>
          
            <div class="cd-tl-act admin-only">
              <button class="cd-tl-act-btn" data-tl-act="edit" title="수정" aria-label="회차 수정"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg></button>
              <button class="cd-tl-act-btn cd-tl-act-btn--del" data-tl-act="delete" title="삭제" aria-label="회차 삭제"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg></button>
            </div>
          </div>
          <div class="cd-tl-row cd-tl-row--final">
            <div class="cd-tl-num cd-tl-num--final">🏆</div>
            <div class="cd-tl-info">
              <div class="cd-tl-title">최종 <span class="cd-tl-pct">집계 예정</span></div>
              <div class="cd-tl-meta">완료 4주 후 기준</div>
            </div>
          
            <div class="cd-tl-act admin-only">
              <button class="cd-tl-act-btn" data-tl-act="edit" title="수정" aria-label="회차 수정"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg></button>
              <button class="cd-tl-act-btn cd-tl-act-btn--del" data-tl-act="delete" title="삭제" aria-label="회차 삭제"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg></button>
            </div>
          </div>
        </div>
      </div>

      <!-- 3열: 결과 카드 -->
      <div class="cd-result-card">
        ${pct >= 100 ? '<div class="cd-result-badge">🏆 영상 목표 달성!</div>' : ''}
        <div class="cd-result-hero">${pct}%</div>
        <div class="cd-result-list">
          <div class="cd-result-item">
            <span class="cd-result-lbl">목표 영상 수</span>
            <span class="cd-result-val">${GOAL}개</span>
          </div>
          <div class="cd-result-item">
            <span class="cd-result-lbl">게시물 등록 완료</span>
            <span class="cd-result-val cd-result-val--accent">${postedCount}개</span>
          </div>
          <div class="cd-result-item">
            <span class="cd-result-lbl">달성 조회수</span>
            ${hasViews ? `<span class="cd-result-val">${totalViews.toLocaleString()}</span>` : '<span class="cd-result-val" style="opacity:.6;font-size:12px">집계 예정</span>'}
          </div>
          <div class="cd-result-item" style="border-bottom:none">
            <span class="cd-result-lbl">집행 금액</span>
            <span class="cd-result-val">₩150,000,000</span>
          </div>
        </div>
      </div>

    </div>

    <div class="vid-card">
      <div class="vid-card-head">
        참여 영상
        ${isAdmin ? `<div class="vid-head-actions">
          ${refreshSelectHtml}
          <button class="cd-btn cd-btn-excel vid-refresh-btn" data-fn="refreshViewCounts"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 4v6h-6"/><path d="M1 20v-6h6"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>조회수 갱신</button>
          <button class="cd-btn cd-btn-edit" data-fn="openVidColsModal" title="유료광고·#광고 열을 보일지 정합니다"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h0a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h0a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v0a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>표시 설정</button>
          <button class="cd-btn cd-btn-edit" data-fn="openPmMetricsModal" title="채널명 또는 CID · 영상 링크 · 공유~성별 지표를 한 파일로 올립니다"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m17 8-5-5-5 5"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/></svg>리포트 업로드</button>
        </div>` : ''}
      </div>
      <div class="vid-stat-strip">
        <div class="vid-stat-col">
          <div class="vid-stat-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="3"/><path d="m9 9 6 3-6 3V9z" fill="currentColor" stroke="none"/></svg>
          </div>
          <div class="vid-stat-num vid-stat-num--accent">${doneCount}</div>
          <div class="vid-stat-lbl">완료 영상</div>
        </div>
        <div class="vid-stat-col">
          <div class="vid-stat-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8" fill="currentColor" stroke="none"/></svg>
          </div>
          <div class="vid-stat-num" style="font-size:13px;color:var(--gray-light)">집계 예정</div>
          <div class="vid-stat-lbl">총 조회수</div>
        </div>
        <div class="vid-stat-col">
          <div class="vid-stat-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </div>
          <div class="vid-stat-num" style="font-size:13px;color:var(--gray-light)">집계 예정</div>
          <div class="vid-stat-lbl">총 좋아요</div>
        </div>
        <div class="vid-stat-col">
          <div class="vid-stat-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          </div>
          <div class="vid-stat-num" style="font-size:13px;color:var(--gray-light)">집계 예정</div>
          <div class="vid-stat-lbl">총 댓글</div>
        </div>
      </div>
      ${isAdmin && !_pmSrvOn() ? `<div class="ch-sim-notice"><span class="ch-sim-notice-icon">🔧</span>서버에 연결되지 않아 리포트(영상 링크·지표)는 이 화면에만 임시로 반영됩니다(새로고침하면 사라집니다). 영상 제목~광고문구는 서버에 연결해야 유튜브에서 읽어 옵니다</div>` : ''}
      ${platFilterHtml}
      <div class="pm-pane active" id="pmPaneVideos">
        <div class="vid-table-wrap">
          <table class="vid-table" id="pmResultTable" data-vid-mode="premium">
            ${_pmTheadHtml()}
            <tbody></tbody>
          </table>
        </div>
        <div class="vid-empty" style="display:none">등록된 게시물이 없습니다.</div>
        <div class="vid-expand-row"><button class="vid-expand-btn" data-fn="toggleVidList" data-stop="1" hidden>전체 보기 ↓</button></div>
      </div>

    </div>`;
  _pmFillResultTable(container.querySelector('#pmResultTable'), postedShown, pendingShown, doneCount, isAdmin);
  // 패널을 다시 그리면 연동 버튼 문구가 처음 값으로 돌아가므로 현재 연동 상태를 다시 표시한다
  try { if (typeof ruRefreshPubButton === 'function') ruRefreshPubButton(); } catch (e) {}
}

// 참여 영상 ↔ 프리미엄 지표 전환. 결과 패널은 매번 새로 그려지므로 위임으로 처리한다.
document.addEventListener('click', function(e) {
  const tab = e.target.closest('[data-pm-tab]');
  if (!tab) return;
  const card = tab.closest('.vid-card');
  if (!card) return;
  _pmActiveSubTab = tab.dataset.pmTab; // 플랫폼 필터로 재렌더링해도 보던 탭이 유지되도록 기억
  card.querySelectorAll('[data-pm-tab]').forEach(b => b.classList.toggle('active', b === tab));
  const want = tab.dataset.pmTab === 'metrics' ? 'pmPaneMetrics' : 'pmPaneVideos';
  card.querySelectorAll('.pm-pane').forEach(p => p.classList.toggle('active', p.id === want));
});

// ── 프리미엄 지표 ─────────────────────────────────────────────────────
// 채널별 상세 지표. CH_POST 와 같은 형태로 두어 실제 API 수신값으로 교체하기 쉽게 한다.
// watch=평균 시청 시간(초), reach=도달, shares=공유수, age=연령대, country=국가코드
// age/country 가 null 이면 "조회 불가"(크리에이터가 데이터를 제공하지 않은 경우)
// 서버 없이(데모)는 [리포트 업로드]로 올린 값만 들어간다 — 처음엔 비어 있어 업로드 전엔 지표 열이 모두 '-'(11-30 흐름).
const CH_PREMIUM = {};

const CH_PREMIUM_DEMO = JSON.parse(JSON.stringify(CH_PREMIUM));   // 서버 지표가 없을 때 예시 캠페인이 되돌아갈 값

const GENDER_LABEL = { F: '여성', M: '남성' };
const GENDER_COLOR = { F: '#DB2777', M: '#2563EB' };

// 연령대 색 — dataviz 검증(전체 쌍, CVD 포함)을 통과한 조합.
// 참조 시안의 indigo/purple/blue 조합은 적록색맹에서 ΔE 0.9~6.9 로 구분이 안 돼 교체했다.
const AGE_ORDER  = ['18-24', '25-34', '35-44', '45-54', '55+'];
const AGE_COLOR  = { '18-24': '#7C3AED', '25-34': '#FF4500', '35-44': '#2563EB', '45-54': '#16A34A', '55+': '#DB2777' };
const NO_DATA_COLOR = '#94A3B8';
const NO_DATA_LABEL = '기타';
const COUNTRY_NAME = { KR: '대한민국', US: '미국', JP: '일본' };
const COUNTRY_FLAG = { KR: '🇰🇷', US: '🇺🇸', JP: '🇯🇵' };
// 국가 색 — AGE_COLOR와 동일한 검증된 3색(주황·파랑·초록)을 재사용(CVD 전체쌍 통과 조합)
const COUNTRY_COLOR = { KR: '#FF4500', US: '#2563EB', JP: '#16A34A' };

function hexA(hex, alpha) {
  const h = hex.replace('#', '');
  const r = parseInt(h.substring(0, 2), 16), g = parseInt(h.substring(2, 4), 16), b = parseInt(h.substring(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

// 원형(도넛) 차트 — segments: [{ label, count, pct, color }], 그려지는 순서 = 배열 순서
// 연령대·성별은 고정 순서를 유지해야 하므로 정렬은 호출부 책임, 여기서는 그리기만 한다
// 세그먼트가 2개 이상일 때만 끝을 둥글린다 — 1개(100%)일 땐 이음매가 생겨 보기 흉해진다
function donutSVG(segments, size, stroke) {
  size = size || 148; stroke = stroke || 26;
  const cx = size / 2, r = (size - stroke) / 2;
  const circumf = 2 * Math.PI * r;
  const rounded = segments.length > 1;
  const gap = rounded ? stroke * 0.55 : 0; // 둥근 끝 두께만큼 여백을 넉넉히 둬 겹침 방지
  let offset = 0;
  const arcs = segments.map((seg, i) => {
    const raw = (seg.pct / 100) * circumf;
    const len = Math.max(raw - gap, 0.0001);
    const circle = `<circle class="pm-arc" data-idx="${i}" cx="${cx}" cy="${cx}" r="${r}" fill="none" stroke="${seg.color}"
      stroke-width="${stroke}" stroke-linecap="${rounded ? 'round' : 'butt'}"
      stroke-dasharray="${len} ${circumf - len}" stroke-dashoffset="${-offset}"
      transform="rotate(-90 ${cx} ${cx})"><title>${seg.label} ${seg.pct}% · ${seg.count}개</title></circle>`;
    offset += raw;
    return circle;
  }).join('');
  const srLabel = segments.map(s => `${s.label} ${s.pct}%`).join(', ');
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="${srLabel}">
    <circle cx="${cx}" cy="${cx}" r="${r}" fill="none" stroke="var(--gray-bg)" stroke-width="${stroke}"/>
    ${arcs}
  </svg>`;
}

// 범례에 수치를 항상 함께 적어 색에만 의존하지 않게 한다 (도넛 공통 사용). 각 항목에
// 도넛 세그먼트와 같은 data-idx를 달아 마우스오버 시 서로 강조되도록 연결한다.
function donutLegend(segments) {
  return `<div class="pm-dlegend">${segments.map((s, i) => `
    <div class="pm-dlegend-item" data-idx="${i}">
      <i style="background:${s.color}"></i>
      <span class="pm-dlegend-lbl" title="${s.label}">${s.label}</span>
      <span class="pm-dlegend-pct">${s.pct}%</span>
    </div>`).join('')}</div>`;
}

// 도넛 중앙에는 비중이 가장 큰 구간을 그 색으로 강조해 띄운다 (그려지는 순서와 무관).
// 전체 래퍼에 1등 구간 색의 은은한 글로우를 깔아 단조로운 링에 포인트를 준다.
function donutCard(title, segments) {
  const top = segments.reduce((a, b) => (b.pct > a.pct ? b : a), segments[0]);
  return `
    <div class="pm-chart-card">
      <p class="pm-section-title">${title}</p>
      <div class="pm-donut-wrap" style="--glow:${hexA(top.color, 0.30)}">
        ${donutSVG(segments)}
        <div class="pm-donut-center">
          <span class="pm-donut-center-pct" style="color:${top.color}">${top.pct}%</span>
          <span class="pm-donut-center-lbl" title="${top.label}">${top.label}</span>
        </div>
      </div>
      ${donutLegend(segments)}
    </div>`;
}

// 연령대는 구간이 순서를 가진 값(어릴수록/많을수록)이라 좌측 가로 막대가 더 바로 읽힌다 —
// 라벨(좌) · 막대(가운데, 폭 = 비중) · 퍼센트(우) 한 줄에 한 구간씩.
function ageBarCard(title, segments) {
  // 막대 길이는 비중(%)을 그대로 쓴다 — 전체 대비 몫이므로 상대 스케일링 없이 그려야 왜곡이 없다.
  const rows = segments.map(s => `
    <div class="pm-hbar-row">
      <span class="pm-hbar-lbl" title="${s.label}">${s.label}</span>
      <div class="pm-hbar-track">
        <div class="pm-hbar-fill" style="width:${s.pct}%;background:${s.color}"></div>
      </div>
      <span class="pm-hbar-val">${s.pct}%</span>
    </div>`).join('');
  return `
    <div class="pm-chart-card pm-chart-card--bars">
      <p class="pm-section-title">${title}</p>
      <div class="pm-hbar-list">${rows}</div>
    </div>`;
}

// 범례 ↔ 도넛 세그먼트 상호 강조 (마우스오버). 결과 패널은 매번 새로 그려지므로 위임으로 처리한다.
function pmDonutFocus(card, idx) {
  card.querySelectorAll('.pm-arc').forEach(c => {
    const match = c.dataset.idx === idx;
    c.classList.toggle('pm-arc--focus', match);
    c.classList.toggle('pm-arc--dim', !match);
  });
  card.querySelectorAll('.pm-dlegend-item').forEach(it => it.classList.toggle('pm-dlegend-item--focus', it.dataset.idx === idx));
}
function pmDonutBlur(card) {
  card.querySelectorAll('.pm-arc').forEach(c => c.classList.remove('pm-arc--focus', 'pm-arc--dim'));
  card.querySelectorAll('.pm-dlegend-item').forEach(it => it.classList.remove('pm-dlegend-item--focus'));
}
document.addEventListener('mouseover', function(e) {
  const target = e.target.closest('.pm-arc, .pm-dlegend-item');
  if (!target) return;
  const card = target.closest('.pm-chart-card');
  if (!card) return;
  pmDonutFocus(card, target.dataset.idx);
});
document.addEventListener('mouseout', function(e) {
  const target = e.target.closest('.pm-arc, .pm-dlegend-item');
  if (!target) return;
  const card = target.closest('.pm-chart-card');
  if (card) pmDonutBlur(card);
});

function fmtNum(n) { return n.toLocaleString('ko-KR'); }

// 프리미엄 캠페인 전용 열. 프리미엄 지표 탭이 바로 이 값들을 집계한다.
// 조회수당(p-detail)·업로드당(p-detail-upload) 표에는 넣지 않는다.
function _pmMetricParts(d) {
  const none = '<span class="pm-cell-none">-</span>';
  if (!d) return [none, none, none, none, none];
  return [
    d.shares != null ? fmtNum(d.shares) : none,
    d.watch != null ? d.watch + '초' : none,
    d.country ? `<span class="pm-chip pm-chip--plain">${COUNTRY_FLAG[d.country] || '🌐'} ${escHtml(d.country)}</span>` : none,
    d.age ? `<span class="pm-chip" style="--c:${AGE_COLOR[d.age] || NO_DATA_COLOR}">${escHtml(d.age)}</span>` : none,
    d.gender ? `<span class="pm-chip" style="--c:${GENDER_COLOR[d.gender] || NO_DATA_COLOR}">${GENDER_LABEL[d.gender] || escHtml(d.gender)}</span>` : none,
  ];
}
function premiumCells(d) {
  const cls = ['pm-cell pm-cell--num', 'pm-cell pm-cell--num', 'pm-cell', 'pm-cell', 'pm-cell'];
  return _pmMetricParts(d).map((h, k) => `<td class="${cls[k]}">${h}</td>`).join('');
}

// 프리미엄 지표 탭 — 참여 영상 표의 지표 열을 요약한 차트 정리본. entries: [{name, platform, cid, d}]
function renderPremiumMetrics(entries) {
  const total = entries.length;
  const isAdmin = document.body.dataset.viewerRole === 'admin';
  // 프리미엄 지표는 리포트(엑셀·CSV)로 따로 올린다 — 채널 ID(CID)로 채널과 맞춘다
  const bar = isAdmin ? `<div class="pm-metrics-bar">
      <span class="pm-metrics-hint">공유·평균 시청·국가·연령대·성별은 리포트로 올립니다 · 채널 ID(CID) 기준으로 채널과 맞추며, 값은 참여 영상 표의 각 행에도 들어갑니다</span>
      <button class="cd-btn cd-btn-edit" data-fn="openPmMetricsModal"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m17 8-5-5-5 5"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/></svg>프리미엄 지표 업로드</button>
    </div>` : '';
  if (!total) {
    return bar + `<div class="pm-empty">승인 완료된 영상이 없어 지표를 집계할 수 없습니다.</div>`;
  }

  const rows = entries.map(e => e.d).filter(Boolean);
  const provided = rows.length;
  if (!provided) {
    return bar + `<div class="pm-empty">${isAdmin ? '아직 올린 프리미엄 지표가 없습니다. [프리미엄 지표 업로드]로 리포트를 올려주세요.' : '프리미엄 지표를 준비 중입니다.'}</div>`;
  }
  const watchRows = rows.filter(r => r.watch != null);
  const avgWatch = watchRows.length
    ? Math.round(watchRows.reduce((s, r) => s + r.watch, 0) / watchRows.length) : 0;
  const reachRows = rows.filter(r => r.reach != null);
  const totalReach  = reachRows.reduce((s, r) => s + r.reach, 0);
  const totalShares = rows.reduce((s, r) => s + (r.shares || 0), 0);

  // 연령대 집계 — 고정 순서 유지, 값이 있는 구간만 표시하고 미제공은 맨 뒤 중립색
  const ageCount = {};
  rows.forEach(r => { const k = r.age || '조회 불가'; ageCount[k] = (ageCount[k] || 0) + 1; });
  const ageKeys = AGE_ORDER.filter(k => ageCount[k]).concat(ageCount['조회 불가'] ? ['조회 불가'] : []);
  const ageSegments = ageKeys.map(k => ({
    label: k === '조회 불가' ? NO_DATA_LABEL : k, count: ageCount[k], pct: Math.round(ageCount[k] / provided * 100),
    color: k === '조회 불가' ? NO_DATA_COLOR : AGE_COLOR[k],
  }));

  // 성별 집계 — 연령대와 동일한 집계 방식. 미제공은 중립색으로 맨 뒤.
  const genCount = {};
  rows.forEach(r => { const k = r.gender || '조회 불가'; genCount[k] = (genCount[k] || 0) + 1; });
  const genKeys = ['F', 'M'].filter(k => genCount[k]).concat(genCount['조회 불가'] ? ['조회 불가'] : []);
  const genSegments = genKeys.map(k => ({
    label: k === '조회 불가' ? NO_DATA_LABEL : (GENDER_LABEL[k] || k), count: genCount[k],
    pct: Math.round(genCount[k] / provided * 100),
    color: k === '조회 불가' ? NO_DATA_COLOR : GENDER_COLOR[k],
  }));

  // 국가 집계 — 최다 국가 순으로 정렬(국가는 연령대·성별과 달리 고정 순서가 없다)
  const ctyCount = {};
  rows.forEach(r => { const k = r.country || '조회 불가'; ctyCount[k] = (ctyCount[k] || 0) + 1; });
  const ctyKeys = Object.keys(ctyCount).sort((a, b) => ctyCount[b] - ctyCount[a]);
  const ctySegments = ctyKeys.map(k => ({
    label: k === '조회 불가' ? NO_DATA_LABEL : (COUNTRY_NAME[k] || k), count: ctyCount[k],
    pct: Math.round(ctyCount[k] / provided * 100),
    color: k === '조회 불가' ? NO_DATA_COLOR : (COUNTRY_COLOR[k] || NO_DATA_COLOR),
  }));

  return bar + `
    <div class="pm-stat-grid">
      <div class="pm-stat pm-stat--a"><p class="pm-stat-lbl">데이터 제공 영상</p><p class="pm-stat-num">${provided}개</p><p class="pm-stat-sub">전체 ${total}개 중</p></div>
      <div class="pm-stat pm-stat--b"><p class="pm-stat-lbl">평균 시청 시간</p><p class="pm-stat-num">${avgWatch}초</p><p class="pm-stat-sub">${watchRows.length}개 영상 기준</p></div>
      <div class="pm-stat pm-stat--c"><p class="pm-stat-lbl">총 도달</p><p class="pm-stat-num">${reachRows.length ? fmtNum(totalReach) : '–'}</p></div>
      <div class="pm-stat pm-stat--d"><p class="pm-stat-lbl">총 공유수</p><p class="pm-stat-num">${fmtNum(totalShares)}</p></div>
    </div>

    <div class="pm-section-row">
      ${ageBarCard('주요 연령대', ageSegments)}
      ${donutCard('주요 성별', genSegments)}
      ${donutCard('주요 국가', ctySegments)}
    </div>`;
}

// ── 관리자 확정 시뮬레이션 (더미 토글) ──────────────────────────────
const ADVANCE_MAP = { '최종 확정 중': '제작 중', '제작 중': '검토 필요', '수정 중': '검토 필요' };

function advanceReviewState(idx) {
  const i = Number(idx);
  if (chState[i] !== 'selected') return;
  const cur = chReviewState[i] || '최종 확정 중';
  const next = ADVANCE_MAP[cur];
  if (next) chReviewState[i] = next;
  updateChSummary(); // renderReviewPanel + 탭 카드 ② 분포 갱신
}

// ── 크리에이터 거절 시뮬레이션 (더미 토글) ──────────────────────────
function creatorRejectCh(idx) {
  const i = Number(idx);
  if (chState[i] !== 'selected') return;
  chState[i] = 'rejected';
  delete chReviewState[i];
  renderChannels();
  updateChSummary();
}

// ── 토스트 ───────────────────────────────────────────────────────────
function showToast(msg) {
  const t = document.createElement('div');
  t.className = 'ch-toast';
  t.textContent = msg;
  document.body.appendChild(t);
  requestAnimationFrame(() => t.classList.add('ch-toast--show'));
  setTimeout(() => {
    t.classList.remove('ch-toast--show');
    setTimeout(() => t.remove(), 280);
  }, 2500);
}

// ── 영상 검토 모달 ────────────────────────────────────────────────────
// 캠페인 영상 링크 저장 (1개 통일)
function saveChVideoLink() {
  const input = document.getElementById('chVideoLink');
  if (!input) return;
  _chVideoLink = input.value.trim();
  if (PM.current === 'demo') { try { localStorage.setItem(CH_VIDEO_LINK_KEY, _chVideoLink); } catch (e) {} }
  const status = document.getElementById('chVideoLinkStatus');
  if (status) {
    status.textContent = _chVideoLink ? '✓ 저장됨 · 검토 시 이 링크가 열립니다' : '링크를 비웠습니다';
    status.className = 'ch-rv-linkbar-status' + (_chVideoLink ? ' is-saved' : '');
  }
}

// ── 채널별 소통(수정 요청 + 의견) ────────────────────────────────────
// 광고주의 수정 요청과 관리자·광고주의 의견을 한 흐름으로 보여 준다. 서버에 연결되어 있으면 서버에 저장되어
// 다른 브라우저(관리자 ↔ 광고주)에서도 보인다. 화면은 이 페이지를 열 때·소통 창을 열 때 서버 내용으로 맞춘다.
const chKey = ch => String((ch && (ch.cid || ch.handle || ch.name)) || '');
const _logKey = () => (PM.current === 'demo' ? 'p-channels' : PM.current);
const _logServer = () => Api.enabled && Api.isLoggedIn() && !String(_logKey()).startsWith('local-');
const _pad2 = n => String(n).padStart(2, '0');
const _logTs = iso => { const d = new Date(iso); return isNaN(d) ? String(iso || '') : `${d.getFullYear()}-${_pad2(d.getMonth() + 1)}-${_pad2(d.getDate())} ${_pad2(d.getHours())}:${_pad2(d.getMinutes())}`; };

// 서버 로그를 이 화면의 상태에 합친다. 예시(데모)로 들어 있던 항목(sid 없음)은 그대로 두고 서버 항목만 갈아 끼운다.
function _pmMergeLog(log, onlyKey) {
  channels.forEach((ch, i) => {
    const k = chKey(ch);
    if (!k || (onlyKey && k !== onlyKey)) return;
    const thread = log[k];
    if (!thread && !onlyKey) { chRevisions[i] = (chRevisions[i] || []).filter(r => !r.sid && !r.tmp); chComments[i] = (chComments[i] || []).filter(m => !m.sid && !m.tmp); return; }
    const base = (chRevisions[i] || []).filter(r => !r.sid && !r.tmp);
    let n = base.length;
    const revs = (thread || []).filter(e => e.kind === 'revision').map(e => ({ round: ++n, ts: _logTs(e.at), text: e.text, sid: e.id, by: e.by, name: e.name }));
    chRevisions[i] = base.concat(revs);
    chComments[i] = (thread || []).filter(e => e.kind === 'comment').map(e => ({ by: e.by, name: e.name, text: e.text, ts: _logTs(e.at), sid: e.id }));
  });
}

async function pmLogLoad() {
  if (!_logServer()) return;
  const r = await Api.req('/api/premium-log?campaign=' + encodeURIComponent(_logKey()));
  if (!r.ok || !r.data) return;
  _pmMergeLog(r.data.log || {});
  if (typeof renderReviewPanel === 'function') renderReviewPanel();
  if (_revLogIdx !== null && !document.getElementById('chRevSheet')?.hasAttribute('hidden')) _renderRevLog();
}

// 서버에 한 건 올리고, 돌려받은 그 채널의 전체 흐름으로 맞춘다. 서버가 없으면 이 화면에만 남긴다.
async function _pmLogPost(i, kind, text) {
  const ch = channels[i]; if (!ch) return false;
  if (!_logServer()) return false;
  const r = await Api.req('/api/premium-log?campaign=' + encodeURIComponent(_logKey()), { method: 'POST', body: { ch: chKey(ch), kind, text } });
  if (!r.ok) { alert(r.error || '서버에 저장하지 못했습니다. 이 화면에만 남았습니다.'); return false; }
  _pmMergeLog({ [chKey(ch)]: r.data.thread }, chKey(ch));
  return true;
}

function approveReview(idx) {
  const i = Number(idx);
  if (idx === undefined || idx === null || isNaN(i)) return;
  chReviewState[i] = '승인 완료';
  updateChSummary();
  showToast('승인되었습니다');
}

// ── 수정 요청 로그 (관리자) ──────────────────────────────────────────
// 확인 처리한 요청은 '<채널>-<회차>' 로 기억한다. TODO: 서버 저장으로 대체
const _revChecked = new Set();
let _revLogIdx = null;

function openRevLogPanel(idx) {
  _revLogIdx = Number(idx);
  const ch = channels[_revLogIdx];
  if (!ch) return;
  const meta = document.getElementById('chRevLogMeta');
  if (meta) meta.textContent = `${ch.name} · ${ch.handle}`;
  // 광고주가 쓰면 수정 요청, 관리자가 쓰면 답변(의견)으로 남는다
  const admin = isAdminViewer();
  const input = document.getElementById('chRevLogInput');
  if (input) {
    input.value = '';
    input.placeholder = admin ? '수정 요청에 대한 답변을 남겨 주세요. (⌘/Ctrl + Enter 로 등록)' : '수정할 내용을 구체적으로 적어 주세요. 보내면 이 채널은 \'수정 중\'으로 바뀝니다. (⌘/Ctrl + Enter 로 보내기)';
  }
  const post = document.getElementById('chRevLogPost'); if (post) post.textContent = admin ? '등록' : '수정 요청 보내기';
  _renderRevLog();
  document.getElementById('chRevSheet').removeAttribute('hidden');
  pmLogLoad();   // 다른 사람이 남긴 글이 있으면 최신으로 맞춘다
}

// 수정 요청 창에서 등록 — 광고주는 수정 요청(kind:'revision', 채널은 '수정 중'으로), 관리자는 의견(답변)
async function postRevLogComment() {
  const input = document.getElementById('chRevLogInput');
  const text = (input?.value || '').trim();
  if (!text || _revLogIdx === null) return;
  const i = _revLogIdx;
  const btn = document.getElementById('chRevLogPost'); if (btn) btn.disabled = true;
  const role = isAdminViewer() ? 'admin' : 'advertiser';
  if (role === 'advertiser') {
    // 화면에 먼저 남기고 '수정 중'으로 바꾼다 — 서버에 저장되면 서버 기록으로 교체된다(실패하면 이 화면에만 남는다)
    (chRevisions[i] = chRevisions[i] || []).push({ round: chRevisions[i].length + 1, ts: _logTs(new Date()), text, tmp: true });
    chReviewState[i] = '수정 중';
    if (_logServer()) await _pmLogPost(i, 'revision', text);
    if (input) input.value = '';
    if (btn) btn.disabled = false;
    _renderRevLog();
    updateChSummary();
    showToast('수정 요청이 전달되었습니다');
    return;
  }
  if (_logServer()) {
    const ok = await _pmLogPost(i, 'comment', text);
    if (!ok) { if (btn) btn.disabled = false; return; }
  } else {
    // 서버가 없으면(데모) 이 화면에만 남긴다
    (chComments[i] = chComments[i] || []).push({ by: role, name: role === 'admin' ? '관리자' : '광고주', text, ts: _logTs(new Date()), tmp: true });
  }
  if (input) input.value = '';
  if (btn) btn.disabled = false;
  _renderRevLog();
  renderReviewPanel();
}

function closeRevLogPanel() {
  const el = document.getElementById('chRevSheet');
  if (el) el.setAttribute('hidden', '');
}

function toggleRevCheck(idx, round) {
  const key = `${idx}-${round}`;
  if (_revChecked.has(key)) _revChecked.delete(key);
  else _revChecked.add(key);
  _renderRevLog();
  renderReviewPanel();
}

function _renderRevLog() {
  const list = document.getElementById('chRevLogList');
  if (!list || _revLogIdx === null) return;
  const admin = isAdminViewer();
  const items = [];
  (chRevisions[_revLogIdx] || []).forEach(r => items.push({ type: 'rev', ts: r.ts, r }));
  (chComments[_revLogIdx] || []).forEach(m => items.push({ type: 'cmt', ts: m.ts, m }));
  if (!items.length) { list.innerHTML = `<div class="ch-revlog-empty">아직 수정 요청 내역이 없습니다.</div>`; return; }
  items.sort((a, b) => String(b.ts).localeCompare(String(a.ts)));   // 최신이 위
  list.innerHTML = items.map(it => {
    if (it.type === 'cmt') {
      const m = it.m, mine = m.by === (admin ? 'admin' : 'advertiser');
      return `<div class="ch-revlog-item ch-revlog-item--${m.by === 'admin' ? 'admin' : 'brand'}${mine ? ' is-mine' : ''}">
        <div class="ch-revlog-main">
          <div class="ch-revlog-head"><span class="ch-revlog-round">${m.by === 'admin' ? '관리자' : escHtml(m.name || '광고주')} 의견</span><span class="ch-revlog-ts">${escHtml(m.ts)}</span></div>
          <div class="ch-revlog-text">${escHtml(m.text)}</div>
        </div>
      </div>`;
    }
    const r = it.r, key = `${_revLogIdx}-${r.round}`, on = _revChecked.has(key);
    return `<div class="ch-revlog-item${on ? ' is-checked' : ''}">
      <div class="ch-revlog-main">
        <div class="ch-revlog-head"><span class="ch-revlog-round">${r.round}차 요청</span><span class="ch-revlog-ts">${escHtml(r.ts)}</span></div>
        <div class="ch-revlog-text">${escHtml(r.text)}</div>
      </div>
      ${admin ? `<button class="ch-revlog-check${on ? ' is-on' : ''}" data-fn="toggleRevCheck" data-args="${_revLogIdx}|${r.round}" title="확인 처리">
        <span class="ch-revlog-box">${on ? '✓' : ''}</span><span>확인</span>
      </button>` : ''}
    </div>`;
  }).join('');
}

// ── 게시물 등록 시뮬레이션 토글 ─────────────────────────────────────────
// TODO: 어드민 구축 시 POST /api/result/:channelId/register 로 대체
function toggleSimPost(idx) {
  const i = Number(idx);
  if (_simPosted.has(i)) _simPosted.delete(i);
  else _simPosted.add(i);
  renderResultPanel();
}

// ── 컬럼 정렬 토글 ───────────────────────────────────────────────────
const SORT_KEYS = ['subs', 'views', 'rate', 'repeat'];

function chSortBy(key) {
  if (_chSort === key) {
    _chSortDir = _chSortDir === 'desc' ? 'asc' : 'desc';
  } else {
    _chSort = key;
    _chSortDir = 'desc';
  }
  updateSortArrows();
  renderChannels();
}

function updateSortArrows() {
  SORT_KEYS.forEach(k => {
    const el = document.getElementById(`chSortArr-${k}`);
    if (!el) return;
    if (k === _chSort) {
      el.textContent = _chSortDir === 'desc' ? '↓' : '↑';
      el.classList.add('ch-sort-arrow--active');
    } else {
      el.textContent = '↕';
      el.classList.remove('ch-sort-arrow--active');
    }
  });
}

// ── 체크박스 & 벌크 선정 ────────────────────────────────────────────
function toggleChCheck(idx) {
  const i = Number(idx);
  if (!channels[i]) return;
  if (_chChecked.has(i)) _chChecked.delete(i); else _chChecked.add(i);
  updateChActionBar();
  renderChannels();
}

// 체크한 채널 중 선정할 수 있는(미검토) 채널
const _chPendingChecked = () => [..._chChecked].filter(i => chState[i] === 'pending');

// 머리글 체크박스 — 지금 표에 보이는 채널을 모두 체크/해제(일괄 보기)
function toggleChCheckAll() {
  const shown = filteredIndices().map(({ i }) => i);
  const allOn = shown.length > 0 && shown.every(i => _chChecked.has(i));
  shown.forEach(i => { if (allOn) _chChecked.delete(i); else _chChecked.add(i); });
  updateChActionBar();
  renderChannels();
}

// 채널 주소: 유튜브는 CID(없으면 @핸들), 인스타그램·틱톡은 @핸들
function chChannelUrl(ch) {
  if (!ch) return '';
  const h = String(ch.handle || '').trim();
  if (ch.platform === 'yt' || !ch.platform) {
    if (/^UC[0-9A-Za-z_-]{22}$/.test(ch.cid || '')) return 'https://www.youtube.com/channel/' + ch.cid;
    if (h) return 'https://www.youtube.com/' + (h.startsWith('@') ? '@' + encodeURIComponent(h.slice(1)) : encodeURIComponent(h));
  }
  if (ch.platform === 'ig' && h) return 'https://www.instagram.com/' + encodeURIComponent(h.replace(/^@/, '')) + '/';
  if (ch.platform === 'tt' && h) return 'https://www.tiktok.com/@' + encodeURIComponent(h.replace(/^@/, ''));
  return '';
}

// 체크한 채널을 각 플랫폼의 채널 페이지로 연다(새 탭)
function viewCheckedChannels() {
  const idx = [..._chChecked].sort((a, b) => a - b);
  if (!idx.length) return;
  const urls = idx.map(i => chChannelUrl(channels[i])).filter(Boolean);
  if (!urls.length) { showToast('이동할 수 있는 채널 주소가 없습니다.'); return; }
  let blocked = false;
  urls.forEach(u => { const w = window.open(u, '_blank', 'noopener'); if (!w) blocked = true; });
  if (blocked) showToast('팝업이 차단되어 일부 채널을 열지 못했습니다. 주소창 오른쪽에서 팝업을 허용한 뒤 다시 눌러주세요.');
  else if (urls.length < idx.length) showToast(`${idx.length - urls.length}개 채널은 주소가 없어 열지 못했습니다.`);
}

function updateChActionBar() {
  const bar   = document.getElementById('chBulkBar');
  const label = document.getElementById('chBulkLabel');
  if (!bar) return;
  if (_chChecked.size > 0) {
    bar.style.display = '';
    if (label) label.textContent = `${_chChecked.size}개 선택됨`;
    // 선정은 미검토 채널만 — 체크한 것 중 미검토가 없으면 선정 버튼을 쓸 수 없다
    const pend = _chPendingChecked().length;
    const sel = bar.querySelector('.ch-bulk-confirm-btn');
    if (sel) { sel.disabled = pend === 0; sel.textContent = pend ? `선택 채널 선정하기 (${pend})` : '선택 채널 선정하기'; sel.title = pend ? '' : '체크한 채널 중 미검토 채널이 없습니다'; }
  } else {
    bar.style.display = 'none';
  }
  // 머리글 체크박스 상태
  const all = document.querySelector('#chPanel0 .ch-check-all');
  if (all) {
    const shown = filteredIndices().map(({ i }) => i), n = shown.filter(i => _chChecked.has(i)).length;
    all.checked = shown.length > 0 && n === shown.length;
    all.indeterminate = n > 0 && n < shown.length;
  }
}

function selectChecked() {
  const pending = _chPendingChecked();
  if (pending.length === 0) { showToast('체크한 채널 중 선정할 수 있는(미검토) 채널이 없습니다.'); return; }
  const selCount = Object.values(chState).filter(s => s === 'selected').length;
  if (selCount + pending.length > GOAL) {
    alert(`최대 ${GOAL}개까지 선정 가능합니다.\n현재 선정 ${selCount}개 + 선택 ${pending.length}개 = ${selCount + pending.length}개`);
    return;
  }
  const countEl = document.getElementById('chModalCount');
  const listEl  = document.getElementById('chModalList');
  if (countEl) countEl.textContent = pending.length;
  if (listEl) {
    listEl.innerHTML = pending.sort((a, b) => a - b).map(i => {
      const ch = channels[i];
      return `<div class="ch-modal-row">
        <div class="ch-modal-emoji">${ch.emoji}</div>
        <div>
          <div class="ch-modal-name">${ch.name}</div>
          <div class="ch-modal-meta">${ch.handle} · 구독자 ${fmtSubs(ch.subsNum)}</div>
        </div>
      </div>`;
    }).join('');
  }
  const modal = document.getElementById('chSelectModal');
  if (modal) { modal.classList.add('open'); document.body.style.overflow = 'hidden'; }
}

// ── 단일 채널 선정 모달 ──────────────────────────────────────────────
function openChSelectModal(idx) {
  _chPendingIdx = Number(idx);
  const ch = channels[_chPendingIdx];
  if (!ch) return;
  const thumbEl = document.getElementById('chSingleThumb');
  const nameEl  = document.getElementById('chSingleName');
  const metaEl  = document.getElementById('chSingleMeta');
  if (thumbEl) thumbEl.textContent = ch.emoji;
  if (nameEl)  nameEl.textContent  = ch.name;
  if (metaEl)  metaEl.textContent  = `${ch.handle} · ${ch.cat} · 구독자 ${fmtSubs(ch.subsNum)}`;
  const modal = document.getElementById('chSingleModal');
  if (modal) { modal.classList.add('open'); document.body.style.overflow = 'hidden'; }
}

function closeSingleModal() {
  const modal = document.getElementById('chSingleModal');
  if (modal) { modal.classList.remove('open'); document.body.style.overflow = ''; }
  _chPendingIdx = null;
}

function confirmChSelect() {
  if (_chPendingIdx === null) return;
  const selCount = Object.values(chState).filter(s => s === 'selected').length;
  if (selCount >= GOAL) { closeSingleModal(); return; }
  chState[_chPendingIdx] = 'selected';
  chReviewState[_chPendingIdx] = '최종 확정 중';
  _chChecked.delete(_chPendingIdx);
  closeSingleModal();
  updateChActionBar();
  renderChannels();
  updateChSummary();
}

function closeChSelectModal() {
  const modal = document.getElementById('chSelectModal');
  if (modal) { modal.classList.remove('open'); document.body.style.overflow = ''; }
}

function confirmChSelectMulti() {
  _chPendingChecked().forEach(i => { chState[i] = 'selected'; chReviewState[i] = '최종 확정 중'; _chChecked.delete(i); });
  closeChSelectModal();
  updateChActionBar();
  renderChannels();
  updateChSummary();
}

function clearChecked() {
  _chChecked.clear();
  updateChActionBar();
  renderChannels();
}

// ── 개별 액션 ────────────────────────────────────────────────────────
function rejectCh(idx) {
  const i = Number(idx);
  _chChecked.delete(i);
  chState[i] = 'rejected';
  updateChActionBar();
  renderChannels();
  updateChSummary();
}

function undoCh(idx) {
  const i = Number(idx);
  if (chState[i] !== 'rejected') return; // 선정 취소 불가, 반려만 되돌리기 가능
  chState[i] = 'pending';
  renderChannels();
  updateChSummary();
}

// ── 상태 필터 칩 ─────────────────────────────────────────────────────
function chSetStatus(val) {
  _chFilterStatus = val || '';
  document.querySelectorAll('#chPanel0 .ch-chip').forEach(btn => {
    btn.classList.toggle('ch-chip--active', (btn.dataset.args || '') === _chFilterStatus);
  });
  renderChannels();
}

function chSetReviewStatus(val) {
  _chReviewFilter = val || '';
  renderReviewPanel();
}

// ── 프리미엄 카드 진행률 갱신 (광고주 p-list + 관리자 p-admin 공통) ───────
function updateListCardPremium() {
  if (PM.current !== 'demo') return;   // 기본(데모) 카드는 데모 상태로만 계산한다 — 새 캠페인을 보는 중이면 건드리지 않는다
  const doneCount = channels.reduce((n, _, i) =>
    n + (chState[i] === 'selected' && chReviewState[i] === '승인 완료' ? 1 : 0), 0);
  const pct     = Math.round(doneCount / GOAL * 100);
  const fillPct = Math.min(pct, 100);
  const pctCls  = pct >= 100 ? 'card-progress-pct over' : 'card-progress-pct';
  const textHtml = `${doneCount} / ${GOAL}개 <span class="${pctCls}">(${pct}%)</span>`;

  // 광고주 카드(premium*)와 관리자 카드(admPremium*) 둘 다 갱신
  [['premiumCardProgress', 'premiumCardHint', 'premiumProgressFill', 'premiumProgressText'],
   ['admPremiumCardProgress', 'admPremiumCardHint', 'admPremiumProgressFill', 'admPremiumProgressText']]
    .forEach(([wrapId, hintId, fillId, textId]) => {
      const wrap = document.getElementById(wrapId), hint = document.getElementById(hintId);
      if (!wrap || !hint) return;
      wrap.style.display = '';
      hint.style.display = 'none';
      const fill = document.getElementById(fillId); if (fill) fill.style.width = `${fillPct}%`;
      const text = document.getElementById(textId); if (text) text.innerHTML = textHtml;
    });
}

// ── 조회수 갱신 (API / 크롤링 연동 예정) ──────────────────────────────
// TODO: GET /api/result/:campaignId/views 응답으로 테이블 행 업데이트
// 플랫폼이 복수인 캠페인에서는 옆에 .vid-plat-select가 함께 렌더링되고,
// 선택된 플랫폼별로 "하루 1회" 제한과 갱신 동작이 독립적으로 적용된다.
// 서버가 알려준 다음 갱신 가능 시각(nextAt)으로 제한 모달을 연다
function _openRefreshLimitModal(nextAt, platSuffix) {
  const next = nextAt ? new Date(nextAt) : (() => { const d = new Date(); d.setDate(d.getDate() + 1); d.setHours(0, 0, 0, 0); return d; })();
  const nextEl = document.getElementById('refreshNextTime');
  if (nextEl) nextEl.textContent = '다음 갱신 가능 시간' + platSuffix + ': ' + next.toLocaleDateString('ko-KR', { month: 'long', day: 'numeric' }) + ' 오전 12:00';
  const modal = document.getElementById('refreshLimitModal');
  if (modal) modal.classList.add('open');
}

async function refreshViewCounts() {
  // 페이지 wrapper 전체가 DOM에 항상 존재하므로(비활성 페이지는 display:none)
  // 동일 클래스 버튼이 여럿일 수 있다 — 실제로 보이는 것만 대상으로 한다.
  const btn = [...document.querySelectorAll('.vid-refresh-btn')].find(b => b.offsetParent !== null);
  if (!btn || btn.disabled) return;

  const select = btn.closest('.vid-head-actions')?.querySelector('.vid-plat-select');
  const platform = select ? select.value : 'all';
  const platLabel = platform === 'all' ? '전체' : (PLAT_NAME_KO[platform] || platform);
  const platSuffix = select ? ` · ${platLabel}` : '';

  // ── 서버 모드: 관리자 로그인 + 참여 영상 표 화면 → 서버가 하루 1회 한도를 관리하고 YouTube API로 실제 수치를 가져온다 ──
  const pageId = ruCampaignKey();
  if (Api.enabled && Api.isLoggedIn() && Api.isAdmin() && ruReportKey(pageId) && (Api.isUp() || await Api.ping())) {
    const orig0 = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = select ? `갱신 중… (${platLabel})` : '갱신 중…';
    // 프리미엄 3.결과: 영상 링크만 있고 아직 유튜브에서 못 읽은 행을 먼저 읽어 채운다(하루 1회 한도와 별개)
    const isPm = pmIsResultTable(findVisibleVidTable());
    const activated = isPm ? await pmActivateUnread() : 0;
    const r = await Api.req('/api/refresh', { method: 'POST', body: { campaign: pageId, platform } });
    btn.disabled = false;
    btn.innerHTML = orig0;
    if (isPm) await pmLoadServer();      // 저장된 게시물·프리미엄 지표(공유~성별)를 다시 받아 표의 열에 반영한다
    if (r.status === 429 && r.data && r.data.error === 'limit') {
      if (activated) { showToast(`새 영상 ${activated}개를 유튜브에서 읽어 반영했습니다 · 조회수는 오늘 이미 갱신했습니다`); return; }
      _openRefreshLimitModal(r.data.nextAt, platSuffix); return;
    }
    if (!r.ok) { alert(r.error || '조회수 갱신에 실패했습니다.'); return; }
    const table = findVisibleVidTable();
    if (pmIsResultTable(table)) pmSetServerRows(r.data.rows, r.data.pub);      // 프리미엄 3.결과: 등록 대기 채널 행이 섞여 있어 표를 다시 그린다
    else {
      if (table && r.data.rows) ruApplyRowsToTable(table, r.data.rows);
      if (r.data.pub) ruShowPubState(r.data.pub);
    }
    const lines = Object.entries(r.data.results || {}).map(([p, v]) => {
      const n = PLAT_NAME_KO[p] || p;
      if (v.status === 'ok') return `${n}: ${v.updated}/${v.requested}개 갱신`;
      if (v.status === 'limited') return `${n}: 오늘 이미 갱신함`;
      return `${n}: ${v.message || v.status}`;
    });
    if (activated) lines.unshift(`새 영상 ${activated}개 반영`);
    showToast(lines.length ? lines.join(' · ') : '갱신할 영상이 없습니다. 영상 링크를 등록하거나 리포트에 "영상 URL" 열을 넣어 올려주세요.');
    return;
  }

  const TODAY = new Date().toISOString().split('T')[0]; // 'YYYY-MM-DD'
  const LAST_KEY = 'cs_refresh_last_' + platform; // 플랫폼별 독립된 하루 1회 제한

  if (localStorage.getItem(LAST_KEY) === TODAY) {
    // 오늘 이미 갱신 완료(해당 플랫폼) → 제한 모달 표시
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);
    const nextEl = document.getElementById('refreshNextTime');
    if (nextEl) {
      nextEl.textContent = '다음 갱신 가능 시간' + platSuffix + ': ' + tomorrow.toLocaleDateString('ko-KR', { month: 'long', day: 'numeric' }) + ' 오전 12:00';
    }
    const modal = document.getElementById('refreshLimitModal');
    if (modal) modal.classList.add('open');
    return;
  }

  const orig = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML = select ? `갱신 중… (${platLabel})` : '갱신 중…';
  // 연동 전 1.2s 로딩 시뮬레이션
  setTimeout(() => {
    localStorage.setItem(LAST_KEY, TODAY);
    btn.disabled = false;
    btn.innerHTML = orig;
    // 연동 완료 후: renderResultPanel() 또는 개별 행 업데이트(platform 스코프로 교체)
  }, 1200);
}

// 광고주 프리미엄 카드 진행바를 로드 시점에 반영 (goTo 경로를 안 거쳐도 정확한 값)
try { updateListCardPremium(); } catch (e) {}
