// ========================================
// JEJU SELECT - Main JavaScript
// ========================================

// ----------------------------------------
// 주문 연락처 설정 (실제 정보로 바꿔주세요)
// 비워두면 팝업의 주문 버튼이 하단 문의(CONTACT) 섹션으로 이동합니다.
// ----------------------------------------
const SHOP_CONTACT = {
    phone: '',     // 예: '064-123-4567'
    kakaoUrl: ''   // 예: 'https://pf.kakao.com/_xxxxxx/chat'
};

// HTML 이스케이프 (상품 데이터에 특수문자가 있어도 화면이 깨지지 않도록)
function esc(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// 상품 사진 목록 반환 (images 배열 > image 문자열 순, "placeholder"는 사진 없음으로 처리)
function getProductImages(product) {
    const list = Array.isArray(product.images) && product.images.length
        ? product.images
        : [product.image];
    return list.filter(src => src && src !== 'placeholder');
}

const CATEGORY_LABEL = { food: 'JEJU FOOD', goods: 'JEJU GOODS' };

// 사진이 없을 때 보여주는 대체 이미지 (가독성 높은 대비)
function placeholderHTML(product, size = 'card') {
    return `
        <div class="image-fallback image-fallback--${size}" role="img" aria-label="${esc(product.name)} 이미지 준비 중">
            <span class="image-fallback-label">${esc(CATEGORY_LABEL[product.category] || 'JEJU SELECT')}</span>
            <span class="image-fallback-name">${esc(product.name)}</span>
            <span class="image-fallback-note">IMAGE COMING SOON</span>
        </div>
    `;
}

// 모바일 메뉴 토글
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');

mobileMenuBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// 스크롤 시 네비게이션 스타일 변경
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 100);
});

// ========================================
// 상품 렌더링
// ========================================
const productGrid = document.getElementById('productGrid');
let currentCategory = 'all';

const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
            cardObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -100px 0px' });

function renderProducts(category = 'all') {
    productGrid.innerHTML = '';

    const filteredProducts = category === 'all'
        ? productsData
        : productsData.filter(product => product.category === category);

    filteredProducts.forEach(product => {
        const card = createProductCard(product);
        productGrid.appendChild(card);
        cardObserver.observe(card); // 필터 변경 후에도 등장 애니메이션 적용
    });
}

function createProductCard(product) {
    const card = document.createElement('a');
    card.href = `?product=${product.id}`;
    card.className = 'product-card';
    card.addEventListener('click', (e) => {
        e.preventDefault();
        openProductModal(product);
    });

    const images = getProductImages(product);
    const imageHTML = images.length
        ? `<img src="${esc(images[0])}" alt="${esc(product.name)}" loading="lazy">`
        : placeholderHTML(product, 'card');

    card.innerHTML = `
        <div class="product-image">
            ${imageHTML}
            ${product.badge ? `<span class="product-badge">${esc(product.badge)}</span>` : ''}
        </div>
        <div class="product-info">
            <h4 class="product-name">${esc(product.name)}</h4>
            <div class="product-price-wrapper">
                <span class="product-price">${esc(product.price)}원</span>
                ${product.originalPrice ? `<span class="product-original-price">${esc(product.originalPrice)}원</span>` : ''}
            </div>
        </div>
    `;

    return card;
}

// 카테고리 필터
const filterButtons = document.querySelectorAll('.filter-btn');
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.dataset.category;
        renderProducts(currentCategory);
    });
});

// ========================================
// 상품 상세 모달
// ========================================
let lastFocusedElement = null;

function discountRate(product) {
    if (!product.originalPrice) return null;
    const price = parseInt(String(product.price).replace(/\D/g, ''), 10);
    const original = parseInt(String(product.originalPrice).replace(/\D/g, ''), 10);
    if (!price || !original || original <= price) return null;
    return Math.round((1 - price / original) * 100);
}

