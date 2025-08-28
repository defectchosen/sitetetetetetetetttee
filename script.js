// Função para aumentar e diminuir a fonte do site (acessibilidade)
const aumentarFonte = document.getElementById('aumentar-fonte');
const diminuirFonte = document.getElementById('diminuir-fonte');

// Verificar se o botão de acessibilidade existe
if (aumentarFonte && diminuirFonte) {
    aumentarFonte.addEventListener('click', () => {
        let currentSize = parseFloat(window.getComputedStyle(document.body).fontSize);
        document.body.style.fontSize = (currentSize * 1.1) + 'px'; // Aumenta a fonte em 10%
    });

    diminuirFonte.addEventListener('click', () => {
        let currentSize = parseFloat(window.getComputedStyle(document.body).fontSize);
        document.body.style.fontSize = (currentSize * 0.9) + 'px'; // Diminui a fonte em 10%
    });
}

// Animação de Fade-in para seções
window.addEventListener('scroll', function () {
    const sections = document.querySelectorAll('section');
    sections.forEach((section) => {
        const sectionTop = section.getBoundingClientRect().top;
        const sectionHeight = section.offsetHeight;

        // Verifica se a seção está visível na tela (50% da altura da seção)
        if (sectionTop <= window.innerHeight - sectionHeight / 2) {
            section.classList.add('fade-in');
        }
    });
});

// Galeria de imagens - Efeito de zoom ao passar o mouse
const galleryImages = document.querySelectorAll('#galeria img');
galleryImages.forEach((image) => {
    image.addEventListener('mouseenter', () => {
        image.style.transform = 'scale(1.05)'; // Aumenta um pouco a imagem
        image.style.transition = 'transform 0.3s ease-in-out';
    });

    image.addEventListener('mouseleave', () => {
        image.style.transform = 'scale(1)'; // Retorna ao tamanho original
    });
});
