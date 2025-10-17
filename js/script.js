// ===========================
// VARIÁVEIS GLOBAIS
// ===========================

const header = document.getElementById('header');
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const backToTopBtn = document.getElementById('back-to-top');
const contactForm = document.getElementById('contato-form');
const submitBtn = document.getElementById('submit-btn');

// ===========================
// NAVEGAÇÃO FIXA AO SCROLL
// ===========================

function handleScroll() {
    // Adiciona classe ao header quando rolar a página
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    // Mostra/esconde botão voltar ao topo
    if (window.scrollY > 300) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }

    // Animações de scroll reveal
    revealOnScroll();
}

// Adiciona listener de scroll com throttle para performance
let scrollTimeout;
window.addEventListener('scroll', function() {
    if (!scrollTimeout) {
        scrollTimeout = setTimeout(function() {
            handleScroll();
            scrollTimeout = null;
        }, 10);
    }
});

// ===========================
// MENU MOBILE - HAMBURGER
// ===========================

// Criar overlay para menu mobile
const menuOverlay = document.createElement('div');
menuOverlay.classList.add('menu-overlay');
document.body.appendChild(menuOverlay);

// Toggle menu mobile
navToggle.addEventListener('click', function() {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
    menuOverlay.classList.toggle('active');

    // Previne scroll quando menu aberto
    if (navMenu.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
});

// Fecha menu ao clicar no overlay
menuOverlay.addEventListener('click', function() {
    navMenu.classList.remove('active');
    navToggle.classList.remove('active');
    menuOverlay.classList.remove('active');
    document.body.style.overflow = '';
});

// Fecha menu ao clicar em um link
navLinks.forEach(link => {
    link.addEventListener('click', function() {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        menuOverlay.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// ===========================
// SMOOTH SCROLL
// ===========================

// Smooth scroll para links de navegação
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');

        // Verifica se é uma âncora interna
        if (href.startsWith('#')) {
            e.preventDefault();
            const targetId = href.substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                const headerHeight = header.offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ===========================
// BOTÃO VOLTAR AO TOPO
// ===========================

backToTopBtn.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===========================
// SCROLL REVEAL ANIMATIONS
// ===========================

function revealOnScroll() {
    const reveals = document.querySelectorAll('.servico-card, .diferencial-item, .depoimento-card, .regiao-item');

    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;

        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('reveal', 'active');
        }
    });
}

// ===========================
// VALIDAÇÃO DE FORMULÁRIO
// ===========================

// Funções de validação
function validateName(name) {
    return name.trim().length >= 3;
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePhone(phone) {
    // Remove caracteres não numéricos
    const cleanPhone = phone.replace(/\D/g, '');
    return cleanPhone.length >= 10;
}

function validateSelect(value) {
    return value !== '';
}

function validateCheckbox(checked) {
    return checked;
}

// Função para mostrar erro
function showError(inputId, message) {
    const input = document.getElementById(inputId);
    const errorElement = document.getElementById(`${inputId}-error`);

    input.classList.add('error');
    input.classList.remove('success');

    if (errorElement) {
        errorElement.textContent = message;
    }
}

// Função para mostrar sucesso
function showSuccess(inputId) {
    const input = document.getElementById(inputId);
    const errorElement = document.getElementById(`${inputId}-error`);

    input.classList.remove('error');
    input.classList.add('success');

    if (errorElement) {
        errorElement.textContent = '';
    }
}

// Validação em tempo real
document.getElementById('nome').addEventListener('blur', function() {
    if (!validateName(this.value)) {
        showError('nome', 'Por favor, digite seu nome completo (mínimo 3 caracteres)');
    } else {
        showSuccess('nome');
    }
});

document.getElementById('email').addEventListener('blur', function() {
    if (!validateEmail(this.value)) {
        showError('email', 'Por favor, digite um e-mail válido');
    } else {
        showSuccess('email');
    }
});

document.getElementById('whatsapp').addEventListener('blur', function() {
    if (!validatePhone(this.value)) {
        showError('whatsapp', 'Por favor, digite um número de WhatsApp válido');
    } else {
        showSuccess('whatsapp');
    }
});

document.getElementById('interesse').addEventListener('change', function() {
    if (!validateSelect(this.value)) {
        showError('interesse', 'Por favor, selecione uma opção');
    } else {
        showSuccess('interesse');
    }
});

// Máscara para telefone
document.getElementById('whatsapp').addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');

    if (value.length <= 11) {
        value = value.replace(/^(\d{2})(\d)/g, '($1) $2');
        value = value.replace(/(\d)(\d{4})$/, '$1-$2');
    }

    e.target.value = value;
});

// ===========================
// ENVIO DO FORMULÁRIO
// ===========================

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    // Pega os valores dos campos
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const whatsapp = document.getElementById('whatsapp').value;
    const interesse = document.getElementById('interesse').value;
    const mensagem = document.getElementById('mensagem').value;
    const aceite = document.getElementById('aceite').checked;

    // Validação completa
    let isValid = true;

    if (!validateName(nome)) {
        showError('nome', 'Por favor, digite seu nome completo (mínimo 3 caracteres)');
        isValid = false;
    } else {
        showSuccess('nome');
    }

    if (!validateEmail(email)) {
        showError('email', 'Por favor, digite um e-mail válido');
        isValid = false;
    } else {
        showSuccess('email');
    }

    if (!validatePhone(whatsapp)) {
        showError('whatsapp', 'Por favor, digite um número de WhatsApp válido');
        isValid = false;
    } else {
        showSuccess('whatsapp');
    }

    if (!validateSelect(interesse)) {
        showError('interesse', 'Por favor, selecione uma opção');
        isValid = false;
    } else {
        showSuccess('interesse');
    }

    if (!validateCheckbox(aceite)) {
        const aceiteError = document.getElementById('aceite-error');
        if (aceiteError) {
            aceiteError.textContent = 'Você precisa aceitar para continuar';
        }
        isValid = false;
    } else {
        const aceiteError = document.getElementById('aceite-error');
        if (aceiteError) {
            aceiteError.textContent = '';
        }
    }

    // Se formulário válido, envia para WhatsApp
    if (isValid) {
        // Mostra loading
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoading = submitBtn.querySelector('.btn-loading');

        btnText.style.display = 'none';
        btnLoading.style.display = 'inline-flex';
        submitBtn.disabled = true;

        // Formata mensagem para WhatsApp
        const intereseTipos = {
            'compra-planta': 'Comprar Imóvel na Planta',
            'compra-pronto': 'Comprar Imóvel Pronto',
            'aluguel': 'Alugar Imóvel',
            'vender': 'Vender Meu Imóvel',
            'investimento': 'Investimento Imobiliário',
            'outro': 'Outro'
        };

        const mensagemWhatsApp = `
*Novo Contato pelo Site*

*Nome:* ${nome}
*E-mail:* ${email}
*WhatsApp:* ${whatsapp}
*Interesse:* ${intereseTipos[interesse] || interesse}
${mensagem ? `\n*Mensagem:*\n${mensagem}` : ''}
        `.trim();

        const whatsappURL = `https://wa.me/5571983040695?text=${encodeURIComponent(mensagemWhatsApp)}`;

        // Simula envio (delay de 1 segundo)
        setTimeout(function() {
            // Abre WhatsApp
            window.open(whatsappURL, '_blank');

            // Reseta loading
            btnText.style.display = 'inline';
            btnLoading.style.display = 'none';
            submitBtn.disabled = false;

            // Mostra mensagem de sucesso
            alert('Perfeito! Você será redirecionado para o WhatsApp para concluir o contato.');

            // Limpa formulário
            contactForm.reset();

            // Remove classes de validação
            document.querySelectorAll('.form-input').forEach(input => {
                input.classList.remove('success', 'error');
            });
        }, 1000);
    } else {
        // Scroll para o primeiro erro
        const firstError = contactForm.querySelector('.error');
        if (firstError) {
            const headerHeight = header.offsetHeight;
            const errorPosition = firstError.offsetTop - headerHeight - 20;

            window.scrollTo({
                top: errorPosition,
                behavior: 'smooth'
            });
        }
    }
});

