/* =============================================
   이재희 포트폴리오 — main.js
   ============================================= */

/* ── Text Scramble ──
   히어로 이름(JAEHEE LEE)의 글자 해독 효과는 React Bits DecryptedText를
   포팅한 assets/js/decrypted-text.js로 옮겼다. (이 파일이 끝나면 그쪽이
   herotext-ready 이벤트를 쏴서 FuzzyText 연동도 그대로 이어진다.) */

/* ── Gallery Data ── */
const galleryItems = [
  // 블로그 스킨
  { src: 'assets/images/graphic/blog/seoulssuk-naver-blog-skin.png', category: 'blog', title: '서울숙면치과 네이버 블로그 스킨', desc: '네이버 블로그 스킨 디자인' },
  // 배너
  { src: 'assets/images/graphic/banner/banner-2026-11-06-05.jpg', category: 'banner', title: '도담한방병원 여성 제모 이벤트', desc: '11월 오픈 프로모션 상세 배너' },
  { src: 'assets/images/graphic/banner/banner-2026-11-06-04.jpg', category: 'banner', title: '도담한방병원 남성 제모 이벤트', desc: '11월 오픈 프로모션 상세 배너' },
  { src: 'assets/images/graphic/banner/banner-2026-11-06-03.jpg', category: 'banner', title: '도담한방병원 엘라비에 리투오', desc: '병원 시술 프로모션 상세 배너' },
  { src: 'assets/images/graphic/banner/banner-2026-11-06-02.png', category: 'banner', title: 'AI 제품 광고 영상', desc: '뷰티 제품 SNS 홍보 배너' },
  { src: 'assets/images/graphic/banner/banner-2026-11-06-01.png', category: 'banner', title: 'AI 광고 영상 제작', desc: '광고 영상 제작 서비스 프로모션 배너' },
  // 패키지
  { src: 'assets/images/graphic/package/tofu.jpg', category: 'package', title: '두부만드는집', desc: '패키지 디자인' },
  // 로고
  { src: 'assets/images/graphic/logo/더마름다이어트_로고.png', category: 'logo', title: '더마름다이어트 로고', desc: '로고 디자인' },
  // 상세페이지
  { src: 'assets/images/graphic/detail/교보핫트랙스_북프렌즈_모바일.jpg', category: 'detail', title: '교보핫트랙스 북프렌즈 모바일', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_북프렌즈_PC.jpg', category: 'detail', title: '교보핫트랙스 북프렌즈 PC', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_로투스_모바일.jpg', category: 'detail', title: '교보핫트랙스 로투스 모바일', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_로투스_PC.jpg', category: 'detail', title: '교보핫트랙스 로투스 PC', desc: '상세페이지 디자인' },
  // 사진촬영
  { src: 'assets/images/graphic/photo/아데스카_사진촬영.png', category: 'photo', title: '아데스카 사진촬영', desc: '사진촬영' },
  // 패키지
  { src: 'assets/images/graphic/package/더마름다이어트_패키지_젤리.jpg', category: 'package', title: '더마름다이어트 패키지 젤리', desc: '패키지 디자인' },
  { src: 'assets/images/graphic/package/더마름다이어트_패키지_파우더.jpg', category: 'package', title: '더마름다이어트 패키지 파우더', desc: '패키지 디자인' },
  { src: 'assets/images/graphic/package/더마름다이어트_패키지_쇼핑백.jpg', category: 'package', title: '더마름다이어트 패키지 쇼핑백', desc: '패키지 디자인' },
  { src: 'assets/images/graphic/package/더마름다이어트_패키지_물병.jpg', category: 'package', title: '더마름다이어트 패키지 물병', desc: '패키지 디자인' },
  { src: 'assets/images/graphic/package/가인미가_패키지_달력_2.jpg', category: 'package', title: '가인미가 패키지 달력 2', desc: '패키지 디자인' },
  { src: 'assets/images/graphic/package/더마름다이어트_패키지_마스크팩.jpg', category: 'package', title: '더마름다이어트 패키지 마스크팩', desc: '패키지 디자인' },
  { src: 'assets/images/graphic/package/더마름다이어트_패키지_든든한끼.jpg', category: 'package', title: '더마름다이어트 패키지 든든한끼', desc: '패키지 디자인' },
  { src: 'assets/images/graphic/package/가인미가_패키지_달력_1.png', category: 'package', title: '가인미가 패키지 달력 1', desc: '패키지 디자인' },
  { src: 'assets/images/graphic/package/더마름다이어트_인쇄물_고객관리차트_2.jpg', category: 'package', title: '더마름다이어트 인쇄물 고객관리차트 2', desc: '패키지 디자인' },
  { src: 'assets/images/graphic/package/더마름다이어트_인쇄물_고객관리차트_1.jpg', category: 'package', title: '더마름다이어트 인쇄물 고객관리차트 1', desc: '패키지 디자인' },
  // 배너
  { src: 'assets/images/graphic/banner/더마름다이어트_SNS_광고배너.jpg', category: 'banner', title: '더마름다이어트 SNS 광고배너', desc: 'SNS 피드 디자인' },
  { src: 'assets/images/graphic/banner/더마름다이어트_SNS_그랜드오픈배너_2.jpg', category: 'banner', title: '더마름다이어트 SNS 그랜드오픈배너 2', desc: 'SNS 피드 디자인' },
  { src: 'assets/images/graphic/banner/더마름다이어트_SNS_그랜드오픈배너_1.jpg', category: 'banner', title: '더마름다이어트 SNS 그랜드오픈배너 1', desc: 'SNS 피드 디자인' },
  { src: 'assets/images/graphic/banner/가인미가_SNS_신부관리.jpg', category: 'banner', title: '가인미가 SNS 신부관리', desc: 'SNS 피드 디자인' },
  { src: 'assets/images/graphic/banner/더마름다이어트_SNS_봄날의신부.jpg', category: 'banner', title: '더마름다이어트 SNS 봄날의신부', desc: 'SNS 피드 디자인' },
  { src: 'assets/images/graphic/banner/가인미가_SNS_시크릿쿠폰.jpg', category: 'banner', title: '가인미가 SNS 시크릿쿠폰', desc: 'SNS 피드 디자인' },
  { src: 'assets/images/graphic/banner/더마름다이어트_SNS_서포터즈.jpg', category: 'banner', title: '더마름다이어트 SNS 서포터즈', desc: 'SNS 피드 디자인' },
  { src: 'assets/images/graphic/banner/가인미가_SNS_첫방문이벤트.jpg', category: 'banner', title: '가인미가 SNS 첫방문이벤트', desc: 'SNS 피드 디자인' },
  { src: 'assets/images/graphic/banner/가인미가_SNS_코스메틱배너_3.jpg', category: 'banner', title: '가인미가 SNS 코스메틱배너 3', desc: 'SNS 피드 디자인' },
  { src: 'assets/images/graphic/banner/가인미가_SNS_코스메틱배너_2.jpg', category: 'banner', title: '가인미가 SNS 코스메틱배너 2', desc: 'SNS 피드 디자인' },
  { src: 'assets/images/graphic/banner/가인미가_SNS_코스메틱배너_1.jpg', category: 'banner', title: '가인미가 SNS 코스메틱배너 1', desc: 'SNS 피드 디자인' },
  { src: 'assets/images/graphic/banner/더마름다이어트_SNS_인바디후기.jpg', category: 'banner', title: '더마름다이어트 SNS 인바디후기', desc: 'SNS 피드 디자인' },
  { src: 'assets/images/graphic/banner/가인미가_SNS_리뷰왕이벤트_1.jpg', category: 'banner', title: '가인미가 SNS 리뷰왕이벤트 1', desc: 'SNS 피드 디자인' },
  { src: 'assets/images/graphic/banner/더마름다이어트_SNS_그랜드오픈_1.jpg', category: 'banner', title: '더마름다이어트 SNS 그랜드오픈 1', desc: 'SNS 피드 디자인' },
  { src: 'assets/images/graphic/banner/가인미가_SNS_이벤트.jpg', category: 'banner', title: '가인미가 SNS 이벤트', desc: 'SNS 피드 디자인' },
  { src: 'assets/images/graphic/banner/더마름다이어트_SNS_이벤트.jpg', category: 'banner', title: '더마름다이어트 SNS 이벤트', desc: 'SNS 피드 디자인' },
  { src: 'assets/images/graphic/banner/가인미가_SNS_쪼여준다_2.jpg', category: 'banner', title: '가인미가 SNS 쪼여준다 2', desc: 'SNS 피드 디자인' },
  { src: 'assets/images/graphic/banner/가인미가_SNS_쪼여준다_1.jpg', category: 'banner', title: '가인미가 SNS 쪼여준다 1', desc: 'SNS 피드 디자인' },
  { src: 'assets/images/graphic/banner/가인미가_SNS_헤이가인미가.jpg', category: 'banner', title: '가인미가 SNS 헤이가인미가', desc: 'SNS 피드 디자인' },
  { src: 'assets/images/graphic/banner/가인미가_SNS_환승얼굴.jpg', category: 'banner', title: '가인미가 SNS 환승얼굴', desc: 'SNS 피드 디자인' },
  // 웹디자인
  { src: 'assets/images/graphic/web/더마름다이어트_메인홈_7.png', category: 'web', title: '더마름다이어트 메인홈 7', desc: '웹 디자인' },
  { src: 'assets/images/graphic/web/더마름다이어트_메인홈_6.png', category: 'web', title: '더마름다이어트 메인홈 6', desc: '웹 디자인' },
  { src: 'assets/images/graphic/web/더마름다이어트_메인홈_5.jpg', category: 'web', title: '더마름다이어트 메인홈 5', desc: '웹 디자인' },
  { src: 'assets/images/graphic/web/더마름다이어트_메인홈_4.jpg', category: 'web', title: '더마름다이어트 메인홈 4', desc: '웹 디자인' },
  { src: 'assets/images/graphic/web/더마름다이어트_메인홈_3.jpg', category: 'web', title: '더마름다이어트 메인홈 3', desc: '웹 디자인' },
  { src: 'assets/images/graphic/web/더마름다이어트_메인홈_2.jpg', category: 'web', title: '더마름다이어트 메인홈 2', desc: '웹 디자인' },
  { src: 'assets/images/graphic/web/더마름다이어트_메인홈_1.jpg', category: 'web', title: '더마름다이어트 메인홈 1', desc: '웹 디자인' },
  { src: 'assets/images/graphic/web/가인미가_메인홈_6.png', category: 'web', title: '가인미가 메인홈 6', desc: '웹 디자인' },
  { src: 'assets/images/graphic/web/가인미가_메인홈_7.png', category: 'web', title: '가인미가 메인홈 7', desc: '웹 디자인' },
  { src: 'assets/images/graphic/web/가인미가_메인홈_5.png', category: 'web', title: '가인미가 메인홈 5', desc: '웹 디자인' },
  { src: 'assets/images/graphic/web/가인미가_메인홈_4.png', category: 'web', title: '가인미가 메인홈 4', desc: '웹 디자인' },
  { src: 'assets/images/graphic/web/가인미가_메인홈_3.png', category: 'web', title: '가인미가 메인홈 3', desc: '웹 디자인' },
  { src: 'assets/images/graphic/web/가인미가_메인홈_2.png', category: 'web', title: '가인미가 메인홈 2', desc: '웹 디자인' },
  { src: 'assets/images/graphic/web/가인미가_메인홈_1.png', category: 'web', title: '가인미가 메인홈 1', desc: '웹 디자인' },
  // 로고
  { src: 'assets/images/graphic/logo/대한명품감정원_로고.jpg', category: 'logo', title: '대한명품감정원 로고', desc: '로고 디자인' },
  // 상세페이지
  { src: 'assets/images/graphic/detail/한우먹는날_한우등심양념구이.jpg', category: 'detail', title: '한우먹는날 한우등심양념구이', desc: '상세페이지 디자인' },
  // 배너
  { src: 'assets/images/graphic/banner/온다패션_채용공고이미지_2.jpg', category: 'banner', title: '온다패션 채용공고이미지 2', desc: 'SNS 피드 디자인' },
  { src: 'assets/images/graphic/banner/온다패션_채용공고이미지_1.jpg', category: 'banner', title: '온다패션 채용공고이미지 1', desc: 'SNS 피드 디자인' },
  // 상세페이지
  { src: 'assets/images/graphic/detail/이수연코스메틱_상세페이지_클렌징파우더.jpg', category: 'detail', title: '이수연코스메틱 상세페이지 클렌징파우더', desc: '상세페이지 디자인' },
  // 블로그 스킨
  { src: 'assets/images/graphic/blog/온다패션_블로그 스킨.png', category: 'blog', title: '온다패션 블로그 스킨', desc: '블로그 스킨' },
  // 배너
  { src: 'assets/images/graphic/banner/온다패션_버버리 블로그 배너.jpg', category: 'banner', title: '온다패션 버버리 블로그 배너', desc: 'SNS 피드 디자인' },
  { src: 'assets/images/graphic/banner/온다패션_크록스 기획전_1.jpg', category: 'banner', title: '온다패션 크록스 기획전 1', desc: 'SNS 피드 디자인' },
  { src: 'assets/images/graphic/banner/온다패션_크록스 기획전_2.png', category: 'banner', title: '온다패션 크록스 기획전 2', desc: 'SNS 피드 디자인' },
  { src: 'assets/images/graphic/banner/온다패션_포토리뷰.jpg', category: 'banner', title: '온다패션 포토리뷰', desc: 'SNS 피드 디자인' },
  { src: 'assets/images/graphic/banner/온다패션_지갑 기획전.jpg', category: 'banner', title: '온다패션 지갑 기획전', desc: 'SNS 피드 디자인' },
  { src: 'assets/images/graphic/banner/온다패션_나만없어명품패딩.jpg', category: 'banner', title: '온다패션 나만없어명품패딩', desc: 'SNS 피드 디자인' },
  { src: 'assets/images/graphic/banner/온다패션_위클리특가전.jpg', category: 'banner', title: '온다패션 위클리특가전', desc: 'SNS 피드 디자인' },
  { src: 'assets/images/graphic/banner/온다패션_온다세일게임.jpg', category: 'banner', title: '온다패션 온다세일게임', desc: 'SNS 피드 디자인' },
  { src: 'assets/images/graphic/banner/온다패션_슈퍼위크.jpg', category: 'banner', title: '온다패션 슈퍼위크', desc: 'SNS 피드 디자인' },
  { src: 'assets/images/graphic/banner/온다패션_샤넬구매대행.jpg', category: 'banner', title: '온다패션 샤넬구매대행', desc: 'SNS 피드 디자인' },
  { src: 'assets/images/graphic/banner/온다패션_겨울 패딩 아우터 기획전_2.jpg', category: 'banner', title: '온다패션 겨울 패딩 아우터 기획전 2', desc: 'SNS 피드 디자인' },
  { src: 'assets/images/graphic/banner/온다패션_겨울 패딩 아우터 기획전.jpg', category: 'banner', title: '온다패션 겨울 패딩 아우터 기획전', desc: 'SNS 피드 디자인' },
  { src: 'assets/images/graphic/banner/온다패션_가을자켓 아우터 기획전.jpg', category: 'banner', title: '온다패션 가을자켓 아우터 기획전', desc: 'SNS 피드 디자인' },
  { src: 'assets/images/graphic/banner/온다패션_가을슈즈대전.jpg', category: 'banner', title: '온다패션 가을슈즈대전', desc: 'SNS 피드 디자인' },
  // 상세페이지
  { src: 'assets/images/graphic/detail/교보핫트랙스_랄랄라타운_모바일.jpg', category: 'detail', title: '교보핫트랙스 랄랄라타운 모바일', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_랄랄라타운_PC.jpg', category: 'detail', title: '교보핫트랙스 랄랄라타운 PC', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_코스타노바_모바일.jpg', category: 'detail', title: '교보핫트랙스 코스타노바 모바일', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_코스타노바_PC.jpg', category: 'detail', title: '교보핫트랙스 코스타노바 PC', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_굿나잇라이트_PC_3.jpg', category: 'detail', title: '교보핫트랙스 굿나잇라이트 PC 3', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_굿나잇라이트_PC_2.gif', category: 'detail', title: '교보핫트랙스 굿나잇라이트 PC 2', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_굿나잇라이트_PC_1.jpg', category: 'detail', title: '교보핫트랙스 굿나잇라이트 PC 1', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_굿나잇라이트_모바일_3.jpg', category: 'detail', title: '교보핫트랙스 굿나잇라이트 모바일 3', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_굿나잇라이트_모바일_2.gif', category: 'detail', title: '교보핫트랙스 굿나잇라이트 모바일 2', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_굿나잇라이트_모바일_1.jpg', category: 'detail', title: '교보핫트랙스 굿나잇라이트 모바일 1', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_바디스크럽_PC_3.jpg', category: 'detail', title: '교보핫트랙스 바디스크럽 PC 3', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_바디스크럽_PC_2.gif', category: 'detail', title: '교보핫트랙스 바디스크럽 PC 2', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_바디스크럽_PC_1.jpg', category: 'detail', title: '교보핫트랙스 바디스크럽 PC 1', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_바디스크럽_모바일_3.jpg', category: 'detail', title: '교보핫트랙스 바디스크럽 모바일 3', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_바디스크럽_모바일_2.gif', category: 'detail', title: '교보핫트랙스 바디스크럽 모바일 2', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_바디스크럽_모바일_1.jpg', category: 'detail', title: '교보핫트랙스 바디스크럽 모바일 1', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_보싸인_모바일.jpg', category: 'detail', title: '교보핫트랙스 보싸인 모바일', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_보싸인_PC.jpg', category: 'detail', title: '교보핫트랙스 보싸인 PC', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_시라쿠스_모바일.jpg', category: 'detail', title: '교보핫트랙스 시라쿠스 모바일', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_시라쿠스_PC.jpg', category: 'detail', title: '교보핫트랙스 시라쿠스 PC', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_로지텍_모바일.jpg', category: 'detail', title: '교보핫트랙스 로지텍 모바일', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_로지텍_PC.jpg', category: 'detail', title: '교보핫트랙스 로지텍 PC', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_배불바_모바일.jpg', category: 'detail', title: '교보핫트랙스 배불바 모바일', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_배불바_PC.jpg', category: 'detail', title: '교보핫트랙스 배불바 PC', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_기억보관함노트_모바일.jpg', category: 'detail', title: '교보핫트랙스 기억보관함노트 모바일', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_기억보관함노트_PC.jpg', category: 'detail', title: '교보핫트랙스 기억보관함노트 PC', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_제티_모바일.jpg', category: 'detail', title: '교보핫트랙스 제티 모바일', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_제티_PC.jpg', category: 'detail', title: '교보핫트랙스 제티 PC', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_기분좋은선택_모바일.jpg', category: 'detail', title: '교보핫트랙스 기분좋은선택 모바일', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_기분좋은선택_PC.jpg', category: 'detail', title: '교보핫트랙스 기분좋은선택 PC', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_동아_모바일.jpg', category: 'detail', title: '교보핫트랙스 동아 모바일', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_동아_PC.jpg', category: 'detail', title: '교보핫트랙스 동아 PC', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_에어팟맥스_모바일.jpg', category: 'detail', title: '교보핫트랙스 에어팟맥스 모바일', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_에어팟맥스_PC.jpg', category: 'detail', title: '교보핫트랙스 에어팟맥스 PC', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_아케소_모바일.jpg', category: 'detail', title: '교보핫트랙스 아케소 모바일', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_아케소_PC.jpg', category: 'detail', title: '교보핫트랙스 아케소 PC', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_넛츠바_모바일.jpg', category: 'detail', title: '교보핫트랙스 넛츠바 모바일', desc: '상세페이지 디자인' },
  { src: 'assets/images/graphic/detail/교보핫트랙스_넛츠바_PC.jpg', category: 'detail', title: '교보핫트랙스 넛츠바 PC', desc: '상세페이지 디자인' },
  // 패키지
  { src: 'assets/images/graphic/package/package.jpg', category: 'package', title: '패키지 디자인', desc: '패키지 디자인' },
  // 배너
  { src: 'assets/images/graphic/banner/mohyun.jpg', category: 'banner', title: '모현상회', desc: 'SNS 피드 디자인' },
  { src: 'assets/images/graphic/banner/jigumbada.jpg', category: 'banner', title: '지금바다', desc: 'SNS 피드 디자인' },
  // 블로그 스킨
  { src: 'assets/images/graphic/blog/drawing.jpg', category: 'blog', title: '그림앤나드로잉카페', desc: '네이버 블로그 스킨' },
  // 상세페이지
  { src: 'assets/images/graphic/detail/hanssem.jpg', category: 'detail', title: '한샘(엠시스)', desc: '상세페이지 디자인' },
  // 배너
  { src: 'assets/images/graphic/banner/mayfore.jpg', category: 'banner', title: '메이포레', desc: 'SNS 피드 디자인' },
  { src: 'assets/images/graphic/banner/24clinic.jpg', category: 'banner', title: '24인치의원', desc: 'SNS 피드 디자인' },
  { src: 'assets/images/graphic/banner/hankookjeda.jpg', category: 'banner', title: '한국제다', desc: 'SNS 피드 디자인' },
  { src: 'assets/images/graphic/banner/shinhan.jpg', category: 'banner', title: '신한라이프', desc: 'SNS 피드 디자인' },
  // 블로그 스킨
  { src: 'assets/images/graphic/blog/woosung.jpg', category: 'blog', title: '우성건설', desc: '네이버 블로그 스킨' },
  // 상세페이지
  { src: 'assets/images/graphic/detail/fly365.jpg', category: 'detail', title: '플라이삼육오', desc: '상세페이지 디자인' },
  // 배너
  { src: 'assets/images/graphic/banner/aruda.jpg', category: 'banner', title: '아루다', desc: 'SNS 피드 디자인' },
  { src: 'assets/images/graphic/banner/mowi.jpg', category: 'banner', title: '모위', desc: 'SNS 피드 디자인' },
  { src: 'assets/images/graphic/banner/beaverclean.jpg', category: 'banner', title: '비버클린', desc: 'SNS 피드 디자인' },
];

// Git과 Netlify는 한글 파일명의 유니코드 정규화 형식을 변환하지 않는다.
// 따라서 디스크에 저장된 경로를 그대로 요청해야 macOS에서 만든 NFD 파일명도 정상 표시된다.

function getGalleryThumbnail(src) {
  // macOS의 한글 파일명(NFD)과 Git/Netlify의 파일명(NFC) 차이로 인한
  // 운영 환경 404를 방지한다. 로컬 APFS에서도 NFC 요청은 정상 해석된다.
  const normalizedSrc = src.normalize('NFC');
  if (!normalizedSrc.startsWith('assets/images/graphic/')) return normalizedSrc;
  // 세로로 긴 상세페이지는 전체 이미지를 축소하면 카드에서 흐릿해진다.
  // 별도로 만든 고해상도 상단 미리보기(JPEG)를 사용한다.
  const extension = normalizedSrc.includes('/detail/') ? '.jpg' : '.webp';
  const relative = normalizedSrc.slice('assets/images/graphic/'.length).replace(/\.[^.]+$/, extension);
  return `assets/images/graphic/thumbs/${relative}`;
}

function getGallerySeriesKey(item) {
  // 홈페이지 화면은 각각 독립된 작업물이므로 시리즈 카드로 묶지 않는다.
  if (item.category === 'web') return `${item.category}:${item.title}`;
  const deviceVariant = item.title.match(/^(.*?)(?: PC| 모바일)(?: \d+)?$/);
  if (deviceVariant) return `${item.category}:${deviceVariant[1]}`;
  const numberedVariant = item.title.match(/^(.*?) \d+$/);
  if (numberedVariant) return `${item.category}:${numberedVariant[1]}`;
  return `${item.category}:${item.title}`;
}

function getGroupedGalleryItems() {
  const buckets = new Map();
  galleryItems.forEach(item => {
    const key = getGallerySeriesKey(item);
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(item);
  });

  const emitted = new Set();
  return galleryItems.flatMap(item => {
    const key = getGallerySeriesKey(item);
    if (emitted.has(key)) return [];
    emitted.add(key);
    const variants = buckets.get(key);
    const seriesTitle = variants.length > 1 ? key.slice(key.indexOf(':') + 1) : item.title;
    return [{ ...item, title: seriesTitle, variants }];
  });
}

/* ── Canvas Particles ── */
class ParticleSystem {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.mouse = { x: -9999, y: -9999 };
    this.resize();
    this.init();
    this.bindEvents();
    this.animate();
  }

  resize() {
    this.canvas.width  = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  init() {
    this.particles = [];
    const count = Math.min(Math.floor((this.canvas.width * this.canvas.height) / 12000), 120);
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x:  Math.random() * this.canvas.width,
        y:  Math.random() * this.canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.4 + 0.1,
      });
    }
  }

  bindEvents() {
    window.addEventListener('resize', () => { this.resize(); this.init(); });
    document.addEventListener('mousemove', e => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });
  }

  animate() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    this.particles.forEach(p => {
      // Drift
      p.x += p.vx;
      p.y += p.vy;

      // Wrap
      if (p.x < 0) p.x = this.canvas.width;
      if (p.x > this.canvas.width) p.x = 0;
      if (p.y < 0) p.y = this.canvas.height;
      if (p.y > this.canvas.height) p.y = 0;

      // Draw dot
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(200, 185, 154, ${p.alpha})`;
      ctx.fill();
    });

    // Draw connections
    this.particles.forEach((p1, i) => {
      this.particles.slice(i + 1).forEach(p2 => {
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(200, 185, 154, ${0.06 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      });
    });

    requestAnimationFrame(() => this.animate());
  }
}

/* ── Custom Cursor ── */
function initCursor() {
  const cursor = document.querySelector('.cursor');
  if (!cursor) return;

  const dot  = cursor.querySelector('.cursor-dot');
  const ring = cursor.querySelector('.cursor-ring');
  if (!dot || !ring) return;

  document.addEventListener('mousemove', e => {
    dot.style.left = e.clientX + 'px';
    dot.style.top  = e.clientY + 'px';
    ring.style.left = e.clientX + 'px';
    ring.style.top  = e.clientY + 'px';
  });

  document.querySelectorAll('a, button, .filter-btn, .gallery-item').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
  });

  document.addEventListener('mousedown', () => cursor.classList.add('clicking'));
  document.addEventListener('mouseup',   () => cursor.classList.remove('clicking'));
}

/* ── Navigation ── */
function initNav() {
  const nav     = document.getElementById('nav');
  const menuBtn = document.getElementById('menuBtn');
  const mobile  = document.getElementById('mobileMenu');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  });

  if (menuBtn && mobile) {
    menuBtn.addEventListener('click', () => {
      menuBtn.classList.toggle('open');
      mobile.classList.toggle('open');
      document.body.style.overflow = mobile.classList.contains('open') ? 'hidden' : '';
    });

    mobile.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        menuBtn.classList.remove('open');
        mobile.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // 첫 세 섹션의 스냅이 헤더 앵커 이동을 다시 끌어당기지 않도록,
  // 메뉴 이동은 목표 섹션으로 직접 스크롤한다.
  document.querySelectorAll('.nav-link, .mobile-nav-link, .nav-logo').forEach(link => {
    link.addEventListener('click', event => {
      const href = link.getAttribute('href');
      if (!href?.startsWith('#')) return;
      const target = document.querySelector(href);
      if (!target) return;

      const root = document.documentElement;
      root.dataset.menuNavigating = 'true';
      root.classList.remove('intro-snap-enabled');
      // 브라우저 기본 앵커 이동을 그대로 사용해 단 한 번의 자연스러운 이동으로 처리한다.
      window.setTimeout(() => { delete root.dataset.menuNavigating; }, 1200);
    });
  });
}

/* ── Scroll Animations ── */
function initScrollAnimations() {
  // 경력 타임라인은 섹션 단위의 순차 등장 효과로 별도 처리한다.
  const fadeEls = document.querySelectorAll('.fade-in:not(.timeline-item)');
  if (!fadeEls.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  fadeEls.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 0.08}s`;
    observer.observe(el);
  });
}

