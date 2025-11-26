//CARRUSEL

let slideIndex = 0;
const slides = document.querySelectorAll(".carousel-slide");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");

function showSlide(n) {
  slides.forEach(slide => slide.classList.remove("active"));
  slides[n].classList.add("active");
}

// Botones manuales
prev.addEventListener("click", () => {
  slideIndex = (slideIndex - 1 + slides.length) % slides.length;
  showSlide(slideIndex);
});

next.addEventListener("click", () => {
  slideIndex = (slideIndex + 1) % slides.length;
  showSlide(slideIndex);
});

// Automático
setInterval(() => {
  slideIndex = (slideIndex + 1) % slides.length;
  showSlide(slideIndex);
}, 10000); // cada 10 segundos

//GALERIA

// Selección de elementos
const galeriaItems = document.querySelectorAll(".galeria-item img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".close");

// Abrir lightbox al hacer clic
galeriaItems.forEach(img => {
  img.addEventListener("click", () => {
    lightbox.style.display = "flex";
    lightboxImg.src = img.src;
  });
});

// Cerrar lightbox
closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

// Cerrar si se hace clic fuera de la imagen
lightbox.addEventListener("click", (e) => {
  if (e.target !== lightboxImg) {
    lightbox.style.display = "none";
  }
});

// VALIDACIÓN FORMULARIO PLANTAS

document.getElementById("formPlantas").addEventListener("submit", function(e) {
  e.preventDefault();
  let valido = true;

  this.querySelectorAll("input, textarea").forEach(campo => {
    const error = campo.nextElementSibling;
    if (!campo.checkValidity()) {
      error.style.display = "block";
      valido = false;
    } else {
      error.style.display = "none";
    }
  });

  if (valido) {
    alert("✅ Registro exitoso de la planta.");
    this.reset();
  }
});
