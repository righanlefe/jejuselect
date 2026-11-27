// ========================================
// JEJU SELECT 상품·사이트 데이터
// 이 파일은 관리자 페이지(admin.html)에서 자동으로 저장됩니다.
// 직접 편집해도 되지만, JSON 형식(따옴표 포함)을 유지해주세요.
// ========================================
const siteSettings = {
    "kakaoUrl": "",
    "kakaoId": "@제주셀렉트",
    "address": "제주특별자치도 제주시",
    "hours": "24시간 실시간 상담",
    "showSelly": true,
    "heroImage": "images/hero/stonewall-sky.jpg",
    "heroTheme": "dark"
};

const productsData = [
    {
        "id": 1,
        "name": "제주 한라봉 세트",
        "category": "food",
        "price": "35,000",
        "originalPrice": "42,000",
        "badge": "BEST",
        "image": "images/products/p1.jpg",
        "description": "제주 청정지역에서 재배한 프리미엄 한라봉",
        "features": [
            "제주 청정지역 재배",
            "당도 선별 최상급",
            "신선도 보장 냉장 배송",
            "선물용 고급 패키징"
        ],
        "details": {
            "origin": "제주특별자치도",
            "weight": "3kg (10-12입)",
            "storage": "냉장보관 권장",
            "expiry": "수령 후 7일 이내 섭취 권장"
        },
        "images": [
            "images/products/p1.jpg"
        ],
        "selly": {
            "headline": "껍질을 까는 순간 향이 먼저 반겨줘요",
            "comment": "볼록한 꼭지를 잡고 반으로 가르니 과즙이 손목까지 흘렀어요. 당도 선별을 거친 것만 담아서 새콤함보다 단맛이 먼저 오고, 알맹이가 탱글해서 씹는 맛도 좋아요.",
            "tip": "냉장고에 30분쯤 두었다가 드시면 단맛이 더 또렷해져요. 10~12입이라 가족 선물로 딱이에요."
        }
    },
    {
        "id": 2,
        "name": "제주 감귤 초콜릿",
        "category": "food",
        "price": "18,000",
        "originalPrice": "22,000",
        "badge": "NEW",
        "image": "images/products/p2.jpg",
        "description": "제주 감귤의 상큼함과 벨기에 초콜릿의 달콤함",
        "features": [
            "벨기에산 프리미엄 초콜릿",
            "제주 감귤 농축액 함유",
            "수제 방식 제작",
            "선물용 고급 패키징"
        ],
        "details": {
            "origin": "제주특별자치도 (제조)",
            "weight": "200g (약 20개)",
            "storage": "직사광선 피해 서늘한 곳",
            "expiry": "제조일로부터 6개월"
        },
        "images": [
            "images/products/p2.jpg"
        ],
        "selly": {
            "headline": "한 알마다 제주 감귤이 톡 하고 터져요",
            "comment": "벨기에 초콜릿의 진한 단맛 뒤로 감귤향이 상큼하게 따라와서 몇 개를 먹어도 물리지 않았어요. 약 20개가 들어 있어 여럿이 나눠 먹기도 좋아요.",
            "tip": "따뜻한 아메리카노와 같이 드셔보세요. 직사광선을 피해 서늘한 곳에 두면 오래 즐길 수 있어요."
        }
    },
    {
        "id": 3,
        "name": "제주 녹차 세트",
        "category": "food",
        "price": "28,000",
        "originalPrice": "35,000",
        "badge": null,
        "image": "images/products/p3.jpg",
        "description": "제주 청정 자연에서 자란 프리미엄 녹차",
        "features": [
            "제주 유기농 녹차",
            "손으로 따서 덖은 차",
            "깊고 은은한 향",
            "티백 + 잎차 구성"
        ],
        "details": {
            "origin": "제주특별자치도 서귀포시",
            "weight": "100g (티백 30개 + 잎차 50g)",
            "storage": "밀봉하여 서늘한 곳 보관",
            "expiry": "제조일로부터 1년"
        },
        "images": [
            "images/products/p3.jpg"
        ],
        "selly": {
            "headline": "첫 모금은 고소하고, 끝은 은은하게 달아요",
            "comment": "손으로 따서 덖은 잎이라 그런지 우려낼수록 향이 깊어져요. 바쁜 아침엔 티백으로, 여유로운 주말 오후엔 잎차로 천천히 즐기고 있어요.",
            "tip": "잎차는 80℃ 정도의 물에 1~2분만 우리면 쓴맛 없이 부드러워요."
        }
    },
    {
        "id": 4,
        "name": "제주 흑돼지 육포",
        "category": "food",
        "price": "25,000",
        "originalPrice": null,
        "badge": null,
        "image": "images/products/p4.jpg",
        "description": "제주 흑돼지 100% 프리미엄 수제 육포",
        "features": [
            "제주 흑돼지 100%",
            "무색소, 무첨가물",
            "수제 방식 건조",
            "쫄깃한 식감"
        ],
        "details": {
            "origin": "제주특별자치도",
            "weight": "150g",
            "storage": "직사광선을 피해 서늘한 곳",
            "expiry": "제조일로부터 3개월"
        },
        "images": [
            "images/products/p4.jpg"
        ],
        "selly": {
            "headline": "씹을수록 올라오는 흑돼지의 고소함",
            "comment": "색소와 첨가물을 넣지 않아 짜거나 자극적이지 않고, 쫄깃하게 씹히면서 흑돼지 특유의 고소한 맛이 올라와요. 여행 마지막 날 버스에서 하나씩 꺼내 먹기 좋은 간식이에요.",
            "tip": "맥주 안주로 최고예요. 전자레인지에 10초만 데우면 풍미가 더 살아나요."
        }
    },
    {
        "id": 5,
        "name": "제주 감귤주스",
        "category": "food",
        "price": "15,000",
        "originalPrice": "18,000",
        "badge": null,
        "image": "images/products/p5.jpg",
        "description": "제주 감귤 100% NFC 착즙 주스",
        "features": [
            "제주 감귤 100%",
            "NFC(비농축) 착즙",
            "무가당, 무첨가",
            "신선한 과즙"
        ],
        "details": {
            "origin": "제주특별자치도",
            "weight": "750ml x 2병",
            "storage": "냉장보관",
            "expiry": "제조일로부터 15일"
        },
        "images": [
            "images/products/p5.jpg"
        ],
        "selly": {
            "headline": "감귤을 그대로 짜낸 맛, 설탕 없이도 달아요",
            "comment": "농축하지 않은 NFC 착즙이라 뚜껑을 여는 순간 생감귤 향이 나요. 무가당인데도 충분히 달콤해서 온 가족 아침 주스로 좋아요.",
            "tip": "제조일로부터 15일이라 받으시면 냉장 보관하고 일찍 드세요. 살짝 흔들어 마시면 과육까지 즐길 수 있어요."
        }
    },
    {
        "id": 6,
        "name": "제주 한라산 꿀",
        "category": "food",
        "price": "32,000",
        "originalPrice": null,
        "badge": null,
        "image": "images/products/p6.jpg",
        "description": "제주 청정지역의 100% 천연 벌꿀",
        "features": [
            "제주 야생화 꿀",
            "100% 천연 벌꿀",
            "무가공 원액",
            "프리미엄 품질"
        ],
        "details": {
            "origin": "제주특별자치도 한라산",
            "weight": "500g",
            "storage": "직사광선을 피해 실온보관",
            "expiry": "제조일로부터 2년"
        },
        "images": [
            "images/products/p6.jpg"
        ],
        "selly": {
            "headline": "한 숟갈에 담긴 제주 야생화",
            "comment": "가공하지 않은 원액이라 향이 진하고 끝맛이 깔끔해요. 꽃향이 은은하게 남아서 그냥 떠먹어도 맛있었어요.",
            "tip": "따뜻한 물에 레몬과 함께 타 드시거나 그릭요거트에 곁들여보세요. 실온 보관이라 편해요."
        }
    },
    {
        "id": 7,
        "name": "제주 흑돼지 소시지",
        "category": "food",
        "price": "22,000",
        "originalPrice": "27,000",
        "badge": null,
        "image": "images/products/p7.jpg",
        "description": "제주 흑돼지로 만든 프리미엄 수제 소시지",
        "features": [
            "제주 흑돼지 70% 함유",
            "무색소, 무첨가물",
            "수제 방식 제조",
            "풍부한 육즙"
        ],
        "details": {
            "origin": "제주특별자치도",
            "weight": "400g (8개입)",
            "storage": "냉장보관",
            "expiry": "제조일로부터 30일"
        },
        "images": [
            "images/products/p7.jpg"
        ],
        "selly": {
            "headline": "톡 터지는 육즙에 깜짝 놀랐어요",
            "comment": "흑돼지가 70% 들어가 탱탱하게 씹히고, 굽는 순간 육즙이 배어 나와요. 색소와 첨가물을 넣지 않아 부담 없이 즐기기 좋아요.",
            "tip": "칼집을 살짝 내서 팬에 굴리며 구우면 겉은 바삭, 속은 촉촉해요."
        }
    },
    {
        "id": 8,
        "name": "제주 천혜향 세트",
        "category": "food",
        "price": "38,000",
        "originalPrice": "45,000",
        "badge": "LIMITED",
        "image": "images/products/p8.jpg",
        "description": "제주 프리미엄 천혜향 선물 세트",
        "features": [
            "당도 선별 최상급",
            "제주 청정지역 재배",
            "선물용 고급 패키징",
            "신선도 보장"
        ],
        "details": {
            "origin": "제주특별자치도 서귀포시",
            "weight": "3kg (8-10입)",
            "storage": "냉장보관 권장",
            "expiry": "수령 후 10일 이내 섭취"
        },
        "images": [
            "images/products/p8.jpg"
        ],
        "selly": {
            "headline": "향이 하늘까지 닿는다는 이름 그대로",
            "comment": "과즙이 정말 풍부하고 향이 화사해요. 한라봉보다 부드러운 단맛이라 처음 드시는 분들도 금방 반하는 맛이에요.",
            "tip": "수령 후 10일 안에 드시면 가장 맛있어요. 부모님 선물로 강력 추천해요."
        }
    },
    {
        "id": 9,
        "name": "제주 감귤 마카롱",
        "category": "food",
        "price": "20,000",
        "originalPrice": null,
        "badge": "NEW",
        "image": "images/products/p9.jpg",
        "description": "제주 감귤을 품은 프리미엄 마카롱",
        "features": [
            "제주 감귤 필링",
            "프랑스식 전통 레시피",
            "수제 방식 제작",
            "고급 패키징"
        ],
        "details": {
            "origin": "제주특별자치도 (제조)",
            "weight": "150g (6개입)",
            "storage": "냉장보관",
            "expiry": "제조일로부터 7일"
        },
        "images": [
            "images/products/p9.jpg"
        ],
        "selly": {
            "headline": "바삭, 쫀득, 그리고 상큼한 감귤 필링",
            "comment": "프랑스식 레시피로 만든 꼬끄가 겉은 바삭하고 속은 쫀득해요. 가운데 감귤 필링이 단맛을 잡아줘서 자꾸 하나 더 손이 가요.",
            "tip": "드시기 10분 전에 냉장고에서 꺼내두면 식감이 가장 좋아요. 제조일로부터 7일 안에 드세요."
        }
    },
    {
        "id": 10,
        "name": "제주 흑돼지 햄 세트",
        "category": "food",
        "price": "35,000",
        "originalPrice": "42,000",
        "badge": null,
        "image": "images/products/p10.jpg",
        "description": "제주 흑돼지 프리미엄 햄 선물 세트",
        "features": [
            "제주 흑돼지 100%",
            "무색소, 무첨가물",
            "훈제 방식 제조",
            "선물용 고급 패키징"
        ],
        "details": {
            "origin": "제주특별자치도",
            "weight": "600g (3종)",
            "storage": "냉장보관",
            "expiry": "제조일로부터 60일"
        },
        "images": [
            "images/products/p10.jpg"
        ],
        "selly": {
            "headline": "세 가지 맛으로 즐기는 훈제 흑돼지",
            "comment": "훈제 향이 은은하게 배어 있고, 흑돼지 100%라 고기 결이 살아 있어요. 세 종류를 하나씩 비교해 먹는 재미가 있어요.",
            "tip": "얇게 썰어 치즈와 크래커에 올리면 근사한 와인 안주가 돼요. 명절 선물로도 좋아요."
        }
    },
    {
        "id": 11,
        "name": "제주 돌하르방 키링",
        "category": "goods",
        "price": "12,000",
        "originalPrice": null,
        "badge": null,
        "image": "images/products/p11.jpg",
        "description": "제주를 대표하는 돌하르방 캐릭터 키링",
        "features": [
            "귀여운 캐릭터 디자인",
            "고급 메탈 소재",
            "실용적인 사이즈",
            "선물용 패키징"
        ],
        "details": {
            "origin": "제주특별자치도 (디자인)",
            "size": "5cm x 3cm",
            "material": "메탈 + 에나멜",
            "color": "블랙, 화이트 (택1)"
        },
        "images": [
            "images/products/p11.jpg"
        ],
        "selly": {
            "headline": "가방에 달면 제주가 따라다녀요",
            "comment": "메탈에 에나멜 마감이라 묵직하고 반짝여요. 돌하르방 표정이 귀여워서 볼 때마다 여행 생각이 나요.",
            "tip": "블랙과 화이트 중 고를 수 있어요. 친구나 연인과 색을 나눠 맞추는 걸 추천해요."
        }
    },
    {
        "id": 12,
        "name": "제주 감귤 캔들",
        "category": "goods",
        "price": "16,000",
        "originalPrice": "20,000",
        "badge": null,
        "image": "images/products/p12.jpg",
        "description": "제주 감귤향이 나는 천연 소이 캔들",
        "features": [
            "100% 천연 소이왁스",
            "제주 감귤 에센셜 오일",
            "은은한 향",
            "고급 유리 용기"
        ],
        "details": {
            "origin": "제주특별자치도 (제조)",
            "weight": "200g",
            "burnTime": "약 40시간",
            "material": "소이왁스, 천연향료"
        },
        "images": [
            "images/products/p12.jpg"
        ],
        "selly": {
            "headline": "불을 켜면 방 안이 감귤밭이 돼요",
            "comment": "천연 소이왁스에 제주 감귤 에센셜 오일을 담아 향이 자극적이지 않고 은은해요. 약 40시간 동안 켤 수 있어 오래 즐기기 좋아요.",
            "tip": "처음 켤 때 표면 전체가 녹을 때까지 2시간 정도 두면 끝까지 고르게 타요."
        }
    },
    {
        "id": 13,
        "name": "제주 티셔츠",
        "category": "goods",
        "price": "25,000",
        "originalPrice": null,
        "badge": null,
        "image": "images/products/p13.jpg",
        "description": "제주의 감성을 담은 프리미엄 티셔츠",
        "features": [
            "100% 면 소재",
            "제주 감성 디자인",
            "편안한 착용감",
            "유니크 프린팅"
        ],
        "details": {
            "origin": "제주특별자치도 (디자인)",
            "size": "S, M, L, XL",
            "material": "면 100%",
            "color": "화이트, 블랙, 네이비 (택1)"
        },
        "images": [
            "images/products/p13.jpg"
        ],
        "selly": {
            "headline": "제주 여행의 기분을 그대로 입어요",
            "comment": "면 100%라 부드럽고 통기성이 좋아 여행 중에 바로 갈아입어도 편해요. 프린팅이 과하지 않아 평소에 입기에도 좋아요.",
            "tip": "화이트·블랙·네이비 중 고를 수 있어요. 넉넉하게 입고 싶다면 한 사이즈 크게 추천해요."
        }
    },
    {
        "id": 14,
        "name": "제주 감귤 모자",
        "category": "goods",
        "price": "18,000",
        "originalPrice": "23,000",
        "badge": null,
        "image": "images/products/p14.jpg",
        "description": "제주 감귤을 모티브로 한 귀여운 볼캡",
        "features": [
            "귀여운 감귤 자수",
            "조절 가능한 사이즈",
            "통기성 좋은 소재",
            "실용적인 디자인"
        ],
        "details": {
            "origin": "제주특별자치도 (디자인)",
            "size": "Free (조절 가능)",
            "material": "면 80%, 폴리 20%",
            "color": "오렌지, 그린 (택1)"
        },
        "images": [
            "images/products/p14.jpg"
        ],
        "selly": {
            "headline": "쓰는 순간 표정까지 상큼해져요",
            "comment": "앞면 감귤 자수가 포인트라 사진에 정말 잘 나와요. 통기성 좋은 소재에 사이즈 조절도 돼서 하루 종일 써도 편했어요.",
            "tip": "오렌지와 그린 중 고를 수 있어요. 오름이나 바닷가 산책길에 꼭 써보세요."
        }
    },
    {
        "id": 15,
        "name": "제주 엽서 세트",
        "category": "goods",
        "price": "8,000",
        "originalPrice": null,
        "badge": null,
        "image": "images/products/p15.jpg",
        "description": "제주의 아름다운 풍경을 담은 프리미엄 엽서",
        "features": [
            "제주 대표 풍경 12장",
            "고급 용지 사용",
            "세련된 디자인",
            "선물용 패키징"
        ],
        "details": {
            "origin": "제주특별자치도 (제작)",
            "size": "10cm x 15cm",
            "quantity": "12장 세트",
            "material": "고급 아트지"
        },
        "images": [
            "images/products/p15.jpg"
        ],
        "selly": {
            "headline": "제주의 풍경 12장을 한 손에",
            "comment": "고급 아트지에 인쇄해서 색감이 선명하고 종이가 도톰해요. 넘겨볼 때마다 다녀온 제주 풍경이 다시 떠올라요.",
            "tip": "여행지에서 친구에게 한 장씩 써 보내거나, 액자에 넣어 인테리어 소품으로 써도 예뻐요."
        }
    }
];