/* ── Career Timeline Reveal ── */
function initCareerTimelineReveal() {
  const timeline = document.querySelector('#career .timeline');
  if (!timeline) return;

  const items = [...timeline.querySelectorAll('.timeline-item')];
  if (!items.length) return;

  let hasRevealed = false;
  const reveal = () => {
    if (hasRevealed) return;
    hasRevealed = true;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    items.forEach((item, index) => {
      window.setTimeout(() => item.classList.add('visible'), reduceMotion ? 0 : index * 150);
    });
  };

  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    reveal();
    observer.disconnect();
  }, { threshold: 0.12, rootMargin: '0px 0px -12% 0px' });

  observer.observe(timeline);
}

/* ── Hero Stats Count-up ── */
// "8+", "8년+", "120+", "95%" 처럼 숫자 뒤에 단위/기호가 붙는 텍스트에서
// 숫자와 나머지(접미사)를 분리해 { el, target, suffix } 형태로 돌려준다.
function parseCountUpItems(els) {
  return [...els].map(el => {
    const text = el.textContent.trim();
    const match = text.match(/^(\d+)(.*)$/);
    if (!match) return null;
    return { el, target: parseInt(match[1], 10), suffix: match[2] };
  }).filter(Boolean);
}

// 자릿수가 늘어나면서(0 → 8, 0 → 120 등) 박스 너비가 변해 정렬이
// 흔들리는 것을 막기 위해, 최종 텍스트 기준 너비를 먼저 측정해
// min-width로 고정해 둔 다음 0부터 보이도록 세팅한다.
function prepareCountUpItems(items) {
  items.forEach(item => {
    const { el, target, suffix } = item;
    el.textContent = `${target}${suffix}`;
    const finalWidth = el.getBoundingClientRect().width;
    el.style.minWidth = `${Math.ceil(finalWidth)}px`;
    el.textContent = `0${suffix}`;
  });
}

