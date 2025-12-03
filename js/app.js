// ShoreSquad - Interactive Web App
// Features: Mobile menu toggle, dynamic weather, crew notifications, map interactions

// ===== DOM Elements =====
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const joinBtns = document.querySelectorAll('.join-btn');
const addMemberBtn = document.querySelector('.member-card.add-member');
const weatherCards = document.querySelectorAll('.weather-card');
const beachCards = document.querySelectorAll('.beach-card');
const mapPlaceholder = document.getElementById('map-placeholder');

// ===== State Management =====
const state = {
    crewSize: 5,
    upcomingCleanups: 3,
    totalCollected: 245,
    isMenuOpen: false,
    userLocation: { lat: 1.3521, lng: 103.8198 }, // Singapore coords
    nearbyBeaches: [
        { name: 'Sentosa Beach', distance: 3.5, lat: 1.2521, lng: 103.8298 },
        { name: 'East Coast Park', distance: 5.2, lat: 1.3021, lng: 103.9198 },
        { name: 'Pasir Ris Beach', distance: 8.1, lat: 1.3821, lng: 103.9598 }
    ],
    joinedEvents: [],
    crew: ['Alex', 'Jordan', 'Sam']
};

// ===== Initialization =====
document.addEventListener('DOMContentLoaded', () => {
    initEventListeners();
    initializeWeather();
    loadMapFeature();
    console.log('🌊 ShoreSquad app loaded successfully!');
});

// ===== Event Listeners =====
function initEventListeners() {
    // Mobile Menu Toggle
    hamburger?.addEventListener('click', toggleMenu);
    navLinks.forEach(link => link.addEventListener('click', closeMenu));

    // Beach Join Buttons
    joinBtns.forEach(btn => {
        btn.addEventListener('click', (e) => handleJoinEvent(e));
    });

    // Add Member
    addMemberBtn?.addEventListener('click', handleAddMember);

    // Smooth Scroll for Nav Links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
}

// ===== Mobile Menu Functions =====
function toggleMenu() {
    state.isMenuOpen = !state.isMenuOpen;
    navMenu.classList.toggle('active', state.isMenuOpen);
    
    // Animate hamburger
    const spans = hamburger.querySelectorAll('span');
    if (state.isMenuOpen) {
        spans[0].style.transform = 'rotate(45deg) translate(8px, 8px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -7px)';
    } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '1';
        spans[2].style.transform = '';
    }
}

function closeMenu() {
    state.isMenuOpen = false;
    navMenu.classList.remove('active');
    const spans = hamburger?.querySelectorAll('span');
    spans?.forEach(span => {
        span.style.transform = '';
        span.style.opacity = '1';
    });
}

// ===== Weather Functions =====
function initializeWeather() {
    // Simulate real-time weather updates
    updateWeatherDisplay();
    
    // Refresh weather every 30 minutes
    setInterval(updateWeatherDisplay, 30 * 60 * 1000);
}

function updateWeatherDisplay() {
    const weatherData = generateWeatherData();
    weatherCards.forEach((card, index) => {
        const data = weatherData[index];
        card.querySelector('.temp').textContent = data.temp;
        card.querySelector('.condition').textContent = data.condition;
        card.querySelector('.weather-icon').textContent = data.icon;
        card.querySelector('.advisory').textContent = data.advisory;
    });
}

function generateWeatherData() {
    return [
        {
            temp: `${22 + Math.floor(Math.random() * 8)}°C`,
            condition: 'Sunny, Light Breeze',
            icon: '☀️',
            advisory: '✓ Good cleanup weather!'
        },
        {
            temp: `${20 + Math.floor(Math.random() * 8)}°C`,
            condition: 'Partly Cloudy',
            icon: '⛅',
            advisory: '✓ Perfect for outdoor activities'
        },
        {
            temp: `${18 + Math.floor(Math.random() * 6)}°C`,
            condition: 'Rainy',
            icon: '🌧️',
            advisory: '⚠️ Consider rescheduling'
        }
    ];
}

// ===== Event Handling Functions =====
function handleJoinEvent(e) {
    const btn = e.target;
    const beachCard = btn.closest('.beach-card');
    const beachName = beachCard.querySelector('h3').textContent;
    
    // Toggle join state
    if (btn.textContent === 'Join Event') {
        btn.textContent = '✓ Joined';
        btn.style.backgroundColor = '#28a745';
        state.joinedEvents.push(beachName);
        showNotification(`You've joined ${beachName}! 🎉`);
    } else {
        btn.textContent = 'Join Event';
        btn.style.backgroundColor = '';
        state.joinedEvents = state.joinedEvents.filter(e => e !== beachName);
        showNotification(`You've left ${beachName}`, 'info');
    }
    
    console.log('Joined Events:', state.joinedEvents);
}

