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
            { label: "Our Management Team", href: "executive-team.html" },
            
        ],
    },
    {
        label: "Customer Experience",
        children: [
            { label: "Get a Meter", href: "get-a-meter.html" },
            { label: "Log a Complaint", href: "log-a-complaint.html" },
            { label: "Tariff Bands & Rates", href: "tariff-bands.html" },
            { label: "Our Offices", href: "our-offices.html" },
            { label: "GOSERC", href: "https://www.goserc.gm.gov.ng/", external: true },
        ],
    },
    {
        label: "Payments",
        children: [
            { label: "E-Payment Channels", href: "e-payment-channels.html" },
        ],
    },
    {
        label: "Contact Us",
        href: "contact-us.html",
    },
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

/**
 * Injects GPU-accelerated ambient background glow animation (Light & Dark mode aware)
 */
function injectAmbientBackground() {
    if (!document.getElementById("sedc-ambient-styles")) {
        const style = document.createElement("style");
        style.id = "sedc-ambient-styles";
        style.textContent = `
      @keyframes sedcSurge {
        0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
        50% { transform: translate3d(28px, -22px, 0) scale(1.07); }
      }
      @keyframes sedcDriftLeft {
        0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
        50% { transform: translate3d(-32px, 24px, 0) scale(1.05); }
      }
      .animate-sedc-surge {
        animation: sedcSurge 14s ease-in-out infinite;
        will-change: transform;
      }
      .animate-sedc-drift {
        animation: sedcDriftLeft 18s ease-in-out infinite;
        will-change: transform;
      }
      @media (prefers-reduced-motion: reduce) {
        .animate-sedc-surge, .animate-sedc-drift {
          animation: none !important;
        }
      }
    `;
        document.head.appendChild(style);
    }

    if (!document.getElementById("sedc-ambient-bg")) {
        const ambientHTML = `
      <div id="sedc-ambient-bg" aria-hidden="true" class="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none">
        <div class="animate-sedc-surge absolute -top-32 -left-24 w-[420px] h-[420px] sm:w-[540px] sm:h-[540px] rounded-full bg-[#004DC2]/[0.08] dark:bg-[#004DC2]/[0.18] blur-3xl"></div>
        <div class="animate-sedc-drift absolute top-1/3 -right-28 w-[380px] h-[380px] sm:w-[500px] sm:h-[500px] rounded-full bg-[#5DB922]/[0.08] dark:bg-[#5DB922]/[0.14] blur-3xl"></div>
        <div class="animate-sedc-surge absolute -bottom-36 left-1/4 w-[400px] h-[400px] rounded-full bg-[#004DC2]/[0.06] dark:bg-[#004DC2]/[0.12] blur-3xl"></div>
      </div>
    `;
        document.body.insertAdjacentHTML("afterbegin", ambientHTML);
    }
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
    <header class="sticky top-0 z-40 bg-white/90 dark:bg-[#0A1931]/90 backdrop-blur-md border-b border-slate-200/80 dark:border-white/10 shadow-xs transition-colors">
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
            <li><a href="e-payment-channels.html" class="hover:text-[#5DB922] transition-colors">E-Payment Channels</a></li>
            <li><a href="log-a-complaint.html" class="hover:text-[#5DB922] transition-colors">Log a Complaint / Fault</a></li>
            <li><a href="tariff-bands.html" class="hover:text-[#5DB922] transition-colors">Tariff Bands & Rates</a></li>
          </ul>
        </div>

        <div>
          <h3 class="text-white font-bold text-sm uppercase tracking-wider mb-4">Corporate & Governance</h3>
          <ul class="space-y-2.5 text-sm">
            <li><a href="who-we-are.html" class="hover:text-[#5DB922] transition-colors">Who We Are</a></li>
            <li><a href="directors.html" class="hover:text-[#5DB922] transition-colors">Our Directors</a></li>
            <li><a href="executive-team.html" class="hover:text-[#5DB922] transition-colors">Our Management Team</a></li>
            <li><a href="our-offices.html" class="hover:text-[#5DB922] transition-colors">Our Offices</a></li>
          </ul>
        </div>

        <div>
          <h3 class="text-white font-bold text-sm uppercase tracking-wider mb-4">Headquarters & Care</h3>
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
    injectAmbientBackground();

    // 2. Render unified header
    const headerContainer = document.getElementById("site-header");
    if (headerContainer) {
        headerContainer.innerHTML = renderHeader();
    } else {
        document.body.insertAdjacentHTML("afterbegin", renderHeader());
    }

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
});