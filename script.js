document.addEventListener("DOMContentLoaded", () => {
    // 0. Autoplay do vídeo em destaque (hero) com som
    const heroVideo = document.getElementById('hero-video');
    if (heroVideo) {
        heroVideo.volume = 1;
        heroVideo.muted = false;

        const playWithSound = () => {
            heroVideo.muted = false;
            heroVideo.volume = 1;
            return heroVideo.play();
        };

        playWithSound().catch(() => {
            heroVideo.muted = true;
            heroVideo.play().then(() => {
                const enableSound = () => {
                    heroVideo.muted = false;
                    heroVideo.volume = 1;
                };
                document.addEventListener('click', enableSound, { once: true });
                document.addEventListener('touchstart', enableSound, { once: true });
            }).catch(() => {});
        });

        heroVideo.addEventListener('loadeddata', () => playWithSound().catch(() => {}));
        document.addEventListener('visibilitychange', () => {
            if (!document.hidden) playWithSound().catch(() => {});
        });
    }

    // 1. Menu Mobile
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Animação do hamburger
        menuToggle.classList.toggle('open');
    });

    // Fechar menu ao clicar num link
    const links = document.querySelectorAll('.nav-link');
    links.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        });
    });

    // 2. Navbar Styling no Scroll
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Atualização automática do ano no rodapé
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 4. Rolagem suave (smooth scroll) para links internos
    // A propriedade CSS scroll-behavior: smooth já resolve na maioria dos navegadores modernos.
    // Mas para garantir compatibilidade e um comportamento suave, fazemos o controle em JS:
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                // Ajuste para o navbar fixo
                const navbarHeight = navbar.offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 5. Destaque automático do menu conforme a seção visível (Scroll Spy)
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollY = window.scrollY;
        const navbarHeight = navbar.offsetHeight;

        sections.forEach(section => {
            const sectionTop = section.offsetTop - navbarHeight - 100;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        links.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // 6. Animações de entrada ao rolar a página (Fade Up)
    const fadeElements = document.querySelectorAll('.fade-up');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Anima apenas uma vez
            }
        });
    }, observerOptions);

    fadeElements.forEach(element => {
        observer.observe(element);
    });

    // 7. Lightbox da Galeria (Estilo Facebook)
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.querySelector('.lightbox-close');
    const prevBtn = document.querySelector('.lightbox-prev');
    const nextBtn = document.querySelector('.lightbox-next');
    
    // Pega todas as imagens que podem ser clicadas na galeria
    const galleryImages = Array.from(document.querySelectorAll('.zoom-img-container img'));
    let currentIndex = 0;

    function openLightbox(index) {
        currentIndex = index;
        lightboxImg.src = galleryImages[currentIndex].src;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Impede rolagem da página atrás
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto'; // Restaura rolagem
    }

    function showNext() {
        currentIndex = (currentIndex + 1) % galleryImages.length;
        lightboxImg.src = galleryImages[currentIndex].src;
    }

    function showPrev() {
        currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
        lightboxImg.src = galleryImages[currentIndex].src;
    }

    // Eventos de clique nas imagens
    galleryImages.forEach((img, index) => {
        img.addEventListener('click', () => {
            openLightbox(index);
        });
    });

    // Controles do modal
    closeBtn.addEventListener('click', closeLightbox);
    nextBtn.addEventListener('click', showNext);
    prevBtn.addEventListener('click', showPrev);

    // Fechar ao clicar na área escura (fora da imagem)
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Navegação por teclado (Setas e ESC)
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') showNext();
        if (e.key === 'ArrowLeft') showPrev();
    });
});
