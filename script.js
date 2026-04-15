const businessConfig = {
  whatsapp: "555180503916", // número atualizado
  city: "Atendimento sob consulta"
};

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('is-open');
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const revealItems = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealItems.forEach((item) => revealObserver.observe(item));

const cityElement = document.getElementById('contact-city');
if (cityElement) {
  cityElement.textContent = `Cidade/região: ${businessConfig.city}`;
}

function buildWhatsAppUrl(message) {
  const number = businessConfig.whatsapp.trim();
  const isPlaceholder = !number || /^(55)?(11)?9{8,}$/.test(number);

  if (isPlaceholder) {
    alert('Antes de usar o WhatsApp, troque o número no arquivo script.js.');
    return null;
  }

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

function openWhatsApp(message) {
  const url = buildWhatsAppUrl(message);
  if (!url) return;
  window.open(url, '_blank');
}

document.querySelectorAll('.btn-whatsapp').forEach((button) => {
  button.addEventListener('click', () => {
    const message = button.dataset.whatsappMessage || 'Olá! Vim pelo site e gostaria de solicitar um orçamento.';
    openWhatsApp(message);
  });
});

const quoteForm = document.getElementById('quoteForm');
if (quoteForm) {
  quoteForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(quoteForm);
    const nome = formData.get('nome')?.toString().trim() || '';
    const servico = formData.get('servico')?.toString().trim() || '';
    const mensagem = formData.get('mensagem')?.toString().trim() || '';

    const text = [
      'Olá! Vim pelo site da LM Serviços Gerais e gostaria de solicitar um orçamento.',
      '',
      `Nome: ${nome}`,
      `Serviço: ${servico}`,
      `Detalhes: ${mensagem || 'Quero mais informações sobre atendimento e valores.'}`
    ].join('\n');

    openWhatsApp(text);
  });
}

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.querySelector('.lightbox__close');

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

if (lightbox && lightboxImage && lightboxCaption) {
  document.querySelectorAll('.gallery-item').forEach((item) => {
    item.addEventListener('click', () => {
      const image = item.dataset.image;
      const caption = item.dataset.caption || '';
      const alt = item.querySelector('img')?.alt || caption;

      lightboxImage.src = image;
      lightboxImage.alt = alt;
      lightboxCaption.textContent = caption;
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  lightboxClose?.addEventListener('click', closeLightbox);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeLightbox();
  });
}
