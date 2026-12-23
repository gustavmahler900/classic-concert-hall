"use strict";
/* =========================================================================
   가상 클래식 공연장 · 3D Concert Hall
   Three.js r128 · 단일 페이지 · 공식 유튜브 영상 44개(모두 전곡·전막 실황)
   ========================================================================= */

var bootEl = document.getElementById('boot');
var bootMsg = document.getElementById('bootMsg');
if (!window.THREE) {
  bootMsg.textContent = '3D 라이브러리를 불러오지 못했습니다. 네트워크를 확인한 뒤 새로고침해 주세요.';
  throw new Error('THREE missing');
}
var T = THREE;

/* ---------------------------------------------------------------- 데이터 */
var SEAT_ORDER = ['r', 'box', 'balcony', 'rear'];

var HALLS = [
  {
    id: 'berlin',
    name: '베를린 필하모니',
    en: 'Berliner Philharmonie',
    city: '독일 베를린',
    thumb: ['#d9b26a', '#4c3a24', '#ffd79a'],
    pal: {
      wood: '#bf9764', woodDark: '#704e31', floor: '#b38b5d', wall: '#e2d6bd',
      accent: '#d9b26a', seat: '#94623a', seat2: '#a77344', ceil: '#bd9b6b', light: '#ffdcae',
      plaster: true
    },
    meta: [
      ['개관', '1963년 (1960–63 건립)'],
      ['규모', '대연주홀 2,440석 · 실내악홀 1,180석'],
      ['설계', '한스 샤로운 (Hans Scharoun)'],
      ['좌석 형태', '포도밭형 — 무대를 사방에서 감쌈']
    ],
    sound: '무대를 둘러싼 계단식 테라스가 가까운 반사음을 만들어, 악기 하나하나가 분리되어 들리면서도 무대와의 거리가 짧게 느껴집니다. 이 배치는 1963년 이 홀이 세계 최초로 도입한 뒤 전 세계 홀의 표준이 되었습니다.',
    ensemble: '베를린 필하모닉',
    conductor: '키릴 페트렌코 (수석 지휘자, 2019년부터)',
    points: [
      '말러 9번 · 6번 — 테라스가 겹겹이 쌓아 올리는 현의 층을 전곡으로 확인할 자리.',
      '말러 1번 · 4번 — 같은 곡을 프랑크푸르트 방송교향악단과 베를린의 도이체 심포니로 비교.',
      '브루크너 2번 — 베를린 콘체르트하우스의 목재 울림. 쇼스타코비치 10·11번, 골드베르크 변주곡까지 모두 전곡.',
      '베를린 필의 전막 실황은 공식 디지털 콘서트홀(DCH) 유료 회원에게 공개되어, 이 목록은 유튜브에 공개된 전곡 실황만 모았습니다.'
    ],
    videos: [
      { id: 'LrHdgQmFmk4', title: '말러 교향곡 9번 전곡 · 알랭 알티노글루 · hr-Sinfonieorchester (2026)', channel: 'hr-Sinfonieorchester', len: '1시간 27분' },
      { id: '25tSq_dYL3c', title: '말러 교향곡 6번 ‘비극적’ 전곡 · 안드레스 오로스코-에스트라다 · hr-Sinfonieorchester (2018)', channel: 'hr-Sinfonieorchester', len: '1시간 32분' },
      { id: '2GB4sExzPyc', title: '말러 교향곡 4번 전곡 · 코르넬리우스 마이스터 · 도이체 심포니 오케스트라 베를린 (2026)', channel: 'DW Classical Music', len: '55분' },
      { id: 'txkonqKPZpQ', title: '말러 교향곡 1번 ‘거인’ 전곡 · 알랭 알티노글루 · hr-Sinfonieorchester (2022)', channel: 'hr-Sinfonieorchester', len: '57분' },
      { id: 'rod4PscIhp8', title: '브루크너 교향곡 2번 전곡 · 크리스토프 에셴바흐 · 콘체르트하우저 오케스트라 베를린 (2023, 베를린 콘체르트하우스)', channel: 'Konzerthaus Berlin', len: '1시간 1분' },
      { id: 'rDN2HZQlIP8', title: '쇼스타코비치 교향곡 11번 ‘1905년’ 전곡 · 알랭 알티노글루 · hr-Sinfonieorchester (2026)', channel: 'hr-Sinfonieorchester', len: '1시간 5분' },
      { id: '4Ney_ofUv2o', title: '쇼스타코비치 교향곡 10번 전곡 · 크리스티안 머첼라루 · WDR 교향악단 (2025)', channel: 'ARD Klassik', len: '54분' },
      { id: 'i4P6F9-4uq8', title: '바흐 골드베르크 변주곡 BWV 988 전곡 · 예브게니 코롤료프 (2008 라이프치히 바흐 축제)', channel: 'DW Classical Music', len: '1시간 25분' }
    ],
    links: [
      { label: '디지털 콘서트홀', url: 'https://www.digitalconcerthall.com/' },
      { label: '베를린 필 공식', url: 'https://www.berliner-philharmoniker.de/' },
      { label: 'STAGE+', url: 'https://www.stage-plus.com/' }
    ],
    seats: {
      r: { title: '1층 중앙 R석', dist: '무대까지 약 12m · 정면', note: '지휘자의 손과 현악기 활이 정면으로 보입니다. 무대가 낮고 가까워, 테라스에 앉은 옆 블록 관객이 시야 가장자리에 함께 들어옵니다.', pos: [0, 3.6, 15.2], look: [0, 2.2, 0], fov: 58 },
      box: { title: '1층 측면 테라스', dist: '무대까지 약 18m · 45° 측면', note: '첼로·베이스의 앞면과 관악기 벨이 옆에서 보입니다. 무대의 깊이는 줄지만 악기별 소리가 더 또렷하게 갈라집니다.', pos: [-16.5, 5.7, 9], look: [0, 2.1, 0], fov: 62 },
      balcony: { title: '2층 발코니 정면', dist: '무대까지 약 24m · 높이 9m', note: '오케스트라 전체 배치가 한눈에 들어옵니다. 아래 테라스가 소리를 한 번 섞어 주어 고음이 부드러워지고 전체가 하나로 뭉쳐 들립니다.', pos: [0, 7.9, 26], look: [0, 2.0, 0], fov: 50 },
      rear: { title: '합창석 (무대 뒤)', dist: '무대까지 약 10m · 무대 뒤', note: '지휘자의 얼굴을 정면으로 봅니다. 관악기는 관객석 쪽으로 소리를 내보내므로 여기서는 금관이 조금 멀고, 목관과 현이 가깝게 들립니다.', pos: [0, 4.2, -14.5], look: [0, 2.2, 0], fov: 60 }
    }
  },

  {
    id: 'vienna',
    name: '빈 무지크페라인 황금홀',
    en: 'Wiener Musikverein · Goldener Saal',
    city: '오스트리아 빈',
    thumb: ['#f0cf8a', '#5a4326', '#ffe3ae'],
    pal: {
      wood: '#b08a52', woodDark: '#3a2a18', floor: '#2b1a14', wall: '#e8dcc0',
      accent: '#f0cf8a', seat: '#4b1115', seat2: '#5c181d', ceil: '#f2e6c8', light: '#ffe6b8'
    },
    meta: [
      ['개관', '1870년 1월 6일'],
      ['규모', '황금홀 1,744석 + 입석 약 300'],
      ['설계', '테오필 한젠 (Theophil Hansen)'],
      ['좌석 형태', '쇼박스형 — 길이 49m · 폭 19m · 높이 18m']
    ],
    sound: '좁고 긴 상자 모양, 두꺼운 석고벽, 다중 반사면이 만드는 강한 측면 반사가 이 홀의 상징입니다. 따뜻하고 풍성하면서도 윤곽이 흐려지지 않는 소리 — 신년음악회의 그 울림입니다.',
    ensemble: '빈 필하모닉',
    conductor: '상임 지휘자 없이 단원 자치 · 신년음악회와 객원 지휘로 운영',
    points: [
      '브루크너 4·5·7·8·9번 — 쇼박스의 긴 잔향이 마지막 화음을 천장에 한 번 더 남기는 소리.',
      '말러 2번 ‘부활’ — 협소한 무대에 대편성을 밀어 넣은 래틀·바이에른 방송교향악단.',
      '바흐 브란덴부르크 협주곡 1~6번과 하이페츠의 샤콘느 — 이 홀이 가장 좋아하는 바로크와 무반주 바이올린.',
      '빈 필하모닉의 전막 실황은 STAGE+ 유료 회원에게 공개되어, 이 목록은 유튜브에 공개된 전곡 실황만 모았습니다.'
    ],
    videos: [
      { id: 'e34QpbAPgi8', title: '말러 교향곡 2번 ‘부활’ 전곡 · 사이먼 래틀 · 바이에른 방송교향악단 (2026)', channel: 'ARD Klassik', len: '1시간 22분' },
      { id: 'p8aBBXMGf84', title: '브루크너 교향곡 8번 전곡 · 앨런 길버트 · NDR 엘프필하모니 오케스트라 (2025)', channel: 'ARD Klassik', len: '1시간 25분' },
      { id: 'MqgXUEFqBN4', title: '브루크너 교향곡 9번 전곡 · 만프레트 호네크 · NDR 엘프필하모니 오케스트라 (2024)', channel: 'ARD Klassik', len: '1시간 5분' },
      { id: 'sh1cEvjC7U4', title: '브루크너 교향곡 7번 전곡 · 크리스토프 에셴바흐 · NDR 엘프필하모니 오케스트라 (2025)', channel: 'ARD Klassik', len: '1시간 15분' },
      { id: 'UReOgnWLa4o', title: '브루크너 교향곡 4번 ‘낭만적’ 전곡 · 베르나르트 하이팅크 · 런던 심포니 오케스트라 (2026)', channel: 'DW Classical Music', len: '1시간 13분' },
      { id: 'IxUIf0gLkBg', title: '브루크너 교향곡 5번 전곡 · 크리스티안 틸레만 · 바이에른 방송교향악단 (뮌헨 헤르쿨레스잘)', channel: 'ARD Klassik', len: '1시간 21분' },
      { id: 'XBdL9HZjl6U', title: '바흐 브란덴부르크 협주곡 1~6번 전곡 · 만토바 음악원 실내악 오케스트라', channel: 'HALIDONMUSIC', len: '1시간 34분' },
      { id: 'vhOaS_Cy8_8', title: '바흐 샤콘느 (무반주 바이올린 파르티타 2번 BWV 1004) · 야샤 하이페츠 (1971 TV 실황)', channel: 'Official Jascha Heifetz', len: '12분' }
    ],
    links: [
      { label: '빈 필 공식', url: 'https://www.wienerphilharmoniker.at/' },
      { label: '무지크페라인', url: 'https://www.musikverein.at/' },
      { label: 'STAGE+ · 넬손스 말러 1번', url: 'https://www.stage-plus.com/video/vod_concert_APNM8GRFDPHMASJKBSOJ4DHO' }
    ],
    seats: {
      r: { title: '1층 중앙 R석', dist: '무대까지 약 14m · 정면', note: '황금홀의 정석 자리. 무대 위 악단과 함께 천장 장식이 시야에 들어오고, 측면 반사가 정면에서 가장 균형 있게 도착합니다.', pos: [0, 2.25, -6], look: [0, 2.7, -21], fov: 58 },
      box: { title: '1층 측면 박스', dist: '무대까지 약 20m · 측면', note: '카리아티드 기둥 사이로 무대를 봅니다. 무대 폭이 줄어드는 대신, 벽 반사음이 가까워 현의 윤곽이 유난히 선명합니다.', pos: [-8.4, 5.4, -13], look: [0, 2.6, -21], fov: 64 },
      balcony: { title: '2층 발코니 정면', dist: '무대까지 약 26m · 높이 8m', note: '무대와 오케스트라를 위에서 내려다봅니다. 잔향이 길어 마지막 화음이 천장에 한 번 더 남는 것이 들립니다.', pos: [0, 8.4, -8], look: [0, 2.4, -21], fov: 55 },
      rear: { title: '후면 발코니 · 입석', dist: '무대까지 약 40m · 홀 맨 뒤', note: '홀 맨 뒤에서 서서 보는 자리. 소리는 가장 늦게, 가장 뭉쳐서 도착하지만, 이 홀의 긴 울림을 몸으로 느끼기엔 여기가 낫습니다.', pos: [0, 2.6, 20], look: [0, 3.2, -21], fov: 44 }
    }
  },

  {
    id: 'suntory',
    name: '도쿄 산토리홀',
    en: 'Suntory Hall, Tokyo',
    city: '일본 도쿄 아카사카',
    thumb: ['#e6c08a', '#4a3624', '#ffdca6'],
    pal: {
      wood: '#8c4a30', woodDark: '#2a1710', floor: '#22130d', wall: '#7a3b28',
      accent: '#e6c08a', seat: '#3a100d', seat2: '#4b1814', ceil: '#3a2118', light: '#ffdca6'
    },
    meta: [
      ['개관', '1986년 10월 12일'],
      ['규모', '대홀 2,006석 (소홀 블루로즈 384–432석)'],
      ['설계', '야스이 건축 · 음향 나가타 미노루'],
      ['좌석 형태', '포도밭형을 절충한 하이브리드']
    ],
    sound: "카라얀이 '소리의 보석함'이라 부른 홀. 무대 뒤·측면 좌석을 베를린 필보다 줄인 절충형이라, 쇼박스의 밀도와 포도밭형의 둘러싸임을 함께 가집니다. 후면 벽에는 리거 오르간(74스톱·5,898관)이 있습니다.",
    ensemble: '상주 악단 없음 — 세계 악단 일본 투어의 중심 무대',
    conductor: '빈 필하모닉 위크 인 재팬, NHK 교향악단·요미우리 니혼 교향악단 정기연주 등',
    points: [
      '무대 뒤 좌석 — 오케스트라의 앞면과 지휘자 얼굴을 동시에 보는 희귀한 시점.',
      'NHK 교향악단 말러 5번(루이지)과 도쿄도 교향악단 말러 7번·브루크너 9번 — 도쿄 두 악단의 전곡 실황.',
      '오르간 — 대홀 후면의 5,898관. 브루크너 9번 마지막 화음 뒤에 한 번 올려다볼 것.',
      '2026년 개관 40주년 시즌.'
    ],
    videos: [
      { id: 'YIGVp0aIcLg', title: '말러 교향곡 5번 전곡 · 파비오 루이지 · NHK 교향악단 (2026)', channel: 'NHK Symphony Orchestra', len: '1시간 19분' },
      { id: '3h9TZ8XJZwI', title: '말러 교향곡 7번 ‘밤의 노래’ 전곡 · 오노 카즈시 · 도쿄도 교향악단 (2026)', channel: 'Tokyo Metropolitan SO', len: '1시간 26분' },
      { id: 'sQybgzA0VX8', title: '브루크너 교향곡 9번 (2021-22 SPCM 완성 4악장 포함) · 엘리아후 인발 · 도쿄도 교향악단 (2025)', channel: 'Tokyo Metropolitan SO', len: '1시간 23분' },
      { id: 'LlRq1yPCqxY', title: '쇼스타코비치 교향곡 7번 ‘레닌그라드’ 전곡 · 발레리 게르기예프 · 마린스키 극장 오케스트라 (2021)', channel: 'Mariinsky Theatre', len: '1시간 17분' },
      { id: 'xGH-OkU5K4Y', title: '차이콥스키 교향곡 5번 전곡 · 오타카 타다아키 · NHK 교향악단', channel: 'NHK Symphony Orchestra', len: '54분' },
      { id: 'wrh0_Ay--Us', title: '림스키코르사코프 교향조곡 ‘셰에라자드’ 전곡 · 바실리 페트렌코 · NHK 교향악단', channel: 'NHK Symphony Orchestra', len: '49분' }
    ],
    links: [
      { label: '산토리홀 공식', url: 'https://www.suntory.co.jp/suntoryhall/' },
      { label: 'STAGE+', url: 'https://www.stage-plus.com/' }
    ],
    seats: {
      r: { title: '1층 중앙 R석', dist: '무대까지 약 13m · 정면', note: '무대와 오르간이 한 화면에 들어오는 중심 자리. 절충형 좌석 덕분에 측면 반사가 과하지 않고 소리가 곧게 도착합니다.', pos: [0, 2.2, 0], look: [0, 2.6, -11], fov: 58 },
      box: { title: '1층 측면', dist: '무대까지 약 17m · 측면', note: '무대 옆 블록에서 관악기를 정면으로 마주합니다. 목관의 방향감이 가장 분명한 자리.', pos: [-12.5, 3.4, -2], look: [0, 2.5, -11], fov: 62 },
      balcony: { title: '2층 발코니', dist: '무대까지 약 22m · 높이 7m', note: '오케스트라 배치를 위에서 읽습니다. 홀 뒤쪽 오르간 앞이라 잔향이 조금 더 길게 들립니다.', pos: [0, 7.6, 9], look: [0, 2.3, -11], fov: 55 },
      rear: { title: '무대 뒤 좌석', dist: '무대까지 약 9m · 무대 뒤', note: '지휘자의 지시와 악단의 등을 봅니다. 관객석을 향해 퍼지는 소리를 뒤에서 받아, 금관이 유난히 크게 들립니다.', pos: [0, 3.8, -15.6], look: [0, 2.4, -4], fov: 64 }
    }
  },

  {
    id: 'bayreuth',
    name: '바이로이트 축제극장',
    en: 'Bayreuth Festspielhaus',
    city: '독일 바이로이트',
    thumb: ['#c8a06a', '#3a2b1d', '#f4c98a'],
    pal: {
      wood: '#6b4a2c', woodDark: '#241a12', floor: '#2a1c12', wall: '#5a3f27',
      accent: '#c8a06a', seat: '#43180f', seat2: '#552115', ceil: '#241a13', light: '#f4c98a'
    },
    meta: [
      ['개관', '1876년 (초연: 8월 13–17일, 링 전곡)'],
      ['규모', '1,925석 · 목조 내부 · 잔향 1.55초'],
      ['설계', '고트프리트 젬퍼 안을 바탕으로 바그너·오토 브뤼크발트'],
      ['좌석 형태', '부채꼴 단일 경사 객석 + 후면 갤러리']
    ],
    sound: "오케스트라 피트가 무대 아래로 내려가 덮개로 가려져, 악단은 관객에게 보이지 않습니다. 바그너가 '신비의 심연'이라 부른 이 구조가 소리를 먼저 무대 위로 섞어 올려 보내고, 이중 프로시니엄이 무대를 실제보다 멀게 만듭니다.",
    ensemble: '바이로이트 축제 오케스트라',
    conductor: '여름마다 독일 주요 악단 단원들로 구성 · 크나퍼츠부슈, 카라얀(1951), 바렌보임, 틸레만 등이 거쳐 간 피트',
    points: [
      '피트 — 소리가 어디서 오는지 눈으로 찾을 수 없습니다. 1막이 끝날 때까지 피트를 보지 않을 것.',
      '부채꼴 객석 — 어느 자리에서도 시선이 무대에 수직으로 떨어집니다.',
      '바그너 전막 — 탄호이저(자그레브), 방황하는 네덜란드인(볼로냐), 라인의 황금(댈러스·오페라 노스)을 전막으로.',
      '2026년 개관 150주년 — 축제 공식 채널은 전막 대신 트레일러와 해설 영상만 올리므로, 전막은 전 세계 극장의 공식 채널에서 모았습니다.'
    ],
    videos: [
      { id: 'P4JHH2G2j9A', title: '바그너 《탄호이저》 전막 · 스르바 디니치 · 자그레브 크로아티아 국립극장 (2026.5 실황)', channel: 'OperaVision', len: '2시간 58분' },
      { id: 'l-OyTp_wxYs', title: '바그너 《방황하는 네덜란드인》 전막 · 옥사나 리니우 · 볼로냐 시립극장 (2023 신제작)', channel: 'Teatro Comunale Bologna', len: '2시간 27분' },
      { id: 'd_CaeK0n3B8', title: '바그너 《라인의 황금》 전막 · 에마뉘엘 빌롬 · 댈러스 오페라 (2023.2)', channel: 'The Dallas Opera', len: '2시간 38분' },
      { id: '4EYW49Ru_F4', title: '바그너 《라인의 황금》 전막 · 리처드 파른스 · 오페라 노스 (2016, 리즈)', channel: 'Opera North', len: '2시간 32분' },
      { id: '1PBhlPeTJ_g', title: '바그너 ‘가사 없는 반지’ (헹크 드 플리거 편곡) · 마르쿠스 슈텐츠 · 네덜란드 방송 필하모닉', channel: 'AVROTROS Klassiek', len: '1시간 9분' }
    ],
    links: [
      { label: '바이로이트 축제 공식', url: 'https://www.bayreuther-festspiele.de/' },
      { label: 'STAGE+', url: 'https://www.stage-plus.com/' }
    ],
    seats: {
      r: { title: '파르케 중앙', dist: '무대까지 약 16m · 정면', note: '피트가 보이지 않는 대신, 소리가 무대 위에서 시작된 것처럼 들립니다. 이중 프로시니엄 때문에 무대가 실제보다 멀고 깊게 느껴집니다.', pos: [0, 1.45, -5], look: [0, 3.2, -19], fov: 56 },
      box: { title: '후면 로지', dist: '무대까지 약 24m · 높이 4m', note: '단일 경사 객석의 뒤쪽. 목조 내부의 짧은 잔향(1.55초)이 음절을 또렷하게 남깁니다.', pos: [-8.6, 2.8, 7], look: [0, 3.2, -19], fov: 54 },
      balcony: { title: '상층 갤러리', dist: '무대까지 약 26m · 높은 곳', note: '무대를 내려다보는 자리. 피트의 덮개 곡선이 시야 아래로 보이고, 금관은 위쪽으로 퍼져 올라옵니다.', pos: [0, 6.6, 15], look: [0, 3.2, -19], fov: 48 },
      rear: { title: '무대 뒤 시점 (가상)', dist: '무대까지 약 12m · 무대 뒤', note: '축제극장에는 합창석이 없습니다. 이 시점은 무대 뒤에서 피트와 객석을 함께 보는 상상으로, 소리가 뒤집혀 들리는 방향 감각을 확인하는 용도입니다.', pos: [0, 4.2, -22.4], look: [0, 2.6, -6], fov: 62 }
    }
  },

  {
    id: 'paris',
    name: '필하모니 드 파리',
    en: 'Philharmonie de Paris',
    city: '프랑스 파리',
    thumb: ['#cdd6e3', '#2f3a48', '#eadfc6'],
    pal: {
      wood: '#6d5a45', woodDark: '#1a1f27', floor: '#1c2129', wall: '#2b3342',
      accent: '#cdd6e3', seat: '#1b1f29', seat2: '#242a36', ceil: '#39424f', light: '#eadfc6'
    },
    meta: [
      ['개관', '2015년 1월 14일'],
      ['규모', '그랑드 살 피에르 불레즈 2,400석'],
      ['설계', '장 누벨 · 음향 마셜 데이 / 나가타 아쿠스틱스'],
      ['좌석 형태', '포도밭형 + 떠 있는 발코니']
    ],
    sound: '무대를 감싸는 떠 있는 발코니가 가장 먼 좌석도 지휘자에서 약 33m 안에 두게 설계되었습니다. 밝고 투명하며, 프랑스 음악의 색채가 그대로 드러나는 현대적 음향입니다.',
    ensemble: '파리 오케스트라',
    conductor: '클라우스 메켈레 (음악감독 2021~2027) · 2027년부터 에사-페카 살로넨',
    points: [
      '말러 5번 — 2026년 2월 13일 이 홀(필하모니 드 파리)에서 열린 프랑스 방송 필하모닉·오라모의 실황.',
      '말러 8번 ‘천인’ — 라디오 프랑스의 두 오케스트라와 세 합창단이 오랑주 고대극장에 모인 2019년 150회 기념 공연.',
      '브루크너 3·4·7·9번과 쇼스타코비치 15번·바이올린 협주곡 1번 — 독일 방송교향악단들의 전곡 실황.',
      '파리 오케스트라의 자체 채널은 대부분 발췌·예고편이라, 전곡은 라디오 프랑스·ARD의 공식 실황으로 채웠습니다.'
    ],
    videos: [
      { id: 'CbI6S7F3QwA', title: '말러 교향곡 5번 전곡 · 사카리 오라모 · 프랑스 방송 필하모닉 (2026.2.13 필하모니 드 파리 실황)', channel: 'France Musique', len: '1시간 11분' },
      { id: '2V1dC6UJJd4', title: '말러 교향곡 8번 ‘천인’ 전곡 · 유카-페카 사라스테 · 라디오 프랑스 앙상블 (2019.7 오랑주 고대극장)', channel: 'France Musique', len: '1시간 19분' },
      { id: 'jT6qWac6rRw', title: '말러 교향곡 1번 ‘거인’ 전곡 · 파보 예르비 · 프랑스 국립 오케스트라 (2019)', channel: 'France Musique', len: '55분' },
      { id: 'EUSQonPzZMM', title: '브루크너 교향곡 4번 ‘낭만적’ 전곡 · 올리카이넨 · SWR 교향악단 (2026)', channel: 'ARD Klassik', len: '1시간 8분' },
      { id: '33lC1WHkSoY', title: '브루크너 교향곡 7번 전곡 · 마리 자코 · WDR 교향악단 (2026)', channel: 'ARD Klassik', len: '1시간 6분' },
      { id: 'tB2HHVk9E50', title: '브루크너 교향곡 9번 전곡 · 만프레트 호네크 · hr-Sinfonieorchester (2026)', channel: 'hr-Sinfonieorchester', len: '1시간 5분' },
      { id: 'bCArjef-E7E', title: '쇼스타코비치 바이올린 협주곡 1번 전곡 · 아우구스틴 하델리히 · 디마 슬로보데니우크 · WDR 교향악단 (2026)', channel: 'ARD Klassik', len: '37분' },
      { id: 'ZZjXhLnmANc', title: '쇼스타코비치 교향곡 15번 전곡 · 안드리스 포가 · WDR 교향악단 (2022)', channel: 'ARD Klassik', len: '47분' },
      { id: 'Po3ywYPMTt8', title: '브루크너 교향곡 3번 전곡 · 유카-페카 사라스테 · WDR 교향악단 (2020)', channel: 'ARD Klassik', len: '55분' }
    ],
    links: [
      { label: '필하모니 드 파리', url: 'https://philharmoniedeparis.fr/' },
      { label: '파리 오케스트라', url: 'https://www.orchestredeparis.com/' },
      { label: 'STAGE+', url: 'https://www.stage-plus.com/' }
    ],
    seats: {
      r: { title: '1층 중앙 R석', dist: '무대까지 약 13m · 정면', note: '무대를 감싼 발코니가 시야 위쪽에 걸립니다. 소리는 밝고 곧게, 현의 배음이 투명하게 들립니다.', pos: [0, 3.0, 4.2], look: [0, 2.6, -8], fov: 60 },
      box: { title: '측면 발코니', dist: '무대까지 약 20m · 측면', note: '떠 있는 발코니에서 무대를 비스듬히 봅니다. 관악기 방향이 정면으로 향해 금관의 타격이 선명합니다.', pos: [-12.5, 6.2, 2], look: [0, 2.6, -8], fov: 62 },
      balcony: { title: '2층 발코니 정면', dist: '무대까지 약 28m · 높이 10m', note: '오케스트라 전체를 내려다보는 자리. 곡면 발코니가 소리를 관객석 안쪽으로 모아 잔향이 고르게 퍼집니다.', pos: [0, 9.6, 12], look: [0, 2.4, -8], fov: 55 },
      rear: { title: '무대 뒤 합창석', dist: '무대까지 약 11m · 무대 뒤', note: '지휘자의 얼굴과 악단의 등을 정면으로 봅니다. 무대 깊이보다 악기 사이의 균형이 궁금할 때.', pos: [0, 3.4, -16.5], look: [0, 2.6, -3], fov: 62 }
    }
  }
  ,

  {
    id: 'salzburg',
    name: '잘츠부르크 대축제극장',
    en: 'Salzburger Festspiele · Großes Festspielhaus',
    city: '오스트리아 잘츠부르크',
    thumb: ['#d9b26a', '#4a3a26', '#ffe0ac'],
    pal: {
      wood: '#8a6a44', woodDark: '#33261a', floor: '#2a1f16', wall: '#cfc0a4',
      accent: '#e0bd7c', seat: '#5a1b1a', seat2: '#6b241f', ceil: '#2a2118', light: '#ffe3b4'
    },
    meta: [
      ['개관', '1960년 7월 26일 (카라얀 《장미의 기사》)'],
      ['규모', '2,179석 · 폭 30m의 넓은 무대'],
      ['설계', '클레멘스 홀츠마이스터 (Clemens Holzmeister)'],
      ['좌석 형태', '부채꼴 계단식 — 무대를 한 폭에 담는 와이드 뷰']
    ],
    sound: '잘츠부르크 페스티벌의 대표 무대. 세계에서 가장 넓은 축에 드는 무대 폭과 목재 음향 패널이 만드는 따뜻하고 두툼한 울림이 특징입니다. 오페라의 큰 장면과 말러·브루크너의 대편성이 같은 폭에서 펼쳐지고, 객석은 무대를 감싸듯 부채꼴로 올라갑니다.',
    ensemble: '빈 필하모닉',
    conductor: '여름마다 빈 필이 상주 · 카라얀, 무티, 넬손스, 틸레만, 뒤다멜 등이 지휘',
    points: [
      '빈 필의 여름 본거지 — 페스티벌 기간 다섯 개의 콘서트 프로그램이 이 무대에 오릅니다.',
      '와이드 무대 — 오케스트라가 좌우로 넓게 펼쳐져, 현과 관의 분리가 정면에서도 또렷합니다.',
      '말러 2번(머첼라루·WDR), 3번·8번과 브루크너 6·7·8번 — 페스티벌 규모의 대편성 전곡.',
      '목재 패널 — 관객석을 감싼 나무 벽이 소리를 따뜻하게 다듬습니다.'
    ],
    videos: [
      { id: 'wnymC9OcSnE', title: '말러 교향곡 2번 ‘부활’ 전곡 · 크리스티안 머첼라루 · WDR 교향악단 (2023)', channel: 'ARD Klassik', len: '1시간 26분' },
      { id: 'oSBfEPAnDsY', title: '말러 교향곡 3번 전곡 · 안드레스 오로스코-에스트라다 · hr-Sinfonieorchester (2015)', channel: 'hr-Sinfonieorchester', len: '1시간 51분' },
      { id: 'nxf3xtH31jA', title: '말러 교향곡 8번 ‘천인’ 전곡 · 마르크 알브레히트 · 네덜란드 필하모닉 (2019, 암스테르담 콘세르트헤바우)', channel: 'Nederlands Philharmonisch', len: '1시간 29분' },
      { id: 'jhlURSacwXo', title: '브루크너 교향곡 8번 전곡 · 필리프 조르당 · WDR 교향악단 (2025)', channel: 'ARD Klassik', len: '1시간 20분' },
      { id: 'BYjbGNuLxW0', title: '브루크너 교향곡 7번 전곡 · 사이먼 래틀 · 런던 심포니 오케스트라 (2026)', channel: 'DW Classical Music', len: '1시간 5분' },
      { id: 'cg0M4LzEITQ', title: '쇼스타코비치 교향곡 5번 전곡 · 데이비드 아프캄 · hr-Sinfonieorchester (2017)', channel: 'hr-Sinfonieorchester', len: '55분' },
      { id: 'YfZ3PGLD2YA', title: '쇼스타코비치 교향곡 9번 전곡 · 니콜라스 콜런 · hr-Sinfonieorchester (2020)', channel: 'hr-Sinfonieorchester', len: '31분' },
      { id: 'HC49wsny2SE', title: '브루크너 교향곡 6번 전곡 · 켄트 나가노 · SWR 교향악단 (2019)', channel: 'ARD Klassik', len: '57분' }
    ],
    links: [
      { label: '잘츠부르크 페스티벌', url: 'https://www.salzburgerfestspiele.at/' },
      { label: '빈 필 공식', url: 'https://www.wienerphilharmoniker.at/' },
      { label: 'STAGE+', url: 'https://plus.stage.berliner-philharmoniker.de/' }
    ],
    seats: {
      r: { title: '1층 중앙 파르케', dist: '무대까지 약 14m · 정면', note: '부채꼴 객석의 한가운데. 30m 폭 무대가 시야에 꽉 차고, 넓게 벌린 오케스트라의 좌우 균형이 가장 잘 보입니다.', pos: [0, 3.2, 6], look: [0, 2.6, -13], fov: 62 },
      box: { title: '1층 측면 로지', dist: '무대까지 약 20m · 측면', note: '프로시니엄 기둥 옆에서 무대를 비스듬히 봅니다. 무대 폭이 줄어드는 대신 관악기 벨과 지휘자 손이 옆에서 또렷합니다.', pos: [-14.5, 5.6, -1], look: [0, 2.6, -13], fov: 64 },
      balcony: { title: '발코니 (1랑)', dist: '무대까지 약 26m · 높이 8m', note: '부채꼴 객석을 내려다보는 자리. 오케스트라 배치와 무대 깊이가 한눈에 들어옵니다.', pos: [0, 10.2, 9], look: [0, 2.4, -13], fov: 54 },
      rear: { title: '후면 갤러리 (입석)', dist: '무대까지 약 34m · 홀 맨 뒤', note: '홀 맨 뒤에서 보는 자리. 소리는 가장 늦게, 가장 뭉쳐서 도착하지만 목재 벽의 긴 울림을 몸으로 느끼기엔 여기가 낫습니다.', pos: [0, 4.8, 20], look: [0, 3.0, -13], fov: 44 }
    }
  }
];
var FOG_D = { berlin: 0.0062, vienna: 0.0070, suntory: 0.0066, bayreuth: 0.0082, paris: 0.0056, salzburg: 0.0058 };
/* 걸어 다닐 수 있는 경계 (수평) */
var BOUNDS = {
  berlin: { r: 31.4 },
  vienna: { x: 9.0, z: 24.2, z0: 0 },
  suntory: { x: 15.2, z: 16.6, z0: 1 },
  bayreuth: { x: 10.2, z: 21.6, z0: 1 },
  paris: { x: 18.8, z: 18.8, z0: 0 },
  salzburg: { x: 25.4, z: 21.4, z0: 1 }
};
for (var bi0 = 0; bi0 < HALLS.length; bi0++) {
  var bb = BOUNDS[HALLS[bi0].id];
  if (bb) HALLS[bi0].bounds = bb;
}
for (var fi0 = 0; fi0 < HALLS.length; fi0++) HALLS[fi0].fogD = FOG_D[HALLS[fi0].id];

