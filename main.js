document.addEventListener("DOMContentLoaded", () => {
    // 1. GSAP Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // 2. Theme Toggle & Mobile Menu
    const themeToggle = document.getElementById("theme-toggle");
    themeToggle.addEventListener("click", () => {
        document.documentElement.classList.toggle("dark");
    });

    const mobileMenuBtn = document.getElementById("mobile-menu-btn");
    const closeMenuBtn = document.getElementById("close-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");
    const mobileLinks = document.querySelectorAll(".mobile-nav-link");

    const toggleMenu = (show) => {
        if (show) {
            mobileMenu.classList.remove("translate-x-full");
        } else {
            mobileMenu.classList.add("translate-x-full");
        }
    };

    mobileMenuBtn?.addEventListener("click", () => toggleMenu(true));
    closeMenuBtn?.addEventListener("click", () => toggleMenu(false));
    mobileLinks.forEach(link => link.addEventListener("click", () => toggleMenu(false)));

    // 2.1 Search Overlay Logic
    const searchBtn = document.getElementById("search-btn");
    const closeSearch = document.getElementById("close-search");
    const searchOverlay = document.getElementById("search-overlay");
    const searchContent = document.getElementById("search-content");

    searchBtn?.addEventListener("click", () => {
        searchOverlay.classList.remove("opacity-0", "pointer-events-none");
        gsap.fromTo(searchContent,
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, ease: "power4.out", delay: 0.2 }
        );
    });
    closeSearch?.addEventListener("click", () => {
        gsap.to(searchContent, {
            y: 30, opacity: 0, duration: 0.3, ease: "power2.in",
            onComplete: () => searchOverlay.classList.add("opacity-0", "pointer-events-none")
        });
    });

    // Close on ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !searchOverlay.classList.contains('opacity-0')) {
            closeSearch.click();
        }
    });

    // 2.2 Cart Logic
    let cartCount = 0;
    const cartBtn = document.getElementById("cart-btn");
    const closeCart = document.getElementById("close-cart");
    const cartOverlay = document.getElementById("cart-overlay");
    const cartCountBadge = document.getElementById("cart-count-badge");
    const addToCartButtons = document.querySelectorAll('.menu-card button');

    const updateCartCount = () => {
        cartCountBadge.innerText = cartCount;
        if (cartCount > 0) {
            cartCountBadge.classList.remove("hidden");
        } else {
            cartCountBadge.classList.add("hidden");
        }
    };

    cartBtn?.addEventListener("click", () => {
        cartOverlay.classList.remove("translate-x-full");
    });
    closeCart?.addEventListener("click", () => {
        cartOverlay.classList.add("translate-x-full");
    });

    const startShoppingBtn = document.getElementById("start-shopping");
    startShoppingBtn?.addEventListener("click", () => {
        cartOverlay.classList.add("translate-x-full");
        document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
    });

    addToCartButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            cartCount++;
            updateCartCount();

            // Visual Feedback on Button
            const originalHTML = btn.innerHTML;
            btn.innerHTML = `<span class="material-icons text-sm">check_circle</span> Added!`;
            btn.classList.add('bg-green-500', 'text-white');
            btn.classList.remove('bg-primary', 'hover:bg-primary-dark');

            gsap.from(btn, { scale: 0.9, duration: 0.2, ease: "back.out(2)" });

            setTimeout(() => {
                btn.innerHTML = originalHTML;
                btn.classList.remove('bg-green-500', 'text-white');
                btn.classList.add('bg-primary', 'hover:bg-primary-dark');
            }, 1500);

            // Animation on the cart badge
            gsap.fromTo("#cart-count-badge", { scale: 0.5 }, { scale: 1, duration: 0.3, ease: "back.out(2)" });
        });
    });

    // 2.3 Video Modal Logic
    const watchVideoBtn = document.getElementById("watch-video-btn");
    const closeVideo = document.getElementById("close-video");
    const videoModal = document.getElementById("video-modal");

    watchVideoBtn?.addEventListener("click", () => {
        videoModal.classList.remove("opacity-0", "pointer-events-none");
    });
    closeVideo?.addEventListener("click", () => {
        videoModal.classList.add("opacity-0", "pointer-events-none");
    });

    // 2.4 Subscribe Logic
    const subscribeBtn = document.querySelector('section.py-24 button.bg-slate-900');
    const emailInput = document.querySelector('section.py-24 input[type="email"]');

    subscribeBtn?.addEventListener("click", () => {
        if (emailInput.value.includes("@")) {
            const originalText = subscribeBtn.innerText;
            subscribeBtn.innerText = "Subscribed!";
            subscribeBtn.classList.remove("bg-slate-900");
            subscribeBtn.classList.add("bg-green-500");
            setTimeout(() => {
                subscribeBtn.innerText = originalText;
                subscribeBtn.classList.add("bg-slate-900");
                subscribeBtn.classList.remove("bg-green-500");
                emailInput.value = "";
            }, 3000);
        } else {
            gsap.to(emailInput, { x: 10, repeat: 5, yoyo: true, duration: 0.05 });
        }
    });

    // 2.5 CTA & Explore Menu Logic
    const orderNowHero = document.getElementById("order-now-hero");
    const exploreMenuBtn = document.querySelector('#explore-more-section button');

    orderNowHero?.addEventListener("click", () => {
        document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
    });

    if (exploreMenuBtn) {
        exploreMenuBtn.addEventListener("click", () => {
            document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
        });
    }

    // 3. Hero Advanced Animation Logic - Curved & Rotating
    const foodItems = [
        {
            title: 'Nutrient <span class="text-primary italic">Rich</span>',
            price: '$22.00',
            desc: 'Fuel your body with our premium selection of farm-fresh greens. Every bite is a step towards a healthier you.',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAxERBUKusuHM3OTaV7tm0Qozbu16uHiMluU-NVvkDscBeqcBkfJZ8yxknr0EOgHCzum1ky2hX1I1Lu31QYjW4lqVfsTWhKkE5UCATkSGIAioYIuMMat5NowiYzJT8mABapdpO-niWh9gf4i_P9uNLOj9GnwfqTxbg5ePxjUfEid7pWZfCA-agD3HvKfPT1ShZPSeVo2LWL52xOKwo5cHSMVsyIEW65VtOEi_EUaTw-jjekNR1-cFLv0fbkqWI01bwLYSiFx3H0VNc'
        },
        {
            title: 'Healthy <span class="text-accent-red italic">Salad</span>',
            price: '$24.00',
            desc: 'Salad is nutritionally complete food that contains all 27 essential vitamins and minerals, protein, and fibre.',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCGQeU2HWY4r42Zu9WocSNFBUXxq6uQ5HJQxmfEX2WpUAINoQKN15w8ceHyd9xqdWXCq9MteTDvYiuyZPkuPvZCs-AydvtzZEVOCsWOj0xxl11iFZJ1Tficn988ti0slvi4o8KHzZSgqIKVMc8xit9lkRzi_l1g1tMN0iRkexoI88r87OohIqqnyKrSvP7czF7z8fr6m3dqb1hvoo02pEjUDsTnjNbEmBe0F9g1kzmRu0V-EBWdTXX4rHfj4k7dwHrce85XaDtSvlA'
        },
        {
            title: 'Fuel Your <span class="text-primary italic">Body</span>',
            price: '$18.99',
            desc: 'Eating healthy has never been this tasty! Our salads are packed with superfoods to keep you energised.',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAxmPUArtKXkiBh-UZZG72Ts0AMKq5gwVkdrTU138IVx_1eveGUs2md_m1ShbnAQVK1bIXwbxEyTje3eOdcfZ1py1uem_U_ftcWhMNUcc9hY0P6Eavdp-AmGNrnHlwTEsYdVE0ofppGgzLhkNgP8TWHQ3HHggnYZzTBEOvdAOzEj_ia6EmpCNsQwRqSML4aW0fGpaLl8yjemJwdCC4GZlf_aj-dsGi1e-3wxp7U9e1zCGWl0WloGJWOXDl1Gq70iIhurkhMjMmnijI'
        },
        {
            title: 'Fresh <span class="text-accent-red italic">Garden</span>',
            price: '$20.00',
            desc: 'Directly from the farm to your table. Experience the crunch of nature in every single bite.',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAOQSgya_txKZWy4faQq56qkf31eRm-DnvYccjkaJbzIuxmn4p99vP9hAIHw9kn62A1TxVDQvJSHVBkhhF1eRerq6tCMBt-FHU3LRgzG164V4tt4BKEWY8GEV1g0hmOpgr-YNnACWfaXp5h5lg426m3BnYAJsBVa4sjVlQgwso9H3_Dk9-SglXYZSmns5kso8j64ySf4rzomshIGkV4186EFk9nMncH-VRO96xOUIi1e24JUDaiSI-GHUlSLzSzgjuw9wHM2n8yhT8'
        }
    ];

    const thumbTrack = document.getElementById('thumb-track');
    const mainImg = document.getElementById('main-hero-img');
    const heroTitle = document.getElementById('hero-title');
    const heroPrice = document.getElementById('hero-price');
    const heroDesc = document.getElementById('hero-desc');
    const nextBtn = document.getElementById('hero-next');
    const prevBtn = document.getElementById('hero-prev');

    let currentIndex = 0;
    let isMoving = false;

    // Config for circular layout
    let radius = window.innerWidth < 640 ? 140 : (window.innerWidth < 1024 ? 250 : 350);
    const angleStep = 40; // Degrees between items

    function getThumbSize() {
        return window.innerWidth < 640 ? 'w-12 h-12 -ml-6 -mt-6' : 'w-20 h-20 -ml-10 -mt-10';
    }

    // Initialize Thumbnails
    function initThumbs() {
        thumbTrack.innerHTML = '';

        // Duplicate items to have at least 8 items for better curve fill
        const displayItems = [...foodItems, ...foodItems];

        displayItems.forEach((item, index) => {
            const thumb = document.createElement('div');
            // Absolute positioning, centered.
            thumb.className = `absolute top-1/2 left-1/2 ${getThumbSize()} rounded-full border-2 sm:border-4 border-white dark:border-slate-800 shadow-lg overflow-hidden cursor-pointer transition-all duration-300 thumb-item bg-white`;

            // Calculate position on the circle edge
            const itemAngle = index * angleStep; // Degrees on the track itself

            // Convert polar to cartesian
            const rad = itemAngle * (Math.PI / 180);
            const x = radius * Math.cos(rad);
            const y = radius * Math.sin(rad);

            thumb.style.transform = `translate(${x}px, ${y}px) rotate(${-itemAngle}deg)`;

            // Inner content
            thumb.innerHTML = `<img src="${item.image}" class="w-full h-full object-cover" alt="${item.title}" style="transform: rotate(0deg)">`;

            thumb.addEventListener('click', () => {
                if (index !== currentIndex) goToSlide(index);
                resetAutoPlay();
            });
            thumbTrack.appendChild(thumb);
        });

        // Set initial track rotation
        updateTrackRotation(currentIndex);
        updateThumbAppearance();

        // Initial Entrance Animation
        gsap.from('.thumb-item', {
            opacity: 0,
            scale: 0,
            duration: 1,
            stagger: 0.1,
            ease: "back.out(1.7)"
        });
    }

    function updateTrackRotation(index) {
        // We want Item[index] to be at global angle 180.
        // Item[index] angle on track = index * angleStep.
        // TrackRotation + (index * angleStep) = 180
        // TrackRotation = 180 - (index * angleStep)
        const targetRotation = 180 - (index * angleStep);

        // GSAP animate the rotation
        gsap.to(thumbTrack, {
            rotation: targetRotation,
            duration: 0.8,
            ease: "back.out(1.2)"
        });

        // Counter-rotate the individual thumbs to keep them perfectly upright
        // We need to animate them to -targetRotation - (their specific angle adjustment?)
        // Actually, we realized `rotate(${-itemAngle}deg)` was static.
        // We need DYNAMIC counter-rotation.
        // Let's use a GSAP tween for the thumbs too.
        const thumbs = document.querySelectorAll('.thumb-item');
        thumbs.forEach((thumb, i) => {
            const itemAngle = i * angleStep;
            // Image Rotation = itemAngle - targetRotation.
            const img = thumb.querySelector('img');
            gsap.to(img, {
                rotation: itemAngle - targetRotation,
                duration: 0.8,
                ease: "back.out(1.2)"
            });
        });
    }

    function updateThumbAppearance() {
        const thumbs = document.querySelectorAll('.thumb-item');
        thumbs.forEach((thumb, index) => {
            // User requested full opacity for all items
            thumb.classList.remove('opacity-50');
            thumb.classList.add('opacity-100');

            if (index % foodItems.length === currentIndex) {
                thumb.classList.add('scale-125', 'border-primary', 'z-20');
                thumb.classList.remove('scale-90', 'border-slate-300');
            } else {
                thumb.classList.remove('scale-125', 'border-primary', 'z-20');
                thumb.classList.add('scale-90', 'border-slate-300');
            }
        });
    }

    function goToSlide(index) {
        if (isMoving) return;
        isMoving = true;
        currentIndex = index;

        const tl = gsap.timeline({
            onComplete: () => { isMoving = false; }
        });

        // 1. Text Content Out
        tl.to('#hero-text-content', {
            opacity: 0,
            y: -20, // Move up for downward feel? Or standard fade
            duration: 0.3,
            ease: "power2.in"
        });

        // 2. Main Image Out (Slide to Right)
        tl.to(mainImg, {
            x: 200,
            opacity: 0,
            duration: 0.4,
            ease: "power2.in"
        }, "-=0.2");

        // 3. Update Data (halfway)
        tl.add(() => {
            const current = foodItems[currentIndex];
            heroTitle.innerHTML = current.title;
            heroPrice.innerText = current.price;
            heroDesc.innerText = current.desc;
            mainImg.src = current.image;

            updateTrackRotation(currentIndex);
            updateThumbAppearance();
        });

        // 4. Text Content In
        tl.to('#hero-text-content', {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: "power3.out"
        }, "+=0.1");

        // 5. Main Image In (Slide In from Right)
        tl.to(mainImg, {
            opacity: 1,
            x: 0,
            duration: 0.6,
            ease: "power2.out"
        }, "-=0.4");
    }

    // Event Listeners
    nextBtn.addEventListener('click', () => {
        // "Downward" flow meant logical Next?
        // If we go Next (Index + 1), the track rotates.
        // Current Angle = 180 - (i*35).
        // Next Angle = 180 - ((i+1)*35) = Current - 35.
        // Track rotates -35deg (Counter-Clockwise).
        // Items on track move "Up" physically if on the left side?
        // Left side (180deg). Rotating CCW moves 180 -> 215 (down visually) or 180->145 (up)?
        // 0 is 3 o'clock. 90 is 6 o'clock. 180 is 9 o'clock. 270 is 12 o'clock. (Standard Canvas/CSS coords usually clockwise positive?)
        // Let's check rotation direction.
        // Usually positive rotation is Clockwise.
        // 0 (Right) -> 90 (Down) -> 180 (Left) -> 270 (Up).
        // If Track Angle goes 180 -> 180 - 35 = 145.
        // 145 is "Higher" (so items move Up).
        // User wants items to go "Downward".
        // Use wants the NEW item to come from TOP and move DOWN to center.
        // Current Item (Center) should move DOWN to disappear? Or just shift down?
        // If items move Downward: Center -> Bottom. Top -> Center.
        // So we need rotation to INCREASE (180 -> 215).
        // This corresponds to DECREASING index? or just flipping logic.
        // Let's logic: Index 0 is center. We want Index 1 to be "Next". where is Index 1 initially?
        // If we want Index 1 to "Enter from Top", it must be at < 180 initially (e.g. 145).
        // If Index 1 is at 145.
        // GoToSlide(1) -> We want Index 1 to be at 180.
        // We need Track Rotation to change such that Item 1 (at angle X) moves to 180.
        // TrackRot + ItemAngle = 180.
        // If Item 1 is "Above", it is at a "Lesser" angle (in normal CSS coords 270 is top, 180 left).
        // So 270(Up) -> 180(Left) is -90 deg.
        // Wait, 180 is Left. 270 is TOP ? No, 270 is Top if 0 is Right.
        // Yes. So angles < 180 are "Above" if we go via 270? No 270 > 180.
        // 0(Right)..90(Down)..180(Left)..270(Top).
        // So "Above" 180 is > 180 (e.g. 215).
        // Let's redefine AngleStep.
        // Active = 180.
        // Item[0] = 0 deg relative to track. TrackRot = 180. Total = 180. OK.
        // Item[1] = +35 deg relative to track.
        // Total = 180 + 35 = 215. (This is BELOW center).
        // If we want Item[1] to be "Above", it should be -35 deg relative to track?
        // Let's TRY changing `const angleStep = -35;` 
        // Then Item[1] is at -35. Total = 145 (Above center? 180-35=145).
        // 180 is Left. 90 is Bottom. 270 is Top.
        // 145 is between 90 and 180. That is Bottom-Left.
        // 215 is between 180 and 270. That is Top-Left.
        // So "Top" is positive direction from 180.
        // So `angleStep = 35` means Item[1] is at 215 (Top-Left). 
        // To bring Item[1] to 180, we must ROTATE TRACK by -35.
        // 215 - 35 = 180.
        // Rotation goes 180 -> 145.
        // Visual movement: Point at 215 (Top) moves to 180 (Center). This is DOWNWARD movement!
        // So `angleStep = 35` is correct for "Next item comes from Top".

        let next = (currentIndex + 1) % foodItems.length;
        goToSlide(next);
        resetAutoPlay();
    });

    prevBtn.addEventListener('click', () => {
        let prev = (currentIndex - 1 + foodItems.length) % foodItems.length;
        goToSlide(prev);
        resetAutoPlay();
    });

    // 4. Auto Play Logic
    let autoPlayInterval = setInterval(() => {
        let next = (currentIndex + 1) % foodItems.length;
        goToSlide(next);
    }, 5000);

    function resetAutoPlay() {
        clearInterval(autoPlayInterval);
        autoPlayInterval = setInterval(() => {
            let next = (currentIndex + 1) % foodItems.length;
            goToSlide(next);
        }, 5000);
    }

    // Start
    initThumbs();

    // Resize Handler
    window.addEventListener('resize', () => {
        const newRadius = window.innerWidth < 640 ? 140 : (window.innerWidth < 1024 ? 250 : 350);
        if (newRadius !== radius) {
            radius = newRadius;
            initThumbs();
        }
    });

    // 4. Scroll Animations for Cards and Sections
    gsap.from(".menu-card", {
        scrollTrigger: {
            trigger: "#menu",
            start: "top 70%",
        },
        opacity: 0,
        y: 50,
        stagger: 0.1,
        duration: 0.8,
        ease: "power2.out"
    });

    gsap.from(".feature-card", {
        scrollTrigger: {
            trigger: ".feature-card",
            start: "top 85%",
        },
        opacity: 0,
        scale: 0.9,
        stagger: 0.2,
        duration: 0.6,
        ease: "back.out(1.7)"
    });

    // 5. Floating Leaves Parallax (Enhanced)
    gsap.to(".floating-leaf", {
        y: (i, target) => -100 - (i * 50),
        rotate: (i, target) => (i % 2 === 0 ? 45 : -45),
        scrollTrigger: {
            trigger: "body",
            start: "top top",
            end: "bottom bottom",
            scrub: 2
        }
    });

    // 6. Navigation Shadow on scroll
    window.addEventListener("scroll", () => {
        const nav = document.querySelector("nav");
        if (window.scrollY > 50) {
            nav.classList.add("shadow-lg", "bg-white/95", "dark:bg-slate-900/95");
        } else {
            nav.classList.remove("shadow-lg", "bg-white/95", "dark:bg-slate-900/95");
        }
    });

    // 7. Mouse Parallax for Hero
    const hero = document.getElementById("home");
    hero.addEventListener("mousemove", (e) => {
        const { clientX, clientY } = e;
        const xPos = (clientX / window.innerWidth - 0.5) * 30;
        const yPos = (clientY / window.innerHeight - 0.5) * 30;

        gsap.to(".hero-img-container", {
            x: xPos,
            y: yPos,
            duration: 1.5,
            ease: "power2.out"
        });
    });

});
