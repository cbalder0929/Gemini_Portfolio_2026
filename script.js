document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. PREMIUM GLASS PARALLAX SYSTEM ---
    
    // Selecting the two layers responsible for the droplet illusion
    const layerBack = document.querySelector('.layer-back');
    const layerDroplet = document.querySelector('.layer-droplet');
    const header = document.querySelector('.navbar');

    let scrollY = 0;
    let ticking = false;

    // Scroll Event Listener utilizing requestAnimationFrame for maximum performance
    window.addEventListener('scroll', () => {
        scrollY = window.scrollY;
        
        if (!ticking) {
            window.requestAnimationFrame(() => {
                updateScrollEffects();
                ticking = false;
            });
            ticking = true;
        }
    });

    function updateScrollEffects() {
        // Navbar Frosted Glass styling on scroll past top
        if (scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // We only calculate parallax when the user is near the top 
        // to save CPU/GPU overhead when scrolled far down. (Extended for Projects Grid)
        if (scrollY < window.innerHeight * 4) {
            
            // Background moves VERY slightly (e.g. 15% of scroll speed)
            // Creating depth against the document body
            if (layerBack) {
                layerBack.style.transform = `translateY(${scrollY * 0.15}px)`;
            }
            
            // Droplet Layer moves at a different, faster speed (e.g. 40%)
            // This speed difference between the layers creates the illusion that 
            // the raindrops on the foreground "glass" are sliding independently
            if (layerDroplet) {
                layerDroplet.style.transform = `translateY(${scrollY * 0.4}px)`;
            }
        }
    }
    
    // Trigger initial calculation manually once to set correct state
    // in case the user refreshes midway down the page
    updateScrollEffects();


    // --- 2. PROJECTS EXPANSION LOGIC ---
    
    const showMoreBtn = document.getElementById('show-more-btn');
    const projectsGrid = document.getElementById('projects-grid');
    const projectsOverlay = document.getElementById('projects-overlay');

    if (showMoreBtn && projectsGrid && projectsOverlay) {
        showMoreBtn.addEventListener('click', () => {
            // Expand the grid height
            projectsGrid.classList.add('expanded');
            
            // Fade out the frosted overlay gently
            projectsOverlay.classList.add('hidden');
        });
    }

    // --- 3. THEME & LANGUAGE SWITCHER ---

    const themeToggle = document.getElementById('theme-toggle');
    const langToggle = document.getElementById('lang-toggle');
    
    // Translations Map
    const t = {
        en: {
            themeDark: "Dark Mode",
            themeLight: "Light Mode",
            langBtn: "Español",
            navHome: "Home",
            navProj: "Projects",
            navResume: "Resume",
            navCont: "Contact",
            hero1: "Hi, I'm <em>Charles</em>",
            hero2: "I build digital tools, systems, and experiences.",
            heroP: "Creating premium, high-performance web applications with a focus on intuitive user experiences and cutting-edge design.",
            heroCTA: "View My Work",
            projTitle: "Selected Works",
            projMore: "Show More Projects",
            resumeTitle: "Resume",
            resumeP1: "I am a senior front-end developer and UI/UX designer with a passion for creating digital experiences that feel both intuitive and visually striking.",
            resumeP2: "Over the past decade, I've specialized in bridging the gap between sophisticated design and highly performant code. I believe that a memorable digital product requires equally rigorous attention to both aesthetics and architecture.",
            resumeSkills: "Core Competencies",
            contTitle: "Ready to build something extraordinary?",
            contP: "Whether you have a specific project in mind or just want to explore possibilities, let's connect.",
            contCTA: "Get In Touch",
            footer: "© 2026 Charles. All rights reserved."
        },
        es: {
            themeDark: "Modo Oscuro",
            themeLight: "Modo Claro",
            langBtn: "English",
            navHome: "Inicio",
            navProj: "Proyectos",
            navResume: "Currículum",
            navCont: "Contacto",
            hero1: "Hola, soy <em>Charles</em>",
            hero2: "Construyo herramientas digitales, sistemas y experiencias.",
            heroP: "Creando aplicaciones web premium de alto rendimiento con un enfoque en experiencias de usuario intuitivas y diseño de vanguardia.",
            heroCTA: "Ver Mi Trabajo",
            projTitle: "Obras Seleccionadas",
            projMore: "Mostrar Más Proyectos",
            resumeTitle: "Currículum",
            resumeP1: "Soy un desarrollador front-end sénior y diseñador de UI/UX con pasión por crear experiencias digitales que se sientan intuitivas y visualmente impactantes.",
            resumeP2: "Durante la última década, me he especializado en cerrar la brecha entre un diseño sofisticado y un código de alto rendimiento. Creo que un producto digital memorable requiere una atención igualmente rigurosa en estética y arquitectura.",
            resumeSkills: "Competencias Principales",
            contTitle: "¿Listo para construir algo extraordinario?",
            contP: "Ya sea que tengas un proyecto específico en mente o simplemente quieras explorar posibilidades, conectemos.",
            contCTA: "Ponerse en Contacto",
            footer: "© 2026 Charles. Todos los derechos reservados."
        }
    };

    let currentLang = 'en';

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('light-mode');
            const isLight = document.body.classList.contains('light-mode');
            themeToggle.textContent = isLight ? t[currentLang].themeDark : t[currentLang].themeLight;
        });
    }

    if (langToggle) {
        langToggle.addEventListener('click', () => {
            currentLang = currentLang === 'en' ? 'es' : 'en';
            
            // Set text across UI DOM elements robustly
            const lang = t[currentLang];
            
            // Toggles text
            langToggle.textContent = lang.langBtn;
            themeToggle.textContent = document.body.classList.contains('light-mode') ? lang.themeDark : lang.themeLight;
            
            // Nav
            document.querySelector('.nav-links a[href="#home"] span').textContent = lang.navHome;
            document.querySelector('.nav-links a[href="#projects"] span').textContent = lang.navProj;
            document.querySelector('.nav-links a[href="#resume"] span').textContent = lang.navResume;
            document.querySelector('.nav-links a[href="#contact"] span').textContent = lang.navCont;
            
            // Sections
            document.querySelector('.hero-text h1').innerHTML = lang.hero1;
            document.querySelector('.hero-text h2').textContent = lang.hero2;
            document.querySelector('.hero-text p').textContent = lang.heroP;
            document.querySelector('.hero-text .primary-cta').textContent = lang.heroCTA;
            
            document.querySelector('#projects .section-title').textContent = lang.projTitle;
            const showMoreBtnDynamic = document.getElementById('show-more-btn');
            if (showMoreBtnDynamic) showMoreBtnDynamic.textContent = lang.projMore;
            
            document.querySelector('#resume .section-title').textContent = lang.resumeTitle;
            const resumePs = document.querySelectorAll('.resume-bio p');
            if (resumePs.length > 1) {
                resumePs[0].textContent = lang.resumeP1;
                resumePs[1].textContent = lang.resumeP2;
            }
            document.querySelector('.resume-skills h3').textContent = lang.resumeSkills;
            
            document.querySelector('.contact-content h2').textContent = lang.contTitle;
            document.querySelector('.contact-content p').textContent = lang.contP;
            document.querySelector('.contact-content .primary-cta').textContent = lang.contCTA;
            
            document.querySelector('footer p').textContent = lang.footer;
        });
    }

    // --- 4. MOBILE DROPDOWN TOGGLE ---
    const logoContainer = document.getElementById('logo-container');
    const dropdownTrigger = document.getElementById('dropdown-trigger');

    if (logoContainer && dropdownTrigger) {
        // Toggle dropdown on click (mobile only)
        dropdownTrigger.addEventListener('click', (e) => {
            e.preventDefault();
            if (window.innerWidth <= 768) {
                logoContainer.classList.toggle('dropdown-open');
            }
        });

        // Close dropdown when clicking outside of the logo container
        document.addEventListener('click', (e) => {
            if (!logoContainer.contains(e.target)) {
                logoContainer.classList.remove('dropdown-open');
            }
        });

        // Close dropdown via ESC key globally mapped
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                logoContainer.classList.remove('dropdown-open');
            }
        });
    }
});
