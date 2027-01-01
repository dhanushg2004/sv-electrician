
(() => {
  "use strict";

  const businessWhatsApp = "917989244812";

  // PRODUCT DATABASE
  const products = {
    "Wires & Cables": {
      category: "01 / ELECTRICAL",
      icon: "\u26A1",
      description: "Explore electrical wires and cables for residential, commercial and other electrical installation requirements.",
      features: [
        "Copper and electrical wiring options",
        "Different cable sizes and applications",
        "Suitable options for electrical installations",
        "Availability and brands confirmed on enquiry"
      ]
    },

    "Switches & Sockets": {
      category: "02 / FITTINGS",
      icon: "\u26A1",
      description: "Explore switches, sockets and modular electrical fittings for everyday home and business requirements.",
      features: [
        "Modular switches",
        "Electrical sockets",
        "Switch plates and accessories",
        "Different styles and configurations"
      ]
    },

    "LED Lights & Fixtures": {
      category: "03 / LIGHTING",
      icon: "\u26A1",
      description: "Explore LED lighting and fixtures for indoor, outdoor and decorative lighting requirements.",
      features: [
        "LED bulbs and panels",
        "Decorative lighting options",
        "Indoor and outdoor fixtures",
        "Different lighting styles"
      ]
    },

    "MCB & Protection Devices": {
      category: "04 / SAFETY",
      icon: "\u26A1",
      description: "Explore electrical protection devices and distribution accessories for electrical installations.",
      features: [
        "MCB protection devices",
        "Distribution boards",
        "Electrical protection accessories",
        "Specifications confirmed on enquiry"
      ]
    },

    "Inverter & UPS Products": {
      category: "05 / BACKUP POWER",
      icon: "\u26A1",
      description: "Explore inverter and UPS equipment for backup-power requirements at home and in business spaces.",
      features: [
        "Inverter equipment",
        "UPS systems",
        "Backup-power accessories",
        "Capacity and compatibility enquiries"
      ]
    },

    "Smart Home Devices": {
      category: "06 / SMART LIVING",
      icon: "\u26A1",
      description: "Explore smart switches and connected-home devices for convenient control of home electrical systems.",
      features: [
        "Smart switches",
        "Connected lighting controls",
        "Smart-home accessories",
        "Device compatibility enquiries"
      ]
    },

    "Installation Accessories": {
      category: "07 / INSTALLATION",
      icon: "\u26A1",
      description: "Explore accessories and materials used in electrical installation work.",
      features: [
        "Electrical conduits",
        "Junction boxes",
        "Installation fittings",
        "Other electrical installation materials"
      ]
    },

    "Electrical Accessories": {
      category: "08 / ELECTRICAL",
      icon: "\u26A1",
      description: "Explore additional electrical accessories and materials for different project requirements.",
      features: [
        "Electrical accessories",
        "Installation support materials",
        "Different product categories",
        "Availability confirmed on enquiry"
      ]
    }
  };

  // OFFICIAL BRAND REFERENCE DATABASE
  const productBrandReferences = {
    "Wires & Cables": [
      { name: "Polycab", url: "https://polycab.com/" },
      { name: "RR Kabel", url: "https://www.rrkabel.com/" },
      { name: "Finolex", url: "https://www.finolex.com/" }
    ],

    "Switches & Sockets": [
      { name: "Legrand", url: "https://www.legrand.co.in/" },
      { name: "Anchor by Panasonic", url: "https://lsin.panasonic.com/" },
      { name: "GM Modular", url: "https://www.gmmodular.com/" }
    ],

    "LED Lights & Fixtures": [
      { name: "Philips Lighting", url: "https://www.signify.com/en-in" },
      { name: "Crompton", url: "https://www.crompton.co.in/" },
      { name: "Bajaj Electricals", url: "https://www.bajajelectricals.com/" }
    ],

    "MCB & Protection Devices": [
      { name: "Schneider Electric", url: "https://www.se.com/in/en/" },
      { name: "Legrand", url: "https://www.legrand.co.in/" },
      { name: "Havells", url: "https://www.havells.com/" }
    ],

    "Inverter & UPS Products": [
      { name: "Luminous", url: "https://www.luminousindia.com/" },
      {
        name: "Luminous EVO S 1250",
        url: "https://www.luminousindia.com/home-inverters/evo-s-1250",
        price: "Official MRP: â‚¹9,750",
        priceNote: "Reference checked 24 December 2026"
      },
      { name: "Microtek", url: "https://www.microtek.in/" },
      { name: "V-Guard", url: "https://www.vguard.in/" }
    ],

    "Smart Home Devices": [
      { name: "Schneider Electric", url: "https://www.se.com/in/en/" },
      { name: "Legrand", url: "https://www.legrand.co.in/" },
      { name: "Anchor by Panasonic", url: "https://lsin.panasonic.com/" }
    ],

    "Installation Accessories": [
      { name: "Polycab", url: "https://polycab.com/" },
      { name: "Finolex", url: "https://www.finolex.com/" },
      { name: "Anchor by Panasonic", url: "https://lsin.panasonic.com/" }
    ],

    "Electrical Accessories": [
      { name: "Havells", url: "https://www.havells.com/" },
      { name: "GM Modular", url: "https://www.gmmodular.com/" },
      { name: "Legrand", url: "https://www.legrand.co.in/" }
    ]
  };
  // MOBILE NAVIGATION
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("#site-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const opened = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(opened));
      toggle.setAttribute("aria-label", opened ? "Close menu" : "Open menu");
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
      });
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
      }
    });
  }

  // COPYRIGHT YEAR
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  // PRODUCT POPUP
  const modal = document.querySelector("#product-modal");
  const title = document.querySelector("#modal-product-title");
  const category = document.querySelector("#modal-product-category");
  const description = document.querySelector("#modal-product-description");
  const icon = document.querySelector("#modal-product-icon");
  const features = document.querySelector("#modal-product-features");
  const brandItems = document.querySelector("#modal-product-items");
  const whatsapp = document.querySelector("#modal-product-whatsapp");

  let previousFocus = null;

  function closeProductModal() {
    if (!modal) return;

    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("product-modal-open");

    if (previousFocus) previousFocus.focus();
  }

  function openProductModal(productName, button) {
    if (!modal || !products[productName]) return;

    const product = products[productName];

    previousFocus = button;

    title.textContent = productName;
    category.textContent = product.category;
    description.textContent = product.description;
    icon.textContent = product.icon;

    // DISPLAY OFFICIAL BRAND REFERENCES
    if (brandItems) {
      brandItems.replaceChildren();

      const references = productBrandReferences[productName] || [];

      if (references.length === 0) {
        const empty = document.createElement("p");
        empty.textContent = "Brand references are currently unavailable.";
        brandItems.appendChild(empty);
      }

      references.forEach(brand => {
        const item = document.createElement("div");
        item.className = "modal-brand-item";

        const link = document.createElement("a");
        link.className = "modal-brand-link";
        link.textContent = brand.name;
        link.href = brand.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        item.appendChild(link);

        const price = document.createElement("p");
        price.className = "modal-brand-price";
        price.textContent = brand.price ||
          "Price not listed on official website.";

        item.appendChild(price);

        if (brand.priceNote) {
          const note = document.createElement("small");
          note.textContent = brand.priceNote;
          item.appendChild(note);
        }

        brandItems.appendChild(item);
      });
    }

    features.replaceChildren();

    product.features.forEach(feature => {
      const item = document.createElement("li");
      item.textContent = feature;
      features.appendChild(item);
    });

    const message =
      `Hello SV Electrician, I would like to enquire about ${productName}. Please share available brands, specifications and pricing.`;

    whatsapp.href =
      `https://wa.me/${businessWhatsApp}?text=${encodeURIComponent(message)}`;

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("product-modal-open");

    modal.querySelector(".product-modal-close")?.focus();
  }

  document.querySelectorAll("[data-product]").forEach(button => {
    button.addEventListener("click", () => {
      openProductModal(button.dataset.product, button);
    });
  });

  if (modal) {
    modal.querySelectorAll("[data-close-product]").forEach(button => {
      button.addEventListener("click", closeProductModal);
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && modal.classList.contains("active")) {
        closeProductModal();
      }
    });

    modal.querySelector(".product-modal-enquire")?.addEventListener("click", closeProductModal);
  }

  // SMART WHATSAPP CUSTOMER ENQUIRY FORM
  const form = document.querySelector("#quote-form");
  const status = document.querySelector("#form-status");
  const serviceSelect = document.querySelector("#customer-service");
  const productDetails = document.querySelector("#product-quote-details");

  // Show product fields only for product/material enquiries
  const updateProductFields = () => {
    if (!serviceSelect || !productDetails) return;

    const isProductEnquiry =
      serviceSelect.value === "Electrical materials / products";

    productDetails.hidden = !isProductEnquiry;
    productDetails.style.display = isProductEnquiry ? "block" : "none";
  };

  if (serviceSelect) {
    serviceSelect.addEventListener("change", updateProductFields);
    updateProductFields();
  }

  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();

      if (!form.reportValidity()) return;

      const data = new FormData(form);
      const isProductEnquiry =
        data.get("service") === "Electrical materials / products";

      const messageLines = [
        "Hello SV Electrician, I would like to make an enquiry.",
        "",
        "CUSTOMER DETAILS",
        `Name: ${data.get("name")}`,
        `Phone: ${data.get("phone")}`,
        `Requirement: ${data.get("service")}`,
        `Area: ${data.get("area") || "Not specified"}`
      ];

      if (isProductEnquiry) {
        messageLines.push(
          "",
          "PRODUCT REQUIREMENTS",
          `Preferred brand: ${data.get("brand") || "Any suitable brand"}`,
          `Product / specification: ${data.get("specification") || "Not specified"}`,
          `Quantity required: ${data.get("quantity") || "Not specified"}`
        );
      }

      messageLines.push(
        "",
        "ADDITIONAL DETAILS",
        `${data.get("message")}`
      );

      const message = messageLines.join("\n");

      if (status) {
        status.textContent =
          "WhatsApp is opening. Please review your enquiry and press Send.";
      }

      window.open(
        `https://wa.me/${businessWhatsApp}?text=${encodeURIComponent(message)}`,
        "_blank",
        "noopener,noreferrer"
      );
    });
  }
  // AUTOMATIC HERO IMAGE SLIDER
  const heroImage = document.querySelector(".hero-image img");

  const slides = [
    "assets/hero-bg-1.png",
    "assets/hero-bg-2.png",
    "assets/hero-bg-3.png",
    "assets/hero-bg-4.png"
  ];

  if (heroImage) {
    let currentSlide = 0;


    window.setInterval(() => {
      const nextSlide = (currentSlide + 1) % slides.length;
      const testImage = new Image();

      testImage.onload = () => {
        heroImage.classList.add("slide-fade");
        heroImage.src = slides[nextSlide];
        currentSlide = nextSlide;

        window.setTimeout(() => {
          heroImage.classList.remove("slide-fade");
        }, 500);
      };

      testImage.src = slides[nextSlide];
    }, 5500);
  }

  // OPTIMIZED 3D CARD INTERACTION
  const cards = document.querySelectorAll(
    ".service-card, .product-card, .why-v2-card"
  );

  cards.forEach(card => {
    let frameId = 0;
    let pointerX = 0;
    let pointerY = 0;

    card.addEventListener("pointermove", event => {
      if (event.pointerType !== "mouse") return;

      pointerX = event.clientX;
      pointerY = event.clientY;

      if (frameId) return;

      frameId = requestAnimationFrame(() => {
        frameId = 0;

        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        const x = (pointerX - rect.left) / rect.width;
        const y = (pointerY - rect.top) / rect.height;

        card.style.transform =
          `perspective(900px) rotateX(${(0.5-y)*7}deg) rotateY(${(x-0.5)*7}deg) translateY(-4px)`;
      });
    });

    card.addEventListener("pointerleave", () => {
      if (frameId) cancelAnimationFrame(frameId);
      frameId = 0;
      card.style.transform = "";
    });
  });

  // SCROLL REVEAL
  const revealItems = document.querySelectorAll(`
    .section-head,
    .about-v2-photo,
    .about-v2-content,
    .service-card,
    .product-v2-card,
    .why-v2-card,
    .gallery-v2-card,
    .feedback-v2-content,
    .feedback-v2-visual,
    .contact-v2-info,
    .contact-v2-form
  `);

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("sv-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach(item => {
      item.classList.add("sv-reveal");
      observer.observe(item);
    });
  } else {
    revealItems.forEach(item => item.classList.add("sv-visible"));
  }

})();

