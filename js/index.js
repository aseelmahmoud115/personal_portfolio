// ============================================
// 1. Dark/Light Mode with Local Storage
// ============================================
var themeToggle = document.getElementById("theme-toggle-button");
var htmlElement = document.documentElement;

// Check saved theme
var savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  htmlElement.classList.add("dark");
  themeToggle?.setAttribute("aria-pressed", "true");
} else if (savedTheme === "light") {
  htmlElement.classList.remove("dark");
  themeToggle?.setAttribute("aria-pressed", "false");
}

// Toggle function
function toggleTheme() {
  if (htmlElement.classList.contains("dark")) {
    htmlElement.classList.remove("dark");
    localStorage.setItem("theme", "light");
    themeToggle?.setAttribute("aria-pressed", "false");
  } else {
    htmlElement.classList.add("dark");
    localStorage.setItem("theme", "dark");
    themeToggle?.setAttribute("aria-pressed", "true");
  }
}

themeToggle?.addEventListener("click", toggleTheme);

// ============================================
// 2. Active Link Based on Scroll Position
// ============================================
var sections = document.querySelectorAll("section[id]");
var navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

function updateActiveLink() {
  var current = "";
  var scrollPosition = window.scrollY + 150;

  sections.forEach((section) => {
    var sectionTop = section.offsetTop;
    var sectionBottom = sectionTop + section.offsetHeight;

    if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    var href = link.getAttribute("href").substring(1);
    if (href === current) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", updateActiveLink);
window.addEventListener("load", updateActiveLink);

// Smooth scroll for nav links
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    var targetId = link.getAttribute("href").substring(1);
    var targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// ============================================
// 3. Portfolio Tabs/Filters
// ============================================
var filterButtons = document.querySelectorAll(".portfolio-filter");
var portfolioItems = document.querySelectorAll(".portfolio-item");

function filterPortfolio(category) {
  portfolioItems.forEach((item) => {
    if (category === "all" || item.getAttribute("data-category") === category) {
      item.style.display = "block";
      setTimeout(() => {
        item.style.opacity = "1";
        item.style.transform = "scale(1)";
      }, 10);
    } else {
      item.style.opacity = "0";
      item.style.transform = "scale(0.8)";
      setTimeout(() => {
        item.style.display = "none";
      }, 300);
    }
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Update active button styling
    filterButtons.forEach((btn) => {
      btn.classList.remove(
        "active",
        "bg-linear-to-r",
        "from-primary",
        "to-secondary",
        "text-white",
      );
      btn.classList.add(
        "bg-white",
        "dark:bg-slate-800",
        "text-slate-600",
        "dark:text-slate-300",
      );
    });
    button.classList.remove(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",
    );
    button.classList.add(
      "active",
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
    );

    var category = button.getAttribute("data-filter");
    filterPortfolio(category);
  });
});

// ============================================
// 4. Testimonials Carousel
// ============================================
document.addEventListener("DOMContentLoaded", () => {
  var carousel = document.getElementById("testimonials-carousel");
  var cards = document.querySelectorAll(".testimonial-card");
  var indicators = document.querySelectorAll(".carousel-indicator");

  var currentIndex = 0;
  var maxIndex = indicators.length - 1;

  function updateCarousel() {
    if (!cards.length || !carousel) return;

    var cardWidth = cards[0].getBoundingClientRect().width;
    var offset = currentIndex * cardWidth;
    carousel.style.transform = `translateX(${offset}px)`;

    indicators.forEach((indicator, idx) => {
      if (idx === currentIndex) {
        indicator.classList.add("bg-accent", "scale-110");
        indicator.classList.remove("bg-slate-400", "dark:bg-slate-600");
        indicator.setAttribute("aria-selected", "true");
      } else {
        indicator.classList.remove("bg-accent", "scale-110");
        indicator.classList.add("bg-slate-400");
        if (indicator.classList.contains("dark:bg-slate-600") === false) {
          indicator.classList.add("dark:bg-slate-600");
        }
        indicator.setAttribute("aria-selected", "false");
      }
    });
  }

  indicators.forEach((indicator) => {
    indicator.addEventListener("click", () => {
      currentIndex = parseInt(indicator.getAttribute("data-index"));
      updateCarousel();
    });
  });

  var nextBtn = document.getElementById("next-testimonial");
  var prevBtn = document.getElementById("prev-testimonial");

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      if (currentIndex < maxIndex) {
        currentIndex++;
      } else {
        currentIndex = 0;
      }
      updateCarousel();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      if (currentIndex > 0) {
        currentIndex--;
      } else {
        currentIndex = maxIndex;
      }
      updateCarousel();
    });
  }

  var resizeTimeout;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      updateCarousel();
    }, 100);
  });

  updateCarousel();
});