// ===========================
// ACTIVE MENU LINK ON SCROLL
// ===========================

function setActiveMenuLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 150;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (navLink && scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            navLink.classList.add('active');
        }
    });
}

window.addEventListener('scroll', setActiveMenuLink);

// ===========================
// INTERSECTION OBSERVER
// ===========================

// Observer para animações mais performáticas
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal', 'active');
        }
    });
}, observerOptions);

// Observa elementos para animação
document.addEventListener('DOMContentLoaded', function() {
    const elementsToAnimate = document.querySelectorAll(
        '.servico-card, .diferencial-item, .depoimento-card, .info-card'
    );

    elementsToAnimate.forEach(element => {
        observer.observe(element);
    });
});

// ===========================
// LAZY LOADING DE IMAGENS
// ===========================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });

    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => imageObserver.observe(img));
}

// ===========================
// PREVENÇÃO DE COMPORTAMENTOS
// ===========================

// Previne zoom duplo toque em iOS
let lastTouchEnd = 0;
document.addEventListener('touchend', function(event) {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
        event.preventDefault();
    }
    lastTouchEnd = now;
}, false);

// ===========================
// PERFORMANCE MONITORING
// ===========================

// Log de performance (apenas em desenvolvimento)
if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    window.addEventListener('load', function() {
        const perfData = performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`⚡ Tempo de carregamento: ${pageLoadTime}ms`);
    });
}

