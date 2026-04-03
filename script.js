// Consolidated script: sidebar toggle, accordion, and Swiper init
document.addEventListener('DOMContentLoaded', () => {
	// Sidebar elements
	const mobileMenuBtn = document.getElementById('mobile-menu-btn');
	const closeSidebarBtn = document.getElementById('close-sidebar-btn');
	const mobileSidebar = document.getElementById('mobile-sidebar');
	const sidebarOverlay = document.getElementById('sidebar-overlay');

	const openSidebar = () => {
		if (!mobileSidebar) return;
		mobileSidebar.classList.remove('-translate-x-full');
		sidebarOverlay.classList.remove('opacity-0', 'pointer-events-none');
		sidebarOverlay.classList.add('opacity-100', 'pointer-events-auto');
		document.body.classList.add('overflow-hidden');
	};

	const closeSidebar = () => {
		if (!mobileSidebar) return;
		mobileSidebar.classList.add('-translate-x-full');
		sidebarOverlay.classList.remove('opacity-100', 'pointer-events-auto');
		sidebarOverlay.classList.add('opacity-0', 'pointer-events-none');
		document.body.classList.remove('overflow-hidden');
	};

	if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openSidebar);
	if (closeSidebarBtn) closeSidebarBtn.addEventListener('click', closeSidebar);
	if (sidebarOverlay) sidebarOverlay.addEventListener('click', closeSidebar);

	// Close on Escape
	document.addEventListener('keydown', (e) => {
		if (e.key === 'Escape') closeSidebar();
	});

	// Accordion logic
	const accordionBtns = document.querySelectorAll('.accordion-btn');
	accordionBtns.forEach(btn => {
		btn.addEventListener('click', function() {
			const content = this.nextElementSibling;
			const icon = this.querySelector('i');
			if (!content) return;
			content.classList.toggle('hidden');
			if (content.classList.contains('hidden')) {
				icon.classList.remove('fa-minus');
				icon.classList.add('fa-plus');
			} else {
				icon.classList.remove('fa-plus');
				icon.classList.add('fa-minus');
			}
		});
	});

	// Initialize Swiper for Top Sellers Section (if available)
	if (typeof Swiper !== 'undefined') {
		new Swiper('.top-sellers-swiper', {
			direction: 'horizontal',
			loop: false,
			spaceBetween: 20,
			navigation: {
				nextEl: '.swiper-button-next',
				prevEl: '.swiper-button-prev',
			},
			breakpoints: {
				// Mobile: show 1 product at a time
				320: { slidesPerView: 1, spaceBetween: 12 },
				// Small tablet / large phone: show 2
				640: { slidesPerView: 2, spaceBetween: 20 },
				1024: { slidesPerView: 4, spaceBetween: 25 },
				1280: { slidesPerView: 5, spaceBetween: 30 }
			}
		});
	}
});


// Ensure Swiper is loaded before running this
document.addEventListener('DOMContentLoaded', () => {

    // 1. Initialize Hero Banner Swiper
    if (document.querySelector('.hero-swiper')) {
        const heroSwiper = new Swiper('.hero-swiper', {
            loop: true,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.hero-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.hero-next',
                prevEl: '.hero-prev',
            },
        });
    }

    // 2. Initialize Shop by Brand Swiper
    if (document.querySelector('.brand-swiper')) {
        const brandSwiper = new Swiper('.brand-swiper', {
            slidesPerView: 'auto', // Card takes exactly the width given in CSS (!w-[160px])
            spaceBetween: 20,
            freeMode: true, // Allows smooth swipe
            scrollbar: {
                el: '.brand-scrollbar',
                hide: false,
                draggable: true,
            },
            navigation: {
                nextEl: '.brand-next',
                prevEl: '.brand-prev',
            },
            breakpoints: {
                320: { spaceBetween: 15 },
                768: { spaceBetween: 20 }
            }
        });
    }

});

document.addEventListener('DOMContentLoaded', () => {

    // Initialize Testimonial Swiper
    if (document.querySelector('.testimonial-swiper')) {
        const testimonialSwiper = new Swiper('.testimonial-swiper', {
            slidesPerView: 'auto', // Takes exactly the width defined in CSS (!w-[...px])
            spaceBetween: 20,
            freeMode: true, // Allows smooth, free-flowing scrolling
            grabCursor: true,
            scrollbar: {
                el: '.testimonial-scrollbar',
                hide: false,
                draggable: true,
            },
            breakpoints: {
                768: {
                    spaceBetween: 30 // More gap on desktop
                }
            }
        });
    }

});