// ============================================
// 5. Scroll to Top Button
// ============================================
var scrollTopBtn = document.getElementById("scroll-to-top");

window.addEventListener("scroll", () => {
  if (window.scrollY > 500) {
    scrollTopBtn?.classList.remove("opacity-0", "invisible");
    scrollTopBtn?.classList.add("opacity-100", "visible");
  } else {
    scrollTopBtn?.classList.add("opacity-0", "invisible");
    scrollTopBtn?.classList.remove("opacity-100", "visible");
  }
});

scrollTopBtn?.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// ============================================
// 6. Settings Sidebar (Colors & Fonts)
// ============================================
var settingsToggle = document.getElementById("settings-toggle");
var settingsSidebar = document.getElementById("settings-sidebar");
var closeSettings = document.getElementById("close-settings");

function openSidebar() {
  settingsSidebar?.classList.remove("translate-x-full");
  settingsSidebar?.classList.add("translate-x-0");
  settingsToggle?.setAttribute("aria-expanded", "true");
  settingsSidebar?.setAttribute("aria-hidden", "false");
}

function closeSidebarFunc() {
  settingsSidebar?.classList.add("translate-x-full");
  settingsSidebar?.classList.remove("translate-x-0");
  settingsToggle?.setAttribute("aria-expanded", "false");
  settingsSidebar?.setAttribute("aria-hidden", "true");
}

settingsToggle?.addEventListener("click", openSidebar);
closeSettings?.addEventListener("click", closeSidebarFunc);

// Close sidebar when clicking outside
document.addEventListener("click", (e) => {
  if (
    settingsSidebar &&
    !settingsSidebar.contains(e.target) &&
    !settingsToggle?.contains(e.target) &&
    !settingsSidebar.classList.contains("translate-x-full")
  ) {
    closeSidebarFunc();
  }
});

// === Font Changer ===
var fontOptions = document.querySelectorAll(".font-option");

function setActiveFont(selectedBtn) {
  fontOptions.forEach((btn) => {
    btn.classList.remove("active");
    btn.setAttribute("aria-checked", "false");
  });
  selectedBtn.classList.add("active");
  selectedBtn.setAttribute("aria-checked", "true");

  var font = selectedBtn.getAttribute("data-font");
  document.body.classList.remove(
    "font-alexandria",
    "font-tajawal",
    "font-cairo",
  );
  document.body.classList.add(`font-${font}`);
  localStorage.setItem("preferred-font", font);
}

// Load saved font
var savedFont = localStorage.getItem("preferred-font");
if (savedFont) {
  document.body.classList.add(`font-${savedFont}`);
  fontOptions.forEach((btn) => {
    if (btn.getAttribute("data-font") === savedFont) {
      btn.classList.add("active");
      btn.setAttribute("aria-checked", "true");
    }
  });
} else {
  // Default font is tajawal
  document.body.classList.add("font-tajawal");
  var tajawalBtn = document.querySelector('.font-option[data-font="tajawal"]');
  if (tajawalBtn) {
    tajawalBtn.classList.add("active");
    tajawalBtn.setAttribute("aria-checked", "true");
  }
}

fontOptions.forEach((btn) => {
  btn.addEventListener("click", () => setActiveFont(btn));
});

// === Color Theme Changer ===
var colors = [
  { primary: "#6366f1", secondary: "#4f46e5", accent: "#818cf8" },
  { primary: "#ec4899", secondary: "#db2777", accent: "#f472b6" },
  { primary: "#10b981", secondary: "#059669", accent: "#34d399" },
  { primary: "#3b82f6", secondary: "#2563eb", accent: "#60a5fa" },
  { primary: "#ef4444", secondary: "#dc2626", accent: "#f87171" },
  { primary: "#f59e0b", secondary: "#d97706", accent: "#fbbf24" },
];

var colorsGrid = document.getElementById("theme-colors-grid");

function applyColorTheme(theme) {
  document.documentElement.style.setProperty("--color-primary", theme.primary);
  document.documentElement.style.setProperty(
    "--color-secondary",
    theme.secondary,
  );
  document.documentElement.style.setProperty("--color-accent", theme.accent);
}

if (colorsGrid) {
  colorsGrid.innerHTML = "";

  colors.forEach((theme) => {
    var colorBtn = document.createElement("button");

    colorBtn.className =
      "w-10 h-10 rounded-full border-2 border-slate-300 dark:border-slate-700 focus:outline-none transition-transform hover:scale-110";

    colorBtn.style.backgroundColor = theme.primary;
    colorBtn.setAttribute("aria-label", `تغيير اللون إلى ${theme.primary}`);

    colorBtn.addEventListener("click", () => {
      applyColorTheme(theme);
      localStorage.setItem("color-theme", JSON.stringify(theme));
    });

    colorsGrid.appendChild(colorBtn);
  });
}
// Load saved color theme
var savedColorTheme = localStorage.getItem("color-theme");
if (savedColorTheme) {
  try {
    var theme = JSON.parse(savedColorTheme);
    applyColorTheme(theme);
  } catch (e) {
    console.error("Error loading color theme:", e);
  }
}

