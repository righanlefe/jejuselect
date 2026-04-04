// 제품 데이터 중앙 관리
const productsData = [
    {
        id: 1,
        name: "제주 한라봉 세트",
        category: "food",
        price: "35,000",
        originalPrice: "42,000",
        badge: "BEST",
        image: "placeholder",
        description: "제주 청정지역에서 재배한 프리미엄 한라봉",
        features: [
            "제주 청정지역 재배",
            "당도 선별 최상급",
            "신선도 보장 냉장 배송",
            "선물용 고급 패키징"
        ],
        details: {
            origin: "제주특별자치도",
            weight: "3kg (10-12입)",
            storage: "냉장보관 권장",
            expiry: "수령 후 7일 이내 섭취 권장"
        },
        reviews: [
            { author: "김지현", rating: 5, text: "한라봉이 정말 크고 달아요!" },
            { author: "이민수", rating: 5, text: "선물용으로 최고입니다" }
        ]
    },
    {
        id: 2,
        name: "제주 감귤 초콜릿",
        category: "food",
        price: "18,000",
        originalPrice: "22,000",
        badge: "NEW",
        image: "placeholder",
        description: "제주 감귤의 상큼함과 벨기에 초콜릿의 달콤함",
        features: [
            "벨기에산 프리미엄 초콜릿",
            "제주 감귤 농축액 함유",
            "수제 방식 제작",
            "선물용 고급 패키징"
        ],
        details: {
            origin: "제주특별자치도 (제조)",
            weight: "200g (약 20개)",
            storage: "직사광선 피해 서늘한 곳",
            expiry: "제조일로부터 6개월"
        },
        reviews: [
            { author: "박서연", rating: 5, text: "감귤향이 진하고 맛있어요" },
            { author: "최동현", rating: 4, text: "달콤쌉싸름한 맛이 일품" }
        ]
    },
    {
        id: 3,
        name: "제주 녹차 세트",
        category: "food",
        price: "28,000",
        originalPrice: "35,000",
        badge: null,
        image: "placeholder",
        description: "제주 청정 자연에서 자란 프리미엄 녹차",
        features: [
            "제주 유기농 녹차",
            "손으로 따서 덖은 차",
            "깊고 은은한 향",
            "티백 + 잎차 구성"
        ],
        details: {
            origin: "제주특별자치도 서귀포시",
            weight: "100g (티백 30개 + 잎차 50g)",
            storage: "밀봉하여 서늘한 곳 보관",
            expiry: "제조일로부터 1년"
        },
        reviews: [
            { author: "정수진", rating: 5, text: "향이 정말 좋아요" },
            { author: "강민호", rating: 5, text: "선물하기 좋은 구성" }
        ]
    },
    {
        id: 4,
        name: "제주 흑돼지 육포",
        category: "food",
        price: "25,000",
        originalPrice: null,
        badge: null,
        image: "placeholder",
        description: "제주 흑돼지 100% 프리미엄 수제 육포",
        features: [
            "제주 흑돼지 100%",
            "무색소, 무첨가물",
            "수제 방식 건조",
            "쫄깃한 식감"
        ],
        details: {
            origin: "제주특별자치도",
            weight: "150g",
            storage: "직사광선을 피해 서늘한 곳",
            expiry: "제조일로부터 3개월"
        },
        reviews: [
            { author: "윤지훈", rating: 5, text: "맥주 안주로 최고!" },
            { author: "임현우", rating: 5, text: "쫄깃하고 맛있어요" }
        ]
    },
    {
        id: 5,
        name: "제주 감귤주스",
        category: "food",
        price: "15,000",
        originalPrice: "18,000",
        badge: null,
        image: "placeholder",
        description: "제주 감귤 100% NFC 착즙 주스",
        features: [
            "제주 감귤 100%",
            "NFC(비농축) 착즙",
            "무가당, 무첨가",
            "신선한 과즙"
        ],
        details: {
            origin: "제주특별자치도",
            weight: "750ml x 2병",
            storage: "냉장보관",
            expiry: "제조일로부터 15일"
        },
        reviews: [
            { author: "배은서", rating: 5, text: "100% 천연이라 아이들도 좋아해요" },
            { author: "한상우", rating: 5, text: "상큼하고 달아요" }
        ]
    },
    {
        id: 6,
        name: "제주 한라산 꿀",
        category: "food",
        price: "32,000",
        originalPrice: null,
        badge: null,
        image: "placeholder",
        description: "제주 청정지역의 100% 천연 벌꿀",
        features: [
            "제주 야생화 꿀",
            "100% 천연 벌꿀",
            "무가공 원액",
            "프리미엄 품질"
        ],
        details: {
            origin: "제주특별자치도 한라산",
            weight: "500g",
            storage: "직사광선을 피해 실온보관",
            expiry: "제조일로부터 2년"
        },
        reviews: [
            { author: "조민준", rating: 5, text: "품질이 정말 좋아요" },
            { author: "송하은", rating: 5, text: "선물용으로 구매했는데 만족" }
        ]
    },
    {
        id: 7,
        name: "제주 흑돼지 소시지",
        category: "food",
        price: "22,000",
        originalPrice: "27,000",
        badge: null,
        image: "placeholder",
        description: "제주 흑돼지로 만든 프리미엄 수제 소시지",
        features: [
            "제주 흑돼지 70% 함유",
            "무색소, 무첨가물",
            "수제 방식 제조",
            "풍부한 육즙"
        ],
        details: {
            origin: "제주특별자치도",
            weight: "400g (8개입)",
            storage: "냉장보관",
            expiry: "제조일로부터 30일"
        },
        reviews: [
            { author: "이재훈", rating: 5, text: "육즙이 가득하고 맛있어요" },
            { author: "김나영", rating: 4, text: "아이들이 좋아해요" }
        ]
    },
    {
        id: 8,
        name: "제주 천혜향 세트",
        category: "food",
        price: "38,000",
        originalPrice: "45,000",
        badge: "LIMITED",
        image: "placeholder",
        description: "제주 프리미엄 천혜향 선물 세트",
        features: [
            "당도 선별 최상급",
            "제주 청정지역 재배",
            "선물용 고급 패키징",
            "신선도 보장"
        ],
        details: {
            origin: "제주특별자치도 서귀포시",
            weight: "3kg (8-10입)",
            storage: "냉장보관 권장",
            expiry: "수령 후 10일 이내 섭취"
        },
        reviews: [
            { author: "박민지", rating: 5, text: "과즙이 풍부하고 달아요" },
            { author: "최우진", rating: 5, text: "명절 선물로 최고" }
        ]
    },
    {
        id: 9,
        name: "제주 감귤 마카롱",
        category: "food",
        price: "20,000",
        originalPrice: null,
        badge: "NEW",
        image: "placeholder",
        description: "제주 감귤을 품은 프리미엄 마카롱",
        features: [
            "제주 감귤 필링",
            "프랑스식 전통 레시피",
            "수제 방식 제작",
            "고급 패키징"
        ],
        details: {
            origin: "제주특별자치도 (제조)",
            weight: "150g (6개입)",
            storage: "냉장보관",
            expiry: "제조일로부터 7일"
        },
        reviews: [
            { author: "신유진", rating: 5, text: "정말 맛있어요!" },
            { author: "홍성민", rating: 5, text: "선물하기 좋아요" }
        ]
    },
    {
        id: 10,
        name: "제주 흑돼지 햄 세트",
        category: "food",
        price: "35,000",
        originalPrice: "42,000",
        badge: null,
        image: "placeholder",
        description: "제주 흑돼지 프리미엄 햄 선물 세트",
        features: [
            "제주 흑돼지 100%",
            "무색소, 무첨가물",
            "훈제 방식 제조",
            "선물용 고급 패키징"
        ],
        details: {
            origin: "제주특별자치도",
            weight: "600g (3종)",
            storage: "냉장보관",
            expiry: "제조일로부터 60일"
        },
        reviews: [
            { author: "권도현", rating: 5, text: "고급스럽고 맛있어요" },
            { author: "이서현", rating: 5, text: "선물용으로 완벽" }
        ]
    },
    {
        id: 11,
        name: "제주 돌하르방 키링",
        category: "goods",
        price: "12,000",
        originalPrice: null,
        badge: null,
        image: "placeholder",
        description: "제주를 대표하는 돌하르방 캐릭터 키링",
        features: [
            "귀여운 캐릭터 디자인",
            "고급 메탈 소재",
            "실용적인 사이즈",
            "선물용 패키징"
        ],
        details: {
            origin: "제주특별자치도 (디자인)",
            size: "5cm x 3cm",
            material: "메탈 + 에나멜",
            color: "블랙, 화이트 (택1)"
        },
        reviews: [
            { author: "장민서", rating: 5, text: "너무 귀여워요!" },
            { author: "조예린", rating: 5, text: "선물하기 좋아요" }
        ]
    },
    {
        id: 12,
        name: "제주 감귤 캔들",
        category: "goods",
        price: "16,000",
        originalPrice: "20,000",
        badge: null,
        image: "placeholder",
        description: "제주 감귤향이 나는 천연 소이 캔들",
        features: [
            "100% 천연 소이왁스",
            "제주 감귤 에센셜 오일",
            "은은한 향",
            "고급 유리 용기"
        ],
        details: {
            origin: "제주특별자치도 (제조)",
            weight: "200g",
            burnTime: "약 40시간",
            material: "소이왁스, 천연향료"
        },
        reviews: [
            { author: "한예슬", rating: 5, text: "향이 정말 좋아요" },
            { author: "김태양", rating: 4, text: "인테리어 소품으로 좋음" }
        ]
    },
    {
        id: 13,
        name: "제주 티셔츠",
        category: "goods",
        price: "25,000",
        originalPrice: null,
        badge: null,
        image: "placeholder",
        description: "제주의 감성을 담은 프리미엄 티셔츠",
        features: [
            "100% 면 소재",
            "제주 감성 디자인",
            "편안한 착용감",
            "유니크 프린팅"
        ],
        details: {
            origin: "제주특별자치도 (디자인)",
            size: "S, M, L, XL",
            material: "면 100%",
            color: "화이트, 블랙, 네이비 (택1)"
        },
        reviews: [
            { author: "문지훈", rating: 5, text: "디자인 세련되고 편해요" },
            { author: "서윤아", rating: 5, text: "일상복으로 자주 입어요" }
        ]
    },
    {
        id: 14,
        name: "제주 감귤 모자",
        category: "goods",
        price: "18,000",
        originalPrice: "23,000",
        badge: null,
        image: "placeholder",
        description: "제주 감귤을 모티브로 한 귀여운 볼캡",
        features: [
            "귀여운 감귤 자수",
            "조절 가능한 사이즈",
            "통기성 좋은 소재",
            "실용적인 디자인"
        ],
        details: {
            origin: "제주특별자치도 (디자인)",
            size: "Free (조절 가능)",
            material: "면 80%, 폴리 20%",
            color: "오렌지, 그린 (택1)"
        },
        reviews: [
            { author: "안소희", rating: 5, text: "너무 귀엽고 실용적" },
            { author: "유준혁", rating: 5, text: "제주 여행 필수템" }
        ]
    },
    {
        id: 15,
        name: "제주 엽서 세트",
        category: "goods",
        price: "8,000",
        originalPrice: null,
        badge: null,
        image: "placeholder",
        description: "제주의 아름다운 풍경을 담은 프리미엄 엽서",
        features: [
            "제주 대표 풍경 12장",
            "고급 용지 사용",
            "세련된 디자인",
            "선물용 패키징"
        ],
        details: {
            origin: "제주특별자치도 (제작)",
            size: "10cm x 15cm",
            quantity: "12장 세트",
            material: "고급 아트지"
        },
        reviews: [
            { author: "오세진", rating: 5, text: "사진이 정말 예쁘고 고급스러워요" },
            { author: "정다은", rating: 5, text: "선물로 좋아요" }
        ]
    }
];