function animateCountUp(item, duration = 1400) {
  const { el, target, suffix } = item;
  const start = performance.now();
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out
    el.textContent = `${Math.round(target * eased)}${suffix}`;
    if (progress < 1) requestAnimationFrame(tick);
    else el.textContent = `${target}${suffix}`;
  }
  requestAnimationFrame(tick);
}

/* ── Hero Stats Count-up ── */
function initHeroStats() {
  const nums = document.querySelectorAll('.hero-stat-num');
  if (!nums.length) return;

  const items = parseCountUpItems(nums);
  if (!items.length) return;
  prepareCountUpItems(items);

  const statsEl = document.querySelector('.hero-stats');
  if (!statsEl) return;

  let played = false;
  const playCountUp = () => {
    if (played) return;
    played = true;
    items.forEach((item, i) => setTimeout(() => animateCountUp(item, 1400), i * 120));
  };

  // Swarm 프리뷰가 켜져 있으면 숫자 타이핑이 끝난 뒤 카운트업을 시작한다.
  // 그렇지 않은 일반 페이지에서는 기존처럼 화면 진입 시 시작한다.
  if (document.getElementById('heroSwarmLayer')) {
    window.addEventListener('heroSwarmStatsReady', playCountUp, { once: true });
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !played) {
        const startDelay = 1000; // 화면에 보이고 1초 뒤부터 카운트업 시작
        setTimeout(playCountUp, startDelay);
        observer.unobserve(statsEl);
      }
    });
  }, { threshold: 0.3 });
  observer.observe(statsEl);
}

