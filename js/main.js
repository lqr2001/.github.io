// 初始化页面
function initPage() {
    // 只在作品页面执行相关逻辑
    if (typeof artworks !== 'undefined' && document.querySelector('.masonry-gallery')) {
        renderGallery(artworks);
        setupFilters();
        setupLightbox();
    }
}

// 渲染瀑布流画廊
function renderGallery(items) {
    const gallery = document.querySelector('.masonry-gallery');
    if (!gallery) return;
    
    gallery.innerHTML = '';
    
    items.forEach((item, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.style.animationDelay = `${0.1 + index * 0.05}s`;
        
        galleryItem.innerHTML = `
            <img src="${item.image}" alt="${item.title}">
            <div class="gallery-item-overlay">
                <div class="gallery-item-info">
                    <h4>${item.title}</h4>
                    <span>${item.category}</span>
                </div>
            </div>
        `;
        
        galleryItem.addEventListener('click', () => openLightbox(item, items));
        gallery.appendChild(galleryItem);
    });
}

// 设置筛选功能
function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    if (!filterButtons.length) return;
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const category = button.dataset.category;
            
            // 更新按钮状态
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // 筛选作品
            const filteredArtworks = category === 'all' 
                ? artworks 
                : artworks.filter(item => item.category === category);
            
            renderGallery(filteredArtworks);
        });
    });
}

// 打开灯箱
function openLightbox(item, items) {
    const lightbox = document.querySelector('.lightbox');
    const lightboxImage = document.querySelector('.lightbox-image');
    const lightboxTitle = document.querySelector('.lightbox-title');
    const lightboxCategory = document.querySelector('.lightbox-category');
    const lightboxDescription = document.querySelector('.lightbox-description');
    
    if (!lightbox || !lightboxImage || !lightboxTitle || !lightboxCategory || !lightboxDescription) return;
    
    lightboxImage.src = item.image;
    lightboxImage.alt = item.title;
    lightboxTitle.textContent = item.title;
    lightboxCategory.textContent = item.category;
    lightboxDescription.textContent = item.description;
    
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // 存储当前项目和所有项目，用于导航
    lightbox.dataset.currentIndex = items.indexOf(item);
    lightbox.dataset.items = JSON.stringify(items);
}

// 关闭灯箱
function closeLightbox() {
    const lightbox = document.querySelector('.lightbox');
    if (!lightbox) return;
    
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

// 灯箱导航
function navigateLightbox(direction) {
    const lightbox = document.querySelector('.lightbox');
    if (!lightbox) return;
    
    const currentIndex = parseInt(lightbox.dataset.currentIndex);
    const items = JSON.parse(lightbox.dataset.items);
    
    let newIndex;
    if (direction === 'prev') {
        newIndex = currentIndex === 0 ? items.length - 1 : currentIndex - 1;
    } else {
        newIndex = currentIndex === items.length - 1 ? 0 : currentIndex + 1;
    }
    
    openLightbox(items[newIndex], items);
}

// 设置灯箱功能
function setupLightbox() {
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');
    const lightbox = document.querySelector('.lightbox');
    
    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }
    
    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', () => navigateLightbox('prev'));
    }
    
    if (lightboxNext) {
        lightboxNext.addEventListener('click', () => navigateLightbox('next'));
    }
    
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }
    
    // 键盘导航
    document.addEventListener('keydown', (e) => {
        if (document.querySelector('.lightbox.active')) {
            if (e.key === 'Escape') {
                closeLightbox();
            } else if (e.key === 'ArrowLeft') {
                navigateLightbox('prev');
            } else if (e.key === 'ArrowRight') {
                navigateLightbox('next');
            }
        }
    });
}

// 页面加载完成后初始化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPage);
} else {
    initPage();
}