/* ------------------------------------------------------- 저장 (localStorage) */
var STORE_KEY = 'virtualConcertHall3d.v1';
var state = { hall: 'berlin', seat: 'r', dark: false, video: {}, notes: {}, view: 'tp' };

function loadState() {
  try {
    var raw = window.localStorage.getItem(STORE_KEY);
    if (!raw) return;
    var d = JSON.parse(raw);
    if (!d || typeof d !== 'object') return;
    if (findHall(d.hall)) state.hall = d.hall;
    if (d.seat && SEAT_ORDER.indexOf(d.seat) >= 0) state.seat = d.seat;
    if (d.notes && typeof d.notes === 'object') state.notes = d.notes;
    if (d.video && typeof d.video === 'object') state.video = d.video;
    if (d.view === 'fp' || d.view === 'tp') state.view = d.view;
  } catch (e) { /* 저장소를 못 쓰면 기본값 */ }
}
function saveState() {
  try {
    window.localStorage.setItem(STORE_KEY, JSON.stringify({
      hall: state.hall, seat: state.seat, video: state.video, notes: state.notes, view: state.view
    }));
  } catch (e) { /* 무시 */ }
}
function findHall(id) {
  for (var i = 0; i < HALLS.length; i++) if (HALLS[i].id === id) return HALLS[i];
  return null;
}
function hall() { return findHall(state.hall) || HALLS[0]; }
function seatInfo(h, id) { return h.seats[id] || h.seats.r; }
function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }

