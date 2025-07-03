document.addEventListener('DOMContentLoaded', function() {
  
  // ==================== NETTOYAGE INITIAL ====================
  // Nettoyer tous les styles breathing au chargement pour garantir l'état par défaut
  setTimeout(() => {
    if (typeof cleanBreathingStyles === 'function') {
      cleanBreathingStyles();
    }
  }, 100);
  
  // ==================== SCAN BUTTON RIPPLE ANIMATION ====================
  
  const scanBtnContainer = document.querySelector('.scan-btn-container');
  const rippleAnimation = document.querySelector('.ripple-animation');
  
  // Intersection Observer to trigger animation when button comes into view
  const highlightObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && rippleAnimation) {
        // Show the ripple animation
        rippleAnimation.classList.add('active');
        // Add highlighted class to button for enhanced styling
        const scanBtn = entry.target.querySelector('.scan-btn');
        if (scanBtn) {
          scanBtn.classList.add('highlighted');
        }
      }
    });
  }, {
    threshold: 0.1, // Trigger when 10% of button is visible
    rootMargin: '0px 0px -50px 0px' // Trigger earlier
  });
  
  // Start observing the scan button container
  if (scanBtnContainer) {
    highlightObserver.observe(scanBtnContainer);
    // Exposer l'observer globalement pour pouvoir l'arrêter plus tard
    window.highlightObserver = highlightObserver;
    window.rippleAnimation = rippleAnimation;
  }
  
  function handleNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    if (window.scrollY > 100) {
      navbar.style.background = 'rgba(15, 15, 35, 0.98)';
      navbar.style.borderBottom = '1px solid #3b82f6';
    } else {
      navbar.style.background = 'rgba(15, 15, 35, 0.95)';
      navbar.style.borderBottom = '1px solid #27272a';
    }
  }

  // ==================== STATS ANIMATION ON SCROLL ==================== 
  function initStatsAnimation() {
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

    document.querySelectorAll('.intro-stat').forEach(stat => {
      stat.style.opacity = '0';
      stat.style.transform = 'translateY(20px)';
      stat.style.transition = 'all 0.6s ease';
      observer.observe(stat);
    });
  }

  // ==================== SMOOTH SCROLLING ==================== 
  function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  }

  // ==================== GRID ILLUMINATION EFFECT ==================== 
  function initGridIllumination() {
    const gridGlow = document.querySelector('.hero-grid-glow');
    const heroSection = document.querySelector('.hero-section');
    
    if (!gridGlow || !heroSection) return;
    
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    let isInHero = false;
    
    heroSection.addEventListener('mouseenter', () => {
      isInHero = true;
      gridGlow.style.opacity = '1';
    });
    
    heroSection.addEventListener('mouseleave', () => {
      isInHero = false;
      gridGlow.style.opacity = '0';
    });
    
    heroSection.addEventListener('mousemove', (e) => {
      if (isInHero) {
        const rect = heroSection.getBoundingClientRect();
        mouseX = ((e.clientX - rect.left) / rect.width) * 100;
        mouseY = ((e.clientY - rect.top) / rect.height) * 100;
      }
    });
    
    function updateGridIllumination() {
      if (isInHero) {
        targetX += (mouseX - targetX) * 0.1;
        targetY += (mouseY - targetY) * 0.1;
        
        gridGlow.style.mask = `radial-gradient(300px circle at ${targetX}% ${targetY}%, white 0%, transparent 100%)`;
        gridGlow.style.webkitMask = `radial-gradient(300px circle at ${targetX}% ${targetY}%, white 0%, transparent 100%)`;
      }
      
      requestAnimationFrame(updateGridIllumination);
    }
    
    updateGridIllumination();
  }

  // ==================== TERMINAL ANIMATION MANAGEMENT ==================== 
  function initTerminalAnimation() {
    const commands = [
      {
        element: document.querySelector('.typing-animation'),
        text: 'docker pull networkmanager/app:latest',
        speed: 50
      },
      {
        element: document.querySelector('.typing-animation-2'),
        text: 'docker run -d --name networkmanager -p 8080:8080 networkmanager/app:latest',
        speed: 40
      },
      {
        element: document.querySelector('.typing-animation-3'),
        text: 'docker logs networkmanager',
        speed: 60
      }
    ];

    function typeText(command, index) {
      const { element, text, speed } = command;
      if (!element) return;

      // Créer un élément temporaire pour mesurer la largeur
      const measurer = document.createElement('span');
      measurer.style.visibility = 'hidden';
      measurer.style.position = 'absolute';
      measurer.style.whiteSpace = 'nowrap';
      measurer.style.font = window.getComputedStyle(element).font;
      document.body.appendChild(measurer);

      let i = 0;
      element.textContent = '';
      element.style.width = '0px';
      
      const timer = setInterval(() => {
        if (i < text.length) {
          element.textContent = text.substring(0, i + 1);
          
          // Mesurer la largeur réelle du texte
          measurer.textContent = element.textContent;
          element.style.width = measurer.offsetWidth + 'px';
          
          i++;
        } else {
          clearInterval(timer);
          document.body.removeChild(measurer);
          
          // Passer à la commande suivante IMMÉDIATEMENT
          if (index < commands.length - 1) {
            element.style.borderRight = 'none';
            commands[index + 1].element.classList.add('active');
            // Démarrer immédiatement la prochaine commande
            setTimeout(() => typeText(commands[index + 1], index + 1), 100);
          } else {
            // Dernière commande - garder le curseur qui clignote
            element.classList.add('finished');
          }
        }
      }, speed);
    }

    // Démarrer l'animation après un petit délai
    setTimeout(() => {
      typeText(commands[0], 0);
    }, 500);
  }

  // ==================== TOOLTIP POSITIONING ==================== 
  function initTooltipPositioning() {
    const commandHovers = document.querySelectorAll('.command-hover');
    
    commandHovers.forEach(hover => {
      const explanation = hover.querySelector('.command-explanation');
      if (!explanation) return;
      
      hover.addEventListener('mouseenter', (e) => {
        const rect = hover.getBoundingClientRect();
        const tooltipWidth = 350; // max-width du tooltip
        
        // Position horizontale centrée sur l'élément
        let left = rect.left + (rect.width / 2) - (tooltipWidth / 2);
        
        // Vérifier les limites de l'écran
        if (left < 10) left = 10;
        if (left + tooltipWidth > window.innerWidth - 10) {
          left = window.innerWidth - tooltipWidth - 10;
        }
        
        // Position verticale sous l'élément
        const top = rect.bottom + 15;
        
        explanation.style.left = `${left}px`;
        explanation.style.top = `${top}px`;
      });
    });
  }

  // ==================== DASHBOARD MOCKUP ANIMATIONS ==================== 
  function initDashboardAnimations() {
    // Animation des nœuds réseau
    const nodes = document.querySelectorAll('.mockup-node');
    nodes.forEach((node, index) => {
      setInterval(() => {
        node.style.boxShadow = '0 0 15px rgba(96, 165, 250, 0.8)';
        setTimeout(() => {
          node.style.boxShadow = '0 0 8px rgba(96, 165, 250, 0.4)';
        }, 1000);
      }, 3000 + (index * 500));
    });

    // Animation des barres du graphique
    const bars = document.querySelectorAll('.mockup-bar');
    bars.forEach((bar, index) => {
      bar.addEventListener('mouseenter', () => {
        bar.style.filter = 'brightness(1.2)';
        bar.style.transform = 'scaleY(1.05)';
      });
      
      bar.addEventListener('mouseleave', () => {
        bar.style.filter = 'brightness(1)';
        bar.style.transform = 'scaleY(1)';
      });
    });
  }

  // ==================== GRIDSTACK DEMO SIMULATION ==================== 
  function initGridStackDemo() {
    initDragAndDrop();
    // Plus de widgets de démonstration automatiques
  }

  function createDemoWidgets() {
    const grid = document.querySelector('.dashboard-grid');
    if (!grid) return;

    // Attendre que la grille soit prête
    setTimeout(() => {
      // Widget Logs système en haut à gauche
      const logsWidget = document.createElement('div');
      logsWidget.className = 'dropped-widget';
      logsWidget.dataset.widgetType = 'logs';
      logsWidget.innerHTML = getWidgetContent('logs');
      logsWidget.style.left = '20px';
      logsWidget.style.top = '20px';
      logsWidget.style.width = '280px';
      logsWidget.style.height = '240px';
      logsWidget.style.transition = 'none';
      grid.appendChild(logsWidget);
      makeWidgetDraggable(logsWidget);
      makeWidgetResizable(logsWidget);
      logsWidget.classList.add('widget-appear');

      // Widget Cartographie réseau au centre
      const networkWidget = document.createElement('div');
      networkWidget.className = 'dropped-widget';
      networkWidget.dataset.widgetType = 'network';
      networkWidget.innerHTML = getWidgetContent('network');
      networkWidget.style.left = '320px'; // 280 + 20 (espacement) + 20 (padding)
      networkWidget.style.top = '20px';
      networkWidget.style.width = '280px';
      networkWidget.style.height = '240px';
      networkWidget.style.transition = 'none';
      grid.appendChild(networkWidget);
      makeWidgetDraggable(networkWidget);
      makeWidgetResizable(networkWidget);
      networkWidget.classList.add('widget-appear');

      // Widget Statistiques trafic en bas au centre
      const statsWidget = document.createElement('div');
      statsWidget.className = 'dropped-widget';
      statsWidget.dataset.widgetType = 'stats';
      statsWidget.innerHTML = getWidgetContent('stats');
      statsWidget.style.left = '320px';
      statsWidget.style.top = '280px'; // 240 + 20 (espacement) + 20 (padding)
      statsWidget.style.width = '360px'; // Plus large pour le graphique
      statsWidget.style.height = '260px'; // Plus haut pour les métriques
      statsWidget.style.transition = 'none';
      grid.appendChild(statsWidget);
      makeWidgetDraggable(statsWidget);
      makeWidgetResizable(statsWidget);
      statsWidget.classList.add('widget-appear');
    }, 100);
  }

  function initDragAndDrop() {
    const dashboardGrid = document.querySelector('.dashboard-grid');
    const widgetCards = document.querySelectorAll('.widget-card');
    
    // Créer l'élément d'aperçu de placement
    createPlacementPreview();
    
    // Configuration du drag pour chaque carte
    widgetCards.forEach(card => {
      card.addEventListener('dragstart', handleDragStart);
      card.addEventListener('dragend', handleDragEnd);
    });
    
    // Configuration du drop pour la grille
    dashboardGrid.addEventListener('dragover', handleDragOver);
    dashboardGrid.addEventListener('drop', handleDrop);
    dashboardGrid.addEventListener('dragenter', handleDragEnter);
    dashboardGrid.addEventListener('dragleave', handleDragLeave);
  }

  function createPlacementPreview() {
    if (document.getElementById('widget-placement-preview')) return;
    
    const preview = document.createElement('div');
    preview.className = 'widget-placement-preview';
    preview.id = 'widget-placement-preview';
    
    // Ajouter l'aperçu directement dans le dashboard grid
    const dashboardGrid = document.querySelector('.dashboard-grid');
    if (dashboardGrid) {
      dashboardGrid.appendChild(preview);
    }
  }

  function updatePlacementPreview(e, widgetType) {
    const preview = document.getElementById('widget-placement-preview');
    const dashboardGrid = document.querySelector('.dashboard-grid');
    
    if (!preview || !dashboardGrid) return;
    
    const rect = dashboardGrid.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Obtenir les dimensions du widget selon le type
    const dimensions = getWidgetDimensions(widgetType);
    
    // Calculer la position de placement en tenant compte du centrage
    let placementX = x - (dimensions.width / 2);
    let placementY = y - (dimensions.height / 2);
    
    // Aligner sur la grille
    const snappedPosition = snapPositionToGrid(placementX, placementY);
    
    // Trouver une position libre
    const freePosition = findFreePosition(snappedPosition.x, snappedPosition.y, dimensions.width, dimensions.height, dashboardGrid);
    
    // Stocker la position pour le drop
    window.previewPosition = freePosition;
    window.previewDimensions = dimensions;
    
    // Positionner le preview relativement au grid (le preview est maintenant enfant du grid)
    preview.style.left = freePosition.x + 'px';
    preview.style.top = freePosition.y + 'px';
    preview.style.width = dimensions.width + 'px';
    preview.style.height = dimensions.height + 'px';
    preview.classList.add('visible');
  }

  function hidePlacementPreview() {
    const preview = document.getElementById('widget-placement-preview');
    if (preview) {
      preview.classList.remove('visible');
    }
  }

  function getWidgetDimensions(widgetType) {
    // Dimensions par défaut et spécifiques selon le type
    const dimensions = {
      network: { width: 280, height: 240 },
      stats: { width: 360, height: 260 },
      security: { width: 280, height: 240 },
      logs: { width: 280, height: 240 }
    };
    
    return dimensions[widgetType] || { width: 280, height: 240 };
  }

  function handleDragStart(e) {
    const card = e.target;
    const widgetType = card.dataset.widgetType;
    
    // Stocker les données du widget
    e.dataTransfer.setData('text/plain', widgetType);
    e.dataTransfer.effectAllowed = 'copy';
    
    // Stocker le type de widget pour les autres handlers
    window.currentDragWidgetType = widgetType;
    
    // Effet visuel pendant le drag
    card.style.opacity = '0.5';
    card.style.transform = 'scale(0.9)';
    
    // Afficher la grille de placement
    const dashboardGrid = document.querySelector('.dashboard-grid');
    dashboardGrid.classList.add('drag-active');
  }

  function handleDragEnd(e) {
    const card = e.target;
    
    // Restaurer l'apparence de la carte
    card.style.opacity = '1';
    card.style.transform = 'scale(1)';
    
    // Masquer la grille de placement et l'aperçu
    const dashboardGrid = document.querySelector('.dashboard-grid');
    dashboardGrid.classList.remove('drag-active', 'drag-over');
    hidePlacementPreview();
    
    // Nettoyer les variables globales
    window.currentDragWidgetType = null;
    window.previewPosition = null;
    window.previewDimensions = null;
  }

  function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
    
    // Mettre à jour l'aperçu de placement
    if (window.currentDragWidgetType) {
      updatePlacementPreview(e, window.currentDragWidgetType);
    }
  }

  function handleDragEnter(e) {
    e.preventDefault();
    const dashboardGrid = document.querySelector('.dashboard-grid');
    dashboardGrid.classList.add('drag-over');
  }

  function handleDragLeave(e) {
    // Vérifier si on quitte vraiment la grille
    if (!e.currentTarget.contains(e.relatedTarget)) {
      const dashboardGrid = document.querySelector('.dashboard-grid');
      dashboardGrid.classList.remove('drag-over');
      hidePlacementPreview();
    }
  }

  function handleDrop(e) {
    e.preventDefault();
    
    const widgetType = e.dataTransfer.getData('text/plain');
    const dashboardGrid = document.querySelector('.dashboard-grid');
    
    // Utiliser la position calculée par l'aperçu si disponible
    let x, y;
    if (window.previewPosition) {
      x = window.previewPosition.x;
      y = window.previewPosition.y;
    } else {
      // Fallback : calculer la position relative dans la grille
      const rect = dashboardGrid.getBoundingClientRect();
      x = e.clientX - rect.left - 140; // Centrer le widget sur le curseur
      y = e.clientY - rect.top - 120;
    }
    
    // Créer le widget à la position de drop
    createWidget(widgetType, x, y, dashboardGrid);
    
    // Nettoyer les classes CSS et variables
    dashboardGrid.classList.remove('drag-active', 'drag-over');
    hidePlacementPreview();
    window.previewPosition = null;
    window.previewDimensions = null;
  }

  function createWidget(type, x, y, container) {
    const widget = document.createElement('div');
    widget.className = 'dropped-widget';
    widget.dataset.widgetType = type;
    
    // Obtenir les dimensions selon le type
    const dimensions = getWidgetDimensions(type);
    
    // Aligner la position initiale sur la grille
    const snappedPosition = snapPositionToGrid(x, y);
    
    // Trouver une position libre en partant de la position alignée
    const position = findFreePosition(snappedPosition.x, snappedPosition.y, dimensions.width, dimensions.height, container);
    
    // Positionner le widget sur la grille
    const finalPosition = snapPositionToGrid(position.x, position.y);
    widget.style.left = finalPosition.x + 'px';
    widget.style.top = finalPosition.y + 'px';
    widget.style.width = dimensions.width + 'px';
    widget.style.height = dimensions.height + 'px';
    
    // Contenu du widget selon le type
    widget.innerHTML = getWidgetContent(type);
    
    // Ajouter à la grille
    container.appendChild(widget);
    
    // Animation d'apparition
    setTimeout(() => {
      widget.classList.add('widget-appear');
      // Désactiver les transitions après l'apparition pour éviter la lourdeur
      setTimeout(() => {
        widget.style.transition = 'none';
      }, 300);
    }, 10);
    
    // Rendre le widget draggable et resizable
    makeWidgetDraggable(widget);
    makeWidgetResizable(widget);
  }

  function getWidgetContent(type) {
    const configs = {
      network: {
        title: 'Cartographie Réseau',
        color: '#60a5fa',
        content: `
          <div class="widget-header" style="border-left: 3px solid #60a5fa">
            <span class="widget-title">Cartographie Réseau</span>
            <button class="widget-close" onclick="removeWidget(this)">×</button>
          </div>
          <div class="widget-content">
            <div class="network-widget">
              <div class="network-stats">
                <div class="stat-item">
                  <span class="stat-value">24</span>
                  <span class="stat-label">Appareils</span>
                </div>
                <div class="stat-item">
                  <span class="stat-value">3</span>
                  <span class="stat-label">Réseaux</span>
                </div>
              </div>
              <div class="network-topology">
                <div class="topology-node router">
                  <div class="node-label">Router</div>
                </div>
                <div class="topology-connection"></div>
                <div class="topology-node switch">
                  <div class="node-label">Switch</div>
                </div>
                <div class="topology-devices">
                  <div class="device-dot"></div>
                  <div class="device-dot"></div>
                  <div class="device-dot"></div>
                  <div class="device-dot active"></div>
                </div>
              </div>
            </div>
          </div>
        `
      },
      stats: {
        title: 'Statistiques Trafic',
        color: '#34d399',
        content: `
          <div class="widget-header" style="border-left: 3px solid #34d399">
            <span class="widget-title">Statistiques Trafic</span>
            <button class="widget-close" onclick="removeWidget(this)">×</button>
          </div>
          <div class="widget-content">
            <div class="stats-widget">
              <div class="stats-chart">
                <div class="chart-bar" style="height: 60%"></div>
                <div class="chart-bar" style="height: 85%"></div>
                <div class="chart-bar" style="height: 45%"></div>
                <div class="chart-bar" style="height: 70%"></div>
                <div class="chart-bar" style="height: 90%"></div>
                <div class="chart-bar" style="height: 55%"></div>
              </div>
              <div class="stats-metrics">
                <div class="metric">
                  <span class="metric-label">Download</span>
                  <span class="metric-value">125.4 MB/s</span>
                </div>
                <div class="metric">
                  <span class="metric-label">Upload</span>
                  <span class="metric-value">48.7 MB/s</span>
                </div>
              </div>
            </div>
          </div>
        `
      },
      security: {
        title: 'Alertes Sécurité',
        color: '#f59e0b',
        content: `
          <div class="widget-header" style="border-left: 3px solid #f59e0b">
            <span class="widget-title">Alertes Sécurité</span>
            <button class="widget-close" onclick="removeWidget(this)">×</button>
          </div>
          <div class="widget-content">
            <div class="security-widget">
              <div class="security-status">
                <div class="status-indicator safe">
                  <div class="status-dot"></div>
                  <span>Réseau Sécurisé</span>
                </div>
              </div>
              <div class="security-alerts">
                <div class="alert-item low">
                  <div class="alert-dot"></div>
                  <span>Tentative connexion SSH</span>
                  <span class="alert-time">12:45</span>
                </div>
                <div class="alert-item medium">
                  <div class="alert-dot"></div>
                  <span>Scan de ports détecté</span>
                  <span class="alert-time">11:32</span>
                </div>
              </div>
            </div>
          </div>
        `
      },
      logs: {
        title: 'Logs Système',
        color: '#8b5cf6',
        content: `
          <div class="widget-header" style="border-left: 3px solid #8b5cf6">
            <span class="widget-title">Logs Système</span>
            <button class="widget-close" onclick="removeWidget(this)">×</button>
          </div>
          <div class="widget-content">
            <div class="logs-widget">
              <div class="logs-filter">
                <span class="filter-btn active">All</span>
                <span class="filter-btn">Error</span>
                <span class="filter-btn">Warning</span>
              </div>
              <div class="logs-list">
                <div class="log-entry info">
                  <span class="log-time">14:32:15</span>
                  <span class="log-message">Interface eth0 up</span>
                </div>
                <div class="log-entry warning">
                  <span class="log-time">14:31:42</span>
                  <span class="log-message">High CPU usage detected</span>
                </div>
                <div class="log-entry info">
                  <span class="log-time">14:30:18</span>
                  <span class="log-message">Backup completed</span>
                </div>
              </div>
            </div>
          </div>
        `
      }
    };
    
    return configs[type].content;
  }

  // Constantes pour la grille magnétique
  const GRID_SIZE = 20; // Grille plus fine pour permettre les espaces
  const GRID_PADDING = 20;

  // Fonction pour aligner sur la grille
  function snapToGrid(value) {
    return Math.round(value / GRID_SIZE) * GRID_SIZE;
  }

  // Fonction pour aligner les coordonnées sur la grille en tenant compte du padding
  function snapPositionToGrid(x, y) {
    // Ajuster pour le padding du container
    const adjustedX = x - GRID_PADDING;
    const adjustedY = y - GRID_PADDING;
    
    // Aligner sur la grille
    const snappedX = snapToGrid(adjustedX);
    const snappedY = snapToGrid(adjustedY);
    
    // Remettre le padding
    return {
      x: snappedX + GRID_PADDING,
      y: snappedY + GRID_PADDING
    };
  }

  // Fonction pour aligner les dimensions sur la grille
  function snapDimensionsToGrid(width, height) {
    // Aligner les dimensions sur la grille en respectant les minimums
    const snappedWidth = Math.max(280, snapToGrid(width));
    const snappedHeight = Math.max(240, snapToGrid(height));
    
    return {
      width: snappedWidth,
      height: snappedHeight
    };
  }

  function makeWidgetDraggable(widget) {
    let isDragging = false;
    let offsetX, offsetY;
    
    const header = widget.querySelector('.widget-header');
    
    header.addEventListener('mousedown', (e) => {
      isDragging = true;
      
      const rect = widget.getBoundingClientRect();
      
      // Calculer l'offset depuis le point de clic
      offsetX = e.clientX - rect.left;
      offsetY = e.clientY - rect.top;
      
      widget.style.zIndex = '1000';
      widget.classList.add('dragging');
      
      // Empêcher la sélection de texte
      document.body.style.userSelect = 'none';
      
      e.preventDefault();
    });
    
    document.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      
      const containerRect = widget.parentElement.getBoundingClientRect();
      
      // Position du curseur relative au container (suivi direct)
      let newX = e.clientX - containerRect.left - offsetX;
      let newY = e.clientY - containerRect.top - offsetY;
      
      // Obtenir les dimensions actuelles du widget
      const widgetWidth = parseFloat(widget.style.width) || 280;
      const widgetHeight = parseFloat(widget.style.height) || 240;
      
      // Contraintes pour rester dans la grille (en tenant compte du padding)
      const containerWidth = containerRect.width - (GRID_PADDING * 2);
      const containerHeight = containerRect.height - (GRID_PADDING * 2);
      
      newX = Math.max(GRID_PADDING, Math.min(newX, containerWidth - widgetWidth + GRID_PADDING));
      newY = Math.max(GRID_PADDING, Math.min(newY, containerHeight - widgetHeight + GRID_PADDING));
      
      // Appliquer la position immédiatement (suivi fluide)
      widget.style.left = newX + 'px';
      widget.style.top = newY + 'px';
      
      // Vérifier les collisions immédiatement
      handleWidgetCollisions(widget, newX, newY, widgetWidth, widgetHeight);
    });
    
    document.addEventListener('mouseup', () => {
      if (!isDragging) return;
      
      isDragging = false;
      
      // Aligner sur la grille lors du relâchement (immédiatement)
      const currentLeft = parseFloat(widget.style.left) || 0;
      const currentTop = parseFloat(widget.style.top) || 0;
      
      const snappedPosition = snapPositionToGrid(currentLeft, currentTop);
      
      // Appliquer immédiatement sans transition
      widget.style.left = snappedPosition.x + 'px';
      widget.style.top = snappedPosition.y + 'px';
      
      widget.style.zIndex = 'auto';
      widget.classList.remove('dragging');
      document.body.style.userSelect = '';
    });
  }

  function findFreePosition(preferredX, preferredY, width, height, container) {
    const containerRect = container.getBoundingClientRect();
    
    // Contraintes de base en tenant compte du padding
    const containerWidth = containerRect.width - (GRID_PADDING * 2);
    const containerHeight = containerRect.height - (GRID_PADDING * 2);
    
    preferredX = Math.max(GRID_PADDING, Math.min(preferredX, containerWidth - width + GRID_PADDING));
    preferredY = Math.max(GRID_PADDING, Math.min(preferredY, containerHeight - height + GRID_PADDING));
    
    // Vérifier si la position préférée est libre
    if (!hasCollisionWithWidgets(preferredX, preferredY, width, height, container, [])) {
      return { x: preferredX, y: preferredY };
    }
    
    // Recherche méthodique par ligne et colonne (plus prévisible)
    for (let y = GRID_PADDING; y <= containerHeight - height + GRID_PADDING; y += GRID_SIZE) {
      for (let x = GRID_PADDING; x <= containerWidth - width + GRID_PADDING; x += GRID_SIZE) {
        const snappedPos = snapPositionToGrid(x, y);
        
        if (snappedPos.x >= GRID_PADDING && snappedPos.y >= GRID_PADDING && 
            snappedPos.x + width <= containerWidth + GRID_PADDING && 
            snappedPos.y + height <= containerHeight + GRID_PADDING) {
          if (!hasCollisionWithWidgets(snappedPos.x, snappedPos.y, width, height, container, [])) {
            return { x: snappedPos.x, y: snappedPos.y };
          }
        }
      }
    }
    
    // Si aucune position libre trouvée, chercher en spirale autour de la position préférée
    const step = GRID_SIZE;
    for (let radius = step; radius < 400; radius += step) {
      for (let angle = 0; angle < 360; angle += 45) {
        const radian = (angle * Math.PI) / 180;
        const x = preferredX + Math.cos(radian) * radius;
        const y = preferredY + Math.sin(radian) * radius;
        
        const snappedPos = snapPositionToGrid(x, y);
        
        if (snappedPos.x >= GRID_PADDING && snappedPos.y >= GRID_PADDING && 
            snappedPos.x + width <= containerWidth + GRID_PADDING && 
            snappedPos.y + height <= containerHeight + GRID_PADDING) {
          if (!hasCollisionWithWidgets(snappedPos.x, snappedPos.y, width, height, container, [])) {
            return { x: snappedPos.x, y: snappedPos.y };
          }
        }
      }
    }
    
    // En dernier recours, forcer un placement en décalant les autres widgets
    return findFreePositionForWidget(preferredX, preferredY, width, height, container, []);
  }

  function handleWidgetCollisions(draggedWidget, x, y, width, height) {
    const container = draggedWidget.parentElement;
    const widgets = container.querySelectorAll('.dropped-widget');
    
    for (let widget of widgets) {
      if (widget === draggedWidget) continue;
      
      const rect = widget.getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();
      
      const widgetX = rect.left - containerRect.left;
      const widgetY = rect.top - containerRect.top;
      const widgetWidth = rect.width;
      const widgetHeight = rect.height;
      
      // Vérifier le chevauchement
      if (x < widgetX + widgetWidth &&
          x + width > widgetX &&
          y < widgetY + widgetHeight &&
          y + height > widgetY) {
        
        // Déplacer le widget en collision
        moveWidgetAway(widget, draggedWidget, container);
      }
    }
  }

  function moveWidgetAway(widgetToMove, draggedWidget, container) {
    const containerRect = container.getBoundingClientRect();
    const widgetRect = widgetToMove.getBoundingClientRect();
    const draggedRect = draggedWidget.getBoundingClientRect();
    
    const widgetWidth = widgetRect.width;
    const widgetHeight = widgetRect.height;
    
    // Position actuelle du widget à déplacer (relative au container)
    const currentX = widgetRect.left - containerRect.left;
    const currentY = widgetRect.top - containerRect.top;
    
    // Essayer plusieurs directions de déplacement
    const directions = [
      { x: 1, y: 0, name: 'right' },   // Droite
      { x: -1, y: 0, name: 'left' },   // Gauche  
      { x: 0, y: 1, name: 'down' },    // Bas
      { x: 0, y: -1, name: 'up' },     // Haut
      { x: 1, y: 1, name: 'bottom-right' },   // Diagonales
      { x: -1, y: 1, name: 'bottom-left' },
      { x: 1, y: -1, name: 'top-right' },
      { x: -1, y: -1, name: 'top-left' }
    ];
    
    let bestPosition = null;
    let minDistance = Infinity;
    
    for (let direction of directions) {
      // Calculer position à une distance de grille
      const distance = GRID_SIZE * 12; // 12 unités de grille = 240px
      const testX = currentX + (direction.x * distance);
      const testY = currentY + (direction.y * distance);
      
      // Aligner sur la grille
      const snappedPos = snapPositionToGrid(testX, testY);
      
      // Vérifier les contraintes du container
      const containerWidth = containerRect.width - (GRID_PADDING * 2);
      const containerHeight = containerRect.height - (GRID_PADDING * 2);
      
      if (snappedPos.x >= GRID_PADDING && 
          snappedPos.y >= GRID_PADDING &&
          snappedPos.x + widgetWidth <= containerWidth + GRID_PADDING && 
          snappedPos.y + widgetHeight <= containerHeight + GRID_PADDING) {
        
        // Vérifier qu'il n'y a pas de collision
        if (!hasCollisionWithWidgets(snappedPos.x, snappedPos.y, widgetWidth, widgetHeight, container, [draggedWidget, widgetToMove])) {
          const distanceFromOriginal = Math.sqrt(Math.pow(snappedPos.x - currentX, 2) + Math.pow(snappedPos.y - currentY, 2));
          if (distanceFromOriginal < minDistance) {
            minDistance = distanceFromOriginal;
            bestPosition = snappedPos;
          }
        }
      }
    }
    
    // Si aucune position trouvée, utiliser findFreePositionForWidget
    if (!bestPosition) {
      const freePosition = findFreePositionForWidget(currentX, currentY, widgetWidth, widgetHeight, container, [draggedWidget, widgetToMove]);
      bestPosition = snapPositionToGrid(freePosition.x, freePosition.y);
    }
    
    // Appliquer la nouvelle position immédiatement
    widgetToMove.style.left = bestPosition.x + 'px';
    widgetToMove.style.top = bestPosition.y + 'px';
  }

  function findFreePositionForWidget(preferredX, preferredY, width, height, container, excludeWidgets = []) {
    const containerRect = container.getBoundingClientRect();
    
    // Contraintes de base
    preferredX = Math.max(0, Math.min(preferredX, containerRect.width - width));
    preferredY = Math.max(0, Math.min(preferredY, containerRect.height - height));
    
    // Vérifier si la position préférée est libre
    if (!hasCollisionWithWidgets(preferredX, preferredY, width, height, container, excludeWidgets)) {
      return { x: preferredX, y: preferredY };
    }
    
    // Chercher une position libre en spirale
    const step = 20;
    for (let radius = step; radius < 300; radius += step) {
      for (let angle = 0; angle < 360; angle += 45) {
        const radian = (angle * Math.PI) / 180;
        const x = preferredX + Math.cos(radian) * radius;
        const y = preferredY + Math.sin(radian) * radius;
        
        // Vérifier les contraintes
        if (x >= 0 && y >= 0 && x + width <= containerRect.width && y + height <= containerRect.height) {
          if (!hasCollisionWithWidgets(x, y, width, height, container, excludeWidgets)) {
            return { x, y };
          }
        }
      }
    }
    
    // Position par défaut
    return { x: 10, y: 10 };
  }

  function hasCollisionWithWidgets(x, y, width, height, container, excludeWidgets) {
    const widgets = container.querySelectorAll('.dropped-widget');
    
    for (let widget of widgets) {
      if (excludeWidgets.includes(widget)) continue;
      
      const rect = widget.getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();
      
      const widgetX = rect.left - containerRect.left;
      const widgetY = rect.top - containerRect.top;
      const widgetWidth = rect.width;
      const widgetHeight = rect.height;
      
      // Vérifier le chevauchement avec une marge de sécurité de 1px
      if (x < widgetX + widgetWidth + 1 &&
          x + width > widgetX - 1 &&
          y < widgetY + widgetHeight + 1 &&
          y + height > widgetY - 1) {
        return true;
      }
    }
    
    return false;
  }

  function makeWidgetResizable(widget) {
    // Créer les poignées de redimensionnement
    const resizeHandles = ['se', 'sw', 'ne', 'nw', 's', 'n', 'e', 'w'];
    
    resizeHandles.forEach(direction => {
      const handle = document.createElement('div');
      handle.className = `resize-handle resize-${direction}`;
      widget.appendChild(handle);
      
      let isResizing = false;
      let startX, startY, startWidth, startHeight, originalLeft, originalTop;
      
      handle.addEventListener('mousedown', (e) => {
        isResizing = true;
        startX = e.clientX;
        startY = e.clientY;
        
        const rect = widget.getBoundingClientRect();
        const containerRect = widget.parentElement.getBoundingClientRect();
        
        startWidth = rect.width;
        startHeight = rect.height;
        originalLeft = rect.left - containerRect.left;
        originalTop = rect.top - containerRect.top;
        
        widget.style.zIndex = '1000';
        document.body.style.userSelect = 'none';
        
        e.preventDefault();
        e.stopPropagation();
      });
      
      document.addEventListener('mousemove', (e) => {
        if (!isResizing) return;
        
        const deltaX = e.clientX - startX;
        const deltaY = e.clientY - startY;
        
        let newWidth = startWidth;
        let newHeight = startHeight;
        let newLeft = originalLeft;
        let newTop = originalTop;
        
        // Calculer les nouvelles dimensions selon la direction (tailles minimales réduites)
        if (direction.includes('e')) {
          newWidth = Math.max(160, startWidth + deltaX); // 8 unités de grille (plus petit)
        }
        if (direction.includes('w')) {
          newWidth = Math.max(160, startWidth - deltaX); // 8 unités de grille (plus petit)
          // Ajuster la position seulement si on peut réellement redimensionner
          if (startWidth - deltaX >= 160) {
            newLeft = originalLeft + (startWidth - newWidth);
          }
        }
        if (direction.includes('s')) {
          newHeight = Math.max(120, startHeight + deltaY); // 6 unités de grille (plus petit)
        }
        if (direction.includes('n')) {
          newHeight = Math.max(120, startHeight - deltaY); // 6 unités de grille (plus petit)
          // Ajuster la position seulement si on peut réellement redimensionner
          if (startHeight - deltaY >= 120) {
            newTop = originalTop + (startHeight - newHeight);
          }
        }
        
        // Contraintes pour rester dans le container
        const container = widget.parentElement;
        const containerRect = container.getBoundingClientRect();
        
        // Assurer que le widget reste dans les limites
        if (newLeft + newWidth > containerRect.width) {
          newWidth = containerRect.width - newLeft;
        }
        if (newTop + newHeight > containerRect.height) {
          newHeight = containerRect.height - newTop;
        }
        
        // Empêcher les positions négatives
        if (newLeft < 0) {
          newWidth = newWidth + newLeft;
          newLeft = 0;
        }
        if (newTop < 0) {
          newHeight = newHeight + newTop;
          newTop = 0;
        }
        
        // Aligner temporairement pour la vérification de collision
        const tempSnappedDimensions = snapDimensionsToGrid(newWidth, newHeight);
        const tempSnappedPosition = snapPositionToGrid(newLeft, newTop);
        
        // Vérifier les collisions avec les dimensions alignées
        if (hasCollisionWithWidgets(tempSnappedPosition.x, tempSnappedPosition.y, tempSnappedDimensions.width, tempSnappedDimensions.height, widget.parentElement, [widget])) {
          // Si collision détectée, essayer de redimensionner jusqu'à la limite
          let limitedWidth = newWidth;
          let limitedHeight = newHeight;
          let limitedLeft = newLeft;
          let limitedTop = newTop;
          
          // Réduire progressivement les dimensions pour éviter la collision
          const step = 5;
          let attempts = 50; // Limite le nombre de tentatives
          
                     while (hasCollisionWithWidgets(limitedLeft, limitedTop, limitedWidth, limitedHeight, widget.parentElement, [widget]) && attempts > 0) {
             // Réduire selon la direction de redimensionnement (nouvelles tailles minimales)
             if (direction.includes('e') && limitedWidth > 160) {
               limitedWidth -= step;
             }
             if (direction.includes('w') && limitedWidth > 160) {
               limitedWidth -= step;
               limitedLeft = originalLeft + (startWidth - limitedWidth);
             }
             if (direction.includes('s') && limitedHeight > 120) {
               limitedHeight -= step;
             }
             if (direction.includes('n') && limitedHeight > 120) {
               limitedHeight -= step;
               limitedTop = originalTop + (startHeight - limitedHeight);
             }
             attempts--;
           }
          
          // Si on a trouvé une taille valide, l'appliquer
          if (!hasCollisionWithWidgets(limitedLeft, limitedTop, limitedWidth, limitedHeight, widget.parentElement, [widget])) {
            newWidth = limitedWidth;
            newHeight = limitedHeight;
            newLeft = limitedLeft;
            newTop = limitedTop;
            widget.style.borderColor = '#334155';
                     } else {
             // Sinon, feedback visuel et abandon
             widget.style.borderColor = '#ef4444';
             return;
           }
        } else {
          // Remettre la bordure normale si pas de collision
          widget.style.borderColor = '#334155';
        }
        
        // Aligner les dimensions et positions sur la grille
        const snappedDimensions = snapDimensionsToGrid(newWidth, newHeight);
        const snappedPosition = snapPositionToGrid(newLeft, newTop);
        
        // Appliquer les dimensions et positions alignées
        widget.style.width = snappedDimensions.width + 'px';
        widget.style.height = snappedDimensions.height + 'px';
        widget.style.left = snappedPosition.x + 'px';
        widget.style.top = snappedPosition.y + 'px';
      });
      
      document.addEventListener('mouseup', () => {
        if (!isResizing) return;
        isResizing = false;
        
        // Remettre la bordure normale
        widget.style.borderColor = '#334155';
        
        // Aligner sur la grille après le resize (immédiatement)
        const currentLeft = parseFloat(widget.style.left) || 0;
        const currentTop = parseFloat(widget.style.top) || 0;
        const currentWidth = parseFloat(widget.style.width) || 0;
        const currentHeight = parseFloat(widget.style.height) || 0;
        
        const snappedPosition = snapPositionToGrid(currentLeft, currentTop);
        
        // Aligner les dimensions sur la grille aussi
        const snappedWidth = snapToGrid(currentWidth);
        const snappedHeight = snapToGrid(currentHeight);
        
        // Vérifier une dernière fois les collisions avant l'alignement final
        const finalWidth = Math.max(160, snappedWidth);
        const finalHeight = Math.max(120, snappedHeight);
        
        if (!hasCollisionWithWidgets(snappedPosition.x, snappedPosition.y, finalWidth, finalHeight, widget.parentElement, [widget])) {
          // Appliquer immédiatement sans transition
          widget.style.left = snappedPosition.x + 'px';
          widget.style.top = snappedPosition.y + 'px';
          widget.style.width = finalWidth + 'px';
          widget.style.height = finalHeight + 'px';
        }
        
        widget.style.zIndex = 'auto';
        document.body.style.userSelect = '';
      });
    });
  }

  // Fonction globale pour supprimer un widget
  window.removeWidget = function(closeBtn) {
    const widget = closeBtn.closest('.dropped-widget');
    widget.style.animation = 'widgetDisappear 0.3s ease-out forwards';
    setTimeout(() => {
      widget.remove();
    }, 300);
  }

  // Transition réseau supprimée

  // ==================== NMAP MODAL FUNCTIONALITY ==================== 
  let currentStep = 1;
  const totalSteps = 3;
  let targets = [];  // Array pour stocker les cibles ajoutées

  window.openNmapModal = function() {
    const modal = document.getElementById('nmapModal');
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
    
    // Arrêter l'animation quand l'utilisateur ouvre la modal (mission accomplie!)
    const scanBtn = document.querySelector('.scan-btn');
    if (window.rippleAnimation) {
      window.rippleAnimation.classList.remove('active');
    }
    if (scanBtn) {
      scanBtn.classList.remove('highlighted');
    }
    if (window.highlightObserver && scanBtnContainer) {
      window.highlightObserver.unobserve(scanBtnContainer);
    }
    
    resetModal();
  }

  window.closeNmapModal = function() {
    const modal = document.getElementById('nmapModal');
    modal.classList.remove('show');
    document.body.style.overflow = '';
    currentStep = 1;
    resetModal();
  }

  window.nextStep = function() {
    if (currentStep < totalSteps) {
      // Validation avant de passer à l'étape suivante
      if (currentStep === 1 && targets.length === 0) {
        alert('Veuillez ajouter au moins une cible avant de continuer.');
        return;
      }
      
      // Marquer l'étape actuelle comme complétée
      document.querySelector(`.progress-step[data-step="${currentStep}"]`).classList.remove('active');
      document.querySelector(`.progress-step[data-step="${currentStep}"]`).classList.add('completed');
      
      // Masquer l'étape actuelle
      document.querySelector(`.step[data-step="${currentStep}"]`).classList.remove('active');
      
      currentStep++;
      
      // Afficher la nouvelle étape
      setTimeout(() => {
        document.querySelector(`.step[data-step="${currentStep}"]`).classList.add('active');
        document.querySelector(`.progress-step[data-step="${currentStep}"]`).classList.add('active');
        updateButtons();
        
        if (currentStep === 3) {
          updateTargetsSummary();
          generateNmapCommand();
        }
      }, 150);
    }
  }

  window.previousStep = function() {
    if (currentStep > 1) {
      // Retirer le statut de l'étape actuelle
      document.querySelector(`.progress-step[data-step="${currentStep}"]`).classList.remove('active');
      
      // Masquer l'étape actuelle
      document.querySelector(`.step[data-step="${currentStep}"]`).classList.remove('active');
      
      currentStep--;
      
      // Remettre l'étape précédente en active
      setTimeout(() => {
        document.querySelector(`.step[data-step="${currentStep}"]`).classList.add('active');
        document.querySelector(`.progress-step[data-step="${currentStep}"]`).classList.remove('completed');
        document.querySelector(`.progress-step[data-step="${currentStep}"]`).classList.add('active');
        updateButtons();
      }, 150);
    }
  }

  function updateButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    // Bouton précédent
    prevBtn.disabled = currentStep === 1;
    
    // Changer le texte du bouton suivant pour la dernière étape
    if (currentStep === totalSteps) {
      nextBtn.style.display = 'none';
    } else {
      nextBtn.style.display = 'flex';
    }
  }

  function resetModal() {
    // Réinitialiser à l'étape 1
    document.querySelectorAll('.step').forEach(step => step.classList.remove('active'));
    document.querySelector('.step[data-step="1"]').classList.add('active');
    
    // Réinitialiser les progress steps
    document.querySelectorAll('.progress-step').forEach(step => {
      step.classList.remove('active', 'completed');
    });
    document.querySelector('.progress-step[data-step="1"]').classList.add('active');
    
    currentStep = 1;
    updateButtons();
    
    // Pré-remplir avec des données de démonstration
    setupDemoData();
    
    generateNmapCommand();
  }

  // Configuration de démonstration pré-remplie
  function setupDemoData() {
    // Vider les anciennes cibles
    targets = [];
    
    // Ajouter des cibles de démonstration variées
    const demoTargets = [
      {
        address: '192.168.1.1',
        type: 'single',
        ip: '192.168.1.1',
        cidr: null
      },
      {
        address: '10.0.0.0/24',
        type: 'subnet',
        ip: '10.0.0.0',
        cidr: '24'
      },
      {
        address: '172.16.50.0/28',
        type: 'range',
        ip: '172.16.50.0',
        cidr: '28'
      },
      {
        address: '192.168.100.50',
        type: 'single',
        ip: '192.168.100.50',
        cidr: null
      }
    ];
    
    // Ajouter les cibles à la liste
    targets.push(...demoTargets);
    updateTargetsList();
    updateTargetsSummary();
    clearIPInputs();
    
    // Configuration Nmap prête pour la démonstration (scan complet mais respectueux)
    document.querySelectorAll('input[name="flag"]').forEach(input => {
      input.checked = false;
    });
    
    // Sélectionner une configuration recommandée pour la démo
    const demoFlags = ['-sS', '-sV', '-O', '-sC'];
    demoFlags.forEach(flag => {
      const input = document.querySelector(`input[value="${flag}"]`);
      if (input) {
        input.checked = true;
      }
    });
    
    // Timing respectueux pour la démo
    document.querySelector('input[name="timing"][value="-T2"]').checked = true;
    
    // Mettre à jour les états visuels
    updateFlagVisualStates();
  }

  // ==================== NOUVELLES FONCTIONS POUR LA MODAL NMAP ====================
  
  // Gestion des types de cible et des flags
  document.addEventListener('change', function(e) {
    if (e.target.name === 'targetType') {
      document.querySelectorAll('.target-type-option').forEach(option => {
        option.classList.remove('active');
      });
      e.target.closest('.target-type-option').classList.add('active');
      updateIPInputsForType(e.target.value);
    }
    
    // Mettre à jour la commande quand les flags changent
    if (e.target.name === 'flag' || e.target.name === 'timing') {
      handleFlagChange(e.target);
      if (currentStep === 3) {
        generateNmapCommand();
      }
    }
  });
  
  // Auto-navigation entre les champs IP
  document.addEventListener('input', function(e) {
    if (e.target.classList.contains('ip-block')) {
      const currentInput = e.target;
      const value = currentInput.value;
      
      // Si on a tapé 3 caractères ou plus, passer au champ suivant
      if (value.length >= 3) {
        const nextInput = getNextIPInput(currentInput);
        if (nextInput) {
          nextInput.focus();
          nextInput.select();
        }
      }
    }
    
    if (e.target.classList.contains('cidr-block')) {
      const value = e.target.value;
      // Si on a tapé 2 caractères dans le CIDR, c'est probablement fini
      if (value.length >= 2) {
        e.target.blur(); // Enlever le focus
      }
    }
  });
  
  // Navigation avec les touches fléchées et backspace
  document.addEventListener('keydown', function(e) {
    if (e.target.classList.contains('ip-block') || e.target.classList.contains('cidr-block')) {
      const currentInput = e.target;
      
      // Flèche droite : aller au champ suivant si on est à la fin
      if (e.key === 'ArrowRight' && currentInput.selectionStart === currentInput.value.length) {
        const nextInput = getNextIPInput(currentInput);
        if (nextInput) {
          e.preventDefault();
          nextInput.focus();
          nextInput.setSelectionRange(0, 0);
        }
      }
      
      // Flèche gauche : aller au champ précédent si on est au début
      if (e.key === 'ArrowLeft' && currentInput.selectionStart === 0) {
        const prevInput = getPrevIPInput(currentInput);
        if (prevInput) {
          e.preventDefault();
          prevInput.focus();
          prevInput.setSelectionRange(prevInput.value.length, prevInput.value.length);
        }
      }
      
      // Backspace : si le champ est vide, aller au précédent
      if (e.key === 'Backspace' && currentInput.value === '') {
        const prevInput = getPrevIPInput(currentInput);
        if (prevInput) {
          e.preventDefault();
          prevInput.focus();
          prevInput.setSelectionRange(prevInput.value.length, prevInput.value.length);
        }
      }
      
      // Point : passer au champ suivant
      if (e.key === '.') {
        const nextInput = getNextIPInput(currentInput);
        if (nextInput && !nextInput.classList.contains('cidr-block')) {
          e.preventDefault();
          nextInput.focus();
          nextInput.select();
        }
      }
    }
  });
  
  function getNextIPInput(currentInput) {
    const inputs = ['ip1', 'ip2', 'ip3', 'ip4', 'cidr'];
    const currentId = currentInput.id;
    const currentIndex = inputs.indexOf(currentId);
    
    if (currentIndex < inputs.length - 1) {
      const nextId = inputs[currentIndex + 1];
      const nextInput = document.getElementById(nextId);
      
      // Vérifier si le champ suivant est visible
      if (nextInput && nextInput.style.display !== 'none') {
        return nextInput;
      }
    }
    return null;
  }
  
  function getPrevIPInput(currentInput) {
    const inputs = ['ip1', 'ip2', 'ip3', 'ip4', 'cidr'];
    const currentId = currentInput.id;
    const currentIndex = inputs.indexOf(currentId);
    
    if (currentIndex > 0) {
      const prevId = inputs[currentIndex - 1];
      return document.getElementById(prevId);
    }
    return null;
  }
  
  function updateIPInputsForType(type) {
    const cidrBlock = document.getElementById('cidr');
    const cidrSeparator = document.querySelector('.cidr-separator');
    
    if (type === 'single') {
      cidrBlock.style.display = 'none';
      cidrSeparator.style.display = 'none';
    } else {
      cidrBlock.style.display = 'block';
      cidrSeparator.style.display = 'block';
    }
  }
  
  function clearIPInputs() {
    document.getElementById('ip1').value = '';
    document.getElementById('ip2').value = '';
    document.getElementById('ip3').value = '';
    document.getElementById('ip4').value = '';
    document.getElementById('cidr').value = '';
  }
  
  // Gestion des cibles
  window.addTarget = function() {
    const ip1 = document.getElementById('ip1').value;
    const ip2 = document.getElementById('ip2').value;
    const ip3 = document.getElementById('ip3').value;
    const ip4 = document.getElementById('ip4').value;
    const cidr = document.getElementById('cidr').value;
    const targetType = document.querySelector('input[name="targetType"]:checked').value;
    
    // Validation
    if (!ip1 || !ip2 || !ip3 || !ip4) {
      alert('Veuillez remplir tous les champs IP.');
      return;
    }
    
    if (targetType !== 'single' && !cidr) {
      alert('Veuillez spécifier le CIDR pour un sous-réseau ou une plage.');
      return;
    }
    
    // Construire l'adresse cible
    let targetAddress = `${ip1}.${ip2}.${ip3}.${ip4}`;
    if (targetType !== 'single') {
      targetAddress += `/${cidr}`;
    }
    
    // Créer l'objet cible
    const target = {
      address: targetAddress,
      type: targetType,
      ip: `${ip1}.${ip2}.${ip3}.${ip4}`,
      cidr: targetType !== 'single' ? cidr : null
    };
    
    // Vérifier si la cible existe déjà
    if (targets.find(t => t.address === target.address)) {
      alert('Cette cible existe déjà.');
      return;
    }
    
    // Ajouter la cible
    targets.push(target);
    updateTargetsList();
    clearIPInputs();
    
    // Remettre le sous-réseau par défaut
    document.querySelector('input[name="targetType"][value="subnet"]').checked = true;
    document.querySelectorAll('.target-type-option').forEach(option => option.classList.remove('active'));
    document.querySelector('.target-type-option[data-type="subnet"]').classList.add('active');
    updateIPInputsForType('subnet');
  }
  
  function updateTargetsList() {
    const targetsList = document.getElementById('targetsList');
    const inputSection = targetsList.querySelector('.target-input-inline');
    
    // Supprimer les anciennes cibles, garder le champ de saisie
    const existingTargets = targetsList.querySelectorAll('.target-item');
    existingTargets.forEach(item => item.remove());
    
    // Ajouter les nouvelles cibles avant le champ de saisie
    targets.forEach((target, index) => {
      const targetElement = document.createElement('div');
      targetElement.className = 'target-item';
      targetElement.innerHTML = `
        <span class="target-address">${target.address}</span>
        <button class="remove-target" onclick="removeTarget(${index})" title="Supprimer cette cible">
          <i class="fas fa-times"></i>
        </button>
      `;
      targetsList.insertBefore(targetElement, inputSection);
    });
  }
  
  function getTargetIcon(type) {
    switch(type) {
      case 'subnet': return 'fa-network-wired';
      case 'range': return 'fa-arrows-alt-h';
      case 'single': return 'fa-desktop';
      default: return 'fa-question';
    }
  }
  
  function getTargetTypeLabel(type) {
    switch(type) {
      case 'subnet': return 'Sous-réseau';
      case 'range': return 'Plage d\'adresses';
      case 'single': return 'Adresse unique';
      default: return 'Inconnu';
    }
  }
  
  // Nouvelle fonction pour ajouter une cible avec l'interface intégrée
  window.addTargetInline = function() {
    const ip1 = document.getElementById('ip1').value;
    const ip2 = document.getElementById('ip2').value;
    const ip3 = document.getElementById('ip3').value;
    const ip4 = document.getElementById('ip4').value;
    const suffix = document.getElementById('suffix').value.trim();
    const suffixType = document.getElementById('suffixToggle').textContent;
    
    // Validation basique
    if (!ip1 || !ip2 || !ip3 || !ip4) {
      alert('Veuillez remplir tous les champs IP');
      return;
    }

    // Validation des valeurs IP (0-255)
    const ipValues = [ip1, ip2, ip3, ip4];
    for (let i = 0; i < ipValues.length; i++) {
      const value = parseInt(ipValues[i]);
      if (isNaN(value) || value < 0 || value > 255) {
        alert(`Valeur IP invalide dans le bloc ${i + 1}. Utilisez un nombre entre 0 et 255.`);
        return;
      }
    }

    // Construction de l'adresse selon le suffixe
    let address;
    let type;
    
    const baseIP = `${ip1}.${ip2}.${ip3}.${ip4}`;
    
    if (!suffix) {
      // IP seule
      address = baseIP;
      type = 'single';
    } else {
      const suffixValue = parseInt(suffix);
      if (isNaN(suffixValue)) {
        alert('Valeur de suffixe invalide. Utilisez seulement des chiffres.');
        return;
      }
      
      if (suffixType === '/') {
        // Sous-réseau
        if (suffixValue < 1 || suffixValue > 32) {
          alert('CIDR invalide. Utilisez un nombre entre 1 et 32');
          return;
        }
        address = `${baseIP}/${suffixValue}`;
        type = 'subnet';
      } else {
        // Plage
        if (suffixValue < 1 || suffixValue > 255) {
          alert('Valeur de plage invalide. Utilisez un nombre entre 1 et 255');
          return;
        }
        address = `${baseIP}-${suffixValue}`;
        type = 'range';
      }
    }

    const target = { address, type };

    // Vérifier si la cible existe déjà
    if (targets.some(t => t.address === target.address)) {
      alert('Cette cible existe déjà');
      return;
    }

    targets.push(target);
    updateTargetsList();
    clearIPInputs();
    
    if (currentStep === 3) {
      updateTargetsSummary();
      generateNmapCommand();
    }
  }

  // Fonction pour basculer entre / et -
  window.toggleSuffixType = function() {
    const toggle = document.getElementById('suffixToggle');
    const suffixInput = document.getElementById('suffix');
    
    if (toggle.textContent === '/') {
      toggle.textContent = '-';
      toggle.classList.add('active');
      suffixInput.placeholder = '100';
    } else {
      toggle.textContent = '/';
      toggle.classList.remove('active');
      suffixInput.placeholder = '24';
    }
    
    // Vider le champ suffix quand on change de type
    suffixInput.value = '';
    suffixInput.focus();
  }
  
  function clearIPInputs() {
    document.getElementById('ip1').value = '';
    document.getElementById('ip2').value = '';
    document.getElementById('ip3').value = '';
    document.getElementById('ip4').value = '';
    document.getElementById('suffix').value = '';
  }

  function getNextIPInputInline(currentInput) {
    const order = ['ip1', 'ip2', 'ip3', 'ip4', 'suffixToggle', 'suffix'];
    const currentId = currentInput.id;
    const currentIndex = order.indexOf(currentId);
    
    if (currentIndex < order.length - 1) {
      const nextId = order[currentIndex + 1];
      if (nextId === 'suffixToggle') {
        // Si le prochain est le toggle, passer directement au suffix
        return document.getElementById('suffix');
      }
      return document.getElementById(nextId);
    }
    return null;
  }

  function parseTargetAddress(value) {
    // Détection du type selon le format
    if (value.includes('/')) {
      // Sous-réseau (CIDR)
      const parts = value.split('/');
      if (parts.length !== 2) return null;
      
      const ip = parts[0];
      const cidr = parseInt(parts[1]);
      
      if (!isValidIP(ip) || cidr < 1 || cidr > 32) return null;
      
      return {
        address: value,
        type: 'subnet'
      };
    } else if (value.includes('-')) {
      // Plage d'adresses
      const parts = value.split('-');
      if (parts.length !== 2) return null;
      
      const baseIP = parts[0];
      const endValue = parts[1];
      
      if (!isValidIP(baseIP)) return null;
      
      // Vérifier que endValue est un nombre valide
      const endNum = parseInt(endValue);
      if (isNaN(endNum) || endNum < 1 || endNum > 255) return null;
      
      return {
        address: value,
        type: 'range'
      };
    } else {
      // Adresse IP unique
      if (!isValidIP(value)) return null;
      
      return {
        address: value,
        type: 'single'
      };
    }
  }

  function isValidIP(ip) {
    const parts = ip.split('.');
    if (parts.length !== 4) return false;
    
    return parts.every(part => {
      const num = parseInt(part);
      return !isNaN(num) && num >= 0 && num <= 255;
    });
  }

  window.removeTarget = function(index) {
    targets.splice(index, 1);
    updateTargetsList();
    if (currentStep === 3) {
      updateTargetsSummary();
      generateNmapCommand();
    }
  }
  
  function updateTargetsSummary() {
    const targetsSummary = document.getElementById('targetsSummary');
    if (targets.length === 0) {
      targetsSummary.innerHTML = '<span style="color: #9ca3af; font-style: italic;">Aucune cible</span>';
    } else {
      targetsSummary.innerHTML = targets.map(target => 
        `<span class="target-chip">${target.address}</span>`
      ).join('');
    }
  }
  
  function generateNmapCommand() {
    if (targets.length === 0) {
      document.getElementById('nmapCommand').value = 'nmap # Aucune cible spécifiée';
      return;
    }
    
    let command = 'nmap';
    
    // Ajouter les flags sélectionnés
    const checkedFlags = document.querySelectorAll('input[name="flag"]:checked');
    checkedFlags.forEach(flag => {
      command += ` ${flag.value}`;
    });
    
    // Ajouter le timing sélectionné
    const timing = document.querySelector('input[name="timing"]:checked');
    if (timing) {
      command += ` ${timing.value}`;
    }
    
    // Ajouter les cibles
    const targetAddresses = targets.map(t => t.address).join(' ');
    command += ` ${targetAddresses}`;
    
    document.getElementById('nmapCommand').value = command;
  }
  
  // Fonctions pour l'étape 3
  window.editCommand = function() {
    const commandInput = document.getElementById('nmapCommand');
    commandInput.readOnly = false;
    commandInput.focus();
    commandInput.style.background = 'rgba(59, 130, 246, 0.1)';
  }
  
  window.copyNmapCommand = function() {
    const command = document.getElementById('nmapCommand').value;
    navigator.clipboard.writeText(command).then(() => {
      const btn = event.target.closest('button');
      const originalHTML = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-check"></i> Copié';
      btn.style.background = '#10b981';
      
      setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.style.background = '';
      }, 2000);
    });
  }
  
  window.executeNmapScan = function() {
    const command = document.getElementById('nmapCommand').value;
    
    // Fermer la modal
    window.closeNmapModal();
    
    // Simuler l'exécution avec animation réaliste
    
    // Démarrer la simulation de scan qui va remplir le tableau
    startDemoScan(command);
  }

  // Simulation complète de scan avec remplissage du tableau principal
  function startDemoScan(command) {
    const scanBtn = document.querySelector('.scan-btn');
    const originalText = scanBtn.innerHTML;
    
    // Désactiver le bouton et montrer le progress
    scanBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Initialisation du scan...';
    scanBtn.disabled = true;
    
    // Vider le tableau principal pour la démonstration
    clearMainNetworkTable();
    
    // Phases de simulation réalistes
    const phases = [
      { text: 'Résolution DNS et découverte des hôtes...', duration: 2000 },
      { text: 'Scan des ports TCP...', duration: 3500 },
      { text: 'Détection des services et versions...', duration: 2500 },
      { text: 'Détection du système d\'exploitation...', duration: 2000 },
      { text: 'Exécution des scripts NSE...', duration: 1500 },
      { text: 'Génération du rapport final...', duration: 1000 }
    ];
    
    let currentPhase = 0;
    
    function nextPhase() {
      if (currentPhase < phases.length) {
        const phase = phases[currentPhase];
        scanBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> ${phase.text}`;
        
        // Ajouter progressivement des résultats pendant le scan
        if (currentPhase === 1) {
          // Après la découverte, ajouter les premiers hôtes
          setTimeout(() => addDemoResults('discovery'), phase.duration / 2);
        } else if (currentPhase === 2) {
          // Pendant le scan de ports, ajouter plus de détails
          setTimeout(() => addDemoResults('ports'), phase.duration / 2);
        } else if (currentPhase === 3) {
          // Pendant la détection de services
          setTimeout(() => addDemoResults('services'), phase.duration / 2);
        }
        
        setTimeout(() => {
          currentPhase++;
          nextPhase();
        }, phase.duration);
      } else {
        // Scan terminé - ajouter les derniers résultats
        addDemoResults('final');
        
        // Restaurer le bouton
        scanBtn.innerHTML = originalText;
        scanBtn.disabled = false;
        
        // Notification de succès
        showScanCompletionNotification();
      }
    }
    
    nextPhase();
  }

  // Vider le tableau principal
  function clearMainNetworkTable() {
    // Supprimer toutes les sections réseau créées dynamiquement
    const networkSections = document.querySelectorAll('.network-section');
    networkSections.forEach(section => {
      section.remove();
    });
    
    // Remettre l'état vide
    showEmptyState();
    
    // Vérifier les données réseau après la suppression
    checkForNetworkData();
  }

  // Afficher l'état vide
  function showEmptyState() {
    const emptyState = document.getElementById('emptyState');
    if (emptyState) {
      emptyState.style.display = 'flex';
    }
    
    // Vérifier les données réseau pour désactiver le bouton mapping
    checkForNetworkData();
  }

  // Ajouter des résultats de démonstration au tableau principal
  function addDemoResults(phase) {
    const demoDevices = getDemoDevices();
    
    switch (phase) {
      case 'discovery':
        // Ajouter les premiers équipements découverts
        addDevicesToTable(demoDevices.slice(0, 3));
        break;
      case 'ports':
        // Ajouter plus d'équipements avec ports
        addDevicesToTable(demoDevices.slice(3, 7));
        break;
      case 'services':
        // Ajouter les derniers équipements avec services détectés
        addDevicesToTable(demoDevices.slice(7, 10));
        break;
      case 'final':
        // Ajouter les équipements restants
        addDevicesToTable(demoDevices.slice(10));
        break;
    }
  }

  // Données fictives réalistes pour la démonstration
  function getDemoDevices() {
    return [
      {
        ip: '192.168.1.1',
        hostname: 'router.local',
        device: 'Router',
        vlan: 'Management',
        ports: ['22/tcp', '80/tcp', '443/tcp'],
        os: 'Linux',
        status: 'online'
      },
      {
        ip: '192.168.1.10',
        hostname: 'nas.home.local',
        device: 'NAS',
        vlan: 'Users',
        ports: ['22/tcp', '80/tcp', '139/tcp', '445/tcp'],
        os: 'Linux',
        status: 'online'
      },
      {
        ip: '192.168.1.25',
        hostname: 'printer-hp.local',
        device: 'Printer',
        vlan: 'Users',
        ports: ['80/tcp', '443/tcp', '9100/tcp'],
        os: 'Other',
        status: 'online'
      },
      {
        ip: '10.0.0.15',
        hostname: 'workstation-01',
        device: 'Desktop',
        vlan: 'Users',
        ports: ['135/tcp', '139/tcp', '445/tcp'],
        os: 'Windows',
        status: 'online'
      },
      {
        ip: '10.0.0.22',
        hostname: 'laptop-dev',
        device: 'Laptop',
        vlan: 'Users',
        ports: ['22/tcp', '5432/tcp'],
        os: 'Linux',
        status: 'online'
      },
      {
        ip: '10.0.0.50',
        hostname: 'server-web',
        device: 'Server',
        vlan: 'DMZ',
        ports: ['22/tcp', '80/tcp', '443/tcp', '3306/tcp'],
        os: 'Linux',
        status: 'online'
      },
      {
        ip: '172.16.50.5',
        hostname: 'iot-camera-01',
        device: 'Camera',
        vlan: 'IoT',
        ports: ['80/tcp', '554/tcp'],
        os: 'Other',
        status: 'online'
      },
      {
        ip: '172.16.50.12',
        hostname: 'smart-tv',
        device: 'Smart TV',
        vlan: 'IoT',
        ports: ['80/tcp', '8080/tcp'],
        os: 'Other',
        status: 'online'
      },
      {
        ip: '192.168.100.50',
        hostname: 'backup-server',
        device: 'Server',
        vlan: 'Production',
        ports: ['22/tcp', '2049/tcp'],
        os: 'Linux',
        status: 'online'
      },
      {
        ip: '10.0.0.100',
        hostname: 'guest-device',
        device: 'Mobile',
        vlan: 'Guests',
        ports: [],
        os: 'Other',
        status: 'online'
      },
      {
        ip: '192.168.1.200',
        hostname: 'switch-core',
        device: 'Switch',
        vlan: 'Management',
        ports: ['22/tcp', '80/tcp', '161/udp'],
        os: 'Other',
        status: 'online'
      },
      {
        ip: '10.0.0.75',
        hostname: 'workstation-02',
        device: 'Desktop',
        vlan: 'Users',
        ports: ['135/tcp', '139/tcp', '445/tcp'],
        os: 'Windows',
        status: 'offline'
      }
    ];
  }

  // Ajouter des équipements au tableau principal
  function addDevicesToTable(devices) {
    devices.forEach(device => {
      const networkSection = findOrCreateNetworkSection(device.ip);
      const tbody = networkSection.querySelector('.network-table tbody');
      
      // Créer la ligne d'équipement
      const row = createDeviceRow(device);
      tbody.appendChild(row);
      
      // Mettre à jour les compteurs de la section réseau
      updateNetworkSectionCounters(networkSection);
      
      // Animation d'apparition
      setTimeout(() => {
        row.style.opacity = '1';
        row.style.transform = 'translateY(0)';
      }, 100);
    });
    
    // Vérifier les données réseau après l'ajout des devices
    checkForNetworkData();
  }

  // Trouver ou créer une section réseau pour une IP
  function findOrCreateNetworkSection(ip) {
    const networkRange = getNetworkRange(ip);
    const networkCIDR = getNetworkCIDR(ip);
    
    // Chercher une section existante pour cette plage réseau
    const existingSection = document.querySelector(`[data-network-range="${networkRange}"]`);
    if (existingSection) {
      return existingSection;
    }
    
    // Masquer l'état vide si c'est le premier réseau
    hideEmptyState();
    
    // Créer une nouvelle section réseau
    return createNetworkSection(networkCIDR, getNetworkName(networkRange));
  }

  // Masquer l'état vide
  function hideEmptyState() {
    const emptyState = document.getElementById('emptyState');
    if (emptyState && emptyState.style.display !== 'none') {
      emptyState.style.display = 'none';
    }
  }

  // Créer une nouvelle section réseau
  function createNetworkSection(networkCIDR, networkName) {
    const networkWrapper = document.querySelector('.network-table-wrapper');
    
    // Extraire la plage réseau du CIDR pour générer un ID cohérent
    const cidrParts = networkCIDR.split('/')[0].split('.');
    let networkRange;
    
    // Pour les réseaux /16, utiliser les deux premiers octets
    if (networkCIDR.includes('/16')) {
      networkRange = `${cidrParts[0]}.${cidrParts[1]}.0`;
    } else {
      // Pour les réseaux /24, utiliser les trois premiers octets
      networkRange = `${cidrParts[0]}.${cidrParts[1]}.${cidrParts[2]}`;
    }
    
    const sectionId = `network-${networkRange.replace(/\./g, '-')}`;
    
    const networkSection = document.createElement('div');
    networkSection.className = 'network-section';
    networkSection.setAttribute('data-network-range', networkRange);
    networkSection.style.opacity = '0';
    networkSection.style.transform = 'translateY(20px)';
    networkSection.style.transition = 'all 0.5s ease';
    
    networkSection.innerHTML = `
      <div class="network-header" onclick="toggleNetwork('${sectionId}')">
        <div class="network-info">
          <span class="network-badge">${networkCIDR}</span>
          <span class="network-name">${networkName}</span>
          <span class="device-count">0 équipements</span>
        </div>
        <div class="network-stats">
          <span class="stat-item">
            <i class="fas fa-check-circle online-icon"></i>
            0 en ligne
          </span>
          <span class="stat-item">
            <i class="fas fa-times-circle offline-icon"></i>
            0 hors ligne
          </span>
        </div>
        <i class="fas fa-chevron-down toggle-icon" id="toggle-${sectionId}"></i>
      </div>
      
      <div class="network-content" id="${sectionId}">
        <table class="network-table">
          <thead>
            <tr>
              <th>Adresse IP</th>
              <th>Nom d'hôte</th>
              <th>Équipement</th>
              <th>Système</th>
              <th>Ports ouverts</th>
              <th>Statut</th>
            </tr>
          </thead>
          <tbody>
            <!-- Les équipements seront ajoutés dynamiquement -->
          </tbody>
        </table>
      </div>
    `;
    
    networkWrapper.appendChild(networkSection);
    
    // Animation d'apparition
    setTimeout(() => {
      networkSection.style.opacity = '1';
      networkSection.style.transform = 'translateY(0)';
    }, 100);
    
    return networkSection;
  }

  // Obtenir le CIDR pour une IP
  function getNetworkCIDR(ip) {
    const parts = ip.split('.');
    const firstOctet = parseInt(parts[0]);
    
    // Déterminer le CIDR basé sur la classe réseau
    if (firstOctet >= 192) {
      return `${parts[0]}.${parts[1]}.${parts[2]}.0/24`;
    } else if (firstOctet >= 172 && firstOctet <= 172) {
      return `${parts[0]}.${parts[1]}.0.0/16`;
    } else if (firstOctet === 10) {
      return `${parts[0]}.${parts[1]}.0.0/16`;
    }
    
    // Par défaut
    return `${parts[0]}.${parts[1]}.${parts[2]}.0/24`;
  }

  // Obtenir le nom du réseau basé sur la plage
  function getNetworkName(networkRange) {
    const networkNames = {
      '192.168.1': 'Réseau LAN Principal',
      '192.168.2': 'Réseau IoT / Sécurité', 
      '10.0.0': 'Réseau de Production',
      '10.1.0': 'Réseau de Production',
      '172.16.0': 'Réseau IoT / Sécurité',
      '192.168.100': 'Réseau Invités'
    };
    
    return networkNames[networkRange] || `Réseau ${networkRange}`;
  }

  // Extraire la plage réseau d'une IP (cohérent avec le CIDR)
  function getNetworkRange(ip) {
    const parts = ip.split('.');
    const firstOctet = parseInt(parts[0]);
    
    // Pour les réseaux /16 (10.x.x.x et 172.16.x.x), utiliser seulement les deux premiers octets
    if (firstOctet === 10 || (firstOctet === 172 && parseInt(parts[1]) === 16)) {
      return `${parts[0]}.${parts[1]}.0`;
    }
    
    // Pour les autres réseaux (généralement /24), utiliser les trois premiers octets
    return `${parts[0]}.${parts[1]}.${parts[2]}`;
  }

  // Créer une ligne d'équipement
  function createDeviceRow(device) {
    const row = document.createElement('tr');
    row.className = `table-row ${device.status === 'offline' ? 'offline-row' : ''}`;
    row.style.opacity = '0';
    row.style.transform = 'translateY(20px)';
    row.style.transition = 'all 0.3s ease';
    
    const deviceIcon = getDeviceIcon(device.device);
    const vlanClass = getVlanClass(device.vlan);
    const osClass = getOsClass(device.os);
    const portsHtml = device.ports.map(port => 
      `<span class="port-badge" data-service="${getPortService(port)}">${port.replace('/tcp', '').replace('/udp', '')}</span>`
    ).join('');
    
    row.innerHTML = `
      <td class="ip-address">${device.ip}</td>
      <td class="hostname">${device.hostname}</td>
      <td>
        <div class="device-info">
          <i class="fas fa-${deviceIcon} device-icon"></i>
          <span class="vlan-badge ${vlanClass}" data-vlan-role="VLAN ${device.vlan}">${device.vlan}</span>
          <span>${device.device}</span>
        </div>
      </td>
      <td><span class="os-badge ${osClass}">${device.os}</span></td>
      <td>
        <div class="ports-list">
          ${portsHtml}
        </div>
      </td>
      <td><span class="status-badge ${device.status}">${device.status === 'online' ? 'En ligne' : 'Hors ligne'}</span></td>
    `;
    
    return row;
  }

  // Obtenir l'icône pour un type d'équipement
  function getDeviceIcon(deviceType) {
    const icons = {
      'Router': 'router',
      'Switch': 'network-wired',
      'Server': 'server',
      'Desktop': 'desktop',
      'Laptop': 'laptop',
      'Printer': 'print',
      'Camera': 'video',
      'Smart TV': 'tv',
      'NAS': 'hdd',
      'Mobile': 'mobile-alt'
    };
    return icons[deviceType] || 'question';
  }

  // Obtenir la classe CSS pour un VLAN
  function getVlanClass(vlan) {
    const classes = {
      'Management': 'management',
      'Users': 'users',
      'Production': 'production',
      'DMZ': 'dmz',
      'IoT': 'iot',
      'Guests': 'guests'
    };
    return classes[vlan] || 'users';
  }

  // Obtenir la classe CSS pour un OS
  function getOsClass(os) {
    if (os.toLowerCase().includes('windows')) return 'windows';
    if (os.toLowerCase().includes('linux') || os.toLowerCase().includes('ubuntu') || os.toLowerCase().includes('centos')) return 'linux';
    return 'other';
  }

  // Obtenir le service pour un port
  function getPortService(port) {
    const services = {
      '22/tcp': 'SSH',
      '80/tcp': 'HTTP',
      '443/tcp': 'HTTPS',
      '135/tcp': 'RPC',
      '139/tcp': 'NetBIOS',
      '445/tcp': 'SMB',
      '3389/tcp': 'RDP',
      '3306/tcp': 'MySQL',
      '5432/tcp': 'PostgreSQL',
      '554/tcp': 'RTSP',
      '8080/tcp': 'HTTP Alt',
      '9100/tcp': 'Printer',
      '161/udp': 'SNMP',
      '2049/tcp': 'NFS'
    };
    return services[port] || 'Service inconnu';
  }

  // Mettre à jour les compteurs d'une section réseau
  function updateNetworkSectionCounters(networkSection) {
    const rows = networkSection.querySelectorAll('.table-row');
    const onlineRows = networkSection.querySelectorAll('.table-row:not(.offline-row)');
    const offlineRows = networkSection.querySelectorAll('.table-row.offline-row');
    
    const deviceCount = networkSection.querySelector('.device-count');
    const onlineCount = networkSection.querySelector('.online-icon').parentNode;
    const offlineCount = networkSection.querySelector('.offline-icon').parentNode;
    
    deviceCount.textContent = `${rows.length} équipement${rows.length > 1 ? 's' : ''}`;
    onlineCount.innerHTML = `<i class="fas fa-check-circle online-icon"></i> ${onlineRows.length} en ligne`;
    offlineCount.innerHTML = `<i class="fas fa-times-circle offline-icon"></i> ${offlineRows.length} hors ligne`;
  }

  // Notification de fin de scan
  function showScanCompletionNotification() {
    const notification = document.createElement('div');
    notification.className = 'scan-completion-notification';
    notification.innerHTML = `
      <div class="notification-content">
        <i class="fas fa-check-circle"></i>
        <div class="notification-text">
          <h4>Scan terminé avec succès !</h4>
          <p>12 équipements découverts sur 4 réseaux • 11 en ligne, 1 hors ligne</p>
        </div>
        <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
          <i class="fas fa-times"></i>
        </button>
      </div>
    `;
    
    document.body.appendChild(notification);
    
    // ===== ACTIVATION DES EFFETS BREATHING APRÈS SCAN =====
    // Attendre que les données soient complètement dans le DOM
    setTimeout(() => {
      activateBreathingModules();
    }, 1000);
    
    setTimeout(() => {
      notification.style.opacity = '1';
      notification.style.transform = 'translateY(0)';
    }, 100);
    
    setTimeout(() => {
      if (notification.parentElement) {
        notification.style.opacity = '0';
        notification.style.transform = 'translateY(-100%)';
        setTimeout(() => {
          if (notification.parentElement) {
            notification.remove();
          }
        }, 300);
      }
    }, 6000);
  }

  // Fonction pour nettoyer tous les styles inline et classes de breathing
  function cleanBreathingStyles() {
    // Nettoyer tous les éléments possibles
    const elements = [
      document.getElementById('startMappingBtn'),
      document.getElementById('mapping-grid'),
      document.querySelector('.network-table-container'),
      document.querySelector('.mapping-screen')
    ];
    
    elements.forEach(element => {
      if (element) {
        // Retirer toutes les classes breathing
        element.classList.remove('breathing-module', 'breathing-glow', 'active', 'connected');
        // Nettoyer les styles inline
        element.style.boxShadow = '';
        element.style.border = '';
        element.style.borderRadius = '';
      }
    });
  }
  
  // Exposer les fonctions globalement pour debugging
  window.cleanBreathingStyles = cleanBreathingStyles;
  window.activateBreathingModules = activateBreathingModules;
  
  // Fonction de test pour forcer l'activation
  window.testBreathingEffect = function() {
    cleanBreathingStyles();
    setTimeout(() => {
      activateBreathingModules();
    }, 500);
  };
  
  // Fonction pour tester l'effet instantanément
  window.testBreathingNow = function() {
    activateBreathingModules();
  };

  // Fonction pour activer les effets breathing GLOW sur les éléments après scan
  function activateBreathingModules() {
    // D'abord nettoyer tous les styles existants
    cleanBreathingStyles();
    
    // Attendre un frame pour que le nettoyage soit effectif
    requestAnimationFrame(() => {
      // 1. Activer le breathing glow sur le bouton de mapping
      const mappingBtn = document.getElementById('startMappingBtn');
      if (mappingBtn) {
        mappingBtn.classList.add('breathing-glow');
      }
      
      // 2. Activer le breathing glow sur la grille de mapping (cartographie)
      const mappingGrid = document.getElementById('mapping-grid');
      if (mappingGrid) {
        mappingGrid.classList.add('breathing-glow');
      }
      
      // 2.5. Activer également le breathing glow sur la mapping screen
      const mappingScreen = document.querySelector('.mapping-screen');
      if (mappingScreen) {
        mappingScreen.classList.add('breathing-glow');
      }
      
      // 3. Activer le breathing glow sur le tableau IP (conteneur principal)
      const networkTable = document.querySelector('.network-table-container');
      if (networkTable) {
        networkTable.classList.add('breathing-glow');
      }
    });
  }

  window.copyCommand = function() {
    const command = document.getElementById('generatedCommand').textContent;
    navigator.clipboard.writeText(command).then(() => {
      const btn = document.querySelector('.copy-command-btn');
      const originalIcon = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-check"></i>';
      btn.style.color = '#22c55e';
      
      setTimeout(() => {
        btn.innerHTML = originalIcon;
        btn.style.color = '';
      }, 2000);
    });
  }

  window.startScan = function() {
    // Simuler le démarrage du scan
    const modal = document.getElementById('nmapModal');
    modal.classList.remove('show');
    document.body.style.overflow = '';
    
    // Scan démarré avec la commande générée
    
    // Feedback utilisateur avec simulation réaliste
    const scanBtn = document.querySelector('.scan-btn');
    const originalText = scanBtn.innerHTML;
    
    // Enlever définitivement l'animation et arrêter l'observation
    if (window.rippleAnimation) {
      window.rippleAnimation.classList.remove('active');
    }
    if (scanBtn) {
      scanBtn.classList.remove('highlighted');
    }
    if (window.highlightObserver) {
      const container = document.querySelector('.scan-btn-container');
      if (container) {
        window.highlightObserver.unobserve(container);
      }
    }
    
    scanBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Scan en cours...';
    scanBtn.disabled = true;
    
    // Simulation d'un scan réaliste avec progression
    simulateNetworkScan(() => {
      scanBtn.innerHTML = originalText;
      scanBtn.disabled = false;
      // Ne pas remettre la surbrillance après le premier scan
    });
  }

  function simulateNetworkScan(callback) {
    const phases = [
      { text: 'Découverte des hôtes...', duration: 2000 },
      { text: 'Scan des ports...', duration: 3000 },
      { text: 'Détection des services...', duration: 2000 },
      { text: 'Analyse des vulnérabilités...', duration: 1500 },
      { text: 'Génération du rapport...', duration: 1000 }
    ];
    
    let currentPhase = 0;
    const scanBtn = document.querySelector('.scan-btn');
    
    function nextPhase() {
      if (currentPhase < phases.length) {
        const phase = phases[currentPhase];
        scanBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> ${phase.text}`;
        
        setTimeout(() => {
          currentPhase++;
          nextPhase();
        }, phase.duration);
      } else {
        // Scan terminé - ajouter de nouvelles données au tableau
        addSimulatedScanResults();
        
        // Activer les breathing modules après l'ajout des données
        setTimeout(() => {
          activateBreathingModules();
        }, 500);
        
        callback();
      }
    }
    
    nextPhase();
  }

  function addSimulatedScanResults() {
    // Simuler l'ajout de nouveaux équipements trouvés
    
    // Ici on pourrait dynamiquement ajouter des lignes au tableau
    // Pour l'instant, on simule juste avec un message
    const notification = document.createElement('div');
    notification.className = 'scan-notification';
    notification.innerHTML = `
      <div class="notification-content">
        <i class="fas fa-check-circle"></i>
        <span>Scan terminé ! 12 équipements découverts, 3 nouveaux ajoutés</span>
      </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.style.opacity = '1';
      notification.style.transform = 'translateY(0)';
    }, 100);
    
    setTimeout(() => {
      notification.style.opacity = '0';
      notification.style.transform = 'translateY(-100%)';
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 300);
    }, 4000);
  }

  // Fonction pour la modal d'ajout d'adresse
  window.openAddAddressModal = function() {
    // Pour l'instant, une simple alert - pourrait être développé en modal complète
    alert('Fonctionnalité d\'ajout manuel d\'adresse IP\n\nCette modal permettrait de:\n- Saisir une adresse IP manuellement\n- Définir le type d\'équipement\n- Assigner un VLAN\n- Ajouter des notes');
  }

  // Gestionnaire pour les options de scan
  function updateScanOptions() {
    document.querySelectorAll('.scan-option').forEach(option => {
      option.classList.remove('active');
    });
    
    const selectedInput = document.querySelector('input[name="scanType"]:checked');
    if (selectedInput) {
      selectedInput.closest('.scan-option').classList.add('active');
    }
  }

  // ==================== NETWORK SECTIONS TOGGLE ==================== 
  window.toggleNetwork = function(networkId) {
    const content = document.getElementById(networkId);
    const toggleIcon = document.getElementById('toggle-' + networkId);
    
    if (content.classList.contains('collapsed')) {
      // Expand
      content.classList.remove('collapsed');
      toggleIcon.classList.add('rotated');
    } else {
      // Collapse
      content.classList.add('collapsed');
      toggleIcon.classList.remove('rotated');
    }
  }

  // Event listeners pour les options de scan
  document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('input[name="scanType"]').forEach(input => {
      input.addEventListener('change', updateScanOptions);
    });
    
    // Fermer la modal en cliquant à l'extérieur
    document.getElementById('nmapModal').addEventListener('click', function(e) {
      if (e.target === this) {
        closeNmapModal();
      }
    });

    // Event listener pour la touche Entrée dans les champs de saisie des cibles
    const ipInputs = ['ip1', 'ip2', 'ip3', 'ip4', 'suffix'];
    ipInputs.forEach(inputId => {
      const input = document.getElementById(inputId);
      if (input) {
        input.addEventListener('keypress', function(e) {
          if (e.key === 'Enter') {
            addTargetInline();
          }
        });
        
        // Validation stricte pour les champs IP
        if (inputId !== 'suffix') {
          // Empêcher les caractères non numériques
          input.addEventListener('keypress', function(e) {
            if (!/[0-9]/.test(e.key) && !['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.key)) {
              e.preventDefault();
            }
          });
          
          // Validation en temps réel et auto-navigation
          input.addEventListener('input', function(e) {
            let value = e.target.value;
            
            // Supprimer les caractères non numériques
            value = value.replace(/[^0-9]/g, '');
            
            // Limiter à 255
            if (parseInt(value) > 255) {
              value = '255';
            }
            
            e.target.value = value;
            
            // Auto-navigation si 3 chiffres ou si on atteint 255
            if (value.length >= 3 || parseInt(value) > 25) {
              const nextInput = getNextIPInputInline(e.target);
              if (nextInput) {
                nextInput.focus();
                nextInput.select();
              }
            }
          });
        } else {
          // Validation pour le champ suffix (seulement chiffres)
          input.addEventListener('keypress', function(e) {
            if (!/[0-9]/.test(e.key) && !['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.key)) {
              e.preventDefault();
            }
          });
          
          input.addEventListener('input', function(e) {
            let value = e.target.value;
            value = value.replace(/[^0-9]/g, '');
            e.target.value = value;
          });
        }
      }
    });

    // Les sections de réseau seront créées dynamiquement pendant le scan
    // Plus besoin d'initialiser des sections statiques
  });

  // ==================== INITIALIZE ALL FUNCTIONS ==================== 
  window.addEventListener('scroll', handleNavbarScroll);
  initStatsAnimation();
  initSmoothScrolling();
  initGridIllumination();
  initTerminalAnimation();
  initTooltipPositioning();
  initDashboardAnimations();
  initGridStackDemo();
  initNetworkMapping();
  // initNetworkTransition(); // supprimé
  
  // Initial navbar state
  handleNavbarScroll();
});

// ==================== TERMINAL COPY FUNCTION ==================== 
function copyTerminalCommands() {
  const commands = `docker pull networkmanager/app:latest
docker run -d --name networkmanager -p 8080:8080 networkmanager/app:latest
docker logs networkmanager`;

  // Essayer d'abord avec l'API moderne
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(commands).then(() => {
      showCopyFeedback();
    }).catch((err) => {
      fallbackCopyTextToClipboard(commands);
    });
  } else {
    // Utiliser la méthode de fallback
    fallbackCopyTextToClipboard(commands);
  }
}

function fallbackCopyTextToClipboard(text) {
  const textArea = document.createElement("textarea");
  textArea.value = text;
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  
  try {
    document.execCommand('copy');
    showCopyFeedback();
  } catch (err) {
    // Erreur lors de la copie en fallback
  }
  
  document.body.removeChild(textArea);
}

function showCopyFeedback() {
  const btn = document.querySelector('.terminal-copy-btn');
  const originalText = btn.textContent;
  btn.textContent = 'Copied!';
  btn.style.background = 'rgba(34, 197, 94, 0.3)';
  btn.style.borderColor = 'rgba(34, 197, 94, 0.5)';
  btn.style.color = '#22c55e';
  
  setTimeout(() => {
    btn.textContent = originalText;
    btn.style.background = 'rgba(59, 130, 246, 0.2)';
    btn.style.borderColor = 'rgba(59, 130, 246, 0.3)';
    btn.style.color = '#60a5fa';
  }, 2000);
} 

// ==================== FLAG COMPATIBILITY SYSTEM ====================

// Définition des règles d'incompatibilité entre flags
const FLAG_INCOMPATIBILITIES = {
  // Type de scan - mutuellement exclusifs
  '-sS': ['-sU', '-sn'],  // TCP SYN incompatible avec UDP et ping-only
  '-sU': ['-sS', '-sn'],  // UDP incompatible avec TCP SYN et ping-only  
  '-sn': ['-sS', '-sU', '-O', '-sV', '-A', '-sC', '--script vuln', '--script discovery'], // Ping-only incompatible avec détection ports/services
  
  // Scan agressif contient déjà d'autres options
  '-A': ['-O', '-sV', '-sC'], // -A inclut déjà -O, -sV, -sC
  
  // Sélection de ports - mutuellement exclusifs
  '-F': ['-p-', '--top-ports 1000'],     // Scan rapide vs tous les ports vs top ports
  '-p-': ['-F', '--top-ports 1000'],     // Tous les ports vs scan rapide vs top ports
  '--top-ports 1000': ['-F', '-p-'],     // Top ports vs scan rapide vs tous les ports
  
  // Détection OS nécessite un scan de ports
  '-O': ['-sn'],  // Détection OS impossible avec ping-only
  
  // Détection de version nécessite un scan de ports
  '-sV': ['-sn'], // Détection version impossible avec ping-only
  
  // Scripts NSE nécessitent un scan de ports
  '-sC': ['-sn'],
  '--script vuln': ['-sn'], 
  '--script discovery': ['-sn'],
  
  // Fragmentation (utilisé dans les recommandations)
  '-f': []  // Pas d'incompatibilités spécifiques
};

// Définition des implications entre flags
const FLAG_IMPLICATIONS = {
  '-A': {
    includes: ['-O', '-sV', '-sC'],
    message: "Le flag -A inclut déjà la détection OS (-O), détection de version (-sV) et scripts par défaut (-sC)"
  }
};

// Fonction principale de gestion des changements de flags
function handleFlagChange(changedInput) {
  const flagValue = changedInput.value;
  const isChecked = changedInput.checked;
  
  if (isChecked) {
    // Vérifier les incompatibilités
    handleFlagIncompatibilities(flagValue);
    
    // Vérifier les implications (flags qui en incluent d'autres)
    handleFlagImplications(flagValue);
  }
  
  // Mettre à jour les états visuels
  updateFlagVisualStates();
  
  // Valider la configuration globale
  validateFlagConfiguration();
}

// Gérer les incompatibilités entre flags
function handleFlagIncompatibilities(selectedFlag) {
  const incompatibleFlags = FLAG_INCOMPATIBILITIES[selectedFlag];
  
  if (incompatibleFlags) {
    incompatibleFlags.forEach(incompatibleFlag => {
      const incompatibleInput = document.querySelector(`input[value="${incompatibleFlag}"]`);
      if (incompatibleInput && incompatibleInput.checked) {
        // Décocher le flag incompatible
        incompatibleInput.checked = false;
        
        // Afficher une notification
        showFlagNotification(
          `Le flag ${selectedFlag} est incompatible avec ${incompatibleFlag}. ${incompatibleFlag} a été désactivé.`,
          'warning'
        );
      }
    });
  }
}

// Gérer les implications entre flags (quand un flag en inclut d'autres)
function handleFlagImplications(selectedFlag) {
  const implication = FLAG_IMPLICATIONS[selectedFlag];
  
  if (implication) {
    let hasImpliedFlags = false;
    
    implication.includes.forEach(impliedFlag => {
      const impliedInput = document.querySelector(`input[value="${impliedFlag}"]`);
      if (impliedInput && impliedInput.checked) {
        // Décocher le flag inclus
        impliedInput.checked = false;
        hasImpliedFlags = true;
      }
    });
    
    if (hasImpliedFlags) {
      showFlagNotification(implication.message, 'info');
    }
  }
}

// Mettre à jour les états visuels des flags
function updateFlagVisualStates() {
  // Réinitialiser tous les états
  document.querySelectorAll('.flag-option').forEach(option => {
    option.classList.remove('incompatible', 'implied', 'compatible');
  });
  
  // Obtenir les flags sélectionnés
  const checkedFlags = Array.from(document.querySelectorAll('input[name="flag"]:checked, input[name="timing"]:checked'))
    .map(input => input.value);
  
  // Marquer tous les flags comme compatibles par défaut
  document.querySelectorAll('.flag-option').forEach(option => {
    const input = option.querySelector('input');
    if (input && !input.checked) {
      option.classList.add('compatible');
    }
  });
  
  // Marquer les flags incompatibles avec ceux sélectionnés
  checkedFlags.forEach(checkedFlag => {
    const incompatibleFlags = FLAG_INCOMPATIBILITIES[checkedFlag];
    if (incompatibleFlags) {
      incompatibleFlags.forEach(incompatibleFlag => {
        const incompatibleOption = document.querySelector(`input[value="${incompatibleFlag}"]`)?.closest('.flag-option');
        if (incompatibleOption) {
          incompatibleOption.classList.remove('compatible');
          incompatibleOption.classList.add('incompatible');
        }
      });
    }
  });
}

// Valider la configuration globale des flags
function validateFlagConfiguration() {
  const checkedFlags = Array.from(document.querySelectorAll('input[name="flag"]:checked'))
    .map(input => input.value);
  
  let warnings = [];
  
  // Vérifier si on a un scan ping-only avec des options de détection
  if (checkedFlags.includes('-sn')) {
    const detectionFlags = ['-O', '-sV', '-A', '-sC', '--script vuln', '--script discovery'];
    const hasDetectionFlags = detectionFlags.some(flag => checkedFlags.includes(flag));
    
    if (hasDetectionFlags) {
      warnings.push("Le scan ping-only (-sn) ne permet pas la détection de ports ou services.");
    }
  }
  
  // Vérifier si on a des scripts sans scan de ports approprié
  const scriptFlags = ['-sC', '--script vuln', '--script discovery'];
  const hasScripts = scriptFlags.some(flag => checkedFlags.includes(flag));
  
  if (hasScripts && checkedFlags.includes('-sn')) {
    warnings.push("Les scripts NSE nécessitent un scan de ports actif.");
  }
  
  // Afficher les avertissements s'il y en a
  if (warnings.length > 0) {
    showFlagNotification(warnings.join(' '), 'warning');
  }
}

// Afficher une notification pour les flags
function showFlagNotification(message, type = 'info') {
  // Supprimer les anciennes notifications
  const existingNotification = document.querySelector('.flag-notification');
  if (existingNotification) {
    existingNotification.remove();
  }
  
  // Créer la nouvelle notification comme bandeau discret
  const notification = document.createElement('div');
  notification.className = `flag-notification ${type}`;
  notification.innerHTML = `
    <div class="notification-content">
      <i class="fas ${getNotificationIcon(type)}"></i>
      <span>${message}</span>
      <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
        <i class="fas fa-times"></i>
      </button>
    </div>
  `;
  
  // Ajouter en haut de la modal comme bandeau
  const modalContent = document.querySelector('.modal-content .step-content');
  if (modalContent) {
    modalContent.insertBefore(notification, modalContent.firstChild);
    
    // Auto-suppression après 6 secondes (plus long pour laisser le temps de lire)
    setTimeout(() => {
      if (notification.parentElement) {
        notification.remove();
      }
    }, 6000);
  }
}

// Obtenir l'icône appropriée pour le type de notification
function getNotificationIcon(type) {
  switch (type) {
    case 'warning': return 'fa-exclamation-triangle';
    case 'error': return 'fa-times-circle';
    case 'success': return 'fa-check-circle';
    default: return 'fa-info-circle';
  }
}

// Fonction pour réinitialiser tous les flags aux valeurs par défaut
window.resetFlags = function() {
  // Décocher tous les flags
  document.querySelectorAll('input[name="flag"]').forEach(input => {
    input.checked = false;
  });
  
  // Remettre les valeurs par défaut
  document.querySelector('input[value="-sS"]').checked = true; // TCP SYN par défaut
  document.querySelector('input[value="-T3"]').checked = true; // Timing normal par défaut
  
  // Mettre à jour les états visuels
  updateFlagVisualStates();
  
  // Supprimer les notifications
  const notification = document.querySelector('.flag-notification');
  if (notification) {
    notification.remove();
  }
  
  // Régénérer la commande si on est à l'étape 3
  if (currentStep === 3) {
    generateNmapCommand();
  }
}

// Fonction pour obtenir des recommandations de flags
window.getRecommendations = function() {
  const recommendations = [
    {
      title: "Scan rapide et discret",
      flags: ["-sS", "-T2", "-F"],
      description: "Idéal pour une reconnaissance initiale sans être détecté. Utilise un timing lent et ne scanne que les 100 ports les plus courants.",
      useCase: "Reconnaissance préliminaire, environnements sensibles"
    },
    {
      title: "Scan complet et détaillé", 
      flags: ["-sS", "-sV", "-O", "-sC", "-T3"],
      description: "Analyse complète avec détection OS, services et scripts par défaut. Équilibre entre rapidité et discrétion.",
      useCase: "Audit de sécurité standard, analyse approfondie"
    },
    {
      title: "Scan de vulnérabilités",
      flags: ["-sS", "-sV", "--script vuln", "-T3"],
      description: "Recherche spécifique de vulnérabilités connues avec détection des versions de services.",
      useCase: "Évaluation des risques, pentest"
    },
    {
      title: "Découverte réseau uniquement",
      flags: ["-sn", "-T4"],
      description: "Découvre les hôtes actifs sans scanner les ports. Rapide pour cartographier un réseau.",
      useCase: "Cartographie réseau, inventaire des équipements"
    },
    {
      title: "Scan intensif tous ports",
      flags: ["-sS", "-p-", "-sV", "-O", "-T4"],
      description: "Scanne tous les 65535 ports avec détection OS et services. Plus long mais exhaustif.",
      useCase: "Audit de sécurité complet, recherche de services cachés"
    },
    {
      title: "Scan UDP + TCP combiné",
      flags: ["-sS", "-sU", "-sV", "--top-ports 1000", "-T3"],
      description: "Combine scan TCP et UDP sur les ports les plus courants. Détecte les services UDP souvent oubliés.",
      useCase: "Audit complet incluant services UDP (DNS, DHCP, SNMP)"
    },
    {
      title: "Scan furtif maximum",
      flags: ["-sS", "-T0", "-f"],
      description: "Scan extrêmement lent et discret avec fragmentation des paquets pour éviter la détection.",
      useCase: "Environnements avec IDS/IPS actifs"
    },
    {
      title: "Reconnaissance approfondie",
      flags: ["-sS", "-sV", "-O", "--script discovery", "--top-ports 1000", "-T3"],
      description: "Collecte d'informations maximales avec scripts de reconnaissance sur les ports courants.",
      useCase: "Phase de reconnaissance en pentest"
    },
    {
      title: "Scan rapide pour CI/CD",
      flags: ["-sS", "-F", "-T5"],
      description: "Scan très rapide pour intégration dans des pipelines automatisés. Timing agressif.",
      useCase: "Tests automatisés, monitoring continu"
    },
    {
      title: "Audit de compliance",
      flags: ["-sS", "-sV", "-O", "-sC", "--script vuln", "-T2"],
      description: "Configuration complète pour audits de conformité avec timing respectueux.",
      useCase: "Audits réglementaires, conformité sécurité"
    }
  ];
  
  showRecommendationsModal(recommendations);
}

// Afficher la modal des recommandations
function showRecommendationsModal(recommendations) {
  const modal = document.createElement('div');
  modal.className = 'recommendations-modal';
  modal.innerHTML = `
    <div class="modal-overlay" onclick="this.parentElement.remove()"></div>
    <div class="modal-content">
      <div class="modal-header">
        <h3><i class="fas fa-lightbulb"></i> Recommandations de configuration Nmap</h3>
        <button class="modal-close" onclick="this.closest('.recommendations-modal').remove()">
          <i class="fas fa-times"></i>
        </button>
      </div>
      <div class="modal-body">
        <p class="recommendations-intro">
          Choisissez une configuration prédéfinie adaptée à votre cas d'usage, ou inspirez-vous de ces exemples pour créer votre propre combinaison.
        </p>
        <div class="recommendations-grid">
          ${recommendations.map((rec, index) => `
            <div class="recommendation-item" data-category="${getCategoryFromFlags(rec.flags)}">
              <div class="recommendation-header">
                <h4>${rec.title}</h4>
                <span class="recommendation-category">${getCategoryLabel(getCategoryFromFlags(rec.flags))}</span>
              </div>
              <p class="recommendation-description">${rec.description}</p>
              <div class="recommendation-use-case">
                <strong>Cas d'usage :</strong> ${rec.useCase}
              </div>
              <div class="recommendation-flags">
                ${rec.flags.map(flag => `<code>${flag}</code>`).join(' ')}
              </div>
              <button class="btn-primary recommendation-apply" onclick="applyRecommendation(${JSON.stringify(rec.flags).replace(/"/g, '&quot;')})">
                <i class="fas fa-download"></i>
                Appliquer cette configuration
              </button>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
  
  document.body.appendChild(modal);
}

// Obtenir la catégorie d'une recommandation basée sur ses flags
function getCategoryFromFlags(flags) {
  if (flags.includes('-sn')) return 'discovery';
  if (flags.includes('--script vuln')) return 'security';
  if (flags.includes('-T0') || flags.includes('-T1')) return 'stealth';
  if (flags.includes('-T4') || flags.includes('-T5')) return 'speed';
  if (flags.includes('-p-')) return 'comprehensive';
  return 'standard';
}

// Obtenir le label d'une catégorie
function getCategoryLabel(category) {
  const labels = {
    'discovery': 'Découverte',
    'security': 'Sécurité',
    'stealth': 'Furtif',
    'speed': 'Rapide',
    'comprehensive': 'Complet',
    'standard': 'Standard'
  };
  return labels[category] || 'Standard';
}

// Appliquer une recommandation
window.applyRecommendation = function(flags) {
  // Réinitialiser tous les flags
  document.querySelectorAll('input[name="flag"], input[name="timing"]').forEach(input => {
    input.checked = false;
  });
  
  // Appliquer les flags recommandés
  flags.forEach(flag => {
    const input = document.querySelector(`input[value="${flag}"]`);
    if (input) {
      input.checked = true;
    }
  });
  
  // Mettre à jour les états visuels
  updateFlagVisualStates();
  
  // Fermer la modal
  document.querySelector('.recommendations-modal').remove();
  
  // Régénérer la commande si on est à l'étape 3
  if (currentStep === 3) {
    generateNmapCommand();
  }
  
  showFlagNotification('Configuration appliquée avec succès !', 'success');
}

// ==================== NETWORK MAPPING SECTION ====================

function initNetworkMapping() {
  console.log('🚀 initNetworkMapping called');
  
  const networkTableObserver = document.getElementById('networkTableObserver');
  if (!networkTableObserver) return;

  // Observer pour détecter quand l'observer du tableau réseau devient visible
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        triggerDataFlowAnimation();
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -20% 0px'
  });

  observer.observe(networkTableObserver);

  // Observer pour détecter les données du tableau réseau
  observeNetworkTableData();

  // Event listener pour le bouton de cartographie
  const mappingBtn = document.getElementById('startMappingBtn');
  
  if (mappingBtn) {
    mappingBtn.addEventListener('click', startNetworkMapping);
    console.log('🔗 Event listener attached to startMappingBtn');
  } else {
    console.error('❌ startMappingBtn not found in DOM!');
  }
  
  // Vérification initiale des données réseau
  setTimeout(() => {
    checkForNetworkData();
  }, 100);
}

function observeNetworkTableData() {
  const networkTableWrapper = document.querySelector('.network-table-wrapper');
  if (!networkTableWrapper) return;

  // Observer les changements dans le conteneur du tableau réseau
  const tableObserver = new MutationObserver((mutations) => {
    let shouldCheck = false;
    mutations.forEach((mutation) => {
      if (mutation.type === 'childList') {
        // Vérifier si des éléments .table-row ou .network-section ont été ajoutés/supprimés
        mutation.addedNodes.forEach(node => {
          if (node.nodeType === 1 && 
              (node.classList?.contains('network-section') || 
               node.querySelector?.('.table-row'))) {
            shouldCheck = true;
          }
        });
        mutation.removedNodes.forEach(node => {
          if (node.nodeType === 1 && 
              (node.classList?.contains('network-section') || 
               node.querySelector?.('.table-row'))) {
            shouldCheck = true;
          }
        });
      }
    });
    
    if (shouldCheck) {
      // Petite pause pour s'assurer que le DOM est mis à jour
      setTimeout(checkForNetworkData, 50);
    }
  });

  tableObserver.observe(networkTableWrapper, {
    childList: true,
    subtree: true
  });

  // Vérification initiale
  checkForNetworkData();
}

function checkForNetworkData() {
  const deviceRows = document.querySelectorAll('.table-row');
  const hasData = deviceRows.length > 0;
  
  console.log('🔍 checkForNetworkData: Found', deviceRows.length, 'devices');
  
  updateMappingWidgetState(hasData);
}

function updateMappingWidgetState(hasData) {
  const mappingWidget = document.querySelector('.mapping-grid');
  const mappingStatus = document.querySelector('.widget-status');
  const mappingBtn = document.getElementById('startMappingBtn');
  const mappingBtnHelp = document.getElementById('mappingBtnHelp');

  console.log('🎛️ updateMappingWidgetState: hasData =', hasData);

  if (mappingWidget) {
    if (hasData) {
      mappingWidget.classList.add('powered');
    } else {
      mappingWidget.classList.remove('powered');
    }
  }

  if (mappingStatus) {
    if (hasData) {
      mappingStatus.classList.add('powered');
      mappingStatus.innerHTML = '<i class="fas fa-plug"></i><span>Données réseau disponibles</span>';
    } else {
      mappingStatus.classList.remove('powered');
      mappingStatus.innerHTML = '<i class="fas fa-plug"></i><span>En attente de données</span>';
    }
  }

  if (mappingBtn) {
    if (hasData) {
      mappingBtn.disabled = false;
      mappingBtn.classList.add('enabled');
      console.log('✅ Bouton de mapping activé !');
    } else {
      mappingBtn.disabled = true;
      mappingBtn.classList.remove('enabled');
      console.log('❌ Bouton de mapping désactivé');
    }
  } else {
    console.log('⚠️ Bouton de mapping introuvable !');
  }

  if (mappingBtnHelp) {
    if (hasData) {
      mappingBtnHelp.style.visibility = 'hidden';
      mappingBtnHelp.style.height = '0';
    } else {
      mappingBtnHelp.style.visibility = 'visible';
      mappingBtnHelp.style.height = '';
    }
  }

  // Activer/désactiver l'effet de respiration synchronisée
  if (hasData) {
    activateBreathingEffect();
  } else {
    deactivateBreathingEffect();
  }
}

function activateBreathingEffect() {
  // Ajouter les classes pour activer l'effet de respiration
  const sourceElement = document.querySelector('.network-table-container');
  const targetElement = document.querySelector('.mapping-screen');
  
  if (sourceElement && targetElement) {
    sourceElement.classList.add('active', 'connected');
    targetElement.classList.add('active', 'connected');
  }
}

function deactivateBreathingEffect() {
  // Retirer les classes pour désactiver l'effet de respiration
  const sourceElement = document.querySelector('.network-table-container');
  const targetElement = document.querySelector('.mapping-screen');
  
  if (sourceElement && targetElement) {
    sourceElement.classList.remove('active', 'connected');
    targetElement.classList.remove('active', 'connected');
  }
}

// Fonction supprimée - le flux de données est maintenant automatique

function calculateScrollProgress() {
  const networkTable = document.querySelector('.network-table-container');
  const mappingSection = document.querySelector('.network-mapping-section');
  
  if (!networkTable || !mappingSection) return 0;
  
  const tableRect = networkTable.getBoundingClientRect();
  const mappingRect = mappingSection.getBoundingClientRect();
  
  // Si le tableau n'est plus visible (scroll passé), progression maximale
  if (tableRect.bottom < 0) return 1;
  
  // Si la section mapping n'est pas encore visible, progression nulle
  if (mappingRect.top > window.innerHeight) return 0;
  
  // Calculer la progression entre quand le tableau commence à sortir et quand la section mapping est visible
  const totalDistance = window.innerHeight + mappingRect.height;
  const currentDistance = window.innerHeight - tableRect.bottom;
  
  return Math.max(0, Math.min(1, currentDistance / totalDistance));
}

function startNetworkMapping() {
  console.log('🎯 startNetworkMapping called!');
  
  const networkMap = document.getElementById('networkMap');
  const mappingBtn = document.getElementById('startMappingBtn');
  
  console.log('networkMap element:', networkMap);
  console.log('mappingBtn element:', mappingBtn);
  
  if (!networkMap) {
    console.error('❌ networkMap not found!');
    return;
  }
  
  if (!mappingBtn) {
    console.error('❌ mappingBtn not found!');
    return;
  }

  console.log('🚀 Creating ULTRA SIMPLE network map...');

  // Version ultra-simple qui force les dimensions
  createUltraSimpleMap(networkMap);
}

function createUltraSimpleMap(container) {
  console.log('🧪 Creating enhanced network map...');
  
  // Ajouter les animations CSS pour les connexions
  if (!document.getElementById('network-animations')) {
    const style = document.createElement('style');
    style.id = 'network-animations';
    style.textContent = `
      @keyframes drawLine {
        to {
          stroke-dashoffset: 0;
        }
      }
      
      @keyframes pulse {
        0%, 100% { opacity: 0.6; }
        50% { opacity: 1; }
      }
    `;
    document.head.appendChild(style);
  }
  
  // Forcer les dimensions du container avec fond quadrillé
  container.style.cssText = `
    width: 1000px !important;
    height: 700px !important;
    position: relative !important;
    border: 2px solid #60a5fa !important;
    border-radius: 12px !important;
    background: #1a1a2e !important;
    margin: 20px auto !important;
    overflow: hidden !important;
    cursor: grab !important;
  `;
  
  // Vider le container
  container.innerHTML = '';
  
  // Créer le fond quadrillé avec SVG
  const gridSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  gridSvg.setAttribute('width', '100%');
  gridSvg.setAttribute('height', '100%');
  gridSvg.style.cssText = `
    position: absolute !important;
    top: 0 !important;
    left: 0 !important;
    z-index: 1 !important;
    pointer-events: none !important;
  `;
  
  // Créer le pattern de grille
  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
  const pattern = document.createElementNS('http://www.w3.org/2000/svg', 'pattern');
  pattern.setAttribute('id', 'grid');
  pattern.setAttribute('width', '30');
  pattern.setAttribute('height', '30');
  pattern.setAttribute('patternUnits', 'userSpaceOnUse');
  
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', 'M 30 0 L 0 0 0 30');
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke', 'rgba(96, 165, 250, 0.1)');
  path.setAttribute('stroke-width', '1');
  
  pattern.appendChild(path);
  defs.appendChild(pattern);
  gridSvg.appendChild(defs);
  
  const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  rect.setAttribute('width', '100%');
  rect.setAttribute('height', '100%');
  rect.setAttribute('fill', 'url(#grid)');
  gridSvg.appendChild(rect);
  
  container.appendChild(gridSvg);
  
  // Créer le canvas de navigation
  const canvas = document.createElement('div');
  canvas.style.cssText = `
    position: absolute !important;
    top: 0 !important;
    left: 0 !important;
    width: 100% !important;
    height: 100% !important;
    transform-origin: center center !important;
    transition: transform 0.2s ease !important;
    z-index: 10 !important;
  `;
  
  container.appendChild(canvas);
  
  // Extraire les données réelles de la table IP
  const realDevices = extractRealNetworkData();
  console.log('📊 Real devices extracted:', realDevices);
  
  if (realDevices.length === 0) {
    console.log('⚠️ No real devices found, using demo data');
    realDevices.push(
      { name: 'Router', ip: '192.168.1.1', type: 'Router', network: '192.168.1.0/24' },
      { name: 'Switch', ip: '192.168.1.2', type: 'Switch', network: '192.168.1.0/24' },
      { name: 'Server', ip: '192.168.1.10', type: 'Server', network: '192.168.1.0/24' },
      { name: 'PC-1', ip: '192.168.1.20', type: 'Computer', network: '192.168.1.0/24' },
      { name: 'PC-2', ip: '192.168.1.21', type: 'Computer', network: '192.168.1.0/24' }
    );
  }
  
  // Organiser les équipements par réseau et par type
  const networkTopology = organizeNetworkTopology(realDevices);
  console.log('🏗️ Network topology organized:', networkTopology);
  
  // Créer les éléments visuels avec style Cisco
  createCiscoStyleDevices(canvas, networkTopology);
  
  // Créer les connexions intelligentes
  createIntelligentConnections(canvas, networkTopology);
  
  // Les connexions sont maintenant créées par createIntelligentConnections
  
  // Variables pour la navigation
  let isDragging = false;
  let startX = 0, startY = 0;
  let currentX = 0, currentY = 0;
  let scale = 1;
  
  // Gestion du drag (pan)
  container.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.clientX - currentX;
    startY = e.clientY - currentY;
    container.style.cursor = 'grabbing';
    e.preventDefault();
  });
  
  container.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    
    currentX = e.clientX - startX;
    currentY = e.clientY - startY;
    
    canvas.style.transform = `translate(${currentX}px, ${currentY}px) scale(${scale})`;
    e.preventDefault();
  });
  
  container.addEventListener('mouseup', () => {
    isDragging = false;
    container.style.cursor = 'grab';
  });
  
  container.addEventListener('mouseleave', () => {
    isDragging = false;
    container.style.cursor = 'grab';
  });
  
  // Gestion du zoom avec la molette
  container.addEventListener('wheel', (e) => {
    e.preventDefault();
    
    const rect = container.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const zoomFactor = e.deltaY > 0 ? 0.9 : 1.1;
    scale *= zoomFactor;
    
    // Limiter le zoom
    scale = Math.max(0.3, Math.min(3, scale));
    
    canvas.style.transform = `translate(${currentX}px, ${currentY}px) scale(${scale})`;
  });
  
  // Ajouter les contrôles de navigation
  const controls = document.createElement('div');
  controls.style.cssText = `
    position: absolute !important;
    top: 15px !important;
    right: 15px !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
    z-index: 100 !important;
  `;
  
  // Bouton reset view
  const resetBtn = document.createElement('button');
  resetBtn.style.cssText = `
    background: rgba(96, 165, 250, 0.9) !important;
    border: none !important;
    color: white !important;
    padding: 10px !important;
    border-radius: 6px !important;
    cursor: pointer !important;
    font-size: 14px !important;
    min-width: 40px !important;
    backdrop-filter: blur(10px) !important;
    transition: all 0.2s ease !important;
  `;
  resetBtn.innerHTML = '<i class="fas fa-home"></i>';
  resetBtn.title = 'Recentrer la vue';
  resetBtn.addEventListener('click', () => {
    currentX = 0;
    currentY = 0;
    scale = 1;
    canvas.style.transform = 'translate(0px, 0px) scale(1)';
  });
  
  // Boutons zoom
  const zoomInBtn = document.createElement('button');
  zoomInBtn.style.cssText = resetBtn.style.cssText;
  zoomInBtn.innerHTML = '<i class="fas fa-plus"></i>';
  zoomInBtn.title = 'Zoom avant';
  zoomInBtn.addEventListener('click', () => {
    scale *= 1.2;
    scale = Math.min(3, scale);
    canvas.style.transform = `translate(${currentX}px, ${currentY}px) scale(${scale})`;
  });
  
  const zoomOutBtn = document.createElement('button');
  zoomOutBtn.style.cssText = resetBtn.style.cssText;
  zoomOutBtn.innerHTML = '<i class="fas fa-minus"></i>';
  zoomOutBtn.title = 'Zoom arrière';
  zoomOutBtn.addEventListener('click', () => {
    scale *= 0.8;
    scale = Math.max(0.3, scale);
    canvas.style.transform = `translate(${currentX}px, ${currentY}px) scale(${scale})`;
  });
  
  // Effets hover pour les boutons
  [resetBtn, zoomInBtn, zoomOutBtn].forEach(btn => {
    btn.addEventListener('mouseenter', () => {
      btn.style.background = 'rgba(96, 165, 250, 1)';
      btn.style.transform = 'scale(1.05)';
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.background = 'rgba(96, 165, 250, 0.9)';
      btn.style.transform = 'scale(1)';
    });
  });
  
  controls.appendChild(resetBtn);
  controls.appendChild(zoomInBtn);
  controls.appendChild(zoomOutBtn);
  container.appendChild(controls);
  
  // Ajouter un titre fixe
  const title = document.createElement('div');
  title.style.cssText = `
    position: absolute !important;
    top: 15px !important;
    left: 15px !important;
    color: white !important;
    font-size: 16px !important;
    font-weight: bold !important;
    z-index: 100 !important;
    background: rgba(15, 23, 42, 0.9) !important;
    padding: 10px 15px !important;
    border-radius: 8px !important;
    border: 1px solid rgba(96, 165, 250, 0.3) !important;
    backdrop-filter: blur(10px) !important;
  `;
  title.innerHTML = '<i class="fas fa-project-diagram" style="margin-right: 8px;"></i>Cartographie Réseau Interactive';
  container.appendChild(title);
  
  // Ajouter des instructions
  const instructions = document.createElement('div');
  instructions.style.cssText = `
    position: absolute !important;
    bottom: 15px !important;
    left: 15px !important;
    color: rgba(255, 255, 255, 0.7) !important;
    font-size: 12px !important;
    z-index: 100 !important;
    background: rgba(15, 23, 42, 0.8) !important;
    padding: 8px 12px !important;
    border-radius: 6px !important;
    border: 1px solid rgba(96, 165, 250, 0.2) !important;
  `;
  instructions.innerHTML = '🖱️ Glissez pour naviguer • 🎛️ Molette pour zoomer';
  container.appendChild(instructions);
  
  console.log('✅ Enhanced map created with', realDevices.length, 'devices and navigation controls');
}

function extractRealNetworkData() {
  const devices = [];
  
  try {
    // Chercher toutes les lignes de la table des devices
    const deviceRows = document.querySelectorAll('.table-row, tr[data-device], .device-row');
    
    console.log('🔍 Found', deviceRows.length, 'potential device rows');
    
    deviceRows.forEach((row, index) => {
      try {
        // Essayer différents sélecteurs pour extraire les données
        const ipElement = row.querySelector('.ip-address, .ip, td.ip, [data-ip]') || 
                         row.querySelector('td:nth-child(1), .cell:nth-child(1)');
        const hostnameElement = row.querySelector('.hostname, .device-name, td.hostname, [data-hostname]') ||
                               row.querySelector('td:nth-child(2), .cell:nth-child(2)');
        const typeElement = row.querySelector('.device-type, .type, td.type, [data-type]') ||
                           row.querySelector('.device-info span:last-child, td:nth-child(3)');
        
        const ip = ipElement?.textContent?.trim() || '';
        let hostname = hostnameElement?.textContent?.trim() || '';
        let deviceType = typeElement?.textContent?.trim() || '';
        
        // Nettoyer et normaliser les données
        if (ip && ip.match(/^\d+\.\d+\.\d+\.\d+$/)) {
          // Si pas de hostname, générer un nom basé sur l'IP
          if (!hostname || hostname === '-' || hostname === 'N/A') {
            hostname = `Device-${ip.split('.').slice(-1)[0]}`;
          }
          
          // Normaliser le type d'équipement
          deviceType = normalizeDeviceType(deviceType, ip);
          
          // Calculer le réseau
          const network = ip.split('.').slice(0, 3).join('.') + '.0/24';
          
          const device = {
            ip: ip,
            name: hostname,
            type: deviceType,
            network: network,
            originalRow: row
          };
          
          devices.push(device);
          console.log(`✅ Extracted device: ${device.name} (${device.ip}) - ${device.type}`);
        } else {
          console.log(`⚠️ Skipped row ${index} - invalid or missing IP: "${ip}"`);
        }
      } catch (error) {
        console.log(`❌ Error processing row ${index}:`, error);
      }
    });
  } catch (error) {
    console.error('❌ Error extracting network data:', error);
  }
  
  return devices;
}

function normalizeDeviceType(type, ip) {
  if (!type || type === '-' || type === 'N/A') {
    // Deviner le type basé sur l'IP
    const lastOctet = parseInt(ip.split('.').pop());
    if (lastOctet === 1) return 'Router';
    if (lastOctet >= 2 && lastOctet <= 10) return 'Switch';
    if (lastOctet >= 10 && lastOctet <= 50) return 'Server';
    return 'Computer';
  }
  
  const typeMap = {
    'router': 'Router',
    'switch': 'Switch', 
    'hub': 'Switch',
    'server': 'Server',
    'computer': 'Computer',
    'pc': 'Computer',
    'laptop': 'Computer',
    'workstation': 'Computer',
    'printer': 'Printer',
    'firewall': 'Firewall',
    'access point': 'AccessPoint',
    'ap': 'AccessPoint'
  };
  
  const lowerType = type.toLowerCase();
  for (const [key, value] of Object.entries(typeMap)) {
    if (lowerType.includes(key)) {
      return value;
    }
  }
  
  return 'Computer'; // Default
}

function organizeNetworkTopology(devices) {
  const topology = {
    networks: {},
    hierarchy: {
      routers: [],
      switches: [],
      servers: [],
      computers: [],
      others: []
    }
  };
  
  // Grouper par réseau
  devices.forEach(device => {
    if (!topology.networks[device.network]) {
      topology.networks[device.network] = [];
    }
    topology.networks[device.network].push(device);
    
    // Classer par type pour la hiérarchie
    switch (device.type) {
      case 'Router':
        topology.hierarchy.routers.push(device);
        break;
      case 'Switch':
        topology.hierarchy.switches.push(device);
        break;
      case 'Server':
        topology.hierarchy.servers.push(device);
        break;
      case 'Computer':
        topology.hierarchy.computers.push(device);
        break;
      default:
        topology.hierarchy.others.push(device);
    }
  });
  
  // Calculer les positions selon la topologie réseau
  const positions = calculateCiscoStylePositions(topology);
  
  return { topology, positions };
}

function calculateCiscoStylePositions(topology) {
  const positions = {};
  const canvasWidth = 1200; // Augmenter la taille pour plus d'espace
  const canvasHeight = 800;
  
  // Organiser par réseaux d'abord
  const networks = Object.keys(topology.networks);
  const networkLayout = calculateNetworkLayout(networks, canvasWidth, canvasHeight);
  
  // Pour chaque réseau, positionner les équipements de manière structurée
  networks.forEach((networkRange, networkIndex) => {
    const networkDevices = topology.networks[networkRange];
    const layout = networkLayout[networkRange];
    
    // Séparer par type d'équipement dans ce réseau
    const networkHierarchy = {
      routers: networkDevices.filter(d => d.type === 'Router'),
      switches: networkDevices.filter(d => d.type === 'Switch'),
      servers: networkDevices.filter(d => d.type === 'Server'),
      computers: networkDevices.filter(d => d.type === 'Computer'),
      others: networkDevices.filter(d => !['Router', 'Switch', 'Server', 'Computer'].includes(d.type))
    };
    
    // Positionner de manière hiérarchique dans chaque zone de réseau
    positionDevicesInNetwork(positions, networkHierarchy, layout, networkRange);
  });
  
  return positions;
}

function calculateNetworkLayout(networks, canvasWidth, canvasHeight) {
  const layout = {};
  const networkCount = networks.length;
  
  if (networkCount === 1) {
    // Un seul réseau - centré
    layout[networks[0]] = {
      centerX: canvasWidth / 2,
      centerY: canvasHeight / 2,
      width: canvasWidth * 0.8,
      height: canvasHeight * 0.8,
      color: '#1e40af'
    };
  } else if (networkCount === 2) {
    // Deux réseaux - côte à côte
    networks.forEach((network, index) => {
      layout[network] = {
        centerX: (canvasWidth / 4) + (index * canvasWidth / 2),
        centerY: canvasHeight / 2,
        width: canvasWidth * 0.35,
        height: canvasHeight * 0.7,
        color: index === 0 ? '#1e40af' : '#7c3aed'
      };
    });
  } else {
    // Plusieurs réseaux - grille
    const cols = Math.ceil(Math.sqrt(networkCount));
    const rows = Math.ceil(networkCount / cols);
    
    networks.forEach((network, index) => {
      const col = index % cols;
      const row = Math.floor(index / cols);
      
      layout[network] = {
        centerX: (canvasWidth / cols) * (col + 0.5),
        centerY: (canvasHeight / rows) * (row + 0.5),
        width: (canvasWidth / cols) * 0.8,
        height: (canvasHeight / rows) * 0.8,
        color: getNetworkColor(index)
      };
    });
  }
  
  return layout;
}

function positionDevicesInNetwork(positions, hierarchy, layout, networkRange) {
  const { centerX, centerY, width, height } = layout;
  const margin = 100;
  
  // Zones dans le réseau (hiérarchie verticale)
  const zones = {
    core: { y: centerY - height/3, height: height/6 },      // Routeurs en haut
    distribution: { y: centerY - height/6, height: height/6 }, // Switches au milieu-haut
    servers: { y: centerY, height: height/6 },              // Serveurs au milieu
    access: { y: centerY + height/6, height: height/3 },     // Ordinateurs en bas
    others: { y: centerY + height/3, height: height/6 }      // Autres en bas
  };
  
  // Positionner chaque type d'équipement
  positionDeviceGroup(positions, hierarchy.routers, centerX, zones.core, width - margin, 'core', networkRange);
  positionDeviceGroup(positions, hierarchy.switches, centerX, zones.distribution, width - margin, 'distribution', networkRange);
  positionDeviceGroup(positions, hierarchy.servers, centerX, zones.servers, width - margin, 'servers', networkRange);
  positionDeviceGroup(positions, hierarchy.computers, centerX, zones.access, width - margin, 'access', networkRange);
  positionDeviceGroup(positions, hierarchy.others, centerX, zones.others, width - margin, 'others', networkRange);
}

function positionDeviceGroup(positions, devices, centerX, zone, zoneWidth, layer, networkRange) {
  if (devices.length === 0) return;
  
  const deviceWidth = 90; // Largeur d'un device + marge
  const maxPerRow = Math.floor(zoneWidth / deviceWidth);
  const rows = Math.ceil(devices.length / maxPerRow);
  
  devices.forEach((device, index) => {
    const row = Math.floor(index / maxPerRow);
    const col = index % maxPerRow;
    const devicesInThisRow = Math.min(maxPerRow, devices.length - (row * maxPerRow));
    
    // Centrer chaque ligne
    const startX = centerX - ((devicesInThisRow - 1) * deviceWidth) / 2;
    const x = startX + (col * deviceWidth);
    const y = zone.y + (row * (zone.height / Math.max(1, rows)));
    
    positions[device.ip] = {
      x: x,
      y: y,
      layer: layer,
      device: device,
      network: networkRange
    };
  });
}

function getNetworkColor(index) {
  const colors = [
    '#1e40af', // bleu
    '#7c3aed', // violet  
    '#059669', // vert
    '#dc2626', // rouge
    '#ea580c', // orange
    '#0891b2', // cyan
    '#7c2d12', // marron
    '#4338ca'  // indigo
  ];
  return colors[index % colors.length];
}

function createCiscoStyleDevices(canvas, networkTopology) {
  const positions = networkTopology.positions;
  const topology = networkTopology.topology;
  const networks = Object.keys(topology.networks);
  
  // Créer d'abord les groupes visuels pour chaque réseau  
  networks.forEach((networkRange, index) => {
    createNetworkGroup(canvas, networkRange, networkTopology, index);
  });
  
  // Créer tous les devices avec positionnement absolu
  Object.values(positions).forEach(position => {
    const device = position.device;
    const element = createCiscoDeviceElement(device, position);
    canvas.appendChild(element);
  });
}

function createNetworkGroup(canvas, networkRange, networkTopology, networkIndex) {
  const networks = Object.keys(networkTopology.topology.networks);
  const layout = calculateNetworkLayout(networks, 1200, 800);
  const networkLayout = layout[networkRange];
  
  if (!networkLayout) return;
  
  // Conteneur principal du réseau
  const networkGroup = document.createElement('div');
  networkGroup.className = 'network-group';
  networkGroup.setAttribute('data-network', networkRange);
  networkGroup.style.cssText = `
    position: absolute !important;
    left: ${networkLayout.centerX - networkLayout.width/2}px !important;
    top: ${networkLayout.centerY - networkLayout.height/2}px !important;
    width: ${networkLayout.width}px !important;
    height: ${networkLayout.height}px !important;
    border: 2px solid ${networkLayout.color} !important;
    border-radius: 15px !important;
    background: linear-gradient(135deg, ${networkLayout.color}08, ${networkLayout.color}15) !important;
    z-index: 5 !important;
    pointer-events: none !important;
  `;
  
  // En-tête du réseau
  const networkHeader = document.createElement('div');
  networkHeader.style.cssText = `
    position: absolute !important;
    top: -15px !important;
    left: 20px !important;
    background: ${networkLayout.color} !important;
    color: white !important;
    padding: 5px 15px !important;
    border-radius: 20px !important;
    font-size: 12px !important;
    font-weight: bold !important;
    z-index: 10 !important;
    box-shadow: 0 2px 8px rgba(0,0,0,0.3) !important;
  `;
  networkHeader.textContent = `Réseau ${networkRange}`;
  
  // Conteneur pour les devices du réseau
  const devicesContainer = document.createElement('div');
  devicesContainer.className = 'network-devices';
  devicesContainer.style.cssText = `
    position: absolute !important;
    top: 0 !important;
    left: 0 !important;
    width: 100% !important;
    height: 100% !important;
    pointer-events: auto !important;
  `;
  
  // Zones de couches avec labels
  const layers = [
    { name: 'Core', y: networkLayout.height * 0.1, color: '#ef4444' },
    { name: 'Distribution', y: networkLayout.height * 0.3, color: '#22c55e' },
    { name: 'Servers', y: networkLayout.height * 0.5, color: '#3b82f6' },
    { name: 'Access', y: networkLayout.height * 0.7, color: '#f59e0b' }
  ];
  
  layers.forEach(layer => {
    const layerLabel = document.createElement('div');
    layerLabel.style.cssText = `
      position: absolute !important;
      left: 10px !important;
      top: ${layer.y}px !important;
      background: rgba(0,0,0,0.7) !important;
      color: ${layer.color} !important;
      padding: 3px 8px !important;
      border-radius: 10px !important;
      font-size: 10px !important;
      font-weight: bold !important;
      z-index: 15 !important;
      border: 1px solid ${layer.color}40 !important;
    `;
    layerLabel.textContent = layer.name;
    devicesContainer.appendChild(layerLabel);
  });
  
  networkGroup.appendChild(networkHeader);
  networkGroup.appendChild(devicesContainer);
  canvas.appendChild(networkGroup);
}

function createCiscoDeviceElement(device, position) {
  const element = document.createElement('div');
  const deviceConfig = getCiscoDeviceConfig(device.type);
  
  element.style.cssText = `
    position: absolute !important;
    left: ${position.x - 40}px !important;
    top: ${position.y - 40}px !important;
    width: 80px !important;
    height: 80px !important;
    background: linear-gradient(135deg, ${deviceConfig.gradient}) !important;
    border: 3px solid ${deviceConfig.borderColor} !important;
    border-radius: ${deviceConfig.borderRadius} !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: center !important;
    font-weight: bold !important;
    color: white !important;
    font-size: 10px !important;
    text-align: center !important;
    cursor: pointer !important;
    z-index: 100 !important;
    box-shadow: ${deviceConfig.shadow} !important;
    transition: all 0.3s ease !important;
  `;
  
  // Icône du device
  const icon = document.createElement('div');
  icon.style.cssText = `
    font-size: 24px !important;
    color: white !important;
    margin-bottom: 4px !important;
    filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
  `;
  icon.innerHTML = deviceConfig.icon;
  
  // Nom du device
  const nameDiv = document.createElement('div');
  nameDiv.style.cssText = `
    font-size: 9px !important;
    font-weight: 600 !important;
    text-shadow: 0 1px 2px rgba(0,0,0,0.5) !important;
    line-height: 1.1 !important;
    max-width: 70px !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    white-space: nowrap !important;
  `;
  nameDiv.textContent = device.name.length > 8 ? device.name.substring(0, 8) + '...' : device.name;
  
  // IP Address
  const ipDiv = document.createElement('div');
  ipDiv.style.cssText = `
    font-size: 8px !important;
    opacity: 0.8 !important;
    text-shadow: 0 1px 2px rgba(0,0,0,0.5) !important;
  `;
  ipDiv.textContent = device.ip;
  
  element.appendChild(icon);
  element.appendChild(nameDiv);
  element.appendChild(ipDiv);
  
  // Tooltip complet
  element.title = `${device.type}: ${device.name}\\nIP: ${device.ip}\\nRéseau: ${device.network}`;
  
  // Animations et interactions
  element.addEventListener('mouseenter', function() {
    this.style.transform = 'scale(1.15) translateY(-5px)';
    this.style.boxShadow = `${deviceConfig.hoverShadow}`;
    this.style.zIndex = '200';
  });
  
  element.addEventListener('mouseleave', function() {
    this.style.transform = 'scale(1) translateY(0px)';
    this.style.boxShadow = `${deviceConfig.shadow}`;
    this.style.zIndex = '100';
  });
  
  // Click pour afficher les détails
  element.addEventListener('click', function() {
    showDeviceDetails(device, position);
  });
  
  return element;
}

function getCiscoDeviceConfig(deviceType) {
  const configs = {
    'Router': {
      icon: '<i class="fas fa-route"></i>',
      gradient: '#e74c3c 0%, #c0392b 100%',
      borderColor: '#fff',
      borderRadius: '12px',
      shadow: '0 8px 25px rgba(231, 76, 60, 0.4), 0 0 0 1px rgba(255,255,255,0.2) inset',
      hoverShadow: '0 12px 35px rgba(231, 76, 60, 0.6), 0 0 0 2px rgba(255,255,255,0.4) inset'
    },
    'Switch': {
      icon: '<i class="fas fa-network-wired"></i>',
      gradient: '#27ae60 0%, #229954 100%',
      borderColor: '#fff', 
      borderRadius: '8px',
      shadow: '0 8px 25px rgba(39, 174, 96, 0.4), 0 0 0 1px rgba(255,255,255,0.2) inset',
      hoverShadow: '0 12px 35px rgba(39, 174, 96, 0.6), 0 0 0 2px rgba(255,255,255,0.4) inset'
    },
    'Server': {
      icon: '<i class="fas fa-server"></i>',
      gradient: '#3498db 0%, #2980b9 100%',
      borderColor: '#fff',
      borderRadius: '6px',
      shadow: '0 8px 25px rgba(52, 152, 219, 0.4), 0 0 0 1px rgba(255,255,255,0.2) inset',
      hoverShadow: '0 12px 35px rgba(52, 152, 219, 0.6), 0 0 0 2px rgba(255,255,255,0.4) inset'
    },
    'Computer': {
      icon: '<i class="fas fa-desktop"></i>',
      gradient: '#f39c12 0%, #e67e22 100%',
      borderColor: '#fff',
      borderRadius: '8px',
      shadow: '0 6px 20px rgba(243, 156, 18, 0.3), 0 0 0 1px rgba(255,255,255,0.2) inset',
      hoverShadow: '0 10px 30px rgba(243, 156, 18, 0.5), 0 0 0 2px rgba(255,255,255,0.4) inset'
    },
    'Firewall': {
      icon: '<i class="fas fa-shield-alt"></i>',
      gradient: '#8e44ad 0%, #7d3c98 100%',
      borderColor: '#fff',
      borderRadius: '10px',
      shadow: '0 8px 25px rgba(142, 68, 173, 0.4), 0 0 0 1px rgba(255,255,255,0.2) inset',
      hoverShadow: '0 12px 35px rgba(142, 68, 173, 0.6), 0 0 0 2px rgba(255,255,255,0.4) inset'
    },
    'Printer': {
      icon: '<i class="fas fa-print"></i>',
      gradient: '#95a5a6 0%, #7f8c8d 100%',
      borderColor: '#fff',
      borderRadius: '6px',
      shadow: '0 6px 20px rgba(149, 165, 166, 0.3), 0 0 0 1px rgba(255,255,255,0.2) inset',
      hoverShadow: '0 10px 30px rgba(149, 165, 166, 0.5), 0 0 0 2px rgba(255,255,255,0.4) inset'
    }
  };
  
  return configs[deviceType] || configs['Computer'];
}

function createIntelligentConnections(canvas, networkTopology) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', '1200');
  svg.setAttribute('height', '800');
  svg.style.cssText = `
    position: absolute !important;
    top: 0 !important;
    left: 0 !important;
    z-index: 50 !important;
    pointer-events: none !important;
  `;
  
  const positions = networkTopology.positions;
  const topology = networkTopology.topology;
  
  // Créer les connexions logiques selon la hiérarchie réseau
  
  // 1. Connecter tous les routers entre eux (backbone)
  const routers = topology.hierarchy.routers;
  for (let i = 0; i < routers.length; i++) {
    for (let j = i + 1; j < routers.length; j++) {
      createConnection(svg, positions[routers[i].ip], positions[routers[j].ip], 'backbone');
    }
  }
  
  // 2. Connecter chaque switch au router le plus proche
  topology.hierarchy.switches.forEach(switchDevice => {
    const switchPos = positions[switchDevice.ip];
    let nearestRouter = null;
    let minDistance = Infinity;
    
    routers.forEach(router => {
      const routerPos = positions[router.ip];
      const distance = Math.sqrt(Math.pow(switchPos.x - routerPos.x, 2) + Math.pow(switchPos.y - routerPos.y, 2));
      if (distance < minDistance) {
        minDistance = distance;
        nearestRouter = router;
      }
    });
    
    if (nearestRouter) {
      createConnection(svg, positions[nearestRouter.ip], switchPos, 'distribution');
    }
  });
  
  // 3. Connecter les serveurs aux switches
  topology.hierarchy.servers.forEach(server => {
    const serverPos = positions[server.ip];
    let nearestSwitch = null;
    let minDistance = Infinity;
    
    topology.hierarchy.switches.forEach(switchDevice => {
      const switchPos = positions[switchDevice.ip];
      const distance = Math.sqrt(Math.pow(serverPos.x - switchPos.x, 2) + Math.pow(serverPos.y - switchPos.y, 2));
      if (distance < minDistance) {
        minDistance = distance;
        nearestSwitch = switchDevice;
      }
    });
    
    if (nearestSwitch) {
      createConnection(svg, positions[nearestSwitch.ip], serverPos, 'server');
    }
  });
  
  // 4. Connecter les ordinateurs aux switches
  topology.hierarchy.computers.forEach(computer => {
    const computerPos = positions[computer.ip];
    let nearestSwitch = null;
    let minDistance = Infinity;
    
    topology.hierarchy.switches.forEach(switchDevice => {
      const switchPos = positions[switchDevice.ip];
      const distance = Math.sqrt(Math.pow(computerPos.x - switchPos.x, 2) + Math.pow(computerPos.y - switchPos.y, 2));
      if (distance < minDistance) {
        minDistance = distance;
        nearestSwitch = switchDevice;
      }
    });
    
    if (nearestSwitch) {
      createConnection(svg, positions[nearestSwitch.ip], computerPos, 'access');
    }
  });
  
  canvas.appendChild(svg);
}

function createConnection(svg, fromPos, toPos, connectionType) {
  const connectionConfigs = {
    'backbone': { color: '#e74c3c', width: 4, dash: '8,4', opacity: 0.8 },
    'distribution': { color: '#27ae60', width: 3, dash: '6,3', opacity: 0.7 },
    'server': { color: '#3498db', width: 3, dash: '4,2', opacity: 0.7 },
    'access': { color: '#f39c12', width: 2, dash: '3,2', opacity: 0.6 }
  };
  
  const config = connectionConfigs[connectionType] || connectionConfigs['access'];
  
  const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  line.setAttribute('x1', fromPos.x);
  line.setAttribute('y1', fromPos.y);
  line.setAttribute('x2', toPos.x);
  line.setAttribute('y2', toPos.y);
  line.setAttribute('stroke', config.color);
  line.setAttribute('stroke-width', config.width);
  line.setAttribute('stroke-dasharray', config.dash);
  line.setAttribute('opacity', config.opacity);
  line.setAttribute('stroke-linecap', 'round');
  
  // Animation de la connexion
  const length = Math.sqrt(Math.pow(toPos.x - fromPos.x, 2) + Math.pow(toPos.y - fromPos.y, 2));
  line.style.strokeDashoffset = length;
  line.style.animation = `drawLine 1s ease-out forwards`;
  
  svg.appendChild(line);
}

function showDeviceDetails(device, position) {
  // Créer un modal avec les détails du device
  const modal = document.createElement('div');
  modal.style.cssText = `
    position: fixed !important;
    top: 50% !important;
    left: 50% !important;
    transform: translate(-50%, -50%) !important;
    background: rgba(15, 23, 42, 0.95) !important;
    border: 2px solid #60a5fa !important;
    border-radius: 12px !important;
    padding: 20px !important;
    color: white !important;
    z-index: 1000 !important;
    min-width: 300px !important;
    backdrop-filter: blur(10px) !important;
    box-shadow: 0 20px 50px rgba(0,0,0,0.5) !important;
  `;
  
  modal.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
      <h3 style="margin: 0; color: #60a5fa;">${device.type}: ${device.name}</h3>
      <button onclick="this.parentElement.parentElement.remove()" style="background: #ef4444; border: none; color: white; padding: 5px 10px; border-radius: 5px; cursor: pointer;">×</button>
    </div>
    <div style="line-height: 1.5;">
      <p><strong>Adresse IP:</strong> ${device.ip}</p>
      <p><strong>Réseau:</strong> ${device.network}</p>
      <p><strong>Type:</strong> ${device.type}</p>
      <p><strong>Position:</strong> Couche ${position.layer}</p>
    </div>
  `;
  
  document.body.appendChild(modal);
  
  // Fermer en cliquant à l'extérieur
  setTimeout(() => {
    const closeModal = (e) => {
      if (!modal.contains(e.target)) {
        modal.remove();
        document.removeEventListener('click', closeModal);
      }
    };
    document.addEventListener('click', closeModal);
  }, 100);
}

function createSimpleNetworkMap(container) {
  console.log('🗺️ Creating interactive network map...');
  
  try {
    // Effacer le contenu
    container.innerHTML = '';
    container.style.position = 'relative';
    container.style.minHeight = '500px';
    container.style.background = 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)';
    container.style.borderRadius = '12px';
    container.style.overflow = 'hidden';
    container.style.border = '1px solid rgba(96, 165, 250, 0.2)';
    
    // Récupérer et organiser les données
    const devices = [];
    const rows = document.querySelectorAll('.table-row');
    
    console.log('🔍 Found', rows.length, 'devices to display');
    
    if (rows.length === 0) {
      container.innerHTML = '<div style="color: white; text-align: center; padding: 50px;">Aucun appareil détecté dans le tableau</div>';
      return;
    }
    
    // Extraire les devices et les organiser par réseau
    const networks = {};
    rows.forEach((row, index) => {
      try {
        const ip = row.querySelector('.ip-address')?.textContent?.trim() || '';
        const hostname = row.querySelector('.hostname')?.textContent?.trim() || `Device-${index + 1}`;
        const deviceType = row.querySelector('.device-info span:last-child')?.textContent?.trim() || 'Unknown';
        
        console.log(`Processing device ${index}: IP="${ip}", Host="${hostname}", Type="${deviceType}"`);
        
        if (ip) {
          // Calculer le réseau simple (ex: 192.168.1.0/24)
          const networkRange = ip.split('.').slice(0, 3).join('.') + '.0/24';
          
          if (!networks[networkRange]) {
            networks[networkRange] = [];
          }
          
          const device = { 
            ip, 
            hostname, 
            type: deviceType,
            network: networkRange
          };
          
          networks[networkRange].push(device);
          devices.push(device);
          
          console.log(`Added device to network ${networkRange}:`, device);
        } else {
          console.log(`Skipped device ${index} - no IP found`);
        }
      } catch (error) {
        console.error('Error processing row', index, error);
      }
    });
    
    if (devices.length === 0) {
      console.log('No devices found, creating demo data...');
      // Créer des données de démonstration si aucun appareil trouvé
      const demoDevices = [
        { ip: '192.168.1.1', hostname: 'router-local', type: 'Router', network: '192.168.1.0/24' },
        { ip: '192.168.1.10', hostname: 'server-web', type: 'Server', network: '192.168.1.0/24' },
        { ip: '192.168.1.20', hostname: 'pc-admin', type: 'Computer', network: '192.168.1.0/24' },
        { ip: '10.0.0.1', hostname: 'switch-core', type: 'Switch', network: '10.0.0.0/24' }
      ];
      
      devices.push(...demoDevices);
      
      // Organiser les données demo par réseau
      demoDevices.forEach(device => {
        if (!networks[device.network]) {
          networks[device.network] = [];
        }
        networks[device.network].push(device);
      });
      
      console.log('Demo data created:', devices);
    }
    
    // Créer le viewport interactif
    console.log('About to create map with:', devices.length, 'devices');
    console.log('Networks:', networks);
    console.log('Devices:', devices);
    
    createInteractiveNetworkMap(container, networks, devices);
    
    console.log('✅ Interactive map created with', devices.length, 'devices in', Object.keys(networks).length, 'networks');
    
  } catch (error) {
    console.error('❌ Error in createSimpleNetworkMap:', error);
    container.innerHTML = `<div style="color: white; padding: 20px;">Erreur: ${error.message}</div>`;
  }
}

function createInteractiveNetworkMap(container, networks, devices) {
  // Créer la structure de base
  const mapWrapper = document.createElement('div');
  mapWrapper.style.cssText = `
    position: relative;
    width: 100%;
    height: 500px;
    overflow: visible;
    cursor: grab;
    border: 3px solid red;
    background: rgba(0, 255, 0, 0.1);
  `;
  
  console.log('🔍 MapWrapper created with styles:', mapWrapper.style.cssText);
  
  // SVG pour les connexions
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', '100%');
  svg.setAttribute('height', '100%');
  svg.style.position = 'absolute';
  svg.style.top = '0';
  svg.style.left = '0';
  svg.style.pointerEvents = 'none';
  svg.style.zIndex = '1';
  
  // Canvas pour les éléments réseau
  const canvas = document.createElement('div');
  canvas.style.cssText = `
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    transform-origin: center center;
    transition: transform 0.3s ease;
    z-index: 2;
  `;
  
  // Header avec informations
  const header = document.createElement('div');
  header.style.cssText = `
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    background: rgba(15, 23, 42, 0.9);
    backdrop-filter: blur(10px);
    padding: 15px 20px;
    border-bottom: 1px solid rgba(96, 165, 250, 0.2);
    z-index: 10;
    display: flex;
    justify-content: space-between;
    align-items: center;
  `;
  
  header.innerHTML = `
    <div style="color: white;">
      <h3 style="margin: 0; font-size: 16px; font-weight: 600;">Cartographie Réseau Interactive</h3>
      <p style="margin: 5px 0 0 0; font-size: 12px; opacity: 0.7;">${devices.length} appareils • ${Object.keys(networks).length} réseaux</p>
    </div>
    <div style="display: flex; gap: 10px;">
      <button id="resetViewBtn" style="padding: 8px 12px; background: rgba(96, 165, 250, 0.2); border: 1px solid rgba(96, 165, 250, 0.3); color: #60a5fa; border-radius: 6px; cursor: pointer; font-size: 12px;">
        <i class="fas fa-home"></i> Recentrer
      </button>
      <button id="toggleConnectionsBtn" style="padding: 8px 12px; background: rgba(34, 197, 94, 0.2); border: 1px solid rgba(34, 197, 94, 0.3); color: #22c55e; border-radius: 6px; cursor: pointer; font-size: 12px;">
        <i class="fas fa-project-diagram"></i> Connexions
      </button>
    </div>
  `;
  
  mapWrapper.appendChild(svg);
  mapWrapper.appendChild(canvas);
  mapWrapper.appendChild(header);
  container.appendChild(mapWrapper);
  
  // Variables pour le pan/zoom
  let isDragging = false;
  let startX = 0, startY = 0;
  let currentX = 0, currentY = 0;
  let scale = 1;
  
  // Organiser les réseaux en groupes visuels
  const networkPositions = calculateNetworkPositions(networks);
  
  // Créer les groupes de réseaux
  createNetworkGroups(canvas, svg, networks, networkPositions);
  
  // Gestion du pan/zoom
  setupPanZoomControls(mapWrapper, canvas, svg);
  
  // Boutons de contrôle
  setupControlButtons(canvas, svg, networks, networkPositions);
  
  // Test simple - ajouter des éléments visibles directement
  console.log('🧪 Adding simple test elements...');
  const testElement = document.createElement('div');
  testElement.style.cssText = `
    position: absolute;
    top: 100px;
    left: 100px;
    width: 60px;
    height: 60px;
    background: red;
    border: 2px solid white;
    border-radius: 8px;
    z-index: 1000;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-weight: bold;
  `;
  testElement.textContent = 'TEST';
  canvas.appendChild(testElement);
  
  const testElement2 = document.createElement('div');
  testElement2.style.cssText = `
    position: absolute;
    top: 200px;
    left: 200px;
    width: 60px;
    height: 60px;
    background: green;
    border: 2px solid white;
    border-radius: 8px;
    z-index: 1000;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-weight: bold;
  `;
  testElement2.textContent = 'TEST2';
  canvas.appendChild(testElement2);
  
  console.log('🧪 Test elements added. Canvas children:', canvas.children.length);
  
  // Debug: vérifier les styles du canvas
  console.log('🔍 Canvas computed styles:');
  const canvasStyles = window.getComputedStyle(canvas);
  console.log('Canvas display:', canvasStyles.display);
  console.log('Canvas position:', canvasStyles.position);
  console.log('Canvas overflow:', canvasStyles.overflow);
  console.log('Canvas width:', canvasStyles.width);
  console.log('Canvas height:', canvasStyles.height);
  console.log('Canvas z-index:', canvasStyles.zIndex);
  
  // Debug: vérifier le contenu du canvas
  console.log('🔍 Canvas children details:');
  Array.from(canvas.children).forEach((child, index) => {
    console.log(`Child ${index}:`, {
      tagName: child.tagName,
      className: child.className,
      styles: child.style.cssText,
      visible: window.getComputedStyle(child).display !== 'none'
    });
  });
  
  // Forcer l'affichage avec un style très visible
  canvas.style.border = '3px solid yellow';
  canvas.style.background = 'rgba(255, 0, 0, 0.1)';
  
  // Test ultime : ajouter un élément très simple directement au container
  const ultimateTest = document.createElement('div');
  ultimateTest.innerHTML = '<h1 style="color: red; font-size: 24px; z-index: 9999; position: relative;">ULTIMATE TEST</h1>';
  ultimateTest.style.cssText = 'position: absolute; top: 0; left: 0; z-index: 9999; background: yellow; padding: 20px;';
  container.appendChild(ultimateTest);
  
  // Debug: vérifier les styles du container
  console.log('🔍 Container computed styles:');
  const containerStyles = window.getComputedStyle(container);
  console.log('Container display:', containerStyles.display);
  console.log('Container position:', containerStyles.position);
  console.log('Container overflow:', containerStyles.overflow);
  console.log('Container width:', containerStyles.width);
  console.log('Container height:', containerStyles.height);
  console.log('Container z-index:', containerStyles.zIndex);
  
  // Debug: vérifier la hiérarchie DOM
  console.log('🔍 DOM Hierarchy:');
  console.log('Container:', container.tagName, container.className, container.id);
  console.log('Container children count:', container.children.length);
  console.log('MapWrapper:', mapWrapper.tagName, mapWrapper.className);
  console.log('Canvas:', canvas.tagName, canvas.className);
  console.log('Canvas parent:', canvas.parentElement === mapWrapper ? 'mapWrapper' : 'other');
  
  // Debug: tester si les éléments sont vraiment dans le DOM
  setTimeout(() => {
    console.log('🔍 DOM Check après 1 seconde:');
    console.log('Container dans le DOM:', document.contains(container));
    console.log('MapWrapper dans le DOM:', document.contains(mapWrapper));
    console.log('Canvas dans le DOM:', document.contains(canvas));
    console.log('TestElement dans le DOM:', document.contains(testElement));
    console.log('TestElement2 dans le DOM:', document.contains(testElement2));
    console.log('UltimateTest dans le DOM:', document.contains(ultimateTest));
  }, 1000);
}

function calculateNetworkPositions(networks) {
  const networkKeys = Object.keys(networks);
  const positions = {};
  const centerX = 400;
  const centerY = 250;
  const radius = Math.min(150, 100 + networkKeys.length * 20);
  
  networkKeys.forEach((network, index) => {
    const angle = (index / networkKeys.length) * 2 * Math.PI;
    const x = centerX + Math.cos(angle) * radius;
    const y = centerY + Math.sin(angle) * radius;
    
    positions[network] = { x, y, devices: networks[network] };
  });
  
  return positions;
}

function createNetworkGroups(canvas, svg, networks, networkPositions) {
  console.log('🏗️ Creating network groups...');
  console.log('networkPositions:', networkPositions);
  
  Object.entries(networkPositions).forEach(([networkRange, position]) => {
    console.log(`Creating group for network: ${networkRange}`, position);
    
    // Créer le groupe de réseau
    const networkGroup = document.createElement('div');
    networkGroup.style.cssText = `
      position: absolute;
      left: ${position.x - 100}px;
      top: ${position.y - 80}px;
      width: 200px;
      min-height: 160px;
      background: rgba(30, 41, 59, 0.8);
      border: 2px solid rgba(96, 165, 250, 0.3);
      border-radius: 12px;
      padding: 15px;
      backdrop-filter: blur(5px);
    `;
    
    // Header du groupe
    const groupHeader = document.createElement('div');
    groupHeader.style.cssText = `
      color: #60a5fa;
      font-weight: 600;
      font-size: 12px;
      margin-bottom: 12px;
      text-align: center;
      border-bottom: 1px solid rgba(96, 165, 250, 0.2);
      padding-bottom: 8px;
    `;
    groupHeader.innerHTML = `<i class="fas fa-network-wired"></i> ${networkRange}`;
    networkGroup.appendChild(groupHeader);
    
    // Créer les devices du réseau
    const devicesContainer = document.createElement('div');
    devicesContainer.style.cssText = `
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      justify-content: center;
    `;
    
    console.log(`Creating ${position.devices.length} devices for network ${networkRange}`);
    
    position.devices.forEach((device, deviceIndex) => {
      console.log(`Creating device element for:`, device);
      try {
        const deviceElement = createDeviceElement(device, deviceIndex);
        devicesContainer.appendChild(deviceElement);
        console.log(`✅ Device element created and added for ${device.hostname}`);
        
        // Créer les connexions vers les autres réseaux
        if (device.type.toLowerCase().includes('router')) {
          createInterNetworkConnections(svg, position, networkPositions, networkRange);
        }
      } catch (error) {
        console.error(`❌ Error creating device element for ${device.hostname}:`, error);
      }
    });
    
    networkGroup.appendChild(devicesContainer);
    canvas.appendChild(networkGroup);
    
    console.log(`✅ Network group created and added to canvas for ${networkRange}`);
  });
  
  console.log(`✅ All network groups created. Canvas children count: ${canvas.children.length}`);
}

function createDeviceElement(device, index) {
  const deviceEl = document.createElement('div');
  deviceEl.style.cssText = `
    width: 45px;
    height: 45px;
    background: ${getDeviceColor(device.type)};
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 14px;
    cursor: pointer;
    transition: all 0.2s ease;
    position: relative;
    box-shadow: 0 2px 8px rgba(0,0,0,0.3);
  `;
  
  deviceEl.innerHTML = `<i class="${getDeviceIconClass(device.type)}"></i>`;
  deviceEl.title = `${device.hostname} (${device.ip})`;
  
  // Animations hover
  deviceEl.addEventListener('mouseenter', () => {
    deviceEl.style.transform = 'scale(1.1)';
    deviceEl.style.boxShadow = `0 4px 16px ${getDeviceColor(device.type)}40`;
    showDeviceDetails(deviceEl, device);
  });
  
  deviceEl.addEventListener('mouseleave', () => {
    deviceEl.style.transform = 'scale(1)';
    deviceEl.style.boxShadow = '0 2px 8px rgba(0,0,0,0.3)';
    hideDeviceDetails();
  });
  
  return deviceEl;
}

function createInterNetworkConnections(svg, fromPosition, allPositions, fromNetwork) {
  Object.entries(allPositions).forEach(([toNetwork, toPosition]) => {
    if (fromNetwork !== toNetwork) {
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', fromPosition.x);
      line.setAttribute('y1', fromPosition.y);
      line.setAttribute('x2', toPosition.x);
      line.setAttribute('y2', toPosition.y);
      line.setAttribute('stroke', 'rgba(96, 165, 250, 0.3)');
      line.setAttribute('stroke-width', '2');
      line.setAttribute('stroke-dasharray', '5,5');
      line.style.opacity = '0.6';
      line.classList.add('network-connection');
      
      svg.appendChild(line);
    }
  });
}

function setupPanZoomControls(wrapper, canvas, svg) {
  let isDragging = false;
  let startX = 0, startY = 0;
  let currentX = 0, currentY = 0;
  let scale = 1;
  
  wrapper.addEventListener('mousedown', (e) => {
    if (e.target === wrapper || e.target === canvas || e.target === svg) {
      isDragging = true;
      startX = e.clientX - currentX;
      startY = e.clientY - currentY;
      wrapper.style.cursor = 'grabbing';
    }
  });
  
  document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    
    currentX = e.clientX - startX;
    currentY = e.clientY - startY;
    
    canvas.style.transform = `translate(${currentX}px, ${currentY}px) scale(${scale})`;
    svg.style.transform = `translate(${currentX}px, ${currentY}px) scale(${scale})`;
  });
  
  document.addEventListener('mouseup', () => {
    isDragging = false;
    wrapper.style.cursor = 'grab';
  });
  
  // Zoom avec la molette
  wrapper.addEventListener('wheel', (e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    scale *= delta;
    scale = Math.max(0.5, Math.min(2, scale));
    
    canvas.style.transform = `translate(${currentX}px, ${currentY}px) scale(${scale})`;
    svg.style.transform = `translate(${currentX}px, ${currentY}px) scale(${scale})`;
  });
  
  // Exposer les fonctions de contrôle
  window.resetMapView = () => {
    currentX = 0;
    currentY = 0;
    scale = 1;
    canvas.style.transform = `translate(0px, 0px) scale(1)`;
    svg.style.transform = `translate(0px, 0px) scale(1)`;
  };
}

function setupControlButtons(canvas, svg, networks, networkPositions) {
  document.getElementById('resetViewBtn')?.addEventListener('click', () => {
    window.resetMapView?.();
  });
  
  let connectionsVisible = true;
  document.getElementById('toggleConnectionsBtn')?.addEventListener('click', (e) => {
    connectionsVisible = !connectionsVisible;
    const connections = svg.querySelectorAll('.network-connection');
    connections.forEach(conn => {
      conn.style.opacity = connectionsVisible ? '0.6' : '0';
    });
    e.target.innerHTML = connectionsVisible ? 
      '<i class="fas fa-project-diagram"></i> Connexions' : 
      '<i class="fas fa-eye-slash"></i> Connexions';
  });
}

function showDeviceDetails(element, device) {
  hideDeviceDetails();
  
  const tooltip = document.createElement('div');
  tooltip.className = 'device-tooltip';
  tooltip.style.cssText = `
    position: absolute;
    background: rgba(15, 23, 42, 0.95);
    color: white;
    padding: 12px;
    border-radius: 8px;
    border: 1px solid rgba(96, 165, 250, 0.3);
    font-size: 12px;
    z-index: 1000;
    pointer-events: none;
    backdrop-filter: blur(10px);
    min-width: 200px;
  `;
  
  tooltip.innerHTML = `
    <div style="font-weight: 600; margin-bottom: 8px; color: #60a5fa;">
      <i class="${getDeviceIconClass(device.type)}"></i> ${device.hostname}
    </div>
    <div style="margin-bottom: 4px;"><strong>IP:</strong> ${device.ip}</div>
    <div style="margin-bottom: 4px;"><strong>Type:</strong> ${device.type}</div>
    <div><strong>Réseau:</strong> ${device.network}</div>
  `;
  
  const rect = element.getBoundingClientRect();
  tooltip.style.left = (rect.right + 10) + 'px';
  tooltip.style.top = rect.top + 'px';
  
  document.body.appendChild(tooltip);
}

function hideDeviceDetails() {
  const existing = document.querySelector('.device-tooltip');
  if (existing) {
    existing.remove();
  }
}

function getDeviceColor(type) {
  const typeMap = {
    'Router': '#ef4444',
    'Switch': '#f59e0b', 
    'Server': '#10b981',
    'Computer': '#3b82f6',
    'Unknown': '#6b7280'
  };
  return typeMap[type] || '#6b7280';
}

function getDeviceIconClass(type) {
  const iconMap = {
    'Router': 'fas fa-route',
    'Switch': 'fas fa-network-wired', 
    'Server': 'fas fa-server',
    'Computer': 'fas fa-desktop',
    'Unknown': 'fas fa-question'
  };
  return iconMap[type] || 'fas fa-question';
}

// === NOUVELLE IMPLÉMENTATION AVANCÉE ===

let currentSelectedNetwork = null;
let allNetworksData = null;

function generateAdvancedNetworkTopology() {
  console.log('🔧 generateAdvancedNetworkTopology called!');
  
  const networkMap = document.getElementById('networkMap');
  const mappingBtn = document.getElementById('startMappingBtn');
  
  // Récupérer les données du tableau réseau
  const networkData = extractNetworkData();
  console.log('📊 Network data extracted:', networkData);
  console.log('📊 Networks found:', Object.keys(networkData.networks));
  console.log('📊 Total devices:', networkData.devices.length);
  
  allNetworksData = networkData;
  
  // Créer l'interface de navigation et la visualisation
  createAdvancedNetworkInterface(networkData, networkMap);
  
  // Réactiver le bouton
  setTimeout(() => {
    mappingBtn.disabled = false;
    mappingBtn.innerHTML = '<i class="fas fa-sync"></i>Actualiser la cartographie';
    console.log('🔄 Mapping button reactivated');
  }, 2000);
}

function createAdvancedNetworkInterface(networkData, container) {
  console.log('🏗️ createAdvancedNetworkInterface called!');
  console.log('🏗️ Container:', container);
  console.log('🏗️ Network data:', networkData);
  
  container.innerHTML = '';
  container.style.background = 'rgba(15, 23, 42, 0.95)';
  container.style.position = 'relative';
  container.style.overflow = 'hidden';
  container.style.borderRadius = '12px';
  container.style.border = '1px solid rgba(96, 165, 250, 0.2)';

  const networks = Object.keys(networkData.networks);
  console.log('🏗️ Networks found:', networks);
  
  if (networks.length === 0) {
    console.log('⚠️ No networks detected, showing empty state');
    container.innerHTML = '<div class="no-network-data">Aucun réseau détecté</div>';
    return;
  }

  // Créer l'en-tête avec navigation
  const header = createNetworkHeader(networks);
  container.appendChild(header);
  
  // Créer la zone de contenu
  const contentArea = document.createElement('div');
  contentArea.className = 'network-content-area';
  contentArea.style.cssText = `
    height: calc(100% - 60px);
    position: relative;
    overflow: hidden;
  `;
  container.appendChild(contentArea);

  // Afficher la vue d'ensemble par défaut ou le premier réseau
  if (networks.length > 1) {
    showNetworkOverview(networkData, contentArea);
  } else {
    currentSelectedNetwork = networks[0];
    showSingleNetworkTopology(networkData.networks[networks[0]], contentArea);
    updateNetworkHeaderSelection(networks[0]);
  }
}

function createNetworkHeader(networks) {
  const header = document.createElement('div');
  header.className = 'network-mapping-header';
  header.style.cssText = `
    height: 60px;
    background: rgba(30, 41, 59, 0.8);
    border-bottom: 1px solid rgba(96, 165, 250, 0.2);
    display: flex;
    align-items: center;
    padding: 0 16px;
    gap: 12px;
    backdrop-filter: blur(10px);
  `;

  // Titre
  const title = document.createElement('div');
  title.style.cssText = `
    font-weight: 600;
    color: #f1f5f9;
    font-size: 0.9rem;
    margin-right: 20px;
  `;
  title.textContent = 'Cartographie Réseau';
  header.appendChild(title);

  // Bouton vue d'ensemble (si plusieurs réseaux)
  if (networks.length > 1) {
    const overviewBtn = document.createElement('button');
    overviewBtn.className = 'network-nav-btn overview-btn active';
    overviewBtn.style.cssText = `
      background: rgba(96, 165, 250, 0.2);
      border: 1px solid rgba(96, 165, 250, 0.3);
      color: #60a5fa;
      padding: 6px 12px;
      border-radius: 6px;
      font-size: 0.8rem;
      cursor: pointer;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      gap: 6px;
    `;
    overviewBtn.innerHTML = '<i class="fas fa-globe"></i>Vue d\'ensemble';
    overviewBtn.addEventListener('click', () => showNetworkOverviewFromHeader());
    header.appendChild(overviewBtn);
  }

  // Boutons pour chaque réseau
  networks.forEach(network => {
    const btn = document.createElement('button');
    btn.className = 'network-nav-btn';
    btn.dataset.network = network;
    btn.style.cssText = `
      background: rgba(71, 85, 105, 0.3);
      border: 1px solid rgba(71, 85, 105, 0.5);
      color: #cbd5e1;
      padding: 6px 12px;
      border-radius: 6px;
      font-size: 0.8rem;
      cursor: pointer;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      gap: 6px;
    `;
    
    const deviceCount = allNetworksData.networks[network].devices.length;
    btn.innerHTML = `<i class="fas fa-network-wired"></i>${network} <span style="opacity: 0.7">(${deviceCount})</span>`;
    
    btn.addEventListener('click', () => selectNetwork(network));
    header.appendChild(btn);
  });

  return header;
}

function showNetworkOverviewFromHeader() {
  const contentArea = document.querySelector('.network-content-area');
  if (contentArea && allNetworksData) {
    showNetworkOverview(allNetworksData, contentArea);
    updateNetworkHeaderSelection(null);
  }
}

function selectNetwork(networkRange) {
  currentSelectedNetwork = networkRange;
  const contentArea = document.querySelector('.network-content-area');
  
  if (contentArea && allNetworksData && allNetworksData.networks[networkRange]) {
    showSingleNetworkTopology(allNetworksData.networks[networkRange], contentArea);
    updateNetworkHeaderSelection(networkRange);
  }
}

function updateNetworkHeaderSelection(selectedNetwork) {
  const buttons = document.querySelectorAll('.network-nav-btn');
  buttons.forEach(btn => {
    if (btn.classList.contains('overview-btn')) {
      if (selectedNetwork === null) {
        btn.style.background = 'rgba(96, 165, 250, 0.2)';
        btn.style.borderColor = 'rgba(96, 165, 250, 0.3)';
        btn.style.color = '#60a5fa';
      } else {
        btn.style.background = 'rgba(71, 85, 105, 0.3)';
        btn.style.borderColor = 'rgba(71, 85, 105, 0.5)';
        btn.style.color = '#cbd5e1';
      }
    } else if (btn.dataset.network === selectedNetwork) {
      btn.style.background = 'rgba(96, 165, 250, 0.2)';
      btn.style.borderColor = 'rgba(96, 165, 250, 0.3)';
      btn.style.color = '#60a5fa';
    } else {
      btn.style.background = 'rgba(71, 85, 105, 0.3)';
      btn.style.borderColor = 'rgba(71, 85, 105, 0.5)';
      btn.style.color = '#cbd5e1';
    }
  });
}

function showNetworkOverview(networkData, container) {
  container.innerHTML = '';
  
  const overviewContainer = document.createElement('div');
  overviewContainer.className = 'network-overview';
  overviewContainer.style.cssText = `
    width: 100%;
    height: 100%;
    padding: 20px;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 16px;
    overflow-y: auto;
  `;
  
  const networks = Object.keys(networkData.networks);
  
  networks.forEach((networkRange, index) => {
    const networkData_single = networkData.networks[networkRange];
    const networkCard = createNetworkCard(networkRange, networkData_single, index);
    overviewContainer.appendChild(networkCard);
  });
  
  container.appendChild(overviewContainer);
  
  // Animation d'apparition
  setTimeout(() => {
    const cards = overviewContainer.querySelectorAll('.network-card');
    cards.forEach((card, index) => {
      setTimeout(() => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0) scale(1)';
      }, index * 150);
    });
  }, 100);
}

function createNetworkCard(networkRange, networkData, index) {
  const card = document.createElement('div');
  card.className = 'network-card';
  card.style.cssText = `
    background: rgba(30, 41, 59, 0.8);
    border: 1px solid rgba(96, 165, 250, 0.2);
    border-radius: 12px;
    padding: 16px;
    cursor: pointer;
    transition: all 0.3s ease;
    opacity: 0;
    transform: translateY(20px) scale(0.95);
    backdrop-filter: blur(10px);
  `;
  
  // En-tête de la carte
  const cardHeader = document.createElement('div');
  cardHeader.style.cssText = `
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 12px;
    padding-bottom: 12px;
    border-bottom: 1px solid rgba(96, 165, 250, 0.1);
  `;
  
  cardHeader.innerHTML = `
    <div style="
      width: 40px; 
      height: 40px; 
      background: linear-gradient(135deg, rgba(96, 165, 250, 0.2), rgba(59, 130, 246, 0.1));
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #60a5fa;
      font-size: 1.2rem;
    ">
      <i class="fas fa-network-wired"></i>
    </div>
    <div>
      <div style="font-weight: 600; color: #f1f5f9; font-size: 0.95rem;">${networkRange}</div>
      <div style="color: #94a3b8; font-size: 0.8rem;">${networkData.devices.length} équipements</div>
    </div>
  `;
  
  card.appendChild(cardHeader);
  
  // Statistiques du réseau
  const stats = analyzeNetwork(networkData);
  const statsContainer = document.createElement('div');
  statsContainer.style.cssText = `
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    margin-bottom: 12px;
  `;
  
  Object.entries(stats).forEach(([key, value]) => {
    const statItem = document.createElement('div');
    statItem.style.cssText = `
      background: rgba(15, 23, 42, 0.5);
      padding: 8px;
      border-radius: 6px;
      text-align: center;
    `;
    
    statItem.innerHTML = `
      <div style="color: #60a5fa; font-weight: 600; font-size: 1.1rem;">${value}</div>
      <div style="color: #94a3b8; font-size: 0.75rem;">${key}</div>
    `;
    
    statsContainer.appendChild(statItem);
  });
  
  card.appendChild(statsContainer);
  
  // Mini topologie
  const miniTopo = createMiniTopology(networkData);
  card.appendChild(miniTopo);
  
  // Action au clic
  card.addEventListener('click', () => selectNetwork(networkRange));
  
  // Effets de survol
  card.addEventListener('mouseenter', () => {
    card.style.borderColor = 'rgba(96, 165, 250, 0.4)';
    card.style.transform = 'translateY(-2px) scale(1.02)';
    card.style.boxShadow = '0 10px 25px rgba(96, 165, 250, 0.1)';
  });
  
  card.addEventListener('mouseleave', () => {
    card.style.borderColor = 'rgba(96, 165, 250, 0.2)';
    card.style.transform = 'translateY(0) scale(1)';
    card.style.boxShadow = 'none';
  });
  
  return card;
}

function analyzeNetwork(networkData) {
  const devices = networkData.devices;
  const stats = {
    'Routeurs': 0,
    'Switches': 0,
    'Hôtes': 0,
    'Services': 0
  };
  
  let totalPorts = 0;
  
  devices.forEach(device => {
    const deviceType = classifyDevice(device);
    switch(deviceType) {
      case 'routers':
        stats['Routeurs']++;
        break;
      case 'switches':
        stats['Switches']++;
        break;
      default:
        stats['Hôtes']++;
    }
    
    if (device.ports && device.ports !== 'N/A') {
      totalPorts += device.ports.split(',').length;
    }
  });
  
  stats['Services'] = totalPorts;
  
  return stats;
}

function createMiniTopology(networkData) {
  const container = document.createElement('div');
  container.style.cssText = `
    height: 80px;
    background: rgba(15, 23, 42, 0.7);
    border-radius: 8px;
    position: relative;
    overflow: hidden;
    border: 1px solid rgba(96, 165, 250, 0.1);
  `;
  
  const canvas = document.createElement('canvas');
  canvas.width = 200;
  canvas.height = 60;
  canvas.style.cssText = `
    width: 100%;
    height: 100%;
  `;
  
  container.appendChild(canvas);
  
  // Dessiner une mini topologie
  const ctx = canvas.getContext('2d');
  drawMiniTopology(ctx, networkData);
  
  return container;
}

function drawMiniTopology(ctx, networkData) {
  const devices = networkData.devices;
  const width = 200;
  const height = 60;
  
  // Classifier les équipements
  const routers = devices.filter(d => classifyDevice(d) === 'routers');
  const switches = devices.filter(d => classifyDevice(d) === 'switches');
  const hosts = devices.filter(d => classifyDevice(d) === 'devices');
  
  ctx.clearRect(0, 0, width, height);
  
  // Dessiner les connexions
  ctx.strokeStyle = 'rgba(96, 165, 250, 0.4)';
  ctx.lineWidth = 1;
  
  // Position des éléments
  const routerX = width * 0.2;
  const switchX = width * 0.5;
  const hostsStartX = width * 0.75;
  
  // Dessiner les routeurs
  if (routers.length > 0) {
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(routerX - 4, height * 0.4, 8, 8);
  }
  
  // Dessiner les switches
  if (switches.length > 0) {
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(switchX - 4, height * 0.4, 8, 8);
    
    // Connexion router -> switch
    if (routers.length > 0) {
      ctx.beginPath();
      ctx.moveTo(routerX + 4, height * 0.44);
      ctx.lineTo(switchX - 4, height * 0.44);
      ctx.stroke();
    }
  }
  
  // Dessiner les hôtes
  hosts.slice(0, 3).forEach((host, index) => {
    ctx.fillStyle = '#10b981';
    const hostY = height * 0.3 + (index * 12);
    ctx.fillRect(hostsStartX - 3, hostY, 6, 6);
    
    // Connexion vers switch ou router
    const sourceX = switches.length > 0 ? switchX + 4 : routerX + 4;
    ctx.beginPath();
    ctx.moveTo(sourceX, height * 0.44);
    ctx.lineTo(hostsStartX - 3, hostY + 3);
    ctx.stroke();
  });
  
  // Indicateur si plus d'hôtes
  if (hosts.length > 3) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.font = '8px Arial';
    ctx.fillText(`+${hosts.length - 3}`, hostsStartX + 10, height * 0.35);
  }
}

function showSingleNetworkTopology(networkData, container) {
  container.innerHTML = '';
  
  // Créer la visualisation détaillée pour un seul réseau
  const detailContainer = document.createElement('div');
  detailContainer.style.cssText = `
    width: 100%;
    height: 100%;
    position: relative;
    background: rgba(15, 23, 42, 0.3);
  `;
  
  // Utiliser la fonction existante mais améliorée
  createEnhancedTopologyVisualization({ devices: networkData.devices }, detailContainer);
  
  container.appendChild(detailContainer);
}

function createEnhancedTopologyVisualization(data, container) {
  container.innerHTML = '';
  container.style.position = 'relative';
  container.style.overflow = 'hidden';

  // Créer le SVG pour la topologie
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', '100%');
  svg.setAttribute('height', '100%');
  svg.style.position = 'absolute';
  svg.style.top = '0';
  svg.style.left = '0';
  container.appendChild(svg);

  // Organiser les équipements par type et réseau
  const topology = organizeEnhancedTopology(data);
  
  // Ajouter des informations sur le réseau en haut
  const networkInfo = createNetworkInfoPanel(topology);
  container.appendChild(networkInfo);
  
  // Créer les connexions (lignes)
  createEnhancedConnections(svg, topology);
  
  // Créer les nœuds (équipements)
  createEnhancedNodes(container, topology);
  
  // Animer l'apparition progressive
  animateEnhancedTopologyAppearance(container);
}

function organizeEnhancedTopology(data) {
  const topology = {
    routers: [],
    switches: [],
    devices: [],
    connections: [],
    stats: {
      totalDevices: 0,
      onlineDevices: 0,
      criticalServices: 0
    }
  };

  // Classifier les équipements
  data.devices.forEach(device => {
    const deviceType = classifyDevice(device);
    topology[deviceType].push(device);
    topology.stats.totalDevices++;
    
    // Analyser les services critiques
    if (device.ports && device.ports.includes('22')) topology.stats.criticalServices++;
    if (device.ports && device.ports.includes('80')) topology.stats.criticalServices++;
    if (device.ports && device.ports.includes('443')) topology.stats.criticalServices++;
  });

  topology.stats.onlineDevices = topology.stats.totalDevices; // Simulation

  // Générer les connexions logiques
  topology.connections = generateEnhancedConnections(topology);

  return topology;
}

function generateEnhancedConnections(topology) {
  const connections = [];
  
  // Connexions router -> switch avec types spécifiques
  topology.routers.forEach(router => {
    topology.switches.forEach(sw => {
      connections.push({
        from: router,
        to: sw,
        type: 'backbone',
        bandwidth: 'high',
        protocol: 'OSPF'
      });
    });
  });

  // Connexions switch -> devices
  topology.switches.forEach(sw => {
    topology.devices.forEach(device => {
      if (getNetworkRange(sw.ip) === getNetworkRange(device.ip)) {
        connections.push({
          from: sw,
          to: device,
          type: 'access',
          bandwidth: 'medium',
          protocol: 'Ethernet'
        });
      }
    });
  });

  // Si pas de switch, connecter directement router -> devices
  if (topology.switches.length === 0) {
    topology.routers.forEach(router => {
      topology.devices.forEach(device => {
        connections.push({
          from: router,
          to: device,
          type: 'direct',
          bandwidth: 'medium',
          protocol: 'Direct'
        });
      });
    });
  }

  return connections;
}

function createNetworkInfoPanel(topology) {
  const panel = document.createElement('div');
  panel.style.cssText = `
    position: absolute;
    top: 16px;
    left: 16px;
    right: 16px;
    background: rgba(30, 41, 59, 0.9);
    border: 1px solid rgba(96, 165, 250, 0.3);
    border-radius: 8px;
    padding: 12px 16px;
    backdrop-filter: blur(10px);
    z-index: 10;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: 16px;
  `;

  const stats = [
    { label: 'Équipements', value: topology.stats.totalDevices, icon: 'fa-network-wired', color: '#60a5fa' },
    { label: 'Routeurs', value: topology.routers.length, icon: 'fa-router', color: '#ef4444' },
    { label: 'Switches', value: topology.switches.length, icon: 'fa-server', color: '#f59e0b' },
    { label: 'Hôtes', value: topology.devices.length, icon: 'fa-desktop', color: '#10b981' }
  ];

  stats.forEach(stat => {
    const statElement = document.createElement('div');
    statElement.style.cssText = `
      display: flex;
      align-items: center;
      gap: 8px;
    `;
    
    statElement.innerHTML = `
      <div style="
        width: 32px;
        height: 32px;
        background: ${stat.color}20;
        border-radius: 6px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: ${stat.color};
        font-size: 0.9rem;
      ">
        <i class="fas ${stat.icon}"></i>
      </div>
      <div>
        <div style="color: #f1f5f9; font-weight: 600; font-size: 1.1rem;">${stat.value}</div>
        <div style="color: #94a3b8; font-size: 0.75rem;">${stat.label}</div>
      </div>
    `;
    
    panel.appendChild(statElement);
  });

  return panel;
}

function createEnhancedConnections(svg, topology) {
  const connections = topology.connections;
  const containerRect = svg.parentElement.getBoundingClientRect();
  const width = containerRect.width || 400;
  const height = containerRect.height || 300;
  
  connections.forEach((connection, index) => {
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    
    // Position basée sur le type d'équipement
    const fromPos = getEnhancedDevicePosition(connection.from, topology, width, height);
    const toPos = getEnhancedDevicePosition(connection.to, topology, width, height);
    
    line.setAttribute('x1', fromPos.x);
    line.setAttribute('y1', fromPos.y);
    line.setAttribute('x2', toPos.x);
    line.setAttribute('y2', toPos.y);
    
    // Style basé sur le type de connexion
    const connectionStyles = {
      backbone: { color: 'rgba(239, 68, 68, 0.6)', width: '3' },
      access: { color: 'rgba(96, 165, 250, 0.4)', width: '2' },
      direct: { color: 'rgba(16, 185, 129, 0.5)', width: '2' }
    };
    
    const style = connectionStyles[connection.type] || connectionStyles.access;
    line.setAttribute('stroke', style.color);
    line.setAttribute('stroke-width', style.width);
    line.setAttribute('opacity', '0');
    line.style.transition = 'opacity 0.5s ease';
    
    // Ajouter des effets pour les connexions importantes
    if (connection.type === 'backbone') {
      line.setAttribute('stroke-dasharray', '5,5');
      line.style.animation = 'connection-flow 2s linear infinite';
    }
    
    svg.appendChild(line);
    
    // Animation d'apparition
    setTimeout(() => {
      line.setAttribute('opacity', '1');
    }, index * 200 + 1500);
  });
}

function createEnhancedNodes(container, topology) {
  const containerRect = container.getBoundingClientRect();
  const width = containerRect.width || 400;
  const height = containerRect.height || 300;
  
  const allDevices = [
    ...topology.routers.map(d => ({...d, deviceType: 'router'})),
    ...topology.switches.map(d => ({...d, deviceType: 'switch'})),
    ...topology.devices.map(d => ({...d, deviceType: 'device'}))
  ];

  allDevices.forEach((device, index) => {
    const node = createEnhancedDeviceNode(device, topology, width, height);
    container.appendChild(node);
    
    // Animation d'apparition
    setTimeout(() => {
      node.style.opacity = '1';
      node.style.transform = node.style.transform.replace('scale(0)', 'scale(1)');
    }, index * 150 + 1000);
  });
}

function createEnhancedDeviceNode(device, topology, containerWidth, containerHeight) {
  const node = document.createElement('div');
  node.className = `enhanced-topology-node topology-${device.deviceType}`;
  
  const position = getEnhancedDevicePosition(device, topology, containerWidth, containerHeight);
  node.style.position = 'absolute';
  node.style.left = position.x + 'px';
  node.style.top = position.y + 'px';
  node.style.transform = 'translate(-50%, -50%) scale(0)';
  node.style.opacity = '0';
  node.style.transition = 'all 0.5s ease';
  node.style.zIndex = '20';
  
  // Styles améliorés
  const deviceStyles = {
    router: {
      bg: 'linear-gradient(135deg, rgba(239, 68, 68, 0.2), rgba(220, 38, 38, 0.1))',
      border: '#ef4444',
      size: '60px'
    },
    switch: {
      bg: 'linear-gradient(135deg, rgba(245, 158, 11, 0.2), rgba(217, 119, 6, 0.1))',
      border: '#f59e0b',
      size: '50px'
    },
    device: {
      bg: 'linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(5, 150, 105, 0.1))',
      border: '#10b981',
      size: '45px'
    }
  };
  
  const style = deviceStyles[device.deviceType] || deviceStyles.device;
  
  node.style.cssText += `
    width: ${style.size};
    height: ${style.size};
    background: ${style.bg};
    border: 2px solid ${style.border};
    border-radius: 12px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    backdrop-filter: blur(10px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  `;
  
  // Contenu du nœud amélioré
  node.innerHTML = `
    <div style="
      color: ${style.border};
      font-size: ${device.deviceType === 'router' ? '1.5rem' : '1.2rem'};
      margin-bottom: 4px;
    ">
      <i class="fas ${getEnhancedDeviceIcon(device.deviceType)}"></i>
    </div>
    <div style="
      font-size: 0.65rem;
      color: #f1f5f9;
      text-align: center;
      font-weight: 600;
      line-height: 1.2;
      max-width: 90%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    ">${device.hostname}</div>
  `;
  
  // Tooltip au survol
  node.addEventListener('mouseenter', () => {
    showDeviceTooltip(node, device);
    node.style.transform = node.style.transform.replace('scale(1)', 'scale(1.1)');
    node.style.boxShadow = `0 6px 20px ${style.border}40`;
  });
  
  node.addEventListener('mouseleave', () => {
    hideDeviceTooltip();
    node.style.transform = node.style.transform.replace('scale(1.1)', 'scale(1)');
    node.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.3)';
  });
  
  return node;
}

function getEnhancedDevicePosition(device, topology, containerWidth, containerHeight) {
  // Ajuster les positions selon la taille du conteneur
  const usableHeight = containerHeight - 120; // Espace pour le panel d'info
  const topOffset = 100;
  
  if (device.deviceType === 'router') {
    const routerIndex = topology.routers.findIndex(r => r.ip === device.ip);
    const routerCount = topology.routers.length;
    return {
      x: (containerWidth / (routerCount + 1)) * (routerIndex + 1),
      y: topOffset + 60
    };
  } else if (device.deviceType === 'switch') {
    const switchIndex = topology.switches.findIndex(s => s.ip === device.ip);
    const switchCount = topology.switches.length;
    return {
      x: (containerWidth / (switchCount + 1)) * (switchIndex + 1),
      y: topOffset + 160
    };
  } else {
    const deviceIndex = topology.devices.findIndex(d => d.ip === device.ip);
    const deviceCount = topology.devices.length;
    const cols = Math.min(Math.ceil(Math.sqrt(deviceCount)), Math.floor(containerWidth / 80));
    const rows = Math.ceil(deviceCount / cols);
    const row = Math.floor(deviceIndex / cols);
    const col = deviceIndex % cols;
    
    const deviceAreaWidth = containerWidth - 40;
    const deviceAreaHeight = usableHeight - 220;
    
    return {
      x: 20 + (deviceAreaWidth / (cols + 1)) * (col + 1),
      y: topOffset + 240 + (deviceAreaHeight / (rows + 1)) * (row + 1)
    };
  }
}

function getEnhancedDeviceIcon(deviceType) {
  const icons = {
    router: 'fa-route',
    switch: 'fa-network-wired',
    device: 'fa-desktop'
  };
  return icons[deviceType] || 'fa-question';
}

function showDeviceTooltip(node, device) {
  hideDeviceTooltip(); // Nettoyer les tooltips existants
  
  const tooltip = document.createElement('div');
  tooltip.className = 'device-tooltip';
  tooltip.style.cssText = `
    position: absolute;
    background: rgba(15, 23, 42, 0.95);
    border: 1px solid rgba(96, 165, 250, 0.3);
    border-radius: 8px;
    padding: 12px;
    min-width: 200px;
    z-index: 1000;
    font-size: 0.8rem;
    color: #f1f5f9;
    backdrop-filter: blur(10px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.5);
    pointer-events: none;
  `;
  
  tooltip.innerHTML = `
    <div style="font-weight: 600; margin-bottom: 8px; color: #60a5fa;">${device.hostname}</div>
    <div style="margin-bottom: 4px;"><strong>IP:</strong> ${device.ip}</div>
    <div style="margin-bottom: 4px;"><strong>Type:</strong> ${device.type}</div>
    <div style="margin-bottom: 4px;"><strong>OS:</strong> ${device.os}</div>
    ${device.ports && device.ports !== 'N/A' ? `<div><strong>Ports:</strong> ${device.ports}</div>` : ''}
  `;
  
  document.body.appendChild(tooltip);
  
  // Positionner le tooltip
  const nodeRect = node.getBoundingClientRect();
  const tooltipRect = tooltip.getBoundingClientRect();
  
  let left = nodeRect.left + nodeRect.width / 2 - tooltipRect.width / 2;
  let top = nodeRect.top - tooltipRect.height - 10;
  
  // Ajuster si le tooltip sort de l'écran
  if (left < 10) left = 10;
  if (left + tooltipRect.width > window.innerWidth - 10) {
    left = window.innerWidth - tooltipRect.width - 10;
  }
  if (top < 10) {
    top = nodeRect.bottom + 10;
  }
  
  tooltip.style.left = left + 'px';
  tooltip.style.top = top + 'px';
  
  // Animation d'apparition
  setTimeout(() => {
    tooltip.style.opacity = '1';
    tooltip.style.transform = 'translateY(0)';
  }, 10);
}

function hideDeviceTooltip() {
  const existingTooltip = document.querySelector('.device-tooltip');
  if (existingTooltip) {
    existingTooltip.remove();
  }
}

function animateEnhancedTopologyAppearance(container) {
  // Animation du background
  container.style.transition = 'background 1s ease';
  
  // Ajouter des animations CSS pour les connexions
  if (!document.querySelector('#enhanced-topology-styles')) {
    const style = document.createElement('style');
    style.id = 'enhanced-topology-styles';
    style.textContent = `
      @keyframes connection-flow {
        0% { stroke-dashoffset: 0; }
        100% { stroke-dashoffset: 10; }
      }
      
      .enhanced-topology-node:hover {
        z-index: 25 !important;
      }
      
      .device-tooltip {
        opacity: 0;
        transform: translateY(-10px);
        transition: all 0.3s ease;
      }
    `;
    document.head.appendChild(style);
  }
}

function extractNetworkData() {
  console.log('🔍 extractNetworkData called!');
  
  const deviceRows = document.querySelectorAll('.table-row');
  console.log('🔍 Found table rows:', deviceRows.length);
  
  const networks = {};
  const devices = [];

  deviceRows.forEach((row, index) => {
    console.log(`🔍 Processing row ${index + 1}:`, row);
    const ip = row.querySelector('.ip-address')?.textContent || '';
    const hostname = row.querySelector('.hostname')?.textContent || 'Unknown';
    const deviceInfo = row.querySelector('.device-info span:last-child')?.textContent || 'Unknown';
    const os = row.querySelector('.os-badge')?.textContent || 'Unknown';
    const portsElements = row.querySelectorAll('.port-badge');
    const ports = Array.from(portsElements).map(port => port.textContent).join(', ');

    console.log(`🔍 Row data: IP=${ip}, Hostname=${hostname}, Type=${deviceInfo}, OS=${os}, Ports=${ports}`);

    if (ip) {
      const networkRange = getNetworkRange(ip);
      
      if (!networks[networkRange]) {
        networks[networkRange] = {
          range: networkRange,
          devices: []
        };
      }

      const device = {
        ip: ip,
        hostname: hostname,
        type: deviceInfo,
        os: os,
        ports: ports,
        network: networkRange
      };

      networks[networkRange].devices.push(device);
      devices.push(device);
    }
  });

  console.log('🔍 Final extracted data:');
  console.log('🔍 Networks:', networks);
  console.log('🔍 Devices:', devices);
  console.log('🔍 Total networks found:', Object.keys(networks).length);
  console.log('🔍 Total devices found:', devices.length);

  return { networks, devices };
}

function createTopologyVisualization(data, container) {
  container.innerHTML = '';
  container.style.background = 'rgba(15, 23, 42, 0.9)';
  container.style.position = 'relative';
  container.style.overflow = 'hidden';

  // Créer le SVG pour la topologie
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', '100%');
  svg.setAttribute('height', '100%');
  svg.style.position = 'absolute';
  svg.style.top = '0';
  svg.style.left = '0';
  container.appendChild(svg);

  // Organiser les équipements par type et réseau
  const topology = organizeTopology(data);
  
  // Créer les connexions (lignes)
  createConnections(svg, topology);
  
  // Créer les nœuds (équipements)
  createNodes(container, topology);
  
  // Animer l'apparition progressive
  animateTopologyAppearance(container);
}

function organizeTopology(data) {
  const topology = {
    routers: [],
    switches: [],
    devices: [],
    connections: []
  };

  // Classifier les équipements
  data.devices.forEach(device => {
    const deviceType = classifyDevice(device);
    topology[deviceType].push(device);
  });

  // Générer les connexions logiques
  topology.connections = generateConnections(topology);

  return topology;
}

function classifyDevice(device) {
  const type = device.type.toLowerCase();
  const ports = device.ports.toLowerCase();
  const hostname = device.hostname.toLowerCase();

  if (type.includes('router') || hostname.includes('router') || hostname.includes('gw')) {
    return 'routers';
  } else if (type.includes('switch') || hostname.includes('switch') || hostname.includes('sw')) {
    return 'switches';
  } else {
    return 'devices';
  }
}

function generateConnections(topology) {
  const connections = [];
  
  // Connexions router -> switch
  topology.routers.forEach(router => {
    topology.switches.forEach(sw => {
      connections.push({
        from: router,
        to: sw,
        type: 'router-switch'
      });
    });
  });

  // Connexions switch -> devices
  topology.switches.forEach(sw => {
    topology.devices.forEach(device => {
      if (getNetworkRange(sw.ip) === getNetworkRange(device.ip)) {
        connections.push({
          from: sw,
          to: device,
          type: 'switch-device'
        });
      }
    });
  });

  // Si pas de switch, connecter directement router -> devices
  if (topology.switches.length === 0) {
    topology.routers.forEach(router => {
      topology.devices.forEach(device => {
        connections.push({
          from: router,
          to: device,
          type: 'router-device'
        });
      });
    });
  }

  return connections;
}

function createConnections(svg, topology) {
  const connections = topology.connections;
  
  connections.forEach((connection, index) => {
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    
    // Position basée sur le type d'équipement
    const fromPos = getDevicePosition(connection.from, topology);
    const toPos = getDevicePosition(connection.to, topology);
    
    line.setAttribute('x1', fromPos.x);
    line.setAttribute('y1', fromPos.y);
    line.setAttribute('x2', toPos.x);
    line.setAttribute('y2', toPos.y);
    line.setAttribute('stroke', 'rgba(96, 165, 250, 0.4)');
    line.setAttribute('stroke-width', '2');
    line.setAttribute('opacity', '0');
    line.style.transition = 'opacity 0.5s ease';
    
    svg.appendChild(line);
    
    // Animation d'apparition
    setTimeout(() => {
      line.setAttribute('opacity', '1');
    }, index * 200 + 1000);
  });
}

function createNodes(container, topology) {
  const allDevices = [
    ...topology.routers.map(d => ({...d, deviceType: 'router'})),
    ...topology.switches.map(d => ({...d, deviceType: 'switch'})),
    ...topology.devices.map(d => ({...d, deviceType: 'device'}))
  ];

  allDevices.forEach((device, index) => {
    const node = createDeviceNode(device, topology);
    container.appendChild(node);
    
    // Animation d'apparition
    setTimeout(() => {
      node.style.opacity = '1';
      node.style.transform = 'scale(1)';
    }, index * 150 + 500);
  });
}

function createDeviceNode(device, topology) {
  const node = document.createElement('div');
  node.className = `topology-node topology-${device.deviceType}`;
  
  const position = getDevicePosition(device, topology);
  node.style.position = 'absolute';
  node.style.left = position.x + 'px';
  node.style.top = position.y + 'px';
  node.style.transform = 'translate(-50%, -50%) scale(0)';
  node.style.opacity = '0';
  node.style.transition = 'all 0.5s ease';
  
  // Contenu du nœud
  node.innerHTML = `
    <div class="node-icon">
      <i class="fas ${getDeviceIcon(device.deviceType)}"></i>
    </div>
    <div class="node-label">
      <div class="node-hostname">${device.hostname}</div>
      <div class="node-ip">${device.ip}</div>
    </div>
  `;
  
  // Styles spécifiques
  applyNodeStyles(node, device.deviceType);
  
  return node;
}

function getDevicePosition(device, topology) {
  const containerWidth = 280; // Largeur approximative du container
  const containerHeight = 300; // Hauteur du container
  
  if (device.deviceType === 'router') {
    return {
      x: containerWidth / 2,
      y: 60
    };
  } else if (device.deviceType === 'switch') {
    const switchIndex = topology.switches.findIndex(s => s.ip === device.ip);
    const switchCount = topology.switches.length;
    return {
      x: (containerWidth / (switchCount + 1)) * (switchIndex + 1),
      y: 150
    };
  } else {
    const deviceIndex = topology.devices.findIndex(d => d.ip === device.ip);
    const deviceCount = topology.devices.length;
    const cols = Math.ceil(Math.sqrt(deviceCount));
    const row = Math.floor(deviceIndex / cols);
    const col = deviceIndex % cols;
    
    return {
      x: (containerWidth / (cols + 1)) * (col + 1),
      y: 220 + (row * 40)
    };
  }
}

function getDeviceIcon(deviceType) {
  const icons = {
    router: 'fa-router',
    switch: 'fa-network-wired',
    device: 'fa-desktop'
  };
  return icons[deviceType] || 'fa-question';
}

function applyNodeStyles(node, deviceType) {
  const baseStyles = `
    background: rgba(30, 41, 59, 0.9);
    border: 2px solid;
    border-radius: 8px;
    padding: 8px;
    text-align: center;
    cursor: pointer;
    backdrop-filter: blur(10px);
  `;
  
  const typeStyles = {
    router: `
      border-color: #ef4444;
      color: #fca5a5;
    `,
    switch: `
      border-color: #f59e0b;
      color: #fcd34d;
    `,
    device: `
      border-color: #10b981;
      color: #6ee7b7;
    `
  };
  
  node.style.cssText = baseStyles + (typeStyles[deviceType] || '');
  
  // Styles pour les labels
  const nodeLabel = node.querySelector('.node-label');
  if (nodeLabel) {
    nodeLabel.style.cssText = `
      font-size: 0.75rem;
      margin-top: 4px;
    `;
  }
  
  const nodeHostname = node.querySelector('.node-hostname');
  if (nodeHostname) {
    nodeHostname.style.cssText = `
      font-weight: 600;
      margin-bottom: 2px;
    `;
  }
  
  const nodeIp = node.querySelector('.node-ip');
  if (nodeIp) {
    nodeIp.style.cssText = `
      font-size: 0.7rem;
      opacity: 0.8;
    `;
  }
  
  const nodeIcon = node.querySelector('.node-icon');
  if (nodeIcon) {
    nodeIcon.style.cssText = `
      font-size: 1.5rem;
    `;
  }
}

function animateTopologyAppearance(container) {
  // Animation du background
  container.style.transition = 'background 1s ease';
  
  // Effet de "scan" qui parcourt la topologie
  setTimeout(() => {
    const scanLine = document.createElement('div');
    scanLine.style.cssText = `
      position: absolute;
      top: 0;
      left: 0;
      width: 2px;
      height: 100%;
      background: linear-gradient(to bottom, transparent, #60a5fa, transparent);
      animation: topology-scan 3s ease-in-out;
      pointer-events: none;
    `;
    
    container.appendChild(scanLine);
    
    // Supprimer la ligne de scan après l'animation
    setTimeout(() => {
      if (scanLine.parentNode) {
        scanLine.parentNode.removeChild(scanLine);
      }
    }, 3000);
  }, 2000);
}

// Ajouter les keyframes CSS pour l'animation de scan
const scanKeyframes = `
  @keyframes topology-scan {
    0% { transform: translateX(-2px); opacity: 0; }
    10% { opacity: 1; }
    90% { opacity: 1; }
    100% { transform: translateX(280px); opacity: 0; }
  }
`;

// Injecter les keyframes dans le document
if (!document.querySelector('#topology-scan-styles')) {
  const style = document.createElement('style');
  style.id = 'topology-scan-styles';
  style.textContent = scanKeyframes;
  document.head.appendChild(style);
}

// Network Data Flow - Géré automatiquement par le système de flux de données
function createNetworkPipeline() {
  // Cette fonction est maintenant remplacée par le système data_flow automatique
  return;
}

// ==================== SECTION RAPPORTS AUTOMATISÉS ==================== 
function initializeReportsSection() {
  console.log('🚀 Initialisation de la section rapports automatisés');
  
  // Initialiser les onglets de gestion
  initializeManagementTabs();
  
  // Initialiser les sélecteurs de format
  initializeFormatSelector();
  
  // Initialiser les interactions des modules
  initializeModuleToggles();
  
  // Initialiser le calendrier
  initializeScheduleCalendar();
}

// Gestion des onglets de la section management
function initializeManagementTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');
  
  tabBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const targetTab = this.dataset.tab;
      
      // Désactiver tous les onglets
      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));
      
      // Activer l'onglet sélectionné
      this.classList.add('active');
      const targetContent = document.querySelector(`[data-tab="${targetTab}"].tab-content`);
      if (targetContent) {
        targetContent.classList.add('active');
      }
    });
  });
}

// Gestion des boutons de format
function initializeFormatSelector() {
  const formatBtns = document.querySelectorAll('.format-btn');
  
  formatBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const format = this.dataset.format;
      
      // Désactiver tous les boutons de format
      formatBtns.forEach(b => b.classList.remove('active'));
      
      // Activer le format sélectionné
      this.classList.add('active');
      
      console.log(`Format sélectionné: ${format}`);
      
      // Ici on pourrait mettre à jour l'aperçu selon le format
      updatePreviewFormat(format);
    });
  });
}

// Mise à jour de l'aperçu selon le format
function updatePreviewFormat(format) {
  const previewWindow = document.querySelector('.report-preview-window');
  if (!previewWindow) return;
  
  // Animation de changement de format
  previewWindow.style.opacity = '0.7';
  previewWindow.style.transform = 'scale(0.98)';
  
  setTimeout(() => {
    // Mettre à jour l'affichage selon le format
    const statsPreview = document.querySelector('.report-stats-preview');
    if (statsPreview) {
      const sizeValue = statsPreview.querySelector('.stat-value');
      if (sizeValue && sizeValue.textContent.includes('MB')) {
        switch(format) {
          case 'pdf':
            sizeValue.textContent = '3.2 MB';
            break;
          case 'html':
            sizeValue.textContent = '1.8 MB';
            break;
          case 'excel':
            sizeValue.textContent = '2.1 MB';
            break;
        }
      }
    }
    
    // Restaurer l'animation
    previewWindow.style.opacity = '1';
    previewWindow.style.transform = 'scale(1)';
  }, 200);
}

// Gestion des toggles des modules
function initializeModuleToggles() {
  const moduleItems = document.querySelectorAll('.module-item');
  
  moduleItems.forEach(item => {
    item.addEventListener('click', function() {
      const toggle = this.querySelector('.module-toggle');
      const isEnabled = this.classList.contains('enabled');
      
      if (isEnabled) {
        this.classList.remove('enabled');
        toggle.classList.remove('active');
      } else {
        this.classList.add('enabled');
        toggle.classList.add('active');
      }
      
      // Animation du toggle
      toggle.style.transform = 'scale(0.95)';
      setTimeout(() => {
        toggle.style.transform = 'scale(1)';
      }, 150);
      
      console.log(`Module ${this.querySelector('span').textContent} ${isEnabled ? 'désactivé' : 'activé'}`);
    });
  });
}

// Initialisation du calendrier interactif
function initializeScheduleCalendar() {
  const calendarDays = document.querySelectorAll('.calendar-day:not(.header)');
  
  calendarDays.forEach(day => {
    if (!day.classList.contains('scheduled')) {
      day.addEventListener('click', function() {
        const dayNumber = this.textContent.trim();
        console.log(`Jour sélectionné: ${dayNumber}`);
        
        // Animation de sélection
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
          this.style.transform = 'scale(1)';
        }, 150);
        
        // Ici on pourrait ouvrir un modal pour programmer un rapport
        // showScheduleModal(dayNumber);
      });
    }
  });
  
  // Navigation du calendrier
  const navBtns = document.querySelectorAll('.calendar-nav .btn-icon');
  navBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const direction = this.querySelector('i').classList.contains('fa-chevron-left') ? 'prev' : 'next';
      console.log(`Navigation calendrier: ${direction}`);
      
      // Animation de changement de mois
      const calendarGrid = document.querySelector('.calendar-grid');
      if (calendarGrid) {
        calendarGrid.style.opacity = '0.5';
        calendarGrid.style.transform = `translateX(${direction === 'next' ? '20px' : '-20px'})`;
        
        setTimeout(() => {
          calendarGrid.style.opacity = '1';
          calendarGrid.style.transform = 'translateX(0)';
        }, 200);
      }
    });
  });
}

// Fonctions globales pour les boutons de la section
function refreshPreview() {
  console.log('🔄 Actualisation de l\'aperçu du rapport');
  
  const previewBtn = document.querySelector('.preview-btn');
  if (previewBtn) {
    const icon = previewBtn.querySelector('i');
    icon.classList.add('fa-spin');
    
    setTimeout(() => {
      icon.classList.remove('fa-spin');
      console.log('✅ Aperçu actualisé');
    }, 2000);
  }
}

function generatePreview() {
  console.log('👁️ Génération de l\'aperçu complet du rapport');
  
  // Animation de génération
  const previewWindow = document.querySelector('.report-preview-window');
  if (previewWindow) {
    previewWindow.style.opacity = '0.3';
    
    setTimeout(() => {
      previewWindow.style.opacity = '1';
      console.log('✅ Aperçu complet généré');
      // Ici on pourrait ouvrir un modal avec l'aperçu complet
    }, 3000);
  }
}

function generateAndSend() {
  console.log('📧 Génération et envoi du rapport');
  
  const sendBtn = document.querySelector('.btn-success');
  if (sendBtn) {
    const originalText = sendBtn.innerHTML;
    sendBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Génération en cours...';
    sendBtn.disabled = true;
    
    setTimeout(() => {
      sendBtn.innerHTML = '<i class="fas fa-check"></i> Rapport envoyé !';
      sendBtn.style.background = 'linear-gradient(135deg, #059669 0%, #10b981 100%)';
      
      setTimeout(() => {
        sendBtn.innerHTML = originalText;
        sendBtn.disabled = false;
        sendBtn.style.background = '';
      }, 3000);
    }, 4000);
  }
}

// Initialisation du flux de données (automatique)
document.addEventListener('DOMContentLoaded', function() {
  // Initialiser le système de mapping réseau
  initNetworkMapping();
  
  // Initialiser le système d'onglets dashboard
  initDashboardTabs();
  
  // Initialiser la section rapports automatisés
  initializeReportsSection();
  
  // Plus de données de test automatiques - la section reste vide par défaut
});

// Fonction temporaire pour ajouter des données de test - DÉSACTIVÉE
function addTestNetworkData() {
  // Plus de données de test automatiques - la section reste vide par défaut
  console.log('addTestNetworkData() called but disabled - network table remains empty');
  return;
}

// =====================================
// SYSTÈME DE GESTION DES ONGLETS DASHBOARD
// =====================================

// Variables globales pour les onglets
let dashboardTabs = {};
let activeTabId = null;
let tabCounter = 1;

// Initialiser le système d'onglets
function initDashboardTabs() {
  console.log('🚀 Initializing dashboard tabs system...');
  
  // Charger les onglets depuis localStorage ou créer un onglet par défaut
  loadTabsFromStorage();
  
  // Créer l'interface des onglets
  createTabsInterface();
  
  // Afficher le premier onglet
  if (Object.keys(dashboardTabs).length > 0) {
    const firstTabId = Object.keys(dashboardTabs)[0];
    switchToTab(firstTabId);
  }
  
  console.log('✅ Dashboard tabs system initialized');
}

// Charger les onglets depuis localStorage
function loadTabsFromStorage() {
  // RESET au refresh - ne pas charger les données sauvegardées
  console.log('🔄 Reset dashboard tabs on page refresh');
  
  // Supprimer les données sauvegardées
  localStorage.removeItem('networkmanager_dashboard_tabs');
  
  // Toujours créer un onglet par défaut vide
  createDefaultTab();
}

// Créer un onglet par défaut
function createDefaultTab() {
  const defaultTabId = 'tab_1';
  dashboardTabs[defaultTabId] = {
    id: defaultTabId,
    name: 'Dashboard Principal',
    widgets: [],
    layout: [],
    created: Date.now()
  };
  activeTabId = defaultTabId;
  tabCounter = 2;
}

// Sauvegarder les onglets dans localStorage
function saveTabsToStorage() {
  try {
    localStorage.setItem('networkmanager_dashboard_tabs', JSON.stringify(dashboardTabs));
  } catch (error) {
    console.error('Erreur lors de la sauvegarde des onglets:', error);
  }
}

// Créer l'interface des onglets
function createTabsInterface() {
  const tabsContainer = document.getElementById('dashboard-tabs');
  if (!tabsContainer) {
    console.error('Container dashboard-tabs non trouvé');
    return;
  }
  
  // Ajouter les styles CSS
  addTabsStyles();
  
  // Vider le container
  tabsContainer.innerHTML = '';
  
  // Créer les onglets existants
  Object.values(dashboardTabs).forEach(tab => {
    createTabElement(tab);
  });
  
  // Créer le bouton "+"
  createAddTabButton();
}

// Ajouter les styles CSS pour les onglets
function addTabsStyles() {
  if (document.getElementById('dashboard-tabs-styles')) return;
  
  const style = document.createElement('style');
  style.id = 'dashboard-tabs-styles';
  style.textContent = `
    .dashboard-tabs-container {
      border-bottom: 1px solid rgba(96, 165, 250, 0.2);
    }
    
    .dashboard-tabs {
      display: flex;
      gap: 2px;
      align-items: center;
      padding: 0 10px;
      border-radius: 8px 8px 0 0;
    }
    
    .dashboard-tab {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 16px;
      background: rgba(30, 41, 59, 0.7);
      border: 1px solid rgba(96, 165, 250, 0.2);
      border-bottom: none;
      border-radius: 8px 8px 0 0;
      color: rgba(255, 255, 255, 0.7);
      cursor: pointer;
      transition: all 0.3s ease;
      position: relative;
      min-width: 120px;
      max-width: 200px;
    }
    
    .dashboard-tab:hover {
      background: rgba(30, 41, 59, 0.9);
      color: white;
      border-color: rgba(96, 165, 250, 0.4);
    }
    
    .dashboard-tab.active {
      background: rgba(96, 165, 250, 0.2);
      color: #60a5fa;
      border-color: #60a5fa;
      z-index: 10;
    }
    
    .tab-name {
      flex: 1;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: 13px;
      font-weight: 500;
    }
    
    .tab-name.editing {
      background: rgba(96, 165, 250, 0.1);
      border: 1px solid #60a5fa;
      border-radius: 4px;
      padding: 2px 6px;
      outline: none;
    }
    
    .tab-actions {
      display: flex;
      gap: 4px;
      opacity: 0;
      transition: opacity 0.2s ease;
    }
    
    .dashboard-tab:hover .tab-actions {
      opacity: 1;
    }
    
    .tab-action {
      width: 18px;
      height: 18px;
      border-radius: 3px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 10px;
      cursor: pointer;
      transition: all 0.2s ease;
    }
    
    .tab-action.edit {
      background: rgba(34, 197, 94, 0.2);
      color: #22c55e;
    }
    
    .tab-action.edit:hover {
      background: rgba(34, 197, 94, 0.3);
      transform: scale(1.1);
    }
    
    .tab-action.delete {
      background: rgba(239, 68, 68, 0.2);
      color: #ef4444;
    }
    
    .tab-action.delete:hover {
      background: rgba(239, 68, 68, 0.3);
      transform: scale(1.1);
    }
    
    .add-tab-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      background: rgba(96, 165, 250, 0.1);
      border: 1px solid rgba(96, 165, 250, 0.3);
      border-radius: 6px;
      color: #60a5fa;
      cursor: pointer;
      transition: all 0.3s ease;
      margin-left: 8px;
    }
    
         .add-tab-btn:hover {
       background: rgba(96, 165, 250, 0.2);
       border-color: #60a5fa;
       transform: scale(1.05);
     }
     
     /* Styles pour le système de widgets */
     .dropped-widget.dragging {
       z-index: 1000 !important;
       box-shadow: 0 10px 30px rgba(96, 165, 250, 0.3);
       border-color: #60a5fa !important;
       transform: scale(1.02);
     }
     
     .widget-placement-preview {
       position: absolute;
       background: rgba(34, 197, 94, 0.3);
       border: 2px dashed #22c55e;
       border-radius: 12px;
       pointer-events: none;
       opacity: 0;
       transition: opacity 0.2s ease;
       z-index: 999;
     }
     
     .widget-placement-preview.visible {
       opacity: 1;
     }
     
     .dashboard-grid.drag-active {
       background-image: 
         linear-gradient(rgba(96, 165, 250, 0.1) 1px, transparent 1px),
         linear-gradient(90deg, rgba(96, 165, 250, 0.1) 1px, transparent 1px);
       background-size: 20px 20px;
     }
     
     .dashboard-grid.drag-over {
       border: 2px dashed #60a5fa;
       background-color: rgba(96, 165, 250, 0.05);
     }
     
     /* Styles détaillés pour les widgets optimisés */
     .dropped-widget {
       background: linear-gradient(135deg, rgba(15, 23, 42, 0.95) 0%, rgba(30, 41, 59, 0.9) 100%);
       border: 1px solid rgba(148, 163, 184, 0.2);
       border-radius: 12px;
       box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
       backdrop-filter: blur(10px);
       overflow: hidden;
       transition: all 0.3s ease;
       position: absolute;
       min-width: 200px;
       min-height: 150px;
       display: flex;
       flex-direction: column;
     }
     
     .dropped-widget:hover {
       border-color: rgba(148, 163, 184, 0.4);
       box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4);
     }
     
     .widget-header {
       background: rgba(30, 41, 59, 0.8);
       padding: 6px 10px;
       display: flex;
       justify-content: space-between;
       align-items: center;
       border-bottom: 1px solid rgba(148, 163, 184, 0.2);
       cursor: move;
       flex-shrink: 0;
       min-height: 32px;
     }
     
     .widget-title {
       color: #e2e8f0;
       font-size: 12px;
       font-weight: 600;
       display: flex;
       align-items: center;
       gap: 6px;
     }
     
     .widget-title i {
       color: #60a5fa;
       font-size: 14px;
       width: 14px;
       text-align: center;
     }
     
     .widget-title span {
       white-space: nowrap;
       overflow: hidden;
       text-overflow: ellipsis;
     }
     
     .widget-close {
       background: rgba(239, 68, 68, 0.8);
       border: none;
       color: white;
       width: 20px;
       height: 20px;
       border-radius: 50%;
       cursor: pointer;
       font-size: 12px;
       display: flex;
       align-items: center;
       justify-content: center;
       transition: all 0.2s ease;
       flex-shrink: 0;
     }
     
     .widget-close:hover {
       background: rgba(239, 68, 68, 1);
       transform: scale(1.1);
     }
     
     .widget-content {
       padding: 8px;
       color: #e2e8f0;
       font-size: 11px;
       flex: 1;
       overflow: hidden;
       display: flex;
       flex-direction: column;
     }
     
     .widget-footer {
       padding: 6px 8px 0;
       border-top: 1px solid rgba(148, 163, 184, 0.1);
       display: flex;
       justify-content: space-between;
       margin-top: auto;
       flex-shrink: 0;
     }
     
     .metric {
       display: flex;
       flex-direction: column;
       align-items: center;
       text-align: center;
       flex: 1;
     }
     
     .metric-value {
       font-size: 12px;
       font-weight: 600;
       color: #60a5fa;
       line-height: 1;
     }
     
     .metric-label {
       font-size: 9px;
       color: #94a3b8;
       margin-top: 2px;
       line-height: 1;
     }
     
     .metric-icon {
       font-size: 12px;
       margin-bottom: 2px;
     }
     
     /* Widget spécifique - Network */
     .network-visual {
       flex: 1;
       display: flex;
       align-items: center;
       justify-content: center;
       position: relative;
     }
     
     .topology-container {
       position: relative;
       width: 100%;
       height: 60px;
       display: flex;
       align-items: center;
       justify-content: space-around;
     }
     
     .device-node {
       width: 24px;
       height: 24px;
       border-radius: 6px;
       display: flex;
       align-items: center;
       justify-content: center;
       font-size: 12px;
       position: relative;
       z-index: 2;
     }
     
     .router-node {
       background: linear-gradient(135deg, #3b82f6, #1d4ed8);
       color: white;
     }
     
     .switch-node {
       background: linear-gradient(135deg, #10b981, #059669);
       color: white;
     }
     
     .pc-node {
       background: linear-gradient(135deg, #8b5cf6, #7c3aed);
       color: white;
     }
     
     .connection-lines {
       position: absolute;
       top: 0;
       left: 0;
       width: 100%;
       height: 100%;
       z-index: 1;
     }
     
     /* Widget spécifique - Stats */
     .stats-container {
       flex: 1;
       display: flex;
       gap: 8px;
       align-items: center;
     }
     
     .stat-card {
       flex: 1;
       background: rgba(30, 41, 59, 0.6);
       border-radius: 8px;
       padding: 8px;
       display: flex;
       align-items: center;
       gap: 6px;
       min-height: 40px;
     }
     
     .stat-card.primary {
       border-left: 3px solid #10b981;
     }
     
     .stat-card.secondary {
       border-left: 3px solid #f59e0b;
     }
     
     .stat-icon {
       font-size: 16px;
       opacity: 0.8;
     }
     
     .stat-info {
       flex: 1;
       overflow: hidden;
     }
     
     .stat-value {
       font-size: 13px;
       font-weight: 600;
       color: #e2e8f0;
       line-height: 1;
       display: block;
     }
     
     .stat-label {
       font-size: 9px;
       color: #94a3b8;
       line-height: 1;
       margin-top: 2px;
       display: block;
     }
     
     /* Widget spécifique - Security */
     .security-main {
       flex: 1;
       display: flex;
       flex-direction: column;
       gap: 8px;
     }
     
     .security-shield {
       display: flex;
       align-items: center;
       gap: 8px;
       background: rgba(34, 197, 94, 0.1);
       border-radius: 6px;
       padding: 6px;
     }
     
     .shield-icon {
       font-size: 20px;
       color: #22c55e;
     }
     
     .security-status-text {
       flex: 1;
     }
     
     .status-title {
       font-size: 11px;
       font-weight: 600;
       color: #e2e8f0;
       line-height: 1;
     }
     
     .status-level {
       font-size: 9px;
       margin-top: 2px;
       line-height: 1;
     }
     
     .status-level.secure {
       color: #22c55e;
     }
     
     .security-alerts {
       display: flex;
       flex-direction: column;
       gap: 3px;
     }
     
     .alert-item {
       display: flex;
       align-items: center;
       gap: 6px;
       font-size: 9px;
     }
     
     .alert-dot {
       width: 6px;
       height: 6px;
       border-radius: 50%;
       flex-shrink: 0;
     }
     
     .alert-item.safe .alert-dot {
       background: #22c55e;
     }
     
     .alert-text {
       color: #94a3b8;
       line-height: 1;
     }
     
     /* Widget spécifique - Logs */
     .logs-container {
       flex: 1;
       display: flex;
       flex-direction: column;
       gap: 4px;
       overflow-y: auto;
       scrollbar-width: thin;
       scrollbar-color: rgba(148, 163, 184, 0.3) transparent;
     }
     
     .logs-container::-webkit-scrollbar {
       width: 4px;
     }
     
     .logs-container::-webkit-scrollbar-track {
       background: transparent;
     }
     
     .logs-container::-webkit-scrollbar-thumb {
       background: rgba(148, 163, 184, 0.3);
       border-radius: 2px;
     }
     
     .log-item {
       display: flex;
       align-items: center;
       gap: 6px;
       padding: 3px 0;
       border-bottom: 1px solid rgba(148, 163, 184, 0.05);
       font-size: 9px;
     }
     
     .log-time {
       color: #64748b;
       font-size: 8px;
       width: 24px;
       flex-shrink: 0;
     }
     
     .log-icon {
       width: 12px;
       font-size: 10px;
       text-align: center;
       flex-shrink: 0;
     }
     
     .log-icon.success {
       color: #22c55e;
     }
     
     .log-icon.warning {
       color: #f59e0b;
     }
     
     .log-icon.info {
       color: #60a5fa;
     }
     
     .log-text {
       color: #e2e8f0;
       flex: 1;
       overflow: hidden;
       text-overflow: ellipsis;
       white-space: nowrap;
       line-height: 1.2;
     }
     
     /* ==================== SECTION RAPPORTS AUTOMATISÉS ==================== */
     .automated-reports-section {
       padding: 100px 0;
       background: linear-gradient(135deg, #0f1419 0%, #1e2a3a 50%, #0f172a 100%);
       position: relative;
       overflow: hidden;
     }
     
     /* Nouveau design simplifié */
     .reports-main-action {
       text-align: center;
       margin: 60px 0;
     }
     
     .create-report-btn {
       background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
       border: none;
       border-radius: 16px;
       padding: 30px 40px;
       color: white;
       font-size: 1.1rem;
       font-weight: 600;
       cursor: pointer;
       display: inline-flex;
       align-items: center;
       gap: 20px;
       transition: all 0.3s ease;
       box-shadow: 0 8px 32px rgba(59, 130, 246, 0.3);
       max-width: 500px;
       width: 100%;
     }
     
     .create-report-btn:hover {
       transform: translateY(-3px);
       box-shadow: 0 12px 40px rgba(59, 130, 246, 0.4);
     }
     
     .btn-icon-wrapper {
       width: 50px;
       height: 50px;
       background: rgba(255, 255, 255, 0.2);
       border-radius: 12px;
       display: flex;
       align-items: center;
       justify-content: center;
       font-size: 1.4rem;
     }
     
     .btn-content {
       flex: 1;
       text-align: left;
     }
     
     .btn-title {
       display: block;
       font-size: 1.2rem;
       margin-bottom: 4px;
     }
     
     .btn-subtitle {
       display: block;
       font-size: 0.9rem;
       opacity: 0.8;
       font-weight: 400;
     }
     
     .btn-arrow {
       font-size: 1.2rem;
       opacity: 0.7;
       transition: all 0.3s ease;
     }
     
     .create-report-btn:hover .btn-arrow {
       opacity: 1;
       transform: translateX(5px);
     }
     
     /* Statistiques */
     .reports-stats {
       display: grid;
       grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
       gap: 20px;
       margin: 60px 0;
     }
     
     .stat-card {
       background: rgba(30, 41, 59, 0.6);
       border: 1px solid rgba(148, 163, 184, 0.2);
       border-radius: 12px;
       padding: 25px;
       display: flex;
       align-items: center;
       gap: 15px;
       transition: all 0.3s ease;
     }
     
     .stat-card:hover {
       background: rgba(30, 41, 59, 0.8);
       border-color: rgba(59, 130, 246, 0.4);
       transform: translateY(-2px);
     }
     
     .stat-icon {
       width: 50px;
       height: 50px;
       background: rgba(59, 130, 246, 0.15);
       border-radius: 10px;
       display: flex;
       align-items: center;
       justify-content: center;
       color: #3b82f6;
       font-size: 1.3rem;
     }
     
     .stat-info {
       flex: 1;
     }
     
     .stat-number {
       display: block;
       font-size: 1.5rem;
       font-weight: 700;
       color: #f8fafc;
       margin-bottom: 4px;
     }
     
     .stat-label {
       display: block;
       font-size: 0.9rem;
       color: #94a3b8;
     }
     
     /* Templates rapides */
     .quick-templates {
       margin-top: 60px;
     }
     
     .quick-templates h3 {
       text-align: center;
       color: #f8fafc;
       font-size: 1.8rem;
       font-weight: 600;
       margin-bottom: 30px;
     }
     
     .templates-row {
       display: grid;
       grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
       gap: 20px;
     }
     
     .quick-template {
       background: rgba(30, 41, 59, 0.6);
       border: 1px solid rgba(148, 163, 184, 0.2);
       border-radius: 12px;
       padding: 25px;
       text-align: center;
       cursor: pointer;
       transition: all 0.3s ease;
       display: flex;
       flex-direction: column;
       align-items: center;
       gap: 15px;
     }
     
     .quick-template:hover {
       background: rgba(30, 41, 59, 0.8);
       border-color: rgba(59, 130, 246, 0.4);
       transform: translateY(-3px);
     }
     
     .quick-template .template-icon {
       width: 60px;
       height: 60px;
       background: rgba(59, 130, 246, 0.15);
       border-radius: 12px;
       display: flex;
       align-items: center;
       justify-content: center;
       color: #3b82f6;
       font-size: 1.5rem;
     }
     
     .template-name {
       color: #f8fafc;
       font-weight: 500;
       font-size: 1.1rem;
     }
     
     .automated-reports-section::before {
       content: '';
       position: absolute;
       top: 0;
       left: 0;
       right: 0;
       bottom: 0;
       background: radial-gradient(circle at 30% 20%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
                   radial-gradient(circle at 70% 80%, rgba(168, 85, 247, 0.08) 0%, transparent 50%);
       pointer-events: none;
     }
     
     .automated-reports-container {
       max-width: 1400px;
       margin: 0 auto;
       padding: 0 30px;
       position: relative;
       z-index: 1;
     }
     
     .reports-title {
       text-align: center;
       font-size: 3.5rem;
       font-weight: 700;
       background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
       -webkit-background-clip: text;
       -webkit-text-fill-color: transparent;
       background-clip: text;
       margin-bottom: 30px;
       text-shadow: 0 4px 20px rgba(59, 130, 246, 0.3);
     }
     
     .reports-subtitle {
       text-align: center;
       margin-bottom: 80px;
     }
     
     .reports-subtitle p {
       font-size: 1.3rem;
       color: rgba(203, 213, 225, 0.9);
       max-width: 800px;
       margin: 0 auto;
       line-height: 1.6;
     }
     
     .reports-content {
       display: grid;
       grid-template-columns: 1fr 1fr;
       grid-template-rows: auto auto;
       gap: 40px;
       margin-bottom: 60px;
     }
     
     .reports-config {
       grid-column: 1;
       grid-row: 1;
     }
     
     .reports-preview {
       grid-column: 2;
       grid-row: 1;
     }
     
     .reports-management {
       grid-column: 1 / -1;
       grid-row: 2;
     }
     
     /* Configuration Card */
     .config-card, .preview-card {
       background: linear-gradient(135deg, rgba(15, 23, 42, 0.9) 0%, rgba(30, 41, 59, 0.8) 100%);
       border: 1px solid rgba(148, 163, 184, 0.2);
       border-radius: 16px;
       backdrop-filter: blur(10px);
       overflow: hidden;
       height: fit-content;
     }
     
     .config-header, .preview-header {
       padding: 25px;
       border-bottom: 1px solid rgba(148, 163, 184, 0.1);
       display: flex;
       justify-content: space-between;
       align-items: center;
     }
     
     .config-header h3, .preview-header h3 {
       color: #f8fafc;
       font-size: 1.4rem;
       font-weight: 600;
       margin: 0;
       display: flex;
       align-items: center;
       gap: 10px;
     }
     
     .config-header i, .preview-header i {
       color: #3b82f6;
     }
     
     .status-badge {
       background: rgba(34, 197, 94, 0.2);
       color: #22c55e;
       padding: 6px 12px;
       border-radius: 20px;
       font-size: 0.85rem;
       font-weight: 500;
       border: 1px solid rgba(34, 197, 94, 0.3);
     }
     
     .config-sections {
       padding: 25px;
       display: flex;
       flex-direction: column;
       gap: 30px;
     }
     
     .config-group h4 {
       color: #e2e8f0;
       font-size: 1.1rem;
       font-weight: 600;
       margin: 0 0 15px 0;
       display: flex;
       align-items: center;
       gap: 8px;
     }
     
     .config-group h4 i {
       color: #60a5fa;
       font-size: 1rem;
     }
     
     /* Frequency Options */
     .frequency-options {
       display: flex;
       flex-direction: column;
       gap: 12px;
     }
     
     .frequency-option {
       background: rgba(30, 41, 59, 0.5);
       border: 1px solid rgba(148, 163, 184, 0.2);
       border-radius: 8px;
       padding: 15px;
       display: flex;
       justify-content: space-between;
       align-items: center;
       cursor: pointer;
       transition: all 0.3s ease;
     }
     
     .frequency-option:hover {
       background: rgba(30, 41, 59, 0.7);
       border-color: rgba(59, 130, 246, 0.4);
     }
     
     .frequency-option.selected {
       background: rgba(59, 130, 246, 0.15);
       border-color: #3b82f6;
       box-shadow: 0 0 15px rgba(59, 130, 246, 0.2);
     }
     
     .frequency-label {
       color: #f8fafc;
       font-weight: 500;
     }
     
     .frequency-day {
       color: #94a3b8;
       font-size: 0.9rem;
     }
     
     /* Modules Grid */
     .modules-grid {
       display: grid;
       grid-template-columns: repeat(2, 1fr);
       gap: 12px;
     }
     
     .module-item {
       background: rgba(30, 41, 59, 0.5);
       border: 1px solid rgba(148, 163, 184, 0.2);
       border-radius: 8px;
       padding: 15px;
       display: flex;
       align-items: center;
       gap: 12px;
       cursor: pointer;
       transition: all 0.3s ease;
       opacity: 0.6;
     }
     
     .module-item.enabled {
       opacity: 1;
       background: rgba(34, 197, 94, 0.1);
       border-color: rgba(34, 197, 94, 0.3);
     }
     
     .module-item:hover {
       background: rgba(30, 41, 59, 0.7);
     }
     
     .module-item i {
       color: #60a5fa;
       font-size: 1.1rem;
       width: 20px;
       text-align: center;
     }
     
     .module-item span {
       color: #e2e8f0;
       font-size: 0.9rem;
       flex: 1;
     }
     
     .module-toggle {
       width: 40px;
       height: 20px;
       background: rgba(71, 85, 105, 0.5);
       border-radius: 10px;
       position: relative;
       transition: all 0.3s ease;
     }
     
     .module-toggle::after {
       content: '';
       position: absolute;
       top: 2px;
       left: 2px;
       width: 16px;
       height: 16px;
       background: #94a3b8;
       border-radius: 50%;
       transition: all 0.3s ease;
     }
     
     .module-toggle.active {
       background: #22c55e;
     }
     
     .module-toggle.active::after {
       left: 22px;
       background: white;
     }
     
     /* Recipients */
     .recipients-list {
       display: flex;
       flex-direction: column;
       gap: 20px;
     }
     
     .recipient-group {
       background: rgba(30, 41, 59, 0.5);
       border: 1px solid rgba(148, 163, 184, 0.2);
       border-radius: 8px;
       padding: 15px;
     }
     
     .group-header {
       display: flex;
       justify-content: space-between;
       align-items: center;
       margin-bottom: 12px;
     }
     
     .group-name {
       color: #f8fafc;
       font-weight: 500;
     }
     
     .group-count {
       color: #94a3b8;
       font-size: 0.85rem;
     }
     
     .group-members {
       display: flex;
       flex-wrap: wrap;
       gap: 8px;
     }
     
     .member-tag {
       background: rgba(59, 130, 246, 0.15);
       color: #93c5fd;
       padding: 6px 12px;
       border-radius: 16px;
       font-size: 0.8rem;
       border: 1px solid rgba(59, 130, 246, 0.3);
     }
     
     /* Preview Section */
     .preview-actions {
       display: flex;
       align-items: center;
       gap: 15px;
     }
     
     .preview-btn {
       background: rgba(59, 130, 246, 0.15);
       color: #3b82f6;
       border: 1px solid rgba(59, 130, 246, 0.3);
       padding: 8px 16px;
       border-radius: 8px;
       cursor: pointer;
       font-size: 0.9rem;
       display: flex;
       align-items: center;
       gap: 8px;
       transition: all 0.3s ease;
     }
     
     .preview-btn:hover {
       background: rgba(59, 130, 246, 0.25);
     }
     
     .format-selector {
       display: flex;
       gap: 8px;
     }
     
     .format-btn {
       background: rgba(71, 85, 105, 0.5);
       color: #94a3b8;
       border: 1px solid rgba(148, 163, 184, 0.2);
       padding: 8px 12px;
       border-radius: 6px;
       cursor: pointer;
       font-size: 0.85rem;
       display: flex;
       align-items: center;
       gap: 6px;
       transition: all 0.3s ease;
     }
     
     .format-btn.active {
       background: rgba(59, 130, 246, 0.2);
       color: #3b82f6;
       border-color: rgba(59, 130, 246, 0.4);
     }
     
     .format-btn:hover {
       background: rgba(71, 85, 105, 0.7);
     }
     
     /* Report Preview Window */
     .preview-content {
       padding: 25px;
     }
     
     .report-preview-window {
       background: rgba(15, 23, 42, 0.8);
       border: 1px solid rgba(148, 163, 184, 0.2);
       border-radius: 12px;
       overflow: hidden;
       min-height: 400px;
     }
     
     .report-header-preview {
       background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
       padding: 20px;
       border-bottom: 1px solid rgba(148, 163, 184, 0.2);
       display: flex;
       align-items: center;
       gap: 20px;
     }
     
     .report-logo {
       display: flex;
       align-items: center;
       gap: 10px;
       color: #3b82f6;
       font-weight: 600;
     }
     
     .report-logo i {
       font-size: 1.5rem;
     }
     
     .report-title-preview h1 {
       color: #f8fafc;
       font-size: 1.5rem;
       margin: 0 0 5px 0;
     }
     
     .report-title-preview p {
       color: #94a3b8;
       margin: 0;
       font-size: 0.9rem;
     }
     
     .report-sections-preview {
       padding: 20px;
       display: flex;
       flex-direction: column;
       gap: 12px;
     }
     
     .report-section-item {
       display: flex;
       align-items: center;
       gap: 15px;
       padding: 12px;
       background: rgba(30, 41, 59, 0.3);
       border-radius: 8px;
       transition: all 0.3s ease;
     }
     
     .report-section-item:hover {
       background: rgba(30, 41, 59, 0.5);
     }
     
     .report-section-item i {
       color: #60a5fa;
       font-size: 1.1rem;
       width: 20px;
       text-align: center;
     }
     
     .section-info {
       flex: 1;
       display: flex;
       flex-direction: column;
       gap: 4px;
     }
     
     .section-title {
       color: #e2e8f0;
       font-weight: 500;
       font-size: 0.95rem;
     }
     
     .section-desc {
       color: #94a3b8;
       font-size: 0.8rem;
     }
     
     .section-pages {
       color: #60a5fa;
       font-size: 0.85rem;
       font-weight: 500;
     }
     
     .report-stats-preview {
       padding: 15px 20px;
       background: rgba(30, 41, 59, 0.3);
       border-top: 1px solid rgba(148, 163, 184, 0.1);
       display: flex;
       justify-content: space-around;
     }
     
     .stat-item {
       display: flex;
       flex-direction: column;
       align-items: center;
       gap: 4px;
     }
     
     .stat-label {
       color: #94a3b8;
       font-size: 0.8rem;
     }
     
     .stat-value {
       color: #f8fafc;
       font-weight: 600;
       font-size: 1.1rem;
     }
     
     /* Preview Footer */
     .preview-footer {
       padding: 20px 25px;
       border-top: 1px solid rgba(148, 163, 184, 0.1);
       display: flex;
       justify-content: space-between;
       align-items: center;
     }
     
     .generation-info {
       display: flex;
       align-items: center;
       gap: 8px;
       color: #94a3b8;
       font-size: 0.9rem;
     }
     
     .generation-info i {
       color: #60a5fa;
     }
     
     .preview-actions-bottom {
       display: flex;
       gap: 12px;
     }
     
     .btn-secondary, .btn-success {
       padding: 10px 20px;
       border-radius: 8px;
       cursor: pointer;
       font-size: 0.9rem;
       font-weight: 500;
       display: flex;
       align-items: center;
       gap: 8px;
       transition: all 0.3s ease;
     }
     
     .btn-secondary {
       background: rgba(71, 85, 105, 0.5);
       color: #e2e8f0;
       border: 1px solid rgba(148, 163, 184, 0.3);
     }
     
     .btn-secondary:hover {
       background: rgba(71, 85, 105, 0.7);
     }
     
     .btn-success {
       background: linear-gradient(135deg, #059669 0%, #10b981 100%);
       color: white;
       border: none;
       box-shadow: 0 4px 15px rgba(5, 150, 105, 0.3);
     }
     
     .btn-success:hover {
       transform: translateY(-1px);
       box-shadow: 0 6px 20px rgba(5, 150, 105, 0.4);
     }
     
     /* Management Section */
     .reports-management {
       background: linear-gradient(135deg, rgba(15, 23, 42, 0.9) 0%, rgba(30, 41, 59, 0.8) 100%);
       border: 1px solid rgba(148, 163, 184, 0.2);
       border-radius: 16px;
       backdrop-filter: blur(10px);
       overflow: hidden;
     }
     
     .management-tabs {
       display: flex;
       border-bottom: 1px solid rgba(148, 163, 184, 0.2);
     }
     
     .tab-btn {
       flex: 1;
       padding: 20px;
       background: transparent;
       color: #94a3b8;
       border: none;
       cursor: pointer;
       font-size: 1rem;
       font-weight: 500;
       display: flex;
       align-items: center;
       justify-content: center;
       gap: 8px;
       transition: all 0.3s ease;
       position: relative;
     }
     
     .tab-btn:hover {
       color: #e2e8f0;
       background: rgba(30, 41, 59, 0.3);
     }
     
     .tab-btn.active {
       color: #3b82f6;
       background: rgba(59, 130, 246, 0.1);
     }
     
     .tab-btn.active::after {
       content: '';
       position: absolute;
       bottom: 0;
       left: 0;
       right: 0;
       height: 2px;
       background: #3b82f6;
     }
     
     .tab-content {
       padding: 30px;
       display: none;
     }
     
     .tab-content.active {
       display: block;
     }
     
     /* Templates Grid */
     .templates-grid {
       display: grid;
       grid-template-columns: repeat(3, 1fr);
       gap: 20px;
     }
     
     .template-card {
       background: rgba(30, 41, 59, 0.5);
       border: 1px solid rgba(148, 163, 184, 0.2);
       border-radius: 12px;
       padding: 20px;
       transition: all 0.3s ease;
       cursor: pointer;
     }
     
     .template-card:hover {
       background: rgba(30, 41, 59, 0.7);
       border-color: rgba(59, 130, 246, 0.4);
       transform: translateY(-2px);
     }
     
     .template-card.featured {
       border-color: #f59e0b;
       background: rgba(245, 158, 11, 0.1);
     }
     
     .template-icon {
       width: 50px;
       height: 50px;
       border-radius: 10px;
       background: rgba(59, 130, 246, 0.15);
       display: flex;
       align-items: center;
       justify-content: center;
       margin-bottom: 15px;
     }
     
     .template-icon i {
       color: #3b82f6;
       font-size: 1.5rem;
     }
     
     .template-card.featured .template-icon {
       background: rgba(245, 158, 11, 0.15);
     }
     
     .template-card.featured .template-icon i {
       color: #f59e0b;
     }
     
     .template-info h4 {
       color: #f8fafc;
       font-size: 1.1rem;
       font-weight: 600;
       margin: 0 0 8px 0;
     }
     
     .template-info p {
       color: #94a3b8;
       font-size: 0.9rem;
       margin: 0 0 15px 0;
       line-height: 1.4;
     }
     
     .template-tags {
       display: flex;
       flex-wrap: wrap;
       gap: 6px;
       margin-bottom: 15px;
     }
     
     .tag {
       background: rgba(59, 130, 246, 0.15);
       color: #93c5fd;
       padding: 4px 8px;
       border-radius: 12px;
       font-size: 0.75rem;
       border: 1px solid rgba(59, 130, 246, 0.3);
     }
     
     .template-status {
       padding: 6px 12px;
       border-radius: 16px;
       font-size: 0.8rem;
       font-weight: 500;
       text-align: center;
     }
     
     .template-card .template-status {
       background: rgba(34, 197, 94, 0.2);
       color: #22c55e;
       border: 1px solid rgba(34, 197, 94, 0.3);
     }
     
     /* History List */
     .history-list {
       display: flex;
       flex-direction: column;
       gap: 15px;
     }
     
     .history-item {
       background: rgba(30, 41, 59, 0.5);
       border: 1px solid rgba(148, 163, 184, 0.2);
       border-radius: 12px;
       padding: 20px;
       display: flex;
       align-items: center;
       gap: 20px;
       transition: all 0.3s ease;
     }
     
     .history-item:hover {
       background: rgba(30, 41, 59, 0.7);
     }
     
     .history-icon {
       width: 40px;
       height: 40px;
       border-radius: 50%;
       display: flex;
       align-items: center;
       justify-content: center;
       font-size: 1.1rem;
     }
     
     .history-icon.success {
       background: rgba(34, 197, 94, 0.2);
       color: #22c55e;
     }
     
     .history-icon.warning {
       background: rgba(245, 158, 11, 0.2);
       color: #f59e0b;
     }
     
     .history-info {
       flex: 1;
     }
     
     .history-info h4 {
       color: #f8fafc;
       font-size: 1rem;
       font-weight: 600;
       margin: 0 0 5px 0;
     }
     
     .history-info p {
       color: #94a3b8;
       font-size: 0.85rem;
       margin: 0;
     }
     
     .history-actions {
       display: flex;
       gap: 8px;
     }
     
     .btn-icon {
       width: 36px;
       height: 36px;
       border-radius: 8px;
       background: rgba(71, 85, 105, 0.5);
       color: #94a3b8;
       border: 1px solid rgba(148, 163, 184, 0.2);
       cursor: pointer;
       display: flex;
       align-items: center;
       justify-content: center;
       transition: all 0.3s ease;
     }
     
     .btn-icon:hover {
       background: rgba(71, 85, 105, 0.7);
       color: #e2e8f0;
     }
     
     /* Schedule Calendar */
     .schedule-calendar {
       max-width: 600px;
       margin: 0 auto;
     }
     
     .calendar-header {
       display: flex;
       justify-content: space-between;
       align-items: center;
       margin-bottom: 20px;
       padding: 0 10px;
     }
     
     .calendar-header h4 {
       color: #f8fafc;
       font-size: 1.3rem;
       font-weight: 600;
       margin: 0;
     }
     
     .calendar-nav {
       display: flex;
       gap: 8px;
     }
     
     .calendar-grid {
       display: grid;
       grid-template-columns: repeat(7, 1fr);
       gap: 2px;
       margin-bottom: 20px;
     }
     
     .calendar-day {
       aspect-ratio: 1;
       display: flex;
       align-items: center;
       justify-content: center;
       background: rgba(30, 41, 59, 0.3);
       border-radius: 8px;
       font-size: 0.9rem;
       position: relative;
       cursor: pointer;
       transition: all 0.3s ease;
     }
     
     .calendar-day.header {
       background: transparent;
       color: #94a3b8;
       font-weight: 600;
       cursor: default;
     }
     
     .calendar-day:not(.header):hover {
       background: rgba(30, 41, 59, 0.5);
     }
     
     .calendar-day.scheduled {
       background: rgba(59, 130, 246, 0.2);
       color: #3b82f6;
       font-weight: 600;
     }
     
     .calendar-day.today {
       border: 2px solid #3b82f6;
       box-shadow: 0 0 10px rgba(59, 130, 246, 0.3);
     }
     
     .calendar-day.next-month {
       opacity: 0.5;
     }
     
     .schedule-indicator {
       position: absolute;
       bottom: 2px;
       left: 50%;
       transform: translateX(-50%);
       width: 6px;
       height: 6px;
       border-radius: 50%;
     }
     
     .schedule-indicator.executive {
       background: #3b82f6;
     }
     
     .schedule-indicator.security {
       background: #f59e0b;
     }
     
     .schedule-indicator.technical {
       background: #10b981;
     }
     
     .schedule-legend {
       display: flex;
       justify-content: center;
       gap: 20px;
       padding-top: 20px;
       border-top: 1px solid rgba(148, 163, 184, 0.2);
     }
     
     .legend-item {
       display: flex;
       align-items: center;
       gap: 8px;
       color: #94a3b8;
       font-size: 0.85rem;
     }
     
     .legend-color {
       width: 12px;
       height: 12px;
       border-radius: 50%;
     }
     
     .legend-color.executive {
       background: #3b82f6;
     }
     
     .legend-color.security {
       background: #f59e0b;
     }
     
     .legend-color.technical {
       background: #10b981;
     }
     
     /* Responsive */
     @media (max-width: 1200px) {
       .reports-content {
         grid-template-columns: 1fr;
         grid-template-rows: auto auto auto;
       }
       
       .reports-config {
         grid-column: 1;
         grid-row: 1;
       }
       
       .reports-preview {
         grid-column: 1;
         grid-row: 2;
       }
       
       .reports-management {
         grid-column: 1;
         grid-row: 3;
       }
       
       .templates-grid {
         grid-template-columns: repeat(2, 1fr);
       }
       
       .modules-grid {
         grid-template-columns: 1fr;
       }
     }
     
     @media (max-width: 768px) {
       .automated-reports-container {
         padding: 0 20px;
       }
       
       .reports-title {
         font-size: 2.5rem;
       }
       
       .reports-subtitle p {
         font-size: 1.1rem;
       }
       
       .templates-grid {
         grid-template-columns: 1fr;
       }
       
       .preview-footer {
         flex-direction: column;
         gap: 15px;
         align-items: stretch;
       }
       
       .preview-actions-bottom {
         justify-content: center;
       }
     }
   `;
   
   document.head.appendChild(style);
}

// Créer un élément d'onglet
function createTabElement(tab) {
  const tabsContainer = document.getElementById('dashboard-tabs');
  
  const tabElement = document.createElement('div');
  tabElement.className = 'dashboard-tab';
  tabElement.setAttribute('data-tab-id', tab.id);
  
  tabElement.innerHTML = `
    <span class="tab-name" title="${tab.name}">${tab.name}</span>
    <div class="tab-actions">
      <div class="tab-action edit" title="Renommer">
        <i class="fas fa-edit"></i>
      </div>
      <div class="tab-action delete" title="Supprimer">
        <i class="fas fa-times"></i>
      </div>
    </div>
  `;
  
  // Événement clic sur l'onglet principal
  const tabName = tabElement.querySelector('.tab-name');
  tabName.addEventListener('click', (e) => {
    e.stopPropagation();
    console.log(`📑 Switching to tab: ${tab.id}`);
    switchToTab(tab.id);
  });
  
  // Événement pour le bouton d'édition
  const editBtn = tabElement.querySelector('.tab-action.edit');
  editBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    console.log(`✏️ Editing tab: ${tab.id}`);
    startRenameTab(tab.id, tabElement);
  });
  
  // Événement pour le bouton de suppression
  const deleteBtn = tabElement.querySelector('.tab-action.delete');
  deleteBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    console.log(`🗑️ Delete button clicked for tab: ${tab.id}`);
    deleteTab(tab.id);
  });
  
  tabsContainer.appendChild(tabElement);
}

// Créer le bouton d'ajout d'onglet
function createAddTabButton() {
  const tabsContainer = document.getElementById('dashboard-tabs');
  
  const addBtn = document.createElement('div');
  addBtn.className = 'add-tab-btn';
  addBtn.title = 'Ajouter un onglet';
  addBtn.innerHTML = '<i class="fas fa-plus"></i>';
  addBtn.id = 'add-tab-button'; // Ajouter un ID pour le référencer
  
  addBtn.addEventListener('click', createNewTab);
  
  tabsContainer.appendChild(addBtn);
}

// Créer un élément d'onglet avant le bouton +
function createTabElementBeforeAddButton(tab) {
  const tabsContainer = document.getElementById('dashboard-tabs');
  const addButton = document.getElementById('add-tab-button');
  
  const tabElement = document.createElement('div');
  tabElement.className = 'dashboard-tab';
  tabElement.setAttribute('data-tab-id', tab.id);
  
  tabElement.innerHTML = `
    <span class="tab-name" title="${tab.name}">${tab.name}</span>
    <div class="tab-actions">
      <div class="tab-action edit" title="Renommer">
        <i class="fas fa-edit"></i>
      </div>
      <div class="tab-action delete" title="Supprimer">
        <i class="fas fa-times"></i>
      </div>
    </div>
  `;
  
  // Événement clic sur l'onglet principal
  const tabName = tabElement.querySelector('.tab-name');
  tabName.addEventListener('click', (e) => {
    e.stopPropagation();
    console.log(`📑 Switching to tab: ${tab.id}`);
    switchToTab(tab.id);
  });
  
  // Événement pour le bouton d'édition
  const editBtn = tabElement.querySelector('.tab-action.edit');
  editBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    console.log(`✏️ Editing tab: ${tab.id}`);
    startRenameTab(tab.id, tabElement);
  });
  
  // Événement pour le bouton de suppression
  const deleteBtn = tabElement.querySelector('.tab-action.delete');
  deleteBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    console.log(`🗑️ Delete button clicked for tab: ${tab.id}`);
    deleteTab(tab.id);
  });
  
  // Insérer avant le bouton +
  if (addButton) {
    tabsContainer.insertBefore(tabElement, addButton);
  } else {
    tabsContainer.appendChild(tabElement);
  }
}

// Basculer vers un onglet
function switchToTab(tabId) {
  if (!dashboardTabs[tabId]) return;
  
  // Sauvegarder l'état de l'onglet actuel
  if (activeTabId && dashboardTabs[activeTabId]) {
    saveCurrentTabState();
  }
  
  // Changer l'onglet actif
  activeTabId = tabId;
  
  // Mettre à jour l'interface
  updateTabsInterface();
  
  // Charger les widgets de l'onglet
  loadTabWidgets(tabId);
  
  console.log('📑 Switched to tab:', tabId, dashboardTabs[tabId].name);
}

// Mettre à jour l'interface des onglets
function updateTabsInterface() {
  document.querySelectorAll('.dashboard-tab').forEach(tab => {
    tab.classList.remove('active');
  });
  
  const activeTab = document.querySelector(`[data-tab-id="${activeTabId}"]`);
  if (activeTab) {
    activeTab.classList.add('active');
  }
}

// Sauvegarder l'état de l'onglet actuel
function saveCurrentTabState() {
  if (!activeTabId || !dashboardTabs[activeTabId]) return;
  
  const dashboardGrid = document.getElementById('dashboard-grid');
  if (!dashboardGrid) return;
  
  // Récupérer uniquement les widgets (pas les autres éléments comme l'aperçu de placement)
  const widgetElements = dashboardGrid.querySelectorAll('.dropped-widget');
  const widgets = Array.from(widgetElements).map((widget, index) => {
    return {
      id: widget.id || `widget_${Date.now()}_${index}`,
      type: widget.getAttribute('data-widget-type') || 'unknown',
      position: {
        x: parseInt(widget.style.left) || 0,
        y: parseInt(widget.style.top) || 0
      },
      size: {
        width: parseInt(widget.style.width) || 280,
        height: parseInt(widget.style.height) || 240
      },
      content: widget.innerHTML
    };
  });
  
  dashboardTabs[activeTabId].widgets = widgets;
  dashboardTabs[activeTabId].lastModified = Date.now();
  
  saveTabsToStorage();
  
  console.log(`💾 Saved ${widgets.length} widgets for tab: ${dashboardTabs[activeTabId].name}`);
}

// Charger les widgets d'un onglet
function loadTabWidgets(tabId) {
  const tab = dashboardTabs[tabId];
  if (!tab) return;
  
  const dashboardGrid = document.getElementById('dashboard-grid');
  if (!dashboardGrid) return;
  
  // Vider la grille
  dashboardGrid.innerHTML = '';
  
  // Recréer l'élément de preview si nécessaire
  recreatePlacementPreview();
  
  // Réinitialiser le système de drag and drop
  reinitializeDragAndDrop();
  
  // Charger les widgets de l'onglet
  if (tab.widgets && tab.widgets.length > 0) {
    tab.widgets.forEach(widgetData => {
      createWidgetFromData(widgetData, dashboardGrid);
    });
  }
  // Plus de widgets de démonstration automatiques - les onglets restent vides par défaut
}

// Réinitialiser le système de drag and drop
function reinitializeDragAndDrop() {
  const dashboardGrid = document.querySelector('.dashboard-grid');
  const widgetCards = document.querySelectorAll('.widget-card');
  
  if (!dashboardGrid) return;
  
  // Nettoyer les anciens event listeners (éviter les doublons)
  dashboardGrid.removeEventListener('dragover', handleTabDragOver);
  dashboardGrid.removeEventListener('drop', handleTabDrop);
  dashboardGrid.removeEventListener('dragenter', handleTabDragEnter);
  dashboardGrid.removeEventListener('dragleave', handleTabDragLeave);
  
  // Réattacher les event listeners
  dashboardGrid.addEventListener('dragover', handleTabDragOver);
  dashboardGrid.addEventListener('drop', handleTabDrop);
  dashboardGrid.addEventListener('dragenter', handleTabDragEnter);
  dashboardGrid.addEventListener('dragleave', handleTabDragLeave);
  
  // S'assurer que les cartes de widgets ont les bons event listeners
  widgetCards.forEach(card => {
    // Nettoyer les anciens
    card.removeEventListener('dragstart', handleTabDragStart);
    card.removeEventListener('dragend', handleTabDragEnd);
    
    // Réattacher
    card.addEventListener('dragstart', handleTabDragStart);
    card.addEventListener('dragend', handleTabDragEnd);
  });
}

// Event handlers adaptés pour le système d'onglets
function handleTabDragStart(e) {
  const card = e.target;
  const widgetType = card.dataset.widgetType;
  
  e.dataTransfer.setData('text/plain', widgetType);
  e.dataTransfer.effectAllowed = 'copy';
  
  window.currentDragWidgetType = widgetType;
  
  card.style.opacity = '0.5';
  card.style.transform = 'scale(0.9)';
  
  const dashboardGrid = document.querySelector('.dashboard-grid');
  dashboardGrid.classList.add('drag-active');
}

function handleTabDragEnd(e) {
  const card = e.target;
  
  card.style.opacity = '1';
  card.style.transform = 'scale(1)';
  
  const dashboardGrid = document.querySelector('.dashboard-grid');
  dashboardGrid.classList.remove('drag-active', 'drag-over');
  hideTabPlacementPreview();
  
  window.currentDragWidgetType = null;
  window.previewPosition = null;
  window.previewDimensions = null;
}

function handleTabDragOver(e) {
  e.preventDefault();
  e.dataTransfer.dropEffect = 'copy';
  
  if (window.currentDragWidgetType) {
    updateTabPlacementPreview(e, window.currentDragWidgetType);
  }
}

function handleTabDragEnter(e) {
  e.preventDefault();
  const dashboardGrid = document.querySelector('.dashboard-grid');
  dashboardGrid.classList.add('drag-over');
}

function handleTabDragLeave(e) {
  if (!e.currentTarget.contains(e.relatedTarget)) {
    const dashboardGrid = document.querySelector('.dashboard-grid');
    dashboardGrid.classList.remove('drag-over');
  }
}

function handleTabDrop(e) {
  e.preventDefault();
  
  const widgetType = e.dataTransfer.getData('text/plain');
  
  if (window.previewPosition && widgetType) {
    createTabWidget(widgetType, window.previewPosition.x, window.previewPosition.y);
  }
  
  const dashboardGrid = document.querySelector('.dashboard-grid');
  dashboardGrid.classList.remove('drag-active', 'drag-over');
  hideTabPlacementPreview();
  
  window.previewPosition = null;
  window.previewDimensions = null;
}

// Fonctions de placement preview adaptées
function updateTabPlacementPreview(e, widgetType) {
  const preview = document.getElementById('widget-placement-preview');
  const dashboardGrid = document.querySelector('.dashboard-grid');
  
  if (!preview || !dashboardGrid) return;
  
  const rect = dashboardGrid.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  
  const dimensions = getTabWidgetDimensions(widgetType);
  
  let placementX = x - (dimensions.width / 2);
  let placementY = y - (dimensions.height / 2);
  
  // Appliquer le magnétisme (snap to grid)
  const snappedPosition = snapTabPositionToGrid(placementX, placementY);
  
  // Trouver une position libre avec détection de collision
  const freePosition = findTabFreePosition(snappedPosition.x, snappedPosition.y, dimensions.width, dimensions.height, dashboardGrid);
  
  // Stocker la position
  window.previewPosition = freePosition;
  window.previewDimensions = dimensions;
  
  // Positionner le preview
  preview.style.left = freePosition.x + 'px';
  preview.style.top = freePosition.y + 'px';
  preview.style.width = dimensions.width + 'px';
  preview.style.height = dimensions.height + 'px';
  preview.classList.add('visible');
}

// Fonctions de snap adaptées pour les onglets
function snapTabToGrid(value) {
  const gridSize = 20; // Taille de la grille
  return Math.round(value / gridSize) * gridSize;
}

function snapTabPositionToGrid(x, y) {
  return {
    x: Math.max(0, snapTabToGrid(x)),
    y: Math.max(0, snapTabToGrid(y))
  };
}

// Fonction pour trouver une position libre
function findTabFreePosition(preferredX, preferredY, width, height, container) {
  let testX = preferredX;
  let testY = preferredY;
  
  // Vérifier si la position préférée est libre
  if (!hasTabCollisionWithWidgets(testX, testY, width, height, container)) {
    return { x: testX, y: testY };
  }
  
  // Chercher une position libre dans un rayon autour de la position préférée
  const gridSize = 20;
  const maxAttempts = 10;
  
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const radius = attempt * gridSize;
    
    // Tester les positions en spirale autour de la position préférée
    for (let angle = 0; angle < 360; angle += 45) {
      const radians = (angle * Math.PI) / 180;
      testX = preferredX + Math.cos(radians) * radius;
      testY = preferredY + Math.sin(radians) * radius;
      
      // Snap to grid
      const snapped = snapTabPositionToGrid(testX, testY);
      
      // Vérifier les limites du container
      if (snapped.x + width <= container.clientWidth && 
          snapped.y + height <= container.clientHeight &&
          !hasTabCollisionWithWidgets(snapped.x, snapped.y, width, height, container)) {
        return snapped;
      }
    }
  }
  
  // Si aucune position libre trouvée, utiliser la position préférée
  return { x: testX, y: testY };
}

// Fonction de détection de collision
function hasTabCollisionWithWidgets(x, y, width, height, container) {
  const widgets = container.querySelectorAll('.dropped-widget');
  
  for (let widget of widgets) {
    const widgetRect = {
      x: parseInt(widget.style.left) || 0,
      y: parseInt(widget.style.top) || 0,
      width: parseInt(widget.style.width) || 0,
      height: parseInt(widget.style.height) || 0
    };
    
    // Vérifier si les rectangles se chevauchent
    if (x < widgetRect.x + widgetRect.width &&
        x + width > widgetRect.x &&
        y < widgetRect.y + widgetRect.height &&
        y + height > widgetRect.y) {
      return true;
    }
  }
  
  return false;
}

function hideTabPlacementPreview() {
  const preview = document.getElementById('widget-placement-preview');
  if (preview) {
    preview.classList.remove('visible');
  }
}

function getTabWidgetDimensions(widgetType) {
  const dimensions = {
    network: { width: 280, height: 240 },
    stats: { width: 360, height: 260 },
    security: { width: 280, height: 240 },
    logs: { width: 280, height: 240 }
  };
  
  return dimensions[widgetType] || { width: 280, height: 240 };
}

// Créer un nouveau widget depuis le drag and drop
function createTabWidget(type, x, y) {
  const dashboardGrid = document.querySelector('.dashboard-grid');
  if (!dashboardGrid) return;
  
  const widget = document.createElement('div');
  widget.className = 'dropped-widget';
  widget.setAttribute('data-widget-type', type);
  widget.id = `widget_${Date.now()}_${type}`;
  
  widget.style.cssText = `
    position: absolute;
    left: ${x}px;
    top: ${y}px;
    width: ${window.previewDimensions.width}px;
    height: ${window.previewDimensions.height}px;
    transition: none;
  `;
  
  widget.innerHTML = getSimpleWidgetContent(type);
  makeTabWidgetInteractive(widget);
  widget.classList.add('widget-appear');
  
  dashboardGrid.appendChild(widget);
  
  // Sauvegarder l'état après ajout
  setTimeout(() => {
    if (activeTabId && dashboardTabs[activeTabId]) {
      saveCurrentTabState();
    }
  }, 100);
}

// Créer un widget à partir des données sauvegardées
function createWidgetFromData(widgetData, container) {
  const widget = document.createElement('div');
  widget.id = widgetData.id;
  widget.className = 'dropped-widget';
  widget.setAttribute('data-widget-type', widgetData.type);
  
  widget.style.cssText = `
    position: absolute;
    left: ${widgetData.position.x}px;
    top: ${widgetData.position.y}px;
    width: ${widgetData.size.width}px;
    height: ${widgetData.size.height}px;
    transition: none;
  `;
  
  widget.innerHTML = widgetData.content;
  
  // Rendre le widget draggable et resizable avec les fonctions globales
  makeTabWidgetInteractive(widget);
  
  // Ajouter l'animation d'apparition
  widget.classList.add('widget-appear');
  
  container.appendChild(widget);
}

// Recréer l'élément de placement preview
function recreatePlacementPreview() {
  // Supprimer l'ancien preview s'il existe
  const existingPreview = document.getElementById('widget-placement-preview');
  if (existingPreview) {
    existingPreview.remove();
  }
  
  // Créer un nouveau preview
  const preview = document.createElement('div');
  preview.className = 'widget-placement-preview';
  preview.id = 'widget-placement-preview';
  
  const dashboardGrid = document.querySelector('.dashboard-grid');
  if (dashboardGrid) {
    dashboardGrid.appendChild(preview);
  }
}

// Fonction simplifiée pour créer des widgets de démo
function createSimpleDemoWidgets() {
  const grid = document.querySelector('.dashboard-grid');
  if (!grid) return;
  
  // Widget de démo réseau
  const networkWidget = document.createElement('div');
  networkWidget.className = 'dropped-widget';
  networkWidget.setAttribute('data-widget-type', 'network');
  networkWidget.id = `widget_${Date.now()}_network`;
  networkWidget.style.cssText = `
    position: absolute;
    left: 20px;
    top: 20px;
    width: 280px;
    height: 240px;
    transition: none;
  `;
  
  networkWidget.innerHTML = getSimpleWidgetContent('network');
  makeTabWidgetInteractive(networkWidget);
  networkWidget.classList.add('widget-appear');
  grid.appendChild(networkWidget);
  
  // Widget de démo stats
  const statsWidget = document.createElement('div');
  statsWidget.className = 'dropped-widget';
  statsWidget.setAttribute('data-widget-type', 'stats');
  statsWidget.id = `widget_${Date.now()}_stats`;
  statsWidget.style.cssText = `
    position: absolute;
    left: 320px;
    top: 20px;
    width: 360px;
    height: 260px;
    transition: none;
  `;
  
  statsWidget.innerHTML = getSimpleWidgetContent('stats');
  makeTabWidgetInteractive(statsWidget);
  statsWidget.classList.add('widget-appear');
  grid.appendChild(statsWidget);
}

// Contenu optimisé et responsive pour les widgets
function getSimpleWidgetContent(type) {
  const contents = {
    network: `
      <div class="widget-header">
        <div class="widget-title">
          <i class="fas fa-network-wired"></i>
          <span>Cartographie</span>
        </div>
        <button class="widget-close" onclick="removeTabWidget(this)">×</button>
      </div>
      <div class="widget-content">
        <div class="network-visual">
          <div class="topology-container">
            <div class="device-node router-node" title="Routeur principal">
              <i class="fas fa-router"></i>
            </div>
            <div class="device-node switch-node" title="Switch réseau">
              <i class="fas fa-network-wired"></i>
            </div>
            <div class="device-node pc-node" title="Stations de travail">
              <i class="fas fa-desktop"></i>
            </div>
            <svg class="connection-lines" viewBox="0 0 100 80">
              <line x1="20" y1="25" x2="50" y2="25" stroke="#60a5fa" stroke-width="2"/>
              <line x1="50" y1="25" x2="80" y2="25" stroke="#60a5fa" stroke-width="2"/>
            </svg>
          </div>
        </div>
        <div class="widget-footer">
          <div class="metric">
            <span class="metric-value">12</span>
            <span class="metric-label">Équipements</span>
          </div>
          <div class="metric">
            <span class="metric-icon">🔒</span>
            <span class="metric-label">Sécurisé</span>
          </div>
        </div>
      </div>
    `,
    stats: `
      <div class="widget-header">
        <div class="widget-title">
          <i class="fas fa-chart-line"></i>
          <span>Trafic</span>
        </div>
        <button class="widget-close" onclick="removeTabWidget(this)">×</button>
      </div>
      <div class="widget-content">
        <div class="stats-container">
          <div class="stat-card primary">
            <div class="stat-icon">⬇️</div>
            <div class="stat-info">
              <div class="stat-value">2.4GB</div>
              <div class="stat-label">Entrant</div>
            </div>
          </div>
          <div class="stat-card secondary">
            <div class="stat-icon">⬆️</div>
            <div class="stat-info">
              <div class="stat-value">1.8GB</div>
              <div class="stat-label">Sortant</div>
            </div>
          </div>
        </div>
        <div class="widget-footer">
          <div class="metric">
            <span class="metric-value">99.2%</span>
            <span class="metric-label">Uptime</span>
          </div>
          <div class="metric">
            <span class="metric-icon">📊</span>
            <span class="metric-label">Temps réel</span>
          </div>
        </div>
      </div>
    `,
    security: `
      <div class="widget-header">
        <div class="widget-title">
          <i class="fas fa-shield-alt"></i>
          <span>Sécurité</span>
        </div>
        <button class="widget-close" onclick="removeTabWidget(this)">×</button>
      </div>
      <div class="widget-content">
        <div class="security-main">
          <div class="security-shield">
            <div class="shield-icon">🛡️</div>
            <div class="security-status-text">
              <div class="status-title">Réseau Protégé</div>
              <div class="status-level secure">Niveau Élevé</div>
            </div>
          </div>
          <div class="security-alerts">
            <div class="alert-item safe">
              <span class="alert-dot"></span>
              <span class="alert-text">Pare-feu actif</span>
            </div>
            <div class="alert-item safe">
              <span class="alert-dot"></span>
              <span class="alert-text">IDS surveillant</span>
            </div>
          </div>
        </div>
        <div class="widget-footer">
          <div class="metric">
            <span class="metric-value">0</span>
            <span class="metric-label">Menaces</span>
          </div>
          <div class="metric">
            <span class="metric-icon">✅</span>
            <span class="metric-label">Sain</span>
          </div>
        </div>
      </div>
    `,
    logs: `
      <div class="widget-header">
        <div class="widget-title">
          <i class="fas fa-terminal"></i>
          <span>Activité</span>
        </div>
        <button class="widget-close" onclick="removeTabWidget(this)">×</button>
      </div>
      <div class="widget-content">
        <div class="logs-container">
          <div class="log-item">
            <span class="log-time">14:32</span>
            <span class="log-icon success">✓</span>
            <span class="log-text">Authentification réussie</span>
          </div>
          <div class="log-item">
            <span class="log-time">14:29</span>
            <span class="log-icon warning">⚠</span>
            <span class="log-text">Connexion suspecte bloquée</span>
          </div>
          <div class="log-item">
            <span class="log-time">14:15</span>
            <span class="log-icon info">ℹ</span>
            <span class="log-text">Scan réseau terminé</span>
          </div>
          <div class="log-item">
            <span class="log-time">14:00</span>
            <span class="log-icon success">✓</span>
            <span class="log-text">Sauvegarde complétée</span>
          </div>
        </div>
      </div>
    `
  };
  
  return contents[type] || contents.network;
}

// Fonction pour rendre les widgets interactifs avec magnétisme
function makeTabWidgetInteractive(widget) {
  let isDragging = false;
  let startX, startY, initialX, initialY;
  let currentWidget = widget;
  
  const header = widget.querySelector('.widget-header');
  if (header) {
    header.style.cursor = 'move';
    
    header.addEventListener('mousedown', (e) => {
      if (e.target.classList.contains('widget-close')) return;
      
      isDragging = true;
      currentWidget = widget;
      startX = e.clientX;
      startY = e.clientY;
      initialX = parseInt(widget.style.left) || 0;
      initialY = parseInt(widget.style.top) || 0;
      
      widget.style.zIndex = '1000';
      widget.classList.add('dragging');
      e.preventDefault();
    });
  }
  
  // Event listeners globaux pour le drag
  const handleMouseMove = (e) => {
    if (!isDragging || !currentWidget) return;
    
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    
    let newX = initialX + dx;
    let newY = initialY + dy;
    
    // Appliquer le magnétisme pendant le déplacement
    const snappedPosition = snapTabPositionToGrid(newX, newY);
    
    // Vérifier les limites du container
    const container = currentWidget.parentElement;
    if (container) {
      const widgetWidth = parseInt(currentWidget.style.width) || 280;
      const widgetHeight = parseInt(currentWidget.style.height) || 240;
      
      snappedPosition.x = Math.max(0, Math.min(snappedPosition.x, container.clientWidth - widgetWidth));
      snappedPosition.y = Math.max(0, Math.min(snappedPosition.y, container.clientHeight - widgetHeight));
    }
    
    currentWidget.style.left = snappedPosition.x + 'px';
    currentWidget.style.top = snappedPosition.y + 'px';
  };
  
  const handleMouseUp = () => {
    if (isDragging && currentWidget) {
      isDragging = false;
      currentWidget.style.zIndex = '1';
      currentWidget.classList.remove('dragging');
      
      // Vérifier et résoudre les collisions après le déplacement
      handleTabWidgetCollisions(currentWidget);
      
      // Sauvegarder l'état après le déplacement
      setTimeout(() => {
        if (activeTabId && dashboardTabs[activeTabId]) {
          saveCurrentTabState();
        }
      }, 100);
      
      currentWidget = null;
    }
  };
  
  // Attacher les event listeners s'ils ne le sont pas déjà
  if (!document.hasTabDragListeners) {
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    document.hasTabDragListeners = true;
  }
}

// Gérer les collisions après déplacement
function handleTabWidgetCollisions(draggedWidget) {
  const container = draggedWidget.parentElement;
  if (!container) return;
  
  const draggedRect = {
    x: parseInt(draggedWidget.style.left) || 0,
    y: parseInt(draggedWidget.style.top) || 0,
    width: parseInt(draggedWidget.style.width) || 280,
    height: parseInt(draggedWidget.style.height) || 240
  };
  
  const widgets = container.querySelectorAll('.dropped-widget');
  
  widgets.forEach(widget => {
    if (widget === draggedWidget) return;
    
    const widgetRect = {
      x: parseInt(widget.style.left) || 0,
      y: parseInt(widget.style.top) || 0,
      width: parseInt(widget.style.width) || 280,
      height: parseInt(widget.style.height) || 240
    };
    
    // Vérifier collision
    if (draggedRect.x < widgetRect.x + widgetRect.width &&
        draggedRect.x + draggedRect.width > widgetRect.x &&
        draggedRect.y < widgetRect.y + widgetRect.height &&
        draggedRect.y + draggedRect.height > widgetRect.y) {
      
      // Déplacer le widget en collision
      moveTabWidgetAway(widget, draggedWidget, container);
    }
  });
}

// Déplacer un widget qui entre en collision
function moveTabWidgetAway(widgetToMove, draggedWidget, container) {
  const gridSize = 20;
  const containerWidth = container.clientWidth;
  const containerHeight = container.clientHeight;
  
  const widgetWidth = parseInt(widgetToMove.style.width) || 280;
  const widgetHeight = parseInt(widgetToMove.style.height) || 240;
  
  // Essayer de trouver une nouvelle position
  for (let y = 0; y < containerHeight - widgetHeight; y += gridSize) {
    for (let x = 0; x < containerWidth - widgetWidth; x += gridSize) {
      if (!hasTabCollisionWithWidgets(x, y, widgetWidth, widgetHeight, container, [widgetToMove])) {
        widgetToMove.style.left = x + 'px';
        widgetToMove.style.top = y + 'px';
        return;
      }
    }
  }
}

// Version modifiée de hasTabCollisionWithWidgets avec exclusions
function hasTabCollisionWithWidgets(x, y, width, height, container, excludeWidgets = []) {
  const widgets = container.querySelectorAll('.dropped-widget');
  
  for (let widget of widgets) {
    if (excludeWidgets.includes(widget)) continue;
    
    const widgetRect = {
      x: parseInt(widget.style.left) || 0,
      y: parseInt(widget.style.top) || 0,
      width: parseInt(widget.style.width) || 0,
      height: parseInt(widget.style.height) || 0
    };
    
    // Vérifier si les rectangles se chevauchent
    if (x < widgetRect.x + widgetRect.width &&
        x + width > widgetRect.x &&
        y < widgetRect.y + widgetRect.height &&
        y + height > widgetRect.y) {
      return true;
    }
  }
  
  return false;
}

// Fonction pour supprimer un widget (version globale)
function removeTabWidget(closeBtn) {
  const widget = closeBtn.closest('.dropped-widget');
  if (widget) {
    widget.remove();
    
    // Sauvegarder l'état après suppression
    setTimeout(() => {
      if (activeTabId && dashboardTabs[activeTabId]) {
        saveCurrentTabState();
      }
    }, 100);
  }
}

// Créer un nouvel onglet
function createNewTab() {
  const newTabId = `tab_${tabCounter++}`;
  const newTab = {
    id: newTabId,
    name: `Dashboard ${tabCounter - 1}`,
    widgets: [],
    layout: [],
    created: Date.now()
  };
  
  dashboardTabs[newTabId] = newTab;
  
  // Créer l'élément d'onglet avant le bouton +
  createTabElementBeforeAddButton(newTab);
  
  // Basculer vers le nouvel onglet
  switchToTab(newTabId);
  
  // Démarrer directement l'édition du nom
  setTimeout(() => {
    const tabElement = document.querySelector(`[data-tab-id="${newTabId}"]`);
    startRenameTab(newTabId, tabElement);
  }, 100);
  
  saveTabsToStorage();
}

// Commencer l'édition du nom d'un onglet
function startRenameTab(tabId, tabElement) {
  const nameSpan = tabElement.querySelector('.tab-name');
  const currentName = nameSpan.textContent;
  
  const input = document.createElement('input');
  input.type = 'text';
  input.value = currentName;
  input.className = 'tab-name editing';
  input.style.width = '100%';
  
  // Remplacer le span par l'input
  nameSpan.style.display = 'none';
  nameSpan.parentNode.insertBefore(input, nameSpan);
  
  input.focus();
  input.select();
  
  // Fonction pour terminer l'édition
  const finishEdit = () => {
    const newName = input.value.trim() || currentName;
    
    // Mettre à jour le nom
    nameSpan.textContent = newName;
    nameSpan.style.display = '';
    input.remove();
    
    // Sauvegarder
    if (dashboardTabs[tabId]) {
      dashboardTabs[tabId].name = newName;
      saveTabsToStorage();
    }
  };
  
  // Événements
  input.addEventListener('blur', finishEdit);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      finishEdit();
    } else if (e.key === 'Escape') {
      nameSpan.style.display = '';
      input.remove();
    }
  });
}

// Supprimer un onglet
function deleteTab(tabId) {
  console.log('🗑️ deleteTab called with tabId:', tabId);
  console.log('🗑️ Current dashboardTabs:', Object.keys(dashboardTabs));
  console.log('🗑️ Active tab:', activeTabId);
  
  // Vérifier que l'onglet existe
  if (!dashboardTabs[tabId]) {
    console.error('❌ Tab not found:', tabId);
    return;
  }
  
  // Empêcher la suppression du dernier onglet
  if (Object.keys(dashboardTabs).length <= 1) {
    showTabAlert('Vous ne pouvez pas supprimer le dernier onglet.');
    console.log('❌ Cannot delete last tab');
    return;
  }
  
  // Confirmer la suppression avec modal personnalisée
  const tabName = dashboardTabs[tabId]?.name || 'cet onglet';
  console.log('🤔 Showing custom confirmation modal for:', tabName);
  showDeleteConfirmModal(tabId, tabName);
}

// Modal de confirmation personnalisée
function showDeleteConfirmModal(tabId, tabName) {
  // Supprimer toute modal existante
  const existingModal = document.getElementById('delete-confirm-modal');
  if (existingModal) {
    existingModal.remove();
  }
  
  // Créer l'overlay
  const overlay = document.createElement('div');
  overlay.id = 'delete-confirm-modal';
  overlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    z-index: 10000;
    display: flex;
    align-items: center;
    justify-content: center;
    backdrop-filter: blur(4px);
  `;
  
  // Créer la modal
  const modal = document.createElement('div');
  modal.style.cssText = `
    background: rgba(30, 41, 59, 0.95);
    color: white;
    padding: 30px;
    border-radius: 16px;
    border: 2px solid #60a5fa;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
    max-width: 400px;
    text-align: center;
    backdrop-filter: blur(10px);
    animation: modalAppear 0.3s ease;
  `;
  
  modal.innerHTML = `
    <div style="margin-bottom: 20px;">
      <div style="font-size: 48px; margin-bottom: 15px;">🗑️</div>
      <h3 style="margin: 0 0 10px 0; color: #60a5fa;">Supprimer l'onglet</h3>
      <p style="margin: 0; color: #cbd5e1; line-height: 1.5;">
        Êtes-vous sûr de vouloir supprimer<br>
        <strong style="color: white;">"${tabName}"</strong> ?
      </p>
    </div>
    <div style="display: flex; gap: 15px; justify-content: center;">
      <button id="cancel-delete" style="
        background: rgba(107, 114, 128, 0.3);
        color: white;
        border: 1px solid #6b7280;
        padding: 10px 20px;
        border-radius: 8px;
        cursor: pointer;
        font-size: 14px;
        transition: all 0.2s ease;
      ">Annuler</button>
      <button id="confirm-delete" style="
        background: #ef4444;
        color: white;
        border: 1px solid #dc2626;
        padding: 10px 20px;
        border-radius: 8px;
        cursor: pointer;
        font-size: 14px;
        transition: all 0.2s ease;
      ">Supprimer</button>
    </div>
  `;
  
  // Ajouter les styles d'animation
  if (!document.getElementById('modal-styles')) {
    const style = document.createElement('style');
    style.id = 'modal-styles';
    style.textContent = `
      @keyframes modalAppear {
        from {
          opacity: 0;
          transform: scale(0.8) translateY(-20px);
        }
        to {
          opacity: 1;
          transform: scale(1) translateY(0);
        }
      }
      
      #cancel-delete:hover {
        background: rgba(107, 114, 128, 0.5) !important;
        transform: translateY(-1px);
      }
      
      #confirm-delete:hover {
        background: #dc2626 !important;
        transform: translateY(-1px);
        box-shadow: 0 4px 12px rgba(239, 68, 68, 0.3);
      }
    `;
    document.head.appendChild(style);
  }
  
  overlay.appendChild(modal);
  document.body.appendChild(overlay);
  
  // Event listeners pour les boutons
  const cancelBtn = document.getElementById('cancel-delete');
  const confirmBtn = document.getElementById('confirm-delete');
  
  cancelBtn.addEventListener('click', () => {
    console.log('❌ User cancelled deletion via custom modal');
    overlay.remove();
  });
  
  confirmBtn.addEventListener('click', () => {
    console.log('✅ User confirmed deletion via custom modal');
    overlay.remove();
    executeTabDeletion(tabId);
  });
  
  // Fermer avec Escape ou clic sur overlay
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      console.log('❌ User cancelled deletion by clicking outside');
      overlay.remove();
    }
  });
  
  document.addEventListener('keydown', function escapeHandler(e) {
    if (e.key === 'Escape') {
      console.log('❌ User cancelled deletion with Escape');
      overlay.remove();
      document.removeEventListener('keydown', escapeHandler);
    }
  });
}

// Exécuter la suppression effective
function executeTabDeletion(tabId) {
  console.log('🗑️ Executing deletion for tab:', tabId);
  
  // Supprimer l'onglet des données
  delete dashboardTabs[tabId];
  console.log('🗑️ Tab removed from data. Remaining:', Object.keys(dashboardTabs));
  
  // Si c'était l'onglet actif, basculer vers un autre
  if (activeTabId === tabId) {
    const remainingTabs = Object.keys(dashboardTabs);
    if (remainingTabs.length > 0) {
      activeTabId = remainingTabs[0];
      console.log('📑 Switching to remaining tab:', activeTabId);
      loadTabWidgets(activeTabId);
    }
  }
  
  // Recréer l'interface des onglets
  console.log('🔄 Recreating tabs interface...');
  createTabsInterface();
  
  // Mettre à jour l'affichage de l'onglet actif
  updateTabsInterface();
  
  // Sauvegarder
  saveTabsToStorage();
  
  console.log('✅ Tab deleted successfully. Remaining tabs:', Object.keys(dashboardTabs).length);
}

// Fonction pour afficher des alertes personnalisées
function showTabAlert(message) {
  // Créer une alerte personnalisée pour éviter les problèmes de confirm()
  const alertDiv = document.createElement('div');
  alertDiv.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: rgba(30, 41, 59, 0.95);
    color: white;
    padding: 20px 30px;
    border-radius: 12px;
    border: 2px solid #60a5fa;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
    z-index: 10000;
    font-size: 16px;
    text-align: center;
    backdrop-filter: blur(10px);
  `;
  
  alertDiv.innerHTML = `
    <div style="margin-bottom: 15px;">${message}</div>
    <button onclick="this.parentElement.remove()" style="
      background: #60a5fa;
      color: white;
      border: none;
      padding: 8px 16px;
      border-radius: 6px;
      cursor: pointer;
      font-size: 14px;
    ">OK</button>
  `;
  
  document.body.appendChild(alertDiv);
  
  // Auto-supprimer après 3 secondes
  setTimeout(() => {
    if (alertDiv.parentElement) {
      alertDiv.remove();
    }
  }, 3000);
}

// Exposer les fonctions globalement
window.initDashboardTabs = initDashboardTabs;
window.switchToTab = switchToTab;
window.createNewTab = createNewTab;
window.removeTabWidget = removeTabWidget;
window.deleteTab = deleteTab;

// ===== FONCTIONS WIZARD DE RAPPORTS =====

// Variables globales du wizard
let currentWizardStep = 1;
let wizardData = {
  name: '',
  template: 'custom',
  detailLevel: 'standard',
  executionType: 'now',
  scheduleDate: '',
  scheduleTime: '08:00',
  frequency: 'weekly',
  weekDay: '1',
  recurringTime: '08:00',
  modules: ['network', 'security', 'traffic'],
  dataPeriod: '30',
  customStartDate: '',
  customEndDate: '',
  groups: ['direction'],
  customRecipients: [],
  emailSubject: '[NetworkManager] Rapport réseau - {{date}}',
  emailBody: 'Bonjour,\n\nVeuillez trouver ci-joint le rapport réseau pour la période {{period}}.\n\nCe rapport contient une vue d\'ensemble de l\'infrastructure réseau incluant la cartographie mise à jour, l\'analyse de sécurité et les statistiques de performance.\n\nCordialement,\nL\'équipe NetworkManager',
  sendingOption: 'attachment',
  format: 'pdf',
  pdfOrientation: 'portrait',
  includeLogo: true,
  addWatermark: false,
  language: 'fr'
};

// Templates prédéfinis
const reportTemplates = {
  executive: {
    name: 'Rapport exécutif',
    description: 'Vue stratégique, 8 pages',
    modules: ['network', 'security'],
    detailLevel: 'summary',
    pages: 8
  },
  technical: {
    name: 'Rapport technique',
    description: 'Détails techniques, 25 pages',
    modules: ['network', 'security', 'traffic', 'performance'],
    detailLevel: 'detailed',
    pages: 25
  },
  security: {
    name: 'Audit sécurité',
    description: 'Conformité, 15 pages',
    modules: ['security', 'incidents'],
    detailLevel: 'detailed',
    pages: 15
  },
  custom: {
    name: 'Personnalisé',
    description: 'Configuration libre',
    modules: ['network', 'security', 'traffic'],
    detailLevel: 'standard',
    pages: 18
  }
};

// Groupes de destinataires prédéfinis
const recipientGroups = {
  direction: {
    name: 'Direction IT',
    count: 3,
    members: ['directeur.it@company.com', 'manager.reseau@company.com', 'responsable.sec@company.com']
  },
  technical: {
    name: 'Équipe technique',
    count: 5,
    members: ['admin.reseau@company.com', 'tech.support@company.com', 'maintien.infra@company.com']
  }
};

// Ouverture du wizard
function openReportWizard(template = null) {
  const modal = document.getElementById('reportWizardModal');
  if (!modal) return;
  
  // Réinitialiser le wizard
  resetWizard();
  
  // Si un template est spécifié, l'appliquer
  if (template && reportTemplates[template]) {
    applyTemplate(template);
  }
  
  // Afficher le modal
  modal.classList.add('show');
  document.body.style.overflow = 'hidden';
  
  // Initialiser les événements
  initializeWizardEvents();
  
  // Mettre à jour l'affichage
  updateWizardProgress();
  updateStepNavigation();
}

// Fermeture du wizard
function closeReportWizard() {
  const modal = document.getElementById('reportWizardModal');
  if (!modal) return;
  
  // Vérifier s'il y a des données non sauvegardées
  if (hasUnsavedData()) {
    if (!confirm('Vous avez des modifications non sauvegardées. Voulez-vous vraiment fermer l\'assistant ?')) {
      return;
    }
  }
  
  modal.classList.remove('show');
  document.body.style.overflow = '';
  resetWizard();
}

// Vérification des données non sauvegardées
function hasUnsavedData() {
  return wizardData.name !== '' || 
         wizardData.customRecipients.length > 0 ||
         currentWizardStep > 1;
}

// Réinitialisation du wizard
function resetWizard() {
  currentWizardStep = 1;
  wizardData = {
    name: '',
    template: 'custom',
    detailLevel: 'standard',
    executionType: 'now',
    scheduleDate: '',
    scheduleTime: '08:00',
    frequency: 'weekly',
    weekDay: '1',
    recurringTime: '08:00',
    modules: ['network', 'security', 'traffic'],
    dataPeriod: '30',
    customStartDate: '',
    customEndDate: '',
    groups: ['direction'],
    customRecipients: [],
    emailSubject: '[NetworkManager] Rapport réseau - {{date}}',
    emailBody: 'Bonjour,\n\nVeuillez trouver ci-joint le rapport réseau pour la période {{period}}.\n\nCe rapport contient une vue d\'ensemble de l\'infrastructure réseau incluant la cartographie mise à jour, l\'analyse de sécurité et les statistiques de performance.\n\nCordialement,\nL\'équipe NetworkManager',
    sendingOption: 'attachment',
    formats: ['pdf'],
    pdfOrientation: 'portrait',
    includeLogo: true,
    addWatermark: false,
    language: 'fr'
  };
  
  // Réinitialiser l'affichage
  showStep(1);
  updateWizardProgress();
  updateStepNavigation();
}

// Application d'un template
function applyTemplate(templateKey) {
  const template = reportTemplates[templateKey];
  if (!template) return;
  
  wizardData.template = templateKey;
  wizardData.modules = [...template.modules];
  wizardData.detailLevel = template.detailLevel;
  
  // Mettre à jour les sélections visuelles
  updateModuleSelection();
}

// Navigation vers l'étape suivante
function nextWizardStep() {
  if (!validateCurrentStep()) {
    return;
  }
  
  if (currentWizardStep < 6) {
    currentWizardStep++;
    showStep(currentWizardStep);
    updateWizardProgress();
    updateStepNavigation();
    
    // Si on arrive à l'étape 6 (résumé), mettre à jour le résumé
    if (currentWizardStep === 6) {
      updateSummary();
    }
  }
}

// Navigation vers l'étape précédente
function previousWizardStep() {
  if (currentWizardStep > 1) {
    currentWizardStep--;
    showStep(currentWizardStep);
    updateWizardProgress();
    updateStepNavigation();
  }
}

// Affichage d'une étape spécifique
function showStep(stepNumber) {
  // Masquer toutes les étapes
  document.querySelectorAll('.wizard-step').forEach(step => {
    step.classList.remove('active');
  });
  
  // Afficher l'étape courante
  const currentStep = document.querySelector(`.wizard-step[data-step="${stepNumber}"]`);
  if (currentStep) {
    currentStep.classList.add('active');
  }
  
  // Mettre à jour l'indicateur d'étape
  const stepIndicator = document.getElementById('currentStepNum');
  if (stepIndicator) {
    stepIndicator.textContent = stepNumber;
  }
  
  // Si on arrive sur l'étape 5 (résumé), mettre à jour les données
  if (stepNumber === 5) {
    updateSummary();
  }
}

// Mise à jour de la barre de progression
function updateWizardProgress() {
  const progressFill = document.getElementById('wizardProgressFill');
  const progressSteps = document.querySelectorAll('.wizard-progress .progress-step');
  
  if (progressFill) {
    const totalSteps = 5; // Configuration, Modules, Email, Format, Résumé
    const progressPercent = (currentWizardStep / totalSteps) * 100;
    progressFill.style.width = `${progressPercent}%`;
  }
  
  // Mettre à jour les étapes visuelles
  progressSteps.forEach((step, index) => {
    const stepNumber = index + 1;
    step.classList.remove('active', 'completed');
    
    if (stepNumber < currentWizardStep) {
      step.classList.add('completed');
      // Marquer les lignes de connexion comme complétées
      const stepCircle = step.querySelector('.step-circle');
      if (stepCircle) {
        stepCircle.textContent = '✓';
      }
    } else if (stepNumber === currentWizardStep) {
      step.classList.add('active');
      const stepCircle = step.querySelector('.step-circle');
      if (stepCircle) {
        stepCircle.textContent = stepNumber;
      }
    } else {
      // Étapes futures - remettre le numéro
      const stepCircle = step.querySelector('.step-circle');
      if (stepCircle) {
        stepCircle.textContent = stepNumber;
      }
    }
  });
}

// Mise à jour de la navigation
function updateStepNavigation() {
  const prevBtn = document.getElementById('wizardPrevBtn');
  const nextBtn = document.getElementById('wizardNextBtn');
  const finishBtn = document.getElementById('wizardFinishBtn');
  
  if (prevBtn) {
    prevBtn.disabled = currentWizardStep === 1;
  }
  
  if (nextBtn && finishBtn) {
    if (currentWizardStep === 5) {
      nextBtn.style.display = 'none';
      finishBtn.style.display = 'inline-flex';
    } else {
      nextBtn.style.display = 'inline-flex';
      finishBtn.style.display = 'none';
    }
  }
}

// Validation de l'étape courante
function validateCurrentStep() {
  switch (currentWizardStep) {
    case 1:
      return validateStep1();
    case 2:
      return validateStep2();
    case 3:
      return validateStep3();
    case 4:
      return validateStep4();
    case 5:
      return validateStep5();
    default:
      return true;
  }
}

// Validation étape 1 - Configuration et Planification
function validateStep1() {
  const nameInput = document.getElementById('reportName');
  if (!nameInput || !nameInput.value.trim()) {
    alert('Veuillez saisir un nom pour le rapport.');
    if (nameInput) nameInput.focus();
    return false;
  }
  wizardData.name = nameInput.value.trim();
  
  // Validation de la planification
  if (wizardData.executionType === 'scheduled') {
    const dateInput = document.getElementById('scheduleDate');
    if (!dateInput || !dateInput.value) {
      alert('Veuillez sélectionner une date pour la planification.');
      if (dateInput) dateInput.focus();
      return false;
    }
    wizardData.scheduleDate = dateInput.value;
    wizardData.scheduleTime = document.getElementById('scheduleTime')?.value || '08:00';
  } else if (wizardData.executionType === 'recurring') {
    wizardData.recurringTime = document.getElementById('recurringTime')?.value || '08:00';
    wizardData.weekDay = document.getElementById('weekDay')?.value || '1';
  }
  
  return true;
}



// Validation étape 2 - Modules
function validateStep2() {
  if (wizardData.modules.length === 0) {
    alert('Veuillez sélectionner au moins un module pour le rapport.');
    return false;
  }
  
  if (wizardData.dataPeriod === 'custom') {
    const startDate = document.getElementById('startDate');
    const endDate = document.getElementById('endDate');
    if (!startDate?.value || !endDate?.value) {
      alert('Veuillez définir les dates de début et de fin pour la période personnalisée.');
      return false;
    }
    wizardData.customStartDate = startDate.value;
    wizardData.customEndDate = endDate.value;
  }
  return true;
}

// Validation étape 3 - Email et Destinataires
function validateStep3() {
  // Validation des destinataires
  const hasGroups = wizardData.groups.length > 0;
  const hasCustomRecipients = wizardData.customRecipients.length > 0;
  
  if (!hasGroups && !hasCustomRecipients) {
    alert('Veuillez sélectionner au moins un groupe ou ajouter un destinataire personnalisé.');
    return false;
  }
  
  // Validation de l'email
  const subjectInput = document.getElementById('emailSubject');
  const bodyInput = document.getElementById('emailBody');
  
  if (!subjectInput?.value.trim()) {
    alert('Veuillez saisir un objet pour l\'email.');
    if (subjectInput) subjectInput.focus();
    return false;
  }
  
  if (!bodyInput?.value.trim()) {
    alert('Veuillez saisir un corps de message pour l\'email.');
    if (bodyInput) bodyInput.focus();
    return false;
  }
  
  wizardData.emailSubject = subjectInput.value.trim();
  wizardData.emailBody = bodyInput.value.trim();
  return true;
}

// Validation étape 4 - Formats
function validateStep4() {
  // Vérifier qu'au moins un format est sélectionné
  if (!wizardData.formats || wizardData.formats.length === 0) {
    alert('Veuillez sélectionner au moins un format de rapport.');
    return false;
  }

  // Mettre à jour les options PDF si nécessaire
  if (wizardData.formats.includes('pdf')) {
    wizardData.pdfOrientation = document.getElementById('pdfOrientation')?.value || 'portrait';
    wizardData.includeLogo = document.getElementById('includeLogo')?.checked || false;
    wizardData.addWatermark = document.getElementById('addWatermark')?.checked || false;
  }
  return true;
}

// Validation étape 5 - Résumé
function validateStep5() {
  // Étape finale - toutes les validations ont déjà été faites
  return true;
}

// Initialisation des événements du wizard
function initializeWizardEvents() {
  // Événements pour l'étape 1 - Configuration et planification
  initializeStep1Events();
  
  // Événements pour l'étape 2 - Modules et période
  initializeStep2Events();
  
  // Événements pour l'étape 3 - Email et destinataires
  initializeStep3Events();
  
  // Événements pour l'étape 4 - Format
  initializeStep4Events();
  
  // Événements pour l'étape 5 - Résumé
  initializeStep5Events();
  
  // Événements généraux - Bouton fermer
  const closeBtn = document.querySelector('#reportWizardModal .modal-close');
  if (closeBtn) {
    closeBtn.addEventListener('click', function(e) {
      e.preventDefault();
      closeReportWizard();
    });
  }
  
  // Clic sur l'overlay pour fermer la modal
  const wizardModal = document.getElementById('reportWizardModal');
  if (wizardModal) {
    wizardModal.addEventListener('click', function(e) {
      // Fermer seulement si on clique sur l'overlay (pas sur le contenu)
      if (e.target === wizardModal) {
        closeReportWizard();
      }
    });
  }
  
  // Fermeture avec Escape
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      const modal = document.getElementById('reportWizardModal');
      if (modal && modal.classList.contains('show')) {
        closeReportWizard();
      }
    }
  });
  
  // Boutons de navigation
  const prevBtn = document.getElementById('wizardPrevBtn');
  const nextBtn = document.getElementById('wizardNextBtn');
  const finishBtn = document.getElementById('wizardFinishBtn');
  
  if (prevBtn) {
    prevBtn.addEventListener('click', previousWizardStep);
  }
  
  if (nextBtn) {
    nextBtn.addEventListener('click', nextWizardStep);
  }
  
  if (finishBtn) {
    finishBtn.addEventListener('click', finalizeReport);
  }
}

// Initialisation des événements de l'étape 1
function initializeStep1Events() {
  // Types d'exécution
  document.querySelectorAll('.exec-option').forEach(option => {
    option.addEventListener('click', function() {
      const type = this.dataset.type;
      selectExecutionType(type);
    });
  });
  
  // Fréquence
  document.querySelectorAll('.freq-option').forEach(option => {
    option.addEventListener('click', function() {
      const freq = this.dataset.freq;
      selectFrequency(freq);
    });
  });
}



// Initialisation des événements de l'étape 2
function initializeStep2Events() {
  // Modules
  document.querySelectorAll('.module-card').forEach(card => {
    card.addEventListener('click', function() {
      const module = this.dataset.module;
      toggleModule(module);
    });
  });
  
  // Période des données
  document.querySelectorAll('.period-option').forEach(option => {
    option.addEventListener('click', function() {
      const period = this.dataset.period;
      selectDataPeriod(period);
    });
  });
}

// Initialisation des événements de l'étape 3
function initializeStep3Events() {
  // Interface email - Bouton dropdown des groupes
  const groupsDropdownBtn = document.getElementById('groupsDropdownBtn');
  const groupsDropdown = document.getElementById('groupsDropdown');
  
  if (groupsDropdownBtn && groupsDropdown) {
    groupsDropdownBtn.addEventListener('click', function() {
      groupsDropdown.classList.toggle('show');
    });
    
    // Fermer le dropdown quand on clique ailleurs
    document.addEventListener('click', function(e) {
      if (!groupsDropdownBtn.contains(e.target) && !groupsDropdown.contains(e.target)) {
        groupsDropdown.classList.remove('show');
      }
    });
  }
  
  // Groupes prédéfinis dans le dropdown
  document.querySelectorAll('.group-option .group-checkbox input').forEach(checkbox => {
    checkbox.addEventListener('change', function() {
      const group = this.id.replace('group', '').toLowerCase();
      toggleGroup(group);
      updateSelectedRecipientsDisplay();
    });
  });
  
  // Bouton CC/BCC
  const toggleCcBccBtn = document.getElementById('toggleCcBcc');
  if (toggleCcBccBtn) {
    toggleCcBccBtn.addEventListener('click', function() {
      const ccBccSection = document.getElementById('ccBccSection');
      if (ccBccSection) {
        ccBccSection.classList.toggle('show');
        
        // Changer le texte du bouton
        const isVisible = ccBccSection.classList.contains('show');
        this.innerHTML = isVisible ? '<i class="fas fa-minus"></i> Masquer CC/BCC' : '<i class="fas fa-plus"></i> Ajouter CC/BCC';
      }
    });
  }
  
  // Saisie d'email dans le champ principal
  const recipientInput = document.getElementById('recipientInput');
  if (recipientInput) {
    recipientInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        addEmailRecipient(this.value.trim(), 'to');
        this.value = '';
      }
    });
  }
  
  // Saisie d'email dans le champ CC
  const ccInput = document.getElementById('ccInput');
  if (ccInput) {
    ccInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        const email = this.value.trim();
        if (email && isValidEmail(email)) {
          addEmailRecipient(email, 'cc');
          this.value = '';
        }
      }
    });
  }
  
  // Saisie d'email dans le champ BCC
  const bccInput = document.getElementById('bccInput');
  if (bccInput) {
    bccInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        const email = this.value.trim();
        if (email && isValidEmail(email)) {
          addEmailRecipient(email, 'bcc');
          this.value = '';
        }
      }
    });
  }
  
  // Options d'envoi
  document.querySelectorAll('.option-card').forEach(option => {
    option.addEventListener('click', function() {
      document.querySelectorAll('.option-card').forEach(opt => opt.classList.remove('selected'));
      this.classList.add('selected');
      wizardData.attachmentOption = this.dataset.option;
    });
  });
}

// Initialisation des événements de l'étape 4
function initializeStep4Events() {
  // Formats (sélection multiple)
  document.querySelectorAll('.format-card').forEach(card => {
    card.addEventListener('click', function() {
      const checkbox = this.querySelector('input[type="checkbox"]');
      if (checkbox) {
        checkbox.checked = !checkbox.checked;
        toggleFormat(this.dataset.format);
      }
    });
  });

  // Gestion des checkboxes directement
  document.querySelectorAll('.format-checkbox input[type="checkbox"]').forEach(checkbox => {
    checkbox.addEventListener('change', function(e) {
      e.stopPropagation();
      toggleFormat(this.closest('.format-card').dataset.format);
    });
  });
  
  // Langues
  document.querySelectorAll('.lang-option').forEach(option => {
    option.addEventListener('click', function() {
      const lang = this.dataset.lang;
      selectLanguage(lang);
    });
  });
}

// Initialisation des événements de l'étape 5
function initializeStep5Events() {
  // Étape résumé - pas d'événements spécifiques nécessaires
  // Les données sont déjà mises à jour par updateSummary()
}





// Sélection du type d'exécution
function selectExecutionType(type) {
  wizardData.executionType = type;
  
  // Mettre à jour l'affichage
  document.querySelectorAll('.exec-option').forEach(option => {
    option.classList.remove('selected');
  });
  document.querySelector(`.exec-option[data-type="${type}"]`)?.classList.add('selected');
  
  // Afficher/masquer les options de configuration
  const scheduleConfig = document.querySelector('.schedule-config');
  const recurringConfig = document.querySelector('.recurring-config');
  
  if (scheduleConfig && recurringConfig) {
    scheduleConfig.style.display = type === 'scheduled' ? 'block' : 'none';
    recurringConfig.style.display = type === 'recurring' ? 'block' : 'none';
  }
}

// Sélection de la fréquence
function selectFrequency(freq) {
  wizardData.frequency = freq;
  
  document.querySelectorAll('.freq-option').forEach(option => {
    option.classList.remove('selected');
  });
  document.querySelector(`.freq-option[data-freq="${freq}"]`)?.classList.add('selected');
}

// Basculement d'un module
function toggleModule(module) {
  const moduleIndex = wizardData.modules.indexOf(module);
  const moduleCard = document.querySelector(`.module-card[data-module="${module}"]`);
  const moduleToggle = moduleCard?.querySelector('.module-toggle');
  
  if (moduleIndex === -1) {
    // Activer le module
    wizardData.modules.push(module);
    moduleCard?.classList.add('enabled');
    moduleToggle?.classList.add('active');
  } else {
    // Désactiver le module
    wizardData.modules.splice(moduleIndex, 1);
    moduleCard?.classList.remove('enabled');
    moduleToggle?.classList.remove('active');
  }
}

// Mise à jour de la sélection des modules
function updateModuleSelection() {
  document.querySelectorAll('.module-card').forEach(card => {
    const module = card.dataset.module;
    const toggle = card.querySelector('.module-toggle');
    
    if (wizardData.modules.includes(module)) {
      card.classList.add('enabled');
      toggle?.classList.add('active');
    } else {
      card.classList.remove('enabled');
      toggle?.classList.remove('active');
    }
  });
}

// Sélection de la période des données
function selectDataPeriod(period) {
  wizardData.dataPeriod = period;
  
  document.querySelectorAll('.period-option').forEach(option => {
    option.classList.remove('selected');
  });
  document.querySelector(`.period-option[data-period="${period}"]`)?.classList.add('selected');
  
  // Afficher/masquer la configuration personnalisée
  const customPeriod = document.querySelector('.custom-period');
  if (customPeriod) {
    customPeriod.style.display = period === 'custom' ? 'block' : 'none';
  }
}

// Basculement d'un groupe
function toggleGroup(group) {
  const groupIndex = wizardData.groups.indexOf(group);
  
  if (groupIndex === -1) {
    wizardData.groups.push(group);
  } else {
    wizardData.groups.splice(groupIndex, 1);
  }
}

// Mise à jour de l'affichage des destinataires sélectionnés
function updateSelectedRecipientsDisplay() {
  const selectedRecipientsContainer = document.getElementById('selectedRecipients');
  if (!selectedRecipientsContainer) return;
  
  // Vider le conteneur
  selectedRecipientsContainer.innerHTML = '';
  
  // Ajouter les groupes sélectionnés
  wizardData.groups.forEach(groupName => {
    const groupData = getGroupData(groupName);
    if (groupData) {
      const tag = document.createElement('div');
      tag.className = 'recipient-tag group-tag';
      tag.dataset.group = groupName;
      tag.innerHTML = `
        <i class="${groupData.icon}"></i>
        ${groupData.label} (${groupData.count})
        <span class="remove-tag">&times;</span>
      `;
      
      // Ajouter l'événement de suppression
      const removeBtn = tag.querySelector('.remove-tag');
      removeBtn.addEventListener('click', function() {
        toggleGroup(groupName);
        updateSelectedRecipientsDisplay();
        
        // Décocher la case dans le dropdown
        const checkbox = document.getElementById(`group${groupName.charAt(0).toUpperCase() + groupName.slice(1)}`);
        if (checkbox) checkbox.checked = false;
      });
      
      selectedRecipientsContainer.appendChild(tag);
    }
  });
  
  // Ajouter les destinataires personnalisés
  wizardData.customRecipients.forEach((recipient, index) => {
    const tag = document.createElement('div');
    tag.className = 'recipient-tag';
    
    // Ajouter une classe selon le type pour le style
    if (recipient.type === 'cc') {
      tag.className += ' cc-tag';
    } else if (recipient.type === 'bcc') {
      tag.className += ' bcc-tag';
    }
    
    // Définir l'icône et le préfixe selon le type
    let iconClass = 'fas fa-user';
    let prefix = '';
    
    if (recipient.type === 'cc') {
      iconClass = 'fas fa-copy';
      prefix = '[CC] ';
    } else if (recipient.type === 'bcc') {
      iconClass = 'fas fa-eye-slash';
      prefix = '[BCC] ';
    }
    
    tag.innerHTML = `
      <i class="${iconClass}"></i>
      ${prefix}${recipient.email}
      <span class="remove-tag">&times;</span>
    `;
    
    // Ajouter l'événement de suppression
    const removeBtn = tag.querySelector('.remove-tag');
    removeBtn.addEventListener('click', function() {
      removeCustomRecipient(index);
      updateSelectedRecipientsDisplay();
    });
    
    selectedRecipientsContainer.appendChild(tag);
  });
}

// Obtenir les données d'un groupe
function getGroupData(groupName) {
  const groups = {
    direction: {
      label: 'Direction IT',
      icon: 'fas fa-users-cog',
      count: 3
    },
    technical: {
      label: 'Équipe technique',
      icon: 'fas fa-tools',
      count: 5
    },
    management: {
      label: 'Management',
      icon: 'fas fa-briefcase',
      count: 4
    }
  };
  
  return groups[groupName] || null;
}

// Ajouter un destinataire email
function addEmailRecipient(email, type = 'to') {
  if (!email) return;
  
  if (!isValidEmail(email)) {
    alert('Veuillez saisir une adresse email valide.');
    return;
  }
  
  // Vérifier si l'email n'existe pas déjà
  if (wizardData.customRecipients.some(r => r.email === email)) {
    alert('Cette adresse email est déjà ajoutée.');
    return;
  }
  
  // Ajouter le destinataire
  wizardData.customRecipients.push({ email, type });
  
  // Mettre à jour l'affichage
  updateSelectedRecipientsDisplay();
}

// Ajout d'un destinataire personnalisé
function addCustomRecipient() {
  const emailInput = document.querySelector('.recipient-email');
  const typeSelect = document.querySelector('.recipient-type');
  
  if (!emailInput || !typeSelect) return;
  
  const email = emailInput.value.trim();
  const type = typeSelect.value;
  
  if (!email) {
    alert('Veuillez saisir une adresse email.');
    emailInput.focus();
    return;
  }
  
  if (!isValidEmail(email)) {
    alert('Veuillez saisir une adresse email valide.');
    emailInput.focus();
    return;
  }
  
  // Vérifier si l'email n'existe pas déjà
  if (wizardData.customRecipients.some(r => r.email === email)) {
    alert('Cette adresse email est déjà ajoutée.');
    return;
  }
  
  // Ajouter le destinataire
  wizardData.customRecipients.push({ email, type });
  
  // Réinitialiser les champs
  emailInput.value = '';
  typeSelect.value = 'to';
  
  // Mettre à jour l'affichage
  updateRecipientsList();
}

// Validation d'email
function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// Mise à jour de la liste des destinataires
function updateRecipientsList() {
  const recipientsList = document.querySelector('.recipients-list');
  if (!recipientsList) return;
  
  recipientsList.innerHTML = '';
  
  wizardData.customRecipients.forEach((recipient, index) => {
    const item = document.createElement('div');
    item.className = 'recipient-item';
    item.innerHTML = `
      <div class="recipient-info">
        <span>${recipient.email}</span>
        <span class="recipient-type-badge">${getTypeLabel(recipient.type)}</span>
      </div>
      <button class="remove-recipient-btn" onclick="removeCustomRecipient(${index})">
        <i class="fas fa-trash"></i>
      </button>
    `;
    recipientsList.appendChild(item);
  });
}

// Suppression d'un destinataire personnalisé
function removeCustomRecipient(index) {
  wizardData.customRecipients.splice(index, 1);
  updateRecipientsList();
}

// Libellé du type de destinataire
function getTypeLabel(type) {
  const labels = {
    'to': 'Principal',
    'cc': 'Copie',
    'bcc': 'Copie cachée'
  };
  return labels[type] || type;
}



// Basculement d'un format (sélection multiple)
function toggleFormat(format) {
  if (!wizardData.formats) {
    wizardData.formats = ['pdf']; // Par défaut PDF sélectionné
  }
  
  const formatIndex = wizardData.formats.indexOf(format);
  const formatCard = document.querySelector(`.format-card[data-format="${format}"]`);
  const checkbox = formatCard?.querySelector('input[type="checkbox"]');
  
  if (formatIndex === -1) {
    // Ajouter le format
    wizardData.formats.push(format);
    formatCard?.classList.add('selected');
    if (checkbox) checkbox.checked = true;
  } else {
    // Retirer le format (mais garder au moins un format)
    if (wizardData.formats.length > 1) {
      wizardData.formats.splice(formatIndex, 1);
      formatCard?.classList.remove('selected');
      if (checkbox) checkbox.checked = false;
    } else {
      // Empêcher de décocher le dernier format
      if (checkbox) checkbox.checked = true;
    }
  }
  
  // Afficher/masquer les options PDF si nécessaire
  const pdfOptions = document.querySelector('.pdf-options');
  if (pdfOptions) {
    pdfOptions.style.display = wizardData.formats.includes('pdf') ? 'block' : 'none';
  }
}

// Sélection de la langue
function selectLanguage(lang) {
  wizardData.language = lang;
  
  document.querySelectorAll('.lang-option').forEach(option => {
    option.classList.remove('selected');
  });
  document.querySelector(`.lang-option[data-lang="${lang}"]`)?.classList.add('selected');
}

// Mise à jour du résumé
function updateSummary() {
  // S'assurer que les données par défaut sont présentes
  if (!wizardData.name) wizardData.name = 'Rapport réseau';
  if (!wizardData.formats) wizardData.formats = ['pdf'];
  if (!wizardData.executionType) wizardData.executionType = 'now';
  if (!wizardData.language) wizardData.language = 'fr';
  
  // Configuration
  updateSummaryValue('summaryName', wizardData.name || 'Rapport réseau');
  updateSummaryValue('summaryTemplate', getTemplateLabel());
  updateSummaryValue('summaryLevel', getLevelLabel(wizardData.detailLevel));
  
  // Planification
  updateSummaryValue('summaryExecution', getExecutionLabel(wizardData.executionType));
  updateSummaryValue('summaryFrequency', getFrequencyLabel());
  updateSummaryValue('summaryNext', getNextExecutionLabel());
  
  // Contenu
  const modulesList = getSelectedModulesList();
  updateSummaryValue('summaryModules', modulesList);
  updateSummaryValue('summaryPeriod', getPeriodLabel());
  
  // Destinataires
  const totalRecipients = getTotalRecipients();
  const recipientBreakdown = getRecipientBreakdown();
  updateSummaryValue('summaryRecipients', `${totalRecipients} personnes`);
  updateSummaryValue('summaryGroups', recipientBreakdown);
  
  // Format
  const formatsText = wizardData.formats.map(f => f.toUpperCase()).join(' + ');
  updateSummaryValue('summaryFormat', `${formatsText} - ${wizardData.language === 'fr' ? 'Français' : 'Anglais'}`);
  updateSummaryValue('summarySize', getEstimatedSize());
  updateSummaryValue('summaryPages', getEstimatedPages());
  
  // Aperçu
  updatePreview();
  
  // Mettre à jour le temps de génération estimé
  updateSummaryValue('summaryTime', getEstimatedGenerationTime());
}

// Mise à jour d'une valeur du résumé
function updateSummaryValue(elementId, value) {
  const element = document.getElementById(elementId);
  if (element) {
    element.textContent = value;
  }
}

// Libellés divers
function getLevelLabel(level) {
  const labels = {
    'summary': 'Synthèse',
    'standard': 'Standard',
    'detailed': 'Détaillé'
  };
  return labels[level] || level;
}

function getExecutionLabel(type) {
  const labels = {
    'now': 'Immédiate',
    'scheduled': 'Programmée',
    'recurring': 'Récurrente'
  };
  return labels[type] || type;
}

function getFrequencyLabel() {
  if (wizardData.executionType !== 'recurring') return '-';
  
  const labels = {
    'daily': 'Quotidienne',
    'weekly': 'Hebdomadaire',
    'monthly': 'Mensuelle'
  };
  return labels[wizardData.frequency] || wizardData.frequency;
}

function getNextExecutionLabel() {
  if (wizardData.executionType === 'now') return 'Immédiatement';
  if (wizardData.executionType === 'scheduled') {
    return `${wizardData.scheduleDate} à ${wizardData.scheduleTime}`;
  }
  if (wizardData.executionType === 'recurring') {
    const days = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
    return `${days[wizardData.weekDay]} à ${wizardData.recurringTime}`;
  }
  return '-';
}

function getPeriodLabel() {
  if (wizardData.dataPeriod === 'custom') {
    return `${wizardData.customStartDate} - ${wizardData.customEndDate}`;
  }
  
  const labels = {
    '7': '7 derniers jours',
    '30': '30 derniers jours',
    '90': '3 derniers mois'
  };
  return labels[wizardData.dataPeriod] || `${wizardData.dataPeriod} jours`;
}

function getTotalRecipients() {
  let total = wizardData.customRecipients.length;
  wizardData.groups.forEach(group => {
    if (recipientGroups[group]) {
      total += recipientGroups[group].count;
    }
  });
  return total;
}

function getEstimatedSize() {
  const baseSizes = {
    'pdf': 2.5,
    'html': 1.2
  };
  
  let totalSize = 0;
  wizardData.formats.forEach(format => {
    let size = baseSizes[format] || 2.0;
    size *= wizardData.modules.length / 3; // Ajustement selon le nombre de modules
    
    if (wizardData.detailLevel === 'detailed') size *= 1.5;
    if (wizardData.detailLevel === 'summary') size *= 0.7;
    
    totalSize += size;
  });
  
  return `~${totalSize.toFixed(1)} MB`;
}

function getEstimatedPages() {
  const template = reportTemplates[wizardData.template];
  let pages = template ? template.pages : 18;
  
  // Ajustement selon les modules sélectionnés
  const moduleRatio = wizardData.modules.length / (template?.modules.length || 3);
  pages = Math.round(pages * moduleRatio);
  
  // Ajustement selon le niveau de détail
  if (wizardData.detailLevel === 'detailed') pages = Math.round(pages * 1.3);
  if (wizardData.detailLevel === 'summary') pages = Math.round(pages * 0.6);
  
  return `~${pages} pages`;
}

// Nouvelles fonctions utilitaires pour le résumé
function getTemplateLabel() {
  const templates = {
    'executive': 'Rapport exécutif',
    'technical': 'Rapport technique', 
    'security': 'Audit sécurité',
    'custom': 'Personnalisé'
  };
  return templates[wizardData.template] || 'Rapport standard';
}

function getSelectedModulesList() {
  if (!wizardData.modules || wizardData.modules.length === 0) {
    return 'Aucun module sélectionné';
  }
  
  const moduleNames = {
    'network': 'Cartographie réseau',
    'security': 'Analyse sécurité',
    'traffic': 'Statistiques trafic',
    'performance': 'KPIs performance',
    'incidents': 'Alertes & incidents',
    'changes': 'Historique changes'
  };
  
  const selectedNames = wizardData.modules.map(module => moduleNames[module] || module);
  return `${wizardData.modules.length} modules: ${selectedNames.join(', ')}`;
}

function getRecipientBreakdown() {
  if (!wizardData.groups && !wizardData.customRecipients) {
    return 'Aucun destinataire';
  }
  
  const parts = [];
  
  // Groupes
  if (wizardData.groups && wizardData.groups.length > 0) {
    const groupNames = wizardData.groups.map(group => {
      const groupData = getGroupData(group);
      return groupData ? `${groupData.label} (${groupData.count})` : group;
    });
    parts.push(`Groupes: ${groupNames.join(', ')}`);
  }
  
  // Destinataires individuels par type
  if (wizardData.customRecipients && wizardData.customRecipients.length > 0) {
    const byType = {
      to: wizardData.customRecipients.filter(r => r.type === 'to').length,
      cc: wizardData.customRecipients.filter(r => r.type === 'cc').length,
      bcc: wizardData.customRecipients.filter(r => r.type === 'bcc').length
    };
    
    const individualParts = [];
    if (byType.to > 0) individualParts.push(`${byType.to} TO`);
    if (byType.cc > 0) individualParts.push(`${byType.cc} CC`);
    if (byType.bcc > 0) individualParts.push(`${byType.bcc} BCC`);
    
    if (individualParts.length > 0) {
      parts.push(`Individuels: ${individualParts.join(', ')}`);
    }
  }
  
  return parts.length > 0 ? parts.join(' • ') : 'Aucun destinataire';
}

function getEstimatedGenerationTime() {
  let baseTime = 30; // secondes
  
  // Ajustement selon le nombre de modules
  baseTime += (wizardData.modules?.length || 0) * 8;
  
  // Ajustement selon le format
  if (wizardData.format === 'pdf') baseTime += 15;
  if (wizardData.format === 'excel') baseTime += 10;
  
  // Ajustement selon le niveau de détail
  if (wizardData.detailLevel === 'detailed') baseTime *= 1.5;
  if (wizardData.detailLevel === 'summary') baseTime *= 0.7;
  
  return `~${Math.round(baseTime)} secondes`;
}

// Mise à jour de l'aperçu
function updatePreview() {
  const previewTitle = document.getElementById('previewTitle');
  const previewSections = document.getElementById('previewSections');
  
  if (previewTitle) {
    previewTitle.textContent = wizardData.name || 'Rapport réseau';
  }
  
  if (previewSections) {
    previewSections.innerHTML = '';
    
    const moduleNames = {
      'network': 'Cartographie réseau',
      'security': 'Analyse sécurité',
      'traffic': 'Statistiques trafic',
      'performance': 'KPIs performance',
      'incidents': 'Alertes & incidents',
      'changes': 'Historique changes'
    };
    
    wizardData.modules.forEach(module => {
      const sectionItem = document.createElement('div');
      sectionItem.className = 'preview-section-item';
      sectionItem.textContent = moduleNames[module] || module;
      previewSections.appendChild(sectionItem);
    });
  }
}

// Téléchargement de l'aperçu selon les formats sélectionnés
function downloadPreview() {
  const reportData = {
    name: wizardData.name || 'Aperçu rapport réseau',
    date: new Date().toLocaleString('fr-FR'),
    modules: wizardData.modules || [],
    formats: wizardData.formats || ['pdf'],
    language: wizardData.language || 'fr',
    detailLevel: wizardData.detailLevel || 'standard'
  };
  
  console.log('Génération des aperçus:', reportData);
  
  // Générer selon les formats sélectionnés
  wizardData.formats.forEach(format => {
    if (format === 'pdf') {
      // Pour PDF, générer et déclencher le téléchargement/impression
      generatePDFReport({ ...reportData, filename: 'apercu_rapport' });
    } else if (format === 'html') {
      // Pour HTML, ouvrir dans un nouvel onglet
      const htmlContent = createHTMLReportContent(reportData, false);
      const previewWindow = window.open('', '_blank');
      previewWindow.document.write(htmlContent);
      previewWindow.document.close();
      previewWindow.document.title = 'Aperçu - ' + reportData.name;
    }
  });
}

// Finalisation du rapport
function finalizeReport() {
  if (!validateCurrentStep()) {
    return;
  }
  
  // Afficher une animation de chargement
  showReportCreationProgress();
  
  // Créer le rapport selon le format
  setTimeout(() => {
    const reportData = {
      ...wizardData,
      id: 'RPT_' + Date.now(),
      createdAt: new Date().toISOString(),
      status: 'created'
    };
    
    console.log('Rapport créé:', reportData);
    
    // Générer et télécharger les rapports selon les formats sélectionnés
    wizardData.formats.forEach(format => {
      if (format === 'pdf') {
        generatePDFReport(reportData);
      } else if (format === 'html') {
        generateHTMLReport(reportData);
      }
    });
    
    // Afficher un message de succès
    showReportCreationSuccess(reportData);
    
    // Fermer le wizard après un délai
    setTimeout(() => {
      closeReportWizard();
    }, 4000);
  }, 2000);
}

// Affichage du progrès de création
function showReportCreationProgress() {
  const wizardContent = document.querySelector('.wizard-content');
  if (!wizardContent) return;
  
  wizardContent.innerHTML = `
    <div style="text-align: center; padding: 3rem;">
      <div style="width: 80px; height: 80px; border: 4px solid #374151; border-top: 4px solid #3b82f6; border-radius: 50%; animation: spin 1s linear infinite; margin: 0 auto 2rem;"></div>
      <h4 style="color: #ffffff; margin-bottom: 1rem;">Création du rapport en cours...</h4>
      <p style="color: #94a3b8;">Veuillez patienter pendant que nous configurons votre rapport personnalisé.</p>
    </div>
    <style>
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    </style>
  `;
  
  // Masquer la navigation
  const navigation = document.querySelector('.wizard-navigation');
  if (navigation) {
    navigation.style.display = 'none';
  }
}

// Affichage du succès de création
function showReportCreationSuccess(reportData) {
  const wizardContent = document.querySelector('.wizard-content');
  if (!wizardContent) return;
  
  wizardContent.innerHTML = `
    <div style="text-align: center; padding: 3rem;">
      <div style="width: 80px; height: 80px; background: linear-gradient(135deg, #10b981, #059669); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 2rem;">
        <i class="fas fa-check" style="color: white; font-size: 2rem;"></i>
      </div>
      <h4 style="color: #ffffff; margin-bottom: 1rem;">Rapport créé avec succès !</h4>
      <p style="color: #94a3b8; margin-bottom: 2rem;">Votre rapport "${reportData.name}" a été configuré et ${wizardData.executionType === 'now' ? 'va être généré immédiatement' : 'sera exécuté selon la planification définie'}.</p>
      <div style="background: rgba(16, 185, 129, 0.1); border: 1px solid rgba(16, 185, 129, 0.3); border-radius: 8px; padding: 1rem; margin-bottom: 2rem;">
        <p style="color: #10b981; font-weight: 500; margin: 0;">ID du rapport: ${reportData.id}</p>
      </div>
      <p style="color: #64748b; font-size: 0.9rem;">Cette fenêtre va se fermer automatiquement...</p>
    </div>
  `;
}

// Fonctions de génération de rapports
function generateHTMLReport(reportData) {
  const htmlContent = createHTMLReportContent(reportData);
  const filename = `${reportData.name.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.html`;
  downloadFile(htmlContent, filename, 'text/html');
}

function generatePDFReport(reportData) {
  console.log('🔄 Début de la génération PDF avec Prawn...');
  
  // Afficher une notification de génération en cours
  showDownloadNotification('Génération PDF en cours...', 'Création du rapport avec Prawn (Ruby).', false, false);
  
  // Préparer les données à envoyer au serveur
  const dataToSend = {
    name: reportData.name || 'Rapport NetworkManager',
    modules: reportData.modules || ['network', 'security', 'performance'],
    language: reportData.language || 'fr',
    formats: reportData.formats || ['pdf'],
    executionType: reportData.executionType || 'now',
    period: reportData.period || '30d'
  };
  
  console.log('📦 Données à envoyer:', dataToSend);
  
  // Récupérer le token CSRF de Rails
  const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
  
  // Créer le formulaire de données
  const formData = new FormData();
  formData.append('report_data', JSON.stringify(dataToSend));
  
  // Faire l'appel vers le serveur Rails
  fetch('/reports/generate_pdf', {
    method: 'POST',
    headers: {
      'X-CSRF-Token': csrfToken,
      'X-Requested-With': 'XMLHttpRequest'
    },
    body: formData
  })
  .then(response => {
    console.log('📡 Réponse du serveur:', response.status);
    
    if (!response.ok) {
      throw new Error(`Erreur serveur: ${response.status} ${response.statusText}`);
    }
    
    // Récupérer le nom du fichier depuis les headers
    const contentDisposition = response.headers.get('Content-Disposition');
    let filename = 'rapport_NetworkManager.pdf';
    if (contentDisposition) {
      const filenameMatch = contentDisposition.match(/filename="(.+)"/);
      if (filenameMatch) {
        filename = filenameMatch[1];
      }
    }
    
    console.log('📄 Nom du fichier:', filename);
    
    return response.blob().then(blob => ({ blob, filename }));
  })
  .then(({ blob, filename }) => {
    console.log('✅ PDF reçu, taille:', blob.size, 'bytes');
    
    // Créer un lien de téléchargement
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.style.display = 'none';
    
    // Déclencher le téléchargement
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    
    // Nettoyer l'URL
    window.URL.revokeObjectURL(url);
    
    // Notification de succès
    showDownloadNotification('PDF généré avec succès !', `Le rapport "${filename}" a été téléchargé avec Prawn.`);
    console.log('✅ Téléchargement terminé !');
  })
  .catch(error => {
    console.error('❌ Erreur lors de la génération PDF:', error);
    
    // Notification d'erreur
    showDownloadNotification('Erreur de génération PDF', `Erreur: ${error.message}`, true);
  });
}



function createHTMLReportContent(reportData, forPdf = false) {
  const currentDate = new Date().toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  
  // Pour tester, créons un contenu simple mais visible
  if (forPdf) {
    return createSimpleReportForPDF(reportData, currentDate);
  }
  
  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Rapport NetworkManager - ${reportData.name || 'Démonstration'}</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      line-height: 1.6;
      color: #333;
      background: white;
      padding: 20px;
    }
    
    .report-container {
      max-width: 800px;
      margin: 0 auto;
      background: white;
    }
    
    .report-header {
      text-align: center;
      padding: 30px 0 40px 0;
      border-bottom: 3px solid #3b82f6;
      margin-bottom: 40px;
    }
    
    .report-header h1 {
      color: #1e293b;
      font-size: 2.5rem;
      margin-bottom: 10px;
      font-weight: 700;
    }
    
    .report-header h2 {
      color: #3b82f6;
      font-size: 1.8rem;
      margin-bottom: 15px;
      font-weight: 600;
    }
    
    .report-date {
      color: #64748b;
      font-size: 1.1rem;
      margin: 8px 0;
    }
    
    .section {
      margin-bottom: 50px;
      page-break-inside: avoid;
    }
    
    .section h3 {
      color: #1e293b;
      font-size: 1.6rem;
      margin-bottom: 25px;
      padding-bottom: 12px;
      border-bottom: 2px solid #e2e8f0;
      font-weight: 600;
    }
    
    .section h4 {
      color: #475569;
      font-size: 1.3rem;
      margin: 25px 0 15px 0;
      font-weight: 600;
    }
    
    .section p {
      margin-bottom: 15px;
      text-align: justify;
    }
    
    .metrics-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 25px;
      margin: 30px 0;
    }
    
    .metric-card {
      background: #f8fafc;
      border: 2px solid #e2e8f0;
      border-radius: 12px;
      padding: 25px;
      text-align: center;
    }
    
    .metric-value {
      font-size: 2.5rem;
      font-weight: bold;
      color: #3b82f6;
      display: block;
      margin-bottom: 8px;
    }
    
    .metric-label {
      color: #64748b;
      font-size: 1rem;
      font-weight: 500;
    }
    
    .data-table {
      width: 100%;
      border-collapse: collapse;
      margin: 25px 0;
      font-size: 0.95rem;
      border: 1px solid #e2e8f0;
    }
    
    .data-table th,
    .data-table td {
      padding: 15px 12px;
      text-align: left;
      border-bottom: 1px solid #e2e8f0;
    }
    
    .data-table th {
      background: #f1f5f9;
      font-weight: 600;
      color: #374151;
      border-bottom: 2px solid #d1d5db;
    }
    
    .data-table tr:nth-child(even) {
      background: #f9fafb;
    }
    
    .status-online { 
      color: #10b981; 
      font-weight: 600; 
    }
    
    .status-warning { 
      color: #f59e0b; 
      font-weight: 600; 
    }
    
    .status-offline { 
      color: #ef4444; 
      font-weight: 600; 
    }
    
    .alert-box {
      padding: 18px;
      margin: 20px 0;
      border-radius: 8px;
      border-left: 5px solid;
      font-size: 0.95rem;
    }
    
    .alert-box.critical {
      background: #fef2f2;
      border-left-color: #ef4444;
      color: #991b1b;
    }
    
    .alert-box.warning {
      background: #fffbeb;
      border-left-color: #f59e0b;
      color: #92400e;
    }
    
    .alert-box.info {
      background: #eff6ff;
      border-left-color: #3b82f6;
      color: #1d4ed8;
    }
    
    .chart-placeholder {
      background: #f8fafc;
      border: 2px dashed #cbd5e1;
      border-radius: 12px;
      padding: 50px;
      text-align: center;
      color: #64748b;
      margin: 30px 0;
      font-size: 1.1rem;
    }
    
    .recommendations {
      background: #f0f9ff;
      border: 1px solid #bae6fd;
      border-radius: 12px;
      padding: 25px;
      margin: 30px 0;
    }
    
    .recommendations h4 {
      color: #0369a1;
      margin-bottom: 15px;
    }
    
    .recommendations ol {
      margin-left: 20px;
    }
    
    .recommendations li {
      margin-bottom: 12px;
      line-height: 1.7;
    }
    
    .footer {
      margin-top: 60px;
      padding-top: 25px;
      border-top: 2px solid #e2e8f0;
      text-align: center;
      color: #64748b;
      font-size: 0.9rem;
    }
    
    .footer p {
      margin-bottom: 8px;
    }
    
    @media print {
      body { 
        margin: 0; 
        padding: 10px;
      }
      .section { 
        page-break-inside: avoid; 
      }
      .metrics-grid {
        grid-template-columns: 1fr;
        gap: 15px;
      }
    }
  </style>
</head>
<body>
  <div class="report-container">
    <!-- En-tête -->
    <div class="report-header">
      <h1>NetworkManager</h1>
      <h2>${reportData.name || 'Rapport de Démonstration'}</h2>
      <p class="report-date">Généré le ${currentDate}</p>
      <p class="report-date">Période d'analyse: 30 derniers jours</p>
    </div>

    <!-- Résumé exécutif -->
    <div class="section">
      <h3>Résumé Exécutif</h3>
      <p>
        Ce rapport présente une analyse complète de l'infrastructure réseau sur les 30 derniers jours. 
        L'évaluation couvre 127 équipements actifs répartis sur 8 sous-réseaux, avec un focus particulier 
        sur la sécurité, les performances et la disponibilité.
      </p>
      
      <div class="metrics-grid">
        <div class="metric-card">
          <span class="metric-value">127</span>
          <div class="metric-label">Équipements actifs</div>
        </div>
        <div class="metric-card">
          <span class="metric-value">98.7%</span>
          <div class="metric-label">Disponibilité réseau</div>
        </div>
        <div class="metric-card">
          <span class="metric-value">847 Mbps</span>
          <div class="metric-label">Débit moyen</div>
        </div>
        <div class="metric-card">
          <span class="metric-value">3</span>
          <div class="metric-label">Alertes critiques</div>
        </div>
      </div>
    </div>

    <!-- Infrastructure -->
    <div class="section">
      <h3>Infrastructure Réseau</h3>
      <p>
        L'infrastructure réseau se compose de 8 sous-réseaux principaux distribués sur 3 sites géographiques. 
        L'architecture présente une bonne redondance avec des équipements critiques doublés sur les sites principaux.
      </p>
      
      <h4>Équipements principaux</h4>
      <table class="data-table">
        <thead>
          <tr>
            <th>Équipement</th>
            <th>Adresse IP</th>
            <th>Type</th>
            <th>Statut</th>
            <th>Dernière activité</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Router-Core-01</td>
            <td>192.168.1.1</td>
            <td>Routeur principal</td>
            <td><span class="status-online">✅ En ligne</span></td>
            <td>Il y a 2 min</td>
          </tr>
          <tr>
            <td>Switch-Distrib-02</td>
            <td>192.168.1.10</td>
            <td>Commutateur de distribution</td>
            <td><span class="status-online">✅ En ligne</span></td>
            <td>Il y a 1 min</td>
          </tr>
          <tr>
            <td>Server-Web-01</td>
            <td>192.168.10.50</td>
            <td>Serveur web principal</td>
            <td><span class="status-warning">⚠️ Charge élevée</span></td>
            <td>Il y a 5 min</td>
          </tr>
          <tr>
            <td>Firewall-DMZ-01</td>
            <td>192.168.100.1</td>
            <td>Pare-feu DMZ</td>
            <td><span class="status-online">✅ En ligne</span></td>
            <td>Il y a 3 min</td>
          </tr>
          <tr>
            <td>AP-Bureau-15</td>
            <td>192.168.20.115</td>
            <td>Point d'accès WiFi</td>
            <td><span class="status-offline">❌ Hors ligne</span></td>
            <td>Il y a 2h</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Sécurité -->
    <div class="section">
      <h3>🔒 Analyse de Sécurité</h3>
      <p>
        L'audit de sécurité révèle un niveau global satisfaisant avec un score de sécurité de 87/100. 
        Cependant, 3 alertes critiques nécessitent une attention immédiate pour maintenir la posture de sécurité.
      </p>
      
      <div class="alert-box critical">
        <strong>🚨 Critique:</strong> 2 ports non autorisés détectés sur le réseau DMZ (ports 23 et 135). 
        Ces ports présentent un risque élevé d'intrusion et doivent être fermés immédiatement.
      </div>
      
      <div class="alert-box warning">
        <strong>⚠️ Attention:</strong> Certificat SSL du serveur mail (mail.company.local) expire dans 15 jours. 
        Planifier le renouvellement pour éviter une interruption de service.
      </div>
      
      <div class="alert-box info">
        <strong>ℹ️ Information:</strong> 5 équipements nécessitent des mises à jour de sécurité. 
        Aucune vulnérabilité critique, mais recommandé pour maintenir la sécurité.
      </div>
      
      <h4>Analyse des ports ouverts</h4>
      <table class="data-table">
        <thead>
          <tr>
            <th>Équipement</th>
            <th>Ports critiques</th>
            <th>Services</th>
            <th>Niveau de risque</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>192.168.1.25</td>
            <td>22, 80, 443, 3389</td>
            <td>SSH, HTTP, HTTPS, RDP</td>
            <td><span class="status-offline">Élevé</span></td>
          </tr>
          <tr>
            <td>192.168.1.30</td>
            <td>80, 443, 993</td>
            <td>HTTP, HTTPS, IMAPS</td>
            <td><span class="status-warning">Moyen</span></td>
          </tr>
          <tr>
            <td>192.168.1.35</td>
            <td>443, 25</td>
            <td>HTTPS, SMTP</td>
            <td><span class="status-online">Faible</span></td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Performance -->
    <div class="section">
      <h3>⚡ Performances Réseau</h3>
      <p>
        Les métriques de performance montrent une utilisation optimale de l'infrastructure avec des pics 
        d'activité prévisibles aux heures de bureau. La bande passante moyenne de 847 Mbps reste dans 
        les limites acceptables avec une marge de croissance de 23%.
      </p>
      
      <div class="chart-placeholder">
        📊 Graphique de bande passante sur 30 jours<br>
        <strong>Pic:</strong> 1.2 Gbps • <strong>Moyenne:</strong> 847 Mbps • <strong>Minimum:</strong> 234 Mbps
      </div>
      
      <div class="metrics-grid">
        <div class="metric-card">
          <span class="metric-value">2.3ms</span>
          <div class="metric-label">Latence moyenne</div>
        </div>
        <div class="metric-card">
          <span class="metric-value">0.02%</span>
          <div class="metric-label">Taux de perte de paquets</div>
        </div>
      </div>
      
      <h4>Indicateurs de qualité de service</h4>
      <table class="data-table">
        <thead>
          <tr>
            <th>Métrique</th>
            <th>Valeur actuelle</th>
            <th>Objectif</th>
            <th>Tendance</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Disponibilité réseau</td>
            <td>98.7%</td>
            <td>99.5%</td>
            <td><span class="status-warning">↗️ +0.3%</span></td>
          </tr>
          <tr>
            <td>Temps de réponse</td>
            <td>2.3ms</td>
            <td>&lt; 5ms</td>
            <td><span class="status-online">✅ Stable</span></td>
          </tr>
          <tr>
            <td>Débit saturé</td>
            <td>67%</td>
            <td>&lt; 80%</td>
            <td><span class="status-online">✅ Optimal</span></td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Recommandations -->
    <div class="section">
      <h3>💡 Recommandations</h3>
      <div class="recommendations">
        <h4>Actions prioritaires (0-30 jours)</h4>
        <ol>
          <li><strong>Sécurité critique:</strong> Fermer immédiatement les ports 23 et 135 sur le réseau DMZ pour éliminer les risques d'intrusion</li>
          <li><strong>Continuité de service:</strong> Renouveler le certificat SSL du serveur mail avant expiration (15 jours restants)</li>
          <li><strong>Maintenance:</strong> Réparer le point d'accès AP-Bureau-15 hors ligne depuis 2 heures</li>
        </ol>
        
        <h4>Améliorations à moyen terme (1-6 mois)</h4>
        <ol>
          <li><strong>Optimisation:</strong> Implémenter des règles QoS pour prioriser le trafic métier critique</li>
          <li><strong>Évolution:</strong> Planifier la migration IPv6 pour le réseau principal</li>
          <li><strong>Redondance:</strong> Ajouter un second lien internet pour améliorer la résilience</li>
          <li><strong>Monitoring:</strong> Déployer des sondes de surveillance avancées sur les sites distants</li>
        </ol>
      </div>
    </div>

    <!-- Conclusion -->
    <div class="section">
      <h3>✅ Conclusion</h3>
      <p>
        L'infrastructure réseau présente un état général <strong>satisfaisant</strong> avec une disponibilité 
        de 98.7% et des performances stables. Les 3 alertes critiques identifiées nécessitent une action 
        immédiate mais ne compromettent pas la stabilité globale du système.
      </p>
      <p>
        L'architecture actuelle offre une base solide pour supporter la croissance prévue des 12 prochains mois. 
        L'application des recommandations proposées permettra d'atteindre l'objectif de 99.5% de disponibilité 
        et d'optimiser les performances pour les utilisateurs.
      </p>
      <p>
        <strong>Score global:</strong> 87/100 • <strong>Niveau de risque:</strong> Modéré • 
        <strong>Prochaine évaluation:</strong> Dans 3 mois
      </p>
    </div>

    <!-- Pied de page -->
    <div class="footer">
      <p><strong>NetworkManager v2.1</strong> - Rapport généré automatiquement</p>
      <p>Contact technique: admin@networkmanager.local • Support: +33 1 23 45 67 89</p>
      <p style="margin-top: 15px; font-size: 0.8rem;">
        <strong>Modules analysés:</strong> ${(reportData.modules || ['Infrastructure', 'Sécurité', 'Performance']).join(', ')} • 
        <strong>Format:</strong> PDF • 
        <strong>Langue:</strong> Français • 
        <strong>Confidentialité:</strong> Usage interne uniquement
      </p>
    </div>
  </div>
</body>
</html>`;
}

function generateModulesContent(modules) {
  if (!modules || modules.length === 0) {
    return '<div class="no-modules">Aucun module sélectionné</div>';
  }

  const moduleNames = {
    'network': 'Cartographie réseau',
    'security': 'Analyse sécurité', 
    'traffic': 'Statistiques trafic',
    'performance': 'KPIs performance',
    'incidents': 'Alertes & incidents',
    'changes': 'Historique des changements'
  };

  return modules.map(module => {
    const name = moduleNames[module] || module;
    return `
      <section class="module-section">
        <h2>${name}</h2>
        ${getModuleContent(module)}
      </section>
    `;
  }).join('');
}

function getModuleContent(module) {
  switch (module) {
    case 'network':
      return `
        <div class="module-content">
          <h3>Topologie réseau détectée</h3>
          <div class="network-diagram">
            <div class="network-info">
              <p><strong>Réseaux principaux:</strong></p>
              <ul>
                <li>192.168.1.0/24 - Réseau principal (45 équipements)</li>
                <li>192.168.100.0/24 - VLAN Management (8 équipements)</li>
                <li>10.0.0.0/24 - DMZ (12 équipements)</li>
              </ul>
            </div>
          </div>
          
          <h3>Équipements critiques</h3>
          <table class="data-table">
            <thead>
              <tr><th>IP</th><th>Type</th><th>Statut</th><th>Dernière activité</th></tr>
            </thead>
            <tbody>
              <tr><td>192.168.1.1</td><td>Routeur principal</td><td class="status-up">✅ Actif</td><td>Il y a 2 min</td></tr>
              <tr><td>192.168.1.10</td><td>Switch core</td><td class="status-up">✅ Actif</td><td>Il y a 1 min</td></tr>
              <tr><td>192.168.1.50</td><td>Serveur web</td><td class="status-warning">⚠️ Charge élevée</td><td>Il y a 5 min</td></tr>
            </tbody>
          </table>
        </div>
      `;
      
    case 'security':
      return `
        <div class="module-content">
          <h3>Analyse de sécurité</h3>
          <div class="security-alerts">
            <div class="alert critical">
              <strong>🚨 Critique:</strong> Port 22 ouvert sur 192.168.1.25 sans restriction
            </div>
            <div class="alert warning">
              <strong>⚠️ Attention:</strong> Certificat SSL expirant dans 15 jours (srv-web-01)
            </div>
            <div class="alert info">
              <strong>ℹ️ Info:</strong> 3 nouveaux équipements détectés cette semaine
            </div>
          </div>
          
          <h3>Ports ouverts par équipement</h3>
          <table class="data-table">
            <thead>
              <tr><th>Équipement</th><th>Ports critiques</th><th>Niveau de risque</th></tr>
            </thead>
            <tbody>
              <tr><td>192.168.1.25</td><td>22, 80, 443, 3389</td><td class="risk-high">Élevé</td></tr>
              <tr><td>192.168.1.30</td><td>80, 443</td><td class="risk-medium">Moyen</td></tr>
              <tr><td>192.168.1.35</td><td>443</td><td class="risk-low">Faible</td></tr>
            </tbody>
          </table>
        </div>
      `;
      
    case 'performance':
      return `
        <div class="module-content">
          <h3>Indicateurs de performance</h3>
          <div class="kpi-grid">
            <div class="kpi-card">
              <div class="kpi-value">98.2%</div>
              <div class="kpi-label">Disponibilité réseau</div>
              <div class="kpi-trend positive">+0.3% vs mois précédent</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-value">2.3ms</div>
              <div class="kpi-label">Latence moyenne</div>
              <div class="kpi-trend negative">+0.1ms vs mois précédent</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-value">847 Mbps</div>
              <div class="kpi-label">Débit moyen</div>
              <div class="kpi-trend positive">+12% vs mois précédent</div>
            </div>
          </div>
        </div>
      `;
      
    default:
      return `
        <div class="module-content">
          <p>Contenu du module <strong>${module}</strong> en cours de développement.</p>
          <p>Les données seront disponibles dans une prochaine version.</p>
        </div>
      `;
  }
}

function getReportCSS(forPdf = false) {
  return `
    * { margin: 0; padding: 0; box-sizing: border-box; }
    
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      line-height: 1.6;
      color: #333;
      background: #fff;
    }
    
    .report-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
    }
    
    .report-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 40px;
      border-bottom: 3px solid #3b82f6;
      padding-bottom: 20px;
    }
    
    .header-content h1 {
      font-size: 2.5rem;
      color: #1e293b;
      margin-bottom: 10px;
    }
    
    .report-meta p {
      margin-bottom: 5px;
      color: #64748b;
    }
    
    .logo-placeholder {
      background: linear-gradient(135deg, #3b82f6, #1d4ed8);
      color: white;
      padding: 15px 25px;
      border-radius: 8px;
      font-weight: bold;
      font-size: 1.2rem;
    }
    
    .executive-summary {
      background: #f8fafc;
      padding: 30px;
      border-radius: 12px;
      margin-bottom: 40px;
      border-left: 5px solid #3b82f6;
    }
    
    .executive-summary h2 {
      color: #1e293b;
      margin-bottom: 20px;
      font-size: 1.8rem;
    }
    
    .summary-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 20px;
    }
    
    .summary-card {
      background: white;
      padding: 20px;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    
    .summary-card h3 {
      color: #475569;
      margin-bottom: 15px;
      font-size: 1.1rem;
    }
    
    .metric {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
    }
    
    .metric .value {
      font-size: 1.5rem;
      font-weight: bold;
      color: #3b82f6;
    }
    
    .metric .label {
      color: #64748b;
      font-size: 0.9rem;
    }
    
    .module-section {
      margin-bottom: 40px;
      background: #fff;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    
    .module-section h2 {
      background: linear-gradient(135deg, #1e293b, #334155);
      color: white;
      padding: 20px 30px;
      margin: 0;
      font-size: 1.5rem;
    }
    
    .module-content {
      padding: 30px;
    }
    
    .module-content h3 {
      color: #1e293b;
      margin-bottom: 15px;
      font-size: 1.2rem;
    }
    
    .data-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 15px;
    }
    
    .data-table th,
    .data-table td {
      padding: 12px;
      text-align: left;
      border-bottom: 1px solid #e2e8f0;
    }
    
    .data-table th {
      background: #f1f5f9;
      font-weight: 600;
      color: #475569;
    }
    
    .status-up { color: #059669; }
    .status-warning { color: #d97706; }
    .risk-high { color: #dc2626; font-weight: bold; }
    .risk-medium { color: #d97706; }
    .risk-low { color: #059669; }
    
    .security-alerts {
      margin: 20px 0;
    }
    
    .alert {
      padding: 15px;
      margin-bottom: 10px;
      border-radius: 6px;
      border-left: 4px solid;
    }
    
    .alert.critical {
      background: #fef2f2;
      border-color: #dc2626;
      color: #991b1b;
    }
    
    .alert.warning {
      background: #fffbeb;
      border-color: #d97706;
      color: #92400e;
    }
    
    .alert.info {
      background: #eff6ff;
      border-color: #3b82f6;
      color: #1d4ed8;
    }
    
    .kpi-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
      margin-top: 20px;
    }
    
    .kpi-card {
      background: #f8fafc;
      padding: 20px;
      border-radius: 8px;
      text-align: center;
      border: 1px solid #e2e8f0;
    }
    
    .kpi-value {
      font-size: 2rem;
      font-weight: bold;
      color: #3b82f6;
      margin-bottom: 5px;
    }
    
    .kpi-label {
      color: #64748b;
      margin-bottom: 10px;
    }
    
    .kpi-trend {
      font-size: 0.9rem;
      font-weight: 500;
    }
    
    .kpi-trend.positive { color: #059669; }
    .kpi-trend.negative { color: #dc2626; }
    
    .report-footer {
      margin-top: 50px;
      padding-top: 20px;
      border-top: 1px solid #e2e8f0;
      text-align: center;
      color: #64748b;
      font-size: 0.9rem;
    }
    
    .no-modules {
      text-align: center;
      padding: 40px;
      color: #64748b;
      font-style: italic;
    }
    
    ${forPdf ? `
      @page { 
        margin: 2cm; 
        size: A4;
      }
      
      .report-container {
        max-width: none;
        margin: 0;
        padding: 0;
      }
      
      .module-section {
        page-break-inside: avoid;
        break-inside: avoid;
      }
      
      .summary-grid {
        grid-template-columns: 1fr;
      }
    ` : ''}
  `;
}

function createCSVReportContent(reportData) {
  const currentDate = new Date().toLocaleDateString('fr-FR');
  
  let csvContent = `Rapport NetworkManager,${reportData.name}\n`;
  csvContent += `Date de génération,${currentDate}\n`;
  csvContent += `Période,${getPeriodLabel()}\n\n`;
  
  // Données de démonstration
  csvContent += `Section,Métrique,Valeur,Unité\n`;
  csvContent += `Infrastructure,Équipements actifs,127,unités\n`;
  csvContent += `Infrastructure,Réseaux détectés,8,unités\n`;
  csvContent += `Sécurité,Alertes critiques,3,unités\n`;
  csvContent += `Sécurité,Recommandations,12,unités\n`;
  csvContent += `Performance,Disponibilité,98.2,%\n`;
  csvContent += `Performance,Latence moyenne,2.3,ms\n`;
  csvContent += `Performance,Débit moyen,847,Mbps\n\n`;
  
  csvContent += `Équipements critiques\n`;
  csvContent += `IP,Type,Statut,Dernière activité\n`;
  csvContent += `192.168.1.1,Routeur principal,Actif,Il y a 2 min\n`;
  csvContent += `192.168.1.10,Switch core,Actif,Il y a 1 min\n`;
  csvContent += `192.168.1.50,Serveur web,Charge élevée,Il y a 5 min\n`;
  
  return csvContent;
}

function downloadFile(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.URL.revokeObjectURL(url);
}

// Notification de téléchargement
function showDownloadNotification(title, message, isError = false, autoClose = true) {
  // Fermer les notifications précédentes du même type
  const existingNotifications = document.querySelectorAll('.download-notification');
  existingNotifications.forEach(notif => notif.remove());
  
  // Déterminer le type et l'icône
  let icon, background, shadowColor;
  if (isError) {
    icon = 'fas fa-exclamation-triangle';
    background = 'linear-gradient(135deg, #dc2626, #b91c1c)';
    shadowColor = 'rgba(220, 38, 38, 0.3)';
  } else if (title.includes('en cours')) {
    icon = 'fas fa-spinner fa-spin';
    background = 'linear-gradient(135deg, #3b82f6, #2563eb)';
    shadowColor = 'rgba(59, 130, 246, 0.3)';
  } else {
    icon = 'fas fa-check-circle';
    background = 'linear-gradient(135deg, #10b981, #059669)';
    shadowColor = 'rgba(16, 185, 129, 0.3)';
  }
  
  // Créer la notification
  const notification = document.createElement('div');
  notification.className = 'download-notification';
  notification.innerHTML = `
    <div class="notification-content">
      <i class="${icon}"></i>
      <div class="notification-text">
        <h4>${title}</h4>
        <p>${message}</p>
      </div>
      ${autoClose ? '<button class="notification-close">&times;</button>' : ''}
    </div>
  `;
  
  // Styles en ligne pour la notification
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: ${background};
    color: white;
    padding: 1rem;
    border-radius: 8px;
    box-shadow: 0 8px 25px ${shadowColor};
    z-index: 10000;
    max-width: 350px;
    animation: slideInRight 0.3s ease-out;
  `;
  
  // Ajouter les styles d'animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideInRight {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
    .download-notification .notification-content {
      display: flex;
      align-items: flex-start;
      gap: 1rem;
    }
    .download-notification .fas {
      font-size: 1.5rem;
      margin-top: 0.25rem;
    }
    .download-notification h4 {
      margin: 0 0 0.5rem 0;
      font-size: 1rem;
      font-weight: 600;
    }
    .download-notification p {
      margin: 0;
      font-size: 0.9rem;
      opacity: 0.9;
    }
    .download-notification .notification-close {
      background: none;
      border: none;
      color: white;
      font-size: 1.5rem;
      cursor: pointer;
      margin-left: auto;
      opacity: 0.7;
    }
    .download-notification .notification-close:hover {
      opacity: 1;
    }
  `;
  document.head.appendChild(style);
  
  // Ajouter au DOM
  document.body.appendChild(notification);
  
  // Gérer la fermeture manuelle
  const closeBtn = notification.querySelector('.notification-close');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      notification.remove();
      style.remove();
    });
  }
  
  // Auto-fermeture conditionnelle
  if (autoClose) {
    const delay = isError ? 8000 : 5000; // Erreurs restent plus longtemps
    setTimeout(() => {
      if (notification.parentNode) {
        notification.remove();
        style.remove();
      }
    }, delay);
  }
  
  // Retourner la notification pour pouvoir la fermer manuellement
  return {
    close: () => {
      if (notification.parentNode) {
        notification.remove();
        style.remove();
      }
    }
  };
}