function orderButtonsHTML(product) {
    const phoneHref = SHOP_CONTACT.phone ? `tel:${SHOP_CONTACT.phone.replace(/[^\d+]/g, '')}` : '#contact';
    const kakaoHref = SHOP_CONTACT.kakaoUrl || '#contact';
    const kakaoTarget = SHOP_CONTACT.kakaoUrl ? ' target="_blank" rel="noopener"' : '';
    return `
        <div class="modal-actions">
            <a class="modal-btn modal-btn--primary" href="${esc(kakaoHref)}"${kakaoTarget} data-modal-link>카카오톡으로 주문하기</a>
            <a class="modal-btn" href="${esc(phoneHref)}" data-modal-link>전화 주문</a>
        </div>
        <p class="modal-actions-note">여행 마지막 날, 탑승하신 버스에서 상품을 받아가세요.</p>
    `;
}

function openProductModal(product, { updateUrl = true } = {}) {
    let modal = document.getElementById('productModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'productModal';
        modal.className = 'modal';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-labelledby', 'modalTitle');
        document.body.appendChild(modal);
    }

    const images = getProductImages(product);
    const rate = discountRate(product);
    const isFood = product.category === 'food';
    const d = product.details || {};

    const mainImage = images.length
        ? `<img class="modal-main-img" src="${esc(images[0])}" alt="${esc(product.name)}">`
        : placeholderHTML(product, 'modal');

    const thumbs = images.length > 1 ? `
        <div class="modal-thumbs">
            ${images.map((src, i) => `
                <button type="button" class="modal-thumb${i === 0 ? ' active' : ''}" data-src="${esc(src)}" aria-label="사진 ${i + 1}">
                    <img src="${esc(src)}" alt="" loading="lazy">
                </button>
            `).join('')}
        </div>
    ` : '';

    const detailRows = [
        ['원산지', d.origin],
        [isFood ? '중량' : '사이즈', d.weight || d.size],
        ['보관방법', d.storage],
        [isFood ? '유통기한' : '소재', d.expiry || d.material]
    ].filter(([, v]) => v);

    modal.innerHTML = `
        <div class="modal-content">
            <button type="button" class="modal-close" aria-label="닫기">×</button>
            <div class="modal-grid">
                <div class="modal-media">
                    <div class="modal-image">${mainImage}</div>
                    ${thumbs}
                </div>
                <div class="modal-info">
                    ${product.badge ? `<span class="modal-badge">${esc(product.badge)}</span>` : ''}
                    <h2 class="modal-title" id="modalTitle">${esc(product.name)}</h2>
                    <div class="modal-price-wrapper">
                        ${rate ? `<span class="modal-discount">${rate}%</span>` : ''}
                        <span class="modal-price">${esc(product.price)}<small>원</small></span>
                        ${product.originalPrice ? `<span class="modal-original-price">${esc(product.originalPrice)}원</span>` : ''}
                    </div>

                    <p class="modal-description">${esc(product.description)}</p>

                    ${orderButtonsHTML(product)}

                    ${product.features && product.features.length ? `
                        <div class="modal-section">
                            <h5 class="modal-section-title">FEATURES</h5>
                            <ul class="feature-list">
                                ${product.features.map(f => `<li>${esc(f)}</li>`).join('')}
                            </ul>
                        </div>
                    ` : ''}

                    ${detailRows.length ? `
                        <div class="modal-section">
                            <h5 class="modal-section-title">PRODUCT DETAILS</h5>
                            <dl class="detail-grid">
                                ${detailRows.map(([label, value]) => `
                                    <dt class="detail-label">${esc(label)}</dt>
                                    <dd class="detail-value">${esc(value)}</dd>
                                `).join('')}
                            </dl>
                        </div>
                    ` : ''}

                    ${product.reviews && product.reviews.length ? `
                        <div class="modal-reviews">
                            <h5 class="modal-section-title">REVIEWS</h5>
                            ${product.reviews.map(review => `
                                <div class="review-item">
                                    <div class="review-header">
                                        <span class="review-rating" aria-label="별점 ${review.rating}점">${'★'.repeat(review.rating)}${'☆'.repeat(Math.max(0, 5 - review.rating))}</span>
                                        <span class="review-author">${esc(review.author)}</span>
                                    </div>
                                    <p class="review-text">${esc(review.text)}</p>
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}
                </div>
            </div>
        </div>
    `;

    // 이벤트 연결
    modal.querySelector('.modal-close').addEventListener('click', () => closeProductModal());
    modal.querySelectorAll('.modal-thumb').forEach(btn => {
        btn.addEventListener('click', () => {
            modal.querySelector('.modal-main-img').src = btn.dataset.src;
            modal.querySelectorAll('.modal-thumb').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
    modal.querySelectorAll('[data-modal-link]').forEach(link => {
        if (link.getAttribute('href') === '#contact') {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                closeProductModal();
                scrollToSection('#contact');
            });
        }
    });

    lastFocusedElement = document.activeElement;
    modal.scrollTop = 0;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    modal.querySelector('.modal-close').focus({ preventScroll: true });

    if (updateUrl) setProductIdToUrl(product.id);
}

function closeProductModal({ updateUrl = true } = {}) {
    const modal = document.getElementById('productModal');
    if (!modal || !modal.classList.contains('active')) return;
    modal.classList.remove('active');
    document.body.style.overflow = '';
    if (updateUrl) removeProductIdFromUrl();
    if (lastFocusedElement && lastFocusedElement.focus) {
        lastFocusedElement.focus({ preventScroll: true });
    }
}

// ESC 키로 모달 닫기
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProductModal();
});

// 모달 배경 클릭 시 닫기
document.addEventListener('click', (e) => {
    const modal = document.getElementById('productModal');
    if (modal && e.target === modal) closeProductModal();
});

// ========================================
// 문의 폼 제출
// ========================================
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('문의가 접수되었습니다. 빠른 시일 내에 답변드리겠습니다.');
    contactForm.reset();
});

