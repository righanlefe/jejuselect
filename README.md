# JEJU SELECT - 고급 편집숍 웹사이트

## 🎨 디자인 컨셉
프리미엄 편집숍 스타일의 블랙 & 화이트 디자인으로 고급스럽고 미니멀한 느낌을 구현했습니다.

### 주요 디자인 특징
- **블랙 & 화이트 톤**: 깔끔하고 고급스러운 색상 조합
- **세리프 + 산세리프 폰트**: Cormorant Garamond + Noto Sans KR 조합
- **미니멀한 레이아웃**: 여백과 타이포그래피를 강조
- **우아한 인터랙션**: 부드러운 전환 효과와 호버 애니메이션

## 📁 파일 구조

```
jeju-select/
├── index.html              # 메인 페이지
├── styles.css              # 스타일시트
├── script.js               # 메인 JavaScript
├── products-data.js        # 상품 데이터 (중앙 관리)
└── README.md              # 이 파일
```

## 🚀 핵심 개선사항

### 1. 중앙 집중식 상품 관리 시스템
이전의 15개 HTML 파일을 개별 관리하던 방식에서 **단일 JSON 데이터 기반 시스템**으로 전환했습니다.

#### 이전 방식의 문제점:
- ❌ 15개의 개별 HTML 파일 관리 필요
- ❌ 상품 수정 시 여러 파일 편집 필요
- ❌ 일관성 유지 어려움
- ❌ 확장성 낮음

#### 새로운 방식의 장점:
- ✅ **하나의 파일**(`products-data.js`)에서 모든 상품 관리
- ✅ 상품 추가/수정/삭제가 간단함
- ✅ 자동으로 상품 카드와 상세 모달 생성
- ✅ 일관된 디자인 자동 적용
- ✅ 무한 확장 가능

### 2. 모달 기반 상세 페이지
개별 HTML 파일 대신 **동적 모달 팝업**으로 상품 상세 정보를 표시합니다.

**장점:**
- 페이지 이동 없이 빠른 정보 확인
- 부드러운 사용자 경험
- URL 공유 가능 (쿼리 파라미터 활용)
- 모바일 최적화

## 🛠 관리자 페이지 (admin.html)

`https://righanlefe.github.io/jejuselect/admin.html` 에서 상품과 사이트 설정을 수정합니다. (사이트에는 링크하지 않음)

### 로그인 (관리자 비밀번호)
어느 기기에서든 **관리자 비밀번호**만 입력하면 수정할 수 있습니다.

- **최초 1회 설정**: 비밀번호가 없으면 admin.html에 **관리자 비밀번호 만들기** 화면이 나옵니다. 안내대로 Fine-grained 토큰(jejuselect 저장소만, Contents: Read and write)을 만들어 붙여넣고 비밀번호를 정하면 끝입니다.
- 토큰은 비밀번호로 암호화(PBKDF2-SHA256 60만 회 + AES-GCM)되어 `admin-key.json`에 저장됩니다. 이 파일은 공개되지만 비밀번호 없이는 토큰을 알 수 없습니다. **추측하기 어려운 긴 비밀번호**를 쓰세요.
- 비밀번호를 바꾸려면 로그인 후 **비밀번호 설정**을 다시 누르면 됩니다. 이전 비밀번호는 바로 무효가 됩니다 (사이트 반영까지 1~2분).
- GitHub 토큰이 만료되면 "GitHub 토큰으로 연결"로 새 토큰을 넣고 비밀번호를 다시 설정하세요.
- 비밀번호가 유출됐다면 GitHub에서 해당 토큰을 삭제(revoke)하고, 새 토큰으로 비밀번호를 다시 설정하세요.

### 편집
1. 상품 추가·수정·숨김·순서 변경, 사진 끌어다 놓기, 셀리의 추천 작성
2. **사이트 설정**: 카카오톡 채널 링크, 상담 시간, 주소, 히어로 배경
3. **저장하기** → GitHub에 바로 커밋되고 1~2분 뒤 사이트에 반영

## 📝 상품 관리 방법

### 상품 추가하기

`products-data.js` 파일을 열고 `productsData` 배열에 새로운 상품 객체를 추가하세요:

```javascript
{
    id: 16,  // 고유 ID (순차적으로 증가)
    name: "새로운 상품명",
    category: "food",  // "food" 또는 "goods"
    price: "30,000",
    originalPrice: "38,000",  // 할인가가 있을 경우 (없으면 null)
    badge: "NEW",  // 배지 텍스트 (없으면 null)
    image: "placeholder",
    description: "상품에 대한 간단한 설명",
    features: [
        "특징 1",
        "특징 2",
        "특징 3",
        "특징 4"
    ],
    details: {
        origin: "제주특별자치도",
        weight: "500g",  // 또는 size: "Free"
        storage: "냉장보관",
        expiry: "제조일로부터 7일"  // 또는 material: "면 100%"
    },
    selly: {  // 가상 판매 매니저 '셀리'의 추천
        headline: "한 줄 추천",
        comment: "먹어보거나 써본 느낌과 특장점",
        tip: "맛있게 먹는 법·보관 팁"
    }
}
```

### 상품 사진 넣기

1. 저장소에 `images/` 폴더를 만들고 사진을 올립니다 (권장: 정사각형 1:1 비율, 1200px 이상, JPG/WebP).
2. `products-data.js`에서 해당 상품의 `image` 값을 경로로 바꿉니다.

```javascript
image: "images/hallabong-1.jpg",
// 여러 장일 때 (팝업에서 썸네일로 넘겨보기)
images: ["images/hallabong-1.jpg", "images/hallabong-2.jpg"],
```