// Reset settings
var resetBtn = document.getElementById("reset-settings");
resetBtn?.addEventListener("click", () => {
  // Reset font
  document.body.classList.remove("font-alexandria", "font-cairo");
  document.body.classList.add("font-tajawal");
  localStorage.removeItem("preferred-font");
  fontOptions.forEach((btn) => {
    btn.classList.remove("active");
    btn.setAttribute("aria-checked", "false");
    if (btn.getAttribute("data-font") === "tajawal") {
      btn.classList.add("active");
      btn.setAttribute("aria-checked", "true");
    }
  });

  // Reset colors
  document.documentElement.style.removeProperty("--color-primary");
  document.documentElement.style.removeProperty("--color-secondary");
  document.documentElement.style.removeProperty("--color-accent");
  localStorage.removeItem("color-theme");

  // Reset theme (dark/light)
  var savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    htmlElement.classList.add("dark");
  } else if (savedTheme === "light") {
    htmlElement.classList.remove("dark");
  } else {
    if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      htmlElement.classList.add("dark");
    } else {
      htmlElement.classList.remove("dark");
    }
  }
  closeSidebarFunc();
});

// ============================================
// 7. Custom Select Dropdowns
// ============================================
document.querySelectorAll(".custom-select").forEach((select) => {
  var optionsDiv = select.nextElementSibling;
  var selectedSpan = select.querySelector(".selected-text");
  var chevron = select.querySelector(".fa-chevron-down");

  select.addEventListener("click", (e) => {
    e.stopPropagation();
    document.querySelectorAll(".custom-options").forEach((opt) => {
      if (opt !== optionsDiv) {
        opt.classList.add("hidden");
        var otherSelect = opt.previousElementSibling;
        var otherChevron = otherSelect?.querySelector(".fa-chevron-down");
        otherChevron?.classList.remove("rotate-180");
      }
    });
    optionsDiv?.classList.toggle("hidden");
    chevron?.classList.toggle("rotate-180");
  });

  var options = optionsDiv?.querySelectorAll(".custom-option");
  options?.forEach((option) => {
    option.addEventListener("click", () => {
      var value = option.getAttribute("data-value");
      var text = option.textContent.trim();

      selectedSpan.textContent = text;
      selectedSpan.classList.remove("text-slate-500", "dark:text-slate-400");
      selectedSpan.classList.add("text-slate-800", "dark:text-white");

      select.setAttribute("data-value", value);
      optionsDiv.classList.add("hidden");
      chevron?.classList.remove("rotate-180");

      var wrapper = select.closest(".custom-select-wrapper");
      if (wrapper) {
        toggleValidationError(wrapper, false);
      }
    });
  });
});

document.addEventListener("click", () => {
  document.querySelectorAll(".custom-options").forEach((opt) => {
    opt.classList.add("hidden");
    var parentSelect = opt.previousElementSibling;
    var chevron = parentSelect?.querySelector(".fa-chevron-down");
    chevron?.classList.remove("rotate-180");
  });
});

function toggleValidationError(inputElement, isError) {
  var parent = inputElement.parentElement;
  if (!parent) return;

  var errorMsg = parent.querySelector(".error-msg");

  if (isError) {
    if (errorMsg) errorMsg.classList.remove("hidden");

    if (inputElement.classList.contains("custom-select-wrapper")) {
      var selectBox = inputElement.querySelector(".custom-select");
      if (selectBox) selectBox.classList.add("border-red-500");
    } else {
      inputElement.classList.add("border-red-500");
    }
  } else {
    if (errorMsg) errorMsg.classList.add("hidden");

    if (inputElement.classList.contains("custom-select-wrapper")) {
      var selectBox = inputElement.querySelector(".custom-select");
      if (selectBox) selectBox.classList.remove("border-red-500");
    } else {
      inputElement.classList.remove("border-red-500");
    }
  }
}

var contactForm = document.querySelector('form[aria-label="نموذج التواصل"]');
var isFirstEmptySubmit = true;

