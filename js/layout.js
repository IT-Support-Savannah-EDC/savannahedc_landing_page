/**
 * Savannah EDC - Unified Layout, Ambient Canvas, Theme Sync & Navigation Engine
 * Brand Palette: Substation Navy (#0A1931), Grid Blue (#004DC2), Energized Green (#5DB922)
 */

const SITE_NAVIGATION = [
  {
    label: "Home",
    href: "index.html",
  },
  {
    label: "About Us",
    children: [
      { label: "Who We Are", href: "who-we-are.html" },
      { label: "Our Directors", href: "directors.html" },
      { label: "Our Management Team", href: "management-team.html" },
      { label: "Our Offices", href: "our-offices.html" }
    ],
  },
  {
    label: "Customer Experience",
    children: [
      { label: "E-Payment Channels", href: "e-payment-channels.html" },
      { label: "Get a Meter", href: "get-a-meter.html" },
      { label: "Customer Data (KYC)", href: "customer-data.html" },
      { label: "Log a Complaint", href: "log-a-complaint.html" },
      { label: "Tariff Bands & Rates", href: "tariff-bands.html" },
    ],
  },
  {
    label: "Contact Us",
    href: "contact-us.html",
  }
];

function getCurrentPage() {
  const path = window.location.pathname.split("/").pop();
  return path === "" ? "index.html" : path;
}

function isLinkActive(item, currentPage) {
  if (item.href && item.href === currentPage) return true;
  if (item.children) {
    return item.children.some((child) => child.href === currentPage);
  }
  return false;
}

function injectAmbientBackground() {
  if (document.getElementById("sedc-ambient-bg")) return;

  const bg = document.createElement("div");
  bg.id = "sedc-ambient-bg";
  bg.setAttribute("aria-hidden", "true");
  bg.className = "pointer-events-none fixed inset-0 -z-10 overflow-hidden sedc-grid-bg";

  bg.innerHTML = `
    <!-- Gentle top wash (calm in both light & dark mode) -->
    <div class="absolute inset-x-0 top-0 h-[420px] bg-gradient-to-b from-emerald-500/[0.04] via-blue-500/[0.02] to-transparent dark:from-emerald-400/[0.04] dark:via-blue-500/[0.03] dark:to-transparent"></div>

    <!-- Subtle Energy Streaks aligned to 48px grid rows/columns -->
    <span class="sedc-pulse-h" style="top: 144px; animation-delay: 0s;"></span>
    <span class="sedc-pulse-h" style="top: 336px; animation-delay: 5.5s;"></span>
    <span class="sedc-pulse-v" style="left: 240px; animation-delay: 2s;"></span>
    <span class="sedc-pulse-v" style="right: 288px; animation-delay: 7.5s;"></span>
  `;

  document.body.prepend(bg);
}

/**
 * Syncs Dark/Light theme toggle button icons with current html.dark state and theme.js
 */
function syncThemeIcons() {
  const isDark = document.documentElement.classList.contains("dark");
  document.querySelectorAll("[data-theme-sun]").forEach((el) => {
    el.classList.toggle("hidden", !isDark);
  });
  document.querySelectorAll("[data-theme-moon]").forEach((el) => {
    el.classList.toggle("hidden", isDark);
  });
}

function handleThemeToggle() {
  if (typeof window.toggleTheme === "function") {
    window.toggleTheme();
  } else {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch (_) { }
  }
  syncThemeIcons();
}

