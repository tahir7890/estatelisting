// Real Estate Listing Application JavaScript

// Sample property data with more diverse locations and properties
const properties = [
    {
        id: 1,
        title: "Luxury Downtown Penthouse",
        price: 1250000,
        location: "Downtown",
        type: "apartment",
        bedrooms: 3,
        bathrooms: 2,
        area: 2200,
        description: "Stunning penthouse with panoramic city views, high-end finishes, and luxury amenities. Perfect for professionals seeking the ultimate urban lifestyle.",
        features: ["Balcony", "Gym", "Pool", "Parking", "Security"],
        images: [
            "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1560448075-bb485b067938?w=800&h=600&fit=crop"
        ],
        coordinates: [40.7128, -74.0060],
        badge: "Featured",
        featured: true
    },
    {
        id: 2,
        title: "Modern Suburban Family Home",
        price: 750000,
        location: "Suburbs",
        type: "house",
        bedrooms: 4,
        bathrooms: 3,
        area: 3200,
        description: "Beautiful family home in a quiet neighborhood with excellent schools, large backyard, and modern amenities. Perfect for growing families.",
        features: ["Backyard", "Garage", "Fireplace", "Hardwood Floors", "Updated Kitchen"],
        images: [
            "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1560448204-60396e136e64?w=800&h=600&fit=crop"
        ],
        coordinates: [40.7589, -73.9851],
        badge: "New",
        featured: true
    },
    {
        id: 3,
        title: "Beachfront Villa Paradise",
        price: 2500000,
        location: "Beachfront",
        type: "villa",
        bedrooms: 5,
        bathrooms: 4,
        area: 4500,
        description: "Exclusive beachfront villa with private beach access, infinity pool, and breathtaking ocean views. The ultimate luxury coastal living experience.",
        features: ["Private Beach", "Infinity Pool", "Ocean View", "Gourmet Kitchen", "Wine Cellar"],
        images: [
            "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&h=600&fit=crop"
        ],
        coordinates: [25.7617, -80.1918],
        badge: "Premium",
        featured: true
    },
    {
        id: 4,
        title: "Mountain Retreat Cabin",
        price: 450000,
        location: "Mountains",
        type: "house",
        bedrooms: 3,
        bathrooms: 2,
        area: 1800,
        description: "Cozy mountain cabin with stunning views, hiking trails nearby, and rustic charm. Perfect for nature lovers and outdoor enthusiasts.",
        features: ["Mountain View", "Fireplace", "Deck", "Hiking Trails", "Wildlife"],
        images: [
            "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop"
        ],
        coordinates: [39.7392, -104.9903],
        badge: "Unique",
        featured: false
    },
    {
        id: 5,
        title: "Urban Loft with Character",
        price: 650000,
        location: "Downtown",
        type: "apartment",
        bedrooms: 2,
        bathrooms: 2,
        area: 1600,
        description: "Converted industrial loft with exposed brick, high ceilings, and modern design. Located in the heart of the arts district.",
        features: ["Exposed Brick", "High Ceilings", "Open Floor Plan", "Arts District", "Rooftop Access"],
        images: [
            "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1560448075-bb485b067938?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop"
        ],
        coordinates: [40.7505, -73.9934],
        badge: "Trendy",
        featured: false
    },
    {
        id: 6,
        title: "Waterfront Condo Complex",
        price: 850000,
        location: "Beachfront",
        type: "condo",
        bedrooms: 3,
        bathrooms: 2,
        area: 2100,
        description: "Luxury waterfront condo with marina access, boat slip, and stunning sunset views. Perfect for boating enthusiasts.",
        features: ["Marina Access", "Boat Slip", "Waterfront View", "Fitness Center", "Pool"],
        images: [
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop"
        ],
        coordinates: [25.7617, -80.1918],
        badge: "Waterfront",
        featured: false
    },
    {
        id: 7,
        title: "Historic Downtown Townhouse",
        price: 950000,
        location: "Downtown",
        type: "house",
        bedrooms: 4,
        bathrooms: 3,
        area: 2800,
        description: "Beautifully restored historic townhouse with modern amenities while preserving its classic charm. Located in the heart of the historic district.",
        features: ["Historic Charm", "Modern Kitchen", "Garden", "Parking", "Walk to Everything"],
        images: [
            "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1560448204-60396e136e64?w=800&h=600&fit=crop"
        ],
        coordinates: [40.7484, -73.9857],
        badge: "Historic",
        featured: true
    },
    {
        id: 8,
        title: "Luxury Suburban Estate",
        price: 1800000,
        location: "Suburbs",
        type: "house",
        bedrooms: 6,
        bathrooms: 5,
        area: 5200,
        description: "Magnificent estate home with sprawling grounds, tennis court, and guest house. The epitome of luxury suburban living.",
        features: ["Tennis Court", "Guest House", "Pool", "Wine Cellar", "Home Theater"],
        images: [
            "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&h=600&fit=crop"
        ],
        coordinates: [40.7589, -73.9851],
        badge: "Luxury",
        featured: true
    },
    {
        id: 9,
        title: "Oceanfront Penthouse Suite",
        price: 3200000,
        location: "Beachfront",
        type: "apartment",
        bedrooms: 4,
        bathrooms: 4,
        area: 3800,
        description: "Ultimate oceanfront penthouse with 360-degree views, private elevator, and rooftop terrace. The most exclusive address in the city.",
        features: ["360° Ocean Views", "Private Elevator", "Rooftop Terrace", "Chef's Kitchen", "Smart Home"],
        images: [
            "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1560448075-bb485b067938?w=800&h=600&fit=crop"
        ],
        coordinates: [25.7617, -80.1918],
        badge: "Exclusive",
        featured: true
    },
    {
        id: 10,
        title: "Alpine Ski Chalet",
        price: 680000,
        location: "Mountains",
        type: "house",
        bedrooms: 4,
        bathrooms: 3,
        area: 2400,
        description: "Stunning alpine chalet with ski-in/ski-out access, hot tub, and panoramic mountain views. Perfect for winter sports enthusiasts.",
        features: ["Ski-in/Ski-out", "Hot Tub", "Mountain Views", "Fireplace", "Boot Warmers"],
        images: [
            "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop"
        ],
        coordinates: [39.7392, -104.9903],
        badge: "Ski Resort",
        featured: false
    }
];

