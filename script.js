
// Configuración inicial
const startDate = new Date('2026-01-17'); // Fecha de inicio de la relación
let currentSlide = 0;
let autoplayInterval;
const totalSlides = 4; // Número de fotos en el carrusel

function startExperience() {
    const intro = document.getElementById('intro');
    const main = document.getElementById('main');
    const music = document.getElementById('bg-music');

    // Transición suave
    intro.style.opacity = '0';
    intro.style.transform = 'translateY(-100%)';
    
    setTimeout(() => {
        intro.style.display = 'none';
        main.style.display = 'block';
        setTimeout(() => {
            main.style.opacity = '1';
            updateCounter();
            startHearts();
            initCarousel();
            startAutoplay();
        }, 100);
    }, 1000);

    // Intentar reproducir música
    music.play().catch(error => {
        console.log("La reproducción automática fue bloqueada por el navegador. Se requiere interacción.");
    });
}

// Inicializar carrusel con puntos
function initCarousel() {
    const dotsContainer = document.getElementById('dots');
    dotsContainer.innerHTML = '';
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (i === 0) dot.classList.add('active');
        dot.onclick = () => goToSlide(i);
        dotsContainer.appendChild(dot);
    }
    updateCarousel();
}

// Actualizar posición del carrusel
function updateCarousel() {
    const carousel = document.getElementById('carousel');
    carousel.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    // Actualizar puntos
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });
}

// Siguiente slide
function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateCarousel();
    resetAutoplay();
}

// Slide anterior
function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateCarousel();
    resetAutoplay();
}

// Ir a un slide específico
function goToSlide(index) {
    currentSlide = index;
    updateCarousel();
    resetAutoplay();
}

// Autoplay
function startAutoplay() {
    autoplayInterval = setInterval(() => {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateCarousel();
    }, 5000); // Cambiar cada 5 segundos
}

// Resetear autoplay cuando hay interacción manual
function resetAutoplay() {
    clearInterval(autoplayInterval);
    startAutoplay();
}

function updateCounter() {
    const now = new Date();
    const diffTime = Math.abs(now - startDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    document.getElementById('counter-days').innerText = diffDays;
}

function makeWish() {
    const flame = document.getElementById('flame');
    const wishText = document.getElementById('wish-text');
    
    flame.style.display = 'none';
    wishText.innerText = "Pide un deseo... (pero ya me tienes a mí 😎)";
    
    // Efecto de corazones extra
    for(let i=0; i<20; i++) {
        createHeart();
    }
}

function toggleMusic() {
    const music = document.getElementById('bg-music');
    const icon = document.getElementById('music-icon');
    
    if (music.paused) {
        music.play();
        icon.innerText = '🎵';
    } else {
        music.pause();
        icon.innerText = '🔇';
    }
}

function createHeart() {
    const container = document.getElementById('hearts-container');
    if (!container) return;

    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤️';
    
    // Posición aleatoria
    heart.style.left = Math.random() * 100 + 'vw';
    // Tamaño aleatorio
    const size = Math.random() * 20 + 10 + 'px';
    heart.style.fontSize = size;
    // Duración aleatoria
    heart.style.animationDuration = Math.random() * 3 + 2 + 's';
    
    container.appendChild(heart);

    // Eliminar después de la animación
    setTimeout(() => {
        heart.remove();
    }, 5000);
}

function startHearts() {
    setInterval(createHeart, 300);
}

// Manejar el scroll para animaciones de entrada (opcional)
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (sectionTop < windowHeight * 0.8) {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }
    });
});
