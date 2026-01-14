// =============================================
// CONFIGURAÇÕES E VARIÁVEIS GLOBAIS
// =============================================
const anim = document.getElementById("anim");
const result = document.getElementById("result");
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

// =============================================
// FUNÇÃO PARA ABRIR MODAL DE SELEÇÃO DO WHATSAPP
// =============================================
function openWhatsApp() {
    const modal = document.getElementById('whatsappModal');
    if (modal) {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden'; // Prevenir scroll do body
    }
}

// =============================================
// FUNÇÃO PARA FECHAR MODAL DO WHATSAPP
// =============================================
function closeWhatsAppModal() {
    const modal = document.getElementById('whatsappModal');
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = ''; // Restaurar scroll do body
    }
}

// =============================================
// FUNÇÃO PARA ABRIR WHATSAPP COM NÚMERO ESPECÍFICO
// =============================================
function openWhatsAppNumber(numero) {
    window.open(`https://wa.me/${numero}`, '_blank');
    closeWhatsAppModal();
}

// =============================================
// CONFIGURAÇÕES DO SISTEMA SOLAR
// =============================================
const config_sistema = {
    potencia_placa: 610,              // Wp (Watt-pico) por placa
    irradiacao_media: 5.42,           // HSP por dia (Horas de Sol Pleno) - região de Ribeirão Preto/SP
    perdas_desempenho: 0.22,          // 22% de perdas totais (cabo, inversor, temperatura, etc)
    custo_por_kWp: 5500,              // Custo médio por kWp instalado (inclui placas, inversor, estrutura, instalação)
    tarifa: 0.80                      // R$/kWh - tarifa média de energia elétrica
};

// =============================================
// INICIALIZAÇÃO DA PÁGINA
// =============================================
document.addEventListener('DOMContentLoaded', function() {
    inicializarPagina();
});

function inicializarPagina() {
    configurarRolagemSuave();
    inicializarCarrosselDepoimentos();
    inicializarCarrosselTeam();
    configurarEventListeners();
    inicializarAnimacoesSobreNos();
    inicializarMenuMobile();
    ajustarResponsividade(); // Ajustar responsividade inicial
}

// =============================================
// MENU MOBILE
// =============================================
function inicializarMenuMobile() {
    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', toggleMenuMobile);
        
        // Fechar menu ao clicar em um link
        document.querySelectorAll('#mainNav a').forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768) {
                    closeMenuMobile();
                }
            });
        });
        
        // Fechar menu ao clicar fora
        document.addEventListener('click', (e) => {
            if (mainNav.classList.contains('active') && 
                !mainNav.contains(e.target) && 
                !menuToggle.contains(e.target)) {
                closeMenuMobile();
            }
        });
    }
}

