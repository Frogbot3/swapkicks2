// =========================================================================
// SWAPKICKS - Interactivity & Theme Logic
// =========================================================================

document.addEventListener('DOMContentLoaded', () => {

    // 1. Dark Mode Toggle
    const themeBtn = document.getElementById('theme-toggle');
    const body = document.body;
    const savedTheme = localStorage.getItem('swapkicks_theme');
    
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
    } else if (savedTheme === 'light') {
        body.classList.remove('dark-mode');
    } else {
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            body.classList.add('dark-mode');
        }
    }

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            body.classList.toggle('dark-mode');
            if (body.classList.contains('dark-mode')) {
                localStorage.setItem('swapkicks_theme', 'dark');
            } else {
                localStorage.setItem('swapkicks_theme', 'light');
            }
        });
    }

    // 2. Mobile Menu Toggle
    const hamburger = document.getElementById('hamburger-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const closeBtn = document.getElementById('close-menu');

    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', () => mobileMenu.classList.add('open'));
    }
    if (closeBtn && mobileMenu) {
        closeBtn.addEventListener('click', () => mobileMenu.classList.remove('open'));
    }
    if (mobileMenu) {
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => mobileMenu.classList.remove('open'));
        });
    }

    // 3. Dynamic Products Injection (Men's Section)
    const allImages = [
        "0e792947-671c-4414-94de-b898e889fa02.png", "@1999.png", "A'ONE+EP.avif", "ChatGPT Image Jun 28, 2025, 10_53_58 PM.png", 
        "JORDAN+ZION+4+PF.avif", "NEW LOGO.png", "NEW P (2).png", "NEW P.png", "NIKE+ZOOM+VOMERO+5.avif", "NIKE+ZOOM+VOMERO+ROAM.avif", 
        "club cc.png", "download (1).jpeg", "download (2).jpeg", "download (3).jpeg", "download.jpeg", "images (1).jpeg", 
        "images (2).jpeg", "images (3).jpeg", "images.jpeg", "photo_100_2026-03-29_23-57-33.jpg", "photo_10_2026-03-29_23-57-33.jpg", 
        "photo_11_2026-03-29_23-57-33.jpg", "photo_12_2026-03-29_23-57-33.jpg", "photo_13_2026-03-29_23-57-33.jpg", "photo_14_2026-03-29_23-57-33.jpg", 
        "photo_15_2026-03-29_23-57-33.jpg", "photo_16_2026-03-29_23-57-33.jpg", "photo_17_2026-03-29_23-57-33.jpg", "photo_18_2026-03-29_23-57-33.jpg", 
        "photo_19_2026-03-29_23-57-33.jpg", "photo_1_2026-03-29_23-57-33.jpg", "photo_20_2026-03-29_23-57-33.jpg", "photo_21_2026-03-29_23-57-33.jpg", 
        "photo_22_2026-03-29_23-57-33.jpg", "photo_23_2026-03-29_23-57-33.jpg", "photo_24_2026-03-29_23-57-33.jpg", "photo_25_2026-03-29_23-57-33.jpg", 
        "photo_26_2026-03-29_23-57-33.jpg", "photo_27_2026-03-29_23-57-33.jpg", "photo_28_2026-03-29_23-57-33.jpg", "photo_29_2026-03-29_23-57-33.jpg", 
        "photo_2_2026-03-29_23-57-33.jpg", "photo_30_2026-03-29_23-57-33.jpg", "photo_31_2026-03-29_23-57-33.jpg", "photo_32_2026-03-29_23-57-33.jpg", 
        "photo_33_2026-03-29_23-57-33.jpg", "photo_34_2026-03-29_23-57-33.jpg", "photo_35_2026-03-29_23-57-33.jpg", "photo_36_2026-03-29_23-57-33.jpg", 
        "photo_37_2026-03-29_23-57-33.jpg", "photo_38_2026-03-29_23-57-33.jpg", "photo_39_2026-03-29_23-57-33.jpg", "photo_3_2026-03-29_23-57-33.jpg", 
        "photo_40_2026-03-29_23-57-33.jpg", "photo_41_2026-03-29_23-57-33.jpg", "photo_42_2026-03-29_23-57-33.jpg", "photo_43_2026-03-29_23-57-33.jpg", 
        "photo_44_2026-03-29_23-57-33.jpg", "photo_45_2026-03-29_23-57-33.jpg", "photo_46_2026-03-29_23-57-33.jpg", "photo_47_2026-03-29_23-57-33.jpg", 
        "photo_48_2026-03-29_23-57-33.jpg", "photo_49_2026-03-29_23-57-33.jpg", "photo_4_2026-03-29_23-57-33.jpg", "photo_50_2026-03-29_23-57-33.jpg", 
        "photo_51_2026-03-29_23-57-33.jpg", "photo_52_2026-03-29_23-57-33.jpg", "photo_53_2026-03-29_23-57-33.jpg", "photo_54_2026-03-29_23-57-33.jpg", 
        "photo_55_2026-03-29_23-57-33.jpg", "photo_56_2026-03-29_23-57-33.jpg", "photo_57_2026-03-29_23-57-33.jpg", "photo_58_2026-03-29_23-57-33.jpg", 
        "photo_59_2026-03-29_23-57-33.jpg", "photo_5_2026-03-29_23-57-33.jpg", "photo_60_2026-03-29_23-57-33.jpg", "photo_61_2026-03-29_23-57-33.jpg", 
        "photo_62_2026-03-29_23-57-33.jpg", "photo_63_2026-03-29_23-57-33.jpg", "photo_64_2026-03-29_23-57-33.jpg", "photo_65_2026-03-29_23-57-33.jpg", 
        "photo_66_2026-03-29_23-57-33.jpg", "photo_67_2026-03-29_23-57-33.jpg", "photo_68_2026-03-29_23-57-33.jpg", "photo_69_2026-03-29_23-57-33.jpg", 
        "photo_6_2026-03-29_23-57-33.jpg", "photo_70_2026-03-29_23-57-33.jpg", "photo_71_2026-03-29_23-57-33.jpg", "photo_72_2026-03-29_23-57-33.jpg", 
        "photo_73_2026-03-29_23-57-33.jpg", "photo_74_2026-03-29_23-57-33.jpg", "photo_75_2026-03-29_23-57-33.jpg", "photo_76_2026-03-29_23-57-33.jpg", 
        "photo_77_2026-03-29_23-57-33.jpg", "photo_78_2026-03-29_23-57-33.jpg", "photo_79_2026-03-29_23-57-33.jpg", "photo_7_2026-03-29_23-57-33.jpg", 
        "photo_80_2026-03-29_23-57-33.jpg", "photo_81_2026-03-29_23-57-33.jpg", "photo_82_2026-03-29_23-57-33.jpg", "photo_83_2026-03-29_23-57-33.jpg", 
        "photo_84_2026-03-29_23-57-33.jpg", "photo_85_2026-03-29_23-57-33.jpg", "photo_86_2026-03-29_23-57-33.jpg", "photo_87_2026-03-29_23-57-33.jpg", 
        "photo_88_2026-03-29_23-57-33.jpg", "photo_89_2026-03-29_23-57-33.jpg", "photo_8_2026-03-29_23-57-33.jpg", "photo_90_2026-03-29_23-57-33.jpg", 
        "photo_91_2026-03-29_23-57-33.jpg", "photo_92_2026-03-29_23-57-33.jpg", "photo_93_2026-03-29_23-57-33.jpg", "photo_94_2026-03-29_23-57-33.jpg", 
        "photo_95_2026-03-29_23-57-33.jpg", "photo_96_2026-03-29_23-57-33.jpg", "photo_97_2026-03-29_23-57-33.jpg", "photo_98_2026-03-29_23-57-33.jpg", 
        "photo_99_2026-03-29_23-57-33.jpg", "photo_9_2026-03-29_23-57-33.jpg"
    ];

    // Exclude brand logos from the products
    const excluded = ['logo and brand name.png', 'NEW LOGO.png', 'ChatGPT Image Jun 28, 2025, 10_53_58 PM.png', 'club cc.png', '@1999.png'];
    const productImages = allImages.filter(img => !excluded.includes(img));

    const grid = document.getElementById('dynamic-grid');
    const countDisplay = document.getElementById('product-count');
    
    if (grid) {
        countDisplay.textContent = `${productImages.length} KICKS AVAILABLE`;
        
        let htmlContent = '';
        productImages.forEach((img, index) => {
            // Generate some random mockup data or clean up the filename for display
            let cleanName = img.replace('.jpg', '').replace('.jpeg', '').replace('.avif', '').replace('.png', '');
            cleanName = cleanName.replace(/photo_[\d]+_[\d-]+_[\d-]+/, `Collection Piece ${index + 1}`);
            cleanName = cleanName.replace(/\+/g, ' ');

            htmlContent += `
                <div class="shoe-card fade-in" style="transition-delay: ${ (index % 10) * 0.05 }s">
                    <div class="card-image-box">
                        <img src="image store/${img}" alt="${cleanName}" class="shoe-img" loading="lazy">
                        <div class="card-overlay">
                            <button class="btn-quick-add"><ion-icon name="cart"></ion-icon> GRAB IT</button>
                        </div>
                    </div>
                    <div class="card-info">
                        <h3>${cleanName}</h3>
                        <p>$1${Math.floor(Math.random() * 50) + 20}.00</p>
                    </div>
                </div>
            `;
        });
        
        grid.innerHTML = htmlContent;
    }

    // 4. Parallax Effect for Mega Hero Logo
    const heroSection = document.getElementById('hero-section');
    const megaLogo = document.getElementById('mega-logo');
    
    if (heroSection && megaLogo) {
        heroSection.addEventListener('mousemove', (e) => {
            const x = (window.innerWidth / 2 - e.pageX) / 25;
            const y = (window.innerHeight / 2 - e.pageY) / 25;
            megaLogo.style.transform = `rotateY(${x}deg) rotateX(${y}deg) scale(1.05)`;
        });
        heroSection.addEventListener('mouseleave', () => {
             megaLogo.style.transform = `rotateY(0deg) rotateX(0deg) scale(1)`;
        });
    }

    // 5. Scroll Animations
    setTimeout(() => {
        const faders = document.querySelectorAll('.fade-in');
        const appearOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
        const appearOnScroll = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('appear');
                    observer.unobserve(entry.target);
                }
            });
        }, appearOptions);

        faders.forEach(fader => appearOnScroll.observe(fader));
    }, 500); // Slight delay to ensure DOM is populated

    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            if (this.getAttribute('href') !== '#') {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});
