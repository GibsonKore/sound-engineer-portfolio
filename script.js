// Navbar Scroll Effect
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links a');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking a link
navItems.forEach(item => {
    item.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Smooth Scrolling for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70, // offset for sticky navbar
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for Fade-in Animations
const fadeElements = document.querySelectorAll('.fade-in');

const appearOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        } else {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, appearOptions);

fadeElements.forEach(el => {
    appearOnScroll.observe(el);
});

// Portfolio Modal Logic
const portfolioData = {
    netflix: {
        title: "Netflix & Films",
        desc: "Original Soundtracks & Score works for global streaming platforms and cinema.",
        items: [
            { title: "Hellbound (Season 1·2)", img: "assets/jiok.png", year: "2021-2024" },
            { title: "Parasyte: The Grey", img: "", year: "2024" },
            { title: "JUNG_E", img: "", year: "2023" },
            { title: "The Bequeathed", img: "", year: "2024" },
            { title: "The Whirlwind", img: "", year: "2024" },
            { title: "On Your Wedding Day", img: "", year: "2018" },
            { title: "Single in Seoul", img: "", year: "2023" },
            { title: "A Shop for Killers", img: "", year: "2024" },
            { title: "Ballerina", img: "", year: "2023" }
        ]
    },
    broadcast: {
        title: "Broadcast OST & Score",
        desc: "Electronic music and scores for major network television dramas.",
        items: [
            { title: "Hospital Playlist S2 (tvN)", img: "assets/hospital.png", year: "2021" },
            { title: "The Cursed (tvN)", img: "", year: "2020" },
            { title: "The Cursed: Dead Man's Prey", img: "", year: "2021" },
            { title: "Gyeon-woo and Seon-nyeo", img: "", year: "2024" },
            { title: "My Golden Life", img: "", year: "2017" },
            { title: "Still 17", img: "", year: "2018" },
            { title: "Risky Romance", img: "", year: "2018" },
            { title: "Rookie Historian", img: "", year: "2019" }
        ]
    },
    recording: {
        title: "Recording & Mixing",
        desc: "Studio production, mixing, and mastering for diverse musical artists.",
        items: [
            { title: "Lucia (Shim Kyu-seon)", img: "", year: "Various" },
            { title: "LUCY", img: "", year: "Various" },
            { title: "Stella Jang", img: "", year: "Various" },
            { title: "Baek A-yeon", img: "", year: "Various" },
            { title: "KRR", img: "", year: "Various" },
            { title: "Tei", img: "", year: "Various" },
            { title: "Sooyoung (SNSD)", img: "", year: "Various" },
            { title: "Kim Bo-kyung", img: "", year: "Various" },
            { title: "Haegum Salon", img: "", year: "Various" }
        ]
    }
};

const modal = document.getElementById('portfolio-modal');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modalGrid = document.getElementById('modal-grid');
const closeBtn = document.querySelector('.close-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

if(galleryItems.length > 0 && modal) {
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const category = item.getAttribute('data-category');
            if(!category || !portfolioData[category]) return;
            
            const data = portfolioData[category];
            modalTitle.textContent = data.title;
            modalDesc.textContent = data.desc;
            modalGrid.innerHTML = '';
            
            data.items.forEach(work => {
                const el = document.createElement('div');
                el.className = 'modal-item fade-in visible';
                
                const bgStyle = work.img ? `style="background-image: url('${work.img}')"` : '';
                const bgClass = work.img ? 'modal-item-bg' : 'modal-item-bg fallback-bg';
                const fallbackContent = work.img ? '' : `<span>${work.title.charAt(0)}</span>`;

                el.innerHTML = `
                    <div class="${bgClass}" ${bgStyle}>
                        ${fallbackContent}
                        <div class="modal-item-info">
                            <span class="modal-item-year">${work.year || ''}</span>
                            <h4 class="modal-item-title">${work.title}</h4>
                        </div>
                    </div>
                `;
                modalGrid.appendChild(el);
            });
            
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}
