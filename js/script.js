document.addEventListener('DOMContentLoaded', () => {
  // Inicializa ícones Lucide
  if (window.lucide) {
    lucide.createIcons();
  }

  const header = document.getElementById('header');
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Efeito de sombra no cabeçalho ao rolar
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Abrir / fechar menu mobile
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ================= DADOS DO PORTFÓLIO (FÁCIL DE TROCAR PELAS FOTOS REAIS) =================
  const WHATSAPP_PRINCIPAL = '5585994207447';

  const projetos = [
    {
      titulo: 'Cozinha Planejada com Ilha Gourmet',
      categoria: 'cozinha',
      categoriaLabel: 'Cozinha',
      imagem: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1000&q=80',
      descricao:
        'Armários superiores e inferiores em MDF de alta resistência, torre quente embutida, iluminação em LED e ferragens com amortecimento suave.'
    },
    {
      titulo: 'Closet Sob Medida com Iluminação Interna',
      categoria: 'dormitorio',
      categoriaLabel: 'Dormitório',
      imagem: 'https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=1000&q=80',
      descricao:
        'Divisórias inteligentes com cabideiros duplos, gaveteiros organizadores, sapateira deslizante e acabamento amadeirado sofisticado.'
    },
    {
      titulo: 'Painel Ripado e Rack Suspenso',
      categoria: 'sala',
      categoriaLabel: 'Sala',
      imagem: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80',
      descricao:
        'Painel ripado do piso ao teto com passagem oculta de fiação, fita de LED quente e rack suspenso minimalista.'
    },
    {
      titulo: 'Dormitório Casal Completo',
      categoria: 'dormitorio',
      categoriaLabel: 'Dormitório',
      imagem: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=80',
      descricao:
        'Guarda-roupa de portas de correr com espelho, cabeceira estofada integrada e mesas de cabeceira suspensas.'
    },
    {
      titulo: 'Cozinha Compacta Funcional',
      categoria: 'cozinha',
      categoriaLabel: 'Cozinha',
      imagem: 'https://images.unsplash.com/photo-1565538810643-b5bdb714032a?auto=format&fit=crop&w=1000&q=80',
      descricao:
        'Aproveitamento máximo de espaço para apartamentos, com nichos para eletros, puxadores perfil e acabamento fácil de limpar.'
    },
    {
      titulo: 'Sala Executiva & Recepção',
      categoria: 'corporativo',
      categoriaLabel: 'Corporativo',
      imagem: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80',
      descricao:
        'Mesa de reunião, armários de arquivo e painel institucional projetados para transmitir credibilidade e organização.'
    }
  ];

  const portfolioGrid = document.getElementById('portfolio-grid');
  const filterButtons = document.querySelectorAll('.filter-btn');

  // Lightbox elementos
  const lightbox = document.getElementById('project-lightbox');
  const lightboxBackdrop = document.getElementById('lightbox-backdrop');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCategory = document.getElementById('lightbox-category');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDescription = document.getElementById('lightbox-description');
  const lightboxWhatsapp = document.getElementById('lightbox-whatsapp');

  function abrirLightbox(projeto) {
    if (!lightbox) return;

    lightboxImg.src = projeto.imagem;
    lightboxImg.alt = projeto.titulo;
    lightboxCategory.textContent = projeto.categoriaLabel;
    lightboxTitle.textContent = projeto.titulo;
    lightboxDescription.textContent = projeto.descricao;

    const mensagem = encodeURIComponent(
      `Olá! Vi o projeto "${projeto.titulo}" no site da MC Móveis Projetados e gostaria de solicitar um orçamento parecido.`
    );
    lightboxWhatsapp.href = `https://wa.me/${WHATSAPP_PRINCIPAL}?text=${mensagem}`;

    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function fecharLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function renderizarProjetos(filtro = 'todos') {
    if (!portfolioGrid) return;

    const filtrados =
      filtro === 'todos'
        ? projetos
        : projetos.filter((item) => item.categoria === filtro);

    portfolioGrid.innerHTML = '';

    filtrados.forEach((projeto) => {
      const card = document.createElement('article');
      card.className = 'project-card';
      card.innerHTML = `
        <img src="${projeto.imagem}" alt="${projeto.titulo}" loading="lazy" />
        <div class="project-overlay">
          <span class="project-badge">${projeto.categoriaLabel}</span>
          <h3>${projeto.titulo}</h3>
          <span class="project-zoom">
            <i data-lucide="maximize-2"></i> Ver detalhes
          </span>
        </div>
      `;

      card.addEventListener('click', () => abrirLightbox(projeto));
      portfolioGrid.appendChild(card);
    });

    if (window.lucide) {
      lucide.createIcons();
    }
  }

  // Eventos nos botões de filtro
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderizarProjetos(btn.dataset.filter);
    });
  });

  // Eventos para fechar lightbox
  if (lightboxClose) lightboxClose.addEventListener('click', fecharLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', fecharLightbox);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && lightbox.classList.contains('open')) {
      fecharLightbox();
    }
  });

  // Renderização inicial
  renderizarProjetos('todos');

  // ================= FORMULÁRIO DE ORÇAMENTO PARA WHATSAPP =================
  const quoteForm = document.getElementById('quote-form');

  if (quoteForm) {
    quoteForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const nome = document.getElementById('client-name').value.trim();
      const localizacao = document.getElementById('client-location').value.trim();
      const ambiente = document.getElementById('project-environment').value;
      const detalhes = document.getElementById('project-details').value.trim();

      if (!nome || !ambiente) {
        return;
      }

      const linhas = [
        'Olá! Vim pelo site da *MC Móveis Projetados* e gostaria de solicitar um orçamento:',
        `*Nome:* ${nome}`
      ];

      if (localizacao) {
        linhas.push(`*Localização:* ${localizacao}`);
      }

      linhas.push(`*Ambiente:* ${ambiente}`);

      if (detalhes) {
        linhas.push(`*Detalhes:* ${detalhes}`);
      }

      const textoCodificado = encodeURIComponent(linhas.join('\n'));
      const urlWhatsApp = `https://wa.me/${WHATSAPP_PRINCIPAL}?text=${textoCodificado}`;

      window.open(urlWhatsApp, '_blank', 'noopener,noreferrer');
    });
  }
});