/* ── One-page scroll for Hero → About → UX/UI ── */
function initIntroSectionScroll() {
  if (window.matchMedia('(max-width: 768px), (prefers-reduced-motion: reduce)').matches) return;

  const sections = ['hero', 'about', 'uxui']
    .map(id => document.getElementById(id))
    .filter(Boolean);
  if (sections.length < 2) return;

  const root = document.documentElement;
  root.classList.add('intro-snap-enabled');
  let isSnapping = false;
  let unlockTimer;
  const deferUnlock = () => {
    window.clearTimeout(unlockTimer);
    unlockTimer = window.setTimeout(() => { isSnapping = false; }, 320);
  };
  const closestSectionIndex = () => {
    const viewportCenter = window.scrollY + window.innerHeight * 0.45;
    return sections.reduce((closest, section, index) => (
      Math.abs(section.offsetTop - viewportCenter) < Math.abs(sections[closest].offsetTop - viewportCenter)
        ? index
        : closest
    ), 0);
  };

  document.addEventListener('wheel', event => {
    if (event.ctrlKey || event.deltaY === 0) return;
    // 트랙패드 관성으로 이어지는 wheel 이벤트가 다음 섹션까지 넘기지 않도록 막는다.
    if (isSnapping) {
      event.preventDefault();
      deferUnlock();
      return;
    }
    if (document.querySelector('.gallery-modal.open, .resume-modal.open')) return;

    const index = closestSectionIndex();
    // UX/UI 섹션을 지난 뒤에는 일반 스크롤을 유지한다.
    if (index === sections.length - 1 && event.deltaY > 0) {
      root.classList.remove('intro-snap-enabled');
      return;
    }
    if (index === sections.length - 1 && window.scrollY > sections[index].offsetTop + 120) return;
    const nextIndex = event.deltaY > 0 ? index + 1 : index - 1;
    if (nextIndex < 0 || nextIndex >= sections.length) return;

    event.preventDefault();
    isSnapping = true;
    sections[nextIndex].scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (nextIndex === sections.length - 1) {
      window.setTimeout(() => root.classList.remove('intro-snap-enabled'), 720);
    }
    deferUnlock();
  }, { passive: false, capture: true });

  window.addEventListener('scroll', () => {
    if (root.dataset.menuNavigating === 'true') return;
    if (window.scrollY < sections[sections.length - 1].offsetTop - 80) {
      root.classList.add('intro-snap-enabled');
    }
  }, { passive: true });
}