/* ------------------------------------------------------------- 텍스처 */
var TEX = {};
function canvasTex(w, h, draw, repX, repY) {
  var c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  var t = new T.CanvasTexture(c);
  t.wrapS = t.wrapT = T.RepeatWrapping;
  if (repX || repY) t.repeat.set(repX || 1, repY || 1);
  t.encoding = T.sRGBEncoding;
  t.anisotropy = 4;
  /* 캔버스 내용이 사라졌을 때(탭 전환·메모리 압박으로 브라우저가 캔버스를 비울 수 있음) 다시 그리기 */
  t.__redraw = function () { draw(c.getContext('2d'), w, h); t.needsUpdate = true; };
  return t;
}
/* 캔버스 텍스처가 비어 있으면(검은색) 다시 그린다 */
function texBlank(t) {
  var c = t && t.image;
  if (!c || !c.getContext) return false;
  try {
    var d = c.getContext('2d').getImageData(Math.min(c.width - 1, c.width >> 1), Math.min(c.height - 1, c.height >> 1), 1, 1).data;
    return d[0] + d[1] + d[2] + d[3] === 0;
  } catch (e) { return false; }
}
function reviveTexValue(v) {
  if (!v) return;
  if (v.isTexture) {
    if (v.__redraw && texBlank(v)) v.__redraw();
    return;
  }
  if (typeof v !== 'object') return;
  for (var k in v) if (v.hasOwnProperty(k)) reviveTexValue(v[k]);
}
function reviveAllTextures() {
  for (var k in TEX) if (TEX.hasOwnProperty(k)) reviveTexValue(TEX[k]);
}
function woodTex(base, grain, repX, repY, dark) {
  return canvasTex(256, 256, function (g) {
    g.fillStyle = base; g.fillRect(0, 0, 256, 256);
    for (var i = 0; i < 70; i++) {
      var y = Math.random() * 256;
      g.strokeStyle = 'rgba(' + grain + ',' + (0.03 + Math.random() * 0.09).toFixed(2) + ')';
      g.lineWidth = 1 + Math.random() * 2.2;
      g.beginPath();
      g.moveTo(0, y);
      g.bezierCurveTo(64, y + (Math.random() * 8 - 4), 176, y + (Math.random() * 8 - 4), 256, y);
      g.stroke();
    }
    for (var j = 0; j < 900; j++) {
      g.fillStyle = 'rgba(' + (dark || '0,0,0') + ',' + (Math.random() * 0.05).toFixed(2) + ')';
      g.fillRect(Math.random() * 256, Math.random() * 256, 2, 1);
    }
  }, repX, repY);
}
function carpetTex(base, spec, repX, repY) {
  return canvasTex(128, 128, function (g) {
    g.fillStyle = base; g.fillRect(0, 0, 128, 128);
    for (var i = 0; i < 2600; i++) {
      g.fillStyle = 'rgba(' + spec + ',' + (Math.random() * 0.16).toFixed(2) + ')';
      g.fillRect(Math.random() * 128, Math.random() * 128, 1.6, 1.6);
    }
  }, repX, repY);
}
function plasterTex(base) {
  return canvasTex(256, 256, function (g) {
    g.fillStyle = base; g.fillRect(0, 0, 256, 256);
    for (var i = 0; i < 2400; i++) {
      g.fillStyle = 'rgba(' + (i % 2 ? '255,250,240' : '90,74,54') + ',' + (Math.random() * 0.05).toFixed(3) + ')';
      g.fillRect(Math.random() * 256, Math.random() * 256, 2 + Math.random() * 5, 2 + Math.random() * 4);
    }
    for (var j = 0; j < 12; j++) {
      g.fillStyle = 'rgba(120,100,74,' + (0.018 + Math.random() * 0.02).toFixed(3) + ')';
      g.fillRect(0, Math.random() * 256, 256, 1 + Math.random() * 2);
    }
  }, 3, 2);
}
function gradTex(inner, outer) {
  var key = 'grad_' + inner + '_' + outer;
  if (TEX[key]) return TEX[key];
  TEX[key] = canvasTex(256, 256, function (g) {
    var rg = g.createRadialGradient(128, 128, 4, 128, 128, 126);
    rg.addColorStop(0, inner);
    rg.addColorStop(0.45, outer);
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = rg; g.fillRect(0, 0, 256, 256);
  });
  return TEX[key];
}
/* 결정적 난수 (색/거칠기 텍스처를 같은 무늬로) */
function seeded(seed) {
  var s = seed >>> 0;
  return function () {
    s = (s + 0x6D2B79F5) >>> 0;
    var t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function mixHex(a, b, t) {
  function p(h) { h = h.replace('#', ''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
  var x = p(a), y = p(b), o = [];
  for (var i = 0; i < 3; i++) o.push(Math.round(x[i] + (y[i] - x[i]) * t));
  return 'rgb(' + o.join(',') + ')';
}

/* 무대 바닥 — 절차적 나뭇결(판 이음매 + 결 + 옻칠 광택) */
function stageWoodTex(base, repX, repY) {
  var N = 8;
  function draw(g, w, hh, roughMode) {
    var R = seeded(9137);
    g.fillStyle = roughMode ? '#6e6e6e' : base;
    g.fillRect(0, 0, w, hh);
    var ph = hh / N, i, p, y0;
    for (p = 0; p < N; p++) {
      y0 = p * ph;
      g.fillStyle = roughMode
        ? 'rgba(255,255,255,' + (0.03 + R() * 0.1).toFixed(3) + ')'
        : 'rgba(0,0,0,' + (0.02 + R() * 0.07).toFixed(3) + ')';
      g.fillRect(0, y0, w, ph);
      for (i = 0; i < 22; i++) {
        var yy = y0 + R() * ph;
        g.strokeStyle = roughMode
          ? 'rgba(0,0,0,' + (0.04 + R() * 0.1).toFixed(3) + ')'
          : 'rgba(74,42,17,' + (0.04 + R() * 0.09).toFixed(3) + ')';
        g.lineWidth = 0.6 + R() * 1.5;
        g.beginPath(); g.moveTo(0, yy);
        g.bezierCurveTo(w * 0.3, yy + (R() * 7 - 3.5), w * 0.65, yy + (R() * 7 - 3.5), w, yy);
        g.stroke();
      }
      g.fillStyle = roughMode ? 'rgba(255,255,255,0.8)' : 'rgba(18,9,3,0.58)';
      g.fillRect(0, y0, w, 1.6);
    }
    for (i = 0; i < 14; i++) {
      var xj = R() * w, yq = Math.floor(R() * N) * ph;
      g.fillStyle = roughMode ? 'rgba(255,255,255,0.65)' : 'rgba(18,9,3,0.32)';
      g.fillRect(xj, yq, 1.4, ph);
    }
    for (i = 0; i < 26; i++) {
      g.fillStyle = roughMode
        ? 'rgba(0,0,0,0.07)'
        : 'rgba(255,228,186,' + (R() * 0.035).toFixed(3) + ')';
      g.fillRect(R() * w, R() * hh, 34 + R() * 110, 0.8);
    }
    if (!roughMode) {
      for (i = 0; i < 5; i++) {
        var kx = R() * w, ky = R() * hh, kr = 2 + R() * 5;
        var rg = g.createRadialGradient(kx, ky, 0, kx, ky, kr * 2.4);
        rg.addColorStop(0, 'rgba(32,16,6,0.5)'); rg.addColorStop(1, 'rgba(32,16,6,0)');
        g.fillStyle = rg; g.beginPath(); g.arc(kx, ky, kr * 2.4, 0, Math.PI * 2); g.fill();
      }
    }
  }
  var map = canvasTex(512, 512, function (g, w, hh) { draw(g, w, hh, false); }, repX || 4, repY || 4);
  var rough = canvasTex(512, 512, function (g, w, hh) { draw(g, w, hh, true); }, repX || 4, repY || 4);
  rough.encoding = T.LinearEncoding;
  return { map: map, rough: rough };
}

/* 벨벳 — 미세 파일 결 (색 + 범프) */
function velvetTex(base) {
  return canvasTex(64, 64, function (g, w, hh) {
    g.fillStyle = base; g.fillRect(0, 0, w, hh);
    for (var i = 0; i < 1500; i++) {
      g.fillStyle = 'rgba(255,255,255,' + (Math.random() * 0.055).toFixed(3) + ')';
      g.fillRect(Math.random() * w, Math.random() * hh, 1, 1);
    }
    for (var j = 0; j < 700; j++) {
      g.fillStyle = 'rgba(0,0,0,' + (Math.random() * 0.09).toFixed(3) + ')';
      g.fillRect(Math.random() * w, Math.random() * hh, 1, 1);
    }
    for (var k = 0; k < w; k += 2) {
      g.fillStyle = 'rgba(0,0,0,0.06)'; g.fillRect(k, 0, 1, hh);
    }
  }, 3, 3);
}

/* 피아노 건반 */
function keysTex() {
  if (TEX.keys) return TEX.keys;
  TEX.keys = canvasTex(512, 128, function (g, w, hh) {
    g.fillStyle = '#f2ecdd'; g.fillRect(0, 0, w, hh);
    var n = 40, kw = w / n;
    for (var i = 0; i < n; i++) {
      g.fillStyle = 'rgba(96,86,70,0.55)'; g.fillRect(i * kw, 0, 1.2, hh);
    }
    var blk = [0, 1, 0, 1, 0, 1, 1];
    for (var j = 0; j < n; j++) {
      if (blk[j % 7] === 1) {
        g.fillStyle = '#14110e';
        g.fillRect(j * kw + kw * 0.6, 0, kw * 0.62, hh * 0.62);
      }
    }
    g.fillStyle = 'rgba(0,0,0,0.28)'; g.fillRect(0, hh - 3, w, 3);
  });
  return TEX.keys;
}

function texFor(h) {
  if (TEX[h.id]) { reviveTexValue(TEX[h.id]); return TEX[h.id]; }
  var pal = h.pal;
  var pack = {
    wood: woodTex(pal.wood, '255,225,185', 6, 3, '40,24,10'),
    woodDark: woodTex(pal.woodDark, '150,120,85', 4, 2, '10,6,2'),
    floor: woodTex(pal.floor, '255,210,160', 10, 10, '0,0,0'),
    wall: pal.plaster ? plasterTex(pal.wall) : woodTex(pal.wall, '255,240,210', 6, 3, '20,12,4'),
    ceil: woodTex(pal.ceil, '255,236,200', 8, 4, '40,26,10'),
    carpet: carpetTex(pal.seat, '255,190,160', 8, 8),
    stage: stageWoodTex(mixHex(pal.wood, '#d6c3a2', 0.17), 4, 4),
    velvet: velvetTex(mixHex(pal.seat, '#f0e6dc', 0.14))
  };
  TEX[h.id] = pack;
  return pack;
}

/* --------------------------------------------------------------- 장면 */
var canvasEl = document.getElementById('gl');
var viewportEl = document.getElementById('viewport');
var renderer = new T.WebGLRenderer({ canvas: canvasEl, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
renderer.outputEncoding = T.sRGBEncoding;
renderer.toneMapping = T.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFSoftShadowMap;
renderer.setClearColor(0x04040a, 1);

var scene = new T.Scene();
scene.background = new T.Color(0x04040a);
scene.fog = new T.FogExp2(0x05050a, 0.0075);

var camera = new T.PerspectiveCamera(58, 1, 0.08, 420);
camera.rotation.order = 'YXZ';

/* 금속 재질이 빛을 받도록 어두운 실내 환경맵 */
function makeEnvTexture() {
  var c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  var g = c.getContext('2d');
  var lg = g.createLinearGradient(0, 0, 0, 256);
  lg.addColorStop(0, '#0d0b14');
  lg.addColorStop(0.45, '#07060b');
  lg.addColorStop(1, '#040406');
  g.fillStyle = lg; g.fillRect(0, 0, 512, 256);
  for (var i = 0; i < 10; i++) {
    var x = (i / 10) * 512 + 20, y = 50 + (i % 3) * 26, r = 26 + (i % 4) * 14;
    var rg = g.createRadialGradient(x, y, 0, x, y, r);
    rg.addColorStop(0, 'rgba(255,214,160,0.32)');
    rg.addColorStop(1, 'rgba(255,180,100,0)');
    g.fillStyle = rg;
    g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  }
  var t = new T.CanvasTexture(c);
  t.mapping = T.EquirectangularReflectionMapping;
  t.encoding = T.sRGBEncoding;
  return t;
}
scene.environment = makeEnvTexture();

var ambient = new T.AmbientLight(0xffe6c4, 0.13);
scene.add(ambient);
var hemi = new T.HemisphereLight(0xffe7c8, 0x0d0906, 0.24);
scene.add(hemi);

/* --------------------------------------------------------- 카메라 상태 */
var cam = { pos: new T.Vector3(0, 3, 15), yaw: 0, pitch: 0, fov: 49 };
var tween = null;
var perf = 0, perfTarget = 0;
var MOTION = { playing: false, preview: false, amp: 0, beat: 0, bpm: 92, meter: 4, settled: false };
var current = null; /* 현재 홀의 ctx */

function aimAngles(pos, look) {
  var dx = look[0] - pos[0], dy = look[1] - pos[1], dz = look[2] - pos[2];
  var len = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
  return {
    yaw: Math.atan2(-dx / len, -dz / len),
    pitch: Math.asin(clamp(dy / len, -1, 1))
  };
}

function easeInOut(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/* =======================================================================
   재질 · 도형 헬퍼
   ======================================================================= */
function hallMats(h) {
  var t = texFor(h), p = h.pal;
  function std(o) { return new T.MeshStandardMaterial(o); }
  return {
    wood: std({ map: t.wood, roughness: 0.76, metalness: 0.05 }),
    woodDark: std({ map: t.woodDark, roughness: 0.86, metalness: 0.03 }),
    floor: std({ map: t.floor, roughness: 0.6, metalness: 0.08 }),
    wall: std({ map: t.wall, roughness: 0.88, metalness: 0.02 }),
    carpet: std({ map: t.carpet, roughness: 0.97, metalness: 0 }),
    seat: std({ color: p.seat, roughness: 0.93, metalness: 0.02 }),
    seat2: std({ color: p.seat2, roughness: 0.9, metalness: 0.03 }),
    heads: std({ color: 0x08080b, roughness: 0.98, metalness: 0 }),
    gold: std({ color: p.accent, roughness: 0.3, metalness: 0.86 }),
    brass: std({ color: 0xc9a15c, roughness: 0.34, metalness: 0.9 }),
    silver: std({ color: 0xb9c2cd, roughness: 0.24, metalness: 0.92, emissive: 0x2c3644, emissiveIntensity: 0.55 }),
    dark: std({ color: 0x09090d, roughness: 0.96, metalness: 0.02 }),
    stage: std({ map: t.stage.map, roughnessMap: t.stage.rough, roughness: 0.92, metalness: 0.12, envMapIntensity: 0.9 }),
    velvet: std({ map: t.velvet, bumpMap: t.velvet, bumpScale: 0.02, roughness: 0.97, metalness: 0 }),
    chairWood: std({ map: t.woodDark, color: 0xb9a68f, roughness: 0.46, metalness: 0.16, envMapIntensity: 1.0 }),
    varnish: std({ color: 0x4d2410, roughness: 0.38, metalness: 0.07, envMapIntensity: 1.1 }),
    ebony: std({ color: 0x110d0a, roughness: 0.36, metalness: 0.1 }),
    strung: std({ color: 0x8e8571, roughness: 0.38, metalness: 0.6, envMapIntensity: 1.0 }),
    bow: std({ color: 0x8a7e68, roughness: 0.62, metalness: 0.18 }),
    copper: std({ color: 0xbe7233, roughness: 0.24, metalness: 0.95, envMapIntensity: 1.35 }),
    brassHi: std({ color: 0xe2b86c, roughness: 0.14, metalness: 1, envMapIntensity: 1.7 }),
    piano: std({ color: 0x0c0c10, roughness: 0.12, metalness: 0.45, envMapIntensity: 1.6 }),
    keys: std({ color: 0xffffff, map: keysTex(), roughness: 0.3, metalness: 0.02 }),
    felt: std({ color: 0x2b2723, roughness: 0.95, metalness: 0 }),
    sheet: std({ color: 0xd8d2c1, roughness: 0.88, metalness: 0 }),
    sheetDim: std({ color: 0xb9b2a0, roughness: 0.92, metalness: 0 }),
    safety: std({ color: 0xffcf9a, emissive: 0xff9a4a, emissiveIntensity: 1.2, roughness: 0.5 }),
    curtain: std({ color: 0x5d1a1d, roughness: 1, metalness: 0, side: T.DoubleSide }),
    black: std({ color: 0x0a0a0f, roughness: 0.94, metalness: 0.02 }),
    skin: std({ color: 0x6d5440, roughness: 0.9, metalness: 0 }),
    cloud: std({ color: 0xd8d6d0, roughness: 0.55, metalness: 0.1, emissive: 0x3a3a36, emissiveIntensity: 0.6 }),
    glow: new T.MeshBasicMaterial({
      map: gradTex('rgba(255,236,198,0.9)', 'rgba(255,186,104,0.22)'),
      transparent: true, blending: T.AdditiveBlending, depthWrite: false, opacity: 0.55
    }),
    standBoard: std({ color: 0x191713, roughness: 0.82, metalness: 0.22 }),
    standLight: new T.MeshBasicMaterial({ color: 0xffe6b4 }),
    plaster: std({ map: t.plaster || t.wall, roughness: 0.92, metalness: 0.01 }),
    ceil: std({ map: t.ceil, roughness: 0.86, metalness: 0.03 }),
    metal: std({ color: 0x1b1c21, roughness: 0.42, metalness: 0.78, envMapIntensity: 1.2 }),
    lampWhite: std({ color: 0xfff6e6, emissive: 0xffe4b8, emissiveIntensity: 1.3, roughness: 0.38, metalness: 0.05 })
  };
}

/* 재질 색을 sRGB→linear로 (r128은 색을 linear로 해석해 하얗게 뜨는 문제) */
function srgbify(root) {
  root.traverse(function (o) {
    if (!o.material) return;
    var mats = Array.isArray(o.material) ? o.material : [o.material];
    for (var i = 0; i < mats.length; i++) {
      var mm = mats[i];
      if (!mm || mm.__srgbDone) continue;
      if (mm.color && mm.color.convertSRGBToLinear) mm.color.convertSRGBToLinear();
      if (mm.emissive && mm.emissive.convertSRGBToLinear) mm.emissive.convertSRGBToLinear();
      mm.__srgbDone = true;
    }
  });
}

function newCtx(h) {
  var ctx = {
    hall: h, mats: hallMats(h), root: new T.Group(),
    house: [], stage: [], glowMats: [], beams: [], baton: null,
    chairs: [], audHeads: [], audBodies: [], batches: null,
    dust: null, batons: null, safetyMat: null, daisLamp: null, standLamp: null,
    motionSets: null, musicians: null, condBody: null, batonBaseZ: -0.75, poolMats: []
  };
  scene.add(ctx.root);
  return ctx;
}

function bx(ctx, w, hh, d, mat, x, y, z, ry, rx, rz) {
  var mesh = new T.Mesh(new T.BoxGeometry(w, hh, d), mat);
  mesh.position.set(x, y, z);
  if (ry || rx || rz) mesh.rotation.set(rx || 0, ry || 0, rz || 0);
  ctx.root.add(mesh);
  return mesh;
}

function cyl(ctx, rt, rb, hh, seg, mat, x, y, z, open) {
  var mesh = new T.Mesh(new T.CylinderGeometry(rt, rb, hh, seg, 1, !!open), mat);
  mesh.position.set(x, y, z);
  ctx.root.add(mesh);
  return mesh;
}

function inst(geo, mat, list) {
  var im = new T.InstancedMesh(geo, mat, list.length);
  var m4 = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler();
  var v = new T.Vector3(), s = new T.Vector3();
  for (var i = 0; i < list.length; i++) {
    var t = list[i];
    v.set(t.p[0], t.p[1], t.p[2]);
    e.set(t.r ? t.r[0] : 0, t.r ? t.r[1] : 0, t.r ? t.r[2] : 0);
    q.setFromEuler(e);
    s.set(t.s ? t.s[0] : 1, t.s ? t.s[1] : 1, t.s ? t.s[2] : 1);
    m4.compose(v, q, s);
    im.setMatrixAt(i, m4);
  }
  im.instanceMatrix.needsUpdate = true;
  im.frustumCulled = false;
  return im;
}

/* =======================================================================
   정밀 디테일 : 지오메트리 병합 · 정적 배칭 · 악기/의자 모델
   ======================================================================= */
var GEO = {};
function sharedGeo(g) { g.__shared = true; return g; }

/* 위치·회전·크기를 한 행렬로 */
function M(x, y, z, rx, ry, rz, sx, sy, sz) {
  var m = new T.Matrix4();
  m.compose(
    new T.Vector3(x || 0, y || 0, z || 0),
    new T.Quaternion().setFromEuler(new T.Euler(rx || 0, ry || 0, rz || 0, 'XYZ')),
    new T.Vector3(sx === undefined ? 1 : sx, sy === undefined ? 1 : sy, sz === undefined ? 1 : sz)
  );
  return m;
}
/* 지정한 축(px,py,pz)을 중심으로 회전 + 이동 */
function Mp(x, y, z, rx, ry, rz, px, py, pz) {
  var m = new T.Matrix4().makeTranslation(x || 0, y || 0, z || 0);
  m.multiply(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx || 0, ry || 0, rz || 0, 'XYZ')));
  m.multiply(new T.Matrix4().makeTranslation(-(px || 0), -(py || 0), -(pz || 0)));
  return m;
}

/* 여러 도형을 하나의 BufferGeometry로 병합 (재질별 1 드로우콜) */
function mergeGeos(parts) {
  var pos = [], nor = [], uv = [], i, k;
  for (i = 0; i < parts.length; i++) {
    var src = parts[i].geo, mat = parts[i].m;
    var g = src.index ? src.toNonIndexed() : src.clone();
    if (mat) g.applyMatrix4(mat);
    var pa = g.attributes.position.array;
    var na = g.attributes.normal ? g.attributes.normal.array : null;
    var ua = g.attributes.uv ? g.attributes.uv.array : null;
    for (k = 0; k < pa.length; k++) pos.push(pa[k]);
    if (na) { for (k = 0; k < na.length; k++) nor.push(na[k]); }
    else { for (k = 0; k < pa.length; k++) nor.push(0); }
    if (ua) { for (k = 0; k < ua.length; k++) uv.push(ua[k]); }
    else { for (k = 0; k < (pa.length / 3) * 2; k++) uv.push(0); }
    g.dispose();
  }
  var out = new T.BufferGeometry();
  out.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  out.setAttribute('normal', new T.Float32BufferAttribute(nor, 3));
  out.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  return out;
}
function setOf(parts) {
  var out = {}, k;
  for (k in parts) if (parts.hasOwnProperty(k)) out[k] = sharedGeo(mergeGeos(parts[k]));
  return out;
}

/* 정적 장식 배칭 — 재질별로 한 번에 합쳐 드로우콜 유지 */
function sAdd(ctx, geo, mat, m) {
  if (!ctx.batches) ctx.batches = {};
  var key = mat.uuid, b = ctx.batches[key];
  if (!b) b = ctx.batches[key] = { mat: mat, parts: [] };
  b.parts.push({ geo: geo, m: m });
}
function sBox(ctx, w, hh, d, mat, x, y, z, ry, rx, rz) {
  sAdd(ctx, new T.BoxGeometry(w, hh, d), mat, M(x, y, z, rx, ry, rz));
}
function sCyl(ctx, rt, rb, hh, seg, mat, x, y, z, rx, ry, rz, open) {
  sAdd(ctx, new T.CylinderGeometry(rt, rb, hh, seg, 1, !!open), mat, M(x, y, z, rx, ry, rz));
}
function sTorus(ctx, r, tube, mat, x, y, z, rx, ry, rz, arc) {
  sAdd(ctx, new T.TorusGeometry(r, tube, 5, 28, arc), mat, M(x, y, z, rx, ry, rz));
}
function flushStatic(ctx) {
  if (!ctx.batches) return;
  for (var k in ctx.batches) {
    if (!ctx.batches.hasOwnProperty(k)) continue;
    var b = ctx.batches[k];
    var g = mergeGeos(b.parts);
    ctx.root.add(new T.Mesh(g, b.mat));
    for (var i = 0; i < b.parts.length; i++) b.parts[i].geo.dispose();
  }
  ctx.batches = null;
}

/* 재질별 인스턴스 세트 추가 */
function addInstSet(ctx, set, list) {
  if (!list || !list.length) return;
  var animated = !!(list[0] && list[0].a);
  for (var k in set) {
    if (!set.hasOwnProperty(k)) continue;
    var mat = ctx.mats[k];
    if (!mat) continue;
    var im = inst(set[k], mat, list);
    ctx.root.add(im);
    if (animated) {
      if (!ctx.motionSets) ctx.motionSets = [];
      ctx.motionSets.push({ im: im, list: list });
    }
  }
}

/* ------------------------------------------------------------- 악기 도형 */
function violinBody() {
  if (GEO.vBody) return GEO.vBody;
  var s = new T.Shape();
  s.moveTo(0, -0.195);
  s.bezierCurveTo(0.085, -0.195, 0.118, -0.14, 0.104, -0.086);
  s.bezierCurveTo(0.096, -0.052, 0.06, -0.045, 0.056, -0.012);
  s.bezierCurveTo(0.056, 0.024, 0.098, 0.052, 0.098, 0.098);
  s.bezierCurveTo(0.098, 0.15, 0.06, 0.19, 0, 0.195);
  s.bezierCurveTo(-0.06, 0.19, -0.098, 0.15, -0.098, 0.098);
  s.bezierCurveTo(-0.098, 0.052, -0.056, 0.024, -0.056, -0.012);
  s.bezierCurveTo(-0.06, -0.045, -0.096, -0.052, -0.104, -0.086);
  s.bezierCurveTo(-0.118, -0.14, -0.085, -0.195, 0, -0.195);
  var g = new T.ExtrudeGeometry(s, {
    depth: 0.052, bevelEnabled: true, bevelThickness: 0.013, bevelSize: 0.011,
    bevelSegments: 2, curveSegments: 8, steps: 1
  });
  g.translate(0, 0, -0.026);
  GEO.vBody = sharedGeo(g);
  return g;
}

/* 바이올린 · 비올라 (곡선 몸통 + 활) */
function vlnSet() {
  if (GEO.vlnSet) return GEO.vlnSet;
  var wood = [{ geo: violinBody(), m: M(0, 0, 0) }];
  wood.push(
    { geo: new T.BoxGeometry(0.05, 0.3, 0.045), m: M(0, 0.33, 0.004) },
    { geo: new T.BoxGeometry(0.05, 0.055, 0.032), m: M(0, 0.495, 0.006, 0, 0, 0.2) }
  );
  var dark = [
    { geo: new T.BoxGeometry(0.058, 0.3, 0.014), m: M(0, 0.32, 0.038) },
    { geo: new T.BoxGeometry(0.082, 0.018, 0.026), m: M(0, 0.062, 0.043) },
    { geo: new T.BoxGeometry(0.1, 0.05, 0.08), m: M(-0.052, 0.11, -0.045, 0, 0.45, 0.1) },
    { geo: new T.BoxGeometry(0.046, 0.09, 0.02), m: M(0, -0.2, 0.018) }
  ];
  var str = [
    { geo: new T.BoxGeometry(0.028, 0.36, 0.004), m: M(0, 0.24, 0.05) },
    { geo: new T.BoxGeometry(0.006, 0.34, 0.003), m: M(-0.01, 0.24, 0.056) },
    { geo: new T.BoxGeometry(0.006, 0.34, 0.003), m: M(0.01, 0.24, 0.056) }
  ];
  GEO.vlnSet = setOf({ varnish: wood, ebony: dark, strung: str });
  return GEO.vlnSet;
}

/* 첼로 · 더블베이스 (몸통 확대 + 엔드핀 + 활) */
function celloSet() {
  if (GEO.celloSet) return GEO.celloSet;
  var wood = [{ geo: violinBody(), m: M(0, 0, 0, 0, 0, 0, 2.02, 2.12, 1.35) }];
  wood.push(
    { geo: new T.BoxGeometry(0.075, 0.52, 0.06), m: M(0, 0.66, 0.008) },
    { geo: new T.BoxGeometry(0.07, 0.08, 0.04), m: M(0, 0.95, 0.01, 0, 0, 0.2) }
  );
  var dark = [
    { geo: new T.BoxGeometry(0.085, 0.52, 0.016), m: M(0, 0.65, 0.062) },
    { geo: new T.BoxGeometry(0.14, 0.026, 0.03), m: M(0, 0.07, 0.07) },
    { geo: new T.BoxGeometry(0.09, 0.14, 0.025), m: M(0, -0.44, 0.03) },
    { geo: new T.CylinderGeometry(0.016, 0.016, 0.62, 6), m: M(0, -0.72, 0) }
  ];
  var str = [
    { geo: new T.BoxGeometry(0.042, 0.62, 0.004), m: M(0, 0.36, 0.072) },
    { geo: new T.BoxGeometry(0.009, 0.58, 0.003), m: M(-0.014, 0.36, 0.078) },
    { geo: new T.BoxGeometry(0.009, 0.58, 0.003), m: M(0.014, 0.36, 0.078) }
  ];
  GEO.celloSet = setOf({ varnish: wood, ebony: dark, strung: str });
  return GEO.celloSet;
}

/* 활 — 연주자마다 가로로 든 모습 */
function bowSet() {
  if (GEO.bowSet) return GEO.bowSet;
  var stick = [
    { geo: new T.CylinderGeometry(0.0035, 0.0045, 0.62, 5), m: M(0, 0, 0, 0, 0, Math.PI / 2) },
    { geo: new T.BoxGeometry(0.018, 0.05, 0.018), m: M(-0.31, 0, 0) },
    { geo: new T.BoxGeometry(0.018, 0.05, 0.018), m: M(0.31, 0, 0) }
  ];
  var hair = [
    { geo: new T.BoxGeometry(0.58, 0.008, 0.01), m: M(0, -0.024, 0.008) }
  ];
  GEO.bowSet = setOf({ ebony: stick, bow: hair });
  return GEO.bowSet;
}

/* 하프 (삼각 프레임 + 현) */
function harpSet() {
  if (GEO.harpSet) return GEO.harpSet;
  var gold = [
    { geo: new T.CylinderGeometry(0.045, 0.075, 1.8, 8), m: M(-0.36, 0.9, 0, 0, 0, 0.05) },
    { geo: new T.BoxGeometry(0.66, 0.1, 0.36), m: M(-0.02, 0.06, 0) },
    { geo: new T.BoxGeometry(0.105, 1.7, 0.3), m: M(0.3, 0.9, 0, 0, 0, -0.29) },
    { geo: new T.BoxGeometry(0.09, 1.06, 0.17), m: M(0.03, 1.6, 0, 0, 0, 1.42) },
    { geo: new T.BoxGeometry(0.22, 0.1, 0.42), m: M(-0.33, 1.77, 0) },
    { geo: new T.BoxGeometry(0.5, 0.06, 0.05), m: M(-0.1, 0.13, 0.16) }
  ];
  var str = [];
  for (var i = 0; i < 12; i++) {
    var x = -0.02 + i * 0.047;
    var top = 1.56 + i * 0.007;
    var bot = 0.24 + i * 0.05;
    str.push({ geo: new T.BoxGeometry(0.005, top - bot, 0.005), m: M(x, (top + bot) / 2, 0.03) });
  }
  GEO.harpSet = setOf({ brassHi: gold, strung: str });
  return GEO.harpSet;
}

/* 그랜드 피아노 (곡면 몸통 · 열린 뚜껑 · 건반 · 금속판) */
function pianoSet() {
  if (GEO.pianoSet) return GEO.pianoSet;
  function outline() {
    var s = new T.Shape();
    s.moveTo(-0.72, -0.95);
    s.lineTo(0.72, -0.95);
    s.lineTo(0.72, 0.15);
    s.bezierCurveTo(0.72, 0.72, 0.34, 1.02, -0.12, 0.95);
    s.bezierCurveTo(-0.55, 0.9, -0.72, 0.5, -0.72, 0.05);
    s.lineTo(-0.72, -0.95);
    return s;
  }
  var body = new T.ExtrudeGeometry(outline(), {
    depth: 0.26, bevelEnabled: true, bevelSize: 0.014, bevelThickness: 0.014,
    bevelSegments: 1, curveSegments: 8
  });
  body.rotateX(-Math.PI / 2);
  var lid = new T.ExtrudeGeometry(outline(), { depth: 0.028, bevelEnabled: false, curveSegments: 6 });
  lid.rotateX(-Math.PI / 2);
  lid.scale(1.03, 1, 1.03);

  var black = [
    { geo: body, m: M(0, 0.86, 0) },
    { geo: lid, m: Mp(0, 0.87, 0, 0, 0, 0.62, -0.72, 0, 0) },
    { geo: new T.BoxGeometry(1.5, 0.1, 0.1), m: M(0, 0.92, -0.99) },
    { geo: new T.BoxGeometry(1.12, 0.36, 0.03), m: M(0, 1.14, -0.84, 0, -0.22, 0) },
    { geo: new T.CylinderGeometry(0.055, 0.055, 0.86, 7), m: M(-0.58, 0.43, -0.82) },
    { geo: new T.CylinderGeometry(0.055, 0.055, 0.86, 7), m: M(0.58, 0.43, -0.82) },
    { geo: new T.CylinderGeometry(0.055, 0.055, 0.86, 7), m: M(-0.2, 0.43, 0.78) }
  ];
  var keys = [
    { geo: new T.BoxGeometry(1.38, 0.05, 0.26), m: M(0, 0.9, -1.03) }
  ];
  var brass = [
    { geo: new T.BoxGeometry(1.16, 0.03, 1.5), m: M(0, 0.99, 0.05) },
    { geo: new T.BoxGeometry(0.16, 0.04, 0.12), m: M(0, 0.14, -1.06) },
    { geo: new T.BoxGeometry(0.1, 0.04, 0.12), m: M(0.26, 0.14, -1.06) },
    { geo: new T.BoxGeometry(0.1, 0.04, 0.12), m: M(-0.26, 0.14, -1.06) },
    { geo: new T.SphereGeometry(0.05, 6, 4), m: M(-0.58, 0.045, -0.82) },
    { geo: new T.SphereGeometry(0.05, 6, 4), m: M(0.58, 0.045, -0.82) },
    { geo: new T.SphereGeometry(0.05, 6, 4), m: M(-0.2, 0.045, 0.78) }
  ];
  var str = [];
  for (var i = 0; i < 12; i++) {
    str.push({ geo: new T.BoxGeometry(0.012, 0.006, 1.25 - i * 0.03), m: M(-0.45 + i * 0.075, 1.02, 0.1) });
  }
  GEO.pianoSet = setOf({ piano: black, keys: keys, brassHi: brass, strung: str });
  return GEO.pianoSet;
}

/* 팀파니 (동합금 솥 · 림 · 페달 · 스틱) */
function timpSet() {
  if (GEO.timpSet) return GEO.timpSet;
  var copper = [
    { geo: new T.SphereGeometry(0.42, 16, 10, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5),
      m: M(0, 0.64, 0, 0, 0, 0, 1, 0.86, 1) }
  ];
  var brass = [
    { geo: new T.TorusGeometry(0.42, 0.022, 5, 22), m: M(0, 0.64, 0) },
    { geo: new T.CylinderGeometry(0.018, 0.024, 0.62, 5), m: M(0.33, 0.31, 0, 0, 0, 0.16) },
    { geo: new T.CylinderGeometry(0.018, 0.024, 0.62, 5), m: M(-0.33, 0.31, 0, 0, 0, -0.16) },
    { geo: new T.CylinderGeometry(0.018, 0.024, 0.62, 5), m: M(0, 0.31, 0.33, -0.16, 0, 0) },
    { geo: new T.BoxGeometry(0.18, 0.035, 0.1), m: M(0, 0.07, 0.34) },
    { geo: new T.CylinderGeometry(0.012, 0.012, 0.3, 4), m: M(0, 0.2, 0.34, 0.4, 0, 0) }
  ];
  var felt = [
    { geo: new T.CylinderGeometry(0.008, 0.008, 0.42, 4), m: M(0.46, 0.52, 0.3, 0.95, 0, 0.35) },
    { geo: new T.SphereGeometry(0.038, 6, 5), m: M(0.6, 0.66, 0.22) },
    { geo: new T.CylinderGeometry(0.008, 0.008, 0.42, 4), m: M(-0.4, 0.5, 0.36, 0.9, 0, -0.3) },
    { geo: new T.SphereGeometry(0.034, 6, 5), m: M(-0.52, 0.63, 0.3) }
  ];
  GEO.timpSet = setOf({ copper: copper, brassHi: brass, felt: felt });
  return GEO.timpSet;
}

/* 트럼펫 · 트롬본 (금관 반사) */
function brassSet() {
  if (GEO.brassSet) return GEO.brassSet;
  var brass = [
    { geo: new T.CylinderGeometry(0.014, 0.018, 0.5, 6), m: M(0, 0.25, 0) },
    { geo: new T.BoxGeometry(0.078, 0.12, 0.062), m: M(0, 0.3, 0.024) },
    { geo: new T.CylinderGeometry(0.013, 0.013, 0.1, 5), m: M(-0.022, 0.4, 0.024) },
    { geo: new T.CylinderGeometry(0.013, 0.013, 0.1, 5), m: M(0.022, 0.4, 0.024) },
    { geo: new T.CylinderGeometry(0.013, 0.013, 0.1, 5), m: M(0, 0.41, 0.005) }
  ];
  var prof = [];
  for (var i = 0; i <= 7; i++) {
    var t = i / 7;
    prof.push(new T.Vector2(0.017 + Math.pow(t, 2.5) * 0.088, t * 0.24));
  }
  brass.push({ geo: new T.LatheGeometry(prof, 14), m: M(0, 0.5, 0) });
  var dark = [{ geo: new T.BoxGeometry(0.034, 0.07, 0.034), m: M(0, 0.05, 0.004) }];
  GEO.brassSet = setOf({ brassHi: brass, ebony: dark });
  return GEO.brassSet;
}

/* 호른 (감긴 관 + 뒤로 향한 벨) */
function hornSet() {
  if (GEO.hornSet) return GEO.hornSet;
  var prof = [];
  for (var i = 0; i <= 6; i++) {
    var t = i / 6;
    prof.push(new T.Vector2(0.019 + t * t * 0.1, t * 0.2));
  }
  var brass = [
    { geo: new T.TorusGeometry(0.135, 0.023, 6, 20, Math.PI * 1.65), m: M(0, 0.28, 0.04, Math.PI / 2, 0.3, 0.5) },
    { geo: new T.LatheGeometry(prof, 12), m: M(0.17, 0.24, -0.08, 0, 0, -2.5) },
    { geo: new T.CylinderGeometry(0.016, 0.016, 0.16, 5), m: M(-0.12, 0.2, 0.09, 0, 0, 1.2) }
  ];
  GEO.hornSet = setOf({ brassHi: brass });
  return GEO.hornSet;
}

/* 목관 (플루트 은빛 / 오보에·클라리넷·바순 흑단) */
function windSet(kind) {
  var key = 'wind_' + kind;
  if (GEO[key]) return GEO[key];
  var body = [], small = [];
  if (kind === 'flute') {
    body.push({ geo: new T.CylinderGeometry(0.014, 0.014, 0.62, 6), m: M(0, 0.31, 0) });
    body.push({ geo: new T.CylinderGeometry(0.021, 0.021, 0.07, 6), m: M(0, 0.6, 0) });
    small.push({ geo: new T.BoxGeometry(0.02, 0.2, 0.012), m: M(0.012, 0.32, 0.012) });
    GEO[key] = setOf({ silver: body, strung: small });
  } else if (kind === 'oboe') {
    body.push({ geo: new T.CylinderGeometry(0.013, 0.019, 0.56, 6), m: M(0, 0.28, 0) });
    body.push({ geo: new T.CylinderGeometry(0.026, 0.02, 0.05, 8), m: M(0, 0.58, 0) });
    small.push({ geo: new T.CylinderGeometry(0.004, 0.004, 0.05, 4), m: M(0, 0.62, 0) });
    GEO[key] = setOf({ ebony: body, brassHi: small });
  } else if (kind === 'clarinet') {
    body.push({ geo: new T.CylinderGeometry(0.017, 0.021, 0.55, 6), m: M(0, 0.28, 0) });
    body.push({ geo: new T.CylinderGeometry(0.03, 0.024, 0.08, 8), m: M(0, 0.58, 0) });
    small.push({ geo: new T.BoxGeometry(0.02, 0.22, 0.014), m: M(0.014, 0.3, 0.012) });
    GEO[key] = setOf({ ebony: body, brassHi: small });
  } else {
    body.push({ geo: new T.CylinderGeometry(0.018, 0.026, 0.92, 6), m: M(0, 0.46, 0) });
    body.push({ geo: new T.CylinderGeometry(0.032, 0.05, 0.1, 8), m: M(0, 0.97, 0) });
    small.push({ geo: new T.BoxGeometry(0.022, 0.3, 0.014), m: M(0.016, 0.5, 0.014) });
    GEO[key] = setOf({ ebony: body, brassHi: small });
  }
  return GEO[key];
}

/* 큰북 · 심벌즈 */
function drumSet() {
  if (GEO.drumSet) return GEO.drumSet;
  var skin = [{ geo: new T.CylinderGeometry(0.42, 0.42, 0.34, 16, 1, false), m: M(0, 0.62, 0, Math.PI / 2, 0, 0) }];
  var brass = [
    { geo: new T.TorusGeometry(0.42, 0.018, 4, 20), m: M(0, 0.62, 0.17) },
    { geo: new T.TorusGeometry(0.42, 0.018, 4, 20), m: M(0, 0.62, -0.17) },
    { geo: new T.CylinderGeometry(0.02, 0.02, 0.8, 5), m: M(0.1, 0.2, 0.3, 0.2, 0, -0.2) },
    { geo: new T.CylinderGeometry(0.02, 0.02, 0.8, 5), m: M(-0.1, 0.2, 0.3, 0.2, 0, 0.2) },
    { geo: new T.CylinderGeometry(0.34, 0.34, 0.014, 18), m: M(0.62, 0.78, 0.1, 0.3, 0, 0.25) },
    { geo: new T.CylinderGeometry(0.014, 0.014, 0.78, 5), m: M(0.62, 0.38, 0.1) }
  ];
  GEO.drumSet = setOf({ sheet: skin, brassHi: brass });
  return GEO.drumSet;
}

/* 타악기 스틱 — 손잡이(원점)에서 +Z로 뻗은 막대 + 펠트 헤드 */
function stickSet() {
  if (GEO.stickSet) return GEO.stickSet;
  var shaft = [
    { geo: new T.CylinderGeometry(0.006, 0.009, 0.42, 5), m: M(0, 0, 0.21, Math.PI / 2, 0, 0) }
  ];
  var head = [
    { geo: new T.SphereGeometry(0.036, 7, 6), m: M(0, 0, 0.44) }
  ];
  GEO.stickSet = setOf({ ebony: shaft, felt: head });
  return GEO.stickSet;
}

/* 두 점을 잇는 팔 마디 */
function limbGeo(a, b, r1, r2) {
  var va = new T.Vector3(a[0], a[1], a[2]);
  var vb = new T.Vector3(b[0], b[1], b[2]);
  var dir = new T.Vector3().subVectors(vb, va);
  var len = Math.max(0.03, dir.length());
  var g = new T.CylinderGeometry(r2, r1, len, 6);
  var q = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), dir.clone().normalize());
  return {
    geo: g,
    m: new T.Matrix4().compose(va.clone().add(vb).multiplyScalar(0.5), q, new T.Vector3(1, 1, 1))
  };
}

/* 자세 — [왼손, 오른손, 왼팔꿈치, 오른팔꿈치] (발밑 원점, 정면 +z) */
var POSES = {
  vln: [[0.33, 1.03, 0.22], [-0.06, 1.05, 0.28], [0.32, 0.84, 0.02], [-0.27, 0.82, 0.14]],
  cello: [[0.11, 1.0, 0.35], [-0.13, 0.92, 0.34], [0.29, 0.8, 0.08], [-0.3, 0.78, 0.12]],
  wind: [[0.04, 1.07, 0.31], [-0.03, 1.04, 0.32], [0.26, 0.83, 0.1], [-0.26, 0.81, 0.1]],
  perc: [[0.41, 0.98, 0.38], [-0.41, 0.98, 0.38], [0.31, 0.79, 0.12], [-0.31, 0.79, 0.12]]
};

/* 연주자 — 연주복 상체 · 어깨 · 양팔 · 머리 (자세별 인스턴스) */
function playerSet(kind) {
  var key = 'player_' + kind;
  if (GEO[key]) return GEO[key];
  var black = [], skin = [];
  black.push({ geo: new T.BoxGeometry(0.4, 0.18, 0.34), m: M(0, 0.5, 0.04) });          /* 허벅지 */
  black.push({ geo: new T.CylinderGeometry(0.155, 0.22, 0.56, 8), m: M(0, 0.78, 0) });   /* 상체 */
  black.push({ geo: new T.BoxGeometry(0.44, 0.14, 0.23), m: M(0, 0.99, 0) });            /* 어깨 */
  black.push({ geo: new T.BoxGeometry(0.14, 0.3, 0.02), m: M(0, 0.85, 0.185) });         /* 연주복 깃 */
  skin.push({ geo: new T.CylinderGeometry(0.048, 0.055, 0.09, 6), m: M(0, 1.07, 0) });   /* 목 */
  skin.push({ geo: new T.SphereGeometry(0.105, 9, 7), m: M(0, 1.16, 0.008) });           /* 머리 */
  black.push({ geo: new T.SphereGeometry(0.108, 9, 7, 0, Math.PI * 2, 0, Math.PI * 0.6), m: M(0, 1.17, 0.004) }); /* 머리카락 */
  var pose = POSES[kind] || POSES.vln;
  var sh = [[0.19, 1.0, 0], [-0.19, 1.0, 0]];
  for (var i = 0; i < 2; i++) {
    var hand = pose[i], elb = pose[i + 2];
    black.push(limbGeo(sh[i], elb, 0.06, 0.045));
    black.push(limbGeo(elb, hand, 0.045, 0.037));
    skin.push({ geo: new T.SphereGeometry(0.047, 6, 5), m: M(hand[0], hand[1], hand[2]) });
  }
  GEO[key] = setOf({ black: black, skin: skin });
  return GEO[key];
}

/* ------------------------------------------------------- 클래식 극장 의자 */
function chairGeos() {
  if (GEO.chair) return GEO.chair;
  var velvet = mergeGeos([
    { geo: new T.BoxGeometry(0.5, 0.1, 0.46), m: M(0, 0.45, 0) },
    { geo: new T.BoxGeometry(0.48, 0.44, 0.085), m: M(0, 0.71, -0.2, -0.09, 0, 0) }
  ]);
  var wood = mergeGeos([
    { geo: new T.BoxGeometry(0.52, 0.48, 0.05), m: M(0, 0.72, -0.248, -0.09, 0, 0) },
    { geo: new T.BoxGeometry(0.05, 0.44, 0.42), m: M(-0.25, 0.22, 0.0) },
    { geo: new T.BoxGeometry(0.05, 0.44, 0.42), m: M(0.25, 0.22, 0.0) },
    { geo: new T.BoxGeometry(0.5, 0.06, 0.42), m: M(0, 0.4, 0) }
  ]);
  var gold = mergeGeos([
    { geo: new T.BoxGeometry(0.052, 0.05, 0.4), m: M(-0.275, 0.62, -0.02) },
    { geo: new T.BoxGeometry(0.052, 0.05, 0.4), m: M(0.275, 0.62, -0.02) },
    { geo: new T.BoxGeometry(0.04, 0.2, 0.04), m: M(-0.275, 0.52, 0.16) },
    { geo: new T.BoxGeometry(0.04, 0.2, 0.04), m: M(0.275, 0.52, 0.16) },
    { geo: new T.BoxGeometry(0.5, 0.032, 0.022), m: M(0, 0.955, -0.285, -0.09, 0, 0) }
  ]);
  GEO.chair = { velvet: sharedGeo(velvet), wood: sharedGeo(wood), gold: sharedGeo(gold) };
  return GEO.chair;
}

/* --------------------------------------------------------------- 객석 */
function seats(ctx, pts, opt) {
  opt = opt || {};
  if (opt.clear) {
    var keep = [];
    for (var q = 0; q < pts.length; q++) {
      var pp = pts[q], ok = true;
      for (var ci = 0; ci < opt.clear.length; ci++) {
        var cx = opt.clear[ci][0], cz = opt.clear[ci][1];
        var rr = opt.clear[ci][2] || 1.9;
        var ddx = pp.x - cx, ddz = pp.z - cz;
        if (ddx * ddx + ddz * ddz < rr * rr) { ok = false; break; }
      }
      if (ok) keep.push(pp);
    }
    pts = keep;
  }
  if (!ctx.chairs) ctx.chairs = [];
  if (!ctx.audHeads) ctx.audHeads = [];
  if (!ctx.audBodies) ctx.audBodies = [];
  for (var i = 0; i < pts.length; i++) {
    var p = pts[i], ry = p.ry || 0;
    ctx.chairs.push({ x: p.x, y: p.y, z: p.z, ry: ry });
    if (Math.random() < (opt.fill === undefined ? 0.66 : opt.fill)) {
      ctx.audHeads.push({ p: [p.x, p.y + 1.14, p.z], r: [0, ry, 0] });
      ctx.audBodies.push({ p: [p.x, p.y + 0.95, p.z], r: [0, ry, 0] });
    }
  }
}

/* 좌석 인스턴스는 홀을 다 지은 뒤 한 번에 (재질별 1 드로우콜) */
function flushSeats(ctx) {
  var g = chairGeos(), m = ctx.mats;
  if (ctx.chairs && ctx.chairs.length) {
    var list = [];
    for (var i = 0; i < ctx.chairs.length; i++) {
      var c = ctx.chairs[i];
      list.push({ p: [c.x, c.y, c.z], r: [0, c.ry || 0, 0] });
    }
    var seatMesh = inst(g.velvet, m.velvet, list);
    ctx.root.add(seatMesh);
    ctx.root.add(inst(g.wood, m.chairWood, list));
    ctx.root.add(inst(g.gold, m.gold, list));
    ctx.seatMesh = seatMesh;
  }
  if (ctx.audHeads && ctx.audHeads.length) {
    ctx.audMeshes = [];
    var hm = inst(new T.SphereGeometry(0.105, 6, 5), m.heads, ctx.audHeads);
    var bm = inst(new T.BoxGeometry(0.42, 0.28, 0.24), m.heads, ctx.audBodies);
    ctx.root.add(hm); ctx.root.add(bm);
    ctx.audMeshes.push(hm, bm);
  }
}

/* ------------------------------------------------------------- 오케스트라 */
function orchestra(ctx, o) {
  var m = ctx.mats, y = o.y === undefined ? 1.6 : o.y, z = o.z || 0;
  var half = o.half || Math.min(o.spread || 9, 8);
  var gap = o.rowGap || 1.05;
  var zc = z + (o.depth === undefined ? 2.4 : o.depth);
  var stands = [], sheets = [], lamps = [], poles = [];
  var P = { vln: [], cello: [], wind: [], perc: [] };
  var B = { vln: [], cello: [], bow: [], harp: [], piano: [], timp: [], brass: [], horn: [], flute: [], oboe: [], clarinet: [], bassoon: [], drum: [], stick: [] };
  if (!ctx.chairs) ctx.chairs = [];
  if (!ctx.musicians) ctx.musicians = [];

  /* 연주자 한 명 — 몸·악기·활·스틱이 같은 그룹으로 함께 움직이도록 기록 */
  function musician(x, zz, chair, pose) {
    var kind = pose || 'vln';
    var ms = {
      x: x, y: y, z: zz, kind: kind,
      ph: (kind === 'vln' ? 0 : kind === 'cello' ? 1.15 : kind === 'wind' ? 2.3 : 0.72) + (ctx.musicians.length % 7) * 0.04,
      bp: 0, sx: 0, sy: 0, sz: 0
    };
    ctx.musicians.push(ms);
    P[kind].push({ p: [x, y, zz], r: [0, 0, 0], s: [1, 1, 1], a: { t: 'body', ms: ms } });
    if (chair !== false) ctx.chairs.push({ x: x, y: y, z: zz, ry: 0, player: true });
    var sz = zz + 0.46;
    stands.push({ p: [x, y + 0.9, sz], r: [0.25, 0, 0] });
    sheets.push({ p: [x, y + 0.87, sz - 0.055], r: [0.25, 0, 0] });
    lamps.push({ p: [x, y + 1.2, sz + 0.01] });
    poles.push({ p: [x, y + 0.44, sz] });
    return ms;
  }
  function add(kind, x, zz, opt, ms) {
    opt = opt || {};
    var sc = opt.s === undefined ? 1 : opt.s;
    var item = {
      p: [x + (opt.dx || 0), y + (opt.y || 0), zz + (opt.dz || 0)],
      r: opt.r || [0, 0, 0],
      s: [sc, sc, sc]
    };
    if (ms) item.a = { t: 'inst', k: kind, ms: ms };
    B[kind].push(item);
    return item;
  }
  function line(kind, x0, x1, n, row, opt, chair) {
    for (var i = 0; i < n; i++) {
      var t = n > 1 ? i / (n - 1) : 0.5;
      var x = (x0 + (x1 - x0) * t) * half;
      var zz = zc - (1.3 + row * gap);
      var ms = musician(x, zz, chair, kind === 'cello' ? 'cello' : 'vln');
      if (kind) add(kind, x, zz, opt, ms);
      if (kind === 'vln') B.bow.push({ p: [x + 0.09, y + 1.02, zz + 0.27], r: [0.06, 0.05, 0.22], s: [1, 1, 1], a: { t: 'bow', k: 'vln', ms: ms } });
      else if (kind === 'cello') B.bow.push({ p: [x + 0.1, y + 0.74, zz + 0.24], r: [0.05, 0.1, 0.14], s: [0.95, 0.95, 0.95], a: { t: 'bow', k: 'cello', ms: ms } });
    }
  }
  function addSticks(ms) {
    [[0.41, -1], [-0.41, 1]].forEach(function (h) {
      B.stick.push({
        p: [ms.x + h[0], ms.y + 0.98, ms.z + 0.38], r: [0.22, 0, h[1] * 0.14], s: [1, 1, 1],
        a: { t: 'stick', ms: ms, side: h[1] }
      });
    });
  }

  var cols = Math.max(8, Math.round(half * 1.15));
  var V = { y: 1.0, dz: 0.2, r: [-0.16, 0.22, -1.12], s: 1.45 };
  var CE = { y: 0.7, dz: 0.14, r: [0.06, 0.16, 0.03], s: 0.78 };
  /* 현악 — 1바이올린 · 첼로가 앞줄, 2바이올린 · 비올라가 다음 줄 */
  line('vln', -0.98, -0.14, cols, 0, V);
  line('cello', 0.15, 0.96, cols - 1, 0, CE);
  line('vln', -0.96, -0.14, cols, 1, V);
  line('cello', 0.17, 0.94, cols - 2, 1, CE);
  line('vln', -0.94, -0.16, cols, 2, V);
  line('vln', 0.19, 0.94, cols - 2, 2, { y: 1.0, dz: 0.2, r: [-0.16, 0.2, -1.1], s: 1.5 });
  /* 바깥쪽 현악 한 줄 더 (무대 폭 채우기) */
  line('vln', -0.99, -0.2, cols - 1, 3, { y: 1.0, dz: 0.2, r: [-0.16, 0.22, -1.12], s: 1.3 });
  /* 더블베이스 — 오른쪽 뒤, 서서 연주 */
  line('cello', 0.55, 0.95, 4, 3, { y: 0.98, dz: 0.14, r: [0.06, 0.28, 0.02], s: 1.25 }, false);

  /* 목관 — 중앙 뒤 */
  var winds = ['flute', 'oboe', 'clarinet', 'bassoon', 'flute', 'clarinet'];
  var wz = zc - (1.3 + 4 * gap);
  for (var wi = 0; wi < winds.length; wi++) {
    var wx = (-0.36 + (0.72 * wi) / (winds.length - 1)) * half;
    var msw = musician(wx, wz, true, 'wind');
    add(winds[wi], wx, wz, { y: 0.95, dz: 0.24, r: [-1.05, 0.15, 0.04] }, msw);
  }
  /* 금관 — 목관 뒤 */
  var bz = zc - (1.3 + 5 * gap);
  for (var bi = 0; bi < 9; bi++) {
    var bx2 = (-0.7 + (1.4 * bi) / 8) * half;
    var msb = musician(bx2, bz, true, 'wind');
    if (bi >= 5) add('brass', bx2, bz, { y: 1.02, dz: 0.24, r: [-0.55, 0.1, -0.2] }, msb);
    else add('horn', bx2, bz, { y: 1.0, dz: 0.12, r: [-0.35, 3.05, 0.12] }, msb);
  }

  /* 하프 — 왼쪽 */
  add('harp', -half * 0.99, zc - (1.3 + 2.2 * gap), { y: 0, dz: 0, r: [0, 0.5, 0] });
  if (half > 7) add('harp', -half * 0.99, zc - (1.3 + 3.6 * gap), { y: 0, dz: 0, r: [0, 0.45, 0] });

  /* 팀파니 — 왼쪽 뒤 */
  for (var ti = 0; ti < 4; ti++) {
    add('timp', -half * (0.72 - ti * 0.075), zc - (1.3 + (5.2 + (ti % 2) * 0.7) * gap),
      { y: 0, dz: 0, r: [0, 0, 0], s: 0.92 + (ti % 2) * 0.14 });
  }
  /* 큰북 · 심벌즈 — 오른쪽 뒤 */
  add('drum', half * 0.74, zc - (1.3 + 5.2 * gap), { y: 0, dz: 0, r: [0, 0.4, 0] });
  /* 팀파니스트 · 타악기 연주자 (+ 움직이는 스틱) */
  var msT = musician(-half * 0.6, zc - (1.3 + 5.2 * gap), true, 'perc');
  var msD = musician(half * 0.58, zc - (1.3 + 4.4 * gap), true, 'perc');
  addSticks(msT); addSticks(msD);

  /* 피아노 — 지휘자 왼쪽 */
  if (o.piano !== false) {
    B.piano.push({ p: [-half * 0.63, y, zc + 0.7], r: [0, -0.5, 0], s: [1, 1, 1] });
  }

  /* 연주자 · 악보대 */
  if (P.vln.length || P.cello.length || P.wind.length || P.perc.length) {
    addInstSet(ctx, playerSet('vln'), P.vln);
    addInstSet(ctx, playerSet('cello'), P.cello);
    addInstSet(ctx, playerSet('wind'), P.wind);
    addInstSet(ctx, playerSet('perc'), P.perc);
    ctx.root.add(inst(new T.BoxGeometry(0.44, 0.34, 0.028), m.standBoard, stands));
    ctx.root.add(inst(new T.BoxGeometry(0.24, 0.17, 0.006), m.sheetDim, sheets));
    ctx.root.add(inst(new T.CylinderGeometry(0.018, 0.022, 0.86, 5), m.metal, poles));
    var lampMat = new T.MeshBasicMaterial({
      map: gradTex('rgba(255,232,190,0.95)', 'rgba(255,176,96,0.25)'),
      transparent: true, blending: T.AdditiveBlending, depthWrite: false, opacity: 0.4
    });
    ctx.root.add(inst(new T.PlaneGeometry(0.17, 0.17), lampMat, lamps));
    ctx.standLamp = lampMat;
  }

  addInstSet(ctx, vlnSet(), B.vln);
  addInstSet(ctx, celloSet(), B.cello);
  addInstSet(ctx, bowSet(), B.bow);
  addInstSet(ctx, harpSet(), B.harp);
  addInstSet(ctx, pianoSet(), B.piano);
  addInstSet(ctx, timpSet(), B.timp);
  addInstSet(ctx, brassSet(), B.brass);
  addInstSet(ctx, hornSet(), B.horn);
  addInstSet(ctx, windSet('flute'), B.flute);
  addInstSet(ctx, windSet('oboe'), B.oboe);
  addInstSet(ctx, windSet('clarinet'), B.clarinet);
  addInstSet(ctx, windSet('bassoon'), B.bassoon);
  addInstSet(ctx, drumSet(), B.drum);
  addInstSet(ctx, stickSet(), B.stick);

  /* 지휘자 포디움 */
  dais(ctx, y, zc);

  /* 오케스트라를 부드럽게 훑는 보조 조명 (그림자 없음) */
  spot(ctx, [0, y + 7.2, zc - 0.4], [0, y + 0.8, zc - 2.4], 0.4, 1.0);

  /* 무대 바닥 조명 웅덩이 — 연주 중 더 밝게 */
  var poolMat = m.glow.clone();
  poolMat.opacity = 0.55;
  var pool = new T.Mesh(new T.PlaneGeometry(half * 2.4, half * 1.7), poolMat);
  pool.rotation.x = -Math.PI / 2;
  pool.position.set(0, y + 0.04, zc - 1.4);
  ctx.root.add(pool);
  if (!ctx.poolMats) ctx.poolMats = [];
  ctx.poolMats.push({ mat: poolMat, base: 0.55 });

  /* 무대 위 공기감 */
  stageDust(ctx, y, zc - 1.6, half * 2.1, half * 1.9, 5.2);
}

/* ------------------------------------------------------- 지휘자 포디움 */
function dais(ctx, y, zc) {
  var m = ctx.mats;
  var base = new T.Mesh(new T.CylinderGeometry(1.42, 1.5, 0.2, 26), m.woodDark);
  base.position.set(0, y + 0.1, zc); ctx.root.add(base);
  var top = new T.Mesh(new T.CylinderGeometry(1.18, 1.18, 0.2, 26), m.wood);
  top.position.set(0, y + 0.3, zc); ctx.root.add(top);
  var carpet = new T.Mesh(new T.CircleGeometry(1.06, 26), m.carpet);
  carpet.rotation.x = -Math.PI / 2; carpet.position.set(0, y + 0.405, zc); ctx.root.add(carpet);
  var ring = new T.Mesh(new T.TorusGeometry(1.19, 0.028, 5, 30), m.gold);
  ring.rotation.x = Math.PI / 2; ring.position.set(0, y + 0.4, zc); ctx.root.add(ring);

  /* 난간 — 지휘자 뒤(객석 쪽) */
  sBox(ctx, 2.1, 0.045, 0.045, m.brass, 0, y + 0.94, zc + 1.14);
  sBox(ctx, 0.045, 0.045, 0.66, m.brass, -1.05, y + 0.94, zc + 0.82, 0.5, 0, 0);
  sBox(ctx, 0.045, 0.045, 0.66, m.brass, 1.05, y + 0.94, zc + 0.82, -0.5, 0, 0);
  for (var i = 0; i < 5; i++) {
    var px = -1.05 + i * 0.525;
    sCyl(ctx, 0.015, 0.015, 0.58, 5, m.brass, px, y + 0.66, zc + 1.14);
  }
  sCyl(ctx, 0.016, 0.016, 0.66, 5, m.brass, -1.13, y + 0.72, zc + 0.9);
  sCyl(ctx, 0.016, 0.016, 0.66, 5, m.brass, 1.13, y + 0.72, zc + 0.9);

  /* 악보대 + 개별 조명 */
  var desk = new T.Mesh(new T.BoxGeometry(0.62, 0.42, 0.03), m.standBoard);
  desk.position.set(0.1, y + 1.2, zc - 0.62); desk.rotation.x = -0.35; ctx.root.add(desk);
  var paper = new T.Mesh(new T.BoxGeometry(0.44, 0.3, 0.008), m.sheetDim);
  paper.position.set(0.1, y + 1.205, zc - 0.6); paper.rotation.x = -0.35; ctx.root.add(paper);
  var pole = new T.Mesh(new T.CylinderGeometry(0.022, 0.022, 0.85, 6), m.brass);
  pole.position.set(0.1, y + 0.82, zc - 0.6); ctx.root.add(pole);
  var lampMat = new T.MeshBasicMaterial({
    map: gradTex('rgba(255,238,205,0.95)', 'rgba(255,190,120,0.2)'),
    transparent: true, blending: T.AdditiveBlending, depthWrite: false, opacity: 0.75
  });
  var lamp = new T.Mesh(new T.PlaneGeometry(0.34, 0.34), lampMat);
  lamp.position.set(0.1, y + 1.34, zc - 0.5); ctx.root.add(lamp);
  ctx.daisLamp = lampMat;

  /* 지휘자 — 상체·머리·양팔을 허리 축 그룹(condBody)으로 묶어 지휘 동작에 맞춰 흔들림 */
  var cond = new T.Group();
  cond.position.set(0, y + 0.41, zc);
  ctx.root.add(cond);
  ctx.condBody = cond;
  function part(geo, mat, px, py, pz) {
    var mesh = new T.Mesh(geo, mat);
    mesh.position.set(px, py, pz);
    cond.add(mesh);
    return mesh;
  }
  part(new T.CylinderGeometry(0.14, 0.19, 0.62, 8), m.black, 0, 0.31, 0);
  part(new T.BoxGeometry(0.13, 0.3, 0.03), m.sheet, 0, 0.41, -0.16);
  part(new T.SphereGeometry(0.115, 10, 8), m.skin, 0, 0.69, 0);
  part(new T.SphereGeometry(0.117, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), m.black, 0, 0.70, 0);
  var legL = new T.Mesh(new T.CylinderGeometry(0.06, 0.055, 0.42, 6), m.black);
  legL.position.set(-0.08, y + 0.21, zc); ctx.root.add(legL);
  var legR = new T.Mesh(new T.CylinderGeometry(0.06, 0.055, 0.42, 6), m.black);
  legR.position.set(0.08, y + 0.21, zc); ctx.root.add(legR);
  function armGroup(sh, hand, r1, r2) {
    var g = new T.Group();
    g.position.set(sh[0], sh[1], sh[2]);
    var d = [hand[0] - sh[0], hand[1] - sh[1], hand[2] - sh[2]];
    var limb = limbGeo([0, 0, 0], d, r1, r2);
    var mesh = new T.Mesh(limb.geo, m.black);
    mesh.applyMatrix4(limb.m);
    g.add(mesh);
    var handMesh = new T.Mesh(new T.SphereGeometry(0.047, 6, 5), m.skin);
    handMesh.position.set(d[0], d[1], d[2]);
    g.add(handMesh);
    cond.add(g);
    return { g: g, hand: d };
  }
  var armL = armGroup([-0.19, 0.59, 0], [-0.34, 0.75, -0.3], 0.055, 0.04);
  var armR = armGroup([0.19, 0.59, 0], [0.33, 0.77, -0.32], 0.055, 0.04);
  ctx.condArmL = armL.g;
  ctx.condArmR = armR.g;

  /* 지휘봉 — 오른손에 붙어 손잡이를 축으로 흔들림 */
  var bgeo = new T.CylinderGeometry(0.007, 0.009, 0.46, 5);
  bgeo.translate(0, 0.23, 0);
  var baton = new T.Mesh(bgeo, m.standLight);
  baton.position.set(armR.hand[0], armR.hand[1], armR.hand[2]);
  baton.rotation.z = -0.75;
  armR.g.add(baton);
  ctx.baton = baton;
  ctx.batonBaseZ = -0.75;
}

/* 무대 위 먼지 · 공기 입자 */
function stageDust(ctx, y, cz, w, d, hgt) {
  var n = 460;
  var pos = new Float32Array(n * 3);
  for (var i = 0; i < n; i++) {
    pos[i * 3] = (Math.random() - 0.5) * w;
    pos[i * 3 + 1] = y + Math.random() * hgt;
    pos[i * 3 + 2] = cz + (Math.random() - 0.5) * d;
  }
  var g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(pos, 3));
  var mat = new T.PointsMaterial({
    size: 0.06, map: gradTex('rgba(255,240,214,0.9)', 'rgba(255,198,140,0.2)'),
    transparent: true, depthWrite: false, blending: T.AdditiveBlending,
    opacity: 0.18, sizeAttenuation: true
  });
  var pts = new T.Points(g, mat);
  pts.frustumCulled = false;
  ctx.root.add(pts);
  ctx.dust = pts;
  ctx.dustBase = [y, cz];
}

/* 단차 안전등 (계단 옆 은은한 불빛) */
function stepLights(ctx, list) {
  if (!list || !list.length) return;
  ctx.root.add(inst(new T.BoxGeometry(0.085, 0.04, 0.15), ctx.mats.safety, list));
}

function beam(ctx, from, to, rTop, rBot, color, base) {
  var v0 = new T.Vector3(from[0], from[1], from[2]);
  var v1 = new T.Vector3(to[0], to[1], to[2]);
  var dir = new T.Vector3().subVectors(v1, v0);
  var len = dir.length();
  var geo = new T.CylinderGeometry(rTop, rBot, len, 14, 1, true);
  var mat = new T.MeshBasicMaterial({
    color: color || 0xffdca8, transparent: true, opacity: base || 0.06,
    blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide
  });
  var mesh = new T.Mesh(geo, mat);
  mesh.position.copy(v0).add(v1).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), dir.normalize());
  ctx.root.add(mesh);
  ctx.beams.push({ mat: mat, base: base || 0.06 });
  return mesh;
}