// Global variables
let filteredProperties = [...properties];
let currentPropertyIndex = 0;
let map;
let markers = [];
let currentView = 'all'; // 'all', 'featured', 'filtered'

// DOM elements
const propertiesGrid = document.getElementById('propertiesGrid');
const propertyModal = document.getElementById('propertyModal');
const closeModal = document.querySelector('.close');
const applyFiltersBtn = document.getElementById('applyFilters');
const contactForm = document.getElementById('contactForm');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    displayProperties(filteredProperties);
    displayFeaturedProperties();
    initializeMap();
    setupEventListeners();
    setupMobileMenu();
    setupFilterButtons();
}

// Display properties in the grid
function displayProperties(propertiesToShow) {
    propertiesGrid.innerHTML = '';
    
    if (propertiesToShow.length === 0) {
        propertiesGrid.innerHTML = `
            <div class="no-results">
                <h3>No properties found</h3>
                <p>Try adjusting your filters to see more results.</p>
                <button class="btn-primary" onclick="resetFilters()">Reset Filters</button>
            </div>
        `;
        return;
    }

    propertiesToShow.forEach(property => {
        const propertyCard = createPropertyCard(property);
        propertiesGrid.appendChild(propertyCard);
    });
}

// Display featured properties section
function displayFeaturedProperties() {
    const featuredProperties = properties.filter(property => property.featured);
    
    // Create featured properties section if it doesn't exist
    let featuredSection = document.querySelector('.featured-properties');
    if (!featuredSection) {
        featuredSection = document.createElement('section');
        featuredSection.className = 'featured-properties';
        featuredSection.innerHTML = `
            <div class="container">
                <h2>Featured Properties</h2>
                <div class="featured-grid"></div>
            </div>
        `;
        
        // Insert after hero section
        const hero = document.querySelector('.hero');
        hero.parentNode.insertBefore(featuredSection, hero.nextSibling);
    }
    
    const featuredGrid = featuredSection.querySelector('.featured-grid');
    featuredGrid.innerHTML = '';
    
    featuredProperties.forEach(property => {
        const featuredCard = createFeaturedPropertyCard(property);
        featuredGrid.appendChild(featuredCard);
    });
}

