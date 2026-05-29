const header = document.querySelector(".site-header");
const revealItems = document.querySelectorAll(".reveal");
const filterButtons = document.querySelectorAll(".filter-button");
const productCards = document.querySelectorAll(".product-card");
const inquiryButtons = document.querySelectorAll(".inquiry-button");
const contactForm = document.querySelector(".contact-form");
const whatsappNumber = "919145933905";

document.documentElement.classList.add("js");

const buildWhatsAppUrl = (lines) => {
  const text = lines.filter(Boolean).join("\n");
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
};

const setHeaderState = () => {
  if (!header) return;
  header.dataset.elevated = window.scrollY > 12 ? "true" : "false";
};

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.14 }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    productCards.forEach((card) => {
      const shouldShow = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !shouldShow);
    });
  });
});

inquiryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const product = button.dataset.product;
    const whatsappUrl = buildWhatsAppUrl([
      "Hello Aurelle, I want to inquire about a luxury product.",
      `Product: ${product}`,
      "Please share availability, final price, and purchase details.",
    ]);

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(contactForm);
  const name = formData.get("name").trim();
  const product = formData.get("product").trim();
  const occasion = formData.get("occasion").trim();
  const status = contactForm.querySelector(".form-status");
  const whatsappUrl = buildWhatsAppUrl([
    "Hello Aurelle, I want styling or availability support.",
    `Name: ${name}`,
    `Product or category: ${product}`,
    occasion ? `Occasion: ${occasion}` : "",
  ]);

  status.innerHTML = `Your inquiry is ready. <a href="${whatsappUrl}" target="_blank" rel="noreferrer">Continue on WhatsApp</a>.`;
  contactForm.reset();
});
