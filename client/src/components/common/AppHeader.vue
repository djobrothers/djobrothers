<template>
  <header ref="headerRef" :class="['app-header', { 'scrolled': isScrolled, 'has-promo': showPromoBar }]">
    <!-- Top Executive Announcement Ribbon -->
    <PromoRibbon />

    <div class="header-bar">
      <div class="container header-container">
      
      <!-- Brand Logo -->
      <router-link to="/" class="brand-logo">
        <div class="logo-icon-wrapper">
          <div class="logo-icon-inner">
            <BrandLogoIcon class="logo-shield" />
          </div>
        </div>
        <div class="brand-text">
          <span class="brand-name">DJO BROTHERS <span class="brand-accent">LIMITED</span></span>
          <span class="brand-tagline">{{ t('nav.brandTagline') }}</span>
          <span class="brand-rc">RC 8554182</span>
        </div>
      </router-link>

      <!-- Desktop Navigation -->
      <nav class="desktop-nav">
        <router-link to="/" class="nav-link" active-class="nav-link-active">{{ t('nav.home') }}</router-link>
        <router-link to="/about" class="nav-link" active-class="nav-link-active">{{ t('nav.about') }}</router-link>
        
        <!-- Services Dropdown -->
        <div class="dropdown-wrapper">
          <router-link to="/services" class="nav-link dropdown-trigger" active-class="nav-link-active">
            {{ t('nav.services') }}
            <ChevronDown class="dropdown-icon" />
          </router-link>

          <!-- Dropdown Menu -->
          <div class="dropdown-menu">
            <router-link to="/services/cybersecurity-consultation" class="dropdown-item">
              <Lock class="item-icon text-indigo" />
              <div>
                <div class="item-title">{{ t('header.cybersecurity') }}</div>
                <div class="item-desc">{{ t('header.cybersecurityDesc') }}</div>
              </div>
            </router-link>

            <router-link to="/services/factory-hardware-installation" class="dropdown-item">
              <Factory class="item-icon text-emerald" />
              <div>
                <div class="item-title">{{ t('header.factoryHardware') }}</div>
                <div class="item-desc">{{ t('header.factoryHardwareDesc') }}</div>
              </div>
            </router-link>

            <router-link to="/services/hardware-procurement-sales" class="dropdown-item">
              <ShoppingBag class="item-icon text-purple" />
              <div>
                <div class="item-title">{{ t('header.hardwareProcurement') }}</div>
                <div class="item-desc">{{ t('header.hardwareProcurementDesc') }}</div>
              </div>
            </router-link>

            <router-link to="/services/civil-engineering" class="dropdown-item">
              <HardHat class="item-icon text-amber" />
              <div>
                <div class="item-title">{{ t('header.civilEngineering') }}</div>
                <div class="item-desc">{{ t('header.civilEngineeringDesc') }}</div>
              </div>
            </router-link>

            <router-link to="/services/heavy-machinery-barge-hire" class="dropdown-item">
              <Ship class="item-icon text-cyan" />
              <div>
                <div class="item-title">{{ t('header.bargeHire') }}</div>
                <div class="item-desc">{{ t('header.bargeHireDesc') }}</div>
              </div>
            </router-link>

            <router-link to="/services/solar-installation" class="dropdown-item">
              <SunIcon class="item-icon text-yellow" />
              <div>
                <div class="item-title">{{ t('header.solar') }}</div>
                <div class="item-desc">{{ t('header.solarDesc') }}</div>
              </div>
            </router-link>
          </div>
        </div>

        <button
          v-if="activeCampaigns.length > 0"
          type="button"
          class="nav-offers-pill"
          @click="goToFeaturedOffers"
        >
          <span class="offers-dot"></span>
          <span>Featured Offers</span>
        </button>

        <router-link to="/contact" class="nav-link" active-class="nav-link-active">{{ t('nav.contact') }}</router-link>
      </nav>

      <!-- CTA Button & Theme Toggle -->
      <div class="desktop-cta">
        <!-- Theme Mode Toggle Button -->
        <button
          @click="toggleTheme"
          class="theme-toggle-btn"
          :title="isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'"
          :aria-label="isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'"
        >
          <SunIcon v-if="isDark" class="toggle-theme-icon" />
          <Moon v-else class="toggle-theme-icon" />
        </button>

        <!-- Language Selector -->
        <LanguageSelector />

        <router-link to="/contact" class="btn-primary header-btn">
          <span>{{ t('nav.requestConsultation') }}</span>
          <ArrowRight class="btn-icon" />
        </router-link>
      </div>

      <!-- Hamburger & Theme Toggle Button Mobile -->
      <div class="mobile-actions">
        <button
          @click="toggleTheme"
          class="theme-toggle-btn mobile-theme-btn"
          :title="isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'"
        >
          <SunIcon v-if="isDark" class="toggle-theme-icon" />
          <Moon v-else class="toggle-theme-icon" />
        </button>

        <button @click="mobileMenuOpen = !mobileMenuOpen" class="mobile-toggle" aria-label="Toggle Navigation">
          <Menu v-if="!mobileMenuOpen" class="toggle-icon" />
          <X v-else class="toggle-icon" />
        </button>
      </div>
      </div>
    </div>

    <!-- Mobile Drawer -->
    <div v-if="mobileMenuOpen" class="mobile-drawer">
      <!-- Mobile Language Switcher Row -->
      <div class="mobile-lang-wrapper">
        <span class="mobile-lang-label">Language / Idioma:</span>
        <LanguageSelector />
      </div>

      <router-link @click="mobileMenuOpen = false" to="/" class="mobile-link">{{ t('nav.home') }}</router-link>
      <button
        v-if="activeCampaigns.length > 0"
        type="button"
        class="mobile-link mobile-offers-link"
        @click="goToFeaturedOffers"
      >
        <Sparkles class="link-icon text-amber" /> Featured Offers
      </button>
      <router-link @click="mobileMenuOpen = false" to="/about" class="mobile-link">{{ t('nav.about') }}</router-link>
      
      <div class="mobile-services-group">
        <div class="mobile-group-title">{{ t('nav.services') }}</div>
        <router-link @click="mobileMenuOpen = false" to="/services/cybersecurity-consultation" class="mobile-link">
          <Lock class="link-icon" /> {{ t('header.cybersecurity') }}
        </router-link>
        <router-link @click="mobileMenuOpen = false" to="/services/factory-hardware-installation" class="mobile-link">
          <Factory class="link-icon" /> {{ t('header.factoryHardware') }}
        </router-link>
        <router-link @click="mobileMenuOpen = false" to="/services/hardware-procurement-sales" class="mobile-link">
          <ShoppingBag class="link-icon" /> {{ t('header.hardwareProcurement') }}
        </router-link>
        <router-link @click="mobileMenuOpen = false" to="/services/civil-engineering" class="mobile-link">
          <HardHat class="link-icon" /> {{ t('header.civilEngineering') }}
        </router-link>
        <router-link @click="mobileMenuOpen = false" to="/services/heavy-machinery-barge-hire" class="mobile-link">
          <Ship class="link-icon" /> {{ t('header.bargeHire') }}
        </router-link>
        <router-link @click="mobileMenuOpen = false" to="/services/solar-installation" class="mobile-link">
          <SunIcon class="link-icon" /> {{ t('header.solar') }}
        </router-link>
      </div>

      <router-link @click="mobileMenuOpen = false" to="/contact" class="mobile-link">{{ t('nav.contact') }}</router-link>
      
      <div class="mobile-cta-wrapper">
        <router-link @click="mobileMenuOpen = false" to="/contact" class="btn-primary w-full">
          <span>{{ t('nav.requestConsultation') }}</span>
          <ArrowRight class="btn-icon" />
        </router-link>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { Lock, Factory, ShoppingBag, HardHat, Ship, Sun as SunIcon, Moon, ChevronDown, Menu, X, ArrowRight, Sparkles } from 'lucide-vue-next';