// ===========================
// SMOOTH SCROLL POLYFILL
// ===========================

// Para navegadores que não suportam scroll-behavior: smooth
if (!('scrollBehavior' in document.documentElement.style)) {
    const smoothScroll = function(target, duration) {
        const targetElement = document.querySelector(target);
        if (!targetElement) return;

        const targetPosition = targetElement.offsetTop - header.offsetHeight;
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        let startTime = null;

        function animation(currentTime) {
            if (startTime === null) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const run = ease(timeElapsed, startPosition, distance, duration);
            window.scrollTo(0, run);
            if (timeElapsed < duration) requestAnimationFrame(animation);
        }

        function ease(t, b, c, d) {
            t /= d / 2;
            if (t < 1) return c / 2 * t * t + b;
            t--;
            return -c / 2 * (t * (t - 2) - 1) + b;
        }

        requestAnimationFrame(animation);
    };

    // Substitui comportamento de links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                smoothScroll(href, 1000);
            }
        });
    });
}

// ===========================
// ACCESSIBILITY
// ===========================

// Adiciona navegação por teclado
document.addEventListener('keydown', function(e) {
    // ESC fecha menu mobile
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        menuOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Tab trap no menu mobile
    if (e.key === 'Tab' && navMenu.classList.contains('active')) {
        const focusableElements = navMenu.querySelectorAll('a, button');
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
            if (document.activeElement === firstElement) {
                lastElement.focus();
                e.preventDefault();
            }
        } else {
            if (document.activeElement === lastElement) {
                firstElement.focus();
                e.preventDefault();
            }
        }
    }
});

// ===========================
// TRATAMENTO DE ERROS
// ===========================

// Trata erros globais
window.addEventListener('error', function(e) {
    console.error('Erro detectado:', e.error);
    // Em produção, você pode enviar para um serviço de monitoramento
});

// ===========================
// INICIALIZAÇÃO
// ===========================

// Executa ao carregar a página
document.addEventListener('DOMContentLoaded', function() {
    // Remove animações em dispositivos com preferência por movimento reduzido
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.querySelectorAll('*').forEach(element => {
            element.style.animation = 'none';
            element.style.transition = 'none';
        });
    }

    // Adiciona classe loaded ao body
    document.body.classList.add('loaded');

    // Executa scroll handler inicial
    handleScroll();
    setActiveMenuLink();

    console.log('✅ Site carregado com sucesso!');
});

// Service Worker para PWA (opcional)
if ('serviceWorker' in navigator) {
    // Comentado por padrão - descomente se quiser PWA
    // window.addEventListener('load', function() {
    //     navigator.serviceWorker.register('/sw.js')
    //         .then(reg => console.log('Service Worker registrado'))
    //         .catch(err => console.log('Erro no Service Worker:', err));
    // });
}

// ===========================
// UTILITÁRIOS
// ===========================

// Debounce function para performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function para scroll
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Detecta se está em mobile
function isMobile() {
    return window.innerWidth <= 768;
}

// Detecta se está em tablet
function isTablet() {
    return window.innerWidth > 768 && window.innerWidth <= 1024;
}

// Detecta se está em desktop
function isDesktop() {
    return window.innerWidth > 1024;
}

// ===========================
// ANALYTICS (OPCIONAL)
// ===========================

// Você pode adicionar Google Analytics ou outro serviço aqui
// Exemplo:
// window.dataLayer = window.dataLayer || [];
// function gtag(){dataLayer.push(arguments);}
// gtag('js', new Date());
// gtag('config', 'GA_MEASUREMENT_ID');

console.log('🚀 JavaScript carregado e pronto!');