if (contactForm) {
  contactForm.querySelectorAll("input, textarea").forEach((input) => {
    input.addEventListener("input", () => {
      if (input.value.trim() !== "") {
        toggleValidationError(input, false);
      }
    });
  });

  contactForm.addEventListener("submit", (e) => {
    var fullName = document.getElementById("full-name");
    var email = document.getElementById("email");
    var phone = document.getElementById("phone");
    var projectDetails = document.getElementById("project-details");

    var fullNameVal = fullName ? fullName.value.trim() : "";
    var emailVal = email ? email.value.trim() : "";
    var phoneVal = phone ? phone.value.trim() : "";
    var projectDetailsVal = projectDetails ? projectDetails.value.trim() : "";

    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var phoneRegex = /^(\+201|01|00201)[0-2,5]{1}[0-9]{8}$/;

    if (
      isFirstEmptySubmit &&
      fullNameVal === "" &&
      emailVal === "" &&
      phoneVal === "" &&
      projectDetailsVal === ""
    ) {
      e.preventDefault();

      if (fullName) toggleValidationError(fullName, true);
      if (projectDetails) toggleValidationError(projectDetails, true);

      if (email) {
        var emailErrorMsg = email.parentElement.querySelector(".error-msg");
        if (email) toggleValidationError(email, true);
        email.classList.remove("border-red-500");

        email.reportValidity();
      }

      isFirstEmptySubmit = false;
      return;
    }

    if (fullNameVal === "") {
      e.preventDefault();
      toggleValidationError(fullName, true);
      fullName.focus();
      return;
    } else {
      toggleValidationError(fullName, false);
    }

    if (emailVal === "" || !emailRegex.test(emailVal)) {
      e.preventDefault();
      // إخفاء التنسيق الأحمر عن البريد للاعتماد الكلي على المنبثقة
      var emailErrorMsg = email.parentElement.querySelector(".error-msg");
      if (emailErrorMsg) emailErrorMsg.classList.add("hidden");
      email.classList.remove("border-red-500");

      email.reportValidity();
      email.focus();
      return;
    }

    var cleanPhone = phoneVal.replace(/[\s-+]/g, "");
    if (phoneVal === "" || !phoneRegex.test(cleanPhone)) {
      e.preventDefault();
      toggleValidationError(phone, true);
      phone.focus();
      return;
    } else {
      toggleValidationError(phone, false);
    }

    if (projectDetailsVal === "" || projectDetailsVal.length < 4) {
      e.preventDefault();
      toggleValidationError(projectDetails, true);
      projectDetails.focus();
      return;
    } else {
      toggleValidationError(projectDetails, false);
    }
    e.preventDefault();
    isFirstEmptySubmit = true;
    showSuccessModal();
  });
}

function showSuccessModal() {
  var modal = document.getElementById("successModal");
  if (!modal) return;

  modal.classList.add("active");
  if (contactForm) contactForm.reset();

  document.querySelectorAll(".custom-select").forEach((select) => {
    select.removeAttribute("data-value");
    var textSpan = select.querySelector(".selected-text");
    if (select.getAttribute("data-name") === "project-type") {
      textSpan.textContent = "اختر نوع المشروع";
    } else {
      textSpan.textContent = "اختر الميزانية";
    }
    textSpan.classList.add("text-slate-500", "dark:text-slate-400");
    textSpan.classList.remove("text-slate-800", "dark:text-white");
  });

  setTimeout(() => {
    hideSuccessModal();
  }, 3000);
}

function hideSuccessModal() {
  var modal = document.getElementById("successModal");
  if (modal) {
    modal.classList.remove("active");
  }
}

var closeBtn = document.getElementById("closeModalBtn");
if (closeBtn) {
  closeBtn.addEventListener("click", hideSuccessModal);
}

var modalOverlay = document.getElementById("successModal");
if (modalOverlay) {
  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) {
      hideSuccessModal();
    }
  });
}

// ============================================
// 8. Mobile Menu Toggle
// ============================================
var mobileMenuBtn = document.createElement("button");
mobileMenuBtn.className =
  "mobile-menu-btn md:hidden text-2xl text-slate-700 dark:text-slate-300 transition-colors";
mobileMenuBtn.setAttribute("aria-label", "القائمة");
mobileMenuBtn.setAttribute("aria-expanded", "false");
mobileMenuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';

var navContainer = document.querySelector(".nav-links");
var headerDiv = document.querySelector("#header .container");

// Insert mobile menu button
if (headerDiv && !document.querySelector(".mobile-menu-btn")) {
  headerDiv.appendChild(mobileMenuBtn);
}

var menuOpen = false;
mobileMenuBtn.addEventListener("click", () => {
  menuOpen = !menuOpen;
  navContainer?.classList.toggle("active");
  mobileMenuBtn.setAttribute("aria-expanded", menuOpen);
  mobileMenuBtn.innerHTML = menuOpen
    ? '<i class="fa-solid fa-bars"></i>'
    : '<i class="fa-solid fa-bars"></i>';
});

// Close mobile menu when clicking a link
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    menuOpen = false;
    navContainer?.classList.remove("active");
    mobileMenuBtn.setAttribute("aria-expanded", "false");
    mobileMenuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
  });
});

console.log("All features loaded successfully!");
