// Carrusel de imágenes
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-slide');
const dots = document.querySelectorAll('.carousel-dot');
const totalSlides = slides.length;
let autoPlayInterval;

function showSlide(index) {
    if (index >= totalSlides) {
        currentSlide = 0;
    } else if (index < 0) {
        currentSlide = totalSlides - 1;
    } else {
        currentSlide = index;
    }

    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function changeSlide(direction) {
    showSlide(currentSlide + direction);
}

function goToSlide(index) {
    showSlide(index);
}

function startAutoPlay() {
    autoPlayInterval = setInterval(() => {
        showSlide(currentSlide + 1);
    }, 6000);
}

startAutoPlay();

// Navegación suave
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

// Acordeón de servicios
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('click', function() {
        document.querySelectorAll('.service-card').forEach(otherCard => {
            if (otherCard !== card) {
                otherCard.classList.remove('active');
            }
        });
        this.classList.toggle('active');
    });
});

// Menú hamburguesa
function toggleMenu() {
    const menu = document.querySelector('nav ul');
    menu.classList.toggle('active');
}

// ✅ FORMULARIO WHATSAPP - COMPATIBLE CON WHATSAPP BUSINESS
document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Obtener valores del formulario
            const nombre = document.getElementById('nombre').value;
            const telefono = document.getElementById('telefono').value;
            const email = document.getElementById('email').value;
            const servicio = document.getElementById('servicio').value;
            const mensaje = document.getElementById('mensaje').value;

            // Construir el mensaje de WhatsApp (sin caracteres especiales problemáticos)
            let textoWhatsApp = 'Hola, quiero informacion sobre Bonsai Coworking%0A%0A';
            textoWhatsApp += 'Nombre: ' + encodeURIComponent(nombre) + '%0A';
            textoWhatsApp += 'Telefono: ' + encodeURIComponent(telefono) + '%0A';
            textoWhatsApp += 'Email: ' + encodeURIComponent(email) + '%0A';
            
            if (servicio && servicio.trim() !== '') {
                textoWhatsApp += 'Servicio: ' + encodeURIComponent(servicio) + '%0A';
            }
            
            if (mensaje && mensaje.trim() !== '') {
                textoWhatsApp += '%0AMensaje: ' + encodeURIComponent(mensaje);
            }

            // ✅ Número de WhatsApp actualizado: +57 310 378 8533
            const numeroWhatsApp = '573135945366';
            
            // 📍 AQUÍ SE CREA EL LINK COMPLETO CON TODOS LOS DATOS
            // Usar api.whatsapp.com en lugar de wa.me para mejor compatibilidad con Business
            const urlWhatsApp = 'https://api.whatsapp.com/send?phone=' + numeroWhatsApp + '&text=' + textoWhatsApp;
            
            // Para debugging - puedes ver el link en la consola del navegador (F12)
            console.log('URL generada:', urlWhatsApp);
            console.log('Texto decodificado:', decodeURIComponent(textoWhatsApp));
            
            // Abrir WhatsApp con el mensaje
            window.open(urlWhatsApp, '_blank');
            
            // Limpiar formulario después de enviar
            form.reset();
            
            // Mensaje de confirmación
            alert('Redirigiendo a WhatsApp...');
        });
    }
});