function handleAddMember() {
    const memberName = prompt('Enter crew member name:');
    if (memberName && memberName.trim()) {
        state.crew.push(memberName.trim());
        state.crewSize = state.crew.length;
        updateCrewDisplay();
        showNotification(`${memberName} joined your crew! 👥`);
    }
}

function updateCrewDisplay() {
    const crewMembers = document.querySelector('.crew-members');
    const statElement = document.querySelector('.crew-stats .stat:first-child h3');
    
    if (statElement) {
        statElement.textContent = state.crewSize;
    }
    
    // Refresh crew member cards
    const memberCards = crewMembers.querySelectorAll('.member-card:not(.add-member)');
    memberCards.forEach(card => {
        const name = card.querySelector('h4');
        if (name && state.crew.includes(name.textContent)) {
            // Keep existing members
        }
    });
}

// ===== Map Functions =====
function loadMapFeature() {
    // Simulate loading a map (real implementation would use Leaflet or Google Maps API)
    if (mapPlaceholder) {
        mapPlaceholder.innerHTML = `
            <p style="font-size: 1.2rem; margin-bottom: 1rem;">🗺️ Interactive Map</p>
            <p class="map-hint">Loading nearby beaches in your area...</p>
            <button class="action-btn" style="margin-top: 1rem; max-width: 300px; background-color: #0066cc;">
                View Full Map
            </button>
        `;
        
        // Add click handler for map button
        mapPlaceholder.querySelector('.action-btn').addEventListener('click', showMapModal);
    }
}

function showMapModal() {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
    `;
    
    modal.innerHTML = `
        <div style="
            background: white;
            padding: 2rem;
            border-radius: 12px;
            max-width: 600px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
        ">
            <h2>Interactive Map Feature</h2>
            <p style="margin: 1rem 0;">Integration with <strong>Leaflet.js</strong> or <strong>Google Maps API</strong> coming soon!</p>
            <div style="
                background: linear-gradient(135deg, #d4f1f9, #e0f7ff);
                padding: 2rem;
                border-radius: 8px;
                text-align: center;
                margin: 1rem 0;
                min-height: 250px;
                display: flex;
                align-items: center;
                justify-content: center;
                color: #0066cc;
            ">
                <div>
                    <p style="font-size: 2rem; margin-bottom: 0.5rem;">📍</p>
                    <p>Your location: ${state.userLocation.lat.toFixed(2)}, ${state.userLocation.lng.toFixed(2)}</p>
                    <p style="font-size: 0.9rem; margin-top: 1rem;">Nearby beaches detected: ${state.nearbyBeaches.length}</p>
                </div>
            </div>
            <h3>Nearby Beaches:</h3>
            <ul style="list-style: none; padding: 0;">
                ${state.nearbyBeaches.map(beach => `
                    <li style="padding: 0.5rem 0; border-bottom: 1px solid #eee;">
                        📍 ${beach.name} - ${beach.distance} km away
                    </li>
                `).join('')}
            </ul>
            <button style="
                margin-top: 1.5rem;
                background-color: #0066cc;
                color: white;
                padding: 0.75rem 1.5rem;
                border: none;
                border-radius: 6px;
                cursor: pointer;
                width: 100%;
                font-weight: 600;
            " onclick="this.closest('div').parentElement.remove();">
                Close Map
            </button>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.remove();
    });
}

// ===== Notification System =====
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: ${type === 'success' ? '#28a745' : '#17a2b8'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        z-index: 999;
        animation: slideInRight 0.3s ease;
        max-width: 300px;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Auto-remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ===== Animation Keyframes (CSS-in-JS) =====
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== Performance Optimization =====
// Lazy load images (future implementation)
if ('IntersectionObserver' in window) {
    // Can be used for lazy loading beach/map images
    console.log('✓ IntersectionObserver available for lazy loading');
}

// Debounce function for resize events
function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
}

// Handle responsive behavior
window.addEventListener('resize', debounce(() => {
    if (window.innerWidth > 768) {
        closeMenu();
    }
}, 250));

// ===== Accessibility Features =====
// Add skip-to-content link programmatically
function addAccessibilityFeatures() {
    const skipLink = document.createElement('a');
    skipLink.href = '#map';
    skipLink.textContent = 'Skip to main content';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 0;
        background: #000;
        color: white;
        padding: 8px;
        z-index: 100;
    `;
    skipLink.addEventListener('focus', () => {
        skipLink.style.top = '0';
    });
    skipLink.addEventListener('blur', () => {
        skipLink.style.top = '-40px';
    });
    document.body.prepend(skipLink);
}

addAccessibilityFeatures();

// ===== Console Logging for Debugging =====
console.log('ShoreSquad State:', state);
console.log('User Location:', state.userLocation);
console.log('Crew Members:', state.crew);
console.log('Nearby Beaches:', state.nearbyBeaches);
