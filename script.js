// ----------------------------------------------------
// 1. DATA (for dynamic content like progress bars)
// ----------------------------------------------------
const skillData = {
    'core-skills': [
        { name: 'Python', percent: 99 },
        { name: 'JavaScript / TypeScript', percent: 90 },
        { name: 'Go (Golang)', percent: 80 },
        { name: 'SQL (Postgres, MySQL)', percent: 85 },
    ],
    'web-skills': [
        { name: 'React / Next.js', percent: 90 },
        { name: 'Node.js / Express', percent: 95 },
        { name: 'Django', percent: 98 },
        { name: 'Docker / Kubernetes', percent: 80 },
    ],
    'cloud-skills': [
        { name: 'AWS / GCP', percent: 90 },
        { name: 'Git / CI-CD', percent: 95 },
        { name: 'Terraform / IaC', percent: 80 },
        { name: 'MongoDB / Firestore', percent: 75 },
    ]
};

// ----------------------------------------------------
// 2. DOM MANIPULATION / RENDER FUNCTIONS
// ----------------------------------------------------

/**
 * Renders skill progress bars based on skillData.
 */
function renderProgressBars() {
    for (const [id, skills] of Object.entries(skillData)) {
        const container = document.getElementById(id);
        if (container) {
            container.innerHTML = skills.map(skill => `
                <div class="space-y-1">
                    <div class="flex justify-between items-center">
                        <span class="text-gray-300">${skill.name}</span>
                        <span class="text-sm font-medium text-primary">${skill.percent}%</span>
                    </div>
                    <div class="w-full bg-dark-bg rounded-full h-2">
                        <div class="progress-bar-fill h-2 rounded-full" style="width: ${skill.percent}%"></div>
                    </div>
                </div>
            `).join('');
        }
    }
}

// ----------------------------------------------------
// 3. EVENT HANDLERS
// ----------------------------------------------------

/**
 * Handles the contact form submission with basic validation and simulation.
 */
function handleFormSubmission() {
    const form = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !message) {
            formStatus.textContent = "Please fill in all fields.";
            formStatus.style.color = 'var(--secondary)';
            return;
        }

        // Simulate form submission
        formStatus.textContent = "Sending message...";
        formStatus.style.color = 'var(--primary)';
        form.querySelector('button').disabled = true;

        // Simulate API request delay
        setTimeout(() => {
            // Updated name in the success message
            formStatus.textContent = "Thank you, Paul! Your message has been sent successfully.";
            formStatus.style.color = 'var(--primary)';
            form.reset(); 
            form.querySelector('button').disabled = false;
        }, 2000); 
    });
}

/**
 * Toggles the mobile navigation menu visibility.
 */
function handleMobileMenu() {
    const menuButton = document.getElementById('menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    menuButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    // Close menu on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });
}

/**
 * Uses IntersectionObserver to highlight the active navigation link based on scroll position.
 */
function handleActiveNavLinks() {
    // We observe the Hero section and all main sections
    const sectionsToObserve = document.querySelectorAll('header.hero, section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Set rootMargin to trigger when the element is near the top (100px below the viewport top)
    const options = {
        root: null, 
        rootMargin: '-100px 0px 0px 0px', 
        threshold: 0.1 
    };

    const observer = new IntersectionObserver((entries) => {
        let currentActiveId = null;

        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // If the hero section is intersecting, it's 'home'
                if (entry.target.classList.contains('hero')) {
                    currentActiveId = 'home';
                } else if (entry.target.id) {
                    // Otherwise, use the section ID
                    currentActiveId = entry.target.id;
                }
            }
        });

        // If a section is active, update the links
        if (currentActiveId) {
            // Remove active class from all links
            navLinks.forEach(link => link.classList.remove('active'));
            
            // Find the corresponding navigation link and add active class
            let linkId = (currentActiveId === 'home') ? 'nav-home' : `nav-${currentActiveId}`;
            const activeLink = document.getElementById(linkId);
            
            if (activeLink) {
                activeLink.classList.add('active');
            }
        } else {
             // Fallback: If no section is intersecting (e.g., scrolled past everything), set Home as active
             // or handle top-of-page state explicitly if observer misses it.
             const homeLink = document.getElementById('nav-home');
             navLinks.forEach(link => link.classList.remove('active'));
             if (window.scrollY < 200 && homeLink) { // Check if near the top
                homeLink.classList.add('active');
             }
        }
    }, options);

    // Observe all relevant elements
    sectionsToObserve.forEach(element => {
        observer.observe(element);
    });
}

// ----------------------------------------------------
// 4. INITIALIZATION
// ----------------------------------------------------

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    if (typeof lucide !== 'undefined' && lucide.createIcons) {
        lucide.createIcons();
    }
    
    // Render dynamic content
    renderProgressBars();
    
    // Attach event listeners
    handleFormSubmission();
    handleMobileMenu();
    handleActiveNavLinks();
});