`image: "placeholder"`로 두면 '이미지 준비 중' 대체 화면이 표시됩니다.

### 팝업 주문 버튼 연결

`script.js` 맨 위 `SHOP_CONTACT`에 실제 전화번호와 카카오톡 채널 채팅 URL을 넣으세요. 비어 있으면 버튼이 하단 문의 섹션으로 이동합니다.

```javascript
const SHOP_CONTACT = {
    phone: '064-123-4567',
    kakaoUrl: 'https://pf.kakao.com/_xxxxxx/chat'
};
```

### 상품 수정하기

`products-data.js`에서 해당 상품의 ID를 찾아 원하는 필드를 수정하세요.

예시:
```javascript
// ID가 1인 상품의 가격 수정
{
    id: 1,
    name: "제주 한라봉 세트",
    price: "32,000",  // 변경된 가격
    originalPrice: "40,000",  // 변경된 원가
    // ... 나머지 필드
}
```

### 상품 삭제하기

`products-data.js`에서 해당 상품 객체 전체를 삭제하세요.

## 🎯 카테고리 시스템

현재 두 가지 카테고리를 지원합니다:
- `food`: 식품류
- `goods`: 기념품류

새로운 카테고리를 추가하려면:
1. `products-data.js`에서 새 카테고리 값 사용
2. `index.html`의 카테고리 필터에 버튼 추가
3. 필요시 CSS 스타일 추가

## 💡 주요 기능

### 1. 반응형 디자인
- 데스크톱, 태블릿, 모바일 모든 기기에 최적화
- 모바일 메뉴 토글 기능

### 2. 상품 필터링
- 카테고리별 상품 필터 기능
- 부드러운 전환 애니메이션

### 3. 상품 상세 모달
- 클릭 시 상세 정보 모달 표시
- ESC 키 또는 배경 클릭으로 닫기
- URL 공유 가능 (`?product=1`)

### 4. 스무스 스크롤
- 네비게이션 링크 클릭 시 부드러운 스크롤
- 자동 섹션 포커스

### 5. 플로팅 주문 버튼
- 항상 접근 가능한 주문 버튼
- 스크롤 시에도 고정 위치

## 🔧 커스터마이징

### 색상 변경
`styles.css`의 `:root` 섹션에서 색상 변수를 수정하세요:

```css
:root {
    --color-black: #000000;
    --color-white: #FFFFFF;
    --color-gray-50: #F8F8F8;
    /* ... */
}
```

### 폰트 변경
`index.html`의 `<head>` 섹션에서 Google Fonts 링크를 변경하고,
`styles.css`의 폰트 변수를 수정하세요:

```css
:root {
    --font-display: 'Your Display Font', serif;
    --font-body: 'Your Body Font', sans-serif;
}
```

### 레이아웃 조정
`styles.css`에서 각 섹션의 스타일을 수정하세요.
주요 클래스:
- `.hero`: 메인 비주얼
- `.intro`: 브랜드 소개
- `.products`: 상품 그리드
- `.how-it-works`: 이용방법
- `.partnership`: 입점 안내
- `.contact`: 문의 섹션

## 📱 반응형 브레이크포인트

- 데스크톱: 1024px 이상
- 태블릿: 768px - 1023px
- 모바일: 767px 이하

## 🌐 브라우저 지원

- Chrome (최신)
- Firefox (최신)
- Safari (최신)
- Edge (최신)
- 모바일 브라우저 전체 지원

## 📞 문의 정보 수정

`index.html`의 연락처 섹션에서 실제 정보로 변경하세요:

```html
<p class="contact-value">064-XXX-XXXX</p>  <!-- 실제 전화번호 -->
<p class="contact-value">@제주셀렉트</p>      <!-- 실제 카카오톡 ID -->
<p class="contact-value">info@jejuselect.com</p>  <!-- 실제 이메일 -->
```

## 🚀 배포 방법

1. 모든 파일을 웹 서버에 업로드
2. `index.html`을 루트 디렉토리에 배치
3. 상대 경로가 유지되도록 파일 구조 유지
4. HTTPS 사용 권장

## 📈 향후 개선 가능 사항

1. **이미지 시스템**: 실제 상품 이미지 업로드 및 관리
2. **백엔드 연동**: API를 통한 동적 데이터 관리
3. **장바구니 기능**: 여러 상품 동시 주문
4. **결제 시스템**: 온라인 결제 통합
5. **리뷰 시스템**: 사용자 리뷰 작성 및 관리
6. **다국어 지원**: 영어, 중국어 등 추가
7. **검색 기능**: 상품명, 카테고리 검색
8. **관리자 페이지**: 상품 관리 UI

## 💻 개발 팁

### 로컬에서 테스트하기
간단한 HTTP 서버를 실행하세요:

```bash
# Python 3
python -m http.server 8000

# Node.js (http-server)
npx http-server
```

### 디버깅
브라우저 개발자 도구의 콘솔에서 상품 데이터 확인:
```javascript
console.log(productsData);
```

## 📄 라이선스

이 프로젝트는 제주 셀렉트의 자산입니다.

## 👨‍💻 제작 정보

- **디자인**: 프리미엄 편집숍 컨셉
- **개발**: HTML5, CSS3, Vanilla JavaScript
- **폰트**: Google Fonts (Cormorant Garamond, Noto Sans KR)
- **아이콘**: 텍스트 기반 (이모지 사용 가능)

---

**문의사항이나 개선 제안이 있으시면 언제든 연락 주세요!**
