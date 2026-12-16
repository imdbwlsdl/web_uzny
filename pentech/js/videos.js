/* 옥상남TV 영상 정리
   - pentech.kr 메인·기술 페이지에 연결된 영상만 모음
   - 제목은 유튜브 제목에서 해시태그와 "by (주)펜테크" 꼬리말을 뺀 것
   - cat: roof 지붕 / wall 외벽 / floor 바닥·도로 / poly 폴리우레아 / aireka 에어레카 / story 회사 이야기
   - apt: true 이면 아파트 현장 (관리소장에게 먼저 보여줄 영상) */
window.PT_VIDEOS = [
  { id: '7xTBTR9cNz8', cat: 'roof', apt: true, title: '부산 용호동 LG메트로시티 아파트 Before VS After' },
  { id: 'IXmismGm7_Q', cat: 'roof', apt: true, title: '부산 가야반도 보라빌아파트 슁글 준공 — 시공사·감리 인터뷰, 드론 영상' },
  { id: 'L6ZxXGyxnkU', cat: 'roof', apt: true, title: '잠실 아파트 시공 전후 점검 — 금속기와의 심각한 누수를 방수합니다' },
  { id: '36cPU5Ue2kc', cat: 'roof', apt: true, title: '탑층 세대 누수 원인, 여기를 제대로 잡아야 합니다' },
  { id: 'dzRLmCX-Hfs', cat: 'roof', apt: true, title: '아파트 관리비, 쓸 데가 없네요 — 슁글 방수 유지보수' },
  { id: 'A-2iZnkZ9Fo', cat: 'roof', title: '충격 현장! 우레탄에 다 속았습니다 — 옥상 방수' },
  { id: '5wDimuh709A', cat: 'roof', title: '까다로운 학교 방수 3회 연속 시공 비결 (서해 삼육고)' },
  { id: 'wSZ9GYbHfoA', cat: 'roof', title: '준공검사 — 슬라브 지붕 방수공법 비교 (평택 남부문화예술회관)' },
  { id: 'D3QtLHcFpRU', cat: 'roof', title: '누수 해결의 핵심 단계는 함침 — 금속기와 박공지붕 시공 과정' },
  { id: 'B-rcjBJYnp0', cat: 'roof', title: '루프가드 방수공법, 칼라강판 지붕에도 딱이야!' },
  { id: 'MAEPgp0Gw-Y', cat: 'roof', title: '반영구라던 칼라강판 지붕 누수 (경기도 언어 교육 연수원)' },
  { id: 'byK9A3CIBiQ', cat: 'roof', title: '샌드위치 패널 지붕 누수 — 루프가드로 방수, 시공 전·후' },
  { id: 'lQAzrXGMaAk', cat: 'roof', title: '태백 일반주택 옥상 — 루프가드 셀프 시공 사례' },
  { id: 'ISUK2pOaM4U', cat: 'roof', title: '파라펫 시공 방법' },
  { id: 'MaaetyKECRM', cat: 'roof', title: '파라펫 시공 영상' },

  { id: 'frrHIi2P1YI', cat: 'wall', apt: true, title: 'ALC 블록, 낙하하는 무기입니다 (만수동 금호아파트)' },
  { id: 'ACqCK0UZCUY', cat: 'wall', apt: true, title: '재도장 1급 수성페인트를 포기한 이유 (용인 김량장동 금호어울림)' },
  { id: 'VmghBW3ZedI', cat: 'wall', apt: true, title: '충격! 아파트 외벽, 무너지지 않은 게 다행' },
  { id: 'ntsHWE8hDDk', cat: 'wall', title: '일반 수성페인트 vs 루프가드 방수페인트 내오염도 비교' },
  { id: 'V4QDc69Y6RM', cat: 'wall', title: '프리미엄 방수페인트 월터가드' },
  { id: 'p4hQ7C6Scuk', cat: 'wall', title: '골치 아픈 드라이비트 외벽, 방수 공사' },
  { id: 'Q53Yk9m1zrI', cat: 'wall', title: '미국 드라이비트의 문제점' },
  { id: 'Pkct9eI18U4', cat: 'wall', title: '지은 지 60년 넘은 주택, 루프가드로 보수가 될까?' },
  { id: 'RK4e4IPsM9w', cat: 'wall', title: 'ALC 벽체 누수, 해결 방법이 있습니다' },
  { id: 'rB2B1vz7nBY', cat: 'wall', title: '타일 방수 깔끔하게 처리하는 방법 (부천 대우테크노파크)' },
  { id: 'yrR0ezoFB0Q', cat: 'wall', title: '작업 공간이 안 나온다고요? 타일 외벽 방수' },
  { id: '9_TeIpvfIEc', cat: 'wall', title: '적벽돌에 제발 발수제 좀 뿌리지 마세요' },
  { id: 'oAe9cH9k5Vg', cat: 'wall', title: '적벽돌 방수 도장 — 누수와 도장을 동시에' },
  { id: 'QBQfyFJxImQ', cat: 'wall', title: '현명한 목사님의 선택 — 적벽돌 방수' },

  { id: 'lHHShmBjngA', cat: 'floor', apt: true, title: '도대체 무엇에 쓰는 물건인고? — 펜터가드 지하주차장 공사' },
  { id: 'Vy4Rze32DPk', cat: 'floor', title: '바닥 공사를 함부로 해서 생긴 일 — 펜터가드' },
  { id: '4mUDoZ0Jqx4', cat: 'floor', title: '3무 1통 — 냄새 없는 주차장·창고 바닥 공사, 펜터가드' },
  { id: 'FCAdFuHo1nE', cat: 'floor', title: '나라장터 종합쇼핑몰 도막형 바닥재 스텐실 시공 영상' },

  { id: 'sOnqqD5pO6A', cat: 'poly', title: '폭로합니다, 에폭시 추방! 폴리우레아는 다릅니다' },
  { id: 'wRLu0gqleZE', cat: 'poly', title: '폴리우레아 옥상 방수 시리즈 1/3 (인천환경공단)' },
  { id: 'm5jXJ_SRzWg', cat: 'poly', title: '아스팔트 시트, 이걸 방수라고 하지 마세요 (남동부수도사업소)' },

  { id: 'b615Dmhrm4k', cat: 'aireka', apt: true, title: 'AI 시대, 재도장 건물 유지보수 시장 판 바꾼다 — 에어레카 출범식' },

  { id: 'TZEl1Kzfe8k', cat: 'story', title: '돈보다 약속이 중요했습니다 — 루프가드·월터가드 방수페인트 수출' },
];

window.PT_CATS = {
  roof: '지붕 · 루프가드',
  wall: '외벽 · 월터가드',
  floor: '바닥 · 펜터가드 · 로드가드',
  poly: '방수재 · 폴리우레아',
  aireka: '검사 · 에어레카',
  story: '펜테크 이야기',
};
window.PT_VIDEOS.forEach(v => (v.tagLabel = window.PT_CATS[v.cat]));
