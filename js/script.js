document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) {
    lucide.createIcons();
  }

  const header = document.getElementById('header');
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    if (!header) return;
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
      titulo: 'Guarda-Roupa Ripado com Espelhos e Puxadores Pretos',
      categoria: 'dormitorio',
      categoriaLabel: 'Dormitório',
      tipo: 'imagem',
      midia: 'img/guarda-roupa.jpeg',
      real: true,
      descricao:
        'Projeto real executado sob medida: guarda-roupa com laterais ripadas amadeiradas, portas centrais em tom escuro com espelhos verticais e puxadores alongados pretos.'
    },
    {
      titulo: 'Guarda-Roupa Ripado com Gavetões e Criado-Mudo',
      categoria: 'dormitorio',
      categoriaLabel: 'Dormitório',
      tipo: 'imagem',
      midia: 'img/guarda-roupa2.jpeg',
      galeria: [
        { src: 'img/guarda-roupa2.jpeg', legenda: 'Guarda-roupa ripado com gavetões' },
        { src: 'img/guarda-roupa-criado-mudo.jpeg', legenda: 'Conjunto no quarto' },
        { src: 'img/criado-mudo.jpeg', legenda: 'Par de criados-mudos' }
      ],
      real: true,
      descricao:
        'Projeto real executado sob medida: guarda-roupa com laterais ripadas, portas claras, puxadores em madeira e gavetões inferiores, acompanhado de criados-mudos brancos com detalhe amadeirado.'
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
  let navegarGaleriaLightbox = null;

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
    navegarGaleriaLightbox = null;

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
      videoEl.style.cssText = 'width:100%;max-width:100%;max-height:460px;object-fit:contain;';
      videoEl.addEventListener('volumechange', () => {
        if (!videoEl.muted || videoEl.volume > 0) {
          videoEl.muted = true;
          videoEl.volume = 0;
        }
      });
      lightboxMediaWrap.appendChild(videoEl);
    } else if (Array.isArray(projeto.galeria) && projeto.galeria.length > 1) {
      let indiceAtual = 0;
      let touchStartX = 0;

      const container = document.createElement('div');
      container.style.cssText =
        'box-sizing:border-box;position:relative;width:100%;max-width:100%;height:100%;min-height:280px;display:flex;flex-direction:column;justify-content:space-between;background:#091322;overflow:hidden;';

      const palco = document.createElement('div');
      palco.style.cssText =
        'box-sizing:border-box;position:relative;flex:1;width:100%;max-width:100%;min-height:220px;overflow:hidden;display:flex;align-items:center;justify-content:center;padding:38px 46px 10px;touch-action:pan-y;';

      const imgEl = document.createElement('img');
      imgEl.src = projeto.galeria[0].src;
      imgEl.alt = projeto.titulo;
      imgEl.style.cssText =
        'box-sizing:border-box;width:100%;max-width:100%;height:100%;max-height:42vh;object-fit:contain;border-radius:6px;';

      const contador = document.createElement('span');
      contador.style.cssText =
        'position:absolute;top:10px;left:10px;z-index:4;padding:4px 10px;border-radius:999px;background:rgba(9,19,34,0.88);color:#e5b83b;font-size:12px;font-weight:700;border:1px solid rgba(229,184,59,0.5);';

      const criarSeta = (simbolo, lado, delta) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.innerHTML = simbolo;
        btn.setAttribute('aria-label', delta < 0 ? 'Foto anterior' : 'Próxima foto');
        btn.style.cssText = `position:absolute;top:50%;${lado}:8px;transform:translateY(-50%);z-index:5;flex-shrink:0;width:36px;height:36px;border-radius:50%;border:1px solid rgba(229,184,59,0.75);background:rgba(9,19,34,0.9);color:#e5b83b;font-size:21px;line-height:1;display:flex;align-items:center;justify-content:center;cursor:pointer;`;
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          atualizarFoto(indiceAtual + delta);
        });
        return btn;
      };

      palco.addEventListener('touchstart', (e) => {
        if (e.touches && e.touches.length === 1) {
          touchStartX = e.touches[0].clientX;
        }
      }, { passive: true });

      palco.addEventListener('touchend', (e) => {
        if (!e.changedTouches || !e.changedTouches.length) return;
        const deltaX = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(deltaX) > 40) {
          atualizarFoto(indiceAtual + (deltaX < 0 ? 1 : -1));
        }
      }, { passive: true });

      const barraInferior = document.createElement('div');
      barraInferior.style.cssText =
        'box-sizing:border-box;width:100%;max-width:100%;display:flex;flex-direction:column;gap:8px;padding:10px 12px;background:rgba(9,19,34,0.96);';

      const thumbs = document.createElement('div');
      thumbs.style.cssText = 'display:flex;gap:8px;overflow-x:auto;padding-bottom:2px;max-width:100%;';

      const dots = document.createElement('div');
      dots.style.cssText = 'display:flex;justify-content:center;gap:6px;';

      const botoesThumb = [];
      const botoesDot = [];

      projeto.galeria.forEach((item, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = item.legenda || `Foto ${idx + 1}`;
        btn.style.cssText =
          'flex-shrink:0;padding:6px 12px;border-radius:6px;border:1px solid rgba(255,255,255,0.25);background:transparent;color:#fff;font-size:12px;font-weight:600;cursor:pointer;white-space:nowrap;';
        btn.addEventListener('click', () => atualizarFoto(idx));
        thumbs.appendChild(btn);
        botoesThumb.push(btn);

        const dot = document.createElement('button');
        dot.type = 'button';
        dot.setAttribute('aria-label', `Ir para foto ${idx + 1}`);
        dot.style.cssText =
          'width:9px;height:9px;border-radius:50%;border:none;padding:0;cursor:pointer;background:rgba(255,255,255,0.35);';
        dot.addEventListener('click', () => atualizarFoto(idx));
        dots.appendChild(dot);
        botoesDot.push(dot);
      });

      function atualizarFoto(novoIndice) {
        const total = projeto.galeria.length;
        indiceAtual = (novoIndice + total) % total;
        imgEl.src = projeto.galeria[indiceAtual].src;
        contador.textContent = `${indiceAtual + 1} / ${total}`;

        botoesThumb.forEach((b, i) => {
          const ativo = i === indiceAtual;
          b.style.borderColor = ativo ? '#e5b83b' : 'rgba(255,255,255,0.25)';
          b.style.background = ativo ? '#e5b83b' : 'transparent';
          b.style.color = ativo ? '#0f1e33' : '#fff';
        });

        botoesDot.forEach((d, i) => {
          const ativo = i === indiceAtual;
          d.style.background = ativo ? '#e5b83b' : 'rgba(255,255,255,0.35)';
          d.style.transform = ativo ? 'scale(1.2)' : 'scale(1)';
        });
      }

      navegarGaleriaLightbox = (delta) => atualizarFoto(indiceAtual + delta);
      atualizarFoto(0);

      palco.appendChild(imgEl);
      palco.appendChild(contador);
      palco.appendChild(criarSeta('&#8249;', 'left', -1));
      palco.appendChild(criarSeta('&#8250;', 'right', 1));

      barraInferior.appendChild(thumbs);
      barraInferior.appendChild(dots);

      container.appendChild(palco);
      container.appendChild(barraInferior);
      lightboxMediaWrap.appendChild(container);
    } else {
      const imgEl = document.createElement('img');
      imgEl.src = projeto.midia;
      imgEl.alt = projeto.titulo;
      imgEl.style.cssText = 'width:100%;max-width:100%;height:100%;max-height:460px;object-fit:contain;';
      lightboxMediaWrap.appendChild(imgEl);
    }

    if (lightboxCategory) {
      lightboxCategory.textContent = projeto.real
        ? `${projeto.categoriaLabel} • Projeto Real`
        : `${projeto.categoriaLabel} • Referência`;
    }
    if (lightboxTitle) {
      lightboxTitle.textContent = projeto.titulo;
    }
    if (lightboxDescription) {
      lightboxDescription.textContent = projeto.descricao;
    }

    if (lightboxWhatsapp) {
      const mensagem = encodeURIComponent(
        `Olá! Vi o projeto "${projeto.titulo}" no site da MC Móveis Projetados e gostaria de solicitar um orçamento parecido.`
      );
      lightboxWhatsapp.href = `https://wa.me/${WHATSAPP_PRINCIPAL}?text=${mensagem}`;
    }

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

    navegarGaleriaLightbox = null;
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

      const extraFotos =
        Array.isArray(projeto.galeria) && projeto.galeria.length > 1
          ? ` (${projeto.galeria.length} fotos)`
          : '';
      const acaoTexto =
        projeto.tipo === 'video' ? 'Ver vídeo ampliado' : `Ver detalhes${extraFotos}`;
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
    if (!lightbox || !lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') {
      fecharLightbox();
    } else if (e.key === 'ArrowLeft' && navegarGaleriaLightbox) {
      navegarGaleriaLightbox(-1);
    } else if (e.key === 'ArrowRight' && navegarGaleriaLightbox) {
      navegarGaleriaLightbox(1);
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