function renderHeader() {
  const currentPage = getCurrentPage();

  const desktopLinksHTML = SITE_NAVIGATION.map((item) => {
    const active = isLinkActive(item, currentPage);
    const activeClasses = active
      ? "text-[#004DC2] dark:text-[#5DB922] bg-[#004DC2]/[0.06] dark:bg-white/[0.06] border-b-2 border-[#004DC2] dark:border-[#5DB922]"
      : "text-[#0A1931] dark:text-slate-100 hover:text-[#004DC2] dark:hover:text-[#5DB922] hover:bg-slate-100/70 dark:hover:bg-white/[0.04] border-b-2 border-transparent";

    if (!item.children) {
      return `
        <a href="${item.href}"
           class="px-3.5 py-2.5 rounded-t-lg text-sm font-bold tracking-wide transition-all ${activeClasses}">
          ${item.label}
        </a>
      `;
    }

    const dropdownItemsHTML = item.children
      .map((sub) => {
        const subActive = sub.href === currentPage;
        const targetAttr = sub.external ? 'target="_blank" rel="noopener noreferrer"' : "";
        return `
          <a href="${sub.href}" ${targetAttr}
             class="block px-4 py-2.5 text-sm rounded-lg transition-colors ${subActive
            ? "bg-[#004DC2]/[0.08] dark:bg-white/[0.08] text-[#004DC2] dark:text-[#5DB922] font-bold"
            : "text-slate-700 dark:text-slate-200 font-semibold hover:bg-slate-50 dark:hover:bg-white/[0.05] hover:text-[#004DC2] dark:hover:text-[#5DB922]"
          }">
            ${sub.label}${sub.external ? " ↗" : ""}
          </a>
        `;
      })
      .join("");

    return `
      <div class="relative group">
        <button type="button"
                class="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-t-lg text-sm font-bold tracking-wide transition-all ${activeClasses}">
          <span>${item.label}</span>
          <svg class="w-4 h-4 opacity-75 transition-transform duration-150 group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        <div class="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-150 absolute left-0 top-full pt-1.5 w-60 z-50">
          <div class="bg-white dark:bg-[#0A1931] rounded-xl shadow-xl border border-slate-200/90 dark:border-white/10 p-2 space-y-0.5">
            ${dropdownItemsHTML}
          </div>
        </div>
      </div>
    `;
  }).join("");

  const mobileLinksHTML = SITE_NAVIGATION.map((item) => {
    const active = isLinkActive(item, currentPage);

    if (!item.children) {
      return `
        <a href="${item.href}"
           class="block px-4 py-3 rounded-r-xl text-base font-bold transition-colors ${active
          ? "border-l-4 border-[#004DC2] dark:border-[#5DB922] bg-[#004DC2]/[0.07] dark:bg-white/[0.07] text-[#004DC2] dark:text-[#5DB922]"
          : "text-[#0A1931] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/[0.05]"
        }">
          ${item.label}
        </a>
      `;
    }

    const subLinksHTML = item.children
      .map((sub) => {
        const subActive = sub.href === currentPage;
        const targetAttr = sub.external ? 'target="_blank" rel="noopener noreferrer"' : "";
        return `
          <a href="${sub.href}" ${targetAttr}
             class="block pl-7 pr-4 py-2.5 rounded-r-lg text-sm transition-colors ${subActive
            ? "border-l-4 border-[#004DC2] dark:border-[#5DB922] bg-[#004DC2]/[0.07] dark:bg-white/[0.07] text-[#004DC2] dark:text-[#5DB922] font-bold"
            : "text-slate-700 dark:text-slate-300 font-semibold hover:bg-slate-50 dark:hover:bg-white/[0.04] hover:text-[#004DC2] dark:hover:text-[#5DB922]"
          }">
            ${sub.label}${sub.external ? " ↗" : ""}
          </a>
        `;
      })
      .join("");

    return `
      <div class="space-y-1">
        <div class="px-4 pt-2 pb-1 text-xs font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          ${item.label}
        </div>
        ${subLinksHTML}
      </div>
    `;
  }).join("");

  const themeToggleButtonHTML = `
    <button type="button" data-theme-toggle aria-label="Toggle Dark or Light Mode" title="Switch Theme"
            class="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-slate-200/90 dark:border-white/15 bg-slate-50/80 dark:bg-white/[0.06] text-[#0A1931] dark:text-slate-100 hover:border-[#004DC2] dark:hover:border-[#5DB922] hover:text-[#004DC2] dark:hover:text-[#5DB922] transition-colors">
      <!-- Sun Icon (shown in Dark Mode) -->
      <svg data-theme-sun class="hidden w-5 h-5 text-[#5DB922]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
      <!-- Moon Icon (shown in Light Mode) -->
      <svg data-theme-moon class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
      </svg>
    </button>
  `;

  return `
    <!-- Top Utility Bar -->
    <div class="bg-[#0A1931] text-white text-xs border-b border-white/10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2">
          <span class="inline-block w-2 h-2 rounded-full bg-[#5DB922]"></span>
          <span class="font-semibold text-slate-200">Powering Gombe State</span>
        </div>
        <div class="flex items-center gap-4 text-slate-200">
          <a href="tel:+2349130778714" class="hover:text-[#5DB922] transition-colors font-semibold">
            24/7 Care: +234 913 077 8714
          </a>
          <a href="https://wa.me/2349160277148" target="_blank" rel="noopener noreferrer"
             class="hidden sm:inline-flex items-center gap-1 text-[#5DB922] font-bold hover:underline">
            WhatsApp Support
          </a>
        </div>
      </div>
    </div>

    <!-- Main Sticky Navbar -->
    <header class="sticky top-0 z-40 bg-white/90 dark:bg-[#0A1931]/90 backdrop-blur-md border-b border-slate-200/80 dark:border-white/10 shadow-sm transition-colors">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-3">
        <!-- Brand Logo & Company Name -->
        <a href="index.html" class="flex items-center gap-3 shrink-0 group">
          <img src="assets/logo.png" alt="Savannah EDC Logo" class="h-11 w-auto object-contain" />
          <div class="flex flex-col leading-tight">
            <span class="text-base sm:text-lg font-extrabold tracking-tight text-[#0A1931] dark:text-white group-hover:text-[#004DC2] dark:group-hover:text-[#5DB922] transition-colors">
              SAVANNAH EDC
            </span>
            <span class="text-[10px] sm:text-[11px] font-bold tracking-wide text-slate-500 dark:text-slate-400">
              A Subsidiary of JED
            </span>
          </div>
        </a>

        <!-- Desktop Navigation + Theme Toggle -->
        <div class="hidden lg:flex items-center gap-2">
          <nav class="flex items-center gap-1" aria-label="Main Navigation">
            ${desktopLinksHTML}
          </nav>
          <div class="pl-2 ml-1 border-l border-slate-200 dark:border-white/15">
            ${themeToggleButtonHTML}
          </div>
        </div>

        <!-- Mobile Controls: Theme Toggle + Hamburger Button -->
        <div class="flex lg:hidden items-center gap-2">
          ${themeToggleButtonHTML}
          <button id="mobile-menu-btn" type="button" aria-label="Toggle Menu" aria-expanded="false"
                  class="inline-flex items-center justify-center w-12 h-12 rounded-xl text-[#0A1931] dark:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors">
            <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Navigation Drawer -->
      <div id="mobile-menu-drawer" class="hidden lg:hidden bg-white dark:bg-[#0A1931] border-t border-slate-200 dark:border-white/10 px-4 pt-3 pb-6 space-y-3 max-h-[82vh] overflow-y-auto shadow-xl">
        ${mobileLinksHTML}
      </div>
    </header>
  `;
}