/* ── About 섹션 핵심 역량 퍼센트 Count-up ── */
function initSkillBarCounts() {
  const pctEls = document.querySelectorAll('.skill-bar-pct');
  if (!pctEls.length) return;

  const items = parseCountUpItems(pctEls);
  if (!items.length) return;
  prepareCountUpItems(items);

  const container = document.querySelector('.skill-bars');
  if (!container) return;

  let played = false;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !played) {
        played = true;
        // 막대 채워지는 애니메이션(2.2s, 0.15s 지연)과 맞춰 함께 차오르게 한다.
        items.forEach((item, i) => setTimeout(() => animateCountUp(item, 2200), 150 + i * 60));
        observer.unobserve(container);
      }
    });
  }, { threshold: 0.3 });
  observer.observe(container);
}

/* ── Gallery ── */
function buildGallery() {
  const container = document.getElementById('gallery');
  if (!container) return;

  const groupedItems = getGroupedGalleryItems();
  groupedItems.forEach((item, index) => {
    const el = document.createElement('div');
    el.className = 'gallery-item gallery-item--pending';
    el.setAttribute('role', 'button');
    el.setAttribute('tabindex', '0');
    el.setAttribute('aria-label', `${item.title} 상세 보기`);
    el.dataset.category = item.category;
    el.dataset.src   = item.src;
    el.dataset.title = item.title;
    el.dataset.desc  = item.variants.length > 1 ? `${item.desc} · ${item.variants.length}개 시리즈` : item.desc;
    el.dataset.variants = JSON.stringify(item.variants);
    el.dataset.order = String(index);

    const img = document.createElement('img');
    img.alt = item.title;
    // 메뉴 앵커 이동 중 갤러리 높이가 변하지 않도록 썸네일 높이를 미리 확정한다.
    img.loading = 'eager';
    img.decoding = 'async';

    img.onerror = () => {
      img.remove();
      const ph = document.createElement('div');
      ph.className = 'gallery-placeholder';
      ph.textContent = item.title;
      el.insertBefore(ph, el.firstChild);
    };
    // 상세페이지 전체를 담은 경량 미리보기를 표시하고 원본은 상세 보기에서 불러온다.
    img.src = item.category === 'detail'
      ? `assets/images/graphic/thumbs/detail-full/${item.src.split('/').pop().normalize('NFC')}.jpg`
      : getGalleryThumbnail(item.src);

    const overlay = document.createElement('div');
    overlay.className = 'gallery-item-overlay';
    overlay.innerHTML = `
      <div class="gallery-item-info">
        <h4>${item.title}</h4>
        <p>${item.variants.length > 1 ? `${item.desc} · ${item.variants.length}개 시리즈` : item.desc}</p>
      </div>`;

    el.appendChild(img);
    el.appendChild(overlay);
    container.appendChild(el);
  });

  layoutGalleryColumns();

  updateFilterCounts();

}