import BrandLogoIcon from './BrandLogoIcon.vue';
import LanguageSelector from './LanguageSelector.vue';
import PromoRibbon from './PromoRibbon.vue';
import { useTheme } from '../../composables/useTheme';
import { useCampaigns } from '../../composables/useCampaigns';
import { t } from '../../i18n';

const router = useRouter();
const route = useRoute();
const headerRef = ref(null);
const isScrolled = ref(false);
const mobileMenuOpen = ref(false);

const { isDark, toggleTheme } = useTheme();
const { activeCampaigns, showPromoBar } = useCampaigns();

let headerResizeObserver = null;

const syncHeaderMetrics = () => {
  if (typeof document === 'undefined') return;
  document.documentElement.style.setProperty('--promo-offset', showPromoBar.value ? '40px' : '0px');
  if (headerRef.value) {
    const height = Math.ceil(headerRef.value.getBoundingClientRect().height);
    if (height > 0) {
      document.documentElement.style.setProperty('--header-height', `${height}px`);
    }
  }
};

watch(showPromoBar, () => {
  syncHeaderMetrics();
  setTimeout(syncHeaderMetrics, 320);
}, { immediate: true });

const goToFeaturedOffers = () => {
  mobileMenuOpen.value = false;
  if (route.path === '/') {
    const el = document.getElementById('featured-campaign');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
  }
  router.push({ path: '/', hash: '#featured-campaign' });
};

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20;
};

