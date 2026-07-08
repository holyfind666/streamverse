// ============ SIDEBAR TOGGLE ============
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
const mainContent = document.querySelector('.main-content');
const sidebarOverlay = document.getElementById('sidebarOverlay');

if (menuToggle && sidebar) {
    menuToggle.addEventListener('click', () => {
        if (window.innerWidth <= 992) {
            sidebar.classList.toggle('sidebar--mobile-open');
            if (sidebarOverlay) sidebarOverlay.classList.toggle('sidebar-overlay--active');
            document.body.style.overflow = sidebar.classList.contains('sidebar--mobile-open') ? 'hidden' : '';
        } else {
            sidebar.classList.toggle('sidebar--collapsed');
            if (mainContent) mainContent.classList.toggle('main-content--expanded');
        }
    });
}

if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', () => {
        sidebar.classList.remove('sidebar--mobile-open');
        sidebarOverlay.classList.remove('sidebar-overlay--active');
        document.body.style.overflow = '';
    });
}

window.addEventListener('resize', () => {
    if (window.innerWidth > 992 && sidebar) {
        sidebar.classList.remove('sidebar--mobile-open');
        if (sidebarOverlay) sidebarOverlay.classList.remove('sidebar-overlay--active');
        document.body.style.overflow = '';
    }
});

// ============ NOTIFICATIONS DROPDOWN ============
const notifBtn = document.getElementById('notificationsBtn');
const notifDropdown = document.getElementById('notificationsDropdown');
const notifBadge = document.getElementById('notifBadge');

if (notifBtn && notifDropdown) {
    notifBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        notifDropdown.classList.toggle('notifications-dropdown--open');
        if (notifBadge) {
            notifBadge.style.display = 'none';
        }
    });
    document.addEventListener('click', (e) => {
        if (!notifDropdown.contains(e.target) && e.target !== notifBtn) {
            notifDropdown.classList.remove('notifications-dropdown--open');
        }
    });
}

// ============ SEARCH ============
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const searchResults = document.getElementById('searchResults');
const searchResultsGrid = document.getElementById('searchResultsGrid');
const searchQuery = document.getElementById('searchQuery');
const clearSearch = document.getElementById('clearSearch');
const categoryPills = document.getElementById('categoryPills');
const mainVideoGrid = document.getElementById('mainVideoGrid');

