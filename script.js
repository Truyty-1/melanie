// Données d'exemple pour les œuvres d'art
const artworksData = [
    {
        id: 1,
        title: "Abstraction Colorée",
        price: 850,
        images: [
            "https://images.unsplash.com/photo-1549887534-1541e9326642?w=800&h=1000&fit=crop",
            "https://images.unsplash.com/photo-1549887534-1541e9326642?w=800&h=1000&fit=crop"
        ],
        description: "Une œuvre vibrante qui explore les relations entre les couleurs et les formes abstraites. Cette pièce unique apporte de l'énergie à n'importe quel espace.",
        dimensions: "80x100 cm",
        technique: "Acrylique sur toile",
        year: "2026"
    },
    {
        id: 2,
        title: "Harmonie Bleue",
        price: 1200,
        images: [
            "https://images.unsplash.com/photo-1578301978162-7aae4d755744?w=800&h=1200&fit=crop",
            "https://images.unsplash.com/photo-1578301978162-7aae4d755744?w=800&h=1200&fit=crop"
        ],
        description: "Une composition apaisante dominée par des tons de bleu, évoquant la sérénité de l'océan.",
        dimensions: "100x120 cm",
        technique: "Huile sur toile",
        year: "2025"
    },
    {
        id: 3,
        title: "Texture Urbaine",
        price: 950,
        images: [
            "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800&h=1000&fit=crop",
            "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800&h=1000&fit=crop"
        ],
        description: "Une exploration des textures et des motifs que l'on retrouve dans l'environnement urbain moderne.",
        dimensions: "60x80 cm",
        technique: "Technique mixte",
        year: "2026"
    },
    {
        id: 4,
        title: "Lumière Dorée",
        price: 1500,
        images: [
            "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=800&h=1200&fit=crop",
            "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=800&h=1200&fit=crop"
        ],
        description: "Cette pièce capture l'essence de la lumière dorée du coucher de soleil à travers des couches subtiles de peinture.",
        dimensions: "120x150 cm",
        technique: "Acrylique et feuille d'or",
        year: "2025"
    },
    {
        id: 5,
        title: "Mouvement Fluide",
        price: 780,
        images: [
            "https://images.unsplash.com/photo-1577083165633-14ebcdb0f658?w=600&h=900&fit=crop",
            "https://images.unsplash.com/photo-1577083165633-14ebcdb0f658?w=600&h=900&fit=crop"
        ],
        description: "Des lignes fluides et organiques qui créent un sentiment de mouvement perpétuel.",
        dimensions: "70x90 cm",
        technique: "Aquarelle sur papier",
        year: "2026"
    },
    {
        id: 6,
        title: "Composition Géométrique",
        price: 1100,
        images: [
            "https://images.unsplash.com/photo-1574096079513-d8259312b785?w=800&h=800&fit=crop",
            "https://images.unsplash.com/photo-1574096079513-d8259312b785?w=800&h=800&fit=crop"
        ],
        description: "Une interprétation moderne des formes géométriques, jouant avec l'équilibre et la symétrie.",
        dimensions: "100x100 cm",
        technique: "Acrylique sur toile",
        year: "2025"
    },
    {
        id: 7,
        title: "Rêverie Rose",
        price: null,
        images: [
            "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=700&h=1000&fit=crop",
            "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=700&h=1000&fit=crop"
        ],
        description: "Une œuvre poétique qui invite à la contemplation, baignée dans des nuances délicates de rose.",
        dimensions: "90x120 cm",
        technique: "Acrylique sur toile",
        year: "2026"
    },
    {
        id: 8,
        title: "Énergie Rouge",
        price: 1350,
        images: [
            "https://images.unsplash.com/photo-1533158326339-7f3cf2404354?w=800&h=1100&fit=crop",
            "https://images.unsplash.com/photo-1533158326339-7f3cf2404354?w=800&h=1100&fit=crop"
        ],
        description: "Une explosion de rouge et d'orange qui transmet une énergie puissante et passionnée.",
        dimensions: "110x140 cm",
        technique: "Huile sur toile",
        year: "2025"
    }
];

// État de l'application
let currentImageIndex = 0;
let currentArtwork = null;

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    initNavbar();
    initMobileMenu();
    initSmoothScroll();
    renderFeaturedArtworks();
    renderGalleryArtworks();
    initModal();
});

// Navigation
function initNavbar() {
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 20) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');
    
    mobileMenuBtn.addEventListener('click', function() {
        mobileMenu.classList.toggle('active');
    });
    
    mobileLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
        });
    });
}

function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                const navbarHeight = 80;
                const targetPosition = target.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Création des cartes d'œuvres
function createArtworkCard(artwork, index) {
    const card = document.createElement('div');
    card.className = 'artwork-card';
    card.style.animationDelay = `${index * 0.08}s`;
    
    const mainImage = artwork.images && artwork.images[0] ? artwork.images[0] : '';
    
    card.innerHTML = `
        <a href="#" class="artwork-link" data-artwork-id="${artwork.id}">
            <div class="artwork-image-container">
                ${mainImage ? 
                    `<img src="${mainImage}" alt="${artwork.title}" class="artwork-image" loading="lazy">` :
                    '<div style="width:100%; aspect-ratio:3/4; background-color:var(--muted); display:flex; align-items:center; justify-content:center;"><span style="color:var(--muted-foreground); font-size:0.875rem;">Pas d\'image</span></div>'
                }
                <div class="artwork-overlay">
                    <div class="artwork-view">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                            <circle cx="12" cy="12" r="3"></circle>
                        </svg>
                        <span>Voir l'œuvre</span>
                    </div>
                </div>
            </div>
            <div class="artwork-info">
                <h3 class="artwork-title">${artwork.title}</h3>
                ${artwork.price ? 
                    `<p class="artwork-price">${artwork.price.toLocaleString('fr-FR')} €</p>` :
                    '<p class="artwork-price-request">Prix sur demande</p>'
                }
            </div>
        </a>
    `;
    
    // Ajouter l'événement click
    const link = card.querySelector('.artwork-link');
    link.addEventListener('click', function(e) {
        e.preventDefault();
        openArtworkModal(artwork);
    });
    
    return card;
}

