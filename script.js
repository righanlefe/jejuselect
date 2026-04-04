// ========================================
// JEJU SELECT - Main JavaScript
// ========================================

// 모바일 메뉴 토글
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');

mobileMenuBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// 네비게이션 메뉴 클릭 시 모바일 메뉴 닫기
navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// 스크롤 시 네비게이션 스타일 변경
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ========================================
// 상품 렌더링
// ========================================
const productGrid = document.getElementById('productGrid');
let currentCategory = 'all';

function renderProducts(category = 'all') {
    productGrid.innerHTML = '';
    
    const filteredProducts = category === 'all' 
        ? productsData 
        : productsData.filter(product => product.category === category);
    
    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productGrid.appendChild(productCard);
    });
}

function createProductCard(product) {
    const card = document.createElement('a');
    card.href = '#';
    card.className = 'product-card';
    card.onclick = (e) => {
        e.preventDefault();
        openProductModal(product);
    };
    
    card.innerHTML = `
        <div class="product-image">
            <div class="product-image-placeholder">
                ${product.name}
            </div>
            ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
        </div>
        <div class="product-info">
            <h4 class="product-name">${product.name}</h4>
            <div class="product-price-wrapper">
                <span class="product-price">${product.price}원</span>
                ${product.originalPrice ? `<span class="product-original-price">${product.originalPrice}원</span>` : ''}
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
        
        const category = btn.dataset.category;
        currentCategory = category;
        renderProducts(category);
    });
});

// ========================================
// 상품 상세 모달
// ========================================
function openProductModal(product) {
    // 모달 요소가 없으면 생성
    let modal = document.getElementById('productModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'productModal';
        modal.className = 'modal';
        document.body.appendChild(modal);
    }
    
    // 모달 내용 생성
    modal.innerHTML = `
        <button class="modal-close" onclick="closeProductModal()">×</button>
        <div class="modal-content">
            <div class="modal-grid">
                <div class="modal-image">
                    <div style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-size: 16px; color: var(--color-gray-300); letter-spacing: 0.1em;">
                        ${product.name}
                    </div>
                </div>
                <div class="modal-info">
                    ${product.badge ? `<span class="modal-badge">${product.badge}</span>` : ''}
                    <h2 class="modal-title">${product.name}</h2>
                    <div class="modal-price-wrapper">
                        <span class="modal-price">${product.price}원</span>
                        ${product.originalPrice ? `<span class="modal-original-price">${product.originalPrice}원</span>` : ''}
                    </div>
                    
                    <p class="modal-description">${product.description}</p>
                    
                    <div class="modal-section">
                        <h5 class="modal-section-title">FEATURES</h5>
                        <ul class="feature-list">
                            ${product.features.map(feature => `<li>${feature}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div class="modal-section">
                        <h5 class="modal-section-title">PRODUCT DETAILS</h5>
                        <div class="detail-grid">
                            <span class="detail-label">원산지</span>
                            <span class="detail-value">${product.details.origin}</span>
                            <span class="detail-label">${product.category === 'food' ? '중량' : '사이즈'}</span>
                            <span class="detail-value">${product.details.weight || product.details.size}</span>
                            <span class="detail-label">보관방법</span>
                            <span class="detail-value">${product.details.storage}</span>
                            <span class="detail-label">${product.category === 'food' ? '유통기한' : '소재'}</span>
                            <span class="detail-value">${product.details.expiry || product.details.material}</span>
                        </div>
                    </div>
                    
                    ${product.reviews && product.reviews.length > 0 ? `
                        <div class="modal-reviews">
                            <h5 class="modal-section-title">REVIEWS</h5>
                            ${product.reviews.map(review => `
                                <div class="review-item">
                                    <div class="review-header">
                                        <span class="review-rating">${'★'.repeat(review.rating)}</span>
                                        <span class="review-author">${review.author}</span>
                                    </div>
                                    <p class="review-text">"${review.text}"</p>
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}
                </div>
            </div>
        </div>
    `;
    
    // 모달 표시
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeProductModal() {
    const modal = document.getElementById('productModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// ESC 키로 모달 닫기
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeProductModal();
    }
});

// 모달 배경 클릭 시 닫기
document.addEventListener('click', (e) => {
    const modal = document.getElementById('productModal');
    if (modal && e.target === modal) {
        closeProductModal();
    }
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
// 초기화
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    // 초기 상품 렌더링
    renderProducts();
    
    // 스무스 스크롤
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // 페이드인 애니메이션
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.product-card, .step-card').forEach(el => {
        observer.observe(el);
    });
});

// ========================================
// 유틸리티 함수들
// ========================================

// URL 파라미터로 상품 ID 관리
function getProductIdFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return params.get('product');
}

function setProductIdToUrl(productId) {
    const url = new URL(window.location);
    url.searchParams.set('product', productId);
    window.history.pushState({}, '', url);
}

function removeProductIdFromUrl() {
    const url = new URL(window.location);
    url.searchParams.delete('product');
    window.history.pushState({}, '', url);
}

// 페이지 로드 시 URL에 상품 ID가 있으면 모달 열기
window.addEventListener('load', () => {
    const productId = getProductIdFromUrl();
    if (productId) {
        const product = productsData.find(p => p.id === parseInt(productId));
        if (product) {
            openProductModal(product);
        }
    }
});

// 모달 열 때 URL 업데이트
const originalOpenModal = openProductModal;
openProductModal = function(product) {
    originalOpenModal(product);
    setProductIdToUrl(product.id);
};

// 모달 닫을 때 URL 업데이트
const originalCloseModal = closeProductModal;
closeProductModal = function() {
    originalCloseModal();
    removeProductIdFromUrl();
};
