// ========================================
// JEJU SELECT - Main JavaScript
// ========================================

// ----------------------------------------
// 사이트 설정 (카카오톡 링크 등)은 products-data.js의 siteSettings에서 관리합니다.
// 관리자 페이지(admin.html) > 사이트 설정에서 수정할 수 있습니다.
// ----------------------------------------
const SITE = Object.assign(
    { kakaoUrl: '', kakaoId: '', address: '', hours: '', showSelly: true, heroImage: 'images/hero/stonewall-sky.jpg', heroTheme: 'dark' },
    typeof siteSettings !== 'undefined' ? siteSettings : {}
);

// 공개 상품만 (관리자에서 '숨김' 처리한 상품 제외)
const visibleProducts = () => productsData.filter(p => !p.hidden);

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
        ? visibleProducts()
        : visibleProducts().filter(product => product.category === category);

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

// 셀리: 제주셀렉트의 가상 판매 매니저 캐릭터
const SELLY_AVATAR = `
    <svg class="selly-avatar" viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="36" r="24" fill="#F7931E"/>
        <ellipse cx="32" cy="14" rx="7" ry="4" fill="#E07B10"/>
        <path d="M33 12 C 38 2 50 2 54 8 C 46 12 40 13 33 12 Z" fill="#5E8A3A"/>
        <circle cx="24" cy="34" r="3" fill="#3B2412"/><circle cx="40" cy="34" r="3" fill="#3B2412"/>
        <circle cx="25" cy="33" r="1" fill="#fff"/><circle cx="41" cy="33" r="1" fill="#fff"/>
        <ellipse cx="19" cy="41" rx="4" ry="2.5" fill="#FF6B4A" opacity="0.45"/><ellipse cx="45" cy="41" rx="4" ry="2.5" fill="#FF6B4A" opacity="0.45"/>
        <path d="M27 42 Q32 47 37 42" stroke="#3B2412" stroke-width="2.2" fill="none" stroke-linecap="round"/>
        <ellipse cx="23" cy="24" rx="6" ry="3" fill="#FFD18A" opacity="0.6" transform="rotate(-30 23 24)"/>
    </svg>`;

function sellyHTML(product) {
    const s = product.selly;
    if (SITE.showSelly === false || !s || !(s.headline || s.comment)) return '';
    return `
        <section class="selly" aria-label="셀리의 추천">
            <div class="selly-head">
                ${SELLY_AVATAR}
                <div>
                    <p class="selly-kicker">SELLY'S PICK</p>
                    <p class="selly-name">셀리의 추천 <span>제주셀렉트 가상 매니저</span></p>
                </div>
            </div>
            ${s.headline ? `<p class="selly-headline">“${esc(s.headline)}”</p>` : ''}
            ${s.comment ? `<p class="selly-comment">${esc(s.comment)}</p>` : ''}
            ${s.tip ? `<p class="selly-tip"><strong>셀리 TIP</strong>${esc(s.tip)}</p>` : ''}
        </section>
    `;
}

function orderButtonsHTML(product) {
    return `
        <div class="modal-actions">
            <a class="btn-kakao btn-kakao--block" href="#contact" data-kakao>
                <svg class="kakao-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3C6.48 3 2 6.58 2 11c0 2.83 1.86 5.32 4.66 6.74l-.95 3.48c-.08.3.26.54.52.37l4.12-2.73c.54.06 1.09.1 1.65.1 5.52 0 10-3.58 10-8s-4.48-8-10-8z"/></svg>
                카카오톡으로 주문하기
            </a>
        </div>
        <p class="modal-actions-note">카카오톡으로 상품명을 보내주시면 주문을 도와드려요. 여행 마지막 날, 탑승하신 버스에서 받아가세요.</p>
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

                    ${sellyHTML(product)}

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
    bindKakaoLinks(modal);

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
// 카카오톡 연결
// 링크가 아직 없으면 안내 메시지를 보여줍니다.
// ========================================
let toastTimer = null;
function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function bindKakaoLinks(root = document) {
    root.querySelectorAll('[data-kakao]').forEach(link => {
        if (link.dataset.kakaoBound) return;
        link.dataset.kakaoBound = '1';
        if (SITE.kakaoUrl) {
            link.href = SITE.kakaoUrl;
            link.target = '_blank';
            link.rel = 'noopener';
        } else {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopImmediatePropagation();
                showToast('카카오톡 채널 링크를 준비 중입니다. 곧 연결해드릴게요!');
            });
        }
    });
}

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
    try { window.history.pushState({ product: productId }, '', url); } catch (err) { /* 미리보기 등 제한된 환경 */ }
}

function removeProductIdFromUrl() {
    const url = new URL(window.location);
    if (!url.searchParams.has('product')) return;
    url.searchParams.delete('product');
    try { window.history.pushState({}, '', url); } catch (err) { /* 미리보기 등 제한된 환경 */ }
}

function syncModalWithUrl() {
    const productId = getProductIdFromUrl();
    const product = productId && visibleProducts().find(p => p.id === parseInt(productId, 10));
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
function applySiteInfo() {
    // 카카오 채널 ID·주소·상담시간을 siteSettings 값으로 표시
    // 히어로 배경 이미지·톤
    const hero = document.getElementById('home');
    if (hero) {
        if (SITE.heroImage) hero.style.setProperty('--hero-image', `url("${SITE.heroImage.replace(/"/g, '')}")`);
        hero.classList.toggle('hero--dark', SITE.heroTheme === 'dark');
        hero.classList.toggle('hero--light', SITE.heroTheme !== 'dark');
    }
    ['kakaoId', 'address', 'hours'].forEach(key => {
        document.querySelectorAll(`[data-site="${key}"]`).forEach(el => {
            if (SITE[key]) el.textContent = SITE[key];
        });
    });
    const countEl = document.getElementById('statProductCount');
    if (countEl) countEl.textContent = visibleProducts().length;
    const yearEl = document.getElementById('copyrightYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
}

document.addEventListener('DOMContentLoaded', () => {
    applySiteInfo();
    bindKakaoLinks();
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
