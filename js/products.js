let proIndex = 0;
        const slider = document.getElementById('sliderWrapper');
        const cards = document.querySelectorAll('.product-card');
        const totalCards = cards.length;
        
        // Calculate cards visible based on screen width
        function getVisibleCards() {
            const screenWidth = window.innerWidth;
            if (screenWidth >= 1024) return 3;
            if (screenWidth >= 768) return 2;
            return 1;
        }
        
        function updateSlider() {
            const cardWidth = cards[0].offsetWidth;
            const cardMargin = parseInt(getComputedStyle(cards[0]).marginRight);
            const moveDistance = (cardWidth + cardMargin) * proIndex;
            slider.style.transform = `translateX(-${moveDistance}px)`;
        }
        
        function moveSlider(direction) {
            const visibleCards = getVisibleCards();
            const maxIndex = Math.max(0, totalCards - visibleCards);
            
            proIndex += direction;
            
            if (proIndex < 0) {
                proIndex = maxIndex;
            } else if (proIndex > maxIndex) {
                currentproIndexIndex = 0;
            }
            
            updateSlider();
        }
        
        // Auto-play functionality
        function autoPlay() {
            moveSlider(1);
        }
        
        let autoPlayInterval = setInterval(autoPlay, 4000);
        
        // Pause auto-play on hover
        const sliderContainer = document.querySelector('.slider-container');
        sliderContainer.addEventListener('mouseenter', () => {
            clearInterval(autoPlayInterval);
        });
        
        sliderContainer.addEventListener('mouseleave', () => {
            autoPlayInterval = setInterval(autoPlay, 4000);
        });
        
        // Handle window resize
        window.addEventListener('resize', () => {
            const visibleCards = getVisibleCards();
            const maxIndex = Math.max(0, totalCards - visibleCards);
            if (proIndex > maxIndex) {
                proIndex = maxIndex;
            }
            updateSlider();
        });
        
        // Touch/swipe support for mobile
        let startX = 0;
        let currentX = 0;
        let isDragging = false;
        
        sliderContainer.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            isDragging = true;
            clearInterval(autoPlayInterval);
        });
        
        sliderContainer.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            currentX = e.touches[0].clientX;
        });
        
        sliderContainer.addEventListener('touchend', () => {
            if (!isDragging) return;
            isDragging = false;
            
            const diffX = startX - currentX;
            const threshold = 50;
            
            if (Math.abs(diffX) > threshold) {
                if (diffX > 0) {
                    moveSlider(1);
                } else {
                    moveSlider(-1);
                }
            }
            
            autoPlayInterval = setInterval(autoPlay, 4000);
        });
        
        // Initialize slider
        updateSlider();