function spot(ctx, pos, target, intensity, angle, shadow) {
  var s = new T.SpotLight(0xffe2b4, intensity, 70, angle || 0.6, 0.6, 1.3);
  s.position.set(pos[0], pos[1], pos[2]);
  s.target.position.set(target[0], target[1], target[2]);
  ctx.root.add(s); ctx.root.add(s.target);
  s.userData.base = intensity;
  if (shadow) {
    s.castShadow = true;
    s.shadow.mapSize.set(1024, 1024);
    s.shadow.bias = -0.0015;
    s.shadow.camera.far = 60;
  }
  ctx.stage.push(s);
  return s;
}

function houseLight(ctx, pos, intensity, dist, color) {
  var l = new T.PointLight(color || 0xffd9a8, intensity, dist || 30, 2);
  l.position.set(pos[0], pos[1], pos[2]);
  l.userData.base = intensity;
  ctx.root.add(l); ctx.house.push(l);
  return l;
}

function chandelier(ctx, x, y, z, r) {
  var m = ctx.mats;
  var ring = new T.Mesh(new T.TorusGeometry(r, 0.07, 6, 26), m.gold);
  ring.rotation.x = Math.PI / 2; ring.position.set(x, y, z); ctx.root.add(ring);
  var ring2 = new T.Mesh(new T.TorusGeometry(r * 0.55, 0.05, 5, 20), m.gold);
  ring2.rotation.x = Math.PI / 2; ring2.position.set(x, y + 0.35, z); ctx.root.add(ring2);
  var mat = new T.MeshStandardMaterial({
    color: 0xffeecd, emissive: 0xffd79a, emissiveIntensity: 1.25, roughness: 0.25, metalness: 0.1
  });
  ctx.glowMats.push(mat);
  var core = new T.Mesh(new T.OctahedronGeometry(r * 0.5, 0), mat);
  core.position.set(x, y, z); ctx.root.add(core);
  var drops = [];
  for (var i = 0; i < 12; i++) {
    var a = i / 12 * Math.PI * 2;
    drops.push({ p: [x + Math.cos(a) * r, y + 0.2, z + Math.sin(a) * r] });
  }
  ctx.root.add(inst(new T.SphereGeometry(0.1, 6, 5), mat, drops));
  cyl(ctx, 0.03, 0.03, 1.6, 4, m.gold, x, y + 2.0, z);
  houseLight(ctx, [x, y - 0.4, z], 1.0, 34, 0xffd7a0);
}

function organ(ctx, w, hh, y, z) {
  var m = ctx.mats;
  bx(ctx, w + 1.4, hh + 1.2, 1.0, m.woodDark, 0, y + hh / 2, z - 0.4);
  bx(ctx, w + 1.8, 0.35, 1.4, m.gold, 0, y + hh + 0.55, z - 0.2);
  var pipes = [], n = Math.round(w / 0.46);
  for (var r = 0; r < 2; r++) {
    for (var i = 0; i < n; i++) {
      var x = -w / 2 + (i + 0.5) * (w / n);
      var hgt = hh * (0.42 + 0.52 * Math.abs(Math.sin(i * 0.62 + r * 1.4)));
      pipes.push({ p: [x, y + hgt / 2, z + 0.05 + r * 0.42], s: [1, hgt, 1] });
    }
  }
  ctx.root.add(inst(new T.CylinderGeometry(0.1, 0.12, 1, 7), m.brass, pipes));
  houseLight(ctx, [0, y + hh * 0.6, z + 1.6], 0.9, 16, 0xffd9a8);
}

function arch(ctx, w, hh, z, tube, mat) {
  var half = new T.Mesh(new T.TorusGeometry(w / 2, tube, 8, 26, Math.PI), mat);
  half.position.set(0, hh, z); half.scale.set(1, 0.46, 1); ctx.root.add(half);
  bx(ctx, tube * 2, hh, tube * 2, mat, -w / 2, hh / 2, z);
  bx(ctx, tube * 2, hh, tube * 2, mat, w / 2, hh / 2, z);
}

/* --------------------------------------------------------- 공통 장식 헬퍼 */
/* 보(beam) 형태 막대 하나를 정적 배치에 추가 */
function sBar(ctx, a, b, r, mat) {
  var lb = limbGeo(a, b, r, r);
  sAdd(ctx, lb.geo, mat, lb.m);
}
/* 원호를 따라 이어지는 둥근 난간 */
function sArcBar(ctx, radius, y, a0, a1, thick, mat, segs) {
  segs = segs || Math.max(6, Math.round((a1 - a0) * radius / 1.35));
  var prev = null;
  for (var i = 0; i <= segs; i++) {
    var a = a0 + (a1 - a0) * i / segs;
    var pt = [Math.sin(a) * radius, y, Math.cos(a) * radius];
    if (prev) sBar(ctx, prev, pt, thick, mat);
    prev = pt;
  }
}
/* 천장 돛(sail) 반사판 — 한쪽이 좁은 삼각형으로 휘어진 얇은 패널 */
function sailGeo() {
  if (GEO.sail) return GEO.sail;
  var su = 8, sv = 6, pos = [], idx = [], uv = [], i, j;
  var W = 6.4, D = 5.2, SAG = 0.9;
  for (j = 0; j <= sv; j++) {
    var v = j / sv;
    for (i = 0; i <= su; i++) {
      var u = i / su;
      var taper = 0.2 + 0.8 * v;
      pos.push((u - 0.5) * W * taper, -SAG * Math.sin(Math.PI * u) * Math.sin(Math.PI * v) + 0.25 * v * v * (u - 0.5), (v - 0.42) * D);
      uv.push(u, v);
    }
  }
  for (j = 0; j < sv; j++) {
    for (i = 0; i < su; i++) {
      var a = j * (su + 1) + i, b2 = a + 1, c = a + su + 1, d = c + 1;
      idx.push(a, c, b2, b2, c, d);
    }
  }
  var g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  GEO.sail = sharedGeo(g);
  return g;
}
/* 황금빛 음향 돛 반사판 — 천장 아래 매달림 */
function acousticSails(ctx, o) {
  var R = 33, rnd = seeded(o.seed || 7711);
  var cols = [0xd6ab74, 0xc69a62, 0xe0bc88];
  function ceilAt(r) { return 13.8 + (1 - (r - 1.6) / (R - 1.6)) * 7.4; }
  var lists = [[], [], []];
  var n = o.n || 14;
  for (var i = 0; i < n; i++) {
    var rr = 3 + Math.sqrt(rnd()) * (o.rMax || 23);
    var a = rnd() * Math.PI * 2;
    var x = Math.sin(a) * rr, z = Math.cos(a) * rr;
    var y = ceilAt(rr) - 1.1 - rnd() * 0.9;
    var sc = 0.82 + rnd() * 0.62;
    lists[i % 3].push({
      p: [x, y, z],
      r: [0.05 + (rnd() - 0.5) * 0.32, a + (rnd() - 0.5) * 1.4, (rnd() - 0.5) * 0.28],
      s: [sc, sc, sc]
    });
  }
  var geo = sailGeo();
  for (var k = 0; k < 3; k++) {
    if (!lists[k].length) continue;
    var mat = new T.MeshStandardMaterial({
      color: cols[k], roughness: 0.72, metalness: 0.08, side: T.DoubleSide,
      emissive: 0x3c2a14, emissiveIntensity: 0.35, envMapIntensity: 0.7
    });
    ctx.root.add(inst(geo, mat, lists[k]));
  }
}
/* 하얀 원통형 펜던트 조명 — 천장에서 서로 다른 높이로 내려오는 긴 조명 */
function pendantLights(ctx, o) {
  var m = ctx.mats, n = o.n || 110, R = 33;
  var rnd = seeded(o.seed || 4242);
  var list = [], glow = [], cables = [];
  function ceilAt(r) { return 13.8 + (1 - (r - 1.6) / (R - 1.6)) * 7.4; }
  for (var i = 0; i < n; i++) {
    var rr = Math.sqrt(rnd() * (o.rMax * o.rMax - o.rMin * o.rMin) + o.rMin * o.rMin);
    var a = rnd() * Math.PI * 2;
    var x = Math.sin(a) * rr, z = Math.cos(a) * rr;
    var top = ceilAt(rr);
    var hh = 0.78 + rnd() * 0.5;
    var bot = Math.min(top - 1.8, 9.4 + rnd() * 3.4 - rr * 0.035);
    list.push({ p: [x, bot + hh / 2, z], s: [1, hh, 1] });
    glow.push({ p: [x, bot - 0.004, z], r: [Math.PI / 2, 0, 0] });
    cables.push(x, top, z, x, bot + hh, z);
  }
  ctx.glowMats.push(m.lampWhite);
  ctx.root.add(inst(new T.CylinderGeometry(0.155, 0.175, 1, 12, 1, true), m.lampWhite, list));
  var capMat = new T.MeshStandardMaterial({ color: 0xfff8ea, emissive: 0xffedc8, emissiveIntensity: 1.35, roughness: 0.5 });
  ctx.glowMats.push(capMat);
  ctx.root.add(inst(new T.CircleGeometry(0.15, 12), capMat, glow));
  var cg = new T.BufferGeometry();
  cg.setAttribute('position', new T.Float32BufferAttribute(cables, 3));
  var lines = new T.LineSegments(cg, new T.LineBasicMaterial({ color: 0x8d8472, transparent: true, opacity: 0.4 }));
  lines.frustumCulled = false;
  ctx.root.add(lines);
}
/* 천장 매립 다운라이트 — 별빛처럼 촘촘한 작은 조명 */
function ceilingDots(ctx, o) {
  var R = 33, rnd = seeded(o.seed || 1337);
  var list = [];
  function ceilAt(r) { return 13.8 + (1 - (r - 1.6) / (R - 1.6)) * 7.4; }
  for (var i = 0; i < (o.n || 170); i++) {
    var rr = Math.sqrt(rnd()) * 32;
    var a = rnd() * Math.PI * 2;
    list.push({ p: [Math.sin(a) * rr, ceilAt(rr) - 0.1, Math.cos(a) * rr] });
  }
  var mat = new T.MeshStandardMaterial({ color: 0xfff4dc, emissive: 0xffe4b6, emissiveIntensity: 1.5, roughness: 0.4 });
  ctx.glowMats.push(mat);
  ctx.root.add(inst(new T.SphereGeometry(0.075, 6, 5), mat, list));
}

/* ============================================================
   연주 모션 — 재생 상태(PLAYING) · 미리보기 토글에 따라
   현악 보잉 / 관악 호흡 / 타악 스틱 / 지휘자 박자에 맞춘 동작
   ============================================================ */
var TWO_PI = Math.PI * 2;
var COND4 = [[0.0, 0.16], [0.17, 0.02], [-0.17, 0.04], [0.03, 0.22]];
var COND3 = [[0.0, 0.18], [0.18, 0.03], [-0.16, 0.10]];
var _mv = new T.Vector3(), _mq = new T.Quaternion(), _mq2 = new T.Quaternion(), _me = new T.Euler(), _mm = new T.Matrix4(), _msc = new T.Vector3();

function tempoFor(v) {
  var t = v && v.title ? v.title : '';
  if (/샤콘|Chaconne/i.test(t)) return { bpm: 58, meter: 3 };
  if (/골드베르크|Goldberg/i.test(t)) return { bpm: 70, meter: 3 };
  if (/브란덴부르크|Brandenburg/i.test(t)) return { bpm: 112, meter: 4 };
  if (/쇼스타코비치|Shostakovich/i.test(t)) return { bpm: 102, meter: 4 };
  if (/바그너|Wagner|탄호이저|네덜란드인|라인의 황금|반지/i.test(t)) return { bpm: 84, meter: 4 };
  if (/말러|Mahler/i.test(t)) return { bpm: 76, meter: 4 };
  if (/브루크너|Bruckner/i.test(t)) return { bpm: 74, meter: 4 };
  if (/차이콥스키|Tchaikovsky/i.test(t)) return { bpm: 88, meter: 4 };
  if (/림스키|Scheherazade|셰에라자드/i.test(t)) return { bpm: 96, meter: 4 };
  if (/Adagio|Largo|Lento|Grave/i.test(t)) return { bpm: 56, meter: 4 };
  if (/Allegro|Presto|Vivace/i.test(t)) return { bpm: 128, meter: 4 };
  return { bpm: 92, meter: 4 };
}

function msSway(ms, amp) {
  var bp = MOTION.beat * TWO_PI + ms.ph;
  ms.bp = bp;
  var x, y, z;
  if (ms.kind === 'vln') {
    x = 0.020 * Math.sin(bp + 0.4) + 0.010 * Math.sin(bp * 0.5);
    z = 0.042 * Math.sin(bp);
    y = 0.030 * Math.sin(bp * 0.25 + ms.ph * 2);
  } else if (ms.kind === 'cello') {
    x = 0.016 * Math.sin(bp + 0.8);
    z = 0.030 * Math.sin(bp + 0.6);
    y = 0.026 * Math.sin(bp * 0.25 + ms.ph * 2);
  } else if (ms.kind === 'perc') {
    x = 0.020 + 0.030 * Math.sin(bp);
    z = 0.024 * Math.sin(bp * 0.5 + ms.ph);
    y = 0.022 * Math.sin(bp * 0.25);
  } else {
    var w = bp * 0.5;
    x = 0.017 * Math.sin(w + 0.3);
    z = 0.024 * Math.sin(w * 0.5 + ms.ph);
    y = 0.032 * Math.sin(w * 0.33 + ms.ph * 1.4);
  }
  ms.sx = amp * x; ms.sy = amp * y; ms.sz = amp * z;
}

function applyOrchestraMotion(amp) {
  if (!current || !current.motionSets) return;
  var mss = current.musicians || [];
  for (var mi = 0; mi < mss.length; mi++) msSway(mss[mi], amp);
  var sets = current.motionSets;
  for (var si = 0; si < sets.length; si++) {
    var im = sets[si].im, list = sets[si].list;
    for (var i = 0; i < list.length; i++) {
      var it = list[i], a = it.a, ms = a.ms;
      var sx = ms.sx, sy = ms.sy, sz = ms.sz;
      var bp = ms.bp;
      var dx = 0, dy = 0, dz = 0, erx = 0, ery = 0, erz = 0;
      if (a.t === 'bow') {
        if (a.k === 'vln') {
          dx = amp * 0.17 * Math.sin(bp);
          dy = amp * 0.034 * Math.pow(Math.abs(Math.cos(bp)), 4);
          dz = amp * 0.02 * Math.cos(bp);
          erz = amp * 0.10 * Math.cos(bp);
        } else {
          dx = amp * 0.155 * Math.sin(bp);
          dy = amp * 0.024 * Math.pow(Math.abs(Math.cos(bp)), 4);
          dz = amp * 0.032 * Math.cos(bp);
          erz = amp * 0.075 * Math.cos(bp);
        }
      } else if (a.t === 'inst') {
        if (a.k === 'vln') { dy = amp * 0.007 * Math.sin(bp * 2); erx = amp * 0.012 * Math.sin(bp); }
        else if (a.k === 'cello') { erx = amp * 0.008 * Math.sin(bp); }
        else if (a.k === 'horn') { erx = amp * 0.022 * Math.sin(bp * 0.5); dy = amp * 0.008 * Math.sin(bp * 0.5 + 0.4); }
        else if (a.k === 'brass') { dy = amp * 0.012 * Math.pow(0.5 + 0.5 * Math.sin(bp * 0.5), 2); erx = amp * 0.02 * Math.sin(bp * 0.5 + 0.4); }
        else { dy = amp * 0.008 * Math.sin(bp * 0.5 + 0.5); erx = amp * 0.015 * Math.sin(bp * 0.5); } /* 목관 호흡 */
      } else if (a.t === 'stick') {
        var hit = Math.pow(0.5 + 0.5 * Math.sin(ms.bp + (a.side > 0 ? Math.PI : 0)), 5);
        erx = amp * (-0.32 + 0.86 * hit);
      }
      /* 몸 중심(ms) 기준 상대 좌표를 몸 흔들림만큼 회전 */
      _me.set(sx, sy, sz, 'XYZ');
      _mq.setFromEuler(_me);
      var lx = it.p[0] - ms.x, ly = it.p[1] - ms.y, lz = it.p[2] - ms.z;
      _mv.set(lx, ly, lz).applyQuaternion(_mq);
      _mv.x += ms.x + dx; _mv.y += ms.y + dy; _mv.z += ms.z + dz;
      _me.set(it.r[0] + sx + erx, it.r[1] + sy + ery, it.r[2] + sz + erz, 'XYZ');
      _mq2.setFromEuler(_me);
      _msc.set(it.s[0], it.s[1], it.s[2]);
      _mm.compose(_mv, _mq2, _msc);
      im.setMatrixAt(i, _mm);
    }
    im.instanceMatrix.needsUpdate = true;
  }
}

function updateConductor(amp) {
  if (!current || !current.baton) return;
  var b = MOTION.beat, meter = MOTION.meter || 4;
  var u = b - Math.floor(b), bi = Math.floor(b) % meter;
  /* 한 박 안에서: 빠르게 내려찍고(0→1, 앞 18%) 천천히 되돌아오는(1→0) 스트로크 */
  var stroke = u < 0.18 ? Math.sin(Math.PI * 0.5 * (u / 0.18)) : Math.sin(Math.PI * 0.5 * (1 - (u - 0.18) / 0.82));
  var pat = meter === 3 ? COND3 : COND4;
  var cur = pat[bi], nxt = pat[(bi + 1) % meter];
  var bl = u < 0.55 ? 0 : (u - 0.55) / 0.45;
  bl = bl * bl * (3 - 2 * bl);
  var pz = cur[0] + (nxt[0] - cur[0]) * bl;
  var px = cur[1] + (nxt[1] - cur[1]) * bl;
  var slow = Math.sin(MOTION.beat * Math.PI * 2 / (meter * 2));
  var rArm = current.condArmR, lArm = current.condArmL;
  if (rArm) {
    rArm.rotation.x = amp * (px - 0.34 * stroke + 0.02 * slow);
    rArm.rotation.z = amp * (pz + 0.05 * stroke);
  }
  if (lArm) {
    lArm.rotation.x = amp * (0.10 + 0.14 * Math.sin(MOTION.beat * 1.7 + 0.6) + 0.10 * Math.sin(MOTION.beat * 0.61) + 0.12 * stroke * (bi === 0 ? 1 : 0.35));
    lArm.rotation.z = amp * (0.10 * Math.sin(MOTION.beat * 1.13 + 1.1));
  }
  if (current.baton) {
    var bz = current.batonBaseZ === undefined ? -0.75 : current.batonBaseZ;
    current.baton.rotation.z = bz + amp * (0.34 * (stroke - 0.5) + 0.08 * slow);
    current.baton.rotation.x = amp * 0.18 * Math.cos(Math.PI * Math.min(1, u / 0.18));
  }
  if (current.condBody) {
    current.condBody.rotation.x = amp * (0.022 + 0.032 * stroke);
    current.condBody.rotation.z = amp * (0.018 * Math.sin(MOTION.beat * Math.PI * 0.5));
  }
}

function updateOrchestraMotion(dt) {
  var target = (MOTION.playing || MOTION.preview) ? 1 : 0;
  if (target > 0) MOTION.settled = false;
  MOTION.amp += (target - MOTION.amp) * Math.min(1, dt * 2.8);
  if (MOTION.amp < 0.004 && target === 0) {
    if (!MOTION.settled) {
      MOTION.amp = 0;
      applyOrchestraMotion(0);
      updateConductor(0);
      MOTION.settled = true;
    }
    return;
  }
  MOTION.beat += dt * (MOTION.bpm / 60) * (0.4 + 0.6 * MOTION.amp);
  applyOrchestraMotion(MOTION.amp);
  updateConductor(MOTION.amp);
}

/* ------------------------------------------------------------- 홀별 마감 */
function dressBerlin(ctx) {
  var m = ctx.mats, R = 33, lights = [];
  /* 벽면 원목 수직 리브 (뒤쪽 합창석 패널 구역은 비움) + 금장 몰딩 */
  for (var i = 0; i < 36; i++) {
    var a = (i / 36) * Math.PI * 2;
    var x = Math.sin(a) * (R - 0.14), z = Math.cos(a) * (R - 0.14);
    if (z < -R * 0.86) continue;
    sBox(ctx, 0.14, 9.0, 0.08, m.wood, x, 5.6, z, a);
  }
  sTorus(ctx, R - 0.22, 0.05, m.gold, 0, 10.05, 0, Math.PI / 2, 0, 0, Math.PI * 2);
  sTorus(ctx, R - 0.22, 0.06, m.woodDark, 0, 2.1, 0, Math.PI / 2, 0, 0, Math.PI * 2);

  /* 무대 앞 발조명 */
  var foot = [];
  for (var f = 0; f < 32; f++) {
    var af = (f / 32) * Math.PI * 2;
    foot.push({ p: [Math.sin(af) * 10.2, 1.46, Math.cos(af) * 10.2], r: [0, af, 0] });
  }
  stepLights(ctx, foot);
  sTorus(ctx, 10.22, 0.035, m.woodDark, 0, 1.43, 0, Math.PI / 2, 0, 0, Math.PI * 2);

  /* 합창석 단 */
  [2.6, 3.05, 3.5].forEach(function (yy, k) {
    sBox(ctx, 15.0, yy, 1.2, m.woodDark, 0, yy / 2, -13.4 - k * 1.15);
    sBox(ctx, 15.1, 0.05, 0.1, m.brass, 0, yy + 0.02, -12.82 - k * 1.15);
  });
}

