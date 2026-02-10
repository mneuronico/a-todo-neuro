/* ================================================================
   A TODO NEURO — Main JavaScript
   Neural network animation, i18n, scroll animations, counters
   ================================================================ */

// ── Translations ──
const i18n = {
    en: {
        'nav.about': 'About',
        'nav.award': 'Award',
        'nav.episodes': 'Episodes',
        'nav.impact': 'Impact',
        'nav.listen': 'Listen',
        'hero.badge': 'SfN Award-Winning Podcast',
        'hero.tagline': 'Exploring the fascinating world of neuroscience through conversations with Argentina\'s leading researchers',
        'hero.listenNow': 'Listen Now',
        'hero.topEpisodes': 'Top Episodes',
        'hero.scroll': 'Scroll to explore',
        'about.label': 'The Podcast',
        'about.title': 'Neuroscience, one conversation at a time',
        'about.p1': 'A Todo Neuro is the official podcast of the Argentine Society for Neuroscience Research (SAN). Through engaging, casual conversations with researchers working across the most diverse areas of Argentine neuroscience, we bring cutting-edge science to a wide audience.',
        'about.p2': 'From sleep and memory to brain-computer interfaces, each episode unpacks fascinating topics in non-academic language — making neuroscience accessible, entertaining, and human.',
        'about.f1title': 'Diverse Topics',
        'about.f1desc': 'From molecular to cognitive neuroscience',
        'about.f2title': 'Casual Conversations',
        'about.f2desc': 'Accessible, non-academic language',
        'about.f3title': 'Inclusive & Balanced',
        'about.f3desc': 'Gender, regional, and thematic diversity',
        'about.san': 'Visit SAN →',
        'stats.stars': 'Star Rating',
        'stats.countries': 'Countries',
        'stats.streams': 'Top 10 Streams',
        'stats.awardVal': 'SfN Winner',
        'stats.award': 'Intl. Award',
        'award.label': 'Recognition',
        'award.title': 'Next Generation Award',
        'award.subtitle': 'Science Education & Outreach — Pre/Postdoctoral Level',
        'award.by': 'Awarded by',
        'award.desc': 'The Society for Neuroscience\'s Next Generation Award recognizes outstanding contributions to public communication, outreach, and education about neuroscience. A Todo Neuro was recognized for highlighting neuroscience research in Argentina and exploring neuroscience topics from an entertaining and human perspective, reaching thousands of listeners across Spanish-speaking countries.',
        'award.quote': '"Focusing on transmitting key concepts in non-academic language to a wide audience... episodes have attracted thousands of listeners from Argentina and other Spanish-speaking countries."',
        'award.readMore': 'Read the Full Announcement →',
        'episodes.label': 'Top Episodes',
        'episodes.title': 'Most-listened episodes of all time',
        'episodes.subtitle': 'Click any episode to listen on Spotify',
        'impact.label': 'Impact',
        'impact.title': 'Reaching brains across the globe',
        'impact.geo': '🌎 Geographic Reach',
        'impact.geoNote': 'Listeners across 47 countries and regions',
        'impact.mexico': 'Mexico',
        'impact.spain': 'Spain',
        'impact.usa': 'United States',
        'impact.others': '+ 42 more countries',
        'impact.demo': '👥 Audience Demographics',
        'impact.gender': 'Gender',
        'impact.female': 'Female',
        'impact.male': 'Male',
        'impact.age': 'Age Distribution',
        'host.label': 'The Host',
        'host.name': 'Nicolás Martorell',
        'host.bio1': 'Graduate student in computational neuroscience at the University of Buenos Aires, member of the SfN Buenos Aires chapter, and lead member of the Board of Communication and Outreach of SAN.',
        'host.bio2': 'Creator of A Todo Neuro and coordinator for "Xplora," a science communication channel that has worked with major Argentine television stations, producing science education content that has garnered hundreds of thousands of followers and millions of views.',
        'host.t1': 'Computational Neuroscience',
        'host.t2': 'Science Communication',
        'host.t3': 'SfN Award Winner',
        'host.t4': 'UBA',
        'cta.title': 'Ready to explore your brain?',
        'cta.subtitle': 'Join thousands of listeners discovering neuroscience in a whole new way.',
        'cta.spotify': 'Listen on Spotify',
        'footer.desc': 'A podcast by SAN — Sociedad Argentina de Investigación en Neurociencias',
        'footer.links': 'Links',
        'footer.sfnAward': 'SfN Award',
        'footer.sections': 'Sections',
        'footer.about': 'About',
        'footer.episodes': 'Episodes',
        'footer.impact': 'Impact',
        'footer.rights': 'All rights reserved',
    },
    es: {
        'nav.about': 'Acerca',
        'nav.award': 'Premio',
        'nav.episodes': 'Episodios',
        'nav.impact': 'Impacto',
        'nav.listen': 'Escuchar',
        'hero.badge': 'Podcast premiado por SfN',
        'hero.tagline': 'Explorando el fascinante mundo de la neurociencia a través de conversaciones con los investigadores más destacados de Argentina',
        'hero.listenNow': 'Escuchar Ahora',
        'hero.topEpisodes': 'Top Episodios',
        'hero.scroll': 'Desplazá para explorar',
        'about.label': 'El Podcast',
        'about.title': 'Neurociencia, una conversación a la vez',
        'about.p1': 'A Todo Neuro es el podcast oficial de la Sociedad Argentina de Investigación en Neurociencias (SAN). A través de charlas casuales con investigadores e investigadoras que trabajan en las más diversas áreas de la neurociencia argentina, acercamos la ciencia de vanguardia a una audiencia amplia.',
        'about.p2': 'Desde el sueño y la memoria hasta las interfaces cerebro-computadora, cada episodio explora temas fascinantes en un lenguaje no académico — haciendo la neurociencia accesible, entretenida y humana.',
        'about.f1title': 'Temas Diversos',
        'about.f1desc': 'Desde neurociencia molecular hasta cognitiva',
        'about.f2title': 'Charlas Casuales',
        'about.f2desc': 'Lenguaje accesible, no académico',
        'about.f3title': 'Inclusivo & Equilibrado',
        'about.f3desc': 'Diversidad de género, regional y temática',
        'about.san': 'Visitar SAN →',
        'stats.stars': 'Calificación',
        'stats.countries': 'Países',
        'stats.streams': 'Streams Top 10',
        'stats.awardVal': 'Ganador SfN',
        'stats.award': 'Premio Intl.',
        'award.label': 'Reconocimiento',
        'award.title': 'Next Generation Award',
        'award.subtitle': 'Educación y Divulgación Científica — Nivel Pre/Postdoctoral',
        'award.by': 'Otorgado por',
        'award.desc': 'El premio Next Generation de la Society for Neuroscience reconoce contribuciones destacadas a la comunicación pública, divulgación y educación en neurociencia. A Todo Neuro fue reconocido por destacar la investigación en neurociencia en Argentina y explorar temas de neurociencia desde una perspectiva entretenida y humana, llegando a miles de oyentes en países hispanoparlantes.',
        'award.quote': '"Enfocándose en transmitir conceptos clave en lenguaje no académico a una audiencia amplia... los episodios han atraído a miles de oyentes de Argentina y otros países hispanoparlantes."',
        'award.readMore': 'Leer el Anuncio Completo →',
        'episodes.label': 'Top Episodios',
        'episodes.title': 'Los episodios más escuchados de todos los tiempos',
        'episodes.subtitle': 'Hacé clic en cualquier episodio para escucharlo en Spotify',
        'impact.label': 'Impacto',
        'impact.title': 'Llegando a cerebros en todo el mundo',
        'impact.geo': '🌎 Alcance Geográfico',
        'impact.geoNote': 'Oyentes en 47 países y regiones',
        'impact.mexico': 'México',
        'impact.spain': 'España',
        'impact.usa': 'Estados Unidos',
        'impact.others': '+ 42 países más',
        'impact.demo': '👥 Demografía de la Audiencia',
        'impact.gender': 'Género',
        'impact.female': 'Femenino',
        'impact.male': 'Masculino',
        'impact.age': 'Distribución por Edad',
        'host.label': 'El Host',
        'host.name': 'Nicolás Martorell',
        'host.bio1': 'Estudiante de doctorado en neurociencia computacional en la Universidad de Buenos Aires, miembro del capítulo SfN Buenos Aires y miembro líder de la Comisión de Comunicación y Divulgación de la SAN.',
        'host.bio2': 'Creador de A Todo Neuro y coordinador de "Xplora", un canal de comunicación científica que ha trabajado con importantes cadenas de televisión argentinas, produciendo contenido de educación científica que ha alcanzado cientos de miles de seguidores y millones de visualizaciones.',
        'host.t1': 'Neurociencia Computacional',
        'host.t2': 'Comunicación Científica',
        'host.t3': 'Ganador Premio SfN',
        'host.t4': 'UBA',
        'cta.title': '¿Listo para explorar tu cerebro?',
        'cta.subtitle': 'Unite a miles de oyentes descubriendo la neurociencia de una forma completamente nueva.',
        'cta.spotify': 'Escuchar en Spotify',
        'footer.desc': 'Un podcast de la SAN — Sociedad Argentina de Investigación en Neurociencias',
        'footer.links': 'Enlaces',
        'footer.sfnAward': 'Premio SfN',
        'footer.sections': 'Secciones',
        'footer.about': 'Acerca',
        'footer.episodes': 'Episodios',
        'footer.impact': 'Impacto',
        'footer.rights': 'Todos los derechos reservados',
    }
};

