
/*
class DataFlowSystem {
  constructor() {
    this.container = null;
    this.pipe = null;
    this.sourceElement = null;
    this.targetElement = null;
    this.breathingAnimationId = null;
    this.pipeAnimationId = null;
    this.isActive = false;
    
    this.init();
  }

  init() {
    // Attendre que le DOM soit chargé
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.setup());
    } else {
      this.setup();
    }
  }

  setup() {
    this.createDataFlowSystem();
    this.identifyElements();
    this.createDataPipe();
    this.startBreathingEffect();
    this.startPipeAnimation();
  }

  createDataFlowSystem() {
    // Créer le conteneur pour le tuyau
    this.container = document.createElement('div');
    this.container.className = 'data-pipe-system';
    this.container.style.position = 'fixed';
    this.container.style.top = '0';
    this.container.style.left = '0';
    this.container.style.width = '100%';
    this.container.style.height = '100vh';
    this.container.style.pointerEvents = 'none';
    this.container.style.zIndex = '100';
    this.container.style.overflow = 'visible';
    
    document.body.appendChild(this.container);
  }

  identifyElements() {
    // Essayer plusieurs sélecteurs pour la source
    this.sourceElement = document.querySelector('.network-table-container') || 
                        document.querySelector('.network-exploration-section') ||
                        document.querySelector('.network-exploration-container');
    
    // Essayer plusieurs sélecteurs pour la cible  
    this.targetElement = document.querySelector('.mapping-screen') || 
                        document.querySelector('.mapping-mockup') ||
                        document.querySelector('.network-mapping-section');
    
    if (!this.sourceElement) {
      return;
    }
    
    if (!this.targetElement) {
      return;
    }

    // Ajouter les classes pour l'effet de respiration - DÉSACTIVÉ
    // Les classes breathing-glow sont maintenant gérées par home.js après scan
    // this.sourceElement.classList.add('breathing-glow');
    // this.targetElement.classList.add('breathing-glow');
  }

  createDataPipe() {
    if (!this.sourceElement || !this.targetElement) {
      return;
    }
    
    // Créer le conteneur pour le laser
    const lightTunnel = document.createElement('div');
    lightTunnel.className = 'light-tunnel-container';
    lightTunnel.style.position = 'absolute';
    lightTunnel.style.pointerEvents = 'none';
    lightTunnel.style.zIndex = '101';
    
    // Ligne simple avec glow
    const lightBeam = document.createElement('div');
    lightBeam.className = 'light-beam';
    
    // Assemblage simple - juste la ligne
    lightTunnel.appendChild(lightBeam);
    
    // Ajouter au container
    this.container.appendChild(lightTunnel);
    
    this.pipe = { 
      container: lightTunnel, 
      beam: lightBeam
    };
    
    // Calculer et définir la position initiale
    this.updatePipePath();
    
    // Écouter le redimensionnement et le scroll pour mise à jour
    window.addEventListener('resize', () => this.updatePipePath());
    window.addEventListener('scroll', () => this.updatePipePath());
  }

  updatePipePath() {
    if (!this.pipe || !this.sourceElement || !this.targetElement) {
      return;
    }

    // Utiliser getBoundingClientRect simple
    const sourceRect = this.sourceElement.getBoundingClientRect();
    const targetRect = this.targetElement.getBoundingClientRect();
    
    // Points de connexion simples
    const startX = sourceRect.left + sourceRect.width / 2;
    const startY = sourceRect.bottom;
    const endX = targetRect.left + targetRect.width / 2;
    const endY = targetRect.top;
    
    // Calculer les dimensions de la ligne
    const beamWidth = 8; // Ligne simple avec glow
    const beamHeight = Math.abs(endY - startY);
    const beamLeft = Math.min(startX, endX) - beamWidth / 2;
    const beamTop = Math.min(startY, endY);
    
    // Vérifier que les dimensions sont valides
    if (beamHeight <= 0) {
      return;
    }
    
    // Positionner la ligne
    this.pipe.container.style.position = 'fixed';
    this.pipe.container.style.left = `${beamLeft}px`;
    this.pipe.container.style.top = `${beamTop}px`;
    this.pipe.container.style.width = `${beamWidth}px`;
    this.pipe.container.style.height = `${beamHeight}px`;
    
    // La ligne occupe le conteneur
    this.pipe.beam.style.width = '100%';
    this.pipe.beam.style.height = '100%';
  }

  startBreathingEffect() {
    // DÉSACTIVÉ - Les effets breathing sont maintenant gérés par CSS avec les classes .breathing-glow
    // Ceci évite les conflits et respecte l'état par défaut "pas de glow"
    
    // Ne plus appliquer de styles inline qui pourraient persister
    console.log('DataFlowSystem: Effets breathing délégués au CSS (.breathing-glow)');
    
    // Animation simple pour le pipe uniquement si nécessaire
    if (this.pipe) {
      this.startPipeAnimation();
    }
  }

  startPipeAnimation() {
    if (!this.pipe) return;
    
    let lightTime = 0;
    
    const animateLight = () => {
      lightTime += 0.02; // Synchronisé avec l'effet de respiration
      
      // Calculer l'intensité basée sur la respiration (synchronisé avec les modules)
      const breathingIntensity = (Math.sin(lightTime) + 1) / 2;
      
      // Ligne simple synchronisée avec les modules
      const lineIntensity = 0.6 + breathingIntensity * 0.4;
      
      // Glow identique aux modules pour parfaite synchronisation
      this.pipe.beam.style.boxShadow = `
        0 0 10px rgba(96, 165, 250, ${lineIntensity * 0.6}),
        0 0 20px rgba(96, 165, 250, ${lineIntensity * 0.4}),
        0 0 30px rgba(96, 165, 250, ${lineIntensity * 0.2})
      `;
      
      this.pipe.beam.style.opacity = lineIntensity;
      
      // La ligne est maintenant simple - plus de cœur à gérer
      
      this.pipeAnimationId = requestAnimationFrame(animateLight);
    };
    
    animateLight();
  }

  stopAnimation() {
    if (this.breathingAnimationId) {
      cancelAnimationFrame(this.breathingAnimationId);
      this.breathingAnimationId = null;
    }
    
    if (this.pipeAnimationId) {
      cancelAnimationFrame(this.pipeAnimationId);
      this.pipeAnimationId = null;
    }
    
    // Nettoyer tous les styles inline qui pourraient persister
    if (this.sourceElement) {
      this.sourceElement.style.boxShadow = '';
      this.sourceElement.style.border = '';
      this.sourceElement.style.borderRadius = '';
      // Retirer toutes les classes breathing ajoutées par ce système
      this.sourceElement.classList.remove('breathing-module', 'active', 'connected');
    }
    
    if (this.targetElement) {
      this.targetElement.style.boxShadow = '';
      this.targetElement.style.border = '';
      this.targetElement.style.borderRadius = '';
      // Retirer toutes les classes breathing ajoutées par ce système
      this.targetElement.classList.remove('breathing-module', 'active', 'connected');
    }
    
    console.log('DataFlowSystem: Styles inline nettoyés');
    this.isActive = false;
  }

  destroy() {
    this.stopAnimation();
    
    if (this.container) {
      this.container.remove();
      this.container = null;
    }
    
    if (this.sourceElement) {
      // Nettoyer toutes les classes liées au breathing system
      this.sourceElement.classList.remove('breathing-module', 'breathing-glow', 'active', 'connected');
      // Nettoyer les styles inline
      this.sourceElement.style.boxShadow = '';
      this.sourceElement.style.border = '';
      this.sourceElement.style.borderRadius = '';
    }
    
    if (this.targetElement) {
      // Nettoyer toutes les classes liées au breathing system
      this.targetElement.classList.remove('breathing-module', 'breathing-glow', 'active', 'connected');
      // Nettoyer les styles inline
      this.targetElement.style.boxShadow = '';
      this.targetElement.style.border = '';
      this.targetElement.style.borderRadius = '';
    }
    
    this.pipe = null;
    this.sourceElement = null;
    this.targetElement = null;
  }
}

// Initialisation globale
function initDataFlow() {
  if (typeof window.dataFlowSystem === 'undefined') {
    window.dataFlowSystem = new DataFlowSystem();
  }
}

// Auto-initialisation
initDataFlow();

// Export pour utilisation externe
if (typeof module !== 'undefined' && module.exports) {
  module.exports = DataFlowSystem;
} 

*/