function performSearch() {
    const query = searchInput.value.trim();
    if (query.length === 0) return;
    
    if (categoryPills) categoryPills.style.display = 'none';
    if (mainVideoGrid) mainVideoGrid.style.display = 'none';
    if (searchResults) {
        searchResults.style.display = 'block';
        searchQuery.textContent = `"${query}"`;
        
        // Mock search results
        const mockResults = [
            { title: `${query} — полное руководство`, channel: 'Tech Master', views: '250K', img: 30 },
            { title: `Как использовать ${query} в 2026`, channel: 'Dev Education', views: '180K', img: 31 },
            { title: `${query} для начинающих`, channel: 'Code with Me', views: '420K', img: 32 },
            { title: `Секреты ${query}`, channel: 'Creative Flow', views: '95K', img: 33 },
        ];
        
        searchResultsGrid.innerHTML = mockResults.map(v => `
            <div class="video-card">
                <a href="watch.html" class="video-card__thumbnail">
                    <img src="https://picsum.photos/400/225?random=${v.img}" alt="Video" loading="lazy">
                    <span class="video-duration">15:30</span>
                </a>
                <div class="video-card__info">
                    <a href="channel.html" class="video-card__channel-img">
                        <img src="https://i.pravatar.cc/36?img=${v.img}" alt="Channel" loading="lazy">
                    </a>
                    <div class="video-card__meta">
                        <a href="watch.html" class="video-card__title">${v.title}</a>
                        <a href="channel.html" class="video-card__channel">${v.channel}</a>
                        <span class="video-card__stats">${v.views} просмотров</span>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

if (searchBtn) searchBtn.addEventListener('click', performSearch);
if (searchInput) searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') performSearch();
});

if (clearSearch) {
    clearSearch.addEventListener('click', () => {
        if (searchResults) searchResults.style.display = 'none';
        if (categoryPills) categoryPills.style.display = 'block';
        if (mainVideoGrid) mainVideoGrid.style.display = 'block';
        if (searchInput) searchInput.value = '';
    });
}

// ============ VOICE SEARCH ============
const voiceBtn = document.getElementById('voiceSearchBtn');
if (voiceBtn) {
    voiceBtn.addEventListener('click', () => {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            showToast('🎤 Говорите...');
            setTimeout(() => {
                if (searchInput) {
                    searchInput.value = 'JavaScript фреймворки';
                    performSearch();
                }
            }, 2000);
        } else {
            showToast('❌ Голосовой поиск не поддерживается');
        }
    });
}

// ============ UPLOAD BUTTON ============
const uploadBtn = document.getElementById('uploadBtn');
if (uploadBtn) {
    uploadBtn.addEventListener('click', () => {
        showToast('📤 Загрузка видео... (в реальном приложении здесь был бы диалог выбора файла)');
    });
}

// ============ CATEGORY PILLS ============
document.querySelectorAll('.category-pill').forEach(pill => {
    pill.addEventListener('click', function() {
        document.querySelectorAll('.category-pill').forEach(p => p.classList.remove('category-pill--active'));
        this.classList.add('category-pill--active');
        
        const category = this.dataset.category;
        document.querySelectorAll('.video-card[data-category]').forEach(card => {
            if (category === 'all' || card.dataset.category === category) {
                card.style.display = '';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// ============ LOAD MORE ============
const loadMoreBtn = document.getElementById('loadMoreBtn');
if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
        loadMoreBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Загрузка...';
        loadMoreBtn.disabled = true;
        
        setTimeout(() => {
            const grid = document.querySelector('.video-grid');
            if (grid) {
                const newCards = `
                    <div class="video-card" data-category="tech" data-aos="fade-up">
                        <a href="watch.html" class="video-card__thumbnail">
                            <img src="https://picsum.photos/400/225?random=40" alt="Video" loading="lazy">
                            <span class="video-duration">20:15</span>
                        </a>
                        <div class="video-card__info">
                            <a href="channel.html" class="video-card__channel-img">
                                <img src="https://i.pravatar.cc/36?img=20" alt="Channel" loading="lazy">
                            </a>
                            <div class="video-card__meta">
                                <a href="watch.html" class="video-card__title">Новое видео: Тренды веб-разработки 2026</a>
                                <a href="channel.html" class="video-card__channel">New Channel</a>
                                <span class="video-card__stats">150K просмотров • Только что</span>
                            </div>
                        </div>
                    </div>
                `;
                grid.insertAdjacentHTML('beforeend', newCards);
            }
            loadMoreBtn.innerHTML = '<i class="bi bi-arrow-repeat me-2"></i>Загрузить ещё';
            loadMoreBtn.disabled = false;
            showToast('✅ Загружено ещё видео');
        }, 1500);
    });
}

// ============ SAVE VIDEO BUTTONS ============
document.querySelectorAll('.video-card__save').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        this.innerHTML = '<i class="bi bi-bookmark-check-fill"></i>';
        showToast('🔖 Видео сохранено в плейлист "Смотреть позже"');
        setTimeout(() => {
            this.innerHTML = '<i class="bi bi-bookmark-plus"></i>';
        }, 2000);
    });
});

// ============ SUBSCRIBE BUTTONS ============
document.querySelectorAll('.btn-subscribe').forEach(btn => {
    btn.addEventListener('click', function() {
        if (this.classList.contains('subscribed')) {
            this.classList.remove('subscribed');
            this.innerHTML = 'Подписаться';
            this.style.background = 'var(--text-primary)';
            this.style.color = 'var(--bg-primary)';
            showToast('Вы отписались от канала');
        } else {
            this.classList.add('subscribed');
            this.innerHTML = '<i class="bi bi-bell-fill me-1"></i>Вы подписаны';
            this.style.background = 'var(--bg-tertiary)';
            this.style.color = 'var(--text-primary)';
            showToast('🔔 Вы подписались на канал!');
        }
    });
});

// ============ LIKE/DISLIKE ============
document.querySelectorAll('.action-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const icon = this.querySelector('i');
        if (icon?.classList.contains('bi-hand-thumbs-up')) {
            this.classList.toggle('liked');
            if (this.classList.contains('liked')) {
                showToast('👍 Вы поставили лайк');
            }
        } else if (icon?.classList.contains('bi-hand-thumbs-down')) {
            showToast('👎 Спасибо за отзыв');
        }
    });
});

// ============ VIDEO PLAYER ============
const playBtn = document.querySelector('.play-btn-large');
if (playBtn) {
    playBtn.addEventListener('click', function() {
        this.style.display = 'none';
        showToast('▶ Воспроизведение...');
        setTimeout(() => { 
            if (this) this.style.display = 'flex'; 
        }, 3000);
    });
}

// ============ SHORTS PLAYER ============
const shortSlides = document.querySelectorAll('.short-slide');
const shortsNavUp = document.getElementById('shortsNavUp');
const shortsNavDown = document.getElementById('shortsNavDown');
const shortsCounter = document.getElementById('shortsCounter');
let currentShort = 0;
const totalShorts = shortSlides.length;

function updateShorts(newIndex) {
    if (newIndex < 0 || newIndex >= totalShorts) return;
    
    shortSlides.forEach(s => {
        s.classList.remove('short-slide--active', 'short-slide--prev');
        s.querySelector('.short-progress-bar').style.animation = 'none';
    });
    
    if (newIndex < currentShort) {
        shortSlides[newIndex].classList.add('short-slide--prev');
        setTimeout(() => {
            shortSlides[newIndex].classList.remove('short-slide--prev');
            shortSlides[newIndex].classList.add('short-slide--active');
        }, 10);
    } else {
        shortSlides[newIndex].classList.add('short-slide--active');
    }
    
    // Reset progress bar
    setTimeout(() => {
        const bar = shortSlides[newIndex].querySelector('.short-progress-bar');
        if (bar) {
            bar.style.animation = 'none';
            bar.offsetHeight;
            bar.style.animation = 'shortProgress 15s linear forwards';
        }
    }, 100);
    
    currentShort = newIndex;
    if (shortsCounter) shortsCounter.textContent = `${currentShort + 1} / ${totalShorts}`;
    
    // Auto advance after 15s
    clearTimeout(window.shortTimeout);
    window.shortTimeout = setTimeout(() => {
        if (currentShort < totalShorts - 1) {
            updateShorts(currentShort + 1);
        }
    }, 15000);
}

if (shortsNavUp) shortsNavUp.addEventListener('click', () => updateShorts(currentShort - 1));
if (shortsNavDown) shortsNavDown.addEventListener('click', () => updateShorts(currentShort + 1));

// Keyboard navigation for shorts
if (shortSlides.length > 0) {
    document.addEventListener('keydown', (e) => {
        if (!document.querySelector('.short-slide')) return;
        if (e.key === 'ArrowUp') updateShorts(currentShort - 1);
        if (e.key === 'ArrowDown') updateShorts(currentShort + 1);
    });
    
    // Touch swipe for shorts
    let touchStartY = 0;
    const shortsPlayer = document.getElementById('shortsPlayer');
    if (shortsPlayer) {
        shortsPlayer.addEventListener('touchstart', (e) => {
            touchStartY = e.touches[0].clientY;
        });
        shortsPlayer.addEventListener('touchend', (e) => {
            const diff = touchStartY - e.changedTouches[0].clientY;
            if (Math.abs(diff) > 50) {
                if (diff > 0) updateShorts(currentShort + 1);
                else updateShorts(currentShort - 1);
            }
        });
    }
    
    // Start first short
    if (shortSlides.length > 0) {
        updateShorts(0);
    }
}

// Shorts action buttons
document.querySelectorAll('.short-action').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.stopPropagation();
        const action = this.dataset.action;
        const icon = this.querySelector('i');
        
        if (action === 'like') {
            this.classList.toggle('short-action--liked');
            showToast(this.classList.contains('short-action--liked') ? '❤ Поставлен лайк' : 'Лайк убран');
        } else if (action === 'comment') {
            showToast('💬 Комментарии (в реальном приложении)');
        } else if (action === 'share') {
            showToast('🔗 Ссылка скопирована!');
        } else if (action === 'save') {
            showToast('🔖 Сохранено!');
        } else if (action === 'dislike') {
            showToast('👎 Спасибо за отзыв');
        }
    });
});

// ============ PROFILE TABS ============
document.querySelectorAll('.channel-tab[data-tab]').forEach(tab => {
    tab.addEventListener('click', function() {
        document.querySelectorAll('.channel-tab[data-tab]').forEach(t => t.classList.remove('channel-tab--active'));
        this.classList.add('channel-tab--active');
        
        const tabId = this.dataset.tab;
        document.querySelectorAll('.tab-panel').forEach(panel => panel.classList.remove('tab-panel--active'));
        const target = document.getElementById(`tab-${tabId}`);
        if (target) target.classList.add('tab-panel--active');
    });
});

// ============ EDIT PROFILE MODAL ============
const editProfileBtn = document.getElementById('editProfileBtn');
if (editProfileBtn) {
    editProfileBtn.addEventListener('click', () => {
        const modal = new bootstrap.Modal(document.getElementById('editProfileModal'));
        modal.show();
    });
}

const editProfileForm = document.getElementById('editProfileForm');
if (editProfileForm) {
    editProfileForm.addEventListener('submit', function(e) {
        e.preventDefault();
        showToast('✅ Профиль обновлён!');
        bootstrap.Modal.getInstance(document.getElementById('editProfileModal')).hide();
    });
}

// ============ SIDEBAR LINKS (Мой канал, Плейлисты и т.д.) ============
document.getElementById('playlistsLink')?.addEventListener('click', (e) => {
    e.preventDefault();
    showToast('📂 Плейлисты (функционал в разработке)');
});
document.getElementById('historyLink')?.addEventListener('click', (e) => {
    e.preventDefault();
    showToast('🕐 История просмотров');
});
document.getElementById('likedLink')?.addEventListener('click', (e) => {
    e.preventDefault();
    showToast('❤ Понравившиеся видео');
});
document.getElementById('subscriptionsLink')?.addEventListener('click', (e) => {
    e.preventDefault();
    showToast('📺 Ваши подписки');
});

// ============ TOAST NOTIFICATION ============
function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('toast-notification--show');
    clearTimeout(window.toastTimeout);
    window.toastTimeout = setTimeout(() => {
        toast.classList.remove('toast-notification--show');
    }, 2500);
}

// ============ FEATURED SWIPER ============
if (document.querySelector('.featured-swiper')) {
    new Swiper('.featured-swiper', {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        autoplay: { delay: 5000, disableOnInteraction: false },
        pagination: { el: '.swiper-pagination', clickable: true },
        navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
    });
}

// ============ AOS INIT ============
if (typeof AOS !== 'undefined') {
    AOS.init({ duration: 600, easing: 'ease-in-out', once: true, offset: 50 });
}