function getGalleryColumnCount() {
  if (window.matchMedia('(max-width: 480px)').matches) return 1;
  return window.matchMedia('(max-width: 1024px)').matches ? 2 : 4;
}

function layoutGalleryColumns({ packVisible = false } = {}) {
  const container = document.getElementById('gallery');
  if (!container) return;

  const items = [...container.querySelectorAll('.gallery-item')]
    .sort((a, b) => Number(a.dataset.order) - Number(b.dataset.order));
  const columnCount = getGalleryColumnCount();
  const currentCount = container.querySelectorAll(':scope > .gallery-column').length;
  if (currentCount === columnCount && !packVisible) return;

  const columns = Array.from({ length: columnCount }, () => {
    const column = document.createElement('div');
    column.className = 'gallery-column';
    return column;
  });
  container.replaceChildren(...columns);
  const visibleItems = packVisible ? items.filter(item => !item.classList.contains('hidden')) : items;
  const hiddenItems = packVisible ? items.filter(item => item.classList.contains('hidden')) : [];
  // 이미지 비율을 기준으로 현재 가장 짧은 열에 다음 카드를 배치한다.
  const columnWidth = (container.clientWidth - (columnCount - 1) * 16) / columnCount;
  const heights = Array(columnCount).fill(0);
  visibleItems.forEach(item => {
    const img = item.querySelector('img');
    const imageHeight = img?.naturalWidth ? columnWidth * img.naturalHeight / img.naturalWidth : columnWidth;
    const cardHeight = item.dataset.category === 'detail' ? imageHeight : Math.min(imageHeight, 480);
    const shortest = heights.indexOf(Math.min(...heights));
    columns[shortest].appendChild(item);
    heights[shortest] += cardHeight + 16;
  });
  hiddenItems.forEach((item, index) => columns[index % columnCount].appendChild(item));
}