// ========================================
// 스무스 스크롤
// ========================================
function scrollToSection(selector) {
    let target = null;
    try {
        target = document.querySelector(selector);
    } catch (err) {
        return;
    }
    if (target) {
        window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
    }
}

// ========================================
// URL 파라미터로 상품 ID 관리 (공유 링크 + 뒤로가기 지원)
// ========================================
function getProductIdFromUrl() {
    return new URLSearchParams(window.location.search).get('product');
}

function setProductIdToUrl(productId) {
    const url = new URL(window.location);
    if (url.searchParams.get('product') === String(productId)) return;
    url.searchParams.set('product', productId);
    window.history.pushState({ product: productId }, '', url);
}

function removeProductIdFromUrl() {
    const url = new URL(window.location);
    if (!url.searchParams.has('product')) return;
    url.searchParams.delete('product');
    window.history.pushState({}, '', url);
}

function syncModalWithUrl() {
    const productId = getProductIdFromUrl();
    const product = productId && productsData.find(p => p.id === parseInt(productId, 10));
    if (product) {
        openProductModal(product, { updateUrl: false });
    } else {
        closeProductModal({ updateUrl: false });
    }
}

// 브라우저 뒤로가기/앞으로가기 시 모달 상태 동기화
window.addEventListener('popstate', syncModalWithUrl);

// ========================================
// 초기화
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();

    // 페이지 내 앵커 링크 스무스 스크롤 ("#"만 있는 링크는 무시)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (!href || href === '#') {
                e.preventDefault();
                return;
            }
            e.preventDefault();
            scrollToSection(href);
        });
    });

    document.querySelectorAll('.step-card').forEach(el => cardObserver.observe(el));

    // 공유 링크(?product=ID)로 들어온 경우 모달 열기
    syncModalWithUrl();
});