// Create featured property card
function createFeaturedPropertyCard(property) {
    const card = document.createElement('div');
    card.className = 'featured-property-card';
    card.innerHTML = `
        <div class="featured-property-image">
            <img src="${property.images[0]}" alt="${property.title}" loading="lazy">
            <div class="featured-badge">Featured</div>
        </div>
        <div class="featured-property-content">
            <h3 class="featured-property-title">${property.title}</h3>
            <p class="featured-property-price">$${property.price.toLocaleString()}</p>
            <p class="featured-property-location">
                <i class="fas fa-map-marker-alt"></i>
                ${property.location}
            </p>
            <div class="featured-property-stats">
                <span><i class="fas fa-bed"></i> ${property.bedrooms}</span>
                <span><i class="fas fa-bath"></i> ${property.bathrooms}</span>
                <span><i class="fas fa-ruler-combined"></i> ${property.area.toLocaleString()}</span>
            </div>
            <div class="featured-property-features">
                ${property.features.slice(0, 3).map(feature => 
                    `<span class="featured-property-feature">${feature}</span>`
                ).join('')}
            </div>
            <button class="featured-view-details" onclick="openPropertyModal(${JSON.stringify(property).replace(/"/g, '&quot;')})">
                View Details
            </button>
        </div>
    `;
    
    return card;
}

// Create individual property card
function createPropertyCard(property) {
    const card = document.createElement('div');
    card.className = 'property-card';
    card.innerHTML = `
        <div class="property-image">
            <img src="${property.images[0]}" alt="${property.title}" loading="lazy">
            ${property.badge ? `<div class="property-badge">${property.badge}</div>` : ''}
        </div>
        <div class="property-content">
            <h3 class="property-title">${property.title}</h3>
            <p class="property-price">$${property.price.toLocaleString()}</p>
            <p class="property-location">
                <i class="fas fa-map-marker-alt"></i>
                ${property.location}
            </p>
            <div class="property-stats">
                <span><i class="fas fa-bed"></i> ${property.bedrooms}</span>
                <span><i class="fas fa-bath"></i> ${property.bathrooms}</span>
                <span><i class="fas fa-ruler-combined"></i> ${property.area.toLocaleString()}</span>
            </div>
            <div class="property-features">
                ${property.features.slice(0, 3).map(feature => 
                    `<span class="property-feature">${feature}</span>`
                ).join('')}
            </div>
        </div>
    `;
    
    card.addEventListener('click', () => openPropertyModal(property));
    return card;
}