function renderFooter() {
  const year = new Date().getFullYear();
  return `
    <footer class="bg-[#0A1931] text-slate-300 border-t border-white/10 mt-16 relative z-10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div class="space-y-4">
          <div class="flex items-center gap-3">
            <img src="assets/logo.png" alt="Savannah EDC" class="h-11 w-auto bg-white rounded-lg p-1.5" />
            <div>
              <div class="text-white font-extrabold tracking-tight text-base">SAVANNAH EDC</div>
              <div class="text-[11px] font-bold text-[#5DB922]">A Subsidiary of JED</div>
            </div>
          </div>
          <p class="text-sm text-slate-400 leading-relaxed">
            Savannah Electricity Distribution Company (Savannah EDC), a subsidiary of Jos Electricity Distribution Plc (JED), delivering safe and reliable power across Gombe State.
          </p>
        </div>

        <div>
          <h3 class="text-white font-bold text-sm uppercase tracking-wider mb-4">Customer Self-Service</h3>
          <ul class="space-y-2.5 text-sm">
            <li><a href="get-a-meter.html" class="hover:text-[#5DB922] transition-colors">Apply for a Meter</a></li>
            <li><a href="customer-data.html" class="hover:text-[#5DB922] transition-colors">Customer Data (KYC)</a></li>
            <li><a href="e-payment-channels.html" class="hover:text-[#5DB922] transition-colors">E-Payment Channels</a></li>
            <li><a href="log-a-complaint.html" class="hover:text-[#5DB922] transition-colors">Log a Complaint / Fault</a></li>
            <li><a href="tariff-bands.html" class="hover:text-[#5DB922] transition-colors">Tariff Bands &amp; Rates</a></li>
          </ul>
        </div>

        <div>
          <h3 class="text-white font-bold text-sm uppercase tracking-wider mb-4">Corporate &amp; Governance</h3>
          <ul class="space-y-2.5 text-sm">
            <li><a href="who-we-are.html" class="hover:text-[#5DB922] transition-colors">Who We Are</a></li>
            <li><a href="directors.html" class="hover:text-[#5DB922] transition-colors">Our Directors</a></li>
            <li><a href="executive-team.html" class="hover:text-[#5DB922] transition-colors">Our Management Team</a></li>
            <li><a href="our-offices.html" class="hover:text-[#5DB922] transition-colors">Our Offices</a></li>
            <li><a href="https://www.goserc.gm.gov.ng/" target="_blank" rel="noopener noreferrer" class="hover:text-[#5DB922] transition-colors">GOSERC</a></li>
          </ul>
        </div>

        <div>
          <h3 class="text-white font-bold text-sm uppercase tracking-wider mb-4">Headquarters &amp; Care</h3>
          <ul class="space-y-2.5 text-sm text-slate-400">
            <li>Bauchi Road, Adjacent to Ministry of Works, Gombe, Gombe State</li>
            <li>Phone: <a href="tel:+2349130778714" class="text-white hover:text-[#5DB922]">+234 913 077 8714</a></li>
            <li>WhatsApp: <a href="https://wa.me/2349160277148" target="_blank" rel="noopener noreferrer" class="text-[#5DB922] hover:underline">+234 916 027 7148</a></li>
            <li>Email: <a href="mailto:customer.service@savannahedc.com" class="text-white hover:text-[#5DB922]">customer.service@savannahedc.com</a></li>
          </ul>
        </div>
      </div>

      <div class="border-t border-white/10">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>© ${year} Savannah Electricity Distribution Company (Savannah EDC).</p>
          <p>Regulated by GOSERC</p>
        </div>
      </div>
    </footer>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  // 1. Restore ambient background animation layer
  //injectAmbientBackground();

  // 1. Restore ambient background animation layer
  injectAmbientBackground();
  initAlternatingBackgroundAnimation();

  // 2. Render unified header
  const headerContainer = document.getElementById("site-header");
  if (headerContainer) {
    headerContainer.innerHTML = renderHeader();
  } else {
    document.body.insertAdjacentHTML("afterbegin", renderHeader());
  }

  // 2b. Render dynamic inner-page hero & breadcrumbs
  initPageHero();

  // 3. Render unified footer
  const footerContainer = document.getElementById("site-footer");
  if (footerContainer) {
    footerContainer.innerHTML = renderFooter();
  } else {
    document.body.insertAdjacentHTML("beforeend", renderFooter());
  }

  // 4. Bind Dark/Light theme toggle buttons & sync initial icon state
  syncThemeIcons();
  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.addEventListener("click", handleThemeToggle);
  });

  // Keep icons synced if theme.js updates the html class externally
  const observer = new MutationObserver(syncThemeIcons);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

  // 5. Mobile drawer toggle
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-menu-drawer");
  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener("click", () => {
      const isHidden = mobileDrawer.classList.toggle("hidden");
      menuBtn.setAttribute("aria-expanded", String(!isHidden));
    });
  }

  // 6. Initialize SEDC AI Widget
  initSedcAiWidget();
  initSedcAiButtonAnimations();
});

function initSedcAiWidget() {
  if (document.getElementById('sedc-ai-widget-root')) return;

  const renderBrandMark = (compact = false) => `
    <span class="inline-flex items-center font-extrabold tracking-tight leading-none select-none ${compact ? 'text-xs' : 'text-base'
    }">
      <span class="text-[#1d63ed] [text-shadow:1.5px_1.5px_0px_rgba(0,0,0,0.75)]">SEDC</span>
      <span class="ml-1 text-[#5cc427] [text-shadow:1.5px_1.5px_0px_rgba(0,0,0,0.75)]">AI</span>
    </span>
  `;

  const root = document.createElement('div');
  root.id = 'sedc-ai-widget-root';
  root.className = 'fixed bottom-4 right-4 z-50 flex flex-col items-end font-sans';

  root.innerHTML = `
    <!-- SEDC AI Window -->
    <div id="sedc-ai-window"
         role="dialog"
         aria-modal="false"
         aria-labelledby="sedc-ai-title"
         class="hidden mb-2.5 w-[calc(100vw-2rem)] max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl transition-all duration-150 dark:border-slate-800 dark:bg-slate-900">

      <!-- Top Blue + Green Accent Strip -->
      <div class="grid h-1.5 w-full grid-cols-2">
        <div class="bg-[#1557d6]"></div>
        <div class="bg-[#62c828]"></div>
      </div>

      <!-- Dark Navy Dispatch Header -->
      <div class="bg-[#07192f] px-4 py-3.5 text-white">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2.5 min-w-0">
            <div class="flex h-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#0e294b] px-2.5">
              ${renderBrandMark(false)}
            </div>
            <div class="min-w-0">
              <div class="flex items-center gap-2">
                <h3 id="sedc-ai-title" class="truncate text-xs font-bold uppercase tracking-wider text-white">
                  SEDC AI Assistant
                </h3>
                <span class="shrink-0 rounded-full border border-[#62c828]/40 bg-[#62c828]/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#8ce858]">
                  Coming Soon
                </span>
              </div>
              <p class="truncate text-[11px] text-slate-300">
                Savannah Electricity Distribution Company
              </p>
            </div>
          </div>

          <button id="sedc-ai-close"
                  type="button"
                  aria-label="Close SEDC AI window"
                  class="rounded-lg p-1.5 text-slate-300 transition hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-[#1d63ed]">
            <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Dispatch-Styled Body -->
      <div class="p-4">
        <div class="rounded-xl border border-slate-200/90 bg-slate-50/90 p-3.5 dark:border-slate-800 dark:bg-slate-800/60">
          <div class="mb-2 flex items-center justify-between gap-2">
            <span class="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#1557d6] dark:text-blue-400">
              STATUS: IN PREPARATION
            </span>
            <span class="rounded border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
              SEDC-AI-SOON
            </span>
          </div>

          <h4 class="text-sm font-bold text-slate-900 dark:text-white">
            Automated Assistant Coming Soon
          </h4>
          <p class="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            SEDC AI will soon power automated ticket updates, KYC &amp; meter guidance, and customer support dispatches. Interactive chat is not live yet.
          </p>
        </div>

        <!-- Quick Actions -->
        <div class="mt-3.5">
          <p class="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Available Channels Now
          </p>
          <div class="grid grid-cols-2 gap-2 text-xs font-semibold">
            <a href="log-a-complaint.html"
               class="flex items-center justify-center rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-slate-700 transition hover:border-[#1557d6] hover:text-[#1557d6] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-400 dark:hover:text-blue-400">
              Log a Complaint
            </a>
            <a href="customer-data.html"
               class="flex items-center justify-center rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-slate-700 transition hover:border-[#1557d6] hover:text-[#1557d6] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-400 dark:hover:text-blue-400">
              KYC / Customer Data
            </a>
            <a href="get-a-meter.html"
               class="flex items-center justify-center rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-slate-700 transition hover:border-[#62c828] hover:text-[#4aa818] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-[#62c828] dark:hover:text-[#62c828]">
              Request a Meter
            </a>
            <a href="contact-us.html"
               class="flex items-center justify-center rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-slate-700 transition hover:border-[#62c828] hover:text-[#4aa818] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-[#62c828] dark:hover:text-[#62c828]">
              Contact Support
            </a>
          </div>
        </div>
      </div>

      <!-- Locked Composer Footer -->
      <div class="border-t border-slate-200/80 bg-slate-50 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950/70">
        <div class="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11px] text-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-500">
          <span>Chat input unavailable — coming soon</span>
          <span class="font-mono text-[10px] font-semibold uppercase text-[#5cc427]">Soon</span>
        </div>
      </div>
    </div>

    <!-- Animated Floating Launcher Button -->
    <button id="sedc-ai-toggle"
            type="button"
            aria-expanded="false"
            aria-controls="sedc-ai-window"
            aria-label="Open SEDC AI Coming Soon window"
            class="sedc-ai-btn flex items-center gap-2 rounded-full border border-slate-200/90 bg-[#07192f] px-3.5 py-2 text-white shadow-lg transition hover:border-[#62c828]/60 focus:outline-none focus:ring-2 focus:ring-[#1d63ed] dark:border-slate-700">
      ${renderBrandMark(true)}
      <span class="rounded-full bg-[#62c828]/20 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#8ce858]">
        Soon
      </span>
    </button>
  `;

  document.body.appendChild(root);

  const toggleBtn = document.getElementById('sedc-ai-toggle');
  const closeBtn = document.getElementById('sedc-ai-close');
  const chatWindow = document.getElementById('sedc-ai-window');

  // --- Custom Duration Animation Sequence ---
  // Adjust each `durationMs` (in milliseconds) to control how long each effect stays active
  const ANIM_SEQUENCE = [
    { className: 'is-anim-pulse', durationMs: 7000 }, // 5.0s gentle breathing pulse
    { className: 'is-anim-beacon', durationMs: 5500 }, // 4.5s green energy beacon ring
    { className: 'is-anim-shimmer', durationMs: 5500 }, // 4.5s light shimmer sweep
    { className: 'is-anim-wrap', durationMs: 3000 }  // 4.6s slide off right -> appear from left
  ];

  const ALL_ANIM_CLASSES = ANIM_SEQUENCE.map((item) => item.className);
  let animIndex = 0;
  let animTimeout = null;

  const setLauncherAnim = (className) => {
    toggleBtn.classList.remove(...ALL_ANIM_CLASSES);
    if (className) {
      // Force reflow so single-run animations (like is-anim-wrap) replay cleanly
      void toggleBtn.offsetWidth;
      toggleBtn.classList.add(className);
    }
  };

  const scheduleNextAnimation = () => {
    if (animTimeout) clearTimeout(animTimeout);

    const currentStep = ANIM_SEQUENCE[animIndex];
    if (!document.hidden && chatWindow.classList.contains('hidden')) {
      setLauncherAnim(currentStep.className);
    }

    animTimeout = setTimeout(() => {
      if (!document.hidden && chatWindow.classList.contains('hidden')) {
        animIndex = (animIndex + 1) % ANIM_SEQUENCE.length;
      }
      scheduleNextAnimation();
    }, currentStep.durationMs);
  };

  // Start the animation cycle
  scheduleNextAnimation();

  // --- Window Open / Close Handlers ---
  const setOpen = (isOpen) => {
    chatWindow.classList.toggle('hidden', !isOpen);
    toggleBtn.setAttribute('aria-expanded', String(isOpen));

    if (isOpen) {
      if (animTimeout) clearTimeout(animTimeout);
      setLauncherAnim(null);
      closeBtn.focus();
    } else {
      scheduleNextAnimation();
      toggleBtn.focus();
    }
  };

  toggleBtn.addEventListener('click', () => {
    const isCurrentlyHidden = chatWindow.classList.contains('hidden');
    setOpen(isCurrentlyHidden);
  });

  closeBtn.addEventListener('click', () => {
    setOpen(false);
  });

  document.addEventListener('click', (e) => {
    if (!chatWindow.classList.contains('hidden') && !root.contains(e.target)) {
      setOpen(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !chatWindow.classList.contains('hidden')) {
      setOpen(false);
    }
  });
}

const PAGE_HERO_CONFIG = {
  "who-we-are.html": {
    crumbs: [
      { label: "Home", href: "index.html" },
      { label: "About Us", href: "who-we-are.html" },
      { label: "Who We Are" }
    ],
    badge: "Corporate Profile • Gombe State DisCo",
    titleStart: "Powering Progress Across",
    titleHighlight: "Gombe State",
    subtitle: "Savannah Electricity Distribution Company (SEDC) delivers safe, reliable, and transparent electricity distribution across all 11 Local Government Areas of Gombe State.",
    pills: ["11 Gombe LGAs", "GOSERC Regulated", "33kV & 11kV Network", "JED Subsidiary"]
  },
  "directors.html": {
    crumbs: [
      { label: "Home", href: "index.html" },
      { label: "About Us", href: "who-we-are.html" },
      { label: "Board of Directors" }
    ],
    badge: "Corporate Governance • Leadership",
    titleStart: "Meet Our",
    titleHighlight: "Board of Directors",
    subtitle: "Providing strategic oversight, regulatory accountability, and long-term infrastructure vision for electricity distribution across Gombe State.",
    pills: ["Corporate Governance", "GOSERC & NERC Aligned", "Strategic Oversight"]
  },
  "management-team.html": {
    crumbs: [
      { label: "Home", href: "index.html" },
      { label: "About Us", href: "who-we-are.html" },
      { label: "Management Team" }
    ],
    badge: "Executive Leadership • Operations",
    titleStart: "Executive",
    titleHighlight: "Management Team",
    subtitle: "Experienced utility engineers, commercial operators, and customer service leaders driving daily grid reliability and service excellence.",
    pills: ["Technical Operations", "Commercial & Metering", "Customer Experience"]
  },
  "our-offices.html": {
    crumbs: [
      { label: "Home", href: "index.html" },
      { label: "About Us", href: "who-we-are.html" },
      { label: "Our Offices" }
    ],
    badge: "Regional Footprint • Walk-In Centers",
    titleStart: "Locate Our",
    titleHighlight: "Offices & Service Centers",
    subtitle: "Find our Gombe corporate headquarters and regional area offices for meter applications, billing support, and physical inquiries.",
    pills: ["Bauchi Road HQ", "Gombe Metro & Zonal Offices", "Mon–Fri: 8AM – 5PM"]
  },
  "get-a-meter.html": {
    crumbs: [
      { label: "Home", href: "index.html" },
      { label: "Customer Experience", href: "index.html" },
      { label: "Get a Meter" }
    ],
    badge: "Meter Asset Provider (MAP) • GOSERC Regulated",
    titleStart: "Apply for a",
    titleHighlight: "Prepaid Smart Meter",
    subtitle: "Submit your meter request online for residential, commercial, or MD premises across Gombe State and eliminate estimated billing.",
    pills: ["11 Gombe LGAs", "MAP Certified", "Transparent Billing", "Digital Tracking"]
  },
  "log-a-complaint.html": {
    crumbs: [
      { label: "Home", href: "index.html" },
      { label: "Customer Experience", href: "index.html" },
      { label: "Log a Complaint" }
    ],
    badge: "24/7 Fault & Billing Resolution Desk",
    titleStart: "Log a Fault or",
    titleHighlight: "Customer Complaint",
    subtitle: "Report feeder outages, transformer faults, meter errors, or billing discrepancies directly to our Gombe technical dispatch and resolution queue.",
    pills: ["24/7 Rapid Dispatch", "Ticket Reference Tracking", "GOSERC SLA Compliant"]
  },
  "customer-data.html": {
    crumbs: [
      { label: "Home", href: "index.html" },
      { label: "Customer Experience", href: "get-a-meter.html" },
      { label: "Customer Data / KYC" }
    ],
    badge: "Account Verification • NIN & Meter Linking",
    titleStart: "Update Your",
    titleHighlight: "Customer Data & KYC",
    subtitle: "Keep your meter account, contact details, and regulatory KYC records accurate to receive instant outage alerts and token dispatch notifications.",
    pills: ["NIN & Account Sync", "Instant Dispatch Alerts", "Encrypted Submission"]
  },
  "tariff-bands.html": {
    crumbs: [
      { label: "Home", href: "index.html" },
      { label: "Customer Experience", href: "index.html" },
      { label: "Tariff Bands" }
    ],
    badge: "GOSERC Approved • Service-Based Tariff",
    titleStart: "Approved",
    titleHighlight: "Tariff Bands & Rates",
    subtitle: "Review current Band A to Band D electricity rates per kWh and minimum daily supply commitments across NMD, MD-1, and MD-2 customer classes.",
    pills: ["Band A – Band D", "NMD, MD-1 & MD-2", "Transparent Naira/kWh Rates"]
  },
  "e-payment-channels.html": {
    crumbs: [
      { label: "Home", href: "index.html" },
      { label: "Customer Experience", href: "e-payment-channels.html" },
      { label: "E-Payment Channels" }
    ],
    badge: "Authorized Digital Vending • Instant Token",
    titleStart: "Authorized",
    titleHighlight: "E-Payment Channels",
    subtitle: "Purchase prepaid electricity tokens or settle postpaid bills securely through SEDC-approved online platforms, USSD codes, and banking apps.",
    pills: ["24/7 Instant Vending", "Zero Hidden Charges", "Official Receipt Generation"]
  },
  "wema-bank-accounts.html": {
    crumbs: [
      { label: "Home", href: "index.html" },
      { label: "Pay Bill / Buy Token", href: "e-payment-channels.html" },
      { label: "Wema Bank Accounts" }
    ],
    badge: "Official Collection Accounts • Banking Partners",
    titleStart: "Dedicated",
    titleHighlight: "Wema Bank Collection Accounts",
    subtitle: "Verify official Savannah EDC Wema Bank collection account details for commercial, MD, and authorized electricity bill settlements.",
    pills: ["Verified Collection Accounts", "Instant Payment Reconciliation", "Official Utility Banking"]
  },
  "aggregators.html": {
    crumbs: [
      { label: "Home", href: "index.html" },
      { label: "Pay Bill / Buy Token", href: "e-payment-channels.html" },
      { label: "Approved Aggregators" }
    ],
    badge: "Licensed Vending Partners • Gombe State",
    titleStart: "Accredited",
    titleHighlight: "Payment Aggregators & Vendors",
    subtitle: "Browse officially accredited third-party vending partners and POS collection agents authorized to vend SEDC prepaid tokens across Gombe.",
    pills: ["SEDC Accredited", "Statewide Agent Network", "Verified Vending API"]
  },
  "contact-us.html": {
    crumbs: [
      { label: "Home", href: "index.html" },
      { label: "Contact Us" }
    ],
    badge: "Customer Care Resolution Center • 24/7 Support",
    titleStart: "Get in Touch with",
    titleHighlight: "Our Customer Care Team",
    subtitle: "Connect directly with our Gombe customer care desk via phone, WhatsApp, email, or formal inquiry for prompt assistance.",
    pills: ["24/7 Hotline: +234 913 077 8714", "WhatsApp Support", "< 24h Email Response"]
  },
  "staff.html": {
    crumbs: [
      { label: "Home", href: "index.html" },
      { label: "Staff Portal" }
    ],
    badge: "Internal Workforce & Field Verification",
    titleStart: "Savannah EDC",
    titleHighlight: "Staff Portal & Resources",
    subtitle: "Access authorized staff verification tools, operational guidelines, and internal enterprise links for SEDC personnel.",
    pills: ["Authorized Personnel", "Field Operations", "SEDC Internal"]
  }
};

function renderPageHero(config) {
  if (!config) return "";

  const crumbsHtml = (config.crumbs || [])
    .map((item, idx, arr) => {
      const isLast = idx === arr.length - 1;
      if (isLast || !item.href) {
        return `<span class="text-slate-800 dark:text-slate-200" aria-current="page">${item.label}</span>`;
      }
      return `
        <a href="${item.href}" class="text-emerald-700 transition hover:text-emerald-600 hover:underline dark:text-emerald-400 dark:hover:text-emerald-300">
          ${item.label}
        </a>
        <span class="text-slate-400 select-none" aria-hidden="true">&rsaquo;</span>
      `;
    })
    .join("");

  const pillsHtml = (config.pills || [])
    .map(
      (pill) => `
      <span class="inline-flex items-center rounded-full border border-slate-200/90 bg-white/85 px-3 py-1 text-xs font-medium text-slate-600 backdrop-blur-sm dark:border-slate-700/80 dark:bg-[#111a2e]/85 dark:text-slate-300">
        ${pill}
      </span>`
    )
    .join("");

  return `
    <section class="relative border-b border-slate-200/70 bg-gradient-to-b from-slate-50/90 via-white/60 to-transparent pt-8 pb-10 dark:border-slate-800/80 dark:from-[#0f192c]/90 dark:via-[#0b1220]/60 dark:to-transparent">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <!-- Dynamic Clickable Breadcrumb Trail -->
        <nav aria-label="Breadcrumb" class="mb-4 flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wider">
          ${crumbsHtml}
        </nav>

        <!-- Category Badge Pill -->
        <div class="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-600/20 bg-emerald-50/90 px-3 py-1 text-xs font-semibold text-emerald-800 dark:border-emerald-500/25 dark:bg-emerald-950/50 dark:text-emerald-300">
          <span class="h-1.5 w-1.5 rounded-full bg-[#5cc427]"></span>
          <span>${config.badge}</span>
        </div>

        <!-- Two-Tone Headline -->
        <h1 class="max-w-3xl text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          ${config.titleStart} <span class="text-[#15803d] dark:text-[#62c828]">${config.titleHighlight}</span>
        </h1>

        <!-- Subtitle -->
        <p class="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          ${config.subtitle}
        </p>

        <!-- Metadata Pills -->
        ${pillsHtml ? `<div class="mt-5 flex flex-wrap gap-2">${pillsHtml}</div>` : ""}
      </div>
    </section>
  `;
}

function initPageHero() {
  const container = document.getElementById("page-hero");
  if (!container) return;

  const currentFile = window.location.pathname.split("/").pop() || "index.html";
  const config = PAGE_HERO_CONFIG[currentFile];
  if (config) {
    container.innerHTML = renderPageHero(config);
  }
}

// === ALTERNATING BACKGROUND ANIMATION (OPTION A <-> OPTION B) ===
const BG_CYCLE_INTERVAL_MS = 25000; // Switch every 25 seconds (adjust as desired)

let bgCycleTimer = null;
let currentBgMode = "A"; // Starts with "A" (Lightning Swarm), alternates to "B" (Vanta NET)
let optionACleanup = null;
let vantaNetInstance = null;
let vantaThemeObserver = null;

function isDarkModeActive() {
  return document.documentElement.classList.contains("dark");
}

function stopOptionA() {
  if (typeof optionACleanup === "function") {
    optionACleanup();
    optionACleanup = null;
  }
  const canvas = document.getElementById("sedc-lightning-canvas");
  if (canvas) canvas.remove();
}

function stopOptionB() {
  if (vantaThemeObserver) {
    vantaThemeObserver.disconnect();
    vantaThemeObserver = null;
  }
  if (vantaNetInstance && typeof vantaNetInstance.destroy === "function") {
    vantaNetInstance.destroy();
    vantaNetInstance = null;
  }
  const host = document.getElementById("sedc-vanta-bg");
  if (host) host.remove();
}

function startLightningSwarmOptionA() {
  stopOptionB();
  if (document.getElementById("sedc-lightning-canvas")) return;

  const canvas = document.createElement("canvas");
  canvas.id = "sedc-lightning-canvas";
  canvas.setAttribute("aria-hidden", "true");
  canvas.className =
    "pointer-events-none fixed inset-0 -z-10 h-full w-full opacity-0 transition-opacity duration-700";
  document.body.prepend(canvas);

  requestAnimationFrame(() => {
    canvas.classList.remove("opacity-0");
    canvas.classList.add("opacity-100");
  });

  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let rafId = null;

  const pointer = { x: -9999, y: -9999, active: false };

  const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const onPointerMove = (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
  };

  const onPointerLeave = () => {
    pointer.active = false;
  };

  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("pointerleave", onPointerLeave);

  const BOLT_COUNT = width < 640 ? 16 : 28;
  const bolts = Array.from({ length: BOLT_COUNT }, (_, i) => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 1.1,
    vy: (Math.random() - 0.5) * 1.1,
    size: 11 + Math.random() * 7,
    angle: (Math.random() - 0.5) * 0.5,
    useGreen: i % 2 === 0
  }));

  const drawBoltPath = (s) => {
    ctx.beginPath();
    ctx.moveTo(s * 0.18, -s);
    ctx.lineTo(-s * 0.55, -s * 0.05);
    ctx.lineTo(-s * 0.05, -s * 0.05);
    ctx.lineTo(-s * 0.25, s);
    ctx.lineTo(s * 0.55, s * 0.02);
    ctx.lineTo(s * 0.05, s * 0.02);
    ctx.closePath();
  };

  const render = () => {
    ctx.clearRect(0, 0, width, height);

    const dark = isDarkModeActive();
    const greenColor = dark ? "rgba(104, 211, 56, 0.42)" : "rgba(74, 178, 28, 0.28)";
    const blueColor = dark ? "rgba(59, 130, 246, 0.42)" : "rgba(29, 99, 237, 0.26)";

    for (const b of bolts) {
      if (pointer.active) {
        const dx = pointer.x - b.x;
        const dy = pointer.y - b.y;
        const dist = Math.hypot(dx, dy) || 1;
        if (dist < 260) {
          const pull = (1 - dist / 260) * 0.045;
          b.vx += (dx / dist) * pull;
          b.vy += (dy / dist) * pull;
        }
      }

      b.vx += (Math.random() - 0.5) * 0.03;
      b.vy += (Math.random() - 0.5) * 0.03;

      const maxSpeed = 1.7;
      const speed = Math.hypot(b.vx, b.vy) || 1;
      if (speed > maxSpeed) {
        b.vx = (b.vx / speed) * maxSpeed;
        b.vy = (b.vy / speed) * maxSpeed;
      }

      b.x += b.vx;
      b.y += b.vy;

      if (b.x < -30) b.x = width + 30;
      if (b.x > width + 30) b.x = -30;
      if (b.y < -30) b.y = height + 30;
      if (b.y > height + 30) b.y = -30;

      const targetAngle = Math.atan2(b.vy, b.vx) + Math.PI / 2;
      b.angle = targetAngle * 0.25;

      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.angle);
      drawBoltPath(b.size);
      ctx.fillStyle = b.useGreen ? greenColor : blueColor;
      ctx.fill();
      ctx.restore();
    }

    rafId = requestAnimationFrame(render);
  };

  rafId = requestAnimationFrame(render);

  optionACleanup = () => {
    if (rafId) cancelAnimationFrame(rafId);
    window.removeEventListener("resize", resize);
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerleave", onPointerLeave);
  };
}

function mountVantaNetInstance() {
  if (!window.VANTA || !window.VANTA.NET) return;

  const host = document.getElementById("sedc-vanta-bg");
  if (!host) return;

  if (vantaNetInstance && typeof vantaNetInstance.destroy === "function") {
    vantaNetInstance.destroy();
    vantaNetInstance = null;
  }

  const dark = isDarkModeActive();

  vantaNetInstance = window.VANTA.NET({
    el: host,
    mouseControls: true,
    touchControls: true,
    gyroControls: false,
    minHeight: 200.0,
    minWidth: 200.0,
    scale: 1.0,
    scaleMobile: 1.0,
    color: dark ? 0x62c828 : 0x2e9e14,
    backgroundColor: dark ? 0x0b1220 : 0xf8fafc,
    backgroundAlpha: 0.0,
    points: 9,
    maxDistance: 20,
    spacing: 18,
    showDots: true
  });
}

function startVantaNetOptionB() {
  stopOptionA();

  if (!document.getElementById("sedc-vanta-bg")) {
    const host = document.createElement("div");
    host.id = "sedc-vanta-bg";
    host.setAttribute("aria-hidden", "true");
    host.className =
      "pointer-events-none fixed inset-0 -z-10 h-full w-full opacity-0 transition-opacity duration-700 dark:opacity-55";
    document.body.prepend(host);
  }

  const loadScript = (src) =>
    new Promise((resolve, reject) => {
      const existing = document.querySelector(`script[src="${src}"]`);
      if (existing) {
        if (existing.dataset.loaded === "true") return resolve();
        existing.addEventListener("load", resolve, { once: true });
        existing.addEventListener("error", reject, { once: true });
        return;
      }
      const s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.dataset.loaded = "false";
      s.onload = () => {
        s.dataset.loaded = "true";
        resolve();
      };
      s.onerror = reject;
      document.head.appendChild(s);
    });

  loadScript("https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js")
    .then(() => loadScript("https://cdnjs.cloudflare.com/ajax/libs/vanta/0.5.24/vanta.net.min.js"))
    .then(() => {
      if (currentBgMode !== "B") return; // User/timer already moved back to A
      mountVantaNetInstance();

      const host = document.getElementById("sedc-vanta-bg");
      if (host) {
        requestAnimationFrame(() => {
          host.classList.remove("opacity-0");
          host.classList.add("opacity-45");
        });
      }

      if (!vantaThemeObserver) {
        vantaThemeObserver = new MutationObserver(() => {
          if (currentBgMode === "B") mountVantaNetInstance();
        });
        vantaThemeObserver.observe(document.documentElement, {
          attributes: true,
          attributeFilter: ["class"]
        });
      }
    })
    .catch((err) => {
      console.warn("Vanta NET failed to load, staying on Option A:", err);
      currentBgMode = "A";
      startLightningSwarmOptionA();
    });
}

function applyBackgroundMode(mode) {
  currentBgMode = mode;
  if (mode === "A") {
    startLightningSwarmOptionA();
  } else {
    startVantaNetOptionB();
  }
}

function initAlternatingBackgroundAnimation() {
  if (bgCycleTimer) clearInterval(bgCycleTimer);

  // Start immediately with Option A
  applyBackgroundMode("A");

  // Alternate between A and B on timer, pausing while tab is hidden
  bgCycleTimer = setInterval(() => {
    if (document.hidden) return;
    const nextMode = currentBgMode === "A" ? "B" : "A";
    applyBackgroundMode(nextMode);
  }, BG_CYCLE_INTERVAL_MS);
}