function toggleMenuMobile() {
    menuToggle.classList.toggle('active');
    mainNav.classList.toggle('active');
    
    // Prevenir scroll do body quando menu estiver aberto
    if (mainNav.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}

function closeMenuMobile() {
    menuToggle.classList.remove('active');
    mainNav.classList.remove('active');
    document.body.style.overflow = '';
}

// =============================================
// BOTÃO DE AÇÃO
// =============================================
document.getElementById("calcular").addEventListener("click", () => {
    calcular();
});

// =============================================
// FUNÇÃO PRINCIPAL DE CÁLCULO
// =============================================
function calcular() {
    // Obter e validar valor da conta
    const valorInput = document.getElementById("valor_energia").value.replace(',', '.');
    const valor_energia = parseFloat(valorInput);

    if (isNaN(valor_energia) || valor_energia <= 0) {
        alert("Digite um valor válido para a conta de energia.");
        return;
    }

    // 1. Calcular consumo mensal em kWh
    const consumo_mensal_kWh = valor_energia / config_sistema.tarifa;

    // 2. Calcular geração mensal por placa (em kWh)
    const potencia_placa_kWp = config_sistema.potencia_placa / 1000; // 0.61 kWp
    const geracao_mensal_por_placa = 
        potencia_placa_kWp * 
        config_sistema.irradiacao_media * 
        30 * 
        (1 - config_sistema.perdas_desempenho);

    // 3. Dimensionar sistema: calcular quantas placas são necessárias
    // Adiciona 20% de margem para garantir que atenda o consumo
    const consumo_com_margem = consumo_mensal_kWh * 1.20;
    const quantidade_placas = Math.ceil(consumo_com_margem / geracao_mensal_por_placa);
    
    // 4. Calcular potência total do sistema (kWp)
    const potencia_total_kWp = quantidade_placas * potencia_placa_kWp;

    // 5. Calcular geração mensal real do sistema
    const geracao_mensal_sistema = 
        potencia_total_kWp * 
        config_sistema.irradiacao_media * 
        30 * 
        (1 - config_sistema.perdas_desempenho);

    // 6. Limitar economia ao consumo real (não pode economizar mais do que consome)
    const energia_economizada = Math.min(consumo_mensal_kWh, geracao_mensal_sistema);

    // 7. Calcular economia mensal e anual
    const economia_mensal = energia_economizada * config_sistema.tarifa;
    const economia_anual = economia_mensal * 12;

    // 8. Calcular investimento total do sistema
    const investimento_total = potencia_total_kWp * config_sistema.custo_por_kWp;

    // 9. Calcular payback (tempo de retorno do investimento)
    const payback_anos = investimento_total / economia_anual;

    // 10. Calcular economia total em 25 anos (vida útil do sistema)
    const economia_total_25anos = economia_anual * 25;
    const lucro_liquido = economia_total_25anos - investimento_total;

    // Resultado formatado
    const resultado = {
        consumo_mensal: consumo_mensal_kWh.toFixed(0),
        quantidade_placas: quantidade_placas,
        potencia_sistema: potencia_total_kWp.toFixed(2),
        investimento_total: investimento_total.toFixed(2),
        economia_mensal: economia_mensal.toFixed(2),
        economia_anual: economia_anual.toFixed(2),
        payback: payback_anos.toFixed(1),
        economia_25anos: economia_total_25anos.toFixed(2),
        lucro_liquido: lucro_liquido.toFixed(2)
    };

    exibirResultados(resultado);
}

// =============================================
// EXIBIÇÃO DOS RESULTADOS
// =============================================
function exibirResultados(resultado) {
    result.style.display = "flex";
    result.classList.add("active");

    // Formatar valores monetários
    const formatarMoeda = (valor) => {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(parseFloat(valor));
    };

    result.innerHTML = `
        <h2>Dimensionamento do Sistema</h2>
        
        <div class="result-info-grid">
            <div class="result-info-item">
                <i class="fas fa-bolt"></i>
                <div>
                    <span class="result-label">Consumo Mensal</span>
                    <span class="result-value">${resultado.consumo_mensal} kWh</span>
                </div>
            </div>
            
            <div class="result-info-item">
                <i class="fas fa-solar-panel"></i>
                <div>
                    <span class="result-label">Sistema Recomendado</span>
                    <span class="result-value">${resultado.quantidade_placas} placas (${resultado.potencia_sistema} kWp)</span>
                </div>
            </div>
            
            <div class="result-info-item">
                <i class="fas fa-dollar-sign"></i>
                <div>
                    <span class="result-label">Investimento Total</span>
                    <span class="result-value">${formatarMoeda(resultado.investimento_total)}</span>
                </div>
            </div>
        </div>

        <h3>Sua Economia Estimada</h3>
        <div class="economy-value">
            ${formatarMoeda(resultado.economia_mensal)}/mês
            <span>${formatarMoeda(resultado.economia_anual)}/ano</span>
        </div>

        <div class="result-details">
            <div class="detail-item">
                <i class="fas fa-clock"></i>
                <div>
                    <strong>Payback:</strong> ${resultado.payback} anos
                    <p class="detail-description">Tempo para recuperar o investimento</p>
                </div>
            </div>
            
            <div class="detail-item">
                <i class="fas fa-chart-line"></i>
                <div>
                    <strong>Economia em 25 anos:</strong> ${formatarMoeda(resultado.economia_25anos)}
                    <p class="detail-description">Lucro líquido: ${formatarMoeda(resultado.lucro_liquido)}</p>
                </div>
            </div>
        </div>

        <button onclick="openWhatsApp()" class="btn btn-primary">
            <i class="fab fa-whatsapp"></i>
            Solicitar Orçamento Personalizado
        </button>
    `;

    // Animação
    setTimeout(() => {
        result.style.transform = 'scale(1.02)';
        setTimeout(() => {
            result.style.transform = 'scale(1)';
        }, 150);
    }, 100);
}

// =============================================
// VARIÁVEIS DE CONTROLE
// =============================================
let double_tap = false;
let isScrolling = false;

// Variáveis do carrossel de depoimentos
let currentTestimonial = 0;
let testimonialAutoPlayInterval;
const testimonialCards = document.querySelectorAll('.testimonial-card');
const totalTestimonials = testimonialCards.length;
const dots = document.querySelectorAll('.dot');

// Variáveis do carrossel do time
let currentTeamSlide = 0;
let teamAutoPlayInterval;
const teamSlides = document.querySelectorAll('.carousel-slide');
const teamDots = document.querySelectorAll('.team-carousel .dot');
const totalTeamSlides = teamSlides.length;

// =============================================
// SISTEMA DE ROLAGEM SUAVE
// =============================================
function configurarRolagemSuave() {
    // Criar indicador visual de rolagem
    criarIndicadorRolagem();
    
    // Configurar rolagem suave para links do menu
    configurarLinksRolagemSuave();
    
    // Configurar rolagem suave para botões
    configurarBotoesRolagemSuave();
    
    // Prevenir comportamento padrão de links âncora
    configurarLinksAncora();
}

function criarIndicadorRolagem() {
    const scrollIndicator = document.createElement('div');
    scrollIndicator.className = 'scrolling-indicator';
    document.body.appendChild(scrollIndicator);
}

function configurarLinksRolagemSuave() {
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            smoothScroll(targetId);
        });
    });
}