function initGalleryLayout() {
  let resizeTimer;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      const container = document.getElementById('gallery');
      const currentCount = container?.querySelectorAll(':scope > .gallery-column').length;
      if (currentCount === getGalleryColumnCount()) return;
      layoutGalleryColumns({ packVisible: true });
      if (galleryRevealStarted) {
        observeGalleryItems([...document.querySelectorAll('.gallery-item:not(.hidden):not(.page-hidden)')]);
      }
    }, 160);
  }, { passive: true });
}

let galleryRevealStarted = false;
let galleryRevealObserver;

function observeGalleryItems(items) {
  if (!galleryRevealObserver) return;
  items.forEach(item => {
    if (!item.classList.contains('is-revealed')) galleryRevealObserver.observe(item);
  });
}

function initGalleryReveal() {
  const section = document.getElementById('graphic');
  if (!section) return;
  galleryRevealObserver = new IntersectionObserver(entries => {
    const entering = entries
      .filter(entry => entry.isIntersecting && !entry.target.classList.contains('is-revealed'))
      .map(entry => entry.target)
      .sort((a, b) => {
        const aBox = a.getBoundingClientRect();
        const bBox = b.getBoundingClientRect();
        return Math.abs(aBox.top - bBox.top) > 8 ? aBox.top - bBox.top : aBox.left - bBox.left;
      });
    entering.forEach((item, index) => {
      item.style.transitionDelay = `${index * 70}ms`;
      item.classList.add('is-revealed');
      galleryRevealObserver.unobserve(item);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' });

  const sectionObserver = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting) || galleryRevealStarted) return;
    galleryRevealStarted = true;
    layoutGalleryColumns({ packVisible: true });
    observeGalleryItems([...document.querySelectorAll('.gallery-item:not(.hidden):not(.page-hidden)')]);
    sectionObserver.disconnect();
  }, { threshold: 0, rootMargin: '600px 0px' });
  sectionObserver.observe(section);
}

function applyPageLimit() {
  // 전체 작업물을 즉시 노출한다. 이전 페이지 제한 상태가 남아 있으면 해제한다.
  document.querySelectorAll('.gallery-item.page-hidden').forEach(item => item.classList.remove('page-hidden'));
  updateGalleryStatus();
}

function updateGalleryStatus() {
  const status = document.getElementById('galleryStatus');
  if (!status) return;
  const active = document.querySelector('.filter-btn.active');
  const label = active?.dataset.filter === 'all'
    ? '전체 작품'
    : `${active?.childNodes[0]?.textContent?.trim() || '선택 카테고리'} 작품`;
  const filtered = [...document.querySelectorAll('.gallery-item:not(.hidden)')];
  const shown = filtered.filter(el => !el.classList.contains('page-hidden')).length;
  status.textContent = `${label} ${filtered.length}개 중 ${shown}개 표시`;
}

function updateFilterCounts() {
  const items = [...document.querySelectorAll('.gallery-item')];
  document.querySelectorAll('.filter-btn').forEach(btn => {
    const filter = btn.dataset.filter;
    const count = filter === 'all'
      ? items.length
      : items.filter(item => item.dataset.category === filter).length;
    const countEl = btn.querySelector('.filter-count');
    if (countEl) countEl.textContent = count;
  });
}

function initGalleryFilter() {
  const btns  = document.querySelectorAll('.filter-btn');
  if (!btns.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btns.forEach(b => b.setAttribute('aria-pressed', 'false'));
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      const filter = btn.dataset.filter;
      const items = document.querySelectorAll('.gallery-item');
      const scrollY = window.scrollY;
      items.forEach(item => {
        const show = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('hidden', !show);
      });

      layoutGalleryColumns({ packVisible: true });
      applyPageLimit();
      if (galleryRevealStarted) {
        observeGalleryItems([...document.querySelectorAll('.gallery-item:not(.hidden):not(.page-hidden)')]);
      }
      requestAnimationFrame(() => window.scrollTo({ top: scrollY, behavior: 'auto' }));
    });
  });
}

/* ── UX/UI project track drag ── */
function initProjectTrackDrag() {
  const track = document.querySelector('.uxui .projects-list');
  if (!track || !window.matchMedia('(min-width: 1025px)').matches) return;

  let pointerId;
  let startX;
  let startScrollLeft;
  let hasDragged = false;
  let suppressClickUntil = 0;

  // 링크와 이미지의 브라우저 기본 드래그가 가로 스크롤을 가로채지 않게 한다.
  track.addEventListener('dragstart', event => event.preventDefault());

  track.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    pointerId = event.pointerId;
    startX = event.clientX;
    startScrollLeft = track.scrollLeft;
    hasDragged = false;
  });

  track.addEventListener('pointermove', event => {
    if (event.pointerId !== pointerId) return;
    const distance = event.clientX - startX;
    if (Math.abs(distance) > 4) {
      // 일반 클릭의 대상(anchor)을 유지하기 위해, 실제 드래그가 시작된
      // 뒤에만 포인터를 트랙으로 캡처한다.
      if (!hasDragged) track.setPointerCapture(pointerId);
      hasDragged = true;
      track.classList.add('is-dragging');
      track.scrollLeft = startScrollLeft - distance;
      event.preventDefault();
    }
  });

  const endDrag = event => {
    if (event.pointerId !== pointerId) return;
    if (track.hasPointerCapture(pointerId)) track.releasePointerCapture(pointerId);
    if (hasDragged) suppressClickUntil = Date.now() + 160;
    pointerId = undefined;
    track.classList.remove('is-dragging');
  };
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);
  track.addEventListener('click', event => {
    if (Date.now() < suppressClickUntil) {
      event.preventDefault();
      event.stopPropagation();
    }
  }, true);
}

