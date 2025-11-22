document.addEventListener("DOMContentLoaded", () => {
  // ano no rodapé
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // animação de reveal ao rolar
  const reveals = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );
  reveals.forEach((el) => observer.observe(el));

  // envio do formulário -> WhatsApp
  const form = document.getElementById("form-contato");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const nome = form.nome.value.trim();
      const email = form.email.value.trim();
      const telefone = form.telefone.value.trim();
      const mensagem = form.mensagem.value.trim();

      const texto =
        `Olá, Dra. Aline! Meu nome é ${nome}. ` +
        `Meu WhatsApp é ${telefone} e meu e-mail é ${email}. ` +
        `Meu principal objetivo é: ${mensagem}`;

      const url =
        "https://wa.me/5581996402523?text=" +
        encodeURIComponent(texto);

      window.open(url, "_blank");
    });
  }

  // GALERIA DE PROCEDIMENTOS — CAMINHOS CORRIGIDOS
  const galleries = {
    laser: [
      "PHOTO-2025-11-21-22-02-27.jpg",
      "PHOTO-2025-11-22-18-36-50 (2).jpg",
      "PHOTO-2025-11-22-18-36-50 (1).jpg",
      "PHOTO-2025-11-22-18-36-50.jpg"
    ],
    labial: [
      "PHOTO-2025-11-21-21-52-18.jpg"
    ],
    botox: [
      "PHOTO-2025-11-21-21-57-03.jpg"
    ],
    sulco: [
      "PHOTO-2025-11-21-21-59-35.jpg"
    ],
    fios: [
      "PHOTO-2025-11-21-17-50-46.jpg"
    ]
  };

  const modal = document.getElementById("galleryModal");
  const mainImg = document.getElementById("galleryMain");
  const thumbsContainer = document.getElementById("galleryThumbs");

  let currentGallery = [];
  let currentIndex = 0;

  function renderImage() {
    if (!currentGallery.length) return;
    mainImg.src = currentGallery[currentIndex];

    // atualiza thumbs
    const thumbImgs = thumbsContainer.querySelectorAll("img");
    thumbImgs.forEach((img, idx) => {
      img.classList.toggle("active", idx === currentIndex);
    });
  }

  function buildThumbs() {
    thumbsContainer.innerHTML = "";
    currentGallery.forEach((src, index) => {
      const img = document.createElement("img");
      img.src = src;
      img.alt = "Foto de procedimento";
      img.addEventListener("click", () => {
        currentIndex = index;
        renderImage();
      });
      if (index === 0) {
        img.classList.add("active");
      }
      thumbsContainer.appendChild(img);
    });
  }

  function openGalleryInternal(key) {
    const imgs = galleries[key];
    if (!imgs || !imgs.length) return;

    currentGallery = imgs;
    currentIndex = 0;

    buildThumbs();
    renderImage();

    modal.classList.add("open");
    document.body.classList.add("no-scroll");
  }

  function closeGalleryInternal() {
    modal.classList.remove("open");
    document.body.classList.remove("no-scroll");
  }

  function changeImageInternal(direction) {
    if (!currentGallery.length) return;
    currentIndex =
      (currentIndex + direction + currentGallery.length) %
      currentGallery.length;
    renderImage();
  }

  // expõe funções para o HTML (onclick)
  window.openGallery = openGalleryInternal;
  window.closeGallery = closeGalleryInternal;
  window.changeImage = changeImageInternal;
});