function configurarBotoesRolagemSuave() {
    document.querySelectorAll('button[onclick*="#"]').forEach(button => {
        const onclickAttr = button.getAttribute('onclick');
        const match = onclickAttr.match(/window\.location\.href\s*=\s*['"](#[^'"]+)['"]/);
        if (match) {
            const targetId = match[1];
            button.setAttribute('onclick', `smoothScroll('${targetId}')`);
        }
    });
}

function configurarLinksAncora() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        if (!anchor.onclick) {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                smoothScroll(this.getAttribute('href'));
            });
        }
    });
}

function smoothScroll(targetId) {
    // Fechar menu mobile se estiver aberto
    if (window.innerWidth <= 768 && mainNav && mainNav.classList.contains('active')) {
        closeMenuMobile();
    }
    
    // Se já está rolando, não faz nada
    if (isScrolling) return;
    
    const targetElement = document.querySelector(targetId);
    if (!targetElement) return;
    
    // Calcular posição considerando o header fixo
    const headerHeight = document.querySelector('header').offsetHeight;
    const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight - 10;
    
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    const duration = 1000; // 1 segundo para a animação
    let startTime = null;
    
    isScrolling = true;
    const scrollIndicator = document.querySelector('.scrolling-indicator');
    if (scrollIndicator) {
        scrollIndicator.style.width = '100%';
    }
    
    // Função de animação com requestAnimationFrame
    function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const progress = Math.min(timeElapsed / duration, 1);
        
        // Easing function - cubic-bezier para movimento mais natural
        const ease = progress < 0.5 
            ? 4 * progress * progress * progress 
            : 1 - Math.pow(-2 * progress + 2, 3) / 2;
        
        // Aplicar a rolagem
        window.scrollTo(0, startPosition + (distance * ease));
        
        // Continuar animação se não terminou
        if (timeElapsed < duration) {
            requestAnimationFrame(animation);
        } else {
            // Animação concluída
            isScrolling = false;
            setTimeout(() => {
                if (scrollIndicator) {
                    scrollIndicator.style.width = '0%';
                }
            }, 300);
        }
    }
    
    // Iniciar animação
    requestAnimationFrame(animation);
}

// =============================================
// SISTEMA DE REDIRECIONAMENTO INTELIGENTE
// =============================================
function redirect() {
    if (double_tap == false) {
        // Primeiro clique - rolar para simulação
        smoothScroll('#simular');
        double_tap = true;
        
        // Resetar após 2 segundos
        setTimeout(() => {
            double_tap = false;
        }, 2000);
    } else {
        // Segundo clique rápido - abrir WhatsApp
        openWhatsApp();
        double_tap = false;
    }
}

// =============================================
// CARROSSEL DE DEPOIMENTOS COM VÍDEO
// =============================================
function inicializarCarrosselDepoimentos() {
    // Iniciar auto-play
    startTestimonialAutoPlay();
    
    // Configurar eventos de interação
    configurarEventosCarrossel();
    
    // Inicializar carrossel
    updateTestimonialCarousel();
}