/* ── Active Nav Link Highlight ── */
function initActiveNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-link');

  // threshold(영역 비율) 기준은 그래픽 디자인 갤러리처럼 뷰포트보다 훨씬
  // 긴 섹션에서 문제가 생긴다 — 섹션 전체 높이의 40%가 한 번에 화면에
  // 걸치는 순간이 아예 없을 수 있어서 isIntersecting이 절대 true가
  // 안 되고, nav에서 해당 섹션이 영원히 활성화되지 않는다(다른 짧은
  // 섹션들은 이 조건을 만족해서 정상 동작했던 것). 섹션 높이와
  // 무관하게 항상 동작하도록, rootMargin으로 뷰포트 중앙에 얇은
  // 기준선만 남기고(threshold: 0) 그 선을 지나는 섹션을 active로
  // 표시하는 방식(스크롤스파이 표준 패턴)으로 변경.
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0, rootMargin: '-45% 0px -45% 0px' });

  sections.forEach(s => obs.observe(s));
}


/* ── Gallery Modal ── */
function initGalleryModal() {
  const modal     = document.getElementById('galleryModal');
  const backdrop  = document.getElementById('modalBackdrop');
  const closeBtn  = document.getElementById('modalClose');
  const prevBtn   = document.getElementById('modalPrev');
  const nextBtn   = document.getElementById('modalNext');
  const modalImg  = document.getElementById('modalImg');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc  = document.getElementById('modalDesc');
  if (!modal) return;

  let currentIndex = 0;
  let visibleItems = [];
  let lastFocusedElement = null;
  let imageLoadToken = 0;

  function getVisibleItems() {
    return [...document.querySelectorAll('.gallery-item:not(.hidden):not(.page-hidden)')]
      .sort((a, b) => Number(a.dataset.order) - Number(b.dataset.order))
      .flatMap(el => {
      try {
        return JSON.parse(el.dataset.variants || '[]');
      } catch (error) {
        return [{ src: el.dataset.src, title: el.dataset.title, desc: el.dataset.desc }];
      }
      });
  }

  function openModal(index) {
    visibleItems = getVisibleItems();
    currentIndex = index;
    showItem(currentIndex);
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    modal.removeAttribute('inert');
    modal.scrollTop = 0;
    document.body.style.overflow = 'hidden';
    lastFocusedElement = document.activeElement;
    requestAnimationFrame(() => closeBtn.focus());
  }

  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
    if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
    modal.setAttribute('aria-hidden', 'true');
    modal.setAttribute('inert', '');
  }

  function showItem(index) {
    const item = visibleItems[index];
    if (!item) return;
    const token = ++imageLoadToken;
    modalImg.style.opacity = '1';
    modalImg.style.transform = 'scale(1)';
    modalImg.src = getGalleryThumbnail(item.src);
    modalImg.alt = item.title;

    const fullImage = new Image();
    fullImage.decoding = 'async';
    fullImage.onload = () => {
      if (token !== imageLoadToken) return;
      modalImg.style.opacity = '0';
      modalImg.style.transform = 'scale(0.985)';
      modalImg.src = item.src.normalize('NFC');
      modalImg.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      requestAnimationFrame(() => {
        modalImg.style.opacity = '1';
        modalImg.style.transform = 'scale(1)';
      });
    };
    fullImage.src = item.src.normalize('NFC');
    modalTitle.textContent = item.title;
    modalDesc.textContent = item.desc;
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === visibleItems.length - 1;
    modal.scrollTop = 0;
  }

  // Gallery item click
  document.getElementById('gallery').addEventListener('click', e => {
    const item = e.target.closest('.gallery-item');
    if (!item) return;
    visibleItems = getVisibleItems();
    const visIdx = visibleItems.findIndex(v => v.src === item.dataset.src);
    openModal(visIdx >= 0 ? visIdx : 0);
  });
  document.getElementById('gallery').addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const item = e.target.closest('.gallery-item');
    if (!item) return;
    e.preventDefault();
    item.click();
  });

  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', closeModal);

  prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) showItem(--currentIndex);
  });
  nextBtn.addEventListener('click', () => {
    if (currentIndex < visibleItems.length - 1) showItem(++currentIndex);
  });

  document.addEventListener('keydown', e => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft'  && currentIndex > 0) showItem(--currentIndex);
    if (e.key === 'ArrowRight' && currentIndex < visibleItems.length - 1) showItem(++currentIndex);
    if (e.key === 'Tab') {
      const focusable = [...modal.querySelectorAll('button:not([disabled])')];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}

/* ── Resume Modal ── */
function initResumeModal() {
  const trigger  = document.getElementById('resumeBtn');
  const modal    = document.getElementById('resumeModal');
  const backdrop = document.getElementById('resumeModalBackdrop');
  const closeBtn = document.getElementById('resumeModalClose');
  const doc      = document.getElementById('resumeDoc');
  if (!trigger || !modal || !doc) return;

  function openModal() {
    modal.classList.add('open');
    doc.scrollTop = 0;
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  trigger.addEventListener('click', openModal);
  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });
}

/* ── Init ── */
document.addEventListener('DOMContentLoaded', () => {
  // 주의: #hero-canvas는 이제 volumetric-beams.js의 Three.js WebGL 렌더러가 사용 중
  // (ParticleSystem 2D 캔버스와 충돌하므로 제거됨)

  // Core UI
  initCursor();
  initNav();
  initScrollAnimations();
  initCareerTimelineReveal();
  initHeroStats();
  initIntroSectionScroll();
  initSkillBarCounts();

  // Hero name 해독 효과는 assets/js/decrypted-text.js에서 독립적으로 처리

  // Gallery
  buildGallery();
  applyPageLimit();
  initGalleryLayout();
  initGalleryReveal();
  initGalleryFilter();
  initProjectTrackDrag();
  initGalleryModal();
  initResumeModal();
  initActiveNavHighlight();

  // GSAP ScrollTrigger (optional enhancement)
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // Section headings parallax
    gsap.utils.toArray('.section-heading').forEach(el => {
      gsap.fromTo(el,
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%' }
        }
      );
    });

    // About heading reveal
    const aboutH = document.querySelector('.about-heading');
    if (aboutH) {
      gsap.fromTo(aboutH,
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: { trigger: aboutH, start: 'top 80%' }
        }
      );
    }

  }
});
