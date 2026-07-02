/* =======================================================
   CONFIGURAÇÃO — troque estes valores pelos dados reais
   ======================================================= */
const CONFIG = {
  nome: "Dr. Marcelo Andrade",
  whatsapp: "5511999999999",          // DDI+DDD+número, só dígitos
  mensagemPadrao: "Olá! Gostaria de agendar uma consulta para meu pet.",
  endereco: "Rua das Acácias, 120 — Centro",
  crmv: "CRMV-SP 00000",
  telefoneExibicao: "(00) 00000-0000"
};

// Monta o link de WhatsApp e aplica em todos os botões marcados
const waUrl = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.mensagemPadrao)}`;
document.querySelectorAll('.wa-link').forEach(el => el.setAttribute('href', waUrl));
document.getElementById('brandName').textContent = CONFIG.nome;
document.getElementById('footerWa').textContent = `WhatsApp: ${CONFIG.telefoneExibicao}`;
document.getElementById('year').textContent = new Date().getFullYear();

// Header com fundo ao rolar
const header = document.getElementById('siteHeader');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
});

// Menu mobile
const navToggle = document.getElementById('navToggle');
const mobileNav = document.getElementById('mobileNav');
const mobileClose = document.getElementById('mobileClose');
navToggle.addEventListener('click', () => mobileNav.classList.add('open'));
mobileClose.addEventListener('click', () => mobileNav.classList.remove('open'));
mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileNav.classList.remove('open')));

// FAQ accordion
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

// Reveal on scroll + pulse divider trigger
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('in-view');
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal, .pulse-divider').forEach(el => revealObserver.observe(el));