function configurarEventosCarrossel() {
    const testimonialsContainer = document.querySelector('.testimonials-container');
    if (testimonialsContainer) {
        testimonialsContainer.addEventListener('mouseenter', stopTestimonialAutoPlay);
        testimonialsContainer.addEventListener('mouseleave', startTestimonialAutoPlay);
        
        // Também pausar no touch
        testimonialsContainer.addEventListener('touchstart', stopTestimonialAutoPlay);
    }
}

// Função para atualizar o carrossel (incluindo vídeo)
function updateTestimonialCarousel() {
    // Remover classe active de todos os cards, dots e vídeos
    testimonialCards.forEach(card => card.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    // Ocultar todos os vídeos
    document.querySelectorAll('.video-container').forEach(video => {
        video.classList.remove('active');
    });
    
    // Adicionar classe active ao card atual
    testimonialCards[currentTestimonial].classList.add('active');
    dots[currentTestimonial].classList.add('active');
    
    // Ativar o vídeo correspondente
    const videoId = testimonialCards[currentTestimonial].getAttribute('data-video');
    const videoElement = document.getElementById(videoId);
    if (videoElement) {
        videoElement.classList.add('active');
    }
}

// Função para próximo depoimento
function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % totalTestimonials;
    updateTestimonialCarousel();
    resetTestimonialAutoPlay();
}

// Função para depoimento anterior
function prevTestimonial() {
    currentTestimonial = (currentTestimonial - 1 + totalTestimonials) % totalTestimonials;
    updateTestimonialCarousel();
    resetTestimonialAutoPlay();
}

// Função para ir para um depoimento específico
function goToTestimonial(index) {
    currentTestimonial = index;
    updateTestimonialCarousel();
    resetTestimonialAutoPlay();
}

// Auto-play do carrossel
function startTestimonialAutoPlay() {
    testimonialAutoPlayInterval = setInterval(() => {
        nextTestimonial();
    }, 5000);
}

function stopTestimonialAutoPlay() {
    clearInterval(testimonialAutoPlayInterval);
}

function resetTestimonialAutoPlay() {
    stopTestimonialAutoPlay();
    startTestimonialAutoPlay();
}

// =============================================
// CARROSSEL DO TIME (SEÇÃO SOBRE NÓS)
// =============================================
function inicializarCarrosselTeam() {
    // Iniciar auto-play
    startTeamAutoPlay();
    
    // Configurar eventos de interação
    configurarEventosCarrosselTeam();
    
    // Inicializar carrossel
    updateTeamCarousel();
}

function configurarEventosCarrosselTeam() {
    const teamCarousel = document.querySelector('.team-carousel');
    if (teamCarousel) {
        teamCarousel.addEventListener('mouseenter', stopTeamAutoPlay);
        teamCarousel.addEventListener('mouseleave', startTeamAutoPlay);
        
        // Também pausar no touch
        teamCarousel.addEventListener('touchstart', stopTeamAutoPlay);
    }
}

// Função para atualizar o carrossel do time
function updateTeamCarousel() {
    // Remover classe active de todos os slides e dots
    teamSlides.forEach(slide => slide.classList.remove('active'));
    teamDots.forEach(dot => dot.classList.remove('active'));
    
    // Adicionar classe active ao slide atual
    teamSlides[currentTeamSlide].classList.add('active');
    teamDots[currentTeamSlide].classList.add('active');
}

// Função para próximo slide do time
function nextTeamSlide() {
    currentTeamSlide = (currentTeamSlide + 1) % totalTeamSlides;
    updateTeamCarousel();
    resetTeamAutoPlay();
}

// Função para slide anterior do time
function prevTeamSlide() {
    currentTeamSlide = (currentTeamSlide - 1 + totalTeamSlides) % totalTeamSlides;
    updateTeamCarousel();
    resetTeamAutoPlay();
}

// Função para ir para um slide específico do time
function goToTeamSlide(index) {
    currentTeamSlide = index;
    updateTeamCarousel();
    resetTeamAutoPlay();
}

// Auto-play do carrossel do time
function startTeamAutoPlay() {
    teamAutoPlayInterval = setInterval(() => {
        nextTeamSlide();
    }, 4000);
}

function stopTeamAutoPlay() {
    clearInterval(teamAutoPlayInterval);
}

function resetTeamAutoPlay() {
    stopTeamAutoPlay();
    startTeamAutoPlay();
}