function dressVienna(ctx) {
  var m = ctx.mats, W = 20, D = 52, cz, k;
  /* 금장 코니스 */
  [4.5, 8.85, 12.35, 16.2].forEach(function (yy) {
    sBox(ctx, 0.28, 0.28, D - 0.8, m.gold, -W / 2 + 0.16, yy, 0);
    sBox(ctx, 0.28, 0.28, D - 0.8, m.gold, W / 2 - 0.16, yy, 0);
    sBox(ctx, W - 0.8, 0.28, 0.28, m.gold, 0, yy, -D / 2 + 0.16);
    sBox(ctx, W - 0.8, 0.28, 0.28, m.gold, 0, yy, D / 2 - 0.16);
  });
  /* 카리아티드 주두 · 주각 */
  for (cz = -17; cz <= 22; cz += 5.2) {
    [-9.2, 9.2].forEach(function (x) {
      sBox(ctx, 1.5, 0.18, 1.5, m.gold, x, 12.45, cz);
      sBox(ctx, 1.15, 0.16, 1.15, m.brass, x, 11.9, cz);
      sBox(ctx, 0.92, 0.5, 0.92, m.gold, x, 0.62, cz);
    });
  }
  /* 발코니 난간 동자 · 손잡이 · 하부 몰딩 */
  [[6.4, 3.8], [10.6, 3.2]].forEach(function (lv) {
    var y = lv[0], wpx = lv[1], xpos = 10 - wpx / 2 - 0.35;
    [-1, 1].forEach(function (sgn) {
      var bx0 = sgn * (xpos - wpx / 2 + 0.06);
      for (k = 0; k < 20; k++) sCyl(ctx, 0.035, 0.045, 0.78, 6, m.gold, bx0, y + 0.55, -18 + k * 1.75);
      sBox(ctx, 0.16, 0.09, D - 12, m.brass, bx0, y + 0.99, 1);
      sBox(ctx, 0.035, 0.035, D - 12, m.metal, bx0, y + 1.14, 1);
      for (k = 0; k < 7; k++) sCyl(ctx, 0.014, 0.014, 0.2, 5, m.metal, bx0, y + 1.05, -18 + k * 6.4);
      sBox(ctx, 0.22, 0.18, D - 12, m.gold, sgn * (xpos + wpx / 2 - 0.1), y - 0.12, 1);
    });
  });
  /* 후면 발코니 난간 */
  [[6.4], [10.6]].forEach(function (lv) {
    for (k = 0; k < 11; k++) sCyl(ctx, 0.035, 0.045, 0.8, 6, m.gold, -8.4 + k * 1.68, lv[0] + 0.55, 21.8);
  });
  /* 통로 단차 안전등 */
  var lights = [];
  for (var r = 0; r < 22; r += 2) {
    [-6.9, 6.9].forEach(function (x) {
      lights.push({ p: [x, 0.1 + r * 0.035, -14 + r * 1.05], r: [0, Math.PI, 0] });
    });
  }
  stepLights(ctx, lights);
  /* 무대 앞 발조명 */
  var foot = [];
  for (var f = 0; f < 22; f++) foot.push({ p: [-7.4 + f * 0.7, 1.64, -16.72], r: [0, 0, 0] });
  stepLights(ctx, foot);
  sBox(ctx, 15.6, 0.07, 0.09, m.brass, 0, 1.6, -16.75);
}

function dressSuntory(ctx) {
  var m = ctx.mats, W = 32, k;
  /* 목재 패널 위 금장 라인 */
  [-W / 2 + 0.2, W / 2 - 0.2].forEach(function (x) {
    sBox(ctx, 0.26, 0.16, 33, m.gold, x, 11.6, 0);
    sBox(ctx, 0.26, 0.12, 33, m.brass, x, 3.4, 0);
  });
  /* 측면 발코니 난간 */
  [[4.6, 3.6], [8.4, 3.0]].forEach(function (lv) {
    var y = lv[0], wpx = lv[1], xpos = W / 2 - 0.4 - wpx / 2;
    [-1, 1].forEach(function (sgn) {
      var bx0 = sgn * (xpos - wpx / 2 + 0.05);
      for (k = 0; k < 16; k++) sCyl(ctx, 0.032, 0.042, 0.76, 6, m.brass, bx0, y + 0.53, -10 + k * 1.75);
      sBox(ctx, 0.17, 0.08, 26, m.gold, bx0, y + 0.97, 2);
      sBox(ctx, 0.035, 0.035, 26, m.metal, bx0, y + 1.13, 2);
      for (k = 0; k < 5; k++) sCyl(ctx, 0.014, 0.014, 0.2, 5, m.metal, bx0, y + 1.04, -10 + k * 6);
      sBox(ctx, 0.2, 0.16, 26, m.brass, sgn * (xpos + wpx / 2 - 0.08), y - 0.12, 2);
    });
  });
  /* 반사판 테두리 · 무대 앞 발조명 */
  sBox(ctx, 16.15, 0.07, 0.07, m.brass, 0, 12.62, -2.45);
  sBox(ctx, 16.15, 0.07, 0.07, m.brass, 0, 12.62, -11.55);
  var foot = [];
  for (var f = 0; f < 24; f++) foot.push({ p: [-8.45 + f * 0.735, 1.72, -6.03], r: [0, 0, 0] });
  stepLights(ctx, foot);
  sBox(ctx, 18.2, 0.07, 0.09, m.brass, 0, 1.68, -6.0);
}

function dressBayreuth(ctx) {
  var m = ctx.mats, W = 22, D = 46, k;
  /* 기둥 주두 · 들보 끝 금장 */
  for (var z = -20; z <= 22; z += 4) {
    [-10.4, 10.4].forEach(function (x) {
      sBox(ctx, 0.72, 0.2, 0.72, m.woodDark, x, 11.1, z);
      sBox(ctx, 0.52, 0.12, 0.52, m.brass, x, 11.26, z);
      sBox(ctx, 0.68, 0.16, 0.68, m.woodDark, x, 0.14, z);
    });
  }
  /* 벽 코니스 */
  sBox(ctx, 0.3, 0.24, D - 2, m.gold, -W / 2 + 0.16, 12.15, 0);
  sBox(ctx, 0.3, 0.24, D - 2, m.gold, W / 2 - 0.16, 12.15, 0);
  /* 후면 갤러리 난간 */
  for (k = 0; k < 18; k++) sCyl(ctx, 0.03, 0.04, 0.78, 6, m.brass, -9 + k * 1.05, 9.35, 18.6);
  sBox(ctx, 19, 0.09, 0.14, m.gold, 0, 9.78, 18.6);
  sBox(ctx, 18.6, 0.035, 0.035, m.metal, 0, 9.97, 18.6);
  for (k = 0; k < 7; k++) sCyl(ctx, 0.015, 0.015, 0.2, 5, m.metal, -9 + k * 3, 9.87, 18.6);
  /* 경사 객석 통로 안전등 */
  var lights = [];
  for (var r = 0; r < 26; r += 2) {
    var hw = 5.2 + r * 0.19 + 0.25;
    lights.push({ p: [-hw, 0.16 + r * 0.135, -7.4 + r * 1.12], r: [0, Math.PI, 0] });
    lights.push({ p: [hw, 0.16 + r * 0.135, -7.4 + r * 1.12], r: [0, Math.PI, 0] });
  }
  stepLights(ctx, lights);
  /* 무대 앞 발조명 · 피트 덮개 손잡이 */
  var foot = [];
  for (var f = 0; f < 20; f++) foot.push({ p: [-7.6 + f * 0.8, 2.02, -13.88], r: [0, 0, 0] });
  stepLights(ctx, foot);
  sBox(ctx, 15.4, 0.07, 0.1, m.brass, 0, 1.99, -13.85);
  sBox(ctx, 15.0, 0.05, 0.1, m.brass, 0, 0.14, -8.35);
}

function dressParis(ctx) {
  var m = ctx.mats, W = 40, H = 19;
  var led = new T.MeshStandardMaterial({
    color: 0xdfe9ff, emissive: 0x86a6cc, emissiveIntensity: 1.0, roughness: 0.4, metalness: 0.2
  });
  /* 벽 패널 사이 LED 라인 */
  for (var p = -18; p <= 18; p += 4.5) {
    [-W / 2 + 0.06, W / 2 - 0.06].forEach(function (x) {
      sAdd(ctx, new T.BoxGeometry(0.05, H - 3.6, 0.05), led, M(x, H / 2, p));
    });
  }
  /* 떠 있는 발코니 아래 조명 */
  [[12.8, 4.4], [15.4, 7.2], [17.8, 10.0]].forEach(function (rb) {
    sTorus(ctx, rb[0] - 0.5, 0.03, led, 0, rb[1] - 0.5, -7, Math.PI / 2, 0, 0, Math.PI * 1.15);
  });
  /* 무대 앞 발조명 */
  var foot = [];
  for (var f = 0; f < 24; f++) foot.push({ p: [-8.6 + f * 0.75, 1.82, -2.12], r: [0, 0, 0] });
  stepLights(ctx, foot);
  sBox(ctx, 18.2, 0.07, 0.09, m.silver, 0, 1.79, -2.08);
  /* 바닥 단차 안전등 */
  var lights = [];
  for (var r = 0; r < 10; r++) {
    lights.push({ p: [-7.95, 0.1 + r * 0.085, -1.2 + r * 1.05], r: [0, Math.PI, 0] });
    lights.push({ p: [7.95, 0.1 + r * 0.085, -1.2 + r * 1.05], r: [0, Math.PI, 0] });
  }
  stepLights(ctx, lights);
}

/* =======================================================================
   공연장 5곳
   ======================================================================= */
function buildBerlin() {
  var h = findHall('berlin'), ctx = newCtx(h), m = ctx.mats, R = 33;
  var aisle = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];

  /* 바닥 — 밝은 참나무 마룻바닥 */
  var floor = new T.Mesh(new T.CircleGeometry(R, 72), m.floor);
  floor.rotation.x = -Math.PI / 2; ctx.root.add(floor);

  /* 외벽 — 밝고 따뜻한 오프화이트 회벽 */
  var wallMat = m.plaster.clone(); wallMat.side = T.BackSide;
  var wall = new T.Mesh(new T.CylinderGeometry(R, R, 14.2, 72, 1, true), wallMat);
  wall.position.y = 7.1; ctx.root.add(wall);

  /* 벽 하단 원목 걸레받이 · 중간 원목 띠 */
  var bandMat = m.wood.clone(); bandMat.side = T.BackSide;
  var band = new T.Mesh(new T.CylinderGeometry(R - 0.06, R - 0.06, 1.5, 72, 1, true), bandMat);
  band.position.y = 0.75; ctx.root.add(band);
  [6.05, 9.75].forEach(function (yy) {
    var ringMat = m.wood.clone(); ringMat.side = T.BackSide;
    var ring = new T.Mesh(new T.CylinderGeometry(R - 0.09, R - 0.09, 0.42, 72, 1, true), ringMat);
    ring.position.y = yy; ctx.root.add(ring);
  });
  /* 무대 뒤(합창석·오르간 뒤) 따뜻한 목재 패널 */
  var backMat = m.wood.clone(); backMat.side = T.DoubleSide;
  var back = new T.Mesh(new T.CylinderGeometry(R - 0.3, R - 0.3, 8.4, 24, 1, true, Math.PI - 0.56, 1.12), backMat);
  back.position.y = 6.3; ctx.root.add(back);
  sTorus(ctx, R - 0.34, 0.07, m.woodDark, 0, 2.1, 0, Math.PI / 2, 0, 0, Math.PI * 2);

  /* 천장 — 따뜻한 목재 텐트형 돔 + 방사형 리브 */
  var ceilMat = m.ceil.clone(); ceilMat.side = T.DoubleSide;
  var ceilGeo = new T.CylinderGeometry(1.6, R * 1.01, 7.4, 32, 1, true);
  var ceil = new T.Mesh(ceilGeo, ceilMat);
  ceil.position.y = 17.5; ctx.root.add(ceil);
  /* 돔 꼭대기 마감 — 원형 캡 · 황금 링 · 장식 */
  var capDisc = new T.Mesh(new T.CircleGeometry(1.62, 24), m.ceil);
  capDisc.rotation.x = Math.PI / 2; capDisc.position.y = 21.14; ctx.root.add(capDisc);
  var capRing = new T.Mesh(new T.TorusGeometry(1.6, 0.07, 6, 32), m.brass);
  capRing.rotation.x = Math.PI / 2; capRing.position.y = 21.14; ctx.root.add(capRing);
  var apex = new T.Mesh(new T.SphereGeometry(0.38, 10, 8), m.gold);
  apex.position.set(0, 20.92, 0); ctx.root.add(apex);
  for (var ri = 0; ri < 16; ri++) {
    var ra = (ri / 16) * Math.PI * 2;
    sBar(ctx, [Math.sin(ra) * 3.0, 20.95, Math.cos(ra) * 3.0], [Math.sin(ra) * R * 0.995, 13.95, Math.cos(ra) * R * 0.995], 0.07, m.woodDark);
  }
  var rim = new T.Mesh(new T.TorusGeometry(R * 0.985, 0.14, 6, 72), m.brass);
  rim.rotation.x = Math.PI / 2; rim.position.y = 13.95; ctx.root.add(rim);
  houseLight(ctx, [0, 14.5, 0], 1.2, 46, 0xffdcb0);
  [[0, 9.4, -19], [0, 9.4, 19], [-19, 9.4, 0], [19, 9.4, 0]].forEach(function (pp) {
    houseLight(ctx, pp, 0.5, 36, 0xffd9aa);
  });

  /* 천장 디테일 — 하얀 원통형 펜던트 · 황금빛 음향 돛 · 매립 다운라이트 */
  pendantLights(ctx, { n: 128, rMin: 2.5, rMax: 31.5, seed: 4221 });
  acousticSails(ctx, { n: 16, rMin: 4, rMax: 23, seed: 7711 });
  ceilingDots(ctx, { n: 190, rMin: 2, rMax: 31.5, seed: 1337 });

  /* 포도밭 테라스 — 회벽 파라펫 + 원목 캡 + 검은 금속 난간 + 원목 계단 */
  var tiers = [[13.0, 18.2, 2.3], [18.9, 24.1, 4.4], [24.8, 30.4, 6.5]];
  var prevY = 0;
  var stLights = [];
  tiers.forEach(function (tr, ti) {
    var rIn = tr[0], rOut = tr[1], ty = tr[2];
    var ring = new T.Mesh(new T.RingGeometry(rIn, rOut, 72), m.wood);
    ring.rotation.x = -Math.PI / 2; ring.position.y = ty; ctx.root.add(ring);

    var skirtMat = m.plaster.clone(); skirtMat.side = T.DoubleSide;
    var skirt = new T.Mesh(new T.CylinderGeometry(rIn, rIn, ty, 72, 1, true), skirtMat);
    skirt.position.y = ty / 2; ctx.root.add(skirt);

    /* 파라펫 띠 4개(계단 통로마다 끊음) + 원목 캡 + 금속 난간 · 동자 */
    var pr = rIn + 0.2;
    for (var ai = 0; ai < 4; ai++) {
      var a0 = aisle[ai] + 0.10;
      var a1 = (ai < 3 ? aisle[ai + 1] : aisle[0] + Math.PI * 2) - 0.10;
      var parMat = m.plaster.clone(); parMat.side = T.DoubleSide;
      var par = new T.Mesh(new T.CylinderGeometry(pr, pr, 0.56, 16, 1, true, a0, a1 - a0), parMat);
      par.position.y = ty + 0.28; ctx.root.add(par);
      sArcBar(ctx, pr, ty + 0.58, a0, a1, 0.042, m.wood);
      sArcBar(ctx, pr, ty + 0.86, a0, a1, 0.022, m.metal);
      var nPost = Math.max(3, Math.round((a1 - a0) * pr / 1.6));
      for (var pi = 0; pi <= nPost; pi++) {
        var pa = a0 + (a1 - a0) * pi / nPost;
        sCyl(ctx, 0.014, 0.014, 0.28, 5, m.metal, Math.sin(pa) * pr, ty + 0.72, Math.cos(pa) * pr);
      }
    }

    /* 계단 통로 — 밝은 원목 계단 4단 + 스텝 조명 + 검은 금속 난간 */
    for (var si = 0; si < 4; si++) {
      var sa = aisle[si];
      var steps = 4;
      var rB = rIn - 1.7, rT = rIn + 0.55;
      for (var st = 0; st < steps; st++) {
        var rm = rB + (rT - rB) * (st + 0.5) / steps;
        var yTop = prevY + (ty - prevY) * (st + 1) / steps;
        var depth = (rT - rB) / steps;
        sBox(ctx, 1.9, yTop, depth, m.wood, Math.sin(sa) * rm, yTop / 2, Math.cos(sa) * rm, sa);
        var eR = rB + (rT - rB) * st / steps + 0.04;
        stLights.push({ p: [Math.sin(sa) * eR, yTop - 0.14, Math.cos(sa) * eR], r: [0, sa + Math.PI, 0] });
      }
      var sideOff = 0.96;
      [-1, 1].forEach(function (sgn) {
        var ax = Math.cos(sa) * sideOff * sgn, az = -Math.sin(sa) * sideOff * sgn;
        var bx0 = Math.sin(sa) * rB + ax, bz0 = Math.cos(sa) * rB + az;
        var bx1 = Math.sin(sa) * rT + ax, bz1 = Math.cos(sa) * rT + az;
        sBar(ctx, [bx0, prevY + 0.92, bz0], [bx1, ty + 0.92, bz1], 0.028, m.metal);
        sCyl(ctx, 0.018, 0.018, 0.92, 5, m.metal, bx0, prevY + 0.46, bz0);
        sCyl(ctx, 0.018, 0.018, 0.92, 5, m.metal, bx1, ty + 0.46, bz1);
      });
    }

    /* 객석 — 계단 통로·좌석 프리셋 자리는 비움 */
    var clear = [[0, 15.2], [-16.5, 9], [0, 26], [0, -13]];
    aisle.forEach(function (sa) {
      [rIn + 0.9, rIn + 2.4, rIn + 3.9].forEach(function (rr) {
        clear.push([Math.sin(sa) * rr, Math.cos(sa) * rr, 1.25]);
      });
    });
    var pts = [];
    for (var r = 0; r < 3; r++) {
      var rad = tr[0] + 1.1 + r * 1.5;
      var n = Math.round(rad * 6.0);
      for (var k = 0; k < n; k++) {
        if (k % 16 < 1) continue;
        var ang = (k / n) * Math.PI * 2;
        var x = Math.cos(ang) * rad, z = Math.sin(ang) * rad;
        pts.push({ x: x, y: tr[2] + 0.05, z: z, ry: Math.atan2(-x, -z) });
      }
    }
    seats(ctx, pts, { fill: 0.78, clear: clear });
    if (ti < 2) houseLight(ctx, [Math.cos(0.9) * (tr[0] + 2), tr[2] + 2.6, Math.sin(0.9) * (tr[0] + 2)], 0.5, 18);
    prevY = ty;
  });
  stepLights(ctx, stLights);

  /* 원형 무대 — 밝고 따뜻한 나뭇결, 뒤쪽에 한 단 높은 라이저(관악·타악) */
  var stg = new T.Mesh(new T.CylinderGeometry(9.6, 9.75, 1.4, 72), m.stage);
  stg.position.y = 0.7; ctx.root.add(stg);
  var trim = new T.Mesh(new T.TorusGeometry(9.68, 0.06, 6, 72), m.brass);
  trim.rotation.x = Math.PI / 2; trim.position.y = 1.42; ctx.root.add(trim);
  var ris = new T.Mesh(new T.CylinderGeometry(6.5, 6.5, 0.28, 48), m.stage);
  ris.scale.z = 0.5;
  ris.position.set(0, 1.4 + 0.14, -2.7); ctx.root.add(ris);
  var risTrim = new T.Mesh(new T.TorusGeometry(6.5, 0.045, 5, 48), m.woodDark);
  risTrim.rotation.x = Math.PI / 2; risTrim.scale.y = 0.5; risTrim.position.set(0, 1.68, -2.7); ctx.root.add(risTrim);

  orchestra(ctx, { z: 4.0, y: 1.4, half: 8.2, depth: 2.2, rowGap: 1.08 });
  dressBerlin(ctx);

  /* 합창석 · 오르간 */
  var choir = [];
  for (var cr = 0; cr < 3; cr++) {
    for (var ci = 0; ci < 14; ci++) {
      var cx = -6.9 + ci * 1.05;
      var cz = -13.4 - cr * 1.15;
      choir.push({ x: cx, y: 2.6 + cr * 0.45, z: cz, ry: Math.atan2(-cx, -cz) });
    }
  }
  seats(ctx, choir, { fill: 0.65, clear: [[0, -14.4]] });
  organ(ctx, 8.5, 7.5, 3.2, -18.6);

  /* 조명 — 무대 위 따뜻한 핀스포트 집중(연주 중 객석 소등 시 극적인 콘트라스트) */
  beam(ctx, [-1.5, 14.5, 7.5], [0, 1.6, -0.5], 0.3, 4.2, 0xffd9a0, 0.055);
  beam(ctx, [4.5, 13.8, 5.5], [1.5, 1.6, 0.5], 0.25, 3.0, 0xffe2b4, 0.045);
  beam(ctx, [-5.5, 13.8, 3.5], [-2.0, 1.6, 0.5], 0.25, 3.0, 0xffe2b4, 0.045);
  beam(ctx, [0, 14.2, -4.5], [0, 1.7, 0.5], 0.26, 3.2, 0xffe0ac, 0.04);
  spot(ctx, [0, 13.6, 6.5], [0, 1.8, 2.4], 1.45, 0.58, true);
  spot(ctx, [-8.5, 11.8, 1.5], [-4.6, 1.8, 2.4], 0.7, 0.5);
  spot(ctx, [8.5, 11.8, 1.5], [4.6, 1.8, 2.4], 0.7, 0.5);
  spot(ctx, [0, 11.8, -10.5], [0, 2.0, -4.2], 0.6, 0.55);
  spot(ctx, [-6, 12.4, -6.5], [-3.2, 1.8, -0.4], 0.55, 0.42);
  spot(ctx, [6, 12.4, -6.5], [3.2, 1.8, -0.4], 0.55, 0.42);
  spot(ctx, [0, 12.8, 12.5], [0, 1.8, 6.2], 0.55, 0.38);

  return ctx;
}

function buildVienna() {
  var h = findHall('vienna'), ctx = newCtx(h), m = ctx.mats;
  var W = 20, D = 52, H = 17;

  bx(ctx, W, 0.25, D, m.floor, 0, -0.12, 0);
  var shellMat = m.wall.clone(); shellMat.side = T.BackSide;
  var shell = new T.Mesh(new T.BoxGeometry(W, H, D), shellMat);
  shell.position.y = H / 2; ctx.root.add(shell);
  bx(ctx, W - 6.4, 0.05, D - 12, m.carpet, 0, 0.04, -1);

  /* 천장 코퍼 */
  bx(ctx, W, 0.3, D, m.ceil || m.wall, 0, H - 0.1, 0);
  for (var zz = -24; zz <= 24; zz += 3.4) bx(ctx, W - 0.4, 0.22, 0.32, m.gold, 0, H - 0.28, zz);
  for (var xx = -8; xx <= 8; xx += 4) bx(ctx, 0.32, 0.22, D - 0.8, m.gold, xx, H - 0.28, 0);

  /* 벽 기둥(카리아티드) */
  for (var cz = -17; cz <= 22; cz += 5.2) {
    [-9.2, 9.2].forEach(function (x) {
      cyl(ctx, 0.48, 0.55, 12, 14, m.gold, x, 6, cz);
      bx(ctx, 1.25, 0.45, 1.25, m.gold, x, 12.15, cz);
      bx(ctx, 1.35, 0.35, 1.35, m.gold, x, 0.25, cz);
    });
  }

  /* 발코니 2단 */
  [[6.4, 3.8], [10.6, 3.2]].forEach(function (lv, i) {
    var y = lv[0], wpx = lv[1], xpos = 10 - wpx / 2 - 0.35;
    [-1, 1].forEach(function (sgn) {
      bx(ctx, wpx, 0.32, D - 12, m.wood, sgn * xpos, y, 1);
      bx(ctx, 0.1, 0.9, D - 12, m.gold, sgn * (xpos - wpx / 2 + 0.06), y + 0.62, 1);
      var pts = [];
      for (var r = 0; r < 2; r++) {
        var px = sgn * (xpos - 0.5 - r * 0.05);
        for (var k = 0; k < 22; k++) {
          var pz = -18 + k * 1.75;
          pts.push({ x: px + sgn * r * -1.25, y: y + 0.2, z: pz, ry: sgn > 0 ? -Math.PI / 2 : Math.PI / 2 });
        }
      }
      seats(ctx, pts, { fill: 0.7, clear: [[-8.4, -13], [0, 20]] });
    });
    /* 후면 발코니 */
    bx(ctx, W - 2.4, 0.3, 3.2, m.wood, 0, y, 23.4);
    bx(ctx, W - 2.4, 0.9, 0.1, m.gold, 0, y + 0.6, 21.8);
  });

  /* 무대 */
  bx(ctx, 15.5, 0.6, 8.8, m.stage, 0, 1.3, -21.2);
  bx(ctx, 15.6, 0.62, 0.14, m.woodDark, 0, 1.3, -16.82);
  bx(ctx, 15.5, 0.3, 1.0, m.stage, 0, 0.85, -16.6);
  bx(ctx, W, 12, 0.45, m.woodDark, 0, 6, -25.8);
  organ(ctx, 9.5, 6.4, 6.6, -25.3);
  bx(ctx, 15.7, 1.5, 0.45, m.curtain, 0, 9.0, -16.9);
  bx(ctx, 0.5, 7.4, 0.45, m.curtain, -7.7, 5.2, -17.1);
  bx(ctx, 0.5, 7.4, 0.45, m.curtain, 7.7, 5.2, -17.1);
  orchestra(ctx, { z: -21.2, y: 1.6, half: 6.4, depth: 2.2, rowGap: 0.95 });
  dressVienna(ctx);

  /* 객석 */
  var pts = [];
  for (var r = 0; r < 22; r++) {
    var pz = -14 + r * 1.05;
    var py = 0.06 + r * 0.035;
    for (var i = 0; i < 16; i++) {
      var px = -6 + i * 0.85;
      if (Math.abs(px) < 0.55) continue;
      pts.push({ x: px, y: py, z: pz, ry: Math.PI });
    }
  }
  seats(ctx, pts, { fill: 0.82, clear: [[0, -6]] });

  /* 샹들리에 */
  [-12, -6, 0, 6, 12].forEach(function (z) {
    chandelier(ctx, 0, 12.9, z, 1.15);
    var ros = new T.Mesh(new T.TorusGeometry(1.9, 0.08, 6, 24), m.gold);
    ros.rotation.x = Math.PI / 2; ros.position.set(0, 16.5, z); ctx.root.add(ros);
  });

  beam(ctx, [0, 15.5, -13], [0, 1.8, -21], 0.3, 4.0, 0xffd9a0, 0.05);
  beam(ctx, [-4, 13.5, -15.5], [-2.5, 1.8, -21], 0.2, 2.6, 0xffe2b4, 0.04);
  beam(ctx, [4, 13.5, -15.5], [2.5, 1.8, -21], 0.2, 2.6, 0xffe2b4, 0.04);
  spot(ctx, [0, 12.5, -13], [0, 2.4, -21], 1.15, 0.55, true);
  spot(ctx, [-6, 10, -19], [0, 2.2, -21], 0.5, 0.7);
  spot(ctx, [6, 10, -19], [0, 2.2, -21], 0.5, 0.7);
  return ctx;
}

function buildSuntory() {
  var h = findHall('suntory'), ctx = newCtx(h), m = ctx.mats;
  var W = 32, D = 36, H = 17;

  bx(ctx, W, 0.25, D, m.floor, 0, -0.12, 0);
  var shellMat = m.wall.clone(); shellMat.side = T.BackSide;
  var shell = new T.Mesh(new T.BoxGeometry(W, H, D), shellMat);
  shell.position.y = H / 2; ctx.root.add(shell);
  bx(ctx, W - 4, 0.05, D - 5, m.carpet, 0, 0.04, 1);

  /* 붉은 목재 벽 패널 */
  for (var p = -16; p <= 16; p += 4) {
    bx(ctx, 0.22, 12, 0.5, m.wood, -W / 2 + 0.2, 6, p);
    bx(ctx, 0.22, 12, 0.5, m.wood, W / 2 - 0.2, 6, p);
  }

  /* 천장 슬랫 */
  for (var z = -16; z <= 16; z += 1.45) {
    bx(ctx, W - 1.5, 0.3, 0.42, m.wood, 0, H - 0.6, z);
  }
  /* 무대 위 반사판 */
  var refl = bx(ctx, 16, 0.35, 9, m.cloud, 0, 12.4, -7, 0, 0.22, 0);
  refl.material = m.silver.clone();
  refl.material.emissive = new T.Color(0x2a2620);
  refl.material.emissiveIntensity = 0.5;

  /* 무대 · 오르간 */
  bx(ctx, 18, 0.65, 9, m.stage, 0, 1.35, -10.5);
  bx(ctx, 18.1, 0.67, 0.14, m.woodDark, 0, 1.35, -6.02);
  bx(ctx, 18, 0.3, 1.0, m.stage, 0, 0.9, -5.6);
  bx(ctx, W, 11, 0.5, m.woodDark, 0, 5.5, -17.2);
  organ(ctx, 13, 9, 4.9, -16.7);
  bx(ctx, 18.2, 1.6, 0.4, m.curtain, 0, 8.6, -6.2);
  orchestra(ctx, { z: -10.5, y: 1.68, half: 8.2, depth: 2.1, rowGap: 0.98 });
  dressSuntory(ctx);

  /* 측면 · 후면 발코니 */
  [[4.6, 3.6], [8.4, 3.0]].forEach(function (lv) {
    var y = lv[0], wpx = lv[1], xpos = W / 2 - 0.4 - wpx / 2;
    [-1, 1].forEach(function (sgn) {
      bx(ctx, wpx, 0.3, 26, m.wood, sgn * xpos, y, 2);
      bx(ctx, 0.09, 0.85, 26, m.brass, sgn * (xpos - wpx / 2 + 0.05), y + 0.6, 2);
      var pts = [];
      for (var r = 0; r < 2; r++) {
        var px = sgn * (xpos - (r ? 1.1 : 0.35));
        for (var k = 0; k < 20; k++) {
          pts.push({ x: px, y: y + 0.2, z: -10 + k * 1.75, ry: sgn > 0 ? -Math.PI / 2 : Math.PI / 2 });
        }
      }
      seats(ctx, pts, { fill: 0.7, clear: [[-12.5, -2], [0, 9]] });
    });
    bx(ctx, W - 6, 0.3, 3, m.wood, 0, y, 15.4);
    bx(ctx, W - 6, 0.85, 0.1, m.brass, 0, y + 0.6, 13.9);
  });

  /* 플로어 객석 */
  var pts = [];
  for (var r2 = 0; r2 < 20; r2++) {
    var pz = -4.5 + r2 * 1.02;
    for (var i = 0; i < 20; i++) {
      var px2 = -8.5 + i * 0.92;
      if (Math.abs(px2) < 0.6) continue;
      pts.push({ x: px2, y: 0.06, z: pz, ry: Math.PI });
    }
  }
  seats(ctx, pts, { fill: 0.8, clear: [[0, 0]] });

  /* 둥근 천장 조명 */
  [[-1, 12.6, 1.6], [8, 12.2, 1.4]].forEach(function (c) {
    var ring = new T.Mesh(new T.TorusGeometry(c[2], 0.09, 6, 32), m.brass);
    ring.rotation.x = Math.PI / 2; ring.position.set(0, c[1], c[0]); ctx.root.add(ring);
    var disc = new T.Mesh(new T.CircleGeometry(c[2] * 0.95, 32),
      new T.MeshStandardMaterial({ color: 0xfff2d6, emissive: 0xffdca8, emissiveIntensity: 1.1, side: T.DoubleSide }));
    ctx.glowMats.push(disc.material);
    disc.rotation.x = Math.PI / 2; disc.position.set(0, c[1] - 0.06, c[0]); ctx.root.add(disc);
    houseLight(ctx, [0, c[1] - 0.6, c[0]], 1.5, 30, 0xffdca8);
  });

  beam(ctx, [0, 14.5, -3], [0, 1.8, -10.5], 0.3, 4.0, 0xffdcae, 0.05);
  beam(ctx, [-5, 12.5, -6], [-3, 1.8, -10.5], 0.2, 2.6, 0xffe2b4, 0.04);
  beam(ctx, [5, 12.5, -6], [3, 1.8, -10.5], 0.2, 2.6, 0xffe2b4, 0.04);
  spot(ctx, [0, 12, -4], [0, 1.8, -10.5], 1.2, 0.6, true);
  spot(ctx, [-8, 9.5, -8], [0, 1.8, -10.5], 0.5, 0.7);
  spot(ctx, [8, 9.5, -8], [0, 1.8, -10.5], 0.5, 0.7);
  return ctx;
}

