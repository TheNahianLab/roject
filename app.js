  let currentIndex = 0;
        const carousel = document.getElementById('testimonialCarousel');
        const dots = document.querySelectorAll('.dot');
        const totalCards = 6;
        const cardsPerView = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1;

        function updateCarousel() {
            const offset = -currentIndex * (100 / cardsPerView);
            carousel.style.transform = `translateX(${offset}%)`;
            
            // Update dots
            dots.forEach((dot, index) => {
                dot.classList.toggle('bg-orange-500', index === currentIndex % dots.length);
                dot.classList.toggle('bg-gray-300', index !== currentIndex % dots.length);
            });
        }

        function nextTestimonial() {
            currentIndex = (currentIndex + 1) % totalCards;
            updateCarousel();
        }

        function prevTestimonial() {
            currentIndex = (currentIndex - 1 + totalCards) % totalCards;
            updateCarousel();
        }

        function goToTestimonial(index) {
            currentIndex = index;
            updateCarousel();
        }

        // Auto-slide every 5 seconds
        setInterval(nextTestimonial, 5000);

        // Handle window resize
        window.addEventListener('resize', updateCarousel);
		
		
		
		
		