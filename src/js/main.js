// ==========================
// 🛒 CARRITO DE COMPRAS
// ==========================
document.addEventListener("DOMContentLoaded", () => {
  const cartCounter = document.getElementById("cart-counter");

  // Recuperar el contador guardado (si existe)
  let cartCount = localStorage.getItem("cartCount");
  if (cartCount && cartCounter) {
    cartCounter.textContent = cartCount;
  }

  // Escuchar clicks en botones "Comprar"
  document.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON" && e.target.textContent.toLowerCase().includes("comprar")) {
      cartCount = parseInt(cartCount || 0) + 1;
      localStorage.setItem("cartCount", cartCount);
      if (cartCounter) {
        cartCounter.textContent = cartCount;

        // Pequeña animación de pulso
        cartCounter.classList.add("scale-125");
        setTimeout(() => cartCounter.classList.remove("scale-125"), 150);
      }
    }
  });
});

// ==========================
// 📱 MENÚ RESPONSIVE
// ==========================
document.addEventListener("DOMContentLoaded", () => {
  const menuCheckbox = document.getElementById("menuresponsive");
  const menuLinks = document.querySelectorAll("nav a");

  // Cierra el menú cuando haces clic en un enlace
  if (menuCheckbox && menuLinks.length > 0) {
    menuLinks.forEach(link => {
      link.addEventListener("click", () => {
        menuCheckbox.checked = false;
      });
    });
  }
});
