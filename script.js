const inicio = document.getElementById("inicio");
const empezar = document.getElementById("empezar");
const contenedor = document.querySelector(".sobre-container");
const sobre = document.getElementById("sobre");
const carta = document.getElementById("carta");

// BOTÓN DE BIENVENIDA
empezar.addEventListener("click", function () {
  inicio.style.display = "none";
  contenedor.style.display = "block";
});

// ABRIR EL SOBRE
sobre.addEventListener("click", function () {
  sobre.style.transform = "scale(0.9)";
  sobre.style.transition = "0.5s";

  setTimeout(() => {
    contenedor.style.display = "none";
    carta.style.display = "block";

    // CORAZONES FLOTANTES
    for (let i = 0; i < 25; i++) {
      const corazon = document.createElement("span");

      corazon.classList.add("corazon-flotante");
      corazon.textContent = ["💕", "⭐", "🌙", "💕"][Math.floor(Math.random() * 4)];
      corazon.style.left = Math.random() * 100 + "vw";
      corazon.style.animationDelay = Math.random() * 4 + "s";

      document.body.appendChild(corazon);

      setTimeout(() => {
        corazon.remove();
      }, 7000);
    }
  }, 500);
});