function buildBayreuth() {
  var h = findHall('bayreuth'), ctx = newCtx(h), m = ctx.mats;
  var W = 22, D = 46, H = 15;

  bx(ctx, W, 0.25, D, m.floor, 0, -0.12, 0);
  var shellMat = m.wall.clone(); shellMat.side = T.BackSide;
  var shell = new T.Mesh(new T.BoxGeometry(W, H, D), shellMat);
  shell.position.y = H / 2; ctx.root.add(shell);
  bx(ctx, W - 3, 0.05, D - 8, m.carpet, 0, 0.04, 2);

  /* 벽 기둥 열주 */
  for (var z = -20; z <= 22; z += 4) {
    [-10.4, 10.4].forEach(function (x) {
      bx(ctx, 0.55, 11, 0.55, m.wood, x, 5.5, z);
    });
  }
  /* 천장 들보 */
  for (var zb = -20; zb <= 22; zb += 3.5) bx(ctx, W, 0.3, 0.4, m.woodDark, 0, H - 0.5, zb);
  bx(ctx, W, 0.3, D, m.woodDark, 0, H - 0.15, 0);

  /* 무대 + 이중 프로시니엄 */
  bx(ctx, 16, 0.7, 9.5, m.stage, 0, 1.6, -18.5);
  bx(ctx, 16.1, 0.72, 0.14, m.woodDark, 0, 1.6, -13.77);
  bx(ctx, W, 12, 0.5, m.woodDark, 0, 7, -23.2);
  arch(ctx, 17, 6.6, -13.6, 0.55, m.wood);
  arch(ctx, 15, 5.8, -15.2, 0.35, m.woodDark);
  orchestra(ctx, { z: -18.5, y: 1.95, half: 7.0, depth: 2.0, rowGap: 0.95, piano: false });
  dressBayreuth(ctx);

  /* 오케스트라 피트 (가려진 심연) */
  bx(ctx, 15.6, 2.6, 5.4, m.dark, 0, -1.3, -10.6);
  var cover = new T.Mesh(new T.CylinderGeometry(1.4, 1.4, 15.2, 24, 1, true, 0, Math.PI), m.woodDark);
  cover.rotation.z = Math.PI / 2;
  cover.position.set(0, -0.85, -10.6);
  cover.material = m.woodDark.clone(); cover.material.side = T.DoubleSide;
  ctx.root.add(cover);
  var pitGlow = new T.Mesh(new T.PlaneGeometry(14.4, 1.0), m.glow);
  pitGlow.rotation.x = -Math.PI / 2; pitGlow.position.set(0, 0.06, -8.4); ctx.root.add(pitGlow);
  houseLight(ctx, [0, 1.1, -10.6], 0.7, 12, 0xffcf9a);

  /* 부채꼴 경사 객석 */
  var pts = [];
  for (var r = 0; r < 26; r++) {
    var pz = -7.4 + r * 1.12;
    var half = 5.2 + r * 0.19;
    var py = 0.12 + r * 0.135;
    var n = Math.round(half * 1.7);
    for (var i = 0; i < n; i++) {
      var t = (i - (n - 1) / 2) / ((n - 1) || 1);
      var px = t * half * 2;
      if (Math.abs(px) < 0.5) continue;
      pts.push({ x: px, y: py, z: pz, ry: Math.PI });
    }
  }
  seats(ctx, pts, { fill: 0.85, clear: [[0, -5, 3.0], [-8.6, 7, 2.4]] });

  /* 후면 갤러리 */
  bx(ctx, W - 2, 0.35, 4, m.wood, 0, 8.6, 20.5);
  bx(ctx, W - 2, 0.9, 0.12, m.brass, 0, 9.1, 18.6);
  var gpts = [];
  for (var gr = 0; gr < 3; gr++) {
    for (var gi = 0; gi < 18; gi++) {
      gpts.push({ x: -9 + gi * 1.05, y: 8.75, z: 19.2 + gr * 0.9, ry: 0 });
    }
  }
  seats(ctx, gpts, { fill: 0.75, clear: [[0, 15]] });

  /* 벽 촛불 */
  for (var s = -16; s <= 20; s += 6) {
    [-10.1, 10.1].forEach(function (x) {
      var lm = new T.MeshStandardMaterial({ color: 0xffdca8, emissive: 0xffb96a, emissiveIntensity: 1.2 });
      ctx.glowMats.push(lm);
      var bulb = new T.Mesh(new T.SphereGeometry(0.11, 6, 5), lm);
      bulb.position.set(x, 4.6, s); ctx.root.add(bulb);
      houseLight(ctx, [x, 4.7, s], 0.28, 14, 0xffc98a);
    });
  }

  beam(ctx, [0, 13.5, -11], [0, 2.2, -18.5], 0.28, 3.6, 0xffd7a0, 0.05);
  beam(ctx, [-3.5, 12.5, -12.5], [-2, 2.2, -18.5], 0.2, 2.4, 0xffe2b4, 0.04);
  beam(ctx, [3.5, 12.5, -12.5], [2, 2.2, -18.5], 0.2, 2.4, 0xffe2b4, 0.04);
  spot(ctx, [0, 11, -6], [0, 2.6, -18.5], 1.65, 0.5, true);
  spot(ctx, [-6, 8, -12], [0, 2.4, -18.5], 0.45, 0.65);
  spot(ctx, [6, 8, -12], [0, 2.4, -18.5], 0.45, 0.65);
  houseLight(ctx, [0, 12, 8], 0.7, 30, 0xf7cf9a);
  return ctx;
}

function buildParis() {
  var h = findHall('paris'), ctx = newCtx(h), m = ctx.mats;
  var W = 40, D = 40, H = 19;

  bx(ctx, W, 0.25, D, m.floor, 0, -0.12, 0);
  var shellMat = m.wall.clone(); shellMat.side = T.BackSide;
  var shell = new T.Mesh(new T.BoxGeometry(W, H, D), shellMat);
  shell.position.y = H / 2; ctx.root.add(shell);
  bx(ctx, W - 10, 0.05, D - 10, m.carpet, 0, 0.04, 0);

  /* 어두운 패널 벽 */
  for (var p = -18; p <= 18; p += 4.5) {
    bx(ctx, 0.2, H - 2, 3.2, m.woodDark, -W / 2 + 0.15, H / 2, p);
    bx(ctx, 0.2, H - 2, 3.2, m.woodDark, W / 2 - 0.15, H / 2, p);
  }

  /* 무대 */
  bx(ctx, 18, 0.7, 10, m.stage, 0, 1.4, -7);
  bx(ctx, 18.1, 0.72, 0.14, m.woodDark, 0, 1.4, -2.02);
  bx(ctx, W, 13, 0.5, m.woodDark, 0, 6.5, -20.2);
  orchestra(ctx, { z: -7, y: 1.75, half: 8.2, depth: 2.4, rowGap: 1.0 });
  dressParis(ctx);

  /* 실버 리본 발코니 */
  var ribbons = [[12.8, 4.4, 0.42], [15.4, 7.2, 0.48], [17.8, 10.0, 0.54]];
  ribbons.forEach(function (rb) {
    var a0 = -0.12 * Math.PI, a1 = 1.12 * Math.PI, i, a;
    var pts = [];
    for (i = 0; i <= 48; i++) {
      a = a0 + (a1 - a0) * i / 48;
      pts.push(new T.Vector3(Math.cos(a) * rb[0], rb[1], Math.sin(a) * rb[0] - 7));
    }
    var tube = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 90, rb[2], 8, false), m.silver);
    ctx.root.add(tube);
    var rpts = [];
    for (i = 0; i <= 40; i++) {
      a = a0 + (a1 - a0) * i / 40;
      rpts.push(new T.Vector3(Math.cos(a) * (rb[0] - 0.62), rb[1] + 0.95, Math.sin(a) * (rb[0] - 0.62) - 7));
    }
    ctx.root.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(rpts), 70, 0.03, 5, false), m.metal));

    var band = new T.Mesh(new T.RingGeometry(rb[0] - 2.4, rb[0] - 0.12, 56, 1, a0, a1 - a0), m.woodDark);
    band.rotation.x = -Math.PI / 2;
    band.position.set(0, rb[1] - 0.45, -7);
    band.material = m.woodDark.clone(); band.material.side = T.DoubleSide;
    ctx.root.add(band);

    var spts = [];
    for (var r2 = 0; r2 < 2; r2++) {
      for (var k = 0; k < 26; k++) {
        var aa = a0 + (a1 - a0) * (k + 0.5) / 26;
        var rr = rb[0] - 0.9 - r2 * 1.15;
        spts.push({ x: Math.cos(aa) * rr, y: rb[1] - 0.35, z: Math.sin(aa) * rr - 7, ry: Math.atan2(-Math.cos(aa), -Math.sin(aa)) });
      }
    }
    seats(ctx, spts, { fill: 0.72 });
    houseLight(ctx, [0, rb[1] + 0.5, 0], 0.3, 22, 0xcfe0ff);
  });

  /* 떠 있는 음향 클라우드 */
  var clouds = [[0, 13.4, -5, 3.4], [-6.5, 12.6, -8, 2.6], [6.5, 12.9, -8, 2.6], [-10, 14.2, -2, 2.8], [10, 14.0, -2, 2.8], [0, 15.0, 3, 3.0]];
  clouds.forEach(function (c) {
    var cl = new T.Mesh(new T.SphereGeometry(1, 24, 12), m.cloud);
    cl.scale.set(c[3], 0.34, c[3] * 0.75);
    cl.position.set(c[0], c[1], c[2]);
    ctx.root.add(cl);
  });
  var under = new T.Mesh(new T.PlaneGeometry(30, 14), m.glow);
  under.rotation.x = -Math.PI / 2; under.position.set(0, 9.2, 0);
  under.material = m.glow.clone(); under.material.opacity = 0.25;
  ctx.root.add(under);

  /* 정면 객석 행 */
  var frontPts = [];
  for (var fr = 0; fr < 10; fr++) {
    var fz = -1.2 + fr * 1.05;
    var fy = 0.06 + fr * 0.085;
    for (var fi = 0; fi < 18; fi++) {
      var fx = -7.7 + fi * 0.9;
      if (Math.abs(fx) < 0.62) continue;
      frontPts.push({ x: fx, y: fy, z: fz, ry: Math.PI });
    }
  }
  seats(ctx, frontPts, { fill: 0.72, clear: [[0, 4.2, 3.4]] });

  /* 포도밭 테라스 좌석 */
  var pts = [];
  for (var r = 0; r < 4; r++) {
    var rad = 13.5 + r * 3.4;
    var n = Math.round(rad * 4.6);
    for (var k = 0; k < n; k++) {
      var a = (k / n) * Math.PI * 2;
      if (k % 14 < 1) continue;
      var x = Math.cos(a) * rad, z = Math.sin(a) * rad - 4;
      if (z < -13) continue;
      pts.push({ x: x, y: 0.6 + r * 0.75, z: z, ry: Math.atan2(-x, -(z + 7)) });
    }
  }
  seats(ctx, pts, { fill: 0.76, clear: [[-12.5, 2], [0, 12, 2.6], [0, -16.5]] });

  /* 후면 벽 조명 · 루버 천장 */
  for (var zl = -18; zl <= 18; zl += 2.2) {
    bx(ctx, W - 2, 0.18, 0.5, m.woodDark, 0, H - 1.1, zl);
  }
  var ringMat = new T.MeshStandardMaterial({ color: 0xdfe6ee, emissive: 0x9fb6cc, emissiveIntensity: 1.0 });
  ctx.glowMats.push(ringMat);
  var bigRing = new T.Mesh(new T.TorusGeometry(6, 0.12, 8, 48), ringMat);
  bigRing.rotation.x = Math.PI / 2; bigRing.position.set(0, 15.4, 0); ctx.root.add(bigRing);
  houseLight(ctx, [0, 14.6, 0], 1.0, 40, 0xdfe9ff);

  beam(ctx, [0, 14.5, 3], [0, 1.9, -7], 0.3, 4.2, 0xe8ecf4, 0.04);
  beam(ctx, [-6, 13.5, -1], [-3.5, 1.9, -7], 0.2, 2.8, 0xdfe9ff, 0.035);
  beam(ctx, [6, 13.5, -1], [3.5, 1.9, -7], 0.2, 2.8, 0xdfe9ff, 0.035);
  spot(ctx, [0, 12.5, 2], [0, 2.0, -7], 1.85, 0.6, true);
  spot(ctx, [-9, 10, -4], [0, 2.0, -7], 0.55, 0.75);
  spot(ctx, [9, 10, -4], [0, 2.0, -7], 0.55, 0.75);
  houseLight(ctx, [0, 8, 12], 0.45, 26, 0xbfd2ea);
  houseLight(ctx, [0, 5.5, -3], 0.5, 22, 0xffd9a8);
  return ctx;
}

function buildSalzburg() {
  var h = findHall('salzburg'), ctx = newCtx(h), m = ctx.mats;
  var W = 54, D = 46, H = 20;

  bx(ctx, W, 0.25, D, m.floor, 0, -0.12, 0);
  var shellMat = m.wall.clone(); shellMat.side = T.BackSide;
  var shell = new T.Mesh(new T.BoxGeometry(W, H, D), shellMat);
  shell.position.y = H / 2; ctx.root.add(shell);
  bx(ctx, W - 8, 0.05, D - 9, m.carpet, 0, 0.04, 1);

  /* 석조 하부 띠 + 목재 음향 패널 */
  bx(ctx, 0.4, 3.2, D - 1, m.wall, -W / 2 + 0.2, 1.6, 0);
  bx(ctx, 0.4, 3.2, D - 1, m.wall, W / 2 - 0.2, 1.6, 0);
  bx(ctx, W - 2, 3.2, 0.4, m.wall, 0, 1.6, -D / 2 + 0.2);
  bx(ctx, W - 2, 3.2, 0.4, m.wall, 0, 1.6, D / 2 - 0.2);
  for (var pz = -21; pz <= 22; pz += 2.4) {
    [-W / 2 + 0.28, W / 2 - 0.28].forEach(function (x) {
      bx(ctx, 0.34, 11, 0.46, m.wood, x, 9, pz);
      bx(ctx, 0.5, 0.18, 0.62, m.gold, x, 14.55, pz);
    });
  }
  for (var px2 = -W / 2 + 3; px2 <= W / 2 - 3; px2 += 2.4) {
    bx(ctx, 0.46, 11, 0.34, m.wood, px2, 9, D / 2 - 0.28);
  }

  /* 천장 — 목재 슬랫 + 빛 홈 */
  bx(ctx, W, 0.3, D, m.woodDark, 0, H - 0.15, 0);
  for (var cz2 = -21; cz2 <= 21; cz2 += 3.2) bx(ctx, W - 2, 0.28, 0.5, m.wood, 0, H - 0.46, cz2);
  var coveMat = new T.MeshStandardMaterial({
    color: 0xffe8c8, emissive: 0xffd39a, emissiveIntensity: 1.0, roughness: 0.5
  });
  ctx.glowMats.push(coveMat);
  [-22, -11, 0, 11, 22].forEach(function (xx) {
    var c = new T.Mesh(new T.BoxGeometry(0.45, 0.12, D - 8), coveMat);
    c.position.set(xx, H - 0.62, 0); ctx.root.add(c);
  });
  houseLight(ctx, [0, 15.5, 6], 1.3, 46, 0xffe0b8);
  houseLight(ctx, [0, 14.5, -12], 1.0, 34, 0xffdcb0);

  /* 무대 — 세계에서 가장 넓은 축에 드는 30m 폭 */
  bx(ctx, 30, 0.9, 14, m.stage, 0, 0.45, -12.6);
  bx(ctx, 30.05, 0.62, 8.6, m.stage, 0, 1.0, -15.6);
  bx(ctx, 30.6, 1.34, 0.3, m.woodDark, 0, 0.67, -5.47);
  bx(ctx, 30.2, 0.16, 0.18, m.woodDark, 0, 1.34, -5.52);
  bx(ctx, 30.4, 0.1, 0.3, m.brass, 0, 1.3, -5.44);
  /* 프로시니엄 — 석조 기둥과 황금 테두리 */
  [-16.6, 16.6].forEach(function (x) {
    bx(ctx, 2.4, 13.4, 2.0, m.wall, x, 6.7, -5.2);
    bx(ctx, 3.0, 0.5, 2.5, m.gold, x, 13.5, -5.2);
    bx(ctx, 2.6, 0.45, 2.1, m.woodDark, x, 0.24, -5.2);
  });
  bx(ctx, 35.8, 2.2, 2.2, m.wall, 0, 11.6, -5.2);
  bx(ctx, 36.2, 0.3, 2.5, m.gold, 0, 12.85, -5.2);
  bx(ctx, 36.6, 0.16, 0.2, m.brass, 0, 10.4, -5.2);

  /* 무대 뒤 목재 반사판 (오케스트라 셸) */
  bx(ctx, 30, 13.5, 0.8, m.wood, 0, 7.4, -19.9);
  sBox(ctx, 30.4, 0.4, 1.2, m.gold, 0, 14.2, -19.7);
  for (var rx = -14.4; rx <= 14.4; rx += 1.8) {
    sBox(ctx, 0.5, 12.6, 0.7, m.woodDark, rx, 6.8, -19.3);
  }


  /* 오케스트라 */
  orchestra(ctx, { z: -10.6, y: 1.3, half: 12.4, depth: 2.4, rowGap: 1.12 });

  /* 부채꼴 계단식 객석 */
  var pts = [];
  for (var r = 0; r < 21; r++) {
    var pz = -3.9 + r * 1.02;
    var halfw = 8.2 + r * 0.66;
    var py = 0.06 + r * 0.115;
    var n = Math.round(halfw * 1.85);
    for (var i = 0; i < n; i++) {
      var t = (i - (n - 1) / 2) / ((n - 1) || 1);
      var px = t * halfw * 2;
      if (Math.abs(px) < 0.55) continue;
      pts.push({ x: px, y: py, z: pz, ry: Math.PI });
    }
  }
  seats(ctx, pts, { fill: 0.8, clear: [[0, 6, 3.4]] });

  /* 후면 발코니 */
  bx(ctx, W - 7, 0.4, 5.6, m.wood, 0, 7.6, 16.6);
  bx(ctx, W - 7, 0.95, 0.14, m.brass, 0, 8.2, 13.9);
  sBox(ctx, W - 7, 0.035, 0.035, m.metal, 0, 8.96, 13.9);
  for (var mk4 = 0; mk4 < 14; mk4++) sCyl(ctx, 0.014, 0.014, 0.26, 5, m.metal, -22.5 + mk4 * 3.46, 8.83, 13.9);
  var bpts = [];
  for (var br = 0; br < 3; br++) {
    for (var bi = 0; bi < 28; bi++) {
      bpts.push({ x: -19.5 + bi * 1.45, y: 7.8, z: 15 + br * 0.95, ry: Math.PI });
    }
  }
  seats(ctx, bpts, { fill: 0.72, clear: [[0, 16.6, 3.0]] });
  houseLight(ctx, [0, 9.4, 16], 0.55, 24, 0xffdcae);

  /* 금장 몰딩 · 계단 안전등 · 발조명 */
  sBox(ctx, 0.34, 0.3, D - 2, m.gold, -W / 2 + 0.2, 15.1, 0);
  sBox(ctx, 0.34, 0.3, D - 2, m.gold, W / 2 - 0.2, 15.1, 0);
  sBox(ctx, W - 2, 0.3, 0.34, m.gold, 0, 15.1, D / 2 - 0.2);
  var lights = [];
  for (var sr = 0; sr < 21; sr += 2) {
    var hw = 8.2 + sr * 0.66 + 0.3;
    lights.push({ p: [-hw, 0.12 + sr * 0.115, -3.9 + sr * 1.02], r: [0, Math.PI, 0] });
    lights.push({ p: [hw, 0.12 + sr * 0.115, -3.9 + sr * 1.02], r: [0, Math.PI, 0] });
  }
  stepLights(ctx, lights);
  var foot = [];
  for (var f = 0; f < 30; f++) foot.push({ p: [-14.5 + f, 1.36, -5.6], r: [0, 0, 0] });
  stepLights(ctx, foot);
  /* 발코니 난간 동자 */
  for (var bk = 0; bk < 24; bk++) sCyl(ctx, 0.035, 0.045, 0.78, 6, m.brass, -22.5 + bk * 1.9, 8.0, 13.9);

  beam(ctx, [0, 16.5, -2], [0, 1.8, -12.4], 0.4, 5.2, 0xffdca8, 0.05);
  beam(ctx, [-8, 15.5, -3], [-5, 1.8, -12.4], 0.28, 3.0, 0xffe2b4, 0.04);
  beam(ctx, [8, 15.5, -3], [5, 1.8, -12.4], 0.28, 3.0, 0xffe2b4, 0.04);
  spot(ctx, [0, 15.5, -1], [0, 2.0, -12.4], 1.35, 0.62, true);
  spot(ctx, [-11, 13, -6], [0, 2.0, -12.4], 0.5, 0.75);
  spot(ctx, [11, 13, -6], [0, 2.0, -12.4], 0.5, 0.75);
  return ctx;
}

var BUILDERS = {
  berlin: buildBerlin, vienna: buildVienna, suntory: buildSuntory,
  bayreuth: buildBayreuth, paris: buildParis, salzburg: buildSalzburg
};

/* ------------------------------------------------------------ 홀 전환 */
function disposeRoot(ctx) {
  if (!ctx) return;
  scene.remove(ctx.root);
  ctx.root.traverse(function (o) {
    if (o.geometry && !o.geometry.__shared) o.geometry.dispose();
    if (o.material) {
      var mats = Array.isArray(o.material) ? o.material : [o.material];
      mats.forEach(function (mm) {
        if (mm.map && mm.map.__cached) return;
        if (mm.dispose) mm.dispose();
      });
    }
  });
}

var lastBuildMs = 0, lastFps = 0;
function buildHall(id, seatId, instant) {
  var h = findHall(id) || HALLS[0];
  var tBuild = performance.now();
  disposeRoot(current);
  current = BUILDERS[h.id]();
  /* 좌석·장식을 재질별 인스턴스/병합으로 한 번에 */
  flushSeats(current);
  flushStatic(current);
  srgbify(current.root);
  /* 홀별 공기감 */
  var fogCol = new T.Color(h.pal.floor).multiplyScalar(0.9);
  scene.fog = new T.FogExp2(fogCol.getHex(), h.fogD || 0.0072);
  scene.background = new T.Color(0x04040a);
  applyPerf(perf, true);
  if (AV.hidAud) AV.hidAud = null;
  buildGroundGrid();
  if (seatId) {
    if (VIEW.mode === 'tp') avatarToPreset(h, seatId);
    else moveToSeat(h, seatId, instant);
  }
  lastBuildMs = performance.now() - tBuild;
  return h;
}

/* --------------------------------------------------------- 좌석 이동 */
function moveToSeat(h, seatId, instant) {
  var s = seatInfo(h, seatId);
  var from = { x: cam.pos.x, y: cam.pos.y, z: cam.pos.z, yaw: cam.yaw, pitch: cam.pitch, fov: cam.fov };
  var to = { x: s.pos[0], y: s.pos[1], z: s.pos[2], fov: (s.fov || 58) * 0.92 };
  var a = aimAngles(s.pos, s.look);
  to.yaw = a.yaw; to.pitch = a.pitch;

  /* 가장 짧은 회전 경로 */
  var dyaw = to.yaw - from.yaw;
  while (dyaw > Math.PI) dyaw -= Math.PI * 2;
  while (dyaw < -Math.PI) dyaw += Math.PI * 2;
  to.yaw = from.yaw + dyaw;

  if (instant) {
    cam.pos.set(to.x, to.y, to.z);
    cam.yaw = to.yaw; cam.pitch = to.pitch; cam.fov = to.fov;
    tween = null;
  } else {
    tween = { t: 0, dur: 1.15, from: from, to: to };
  }
}

/* ------------------------------------------- 좌석 직접 선택 · 자유 보행 */
var raycaster = new T.Raycaster();
var pointerNDC = new T.Vector2();
var hoverSeat = null;
var keysDown = {};

function pickSeat(clientX, clientY) {
  if (!current || !current.seatMesh || !current.chairs) return null;
  var rect = canvasEl.getBoundingClientRect();
  if (!rect.width || !rect.height) return null;
  pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
  pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointerNDC, camera);
  var hits = raycaster.intersectObject(current.seatMesh, false);
  if (!hits.length) return null;
  var ch = current.chairs[hits[0].instanceId];
  if (!ch || ch.player) return null;
  return ch;
}

function sitAtSeat(ch) {
  pickedSeat = true;
  if (VIEW.mode === 'tp') { sitAtSeatTp(ch); return; }
  var h = hall(), look = seatInfo(h, 'r').look;
  var pos = [ch.x, ch.y + 1.2, ch.z];
  var a = aimAngles(pos, look);
  var from = { x: cam.pos.x, y: cam.pos.y, z: cam.pos.z, yaw: cam.yaw, pitch: cam.pitch, fov: cam.fov };
  var to = { x: pos[0], y: pos[1], z: pos[2], yaw: a.yaw, pitch: a.pitch, fov: 58 };
  var dyaw = to.yaw - from.yaw;
  while (dyaw > Math.PI) dyaw -= Math.PI * 2;
  while (dyaw < -Math.PI) dyaw += Math.PI * 2;
  to.yaw = from.yaw + dyaw;
  tween = { t: 0, dur: 1.05, from: from, to: to };
  $('chipSeat').textContent = '내가 고른 좌석';
  $('hudNote').innerHTML = '이 좌석에 앉았습니다 · <b>W/A/S/D</b> 걷기 · 다른 좌석을 클릭해 옮겨 앉기';
  canvasEl.style.cursor = 'grab';
  hoverSeat = null;
}

function clampWalk() {
  var b = hall().bounds || { x: 20, z: 20 };
  if (b.r) {
    var d = Math.sqrt(cam.pos.x * cam.pos.x + cam.pos.z * cam.pos.z);
    if (d > b.r) { cam.pos.x *= b.r / d; cam.pos.z *= b.r / d; }
    return;
  }
  var cz = cam.pos.z - (b.z0 || 0);
  if (cam.pos.x > b.x) cam.pos.x = b.x;
  if (cam.pos.x < -b.x) cam.pos.x = -b.x;
  if (cz > b.z) cam.pos.z = b.z0 + b.z;
  if (cz < -b.z) cam.pos.z = b.z0 - b.z;
}

function walkStep(dt) {
  if (VIEW.mode !== 'fp') return false;
  var f = (keysDown.w ? 1 : 0) - (keysDown.s ? 1 : 0);
  var s = (keysDown.d ? 1 : 0) - (keysDown.a ? 1 : 0);
  if ((!f && !s) || tween) return false;
  var sp = 4.6 * Math.min(dt, 0.06);
  var fx = -Math.sin(cam.yaw), fz = -Math.cos(cam.yaw);
  var rx = Math.cos(cam.yaw), rz = -Math.sin(cam.yaw);
  cam.pos.x += (fx * f + rx * s) * sp;
  cam.pos.z += (fz * f + rz * s) * sp;
  clampWalk();
  return true;
}

/* =======================================================================
   3D 관객 아바타 — 정장 차림, 보행 애니메이션, 빈 의자 착석 · 3인칭 시점
   ======================================================================= */
var AV = {
  root: null, parts: null,
  pos: new T.Vector3(0, 0, 15),
  heading: Math.PI,
  phase: 0, moving: false, speed: 0,
  sitT: 0, seated: false,
  stage: 'free',            /* free · toSeat · sit · seated · stand */
  chair: null, target: null,
  sitFrom: null, standFrom: null, standTo: null, standT: 0,
  hidAud: null
};
var VIEW = { mode: 'tp', dist: 4.4, distWant: 4.4, snap: true };
var groundGrid = null;
var avLight = null;
var pickedSeat = false;

function angLerp(a, b, t) {
  var d = b - a;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return a + d * t;
}

function avMesh(geo, mat, x, y, z) {
  var o = new T.Mesh(geo, mat);
  o.position.set(x || 0, y || 0, z || 0);
  return o;
}

