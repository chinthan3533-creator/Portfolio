const revealElements = document.querySelectorAll(".reveal");
const stats = document.querySelectorAll(".stat");
const skillFilters = document.querySelectorAll(".skill-filter");
const skillCards = document.querySelectorAll(".skill-card");
const form = document.querySelector("form");
const formStatus = document.getElementById("formStatus");
const navLinks = document.querySelectorAll(".nav-link");
const trackedSections = [...document.querySelectorAll("section[id]")];

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  {
    threshold: 0.18,
  }
);

revealElements.forEach((element) => revealObserver.observe(element));

const animateStats = () => {
  stats.forEach((stat) => {
    const target = Number(stat.dataset.target);
    const duration = 1500;
    const start = performance.now();

    const updateValue = (time) => {
      const progress = Math.min((time - start) / duration, 1);
      stat.textContent = Math.floor(progress * target);

      if (progress < 1) {
        requestAnimationFrame(updateValue);
      } else {
        stat.textContent = target;
      }
    };

    requestAnimationFrame(updateValue);
  });
};

const statsObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateStats();
        observer.disconnect();
      }
    });
  },
  { threshold: 0.5 }
);

if (stats.length > 0) {
  statsObserver.observe(stats[0]);
}

const setActiveNavLink = (id) => {
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
  });
};

const updateActiveNavOnScroll = () => {
  const scrollPosition = window.scrollY + 140;

  let currentSectionId = trackedSections[0]?.id;

  trackedSections.forEach((section) => {
    if (scrollPosition >= section.offsetTop) {
      currentSectionId = section.id;
    }
  });

  if (currentSectionId) {
    setActiveNavLink(currentSectionId);
  }
};

window.addEventListener("scroll", updateActiveNavOnScroll, { passive: true });
window.addEventListener("load", updateActiveNavOnScroll);
updateActiveNavOnScroll();

skillFilters.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    skillFilters.forEach((item) => {
      item.classList.remove("bg-white", "text-slate-950");
      item.classList.add("border", "border-white/15", "bg-white/5", "text-white");
    });

    button.classList.add("bg-white", "text-slate-950");
    button.classList.remove("border", "border-white/15", "bg-white/5", "text-white");

    skillCards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.style.display = match ? "block" : "none";
    });
  });
});

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.textContent = "Thanks for reaching out. This demo form is ready to connect to EmailJS, Formspree, or a backend API.";
    form.reset();
  });
}
