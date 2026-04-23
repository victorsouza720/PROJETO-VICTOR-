// ==================== VARIÁVEIS GLOBAIS ====================

let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const navLinks = document.querySelectorAll('.nav-link');
const pages = document.querySelectorAll('.page');

// ==================== CARROSSEL AUTOMÁTICO ====================

/**
 * Alterna para o slide seguinte
 * Implementa transição suave com rotate automático
 */
function nextSlide() {
    // Remove classe active do slide atual
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');

    // Calcula próximo índice com loop
    currentSlide = (currentSlide + 1) % slides.length;

    // Adiciona classe active ao novo slide
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

/**
 * Vai para um slide específico
 * Acionado por clique no dot
 */
function goToSlide(index) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');

    currentSlide = index;

    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

/**
 * Inicia carrossel automático com After Delay 3000ms
 */
function startCarousel() {
    setInterval(nextSlide, 3000);
}

// ==================== EVENT LISTENERS PARA DOTS ====================

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        goToSlide(index);
    });
});

// ==================== NAVEGAÇÃO ENTRE PÁGINAS ====================

/**
 * Muda página ativa e atualiza estado da navbar
 * Implementa Smart Animate (fade com slight movement)
 */
function changePage(pageId) {
    // Remove página ativa anterior
    pages.forEach(page => {
        page.classList.remove('page-active');
    });

    // Ativa nova página
    const newPage = document.getElementById(pageId);
    if (newPage) {
        newPage.classList.add('page-active');
    }

    // Atualiza estado visual da navbar
    updateNavbar(pageId);

    // Scroll suave para topo (já é smooth scroll do HTML)
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * Atualiza estado ativo dos links da navbar
 * Muda cor do link ativo para azul (#4A90A4)
 */
function updateNavbar(pageId) {
    navLinks.forEach(link => {
        // Remove classe active de todos
        link.classList.remove('active');

        // Adiciona active apenas para o link correspondente
        if (link.getAttribute('data-page') === pageId) {
            link.classList.add('active');
        }
    });
}

// ==================== EVENT LISTENERS DOS LINKS DA NAVBAR ====================

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const pageId = link.getAttribute('data-page');
        changePage(pageId);
    });
});

// ==================== FORMULÁRIO DE CONTATO ====================

/**
 * Manipula submissão do formulário
 * Valida campos e exibe mensagem de sucesso
 */
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Coleta dados do formulário
        const formData = new FormData(contactForm);
        const data = {
            nome: contactForm.querySelector('input[type="text"]').value,
            email: contactForm.querySelector('input[type="email"]').value,
            mensagem: contactForm.querySelector('textarea').value
        };

        // Validação básica
        if (data.nome && data.email && data.mensagem) {
            // Simula envio (em prod seria fetch para backend)
            console.log('Formulário enviado:', data);
            alert('Mensagem enviada com sucesso! 🎉\nEm breve entraremos em contato.');

            // Limpa formulário
            contactForm.reset();
        } else {
            alert('Por favor, preencha todos os campos.');
        }
    });
}

// ==================== BUTTONS INTERATIVOS ====================

/**
 * Listeners para botões "Saiba Mais"
 */
document.querySelectorAll('.service-card .btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const cardTitle = btn.closest('.service-card').querySelector('h3').textContent;
        alert(`Você clicou em: ${cardTitle}\n\nEm um projeto real, isso abriria mais detalhes.`);
    });
});

// ==================== NAVEGAÇÃO POR TECLADO ====================

/**
 * Permite navegação via setas do teclado (quando em Home)
 * → próxima página | ← página anterior
 */
document.addEventListener('keydown', (e) => {
    // Pega página atual
    const activePageIndex = Array.from(pages).findIndex(p => p.classList.contains('page-active'));
    const pageIds = ['home', 'servicos', 'portfolio', 'sobre', 'contato'];

    // Seta direita: próxima página
    if (e.key === 'ArrowRight' && activePageIndex < pages.length - 1) {
        changePage(pageIds[activePageIndex + 1]);
    }

    // Seta esquerda: página anterior
    if (e.key === 'ArrowLeft' && activePageIndex > 0) {
        changePage(pageIds[activePageIndex - 1]);
    }
});

// ==================== SMOOTH SCROLL & OBSERVADOR DOM ====================

/**
 * Observa quando seções entram viewport
 * Útil para animações futuras
 */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Aplicar observer a elementos (opcional)
document.querySelectorAll('.service-card, .portfolio-item').forEach(el => {
    el.style.opacity = '0.9';
    el.style.transform = 'translateY(10px)';
    el.style.transition = 'all 0.5s ease';
    observer.observe(el);
});

// ==================== INICIALIZAÇÃO ====================

/**
 * Executa ao carregar página
 */
document.addEventListener('DOMContentLoaded', () => {
    // Inicia carrossel automático (After Delay 3000ms)
    startCarousel();

    // Define página inicial (Home)
    changePage('home');

    // Log de inicialização (verificação)
    console.log('✅ Protótipo Interativo Inicializado');
    console.log('📊 Funcionalidades Ativas:');
    console.log('  • Carrossel automático: 3 slides, transição a cada 3s');
    console.log('  • Navegação: 5 páginas com atualização de navbar');
    console.log('  • Smart Animate: Transições suaves (Fade + Motion)');
    console.log('  • Responsividade: Mobile-first, adaptado até 480px');
    console.log('  • Teclado: ← → para navegar entre páginas');
});

// ==================== UTILITÁRIOS ====================

/**
 * Previne scroll durante transições (UX)
 */
let isTransitioning = false;

function disableScroll() {
    isTransitioning = true;
    setTimeout(() => { isTransitioning = false; }, 300);
}

/**
 * Getter para página ativa
 */
function getActivePage() {
    return document.querySelector('.page.page-active').id;
}

/**
 * Função de debug (opcional - remover em produção)
 */
window.DEBUG = {
    getCurrentSlide: () => currentSlide,
    getCurrentPage: () => getActivePage(),
    getAllPages: () => pageIds,
    goToPage: (pageId) => changePage(pageId),
    skipToSlide: (index) => goToSlide(index)
};

console.log('💡 Debug Mode Disponível: window.DEBUG');
console.log('   Exemplos:');
console.log('   - DEBUG.goToPage("servicos")');
console.log('   - DEBUG.skipToSlide(2)');
console.log('   - DEBUG.getCurrentPage()');