let currentLang = 'en';

function setLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (i18n[lang] && i18n[lang][key]) {
            el.textContent = i18n[lang][key];
        }
    });
    // Update lang toggle UI
    document.querySelectorAll('.lang-option').forEach(opt => {
        opt.classList.toggle('active', opt.dataset.lang === lang);
    });
}

// ── Neural Network Canvas Animation ──
class NeuralNetwork {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.nodes = [];
        this.connections = [];
        this.pulses = [];
        this.mouse = { x: -9999, y: -9999 };
        this.running = true;
        this.frameCount = 0;
        this.dpr = Math.min(window.devicePixelRatio || 1, 2);

        this.init();
    }

    init() {
        this.resize();
        this.createNodes();
        this.buildConnections();
        this.animate();

        window.addEventListener('resize', () => {
            this.resize();
            this.nodes = [];
            this.connections = [];
            this.pulses = [];
            this.createNodes();
            this.buildConnections();
        });

        this.canvas.addEventListener('mousemove', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            this.mouse.x = (e.clientX - rect.left) * this.dpr;
            this.mouse.y = (e.clientY - rect.top) * this.dpr;
        });

        this.canvas.addEventListener('mouseleave', () => {
            this.mouse.x = -9999;
            this.mouse.y = -9999;
        });

        // Observe visibility
        const observer = new IntersectionObserver((entries) => {
            this.running = entries[0].isIntersecting;
        }, { threshold: 0 });
        observer.observe(this.canvas);
    }

    resize() {
        const rect = this.canvas.parentElement.getBoundingClientRect();
        this.width = rect.width * this.dpr;
        this.height = rect.height * this.dpr;
        this.canvas.width = this.width;
        this.canvas.height = this.height;
        this.canvas.style.width = rect.width + 'px';
        this.canvas.style.height = rect.height + 'px';
    }

    createNodes() {
        const area = this.width * this.height;
        const count = Math.min(Math.floor(area / 18000), 150);
        for (let i = 0; i < count; i++) {
            this.nodes.push({
                x: Math.random() * this.width,
                y: Math.random() * this.height,
                vx: (Math.random() - 0.5) * 0.4,
                vy: (Math.random() - 0.5) * 0.4,
                radius: (Math.random() * 1.5 + 1) * this.dpr,
                brightness: 0,
                baseBrightness: Math.random() * 0.3 + 0.1,
            });
        }
    }

    buildConnections() {
        const threshold = 160 * this.dpr;
        this.connections = [];
        for (let i = 0; i < this.nodes.length; i++) {
            let connCount = 0;
            for (let j = i + 1; j < this.nodes.length && connCount < 4; j++) {
                const dx = this.nodes[i].x - this.nodes[j].x;
                const dy = this.nodes[i].y - this.nodes[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < threshold) {
                    this.connections.push({ from: i, to: j, dist });
                    connCount++;
                }
            }
        }
    }

    firePulse(nodeIndex) {
        if (this.pulses.length > 20) return;
        const node = this.nodes[nodeIndex];
        node.brightness = 1;
        this.connections.forEach(conn => {
            if (conn.from === nodeIndex || conn.to === nodeIndex) {
                this.pulses.push({
                    fromIdx: conn.from === nodeIndex ? conn.from : conn.to,
                    toIdx: conn.from === nodeIndex ? conn.to : conn.from,
                    progress: 0,
                    speed: 0.008 + Math.random() * 0.012,
                });
            }
        });
    }

    update() {
        this.frameCount++;

        // Move nodes
        for (const node of this.nodes) {
            node.x += node.vx;
            node.y += node.vy;

            // Bounce off edges
            if (node.x < 0 || node.x > this.width) node.vx *= -1;
            if (node.y < 0 || node.y > this.height) node.vy *= -1;

            // Mouse interaction
            const dx = node.x - this.mouse.x;
            const dy = node.y - this.mouse.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const mouseRadius = 200 * this.dpr;
            if (dist < mouseRadius) {
                const force = (1 - dist / mouseRadius) * 0.5;
                node.brightness = Math.max(node.brightness, force);
                if (dist < mouseRadius * 0.3 && Math.random() < 0.01) {
                    this.firePulse(this.nodes.indexOf(node));
                }
            }

            // Decay brightness
            node.brightness *= 0.96;
        }

        // Random firing
        if (this.frameCount % 90 === 0 && this.nodes.length > 0) {
            const idx = Math.floor(Math.random() * this.nodes.length);
            this.firePulse(idx);
        }

        // Update pulses
        for (let i = this.pulses.length - 1; i >= 0; i--) {
            const pulse = this.pulses[i];
            pulse.progress += pulse.speed;
            if (pulse.progress >= 1) {
                // Arrived at target node
                this.nodes[pulse.toIdx].brightness = 0.8;
                this.pulses.splice(i, 1);
            }
        }

        // Rebuild connections occasionally since nodes move
        if (this.frameCount % 120 === 0) {
            this.buildConnections();
        }
    }

    draw() {
        const ctx = this.ctx;
        ctx.clearRect(0, 0, this.width, this.height);

        // Draw connections
        for (const conn of this.connections) {
            const from = this.nodes[conn.from];
            const to = this.nodes[conn.to];
            const avgBrightness = (from.brightness + to.brightness) / 2;
            const alpha = 0.03 + avgBrightness * 0.15;

            ctx.beginPath();
            ctx.moveTo(from.x, from.y);
            ctx.lineTo(to.x, to.y);
            ctx.strokeStyle = `rgba(78, 205, 196, ${alpha})`;
            ctx.lineWidth = 1 * this.dpr;
            ctx.stroke();
        }

        // Draw pulses
        for (const pulse of this.pulses) {
            const from = this.nodes[pulse.fromIdx];
            const to = this.nodes[pulse.toIdx];
            const x = from.x + (to.x - from.x) * pulse.progress;
            const y = from.y + (to.y - from.y) * pulse.progress;

            const gradient = ctx.createRadialGradient(x, y, 0, x, y, 8 * this.dpr);
            gradient.addColorStop(0, 'rgba(78, 205, 196, 0.9)');
            gradient.addColorStop(1, 'rgba(78, 205, 196, 0)');

            ctx.beginPath();
            ctx.arc(x, y, 8 * this.dpr, 0, Math.PI * 2);
            ctx.fillStyle = gradient;
            ctx.fill();
        }

        // Draw nodes
        for (const node of this.nodes) {
            const alpha = node.baseBrightness + node.brightness * 0.7;
            const radius = node.radius + node.brightness * 2 * this.dpr;

            // Glow
            if (node.brightness > 0.1) {
                const glow = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, radius * 4);
                glow.addColorStop(0, `rgba(78, 205, 196, ${node.brightness * 0.3})`);
                glow.addColorStop(1, 'rgba(78, 205, 196, 0)');
                ctx.beginPath();
                ctx.arc(node.x, node.y, radius * 4, 0, Math.PI * 2);
                ctx.fillStyle = glow;
                ctx.fill();
            }

            // Core
            ctx.beginPath();
            ctx.arc(node.x, node.y, radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(78, 205, 196, ${alpha})`;
            ctx.fill();
        }
    }

    animate() {
        if (this.running) {
            this.update();
            this.draw();
        }
        requestAnimationFrame(() => this.animate());
    }
}

// ── Scroll Animations ──
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });

    document.querySelectorAll('.anim-in, .impact-card, .about-visual').forEach(el => {
        observer.observe(el);
    });
}

// ── Animated Counters ──
function initCounters() {
    const counters = document.querySelectorAll('.stat-number[data-count]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.animated) {
                entry.target.dataset.animated = 'true';
                animateCounter(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
}

function animateCounter(el) {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals) || 0;
    const suffix = el.dataset.suffix || '';
    const duration = 2000;
    const start = performance.now();

    function step(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = target * eased;

        el.textContent = current.toFixed(decimals) + suffix;

        if (progress < 1) {
            requestAnimationFrame(step);
        }
    }
    requestAnimationFrame(step);
}

// ── Navbar Scroll Effect ──
function initNavbar() {
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        navbar.classList.toggle('scrolled', currentScroll > 50);
        lastScroll = currentScroll;
    }, { passive: true });
}

// ── Mobile Menu ──
function initMobileMenu() {
    const toggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (!toggle || !navLinks) return;

    toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        navLinks.classList.toggle('open');
    });

    // Close menu on link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            toggle.classList.remove('active');
            navLinks.classList.remove('open');
        });
    });
}

// ── Language Toggle ──
function initLangToggle() {
    const toggle = document.getElementById('langToggle');
    if (!toggle) return;

    toggle.addEventListener('click', () => {
        const newLang = currentLang === 'en' ? 'es' : 'en';
        setLanguage(newLang);
    });
}

// ── Pathway Line Animation ──
function initPathwayAnimation() {
    const pathwayFill = document.querySelector('.pathway-fill');
    const container = document.querySelector('.pathway-container');
    if (!pathwayFill || !container) return;

    function updatePathway() {
        const rect = container.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        const containerTop = rect.top;
        const containerHeight = rect.height;

        if (containerTop < windowHeight && containerTop + containerHeight > 0) {
            const scrolled = Math.max(0, windowHeight - containerTop);
            const progress = Math.min(scrolled / containerHeight, 1);
            const length = containerHeight;

            pathwayFill.style.setProperty('--pathway-length', length);
            pathwayFill.style.setProperty('--pathway-offset', length * (1 - progress));
        }
    }

    window.addEventListener('scroll', updatePathway, { passive: true });
    updatePathway();
}

// ── Floating Particles ──
function initParticles() {
    const container = document.createElement('div');
    container.className = 'particle-container';
    container.setAttribute('aria-hidden', 'true');
    document.body.appendChild(container);

    const count = window.innerWidth < 768 ? 10 : 20;
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        const size = Math.random() * 4 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = (Math.random() * 20 + 15) + 's';
        particle.style.animationDelay = (Math.random() * 20) + 's';
        particle.style.opacity = Math.random() * 0.15 + 0.05;
        container.appendChild(particle);
    }
}

// ── Smooth Scroll for Anchor Links ──
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// ── Initialize Everything ──
document.addEventListener('DOMContentLoaded', () => {
    // Neural network
    const canvas = document.getElementById('neuralCanvas');
    if (canvas) {
        new NeuralNetwork(canvas);
    }

    // All modules
    initScrollAnimations();
    initCounters();
    initNavbar();
    initMobileMenu();
    initLangToggle();
    initPathwayAnimation();
    initParticles();
    initSmoothScroll();

    // Set default language
    setLanguage('en');
});