// Open property modal
function openPropertyModal(property) {
    currentPropertyIndex = 0;
    
    // Update modal content
    document.getElementById('modalTitle').textContent = property.title;
    document.getElementById('modalPrice').textContent = `$${property.price.toLocaleString()}`;
    document.getElementById('modalBedrooms').textContent = property.bedrooms;
    document.getElementById('modalBathrooms').textContent = property.bathrooms;
    document.getElementById('modalArea').textContent = property.area.toLocaleString();
    document.getElementById('modalDescription').textContent = property.description;
    
    // Update features
    const featuresContainer = document.getElementById('modalFeatures');
    featuresContainer.innerHTML = property.features.map(feature => 
        `<span class="property-feature">${feature}</span>`
    ).join('');
    
    // Setup image slider
    setupImageSlider(property.images);
    
    // Show modal
    propertyModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Setup image slider
function setupImageSlider(images) {
    const sliderTrack = document.getElementById('sliderTrack');
    const sliderDots = document.getElementById('sliderDots');
    
    // Clear previous content
    sliderTrack.innerHTML = '';
    sliderDots.innerHTML = '';
    
    // Add images
    images.forEach((image, index) => {
        const img = document.createElement('img');
        img.src = image;
        img.alt = `Property image ${index + 1}`;
        sliderTrack.appendChild(img);
        
        // Create dots
        const dot = document.createElement('div');
        dot.className = `dot ${index === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => goToSlide(index));
        sliderDots.appendChild(dot);
    });
    
    // Setup navigation buttons
    document.getElementById('prevBtn').addEventListener('click', previousSlide);
    document.getElementById('nextBtn').addEventListener('click', nextSlide);
    
    // Auto-advance slides
    startAutoSlide();
}

// Image slider functions
function goToSlide(index) {
    currentPropertyIndex = index;
    updateSlider();
}

function nextSlide() {
    const sliderTrack = document.getElementById('sliderTrack');
    const totalSlides = sliderTrack.children.length;
    currentPropertyIndex = (currentPropertyIndex + 1) % totalSlides;
    updateSlider();
}

function previousSlide() {
    const sliderTrack = document.getElementById('sliderTrack');
    const totalSlides = sliderTrack.children.length;
    currentPropertyIndex = (currentPropertyIndex - 1 + totalSlides) % totalSlides;
    updateSlider();
}

function updateSlider() {
    const sliderTrack = document.getElementById('sliderTrack');
    const dots = document.querySelectorAll('.dot');
    
    // Update slider position
    sliderTrack.style.transform = `translateX(-${currentPropertyIndex * 100}%)`;
    
    // Update active dot
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentPropertyIndex);
    });
}

function startAutoSlide() {
    setInterval(() => {
        nextSlide();
    }, 5000);
}

// Close modal
function closePropertyModal() {
    propertyModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Initialize map
function initializeMap() {
    if (map) {
        map.remove();
    }
    
    map = L.map('mapContainer').setView([40.7128, -74.0060], 10);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);
    
    // Add markers for all properties
    addPropertyMarkers();
}

// Add property markers to map
function addPropertyMarkers() {
    // Clear existing markers
    markers.forEach(marker => map.removeLayer(marker));
    markers = [];
    
    filteredProperties.forEach(property => {
        const marker = L.marker(property.coordinates)
            .addTo(map)
            .bindPopup(`
                <div class="map-popup">
                    <h3>${property.title}</h3>
                    <p class="price">$${property.price.toLocaleString()}</p>
                    <p>${property.bedrooms} bed, ${property.bathrooms} bath</p>
                    <button onclick="openPropertyModal(${JSON.stringify(property).replace(/"/g, '&quot;')})">View Details</button>
                </div>
            `);
        markers.push(marker);
    });
}

// Filter properties
function filterProperties() {
    const location = document.getElementById('location').value;
    const propertyType = document.getElementById('propertyType').value;
    const minPrice = document.getElementById('minPrice').value;
    const maxPrice = document.getElementById('maxPrice').value;
    const bedrooms = document.getElementById('bedrooms').value;
    
    filteredProperties = properties.filter(property => {
        // Location filter
        if (location && property.location.toLowerCase() !== location.toLowerCase()) {
            return false;
        }
        
        // Property type filter
        if (propertyType && property.type !== propertyType) {
            return false;
        }
        
        // Price filter
        if (minPrice && property.price < parseInt(minPrice)) {
            return false;
        }
        if (maxPrice && property.price > parseInt(maxPrice)) {
            return false;
        }
        
        // Bedrooms filter
        if (bedrooms && property.bedrooms < parseInt(bedrooms)) {
            return false;
        }
        
        return true;
    });
    
    displayProperties(filteredProperties);
    addPropertyMarkers();
    
    // Show results count
    showFilterResults();
}

// Show filter results
function showFilterResults() {
    const resultsMessage = document.createElement('div');
    resultsMessage.className = 'filter-results';
    resultsMessage.innerHTML = `
        <p>Showing ${filteredProperties.length} of ${properties.length} properties</p>
    `;
    
    // Remove existing message
    const existingMessage = document.querySelector('.filter-results');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Add new message
    const filtersSection = document.querySelector('.filters');
    filtersSection.appendChild(resultsMessage);
}

// Setup event listeners
function setupEventListeners() {
    // Close modal
    closeModal.addEventListener('click', closePropertyModal);
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === propertyModal) {
            closePropertyModal();
        }
    });
    
    // Apply filters
    applyFiltersBtn.addEventListener('click', filterProperties);
    
    // Reset filters
    const resetFiltersBtn = document.getElementById('resetFilters');
    if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener('click', resetFilters);
    }
    
    // Contact form submission
    contactForm.addEventListener('submit', handleContactForm);
    
    // Filter inputs (real-time filtering)
    const filterInputs = ['location', 'propertyType', 'minPrice', 'maxPrice', 'bedrooms'];
    filterInputs.forEach(inputId => {
        const input = document.getElementById(inputId);
        if (input) {
            input.addEventListener('change', filterProperties);
        }
    });
    
    // Add input event listeners for price fields for real-time filtering
    const priceInputs = ['minPrice', 'maxPrice'];
    priceInputs.forEach(inputId => {
        const input = document.getElementById(inputId);
        if (input) {
            input.addEventListener('input', debounce(filterProperties, 500));
        }
    });
}

// Handle contact form submission
function handleContactForm(e) {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);
    
    // Show loading state
    const submitBtn = contactForm.querySelector('.submit-button');
    const originalText = submitBtn.textContent;
    submitBtn.innerHTML = '<span class="loading"></span> Sending...';
    submitBtn.disabled = true;
    
    // Simulate form submission
    setTimeout(() => {
        // Show success message
        showMessage('Thank you! Your message has been sent successfully.', 'success');
        
        // Reset form
        contactForm.reset();
        
        // Reset button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

// Show message
function showMessage(text, type) {
    const message = document.createElement('div');
    message.className = `message ${type}`;
    message.textContent = text;
    
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.message');
    existingMessages.forEach(msg => msg.remove());
    
    // Add new message
    contactForm.insertBefore(message, contactForm.firstChild);
    
    // Remove message after 5 seconds
    setTimeout(() => {
        message.remove();
    }, 5000);
}

// Setup mobile menu
function setupMobileMenu() {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
    
    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// Setup filter buttons
function setupFilterButtons() {
    // Add view toggle buttons
    const propertiesSection = document.querySelector('.properties');
    const sectionHeader = propertiesSection.querySelector('h2');
    
    const viewToggle = document.createElement('div');
    viewToggle.className = 'view-toggle';
    viewToggle.innerHTML = `
        <button class="view-btn active" data-view="all">All Properties</button>
        <button class="view-btn" data-view="featured">Featured Only</button>
    `;
    
    sectionHeader.parentNode.insertBefore(viewToggle, sectionHeader.nextSibling);
    
    // Add event listeners to toggle buttons
    viewToggle.addEventListener('click', (e) => {
        if (e.target.classList.contains('view-btn')) {
            // Update active button
            viewToggle.querySelectorAll('.view-btn').forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');
            
            // Update view
            const view = e.target.dataset.view;
            if (view === 'featured') {
                const featuredProperties = properties.filter(property => property.featured);
                displayProperties(featuredProperties);
                currentView = 'featured';
            } else {
                displayProperties(filteredProperties);
                currentView = 'all';
            }
        }
    });
}

// Reset filters
function resetFilters() {
    document.getElementById('location').value = '';
    document.getElementById('propertyType').value = '';
    document.getElementById('minPrice').value = '';
    document.getElementById('maxPrice').value = '';
    document.getElementById('bedrooms').value = '';
    
    filteredProperties = [...properties];
    currentView = 'all';
    
    // Update view toggle
    const viewToggle = document.querySelector('.view-toggle');
    if (viewToggle) {
        viewToggle.querySelector('[data-view="all"]').classList.add('active');
        viewToggle.querySelector('[data-view="featured"]').classList.remove('active');
    }
    
    displayProperties(filteredProperties);
    addPropertyMarkers();
    showFilterResults();
}

// Smooth scrolling for navigation links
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

// Add some CSS for the map popup
const style = document.createElement('style');
style.textContent = `
    .map-popup {
        text-align: center;
        padding: 10px;
    }
    .map-popup h3 {
        margin: 0 0 10px 0;
        color: #2c3e50;
    }
    .map-popup .price {
        font-weight: bold;
        color: #27ae60;
        margin: 5px 0;
    }
    .map-popup button {
        background: #3498db;
        color: white;
        border: none;
        padding: 8px 16px;
        border-radius: 5px;
        cursor: pointer;
        margin-top: 10px;
    }
    .map-popup button:hover {
        background: #2980b9;
    }
    .filter-results {
        text-align: center;
        margin-top: 2rem;
        padding: 1rem;
        background: #e8f4fd;
        border-radius: 8px;
        color: #2980b9;
    }
    .no-results {
        text-align: center;
        padding: 3rem;
        color: #7f8c8d;
    }
    .no-results h3 {
        margin-bottom: 1rem;
        color: #2c3e50;
    }
`;
document.head.appendChild(style);

// Add keyboard navigation for modal
document.addEventListener('keydown', (e) => {
    if (propertyModal.style.display === 'block') {
        if (e.key === 'Escape') {
            closePropertyModal();
        } else if (e.key === 'ArrowLeft') {
            previousSlide();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
        }
    }
});

// Add touch support for mobile image slider
let touchStartX = 0;
let touchEndX = 0;

function handleTouchStart(e) {
    touchStartX = e.changedTouches[0].screenX;
}

function handleTouchEnd(e) {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            nextSlide();
        } else {
            previousSlide();
        }
    }
}

// Add touch event listeners to slider
document.addEventListener('DOMContentLoaded', () => {
    const sliderContainer = document.getElementById('sliderContainer');
    if (sliderContainer) {
        sliderContainer.addEventListener('touchstart', handleTouchStart);
        sliderContainer.addEventListener('touchend', handleTouchEnd);
    }
});

// Performance optimization: Lazy load images
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', lazyLoadImages);