// Affichage des œuvres en vedette
function renderFeaturedArtworks() {
    const featuredGrid = document.getElementById('featuredGrid');
    const featuredArtworks = artworksData.slice(0, 3);
    
    featuredArtworks.forEach((artwork, index) => {
        const card = createArtworkCard(artwork, index);
        featuredGrid.appendChild(card);
    });
}

// Affichage de toutes les œuvres
function renderGalleryArtworks() {
    const galleryGrid = document.getElementById('galleryGrid');
    
    if (artworksData.length === 0) {
        galleryGrid.innerHTML = `
            <div class="empty-state">
                <p>Aucune œuvre n'a encore été ajoutée à la galerie.</p>
            </div>
        `;
        return;
    }
    
    artworksData.forEach((artwork, index) => {
        const card = createArtworkCard(artwork, index);
        galleryGrid.appendChild(card);
    });
}

// Modal
function initModal() {
    const modal = document.getElementById('artworkModal');
    const modalClose = document.getElementById('modalClose');
    
    modalClose.addEventListener('click', closeArtworkModal);
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeArtworkModal();
        }
    });
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeArtworkModal();
        }
    });
}

function openArtworkModal(artwork) {
    const modal = document.getElementById('artworkModal');
    const modalBody = document.getElementById('modalBody');
    currentArtwork = artwork;
    currentImageIndex = 0;
    
    const images = artwork.images || [];
    const hasMultipleImages = images.length > 1;
    
    modalBody.innerHTML = `
        ${images.length > 0 ? `
            <div class="modal-image-carousel">
                <img src="${images[currentImageIndex]}" alt="${artwork.title}" class="carousel-main-image" id="carouselMainImage">
                ${hasMultipleImages ? `
                    <div class="carousel-thumbnails">
                        ${images.map((img, idx) => `
                            <img src="${img}" 
                                 alt="${artwork.title} ${idx + 1}" 
                                 class="carousel-thumbnail ${idx === 0 ? 'active' : ''}" 
                                 data-index="${idx}">
                        `).join('')}
                    </div>
                ` : ''}
            </div>
        ` : ''}
        
        <div class="modal-details">
            <h2>${artwork.title}</h2>
            ${artwork.price ? 
                `<p class="modal-price">${artwork.price.toLocaleString('fr-FR')} €</p>` :
                '<p class="modal-price">Prix sur demande</p>'
            }
            ${artwork.description ? 
                `<p class="modal-description">${artwork.description}</p>` : 
                ''
            }
            
            <div class="modal-specs">
                ${artwork.dimensions ? `
                    <div class="modal-spec">
                        <div class="modal-spec-label">Dimensions</div>
                        <div class="modal-spec-value">${artwork.dimensions}</div>
                    </div>
                ` : ''}
                ${artwork.technique ? `
                    <div class="modal-spec">
                        <div class="modal-spec-label">Technique</div>
                        <div class="modal-spec-value">${artwork.technique}</div>
                    </div>
                ` : ''}
                ${artwork.year ? `
                    <div class="modal-spec">
                        <div class="modal-spec-label">Année</div>
                        <div class="modal-spec-value">${artwork.year}</div>
                    </div>
                ` : ''}
            </div>
            
            <a href="https://wa.me/33123456789?text=Bonjour, je suis intéressé(e) par l'œuvre '${encodeURIComponent(artwork.title)}'" 
               target="_blank" 
               class="whatsapp-btn">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Demander un renseignement
            </a>
        </div>
    `;
    
    // Ajouter les événements pour le carousel
    if (hasMultipleImages) {
        const thumbnails = modalBody.querySelectorAll('.carousel-thumbnail');
        thumbnails.forEach(thumb => {
            thumb.addEventListener('click', function() {
                const index = parseInt(this.dataset.index);
                changeCarouselImage(index);
            });
        });
    }
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeArtworkModal() {
    const modal = document.getElementById('artworkModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
    currentArtwork = null;
    currentImageIndex = 0;
}

function changeCarouselImage(index) {
    if (!currentArtwork || !currentArtwork.images) return;
    
    currentImageIndex = index;
    const mainImage = document.getElementById('carouselMainImage');
    const thumbnails = document.querySelectorAll('.carousel-thumbnail');
    
    if (mainImage) {
        mainImage.src = currentArtwork.images[index];
    }
    
    thumbnails.forEach((thumb, idx) => {
        if (idx === index) {
            thumb.classList.add('active');
        } else {
            thumb.classList.remove('active');
        }
    });
}

// Fonction pour ajouter facilement de nouvelles œuvres
function addArtwork(artwork) {
    artworksData.push(artwork);
    
    // Rafraîchir les grilles
    document.getElementById('featuredGrid').innerHTML = '';
    document.getElementById('galleryGrid').innerHTML = '';
    renderFeaturedArtworks();
    renderGalleryArtworks();
}

// Exposer la fonction addArtwork globalement pour permettre l'ajout dynamique
window.addArtwork = addArtwork;
