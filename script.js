// Menu latéral
const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");
menuBtn.addEventListener("click", () => {
  menu.style.display = menu.style.display === "block" ? "none" : "block";
});

// Modal produits
const modal = document.getElementById("product-modal");
const modalTitle = document.getElementById("modal-title");
const modalGallery = document.getElementById("modal-gallery");
const closeBtn = document.querySelector(".close");

document.querySelectorAll(".product").forEach(product => {
  product.addEventListener("click", () => {
    const name = product.dataset.name;
    const gallery = product.querySelector(".gallery");

    modalTitle.textContent = name;
    modalGallery.innerHTML = "";

    if (gallery) {
      gallery.querySelectorAll("img").forEach(img => {
        const clone = img.cloneNode();
        modalGallery.appendChild(clone);
      });
    }

    modal.style.display = "flex";
  });
});
closeBtn.addEventListener("click", () => modal.style.display = "none");
window.addEventListener("click", (e) => { if (e.target === modal) modal.style.display = "none"; });

// Formulaire WhatsApp
const form = document.getElementById("order-form");
const whatsappBtn = document.getElementById("whatsapp-btn");
const WHATSAPP_NUMBER = "221779913729"; // <-- Mets ton numéro ici

form.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Commande enregistrée ! Paiement à la réception.");
});

whatsappBtn.addEventListener("click", (e) => {
  e.preventDefault();
  const name = form.name.value;
  const product = form.product.value;
  const quantity = form.quantity.value;
  const address = form.address.value;

  const message = `Bonjour, je veux commander : 
- Nom: ${name}
- Produit: ${product}
- Quantité: ${quantity}
- Adresse: ${address}`;

  const url = `https://wa.me/${779913729}?text=${encodeURIComponent(message)}`;
  window.open(`https://wa.me/${779913729}?text=${encodeURIComponent(message)}`, "_blank");
});