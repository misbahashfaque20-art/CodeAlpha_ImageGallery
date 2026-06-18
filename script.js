// ===== ALL IMAGES DATA =====
// Stores info about every image in the gallery
const images = [
    { src: 'images/forest.webp',      caption: 'Forest',      category: 'nature'  },
    { src: 'images/mountain.jpg',     caption: 'Mountain',    category: 'nature'  },
    { src: 'images/beach.jpg',        caption: 'Beach',       category: 'nature'  },
    { src: 'images/waterfall.jfif',   caption: 'Waterfall',   category: 'nature'  },
    { src: 'images/city lights.avif', caption: 'City Lights', category: 'city'    },
    { src: 'images/skyline.jpg',      caption: 'Skyline',     category: 'city'    },
    { src: 'images/street.jpg',       caption: 'Street',      category: 'city'    },
    { src: 'images/bridge.jfif',      caption: 'Bridge',      category: 'city'    },
    { src: 'images/lion.webp',        caption: 'Lion',        category: 'animals' },
    { src: 'images/bird.jfif',        caption: 'Bird',        category: 'animals' },
    { src: 'images/cat.jpg',          caption: 'Cat',         category: 'animals' },
    { src: 'images/fox.jpeg',         caption: 'Fox',         category: 'animals' },
];

// ===== TRACK CURRENT STATE =====
let currentIndex = 0;       // which image is open in lightbox
let currentFilter = 'all';  // which category filter is active
let visibleImages = [];     // images currently visible after filter


// ===== OPEN LIGHTBOX =====
function openLightbox(index) {
    // Get only visible images based on current filter
    buildVisibleList();

    // Find the position of clicked image in visible list
    const galleryItems = document.querySelectorAll('.gallery-item:not(.hidden)');
    currentIndex = index;

    // Find actual index in visibleImages array
    const clickedSrc = images[index].src;
    currentIndex = visibleImages.findIndex(img => img.src === clickedSrc);

    // Show lightbox
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.add('active');

    // Load the image
    updateLightboxImage();

    // Prevent background scrolling
    document.body.style.overflow = 'hidden';
}


// ===== CLOSE LIGHTBOX =====
function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');

    // Re-enable background scrolling
    document.body.style.overflow = '';
}


// ===== CHANGE IMAGE (NEXT / PREV) =====
function changeImage(direction) {
    // direction: +1 for next, -1 for previous
    currentIndex += direction;

    // Wrap around — if at end, go to start
    if (currentIndex >= visibleImages.length) {
        currentIndex = 0;
    }
    // Wrap around — if before start, go to end
    if (currentIndex < 0) {
        currentIndex = visibleImages.length - 1;
    }

    updateLightboxImage();
}


// ===== UPDATE LIGHTBOX IMAGE & CAPTION =====
function updateLightboxImage() {
    const img = document.getElementById('lightbox-img');
    const caption = document.getElementById('lightbox-caption');
    const counter = document.getElementById('image-counter');

    const currentImage = visibleImages[currentIndex];

    // Fade out → change → fade in
    img.style.opacity = '0';
    img.style.transform = 'scale(0.96)';

    setTimeout(() => {
        img.src = currentImage.src;
        img.alt = currentImage.caption;
        caption.textContent = currentImage.caption;
        counter.textContent = (currentIndex + 1) + ' / ' + visibleImages.length;

        img.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        img.style.opacity = '1';
        img.style.transform = 'scale(1)';
    }, 150);
}


// ===== BUILD VISIBLE IMAGES LIST =====
// Updates the visibleImages array based on active filter
function buildVisibleList() {
    if (currentFilter === 'all') {
        visibleImages = [...images];
    } else {
        visibleImages = images.filter(img => img.category === currentFilter);
    }
}


// ===== FILTER IMAGES BY CATEGORY (BONUS FEATURE) =====
function filterImages(category) {
    currentFilter = category;

    // Update active button style
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    // Show/hide gallery items
    const items = document.querySelectorAll('.gallery-item');
    items.forEach(item => {
        const itemCategory = item.getAttribute('data-category');

        if (category === 'all' || itemCategory === category) {
            // Show with animation
            item.classList.remove('hidden');
            item.style.animation = 'fadeInUp 0.4s ease forwards';
        } else {
            // Hide
            item.classList.add('hidden');
        }
    });

    // Rebuild visible list
    buildVisibleList();
}


// ===== KEYBOARD NAVIGATION =====
document.addEventListener('keydown', function(event) {
    const lightbox = document.getElementById('lightbox');

    // Only work when lightbox is open
    if (!lightbox.classList.contains('active')) return;

    if (event.key === 'ArrowRight') changeImage(1);   // Next image
    if (event.key === 'ArrowLeft')  changeImage(-1);  // Previous image
    if (event.key === 'Escape')     closeLightbox();  // Close
});


// ===== ADD FADE IN ANIMATION =====
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from { opacity: 0; transform: translateY(20px); }
        to   { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(style);


// ===== INITIALIZE =====
// Build the initial visible list when page loads
buildVisibleList();