onMounted(() => {
  syncHeaderMetrics();
  window.addEventListener('scroll', handleScroll);
  window.addEventListener('resize', syncHeaderMetrics);
  if (typeof ResizeObserver !== 'undefined' && headerRef.value) {
    headerResizeObserver = new ResizeObserver(() => {
      syncHeaderMetrics();
    });
    headerResizeObserver.observe(headerRef.value);
  }
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
  window.removeEventListener('resize', syncHeaderMetrics);
  if (headerResizeObserver) {
    headerResizeObserver.disconnect();
    headerResizeObserver = null;
  }
});
</script>

<style scoped>
.app-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  transition: all 0.3s ease;
  background-color: transparent;
}

.header-bar {
  padding: 1.15rem 0;
  transition: all 0.3s ease;
  background-color: transparent;
}

.app-header.scrolled .header-bar {
  padding: 0.78rem 0;
  background-color: var(--glass-bg);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--glass-border);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12);
}

.nav-offers-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.38rem 0.85rem;
  border-radius: 9999px;
  background: rgba(245, 158, 11, 0.12);
  border: 1px solid rgba(245, 158, 11, 0.38);
  color: #F59E0B;
  font-size: 0.84rem;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.2s ease;
}

html.light-mode .nav-offers-pill {
  color: #B45309;
  background: rgba(245, 158, 11, 0.12);
  border-color: rgba(217, 119, 6, 0.35);
}

.nav-offers-pill:hover {
  background: rgba(245, 158, 11, 0.2);
  transform: translateY(-1px);
}

.offers-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #F59E0B;
  box-shadow: 0 0 8px #F59E0B;
}

.mobile-offers-link {
  background: rgba(245, 158, 11, 0.1);
  border: 1px solid rgba(245, 158, 11, 0.3);
  color: #F59E0B;
  cursor: pointer;
  width: 100%;
  text-align: left;
}

html.light-mode .mobile-offers-link {
  color: #B45309;
}

.header-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand-logo {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  flex-shrink: 1;
  min-width: 0;
}