/* PRODUCT CATALOGUE SEARCH AND FILTERS */
(() => {
  const search = document.querySelector("#product-search");
  const clearButton = document.createElement("button");
  clearButton.type = "button";
  clearButton.className = "product-search-clear";
  clearButton.textContent = "\u00d7";
  clearButton.setAttribute("aria-label", "Clear product search");
  clearButton.hidden = true;
  search.parentElement.appendChild(clearButton);

  const filters = document.querySelectorAll(".product-filter");
  const cards = document.querySelectorAll(".product-v2-card");
  const count = document.querySelector("#product-result-count");
  const grid = document.querySelector(".product-grid");

  if (!search || !cards.length || !grid) return;

  let activeCategory = "all";

  const emptyMessage = document.createElement("p");
  emptyMessage.className = "product-empty-state";
  emptyMessage.textContent =
    "No matching products found. Try another search or category.";
  emptyMessage.setAttribute("role", "status");
  emptyMessage.hidden = true;

  grid.insertAdjacentElement("afterend", emptyMessage);

  function filterProducts() {
    const query = search.value.trim().toLowerCase();
    clearButton.hidden = !search.value;

    let visible = 0;

    cards.forEach(card => {
      const text = card.textContent.toLowerCase();
      const category =
        (card.dataset.category || "electrical").toLowerCase();

      const matchesSearch = text.includes(query);
      const matchesCategory =
        activeCategory === "all" || category === activeCategory;

      const show = matchesSearch && matchesCategory;

      card.classList.toggle("product-hidden", !show);

      if (show) visible++;
    });

    if (count) {
      count.textContent =
        `Showing ${visible} of ${cards.length} products`;
    }

    emptyMessage.hidden = visible !== 0;

    filters.forEach(button => {
      const selected = button.dataset.filter === activeCategory;
      button.classList.toggle("active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
  }

  search.addEventListener("input", filterProducts);

  clearButton.addEventListener("click", () => {
    search.value = "";
    filterProducts();
    search.focus();
  });


  filters.forEach(button => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.filter || "all";
      filterProducts();
    });
  });

  filterProducts();
})();


/* SV PREMIUM MOTION UPGRADE V1 */
(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hero = document.querySelector(".hero-image");
  const cards = document.querySelectorAll(".service-card");
  const items = document.querySelectorAll(".section-head, .service-card, .product-v2-card, .about-v2-layout");

  if (hero) hero.classList.add("sv-electric-motion");

  if (!reduce && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("sv-visible");
          observer.unobserve(entry.target);
        }
      });
    }, {threshold: 0.12});
    items.forEach(item => {
      item.classList.add("sv-reveal");
      observer.observe(item);
    });
  } else {
    items.forEach(item => item.classList.add("sv-visible"));
  }

  if (!reduce && matchMedia("(hover:hover) and (pointer:fine)").matches) {
    cards.forEach(card => {
      card.addEventListener("pointermove", event => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--sv-rotate-x", `${(0.5-(event.clientY-r.top)/r.height)*6}deg`);
        card.style.setProperty("--sv-rotate-y", `${((event.clientX-r.left)/r.width-0.5)*6}deg`);
      });
      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--sv-rotate-x", "0deg");
        card.style.setProperty("--sv-rotate-y", "0deg");
      });
    });
  }
})();