/* 머리 · 몸통 · 팔(위팔/아래팔/손) · 다리(허벅지/정강이/발)가 관절로 나뉜 아바타 */
function buildAvatar() {
  if (AV.root) return;
  var suit = new T.MeshStandardMaterial({ color: 0x181b28, roughness: 0.64, metalness: 0.08, envMapIntensity: 0.9 });
  var trouser = new T.MeshStandardMaterial({ color: 0x12141f, roughness: 0.8, metalness: 0.04 });
  var shirt = new T.MeshStandardMaterial({ color: 0xf4f0e6, roughness: 0.7, metalness: 0, emissive: 0x2a241c, emissiveIntensity: 0.3 });
  var skin = new T.MeshStandardMaterial({ color: 0xd8ab88, roughness: 0.74, metalness: 0, emissive: 0x1c140e, emissiveIntensity: 0.22 });
  var hairM = new T.MeshStandardMaterial({ color: 0x1c1510, roughness: 0.58, metalness: 0.08 });
  var shoe = new T.MeshStandardMaterial({ color: 0x0b0b10, roughness: 0.38, metalness: 0.22, envMapIntensity: 1.2 });
  var goldM = new T.MeshStandardMaterial({ color: 0xc9a45a, roughness: 0.3, metalness: 0.85 });

  var root = new T.Group();
  var hip = new T.Group(); hip.position.y = 0.92; root.add(hip);
  hip.add(avMesh(new T.BoxGeometry(0.33, 0.2, 0.21), trouser, 0, -0.07, 0));

  var torso = new T.Group(); hip.add(torso);
  torso.add(avMesh(new T.BoxGeometry(0.415, 0.5, 0.245), suit, 0, 0.27, 0));
  /* 어깨 — 둥글게 덮는 캡 */
  [-1, 1].forEach(function (sgn) {
    var cap2 = avMesh(new T.SphereGeometry(0.085, 12, 10), suit, sgn * 0.185, 0.475, 0);
    cap2.scale.set(1.1, 0.8, 1.25);
    torso.add(cap2);
  });
  torso.add(avMesh(new T.BoxGeometry(0.14, 0.42, 0.02), shirt, 0, 0.33, 0.122));
  torso.add(avMesh(new T.BoxGeometry(0.25, 0.1, 0.022), shirt, 0, 0.49, 0.121));
  var lapL = avMesh(new T.BoxGeometry(0.095, 0.34, 0.022), suit, -0.088, 0.35, 0.127); lapL.rotation.z = 0.17; torso.add(lapL);
  var lapR = avMesh(new T.BoxGeometry(0.095, 0.34, 0.022), suit, 0.088, 0.35, 0.127); lapR.rotation.z = -0.17; torso.add(lapR);
  torso.add(avMesh(new T.BoxGeometry(0.115, 0.05, 0.036), hairM, 0, 0.545, 0.126));
  torso.add(avMesh(new T.BoxGeometry(0.022, 0.022, 0.014), goldM, 0, 0.19, 0.126));

  torso.add(avMesh(new T.CylinderGeometry(0.044, 0.052, 0.08, 10), skin, 0, 0.535, 0));
  var headG = new T.Group(); headG.position.set(0, 0.65, 0); torso.add(headG);
  var headMesh = avMesh(new T.SphereGeometry(0.117, 16, 14), skin, 0, 0, 0);
  headMesh.scale.set(1, 1.12, 1.02); headG.add(headMesh);
  var cap = avMesh(new T.SphereGeometry(0.122, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.31), hairM, 0, 0.004, 0);
  cap.scale.set(1.02, 1.08, 1.03); headG.add(cap);
  /* 뒷머리 — 뒤쪽 반구 */
  var back = avMesh(new T.SphereGeometry(0.122, 16, 12, Math.PI, Math.PI, 0, Math.PI * 0.72), hairM, 0, 0.004, 0);
  back.scale.set(1.02, 1.06, 1.03); headG.add(back);
  headG.add(avMesh(new T.SphereGeometry(0.011, 6, 6), hairM, -0.036, 0.012, 0.109));
  headG.add(avMesh(new T.SphereGeometry(0.011, 6, 6), hairM, 0.036, 0.012, 0.109));

  function makeArm(sgn) {
    var sh = new T.Group(); sh.position.set(sgn * 0.245, 0.455, 0); torso.add(sh);
    sh.add(avMesh(new T.CylinderGeometry(0.064, 0.052, 0.3, 10), suit, 0, -0.15, 0));
    var el = new T.Group(); el.position.y = -0.3; sh.add(el);
    el.add(avMesh(new T.CylinderGeometry(0.05, 0.044, 0.26, 10), suit, 0, -0.13, 0));
    el.add(avMesh(new T.CylinderGeometry(0.052, 0.052, 0.028, 10), shirt, 0, -0.255, 0));
    var hand = avMesh(new T.SphereGeometry(0.046, 10, 8), skin, 0, -0.3, 0.008);
    hand.scale.set(0.85, 1.1, 0.7); el.add(hand);
    return { sh: sh, el: el };
  }
  function makeLeg(sgn) {
    var hp = new T.Group(); hp.position.set(sgn * 0.105, 0, 0); hip.add(hp);
    hp.add(avMesh(new T.CylinderGeometry(0.094, 0.076, 0.46, 10), trouser, 0, -0.23, 0));
    var kn = new T.Group(); kn.position.y = -0.46; hp.add(kn);
    kn.add(avMesh(new T.CylinderGeometry(0.072, 0.056, 0.42, 10), trouser, 0, -0.21, 0));
    var foot = avMesh(new T.BoxGeometry(0.11, 0.075, 0.25), shoe, 0, -0.42, 0.055);
    kn.add(foot);
    return { hip: hp, knee: kn, foot: foot };
  }

  AV.parts = { hip: hip, torso: torso, head: headG, armL: makeArm(-1), armR: makeArm(1), legL: makeLeg(-1), legR: makeLeg(1) };
  srgbify(root);
  root.visible = false;
  AV.root = root;
  scene.add(root);

  avLight = new T.PointLight(0xffe2c0, 2.0, 8, 1.5);
  avLight.position.set(0, 2.6, 0);
  scene.add(avLight);

  /* 바닥 접지 그림자 */
  var shMat = new T.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.34, depthWrite: false });
  AV.shadow = new T.Mesh(new T.CircleGeometry(0.4, 20), shMat);
  AV.shadow.rotation.x = -Math.PI / 2;
  AV.shadow.visible = false;
  scene.add(AV.shadow);
}

/* 바닥 높이 격자 — 의자 좌표에서 단차를 읽어 아바타가 계단을 오르내리게 */
function buildGroundGrid() {
  groundGrid = {};
  if (!current || !current.chairs) return;
  for (var i = 0; i < current.chairs.length; i++) {
    var c = current.chairs[i];
    if (c.player) continue;
    var k = Math.round(c.x / 1.2) + ',' + Math.round(c.z / 1.2);
    var e = groundGrid[k];
    if (!e) groundGrid[k] = e = { y: 0, n: 0 };
    e.y += c.y; e.n++;
  }
}
function groundAt(x, z) {
  if (!groundGrid) return null;
  var ix = Math.round(x / 1.2), iz = Math.round(z / 1.2);
  var best = null, bestD = 1e9, dx, dz, e, d;
  for (dx = -2; dx <= 2; dx++) {
    for (dz = -2; dz <= 2; dz++) {
      e = groundGrid[(ix + dx) + ',' + (iz + dz)];
      if (!e) continue;
      d = dx * dx + dz * dz;
      if (d < bestD) { bestD = d; best = e; }
    }
  }
  if (!best) {
    for (dx = -6; dx <= 6; dx += 2) {
      for (dz = -6; dz <= 6; dz += 2) {
        e = groundGrid[(ix + dx) + ',' + (iz + dz)];
        if (!e) continue;
        d = dx * dx + dz * dz;
        if (d < bestD) { bestD = d; best = e; }
      }
    }
  }
  return best ? best.y / best.n : null;
}

/* 좌석 프리셋 자리로 아바타 이동 */
function avatarToPreset(h, seatId) {
  var s = seatInfo(h, seatId);
  var a = aimAngles(s.pos, s.look);
  var gy = groundAt(s.pos[0], s.pos[2]);
  var floorY = gy === null ? Math.max(0, s.pos[1] - 1.62) : gy;
  var px = s.pos[0], pz = s.pos[2];
  if (AV.hidAud) hideAudience(AV.chair, false);
  AV.stage = 'free'; AV.seated = false; AV.sitT = 0;
  AV.chair = null; AV.target = null;
  AV.moving = false; AV.speed = 0; AV.phase = 0;
  AV.pos.set(px, floorY, pz);
  AV.heading = a.yaw + Math.PI;
  if (AV.root) {
    AV.root.position.copy(AV.pos);
    AV.root.rotation.y = AV.heading;
    AV.root.visible = VIEW.mode === 'tp';
  }
  cam.yaw = a.yaw;
  cam.pitch = clamp(a.pitch, -0.9, 0.7);
  cam.fov = s.fov || 58;
  cam.pos.set(s.pos[0], floorY + 1.16, s.pos[2]);
  VIEW.distWant = VIEW.dist = 4.4;
  VIEW.snap = true;
  showStand(false);
}

function clampAvatarPos() {
  var b = hall().bounds || { x: 20, z: 20 };
  if (b.r) {
    var d = Math.sqrt(AV.pos.x * AV.pos.x + AV.pos.z * AV.pos.z);
    if (d > b.r) { AV.pos.x *= b.r / d; AV.pos.z *= b.r / d; }
    return;
  }
  var cz = AV.pos.z - (b.z0 || 0);
  if (AV.pos.x > b.x) AV.pos.x = b.x;
  if (AV.pos.x < -b.x) AV.pos.x = -b.x;
  if (cz > b.z) AV.pos.z = b.z0 + b.z;
  if (cz < -b.z) AV.pos.z = b.z0 - b.z;
}

function walkInput() {
  return (keysDown.w ? 1 : 0) + (keysDown.a ? 1 : 0) + (keysDown.s ? 1 : 0) + (keysDown.d ? 1 : 0);
}

function freeWalk(dt) {
  var f = (keysDown.w ? 1 : 0) - (keysDown.s ? 1 : 0);
  var s = (keysDown.d ? 1 : 0) - (keysDown.a ? 1 : 0);
  if (!f && !s) { AV.moving = false; AV.speed = 0; return; }
  var len = Math.sqrt(f * f + s * s);
  var fx = -Math.sin(cam.yaw), fz = -Math.cos(cam.yaw);
  var rx = Math.cos(cam.yaw), rz = -Math.sin(cam.yaw);
  var dx = (fx * f + rx * s) / len, dz = (fz * f + rz * s) / len;
  AV.pos.x += dx * 3.0 * dt;
  AV.pos.z += dz * 3.0 * dt;
  clampAvatarPos();
  AV.heading = angLerp(AV.heading, Math.atan2(dx, dz), 1 - Math.pow(0.00003, dt));
  AV.moving = true; AV.speed = 3.0;
  AV.phase += dt * 11;
  /* 앞으로 걸을 때만 카메라가 살짝 뒤를 따라간다 */
  if (!dragging && f > 0 && !s) cam.yaw = angLerp(cam.yaw, AV.heading + Math.PI, 1 - Math.pow(0.5, dt));
}

function stepToSeat(dt) {
  if (AV.sitT > 0) AV.sitT = Math.max(0, AV.sitT - dt * 2.6);
  var tg = AV.target;
  if (!tg || !AV.chair) { AV.stage = 'free'; return; }
  var dx = tg.x - AV.pos.x, dz = tg.z - AV.pos.z;
  var d = Math.sqrt(dx * dx + dz * dz);
  if (d < 0.16) { beginSit(); return; }
  var sp = Math.min(d, 3.0 * dt);
  AV.pos.x += dx / d * sp;
  AV.pos.z += dz / d * sp;
  AV.heading = angLerp(AV.heading, Math.atan2(dx, dz), 1 - Math.pow(0.00005, dt));
  AV.moving = true; AV.speed = 3.0;
  AV.phase += dt * 11;
  cam.yaw = angLerp(cam.yaw, AV.heading + Math.PI, 1 - Math.pow(0.55, dt));
}

function beginSit() {
  var ch = AV.chair;
  if (!ch) { AV.stage = 'free'; return; }
  hideAudience(ch, true);
  AV.sitFrom = { x: AV.pos.x, z: AV.pos.z };
  AV.stage = 'sit';
  AV.sitT = 0;
  AV.target = null;
  AV.moving = false; AV.speed = 0;
  VIEW.distWant = 2.9;
  updateHud();
}

function stepSit(dt) {
  var ch = AV.chair;
  AV.sitT = Math.min(1, AV.sitT + dt / 0.8);
  var e = easeInOut(AV.sitT);
  AV.pos.x = lerp(AV.sitFrom.x, ch.x, e);
  AV.pos.z = lerp(AV.sitFrom.z, ch.z, e);
  AV.pos.y = ch.y;
  AV.heading = angLerp(AV.heading, ch.ry, 1 - Math.pow(0.02, dt));
  cam.yaw = angLerp(cam.yaw, ch.ry + Math.PI, 1 - Math.pow(0.02, dt));
  cam.pitch += (-0.3 - cam.pitch) * Math.min(1, dt * 2.0);
  if (AV.sitT >= 1) {
    AV.stage = 'seated';
    AV.seated = true;
    AV.heading = ch.ry;
    showStand(true);
    updateHud();
  }
}

function standUp() {
  if (AV.stage !== 'seated') return;
  var ch = AV.chair;
  AV.stage = 'stand';
  AV.standT = 0;
  AV.standFrom = { x: AV.pos.x, z: AV.pos.z };
  AV.standTo = ch ? { x: ch.x + Math.sin(ch.ry) * 0.85, z: ch.z + Math.cos(ch.ry) * 0.85 } : { x: AV.pos.x, z: AV.pos.z };
  VIEW.distWant = 4.4;
  showStand(false);
  updateHud();
}

function stepStand(dt) {
  AV.standT = Math.min(1, AV.standT + dt / 0.7);
  var e = easeInOut(AV.standT);
  AV.sitT = 1 - e;
  AV.pos.x = lerp(AV.standFrom.x, AV.standTo.x, e * 0.6);
  AV.pos.z = lerp(AV.standFrom.z, AV.standTo.z, e * 0.6);
  if (AV.standT >= 1) {
    AV.sitT = 0;
    AV.seated = false;
    AV.stage = 'free';
    hideAudience(AV.chair, false);
    AV.moving = false; AV.speed = 0;
    updateHud();
  }
}

/* 앉은 자리의 관객 머리·몸통 인스턴스를 잠시 숨긴다 */
function hideAudience(ch, hide) {
  if (!ch || !current || !current.audMeshes) return;
  if (hide) {
    if (AV.hidAud) return;
    var idx = -1, best = 0.12, i, p, dx, dz, d2;
    var list = current.audHeads || [];
    for (i = 0; i < list.length; i++) {
      p = list[i].p;
      dx = p[0] - ch.x; dz = p[2] - ch.z;
      d2 = dx * dx + dz * dz;
      if (d2 < best) { best = d2; idx = i; }
    }
    if (idx < 0) return;
    var saved = [], pos = new T.Vector3(), quat = new T.Quaternion(), scl = new T.Vector3(), zero = new T.Vector3(0.00001, 0.00001, 0.00001), m4 = new T.Matrix4();
    current.audMeshes.forEach(function (mesh) {
      var cur = new T.Matrix4();
      mesh.getMatrixAt(idx, cur);
      saved.push(cur);
      cur.decompose(pos, quat, scl);
      m4.compose(pos, quat, zero);
      mesh.setMatrixAt(idx, m4);
      mesh.instanceMatrix.needsUpdate = true;
    });
    AV.hidAud = { idx: idx, saved: saved, meshes: current.audMeshes.slice() };
  } else if (AV.hidAud) {
    var hd = AV.hidAud;
    AV.hidAud = null;
    if (hd.meshes[0] !== (current.audMeshes || [])[0]) return; /* 홀이 바뀌었으면 그대로 */
    hd.meshes.forEach(function (mesh, mi) {
      if (!hd.saved[mi]) return;
      mesh.setMatrixAt(hd.idx, hd.saved[mi]);
      mesh.instanceMatrix.needsUpdate = true;
    });
  }
}

function sitAtSeatTp(ch) {
  pickedSeat = true;
  if (AV.hidAud && AV.chair && (AV.chair.x !== ch.x || AV.chair.z !== ch.z)) hideAudience(AV.chair, false);
  var fwdX = Math.sin(ch.ry), fwdZ = Math.cos(ch.ry);
  AV.chair = ch;
  AV.target = { x: ch.x + fwdX * 0.85, z: ch.z + fwdZ * 0.85 };
  AV.stage = 'toSeat';
  showStand(false);
  $('hudNote').innerHTML = '선택한 좌석으로 걸어갑니다…';
  canvasEl.style.cursor = 'grab';
  hoverSeat = null;
}

function poseAvatar(dt, t) {
  var P = AV.parts;
  if (!P) return;
  var s = AV.sitT;
  var amp = AV.moving ? Math.min(1, AV.speed / 3.0) : 0;
  var ph = AV.phase;
  var sw = Math.sin(ph);
  var legSwing = 0.52 * sw * amp;
  var kneeL = Math.max(0, -sw) * 0.95 * amp;
  var kneeR = Math.max(0, sw) * 0.95 * amp;
  var armSwing = 0.4 * sw * amp;

  var hipY = lerp(0.92, 0.5, s);
  hipY += amp * 0.018 * (1 - Math.cos(ph * 2)) * 0.5;
  hipY += (1 - s) * (1 - amp) * Math.sin(t * 1.5) * 0.006;

  P.hip.position.y = hipY;
  P.legL.hip.rotation.x = lerp(-legSwing, -1.5, s);
  P.legR.hip.rotation.x = lerp(legSwing, -1.5, s);
  P.legL.knee.rotation.x = lerp(kneeL + 0.04, 1.55, s);
  P.legR.knee.rotation.x = lerp(kneeR + 0.04, 1.55, s);
  P.legL.foot.rotation.x = lerp(0, -0.08, s);
  P.legR.foot.rotation.x = lerp(0, -0.08, s);
  P.armL.sh.rotation.x = lerp(armSwing - 0.03, -0.58, s);
  P.armR.sh.rotation.x = lerp(-armSwing - 0.03, -0.58, s);
  P.armL.sh.rotation.z = lerp(-0.07, -0.03, s);
  P.armR.sh.rotation.z = lerp(0.07, 0.03, s);
  P.armL.el.rotation.x = lerp(-0.18 - 0.16 * amp, -1.02, s);
  P.armR.el.rotation.x = lerp(-0.18 - 0.16 * amp, -1.02, s);
  P.torso.rotation.x = lerp(0.02 + 0.05 * amp, 0.05, s);
  P.torso.rotation.y = lerp(-0.06 * sw * amp, 0, s);
  P.head.rotation.x = lerp(-0.04 * amp, -0.03, s);
}

function updateAvatar(dt) {
  if (!AV.root) return;
  if (VIEW.mode !== 'tp' || !current) {
    AV.root.visible = false;
    if (AV.shadow) AV.shadow.visible = false;
    if (avLight) avLight.visible = false;
    return;
  }
  AV.root.visible = true;
  if (avLight) avLight.visible = true;

  var t = performance.now() * 0.001;
  if (AV.stage === 'toSeat') stepToSeat(dt);
  else if (AV.stage === 'sit') stepSit(dt);
  else if (AV.stage === 'stand') stepStand(dt);
  else if (AV.stage === 'seated') {
    AV.moving = false; AV.speed = 0;
    if (walkInput()) standUp();
  } else freeWalk(dt);

  if (AV.stage !== 'sit' && AV.stage !== 'seated' && AV.stage !== 'stand') {
    var gy = groundAt(AV.pos.x, AV.pos.z);
    if (gy !== null) AV.pos.y += (gy - AV.pos.y) * Math.min(1, dt * 12);
  }

  poseAvatar(dt, t);
  AV.root.position.copy(AV.pos);
  AV.root.rotation.y = AV.heading;
  if (AV.shadow) {
    AV.shadow.visible = true;
    AV.shadow.position.set(AV.pos.x, AV.pos.y + 0.02, AV.pos.z);
  }
  if (avLight) avLight.position.set(AV.pos.x + Math.sin(cam.yaw) * 1.1, AV.pos.y + 2.5, AV.pos.z + Math.cos(cam.yaw) * 1.1);
}

function updateTpCamera(dt) {
  VIEW.dist += (VIEW.distWant - VIEW.dist) * Math.min(1, dt * 5);
  camera.rotation.set(cam.pitch, cam.yaw, 0);
  var cp = Math.cos(cam.pitch);
  var dx = -Math.sin(cam.yaw) * cp, dy = Math.sin(cam.pitch), dz = -Math.cos(cam.yaw) * cp;
  var fy = AV.pos.y + (AV.seated ? 1.06 : 1.16);
  var wx = AV.pos.x - dx * VIEW.dist;
  var wy = fy - dy * VIEW.dist;
  var wz = AV.pos.z - dz * VIEW.dist;
  /* 어깨 너머 구도 — 아바타를 화면 가장자리로 밀어 무대를 가리지 않게 */
  var side = AV.seated ? 1.05 : 0.55;
  wx += Math.cos(cam.yaw) * side;
  wz += -Math.sin(cam.yaw) * side;
  var gy = groundAt(wx, wz);
  /* 뒤쪽 단이 카메라를 덮으면 잠기는 지점까지 당겨서 단 위에 걸치지 않게 */
  if (gy !== null && gy - AV.pos.y > 1.0) {
    var t = 1;
    while (t > 0.35) {
      t -= 0.1;
      var tx = AV.pos.x - dx * VIEW.dist * t + Math.cos(cam.yaw) * side * 0.75;
      var tz = AV.pos.z - dz * VIEW.dist * t - Math.sin(cam.yaw) * side * 0.75;
      var ty = fy - dy * VIEW.dist * t;
      var g2 = groundAt(tx, tz);
      if (g2 === null || g2 - AV.pos.y < 1.0) {
        wx = tx; wz = tz; wy = ty; gy = g2;
        break;
      }
    }
  }
  /* 의자 등받이(약 0.95m) 위로 — 좌석 사이에 카메라가 갇히지 않도록 */
  if (gy !== null) {
    var crowded = false, list = current ? current.chairs : null;
    if (list) {
      for (var ci = 0; ci < list.length; ci++) {
        var cc = list[ci];
        if (cc.player) continue;
        var ddx = cc.x - wx, ddz = cc.z - wz;
        if (ddx * ddx + ddz * ddz < 2.0) { crowded = true; break; }
      }
    }
    var clearH = crowded ? 1.5 : 1.05;
    if (wy < gy + clearH) wy = gy + clearH;
  }
  if (VIEW.snap) {
    camera.position.set(wx, wy, wz);
    VIEW.snap = false;
  } else {
    var k = 1 - Math.pow(0.0008, dt);
    camera.position.x += (wx - camera.position.x) * k;
    camera.position.y += (wy - camera.position.y) * k;
    camera.position.z += (wz - camera.position.z) * k;
  }
  cam.pos.copy(camera.position);
  if (Math.abs(camera.fov - cam.fov) > 0.01) { camera.fov = cam.fov; camera.updateProjectionMatrix(); }
}

function viewUI() {
  var fp = $('viewFp'), tp = $('viewTp');
  if (!fp || !tp) return;
  fp.setAttribute('aria-pressed', VIEW.mode === 'fp' ? 'true' : 'false');
  tp.setAttribute('aria-pressed', VIEW.mode === 'tp' ? 'true' : 'false');
}

function showStand(on) {
  var b = $('standBtn');
  if (b) b.style.display = on ? '' : 'none';
}

function setView(mode, quiet) {
  if (mode !== 'fp' && mode !== 'tp') return;
  if (mode === VIEW.mode && !quiet && mode !== 'tp') return;
  var prev = VIEW.mode;
  VIEW.mode = mode;
  state.view = mode;
  saveState();
  tween = null;

  if (mode === 'tp') {
    if (prev === 'fp') {
      var gy3 = groundAt(cam.pos.x, cam.pos.z);
      AV.pos.set(cam.pos.x, gy3 === null ? Math.max(0, cam.pos.y - 1.63) : gy3, cam.pos.z);
      AV.heading = cam.yaw + Math.PI;
      AV.seated = false; AV.sitT = 0; AV.stage = 'free';
      AV.chair = null; AV.target = null;
      if (AV.root) { AV.root.position.copy(AV.pos); AV.root.rotation.y = AV.heading; }
      cam.pitch = clamp(cam.pitch, -1.0, 0.72);
      VIEW.snap = false;
    } else if (VIEW.snap === undefined) VIEW.snap = false;
    if (AV.root) AV.root.visible = true;
    showStand(AV.stage === 'seated');
  } else {
    if (AV.root) AV.root.visible = false;
    var eye = AV.pos.y + lerp(1.63, 1.2, AV.sitT);
    cam.pos.set(AV.pos.x, eye, AV.pos.z);
    camera.position.set(AV.pos.x, eye, AV.pos.z);
    if (AV.stage === 'seated' || AV.stage === 'sit') cam.yaw = AV.heading + Math.PI;
    cam.pitch = clamp(cam.pitch, -0.5, 0.4);
    showStand(false);
    AV.moving = false; AV.speed = 0;
  }
  if (avLight) avLight.visible = (mode === 'tp');
  viewUI();
  updateHud();
}

/* --------------------------------------------------------- 조명 상태 */
function applyPerf(p, force) {
  if (!current) return;
  ambient.intensity = 0.12 * (1 - 0.90 * p) + 0.009;
  hemi.intensity = 0.22 * (1 - 0.86 * p) + 0.008;
  current.house.forEach(function (l) {
    l.intensity = l.userData.base * (1 - 0.985 * p);
  });
  current.stage.forEach(function (l) {
    l.intensity = l.userData.base * (1 + 0.52 * p);
  });
  current.glowMats.forEach(function (mm) {
    mm.emissiveIntensity = 1.2 * (1 - 0.94 * p) + 0.02;
  });
  if (current.poolMats) current.poolMats.forEach(function (pm) {
    pm.mat.opacity = pm.base * (0.42 + 0.8 * p);
  });
  current.beams.forEach(function (bm) {
    bm.mat.opacity = bm.base * (0.45 + 2.1 * p);
  });
  if (current.dust) current.dust.material.opacity = 0.14 + 0.44 * p;
  if (current.standLamp) current.standLamp.opacity = 0.4 + 0.42 * p;
  if (current.daisLamp) current.daisLamp.opacity = 0.6 + 0.38 * p;
  renderer.toneMappingExposure = 1.0 - 0.22 * p;
}

/* =======================================================================
   UI
   ======================================================================= */
function $(id) { return document.getElementById(id); }

function thumbSvg(h) {
  var c = h.thumb;
  return '<svg viewBox="0 0 44 33" aria-hidden="true">'
    + '<rect width="44" height="33" fill="#08080c"/>'
    + '<rect x="13" y="5" width="18" height="5" rx="1" fill="' + c[0] + '" opacity=".6"/>'
    + '<path d="M2 27 L13 15 H31 L42 27 Z" fill="' + c[1] + '"/>'
    + '<path d="M2 27 H42" stroke="' + c[0] + '" stroke-opacity=".45"/>'
    + '<circle cx="22" cy="20" r="1.7" fill="' + c[2] + '"/>'
    + '</svg>';
}

function renderHalls() {
  var out = '';
  HALLS.forEach(function (h) {
    out += '<button class="hall" type="button" data-hall="' + h.id + '" aria-current="' + (h.id === state.hall ? 'true' : 'false') + '">'
      + '<span class="thumb">' + thumbSvg(h) + '</span>'
      + '<span><span class="nm">' + esc(h.name) + '</span><span class="ct">' + esc(h.city) + '</span></span>'
      + '</button>';
  });
  $('hallList').innerHTML = out;
}

function renderSeats() {
  var h = hall(), out = '';
  SEAT_ORDER.forEach(function (sid) {
    var s = seatInfo(h, sid);
    out += '<button class="stab" type="button" data-seat="' + sid + '" aria-pressed="' + (sid === state.seat ? 'true' : 'false') + '">'
      + '<span class="t">' + esc(s.title) + '</span><span class="d">' + esc(s.dist) + '</span></button>';
  });
  $('seatBar').innerHTML = out;
}

function videoOf(h, id) {
  for (var i = 0; i < h.videos.length; i++) if (h.videos[i].id === id) return h.videos[i];
  return null;
}
function nowVideo(h) {
  return videoOf(h, state.video[h.id]) || h.videos[0];
}

function renderInfo() {
  var h = hall(), i, out = '';
  out += '<div class="info-head"><div class="city">' + esc(h.city) + '</div>'
    + '<h2>' + esc(h.name) + '</h2><div class="en">' + esc(h.en) + '</div></div>';

  out += '<dl class="meta">';
  for (i = 0; i < h.meta.length; i++) out += '<dt>' + esc(h.meta[i][0]) + '</dt><dd>' + esc(h.meta[i][1]) + '</dd>';
  out += '</dl>';

  out += '<div class="sec"><h3>음향</h3><p>' + esc(h.sound) + '</p></div>';
  out += '<div class="sec"><h3>대표 악단 · 지휘</h3><div class="who">' + esc(h.ensemble) + '</div>'
    + '<div class="sub">' + esc(h.conductor) + '</div></div>';
  out += '<div class="sec"><h3>감상 포인트</h3><ul class="points">';
  for (i = 0; i < h.points.length; i++) out += '<li>' + esc(h.points[i]) + '</li>';
  out += '</ul></div>';

  out += '<div class="sec" style="padding:0"><div class="panel-head"><h2>공식 영상</h2>'
    + '<span class="hint">' + h.videos.length + '개</span></div>';
  out += '<div class="vlist" id="vlist">';
  var cur = nowVideo(h);
  for (i = 0; i < h.videos.length; i++) {
    var v = h.videos[i];
    out += '<div class="vitem" role="button" tabindex="0" data-video="' + v.id + '" aria-current="' + (cur.id === v.id ? 'true' : 'false') + '">'
      + '<span class="no">' + (i + 1) + '</span>'
      + '<span><span class="vt">' + esc(v.title) + '</span><span class="vc">' + esc(v.channel) + ' · ' + esc(v.len) + '</span></span>'
      + '<a class="go" href="https://www.youtube.com/watch?v=' + v.id + '" target="_blank" rel="noopener" title="유튜브에서 보기">↗</a>'
      + '</div>';
  }
  out += '</div></div>';

  out += '<div class="linkrow">';
  out += '<a class="pill" id="ytOpen" href="https://www.youtube.com/watch?v=' + cur.id + '" target="_blank" rel="noopener">유튜브에서 열기 ↗</a>';
  out += '<a class="pill" href="https://www.youtube.com/results?search_query=' + encodeURIComponent(h.en) + '" target="_blank" rel="noopener">유튜브 검색 ↗</a>';
  for (i = 0; i < h.links.length; i++) {
    out += '<a class="pill" href="' + h.links[i].url + '" target="_blank" rel="noopener">' + esc(h.links[i].label) + ' ↗</a>';
  }
  out += '</div>';

  $('info').innerHTML = out;
  $('noteHall').textContent = h.name;
}

/* ------------------------------------------------- 무대 영상 → 오디오 바 (YouTube IFrame Player API)
   실제 영상 화면은 보여주지 않고 소리 재생·제어만 오디오 도크에서 다룬다.
   (YouTube 정책상 완전히 숨기면 재생이 멈출 수 있어, 도크 뒤에 320x180 투명 플레이어를 둚) */
var AB = {
  bar: null, title: null, sub: null, play: null, prev: null, next: null, cur: null, dur: null,
  track: null, fill: null, knob: null, state: null, stateTxt: null, motion: null, mute: null, vol: null,
  open: null, msg: null, host: null,
  apiReady: false, apiLoading: false, player: null, ready: false, pstate: -1, videoId: null,
  volume: 80, muted: false, durSec: 0, curSec: 0, pollAcc: 0, pending: null, err: null, seekDrag: false
};

function abInit() {
  AB.bar = $('audioBar'); AB.title = $('abTitle'); AB.sub = $('abSub'); AB.play = $('abPlay');
  AB.prev = $('abPrev'); AB.next = $('abNext'); AB.cur = $('abCur'); AB.dur = $('abDur');
  AB.track = $('abTrack'); AB.fill = $('abFill'); AB.knob = $('abKnob');
  AB.state = $('abState'); AB.stateTxt = $('abStateTxt'); AB.motion = $('abMotion');
  AB.mute = $('abMute'); AB.vol = $('abVol'); AB.open = $('abOpen'); AB.msg = $('abMsg');
  AB.host = $('ytHost');
}

function fmtClock(s) {
  s = Math.max(0, Math.floor(s || 0));
  var hh = Math.floor(s / 3600), mm = Math.floor((s % 3600) / 60), ss = s % 60;
  function p2(n) { return (n < 10 ? '0' : '') + n; }
  return hh > 0 ? hh + ':' + p2(mm) + ':' + p2(ss) : mm + ':' + p2(ss);
}
function abLenSec(v) {
  var t = (v && v.len) || '', mh = t.match(/(\d+)\s*시간/), mm2 = t.match(/(\d+)\s*분/);
  var sec = (mh ? parseInt(mh[1], 10) * 3600 : 0) + (mm2 ? parseInt(mm2[1], 10) * 60 : 0);
  return sec;
}
function abSetMsg(t) {
  if (!AB.msg) return;
  AB.msg.textContent = t || '';
  AB.msg.classList.toggle('show', !!t);
}

function ensureYTApi() {
  if (AB.apiReady || AB.apiLoading) return;
  AB.apiLoading = true;
  window.onYouTubeIframeAPIReady = function () {
    AB.apiReady = true; AB.apiLoading = false;
    if (AB.pending) { var q = AB.pending; AB.pending = null; abCreatePlayer(q); }
  };
  var sc = document.createElement('script');
  sc.src = 'https://www.youtube.com/iframe_api';
  sc.async = true;
  sc.onerror = function () { AB.apiLoading = false; abSetMsg('유튜브 플레이어를 불러오지 못했습니다. 네트워크를 확인해 주세요.'); };
  document.head.appendChild(sc);
}

