document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) {
    lucide.createIcons();
  }

  const header = document.getElementById('header');
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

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

  const WHATSAPP_PRINCIPAL = '5585994207447';

  const projetos = [
    {
      titulo: 'Cozinha Planejada, Passa-Prato e Cristaleira',
      categoria: 'cozinha',
      categoriaLabel: 'Cozinha',
      tipo: 'video',
      midia: 'video/cozinha-passa-prato-cristaleira.mp4',
      real: true,
      descricao:
        'Projeto real executado sob medida: cozinha completa com armários superiores amadeirados, inferiores com nicho aberto, bancada com cooktop e pia, torre/cristaleira em vidro e moldura do passa-prato.'
    },
    {
      titulo: 'Cozinha Planejada Completa em "L"',
      categoria: 'cozinha',
      categoriaLabel: 'Cozinha',
      tipo: 'video',
      midia: 'video/cozinha-completa.mp4',
      real: true,
      descricao:
        'Projeto real executado sob medida: cozinha completa em "L" com bancada em pedra de marmória em tom amadeirado, balcão de pia, gavetões, nichos abertos, espaço para cooktop e armários superiores até o teto.'
    },
    {
      titulo: 'Dormitório planejado em MDF',
      categoria: 'dormitorio',
      categoriaLabel: 'Dormitório',
      tipo: 'video',
      midia: 'video/dormitorio-madeira.mp4',
      real: true,
      descricao:
        'Dormitório planejado em MDF: cabeceiras em madeira com painel claro, criado-mudo suspenso central, bancada/módulo suspenso e prateleira superior (camas não incluídas na marcenaria).'
    },
    {
      titulo: 'Cristaleira em Vidro e Balcão Buffet Sob Medida',
      categoria: 'sala',
      categoriaLabel: 'Sala',
      tipo: 'video',
      midia: 'video/cristaleira-balcao.mp4',
      real: true,
      descricao:
        'Projeto real executado sob medida: cristaleira vertical com portas altas em vidro fumê/reflecta e perfis metálicos, integrada a balcão buffet com 4 portas, 4 gavetas e puxadores perfil.'
    },
    {
      titulo: 'Cozinha em "L" — Armários Superiores, Inferiores e Bancada',
      categoria: 'cozinha',
      categoriaLabel: 'Cozinha',
      tipo: 'imagem',
      midia: 'img/cozinha-armarios-01.jpeg',
      real: true,
      descricao:
        'Registro de execução real: armários superiores com nichos abertos, balcão inferior com gavetões e bancada em pedra de marmória em tom amadeirado com cooktop e forno embutido.'
    },
    {
      titulo: 'Cozinha em "L" — Torre da Geladeira e Modulação',
      categoria: 'cozinha',
      categoriaLabel: 'Cozinha',
      tipo: 'imagem',
      midia: 'img/cozinha-armarios-02.jpeg',
      real: true,
      descricao:
        'Registro de execução real: armários aéreos até o teto integrados à geladeira, nicho de canto, cuba com torneira gourmet e acabamento planejado.'
    },
    {
      titulo: 'Closet Sob Medida com Iluminação Interna',
      categoria: 'dormitorio',
      categoriaLabel: 'Dormitório',
      tipo: 'imagem',
      midia: 'https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=1000&q=80',
      real: false,
      descricao:
        'Referência de projeto: divisórias inteligentes com cabideiros duplos, gaveteiros organizadores, sapateira deslizante e acabamento amadeirado.'
    },
    {
      titulo: 'Painel Ripado e Rack Suspenso',
      categoria: 'sala',
      categoriaLabel: 'Sala',
      tipo: 'imagem',
      midia: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80',
      real: false,
      descricao:
        'Referência de projeto: painel ripado do piso ao teto com passagem oculta de fiação, fita de LED quente e rack suspenso minimalista.'
    },
    {
      titulo: 'Sala Executiva & Recepção',
      categoria: 'corporativo',
      categoriaLabel: 'Corporativo',
      tipo: 'imagem',
      midia: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80',
      real: false,
      descricao:
        'Referência de projeto: mesa de reunião, armários de arquivo e painel institucional projetados para transmitir organização.'
    }
  ];

  const portfolioGrid = document.getElementById('portfolio-grid');
  const filterButtons = document.querySelectorAll('.filter-btn');

  const lightbox = document.getElementById('project-lightbox');
  const lightboxBackdrop = document.getElementById('lightbox-backdrop');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxMediaWrap = document.getElementById('lightbox-media-wrap');
  const lightboxCategory = document.getElementById('lightbox-category');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDescription = document.getElementById('lightbox-description');
  const lightboxWhatsapp = document.getElementById('lightbox-whatsapp');

  let videoObserver = null;

  function configurarVideosVisiveis() {
    if (videoObserver) {
      videoObserver.disconnect();
    }

    const videos = portfolioGrid ? portfolioGrid.querySelectorAll('video') : [];
    if (!videos.length) return;

    if (!('IntersectionObserver' in window)) {
      videos.forEach((v) => {
        v.preload = 'metadata';
        v.play().catch(() => {});
      });
      return;
    }

    videoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (entry.isIntersecting) {
            if (video.preload === 'none') {
              video.preload = 'metadata';
            }
            video.muted = true;
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { rootMargin: '120px 0px', threshold: 0.15 }
    );

    videos.forEach((video) => videoObserver.observe(video));
  }

  function abrirLightbox(projeto) {
    if (!lightbox || !lightboxMediaWrap) return;

    lightboxMediaWrap.innerHTML = '';

    if (projeto.tipo === 'video') {
      const videoEl = document.createElement('video');
      videoEl.src = projeto.midia;
      videoEl.muted = true;
      videoEl.defaultMuted = true;
      videoEl.loop = true;
      videoEl.autoplay = true;
      videoEl.playsInline = true;
      videoEl.controls = true;
      videoEl.setAttribute('muted', '');
      videoEl.setAttribute('playsinline', '');
      videoEl.addEventListener('volumechange', () => {
        if (!videoEl.muted || videoEl.volume > 0) {
          videoEl.muted = true;
          videoEl.volume = 0;
        }
      });
      lightboxMediaWrap.appendChild(videoEl);
    } else {
      const imgEl = document.createElement('img');
      imgEl.src = projeto.midia;
      imgEl.alt = projeto.titulo;
      lightboxMediaWrap.appendChild(imgEl);
    }

    lightboxCategory.textContent = projeto.real
      ? `${projeto.categoriaLabel} • Projeto Real`
      : `${projeto.categoriaLabel} • Referência`;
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

    const activeVideo = lightboxMediaWrap ? lightboxMediaWrap.querySelector('video') : null;
    if (activeVideo) {
      activeVideo.pause();
    }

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

      const midiaHtml =
        projeto.tipo === 'video'
          ? `<video src="${projeto.midia}" muted loop playsinline preload="none"></video>`
          : `<img src="${projeto.midia}" alt="${projeto.titulo}" loading="lazy" />`;

      const seloHtml = projeto.real
        ? `<span class="project-badge project-badge-real">Projeto Real</span>`
        : `<span class="project-badge project-badge-ref">Referência</span>`;

      const acaoTexto = projeto.tipo === 'video' ? 'Ver vídeo ampliado' : 'Ver detalhes';
      const acaoIcone = projeto.tipo === 'video' ? 'play-circle' : 'maximize-2';

      card.innerHTML = `
        ${midiaHtml}
        <div class="project-overlay">
          <div class="project-badges">
            <span class="project-badge">${projeto.categoriaLabel}</span>
            ${seloHtml}
          </div>
          <h3>${projeto.titulo}</h3>
          <span class="project-zoom">
            <i data-lucide="${acaoIcone}"></i> ${acaoTexto}
          </span>
        </div>
      `;

      card.addEventListener('click', () => abrirLightbox(projeto));
      portfolioGrid.appendChild(card);
    });

    if (window.lucide) {
      lucide.createIcons();
    }

    configurarVideosVisiveis();
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderizarProjetos(btn.dataset.filter);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', fecharLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', fecharLightbox);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && lightbox.classList.contains('open')) {
      fecharLightbox();
    }
  });

  renderizarProjetos('todos');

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