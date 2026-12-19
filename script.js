const pila = document.getElementById("pila");
const pista = document.getElementById("pista");
const botones = pila.querySelectorAll(".boton");

let abierta = false;

function actualizar(valor) {
  abierta = valor;
  pila.classList.toggle("abierta", abierta);
  pila.setAttribute("aria-expanded", String(abierta));
  pista.textContent = abierta ? "Volver a apilar" : "Toca para abrir";
  pista.classList.toggle("sin-animar", abierta);
  // Cerrada: los enlaces no se pueden tocar ni enfocar con teclado
  botones.forEach((b) => b.setAttribute("tabindex", abierta ? "0" : "-1"));
}

// Tocar la pila la abre; ya abierta, los botones funcionan normal.
pila.addEventListener("click", (e) => {
  if (!abierta) {
    e.preventDefault();
    actualizar(true);
    return;
  }
  // Es una muestra: los enlaces con href="#" no hacen nada.
  const enlace = e.target.closest("a");
  if (enlace && enlace.getAttribute("href") === "#") e.preventDefault();
});

pista.addEventListener("click", () => actualizar(!abierta));

actualizar(false);
