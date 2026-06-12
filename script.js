// Inicialização do AOS (animações de scroll)
AOS.init({
  duration: 900,
  easing: 'ease-out-cubic',
  once: true,
  offset: 80
});

// ScrollReveal para itens adicionais (serviços, catálogo, etc.)
ScrollReveal().reveal('.service-card, .catalog-card, .store-card, .glass, dl dt', {
  distance: '24px',
  duration: 900,
  easing: 'ease',
  interval: 80,
  origin: 'bottom'
});

// Destaque suave em cards ao passar o mouse (upgrade de shadow)
document.querySelectorAll('.service-card, .catalog-card, .glass').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.boxShadow = '0 24px 70px rgba(0,0,0,.5)';
  });
  card.addEventListener('mouseleave', () => {
    card.style.boxShadow = '';
  });
});

// jQuery pronto (exemplo para futuras funcionalidades)
$(document).ready(function () {
  console.log('Matriz Imports carregado.');
});

function animateCounter(id, target, suffix = '+') {

    const counter = document.getElementById(id);

    let current = 0;

    const duration = 2000;

    const increment = target / (duration / 16);

    function updateCounter() {

        current += increment;

        if(current < target){

            counter.textContent =
                Math.floor(current).toLocaleString('pt-BR') + suffix;

            requestAnimationFrame(updateCounter);

        }else{

            counter.textContent =
                target.toLocaleString('pt-BR') + suffix;

        }

    }

    updateCounter();
}

const statsSection = document.querySelector('.stats');

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            animateCounter('sales-counter', 7000);
            animateCounter('years-counter', 5);
            animateCounter('models-counter', 350);
            animateCounter('clients-counter', 98, '%');

            observer.unobserve(statsSection);

        }

    });

},{
    threshold:0.4
});

observer.observe(statsSection);
observer.observe(statsSection);


window.addEventListener('load', () => {

    const preloader = document.getElementById('preloader');

    setTimeout(() => {

        preloader.classList.add('hidden');

    }, 1500);

});

