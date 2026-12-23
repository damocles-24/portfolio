document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const navbar = document.getElementById("mainNav");
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = themeToggle?.querySelector("i");
  const navLinks = document.querySelectorAll(".nav-link");
  const navbarCollapse = document.getElementById("navbarMenu");
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const currentYear = document.getElementById("currentYear");
  const typingText = document.getElementById("typingText");
  const backToTop = document.getElementById("backToTop");

  /* AOS animations */
  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 800,
      once: true,
      offset: 80
    });
  }

  /* Current year */
  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  /* Theme preference */
  const savedTheme = localStorage.getItem("portfolio-theme");

  if (savedTheme === "light") {
    body.classList.add("light-mode");

    if (themeIcon) {
      themeIcon.className = "fa-solid fa-sun";
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      body.classList.toggle("light-mode");

      const isLight = body.classList.contains("light-mode");

      if (themeIcon) {
        themeIcon.className = isLight
          ? "fa-solid fa-sun"
          : "fa-solid fa-moon";
      }

      themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark mode" : "Switch to light mode"
      );

      localStorage.setItem(
        "portfolio-theme",
        isLight ? "light" : "dark"
      );
    });
  }

  /* Navbar appearance on scroll */
  const updateNavbar = () => {
    if (navbar) {
      navbar.classList.toggle("scrolled", window.scrollY > 20);
    }
  };

  window.addEventListener("scroll", updateNavbar, {
    passive: true
  });

  updateNavbar();

  /* Close mobile menu after clicking a link */
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (
        navbarCollapse &&
        navbarCollapse.classList.contains("show") &&
        typeof bootstrap !== "undefined"
      ) {
        bootstrap.Collapse
          .getOrCreateInstance(navbarCollapse)
          .hide();
      }
    });
  });

  /* Fixed back-to-top button */
const updateBackToTop = () => {
  if (!backToTop) {
    return;
  }

  const shouldShow = window.scrollY > 450;

  backToTop.classList.toggle("show", shouldShow);
};

window.addEventListener("scroll", updateBackToTop, {
  passive: true
});

if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

updateBackToTop();

  /* Highlight active navigation link */
  const sections = document.querySelectorAll("main section[id]");

  const setActiveLink = () => {
    let currentSection = "home";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 140;

      if (window.scrollY >= sectionTop) {
        currentSection = section.id;
      }
    });

    navLinks.forEach((link) => {
      const isActive =
        link.getAttribute("href") === `#${currentSection}`;

      link.classList.toggle("active", isActive);

      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  window.addEventListener("scroll", setActiveLink, {
    passive: true
  });

  setActiveLink();

  /* Typing animation */
  const words = [
    "responsive interfaces",
    "custom PHP systems",
    "database-driven applications",
    "practical business solutions"
  ];

  let wordIndex = 0;
  let characterIndex = 0;
  let deleting = false;

  const type = () => {
    if (!typingText) {
      return;
    }

    const currentWord = words[wordIndex];

    if (!deleting) {
      characterIndex += 1;
      typingText.textContent =
        currentWord.slice(0, characterIndex);

      if (characterIndex === currentWord.length) {
        deleting = true;
        window.setTimeout(type, 1300);
        return;
      }
    } else {
      characterIndex -= 1;
      typingText.textContent =
        currentWord.slice(0, characterIndex);

      if (characterIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }
    }

    window.setTimeout(type, deleting ? 45 : 85);
  };

  type();

  /* Contact form validation */
  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const nameField = document.getElementById("name");
      const emailField = document.getElementById("email");
      const subjectField = document.getElementById("subject");
      const messageField = document.getElementById("message");

      const fields = [
        nameField,
        emailField,
        subjectField,
        messageField
      ];

      const missingField = fields.find(
        (field) => !field || !field.value.trim()
      );

      if (missingField) {
        formStatus.textContent =
          "Please complete all fields before sending.";

        formStatus.className =
          "form-status error mt-3 mb-0";

        missingField?.focus();
        return;
      }

      const email = emailField.value.trim();
      const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(email)) {
        formStatus.textContent =
          "Please enter a valid email address.";

        formStatus.className =
          "form-status error mt-3 mb-0";

        emailField.focus();
        return;
      }

      if (nameField.value.trim().length < 2) {
        formStatus.textContent =
          "Please enter a valid name.";

        formStatus.className =
          "form-status error mt-3 mb-0";

        nameField.focus();
        return;
      }

      if (messageField.value.trim().length < 10) {
        formStatus.textContent =
          "Your message must contain at least 10 characters.";

        formStatus.className =
          "form-status error mt-3 mb-0";

        messageField.focus();
        return;
      }

      formStatus.textContent =
        "Your information is complete and valid.";

      formStatus.className =
        "form-status success mt-3 mb-0";
    });

    contactForm.addEventListener("input", () => {
      formStatus.textContent = "";
      formStatus.className = "form-status mt-3 mb-0";
    });
  }
});