.logo-icon-wrapper {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: linear-gradient(135deg, #0284C7, #14B8A6);
  padding: 2px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.logo-icon-inner {
  width: 100%;
  height: 100%;
  background: var(--bg-navy-950);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.3s ease;
}

.logo-shield {
  width: 22px;
  height: 22px;
  color: #38BDF8;
}

.brand-text {
  display: flex;
  flex-direction: column;
  justify-content: center;
  line-height: 1.15;
  min-width: 0;
}

.brand-name {
  font-size: 1.15rem;
  font-weight: 800;
  color: var(--color-text-primary);
  letter-spacing: -0.01em;
  white-space: nowrap;
  line-height: 1.1;
}

.brand-accent {
  color: #38BDF8;
  font-weight: 600;
}

.brand-tagline {
  font-size: 0.6rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-text-secondary);
  font-weight: 600;
  white-space: nowrap;
  line-height: 1.1;
  margin-top: 2px;
}

.brand-rc {
  font-size: 0.55rem;
  font-weight: 700;
  color: #38BDF8;
  letter-spacing: 0.08em;
  white-space: nowrap;
  line-height: 1.1;
  margin-top: 1px;
  opacity: 0.95;
}

/* Desktop Nav */
.desktop-nav {
  display: none;
  align-items: center;
  gap: 2.5rem;
}

@media (min-width: 1024px) {
  .desktop-nav {
    display: flex;
  }
}

.nav-link {
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--color-text-secondary);
  transition: color 0.2s ease;
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.nav-link:hover {
  color: var(--color-text-primary);
}

.nav-link-active {
  color: #0284C7 !important;
  font-weight: 700;
}

.dropdown-wrapper {
  position: relative;
  padding: 0.5rem 0;
}

.dropdown-wrapper:hover .dropdown-menu {
  opacity: 1;
  transform: translateY(0);
  pointer-events: auto;
}

.dropdown-icon {
  width: 16px;
  height: 16px;
  transition: transform 0.3s ease;
}

.dropdown-wrapper:hover .dropdown-icon {
  transform: rotate(180deg);
}

.dropdown-menu {
  position: absolute;
  top: 100%;
  left: -20px;
  width: 290px;
  padding: 0.85rem;
  background: var(--glass-bg);
  backdrop-filter: blur(20px);
  border: 1px solid var(--glass-border);
  border-radius: 16px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  opacity: 0;
  transform: translateY(8px);
  pointer-events: none;
  transition: all 0.2s ease;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.dropdown-item {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.75rem;
  border-radius: 10px;
  transition: background 0.2s ease;
}

.dropdown-item:hover {
  background: rgba(2, 132, 199, 0.08);
}

.item-icon {
  width: 20px;
  height: 20px;
  margin-top: 2px;
  flex-shrink: 0;
}

.item-title {
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--color-text-primary);
}

.item-desc {
  font-size: 0.75rem;
  color: var(--color-text-secondary);
}

/* Desktop CTA */
.desktop-cta {
  display: none;
  align-items: center;
  gap: 1.25rem;
}

@media (min-width: 1024px) {
  .desktop-cta {
    display: flex;
  }
}

.theme-toggle-btn {
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  color: var(--color-text-primary);
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.theme-toggle-btn:hover {
  border-color: #0284C7;
}

.toggle-theme-icon {
  width: 18px;
  height: 18px;
}

.header-btn {
  padding: 0.7rem 1.4rem;
  font-size: 0.925rem;
  border-radius: 10px;
}

.btn-icon {
  width: 16px;
  height: 16px;
}

.mobile-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

@media (min-width: 1024px) {
  .mobile-actions {
    display: none;
  }
}

/* Mobile Toggle */
.mobile-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  color: var(--color-text-primary);
  padding: 0.5rem;
  border-radius: 8px;
  cursor: pointer;
}

.toggle-icon {
  width: 24px;
  height: 24px;
}

/* Mobile Drawer */
.mobile-drawer {
  background: var(--glass-bg);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--glass-border);
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.mobile-lang-wrapper {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--glass-border);
}

.mobile-lang-label {
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--color-text-secondary);
}

@media (min-width: 1024px) {
  .mobile-drawer {
    display: none;
  }
}

.mobile-link {
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-text-primary);
  padding: 0.5rem 0.75rem;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.mobile-link:hover {
  background: rgba(2, 132, 199, 0.1);
  color: #0284C7;
}

.mobile-services-group {
  border-top: 1px solid var(--glass-border);
  padding-top: 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.mobile-group-title {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-text-secondary);
  padding: 0 0.75rem;
}

@media (max-width: 768px) {
  .logo-icon-wrapper {
    width: 40px;
    height: 40px;
  }
  .logo-shield {
    width: 20px;
    height: 20px;
  }
  .brand-name {
    font-size: 0.95rem;
  }
  .brand-tagline {
    font-size: 0.52rem;
    letter-spacing: 0.05em;
  }
  .brand-rc {
    font-size: 0.48rem;
  }
}

@media (max-width: 480px) {
  .brand-logo {
    gap: 0.45rem;
  }
  .logo-icon-wrapper {
    width: 36px;
    height: 36px;
    border-radius: 10px;
  }
  .logo-shield {
    width: 18px;
    height: 18px;
  }
  .brand-name {
    font-size: 0.82rem;
  }
  .brand-tagline {
    font-size: 0.44rem;
    letter-spacing: 0.03em;
  }
  .brand-rc {
    font-size: 0.42rem;
  }
  .mobile-actions {
    gap: 0.35rem;
  }
}

@media (max-width: 360px) {
  .brand-logo {
    gap: 0.35rem;
  }
  .logo-icon-wrapper {
    width: 32px;
    height: 32px;
    border-radius: 8px;
  }
  .logo-shield {
    width: 16px;
    height: 16px;
  }
  .brand-name {
    font-size: 0.74rem;
  }
  .brand-tagline {
    font-size: 0.4rem;
    letter-spacing: 0.02em;
  }
  .brand-rc {
    font-size: 0.4rem;
  }
}

.mobile-cta-wrapper {
  border-top: 1px solid var(--glass-border);
  padding-top: 1rem;
}
</style>