function abCreatePlayer(cb) {
  if (AB.ready && AB.player) { cb(); return; }
  AB.pending = cb;
  if (!AB.apiReady) { ensureYTApi(); return; }
  if (AB.player) return; /* 생성 중 — onReady가 대기 중인 cb를 호출 */
  AB.player = new window.YT.Player('ytPlayer', {
    width: 320, height: 180, videoId: '',
    host: 'https://www.youtube-nocookie.com',
    playerVars: { autoplay: 0, controls: 0, disablekb: 1, playsinline: 1, rel: 0, modestbranding: 1, iv_load_policy: 3, fs: 0 },
    events: {
      onReady: function () {
        AB.ready = true;
        try { AB.player.setVolume(AB.volume); } catch (e) {}
        if (AB.pending) { var q = AB.pending; AB.pending = null; q(); }
      },
      onStateChange: abOnState,
      onError: abOnError
    }
  });
}

function abOnState(ev) {
  var st = ev.data;
  AB.pstate = st;
  if (st === 1 || st === 3) {
    MOTION.playing = true;
    abSyncTempo();
    if (st === 1) {
      AB.err = null; abSetMsg('');
      /* 연주가 시작되면 자동으로 객석 소등(실황 조명) */
      if (!state.dark) { state.dark = true; perfTarget = 1; setLightUI(); }
    }
  } else {
    MOTION.playing = false;
    if (st === 5) { try { var d = AB.player.getDuration(); if (d > 0) AB.durSec = d; } catch (e) {} }
  }
  abUpdateUI();
}

function abOnError(ev) {
  AB.err = ev.data;
  MOTION.playing = false;
  var blocked = (ev.data === 101 || ev.data === 150 || ev.data === 100);
  abSetMsg(blocked
    ? '유튜브가 이 영상의 임베드 재생을 막고 있습니다 — ‘유튜브에서 열기 ↗’로 감상해 주세요.'
    : '이 영상은 지금 재생할 수 없습니다 (오류 ' + ev.data + ') — 다음 곡을 누르거나 유튜브에서 열어 주세요.');
  abUpdateUI();
}

function abSyncTempo() {
  var t = tempoFor(nowVideo(hall()));
  MOTION.bpm = t.bpm; MOTION.meter = t.meter;
}

function abSetNow(v) {
  if (!AB.bar) return;
  AB.title.textContent = v.title;
  AB.sub.textContent = v.channel + ' · ' + v.len;
  AB.open.href = 'https://www.youtube.com/watch?v=' + v.id;
  AB.curSec = 0;
  AB.durSec = abLenSec(v);
  AB.err = null; abSetMsg('');
}

function abUpdateUI() {
  if (!AB.bar) return;
  var v = nowVideo(hall());
  var playing = (AB.pstate === 1 || AB.pstate === 3);
  var active = playing || MOTION.preview;
  AB.bar.classList.toggle('playing', playing);
  AB.play.textContent = playing ? '❚❚' : '▶';
  AB.play.setAttribute('aria-label', playing ? '일시정지' : '재생');
  AB.title.textContent = v.title;
  AB.sub.textContent = v.channel + ' · ' + v.len + (AB.err ? ' · 임베드 차단' : '');
  AB.open.href = 'https://www.youtube.com/watch?v=' + v.id;
  AB.cur.textContent = fmtClock(AB.curSec);
  AB.dur.textContent = AB.durSec > 0 ? fmtClock(AB.durSec) : (abLenSec(v) ? fmtClock(abLenSec(v)) : '–:––');
  var f = AB.durSec > 0 ? Math.min(1, AB.curSec / AB.durSec) : 0;
  AB.fill.style.width = (f * 100).toFixed(2) + '%';
  AB.knob.style.left = (f * 100).toFixed(2) + '%';
  AB.track.setAttribute('aria-valuenow', Math.round(f * 100));
  AB.state.classList.toggle('on', active);
  AB.stateTxt.textContent = playing ? '연주 중' : (MOTION.preview ? '모션 미리보기' : '대기 중');
  AB.motion.setAttribute('aria-pressed', MOTION.preview ? 'true' : 'false');
  AB.mute.textContent = (AB.muted || AB.volume === 0) ? '🔇' : '🔊';
}

function abLoad(id, play) {
  AB.videoId = id; AB.err = null; AB.curSec = 0; AB.durSec = 0; abSetMsg('');
  try {
    if (play) AB.player.loadVideoById(id);
    else AB.player.cueVideoById(id);
  } catch (e) {}
  abUpdateUI();
}

function abTogglePlay() {
  var v = nowVideo(hall());
  if (!AB.player || !AB.ready) { playVideo(v.id); return; }
  if (AB.pstate === 1 || AB.pstate === 3) { AB.player.pauseVideo(); return; }
  if (AB.videoId !== v.id) { abLoad(v.id, true); return; }
  if (AB.pstate === 0 || AB.pstate === 5) { try { AB.player.seekTo(0, true); } catch (e) {} }
  AB.player.playVideo();
}

function playVideo(id) {
  state.video[state.hall] = id;
  saveState();
  renderInfo();
  var v = nowVideo(hall());
  abSetNow(v);
  abCreatePlayer(function () {
    AB.player.setVolume(AB.volume);
    abLoad(v.id, true);
  });
  abUpdateUI();
}

function stepVideo(dir) {
  var h = hall(), v = nowVideo(h), idx = 0, n = h.videos.length;
  for (var k = 0; k < n; k++) if (h.videos[k].id === v.id) { idx = k; break; }
  var nv = h.videos[(idx + dir + n) % n];
  var playing = (AB.pstate === 1 || AB.pstate === 3);
  state.video[state.hall] = nv.id;
  saveState();
  renderInfo();
  abSetNow(nv);
  if (AB.ready && AB.player) abLoad(nv.id, playing);
  abUpdateUI();
}

/* 홀을 바꾸면 그 홀의 현재 곡으로 오디오 바를 맞춘다 (재생 중이면 이어서 재생) */
function abOnHallChange() {
  var v = nowVideo(hall());
  var playing = (AB.pstate === 1 || AB.pstate === 3);
  if (playing) abSyncTempo();
  abSetNow(v);
  if (AB.ready && AB.player) abLoad(v.id, playing);
  abUpdateUI();
}

function abTick(dt) {
  if (!AB.player || !AB.ready) return;
  AB.pollAcc += dt;
  if (AB.pollAcc < 0.25) return;
  AB.pollAcc = 0;
  var st = AB.pstate;
  if (st === 1 || st === 2 || st === 5) {
    try {
      if (!AB.seekDrag) {
        var c = AB.player.getCurrentTime() || 0, d = AB.player.getDuration() || 0;
        AB.curSec = c;
        if (d > 0) AB.durSec = d;
      }
      abUpdateUI();
    } catch (e) {}
  }
}

/* --------------------------------------------------------------- 메모 */
function currentNotes() {
  var list = state.notes[state.hall];
  return list && list.length ? list : [];
}
function fmtTime(ts) {
  var d = new Date(ts);
  function p(n) { return (n < 10 ? '0' : '') + n; }
  return d.getFullYear() + '.' + p(d.getMonth() + 1) + '.' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
}
function renderNotes() {
  var h = hall(), list = currentNotes(), out = '', i;
  if (!list.length) {
    out = '<li class="note-empty">아직 메모가 없습니다. 이 홀에서 들은 것을 한 줄로 남겨 보세요.</li>';
  } else {
    for (i = list.length - 1; i >= 0; i--) {
      var n = list[i];
      out += '<li class="note-item"><div><div class="tx">' + esc(n.text) + '</div>'
        + '<div class="mt">' + esc(n.seat || '') + ' · ' + fmtTime(n.ts) + '</div></div>'
        + '<button class="del" type="button" data-del="' + n.ts + '" aria-label="메모 삭제">삭제</button></li>';
    }
  }
  $('noteList').innerHTML = out;
  var total = 0;
  for (var k in state.notes) if (state.notes.hasOwnProperty(k) && state.notes[k]) total += state.notes[k].length;
  $('noteCount').textContent = list.length + '개 (전체 ' + total + '개)';
  $('exportNotes').disabled = (total === 0);
}
function addNote() {
  var ta = $('noteInput');
  var text = ta.value.replace(/\s+$/, '');
  if (!text) { $('noteHint').textContent = '내용을 입력해 주세요.'; ta.focus(); return; }
  if (!state.notes[state.hall]) state.notes[state.hall] = [];
  state.notes[state.hall].push({ text: text, seat: seatInfo(hall(), state.seat).title, ts: Date.now() });
  ta.value = '';
  $('noteHint').textContent = '저장했습니다 · 이 브라우저에만 남습니다';
  saveState(); renderNotes();
}
function deleteNote(ts) {
  var list = state.notes[state.hall] || [], out = [], i;
  for (i = 0; i < list.length; i++) if (String(list[i].ts) !== String(ts)) out.push(list[i]);
  state.notes[state.hall] = out;
  saveState(); renderNotes();
}
function exportNotes() {
  var lines = ['가상 클래식 공연장 · 감상 메모', '내보낸 시각: ' + fmtTime(Date.now()), ''];
  HALLS.forEach(function (h) {
    var list = state.notes[h.id] || [];
    if (!list.length) return;
    lines.push('■ ' + h.name + ' (' + h.en + ')');
    list.forEach(function (n) {
      lines.push('- ' + fmtTime(n.ts) + ' · ' + (n.seat || '') + ' : ' + n.text);
    });
    lines.push('');
  });
  var blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url; a.download = '클래식-감상메모.txt';
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
}

/* ------------------------------------------------------------- 상태 UI */
function setLightUI() {
  var b = $('lightBtn');
  b.setAttribute('aria-pressed', state.dark ? 'true' : 'false');
  $('lightLabel').textContent = state.dark ? '객석 조명 켜기' : '공연 시작';
  $('chipState').textContent = state.dark ? '공연 중 · 객석 소등' : '객석 조명 켜짐';
  $('chipState').className = 'chip' + (state.dark ? ' onair' : '');
  document.body.classList.toggle('dark', state.dark);
}
function toggleLight() {
  state.dark = !state.dark;
  perfTarget = state.dark ? 1 : 0;
  setLightUI();
}

function updateHud() {
  var h = hall(), s = seatInfo(h, state.seat);
  $('chipHall').textContent = h.name;
  $('chipSeat').textContent = pickedSeat ? '내가 고른 좌석' : s.title;
  var note;
  if (VIEW.mode === 'tp') {
    note = state.dark ? '<span class="live-dot"></span>' : '';
    if (AV.stage === 'seated' || AV.stage === 'sit') note += '아바타가 무대를 바라보고 앉았습니다 · <b>W/A/S/D</b> 또는 <b>일어서기</b>';
    else if (AV.stage === 'toSeat') note += '선택한 좌석으로 걸어갑니다…';
    else if (AV.stage === 'stand') note += '일어나는 중…';
    else note += '3인칭 아바타 · <b>W/A/S/D</b> 걷기 · 빈 의자 클릭해 앉기 · 드래그로 둘러보기';
  } else {
    note = (state.dark ? '<span class="live-dot"></span>' : '') + esc(s.dist) + ' · ' + esc(s.note);
  }
  $('hudNote').innerHTML = note;
}

/* ---------------------------------------------------------------- 전환 */
function selectHall(id) {
  if (!findHall(id) || id === state.hall) return;
  state.hall = id; state.seat = 'r';
  pickedSeat = false;
  saveState();
  renderHalls();
  buildHall(id, 'r', true);
  renderSeats(); renderInfo(); renderNotes(); abOnHallChange(); updateHud();
}
function selectSeat(seat) {
  if (SEAT_ORDER.indexOf(seat) < 0) return;
  state.seat = seat;
  pickedSeat = false;
  saveState();
  if (VIEW.mode === 'tp') avatarToPreset(hall(), seat);
  else moveToSeat(hall(), seat, false);
  renderSeats(); updateHud();
}

/* ------------------------------------------------------------- 이벤트 */
var dragging = false, lastX = 0, lastY = 0;

function bindEvents() {
  $('hallList').addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-hall]');
    if (b) selectHall(b.getAttribute('data-hall'));
  });
  $('seatBar').addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-seat]');
    if (b) selectSeat(b.getAttribute('data-seat'));
  });
  $('info').addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('a')) return;
    var v = e.target.closest && e.target.closest('[data-video]');
    if (v) playVideo(v.getAttribute('data-video'));
  });
  $('info').addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var v = e.target.closest && e.target.closest('[data-video]');
    if (v) { e.preventDefault(); playVideo(v.getAttribute('data-video')); }
  });

  $('lightBtn').addEventListener('click', toggleLight);
  $('saveNote').addEventListener('click', addNote);
  $('noteInput').addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); addNote(); }
  });
  $('noteList').addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-del]');
    if (b) deleteNote(b.getAttribute('data-del'));
  });
  $('exportNotes').addEventListener('click', exportNotes);

  /* 오디오 도크 */
  AB.play.addEventListener('click', abTogglePlay);
  AB.prev.addEventListener('click', function () { stepVideo(-1); });
  AB.next.addEventListener('click', function () { stepVideo(1); });
  AB.motion.addEventListener('click', function () {
    MOTION.preview = !MOTION.preview;
    if (MOTION.preview) abSyncTempo();
    abUpdateUI();
  });
  AB.mute.addEventListener('click', function () {
    AB.muted = !AB.muted;
    if (AB.player && AB.ready) { try { if (AB.muted) AB.player.mute(); else AB.player.unMute(); } catch (e) {} }
    abUpdateUI();
  });
  AB.vol.addEventListener('input', function () {
    AB.volume = parseInt(AB.vol.value, 10) || 0;
    if (AB.player && AB.ready) {
      try {
        AB.player.setVolume(AB.volume);
        if (AB.volume > 0 && AB.muted) { AB.muted = false; AB.player.unMute(); }
      } catch (e) {}
    }
    abUpdateUI();
  });
  function abSeekFrac(e) {
    var r = AB.track.getBoundingClientRect();
    return clamp((e.clientX - r.left) / (r.width || 1), 0, 1);
  }
  AB.track.addEventListener('pointerdown', function (e) {
    if (!AB.durSec) return;
    AB.seekDrag = true;
    try { AB.track.setPointerCapture(e.pointerId); } catch (er) {}
    var f = abSeekFrac(e);
    AB.fill.style.width = (f * 100).toFixed(2) + '%';
    AB.knob.style.left = (f * 100).toFixed(2) + '%';
    AB.cur.textContent = fmtClock(f * AB.durSec);
  });
  AB.track.addEventListener('pointermove', function (e) {
    if (!AB.seekDrag) return;
    var f = abSeekFrac(e);
    AB.fill.style.width = (f * 100).toFixed(2) + '%';
    AB.knob.style.left = (f * 100).toFixed(2) + '%';
    AB.cur.textContent = fmtClock(f * AB.durSec);
  });
  function abEndSeek(e) {
    if (!AB.seekDrag) return;
    AB.seekDrag = false;
    var f = abSeekFrac(e);
    if (AB.player && AB.ready && AB.durSec > 0) {
      try { AB.player.seekTo(f * AB.durSec, true); } catch (er) {}
      AB.curSec = f * AB.durSec;
    }
    abUpdateUI();
  }
  AB.track.addEventListener('pointerup', abEndSeek);
  AB.track.addEventListener('pointercancel', function () { AB.seekDrag = false; abUpdateUI(); });
  AB.track.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault(); e.stopPropagation();
    if (!AB.player || !AB.ready || AB.durSec <= 0) return;
    var c = clamp(AB.curSec + (e.key === 'ArrowRight' ? 5 : -5), 0, AB.durSec);
    try { AB.player.seekTo(c, true); } catch (er) {}
    AB.curSec = c; abUpdateUI();
  });

  /* 시점 전환 · 일어서기 */
  if ($('viewFp')) $('viewFp').addEventListener('click', function () { setView('fp'); });
  if ($('viewTp')) $('viewTp').addEventListener('click', function () { setView('tp'); });
  if ($('standBtn')) $('standBtn').addEventListener('click', function () { standUp(); });

  /* 마우스 둘러보기 */
  var downX = 0, downY = 0, dragDist = 0;
  canvasEl.addEventListener('pointerdown', function (e) {
    dragging = true; lastX = e.clientX; lastY = e.clientY;
    downX = e.clientX; downY = e.clientY; dragDist = 0;
    canvasEl.classList.add('dragging');
    try { canvasEl.setPointerCapture(e.pointerId); } catch (err) {}
  });
  canvasEl.addEventListener('pointermove', function (e) {
    if (!dragging) {
      var ch = pickSeat(e.clientX, e.clientY);
      if (ch !== hoverSeat) {
        hoverSeat = ch;
        canvasEl.style.cursor = ch ? 'pointer' : 'grab';
        if (ch) $('hudNote').innerHTML = '클릭해 이 좌석에 앉기';
        else updateHud();
      }
      return;
    }
    var dx = e.clientX - lastX, dy = e.clientY - lastY;
    lastX = e.clientX; lastY = e.clientY;
    dragDist += Math.abs(dx) + Math.abs(dy);
    if (tween) return;
    cam.yaw -= dx * 0.0034;
    cam.pitch = clamp(cam.pitch - dy * 0.0032, VIEW.mode === 'tp' ? -1.0 : -1.15, VIEW.mode === 'tp' ? 0.72 : 1.05);
  });
  function endDrag(e) {
    var wasClick = dragging && dragDist < 6;
    dragging = false;
    canvasEl.classList.remove('dragging');
    try { canvasEl.releasePointerCapture(e.pointerId); } catch (err) {}
    if (wasClick) {
      var ch = pickSeat(e.clientX, e.clientY);
      if (ch) sitAtSeat(ch);
    }
  }
  canvasEl.addEventListener('pointerup', endDrag);
  canvasEl.addEventListener('pointercancel', function (e) {
    dragging = false;
    canvasEl.classList.remove('dragging');
    try { canvasEl.releasePointerCapture(e.pointerId); } catch (err) {}
  });
  canvasEl.addEventListener('pointerleave', function () {
    if (!dragging) { hoverSeat = null; canvasEl.style.cursor = 'grab'; updateHud(); }
  });
  canvasEl.addEventListener('wheel', function (e) {
    e.preventDefault();
    if (tween) return;
    if (VIEW.mode === 'tp') { VIEW.distWant = clamp(VIEW.distWant + e.deltaY * 0.004, 1.6, 8); return; }
    cam.fov = clamp(cam.fov + e.deltaY * 0.012, 30, 88);
  }, { passive: false });

  /* 키보드 */
  document.addEventListener('keydown', function (e) {
    var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea') return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var idx = parseInt(e.key, 10);
    if (idx >= 1 && idx <= HALLS.length) { selectHall(HALLS[idx - 1].id); return; }
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      var cur = SEAT_ORDER.indexOf(state.seat);
      var next = e.key === 'ArrowRight' ? (cur + 1) % SEAT_ORDER.length : (cur - 1 + SEAT_ORDER.length) % SEAT_ORDER.length;
      selectSeat(SEAT_ORDER[next]);
      return;
    }
    if (e.key === 'l' || e.key === 'L') { toggleLight(); return; }
    if (e.key === 'n' || e.key === 'N') { $('noteInput').focus(); return; }
    var kw = e.key.toLowerCase();
    if (kw === 'v') { setView(VIEW.mode === 'tp' ? 'fp' : 'tp'); return; }
    if (e.key === ' ' || e.code === 'Space') {
      if (AV.stage === 'seated') { e.preventDefault(); standUp(); }
      return;
    }
    if (kw === 'w' || kw === 'a' || kw === 's' || kw === 'd') {
      keysDown[kw] = true;
      e.preventDefault();
      return;
    }
    if (e.key === 'Escape') { var s = document.getElementById('helpModal'); if (s) s.remove(); }
  });

  document.addEventListener('keyup', function (e) {
    var k = e.key.toLowerCase();
    if (keysDown[k]) keysDown[k] = false;
  });
  window.addEventListener('blur', function () { keysDown = {}; });

  /* 도움말 */
  $('helpBtn').addEventListener('click', showHelp);

  window.addEventListener('resize', resize);
  if (window.ResizeObserver) new ResizeObserver(resize).observe(viewportEl);
  /* 탭을 떠났다 돌아오면 브라우저가 비워 버린 캔버스 텍스처를 되살린다 */
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) { reviveAllTextures(); if (current) applyPerf(perf, true); }
  });
  window.addEventListener('focus', function () { reviveAllTextures(); });
}

function showHelp() {
  var old = document.getElementById('helpModal');
  if (old) { old.remove(); return; }
  var d = document.createElement('div');
  d.id = 'helpModal';
  d.style.cssText = 'position:fixed;inset:0;z-index:100;background:rgba(4,4,8,.78);display:flex;align-items:center;justify-content:center;padding:20px';
  d.innerHTML = '<div style="max-width:460px;background:#12121a;border:1px solid #34343f;border-radius:14px;padding:20px 22px;color:#e7e1d5;font-size:13.5px;line-height:1.85">'
    + '<h3 style="font-family:var(--serif);font-size:19px;margin-bottom:10px">이용 안내</h3>'
    + '<p>· 마우스를 <b>끌면</b> 고개를 돌려 천장·객석·무대를 360°로 봅니다.<br>'
    + '· <b>휠</b>은 시야를 당기고 밉니다(시점에 따라 줌·거리).<br>'
    + '· 위의 <b>1인칭 / 3인칭 아바타</b>로 시점을 바꿉니다. <kbd>V</kbd> 키도 같은 역할입니다.<br>'
    + '· 3인칭에서는 정장 차림 아바타가 걸어 다니고, 빈 의자를 <b>클릭</b>하면 걸어가 무대를 보며 앉습니다. <b>W/A/S/D</b>로 직접 걷고, 앉은 뒤 <b>W/A/S/D</b>·<b>Space</b>·<b>일어서기</b>로 일어납니다.<br>'
    + '· 왼쪽에서 홀을, 아래에서 <b>좌석 4곳</b>을 바꿉니다.<br>'
    + '· 객석 의자를 <b>클릭</b>하면 그 자리로 걸어가 앉습니다. <b>W/A/S/D</b>로 직접 걸어 다닐 수 있습니다.<br>'
    + '· 위의 <b>공연 시작</b>을 누르면 객석 조명과 샹들리에가 꺼지고 무대 조명만 남습니다.<br>'
    + '· 아래 <b>오디오 바</b>에서 <b>▶</b>를 누르면 유튜브 공식 실황의 <b>소리</b>가 재생됩니다(영상 화면은 띄우지 않습니다). 재생 중에는 객석이 어두워지고 오케스트라·지휘자가 실제로 연주하듯 움직입니다.<br>'
    + '· 소리 없이 움직임만 보려면 오디오 바의 <b>모션 미리보기</b>를 켜세요. 곡 목록을 누르면 그 곡으로 바뀝니다.<br>'
    + '· 메모는 이 브라우저에만 저장됩니다.</p>'
    + '<div style="display:flex;justify-content:flex-end;margin-top:14px"><button class="btn btn-gold" id="helpClose" type="button">닫기</button></div></div>';
  document.body.appendChild(d);
  d.addEventListener('click', function (e) { if (e.target === d) d.remove(); });
  var c = document.getElementById('helpClose');
  if (c) c.addEventListener('click', function () { d.remove(); });
}

/* ------------------------------------------------------------- 렌더 루프 */
var clock = new T.Clock();
var fovDirty = true;
var frameAcc = 0, frameCount = 0;

function resize() {
  var w = viewportEl.clientWidth || 1, hh = viewportEl.clientHeight || 1;
  renderer.setSize(w, hh, false);
  camera.aspect = w / hh;
  camera.updateProjectionMatrix();
}

function lerp(a, b, t) { return a + (b - a) * t; }

function updateCamera(dt) {
  if (VIEW.mode === 'tp') { updateTpCamera(dt); return; }
  if (tween) {
    tween.t += dt;
    var k = Math.min(1, tween.t / tween.dur);
    var e = easeInOut(k);
    var f = tween.from, to = tween.to;
    cam.pos.set(lerp(f.x, to.x, e), lerp(f.y, to.y, e), lerp(f.z, to.z, e));
    cam.yaw = lerp(f.yaw, to.yaw, e);
    cam.pitch = lerp(f.pitch, to.pitch, e);
    cam.fov = lerp(f.fov, to.fov, e);
    if (k >= 1) tween = null;
  }
  camera.position.copy(cam.pos);
  if (!tween && !dragging) {
    var tt = performance.now() * 0.00021;
    camera.rotation.set(cam.pitch + Math.sin(tt * 1.7) * 0.0032, cam.yaw + Math.cos(tt * 1.27) * 0.0042, 0);
  } else {
    camera.rotation.set(cam.pitch, cam.yaw, 0);
  }
  if (Math.abs(camera.fov - cam.fov) > 0.01) {
    camera.fov = cam.fov;
    camera.updateProjectionMatrix();
  }
}

function tick() {
  requestAnimationFrame(tick);
  var dt = Math.min(0.06, clock.getDelta());

  if (Math.abs(perf - perfTarget) > 0.0005) {
    perf += (perfTarget - perf) * Math.min(1, dt * 2.6);
    applyPerf(perf);
  }
  abTick(dt);
  updateOrchestraMotion(dt);
  if (current && current.dust) {
    var tt2 = performance.now() * 0.00006;
    current.dust.rotation.y = tt2 * 0.4;
    current.dust.position.y = Math.sin(tt2 * 1.7) * 0.06;
  }
  walkStep(dt);
  updateAvatar(dt);
  updateCamera(dt);
  renderer.render(scene, camera);

  /* 저사양 대비 자동 해상도 조정 */
  frameAcc += dt; frameCount++;
  if (frameAcc > 2.5) {
    var fps = frameCount / frameAcc;
    lastFps = fps;
    if (fps < 42 && renderer.getPixelRatio() > 1.0) {
      renderer.setPixelRatio(1.0);
      resize();
    }
    frameAcc = 0; frameCount = 0;
  }
}

/* ---------------------------------------------------------------- 시작 */
function init() {
  loadState();
  VIEW.mode = state.view === 'fp' ? 'fp' : 'tp';
  resize();
  renderHalls();
  renderSeats();
  buildAvatar();
  buildHall(state.hall, state.seat, true);
  renderInfo();
  renderNotes();
  abInit();
  abSetNow(nowVideo(hall()));
  abUpdateUI();
  updateHud();
  setLightUI();
  viewUI();
  showStand(false);
  if (avLight) avLight.visible = VIEW.mode === 'tp';
  perf = perfTarget = state.dark ? 1 : 0;
  applyPerf(perf, true);
  bindEvents();
  setTimeout(function () { bootEl.classList.add('hide'); }, 400);
  tick();
}

/* 진단용(읽기 전용) — 렌더 상태 확인에 사용 */
window.__hall = {
  scene: scene, renderer: renderer, camera: camera, cam: cam, state: state, HALLS: HALLS, AV: AV, VIEW: VIEW,
  errors: [],
  view: function (m) { setView(m); },
  stand: function () { standUp(); },
  avInfo: function () {
    return {
      mode: VIEW.mode, stage: AV.stage, seated: !!AV.seated, sitT: Math.round(AV.sitT * 100) / 100,
      heading: Math.round(AV.heading * 100) / 100, dist: Math.round(VIEW.dist * 100) / 100,
      pos: [Math.round(AV.pos.x * 100) / 100, Math.round(AV.pos.y * 100) / 100, Math.round(AV.pos.z * 100) / 100],
      chair: AV.chair ? [Math.round(AV.chair.x * 100) / 100, Math.round(AV.chair.y * 100) / 100, Math.round(AV.chair.z * 100) / 100] : null,
      camYaw: Math.round(cam.yaw * 100) / 100, camPitch: Math.round(cam.pitch * 100) / 100,
      camPos: [Math.round(camera.position.x * 100) / 100, Math.round(camera.position.y * 100) / 100, Math.round(camera.position.z * 100) / 100],
      standBtn: ($('standBtn') || {}).style ? $('standBtn').style.display !== 'none' : null,
      errors: window.__hall.errors.length
    };
  },
  info: function () {
    return {
      halls: HALLS.length, hall: state.hall, seat: state.seat, dark: state.dark,
      children: scene.children.length, calls: renderer.info.render.calls,
      triangles: renderer.info.render.triangles, fov: Math.round(cam.fov),
      pos: [Math.round(cam.pos.x), Math.round(cam.pos.y), Math.round(cam.pos.z)],
      buildMs: Math.round(lastBuildMs), fps: Math.round(lastFps),
      seats: current && current.chairs ? current.chairs.length : 0,
      cursor: canvasEl.style.cursor, hoverSeat: !!hoverSeat,
      seatMesh: !!(current && current.seatMesh),
      pickAt: function (x, y) {
        var c = pickSeat(x, y);
        return c ? [Math.round(c.x * 10) / 10, Math.round(c.y * 10) / 10, Math.round(c.z * 10) / 10] : null;
      }
    };
  },
  audio: function () {
    return {
      ready: AB.ready, apiReady: AB.apiReady, state: AB.pstate, videoId: AB.videoId,
      cur: Math.round(AB.curSec * 10) / 10, dur: Math.round(AB.durSec * 10) / 10,
      err: AB.err, volume: AB.volume, muted: AB.muted,
      bpm: MOTION.bpm, meter: MOTION.meter,
      playing: MOTION.playing, preview: MOTION.preview, amp: Math.round(MOTION.amp * 100) / 100,
      beat: Math.round(MOTION.beat * 100) / 100, ytHost: AB.host ? AB.host.getBoundingClientRect().width : 0
    };
  },
  motionProbe: function () {
    if (!current) return null;
    var out = {
      amp: Math.round(MOTION.amp * 100) / 100, beat: Math.round(MOTION.beat * 100) / 100,
      sets: current.motionSets ? current.motionSets.length : 0, musicians: current.musicians ? current.musicians.length : 0,
      batonZ: current.baton ? Math.round(current.baton.rotation.z * 1000) / 1000 : null,
      armR: current.condArmR ? [Math.round(current.condArmR.rotation.x * 1000) / 1000, Math.round(current.condArmR.rotation.z * 1000) / 1000] : null,
      armL: current.condArmL ? [Math.round(current.condArmL.rotation.x * 1000) / 1000, Math.round(current.condArmL.rotation.z * 1000) / 1000] : null,
      pos: []
    };
    if (current.motionSets) {
      var got = { body: false, bow: false, stick: false, inst: false };
      for (var i = 0; i < current.motionSets.length; i++) {
        var mset = current.motionSets[i], item = null;
        for (var j = 0; j < mset.list.length; j++) {
          var it = mset.list[j];
          if (it.a && it.a.t === 'bow' && !got.bow) { item = { k: 'bow', j: j }; got.bow = true; break; }
          if (it.a && it.a.t === 'stick' && !got.stick) { item = { k: 'stick', j: j }; got.stick = true; break; }
          if (it.a && it.a.t === 'inst' && !got.inst) { item = { k: 'inst', j: j }; got.inst = true; break; }
          if (it.a && it.a.t === 'body' && !got.body) { item = { k: 'body', j: j }; got.body = true; break; }
        }
        if (!item) continue;
        var m4b = new T.Matrix4();
        mset.im.getMatrixAt(item.j, m4b);
        var eb = m4b.elements;
        out.pos.push({ k: item.k, p: [Math.round(eb[12] * 1000) / 1000, Math.round(eb[13] * 1000) / 1000, Math.round(eb[14] * 1000) / 1000], rz: Math.round(eb[1] * 1000) / 1000, rx: Math.round(eb[9] * 1000) / 1000 });
      }
    }
    return out;
  }
};

window.addEventListener('error', function (e) {
  try { if (window.__hall && window.__hall.errors) window.__hall.errors.push(String(e.message || e)); } catch (err) {}
  if (!bootEl) return;
  bootEl.classList.remove('hide');
  bootMsg.innerHTML = '3D 장면을 그리는 중 문제가 생겼습니다.<br><span style="color:#c88">'
    + esc(e.message || '알 수 없는 오류') + '</span><br>새로고침해 주세요.';
});

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