// =============================================
// EFEITOS ESPECIAIS E ANIMAÇÕES
// =============================================
function inicializarAnimacoesSobreNos() {
    // Observador para animar os itens quando entrarem na viewport
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Animar os feature items
    document.querySelectorAll('.feature-item').forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(item);
    });
}

function configurarEventListeners() {
    // Efeito de animação no contato
    if (anim) {
        anim.addEventListener("click", (e) => {
            e.preventDefault();
            smoothScroll('#contato');
            
            setTimeout(() => {
                const contato = document.getElementById("contato");
                if (contato) {
                    contato.style.backgroundColor = 'rgb(57,73,90)';
                    
                    setTimeout(() => {
                        contato.style.backgroundColor = 'rgb(28, 40, 51)';
                    }, 200);
                }
            }, 300);
        });
    }
    
    // Configurar clique nos vídeos placeholder
    document.querySelectorAll('.video-placeholder').forEach(placeholder => {
        placeholder.addEventListener('click', function() {
            const videoContainer = this.closest('.video-container');
            if (videoContainer) {
                // Aqui você pode adicionar lógica para carregar o vídeo real
                console.log('Clicou no vídeo placeholder:', videoContainer.id);
            }
        });
    });
    
    // Configurar clique na seta
    const seta = document.querySelector('.seta');
    if (seta) {
        seta.addEventListener('click', function() {
            smoothScroll('#missao');
        });
    }
}

// =============================================
// AJUSTES DE RESPONSIVIDADE DINÂMICA
// =============================================
function ajustarResponsividade() {
    const isMobile = window.innerWidth <= 768;
    const logoDesktop = document.querySelector('.header-content .logo');
    const heroLogo = document.querySelector('.hero-logo');
    
    // Ajustar visibilidade da logo no header
    if (logoDesktop) {
        if (isMobile) {
            // Em mobile: esconder logo do header
            logoDesktop.style.display = 'none';
        } else {
            // Em desktop: mostrar logo do header
            logoDesktop.style.display = 'flex';
        }
    }
    
    // Ajustar visibilidade do menu hamburguer
    if (menuToggle) {
        if (isMobile) {
            menuToggle.style.display = 'flex';
        } else {
            menuToggle.style.display = 'none';
        }
    }
    
    // Ajustar tamanho da logo no hero
    if (heroLogo) {
        if (isMobile) {
            heroLogo.style.width = '60px';
            heroLogo.style.top = '20px';
            heroLogo.style.left = '20px';
            heroLogo.style.opacity = '0.8';
        } else {
            heroLogo.style.width = '180px';
            heroLogo.style.top = '40px';
            heroLogo.style.left = '70px';
            heroLogo.style.opacity = '1';
        }
    }
}

// Executar ajustes de responsividade ao redimensionar a janela
window.addEventListener('resize', debounce(ajustarResponsividade, 250));
window.addEventListener('load', ajustarResponsividade);

// =============================================
// POLYFILLS E COMPATIBILIDADE
// =============================================
if (typeof window.requestAnimationFrame === 'undefined') {
    window.requestAnimationFrame = function(callback) {
        return setTimeout(callback, 1000 / 60);
    };
}

// =============================================
// FUNÇÕES DE UTILIDADE
// =============================================
function formatarMoeda(valor) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(valor);
}

function isNumerico(valor) {
    return !isNaN(parseFloat(valor)) && isFinite(valor);
}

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

// =============================================
// EVENT LISTENERS PARA MODAL DO WHATSAPP
// =============================================
// Fechar modal ao clicar fora dele
document.addEventListener('click', function(event) {
    const modal = document.getElementById('whatsappModal');
    if (modal && event.target === modal) {
        closeWhatsAppModal();
    }
});

// Fechar modal com tecla ESC
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeWhatsAppModal();
    }
});

// =============================================
// EXPORTAÇÕES PARA USO GLOBAL
// =============================================
window.smoothScroll = smoothScroll;
window.redirect = redirect;
window.calcular = calcular;
window.openWhatsApp = openWhatsApp;
window.closeWhatsAppModal = closeWhatsAppModal;
window.openWhatsAppNumber = openWhatsAppNumber;
window.nextTestimonial = nextTestimonial;
window.prevTestimonial = prevTestimonial;
window.goToTestimonial = goToTestimonial;
window.nextTeamSlide = nextTeamSlide;
window.prevTeamSlide = prevTeamSlide;
window.goToTeamSlide = goToTeamSlide;