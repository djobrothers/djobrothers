<template>
  <div
    class="spotlight-wrapper"
    @mouseenter="isHovered = true"
    @mouseleave="isHovered = false"
  >
    <!-- Active Campaign Spotlight Card -->
    <div
      v-if="currentCampaign"
      :class="['spotlight-card', `accent-${currentCampaign.accent || 'amber'}`]"
    >
      <!-- Pronounced Accent Top Hairline -->
      <div class="accent-top-bar"></div>

      <!-- Top Header: Badge + Responsive Counter Pill & Controls -->
      <div class="spotlight-header">
        <div class="spotlight-badge">
          <span class="pulse-dot"></span>
          <span class="badge-label">{{ currentCampaign.badge }}</span>
        </div>

        <div v-if="activeCampaigns.length > 1" class="spotlight-nav">
          <div class="slide-counter-pill" aria-live="polite">
            <span class="counter-current">{{ formatIndex(currentIndex) }}</span>
            <span class="counter-sep">/</span>
            <span class="counter-total">{{ formatIndex(activeCampaigns.length - 1, true) }}</span>
          </div>
          <div class="nav-btn-group">
            <button
              type="button"
              class="nav-icon-btn"
              aria-label="Previous slide"
              @click="handlePrev"
            >
              <ChevronLeft class="nav-icon" />
            </button>
            <button
              type="button"
              class="nav-icon-btn"
              aria-label="Next slide"
              @click="handleNext"
            >
              <ChevronRight class="nav-icon" />
            </button>
          </div>
        </div>
      </div>

      <!-- Animated Slide Body -->
      <transition name="slide-fade" mode="out-in">
        <div :key="currentCampaign.id" class="spotlight-slide">
          <!-- Pronounced Orientation-Aware Media Stage (End-to-End Full Bleed on Mobile) -->
          <div
            :class="[
              'media-stage',
              currentCampaign.orientation === 'portrait' ? 'is-portrait' : 'is-landscape'
            ]"
            @touchstart.passive="onTouchStart"
            @touchend.passive="onTouchEnd"
          >
            <!-- Ambient Blurred Cinema Backdrop for Portrait Photos & Vertical Videos (Eliminates Black Bars) -->
            <img
              v-if="currentCampaign.orientation === 'portrait' && currentCampaign.posterUrl"
              :src="currentCampaign.posterUrl"
              alt=""
              aria-hidden="true"
              class="ambient-backdrop"
            />

            <!-- Video Media -->
            <template v-if="currentCampaign.mediaType === 'video' && !mediaError">
              <video
                ref="videoRef"
                :class="[
                  'media-element media-video',
                  currentCampaign.orientation === 'portrait' ? 'media-portrait' : 'media-landscape'
                ]"
                :src="currentCampaign.mediaUrl"
                :poster="currentCampaign.posterUrl"
                autoplay
                loop
                :muted="isMuted"
                playsinline
                preload="metadata"
                @error="handleMediaError"
                @play="isPlaying = true"
                @pause="isPlaying = false"
              ></video>

              <!-- Floating Video Controls -->
              <div class="video-controls">
                <button
                  type="button"
                  class="media-ctrl-btn"
                  :aria-label="isPlaying ? 'Pause video' : 'Play video'"
                  :title="isPlaying ? 'Pause video' : 'Play video'"
                  @click="togglePlay"
                >
                  <Pause v-if="isPlaying" class="ctrl-icon" />
                  <Play v-else class="ctrl-icon" />
                </button>
                <button
                  type="button"
                  class="media-ctrl-btn"
                  :aria-label="isMuted ? 'Unmute video' : 'Mute video'"
                  :title="isMuted ? 'Unmute video' : 'Mute video'"
                  @click="toggleMute"
                >
                  <VolumeX v-if="isMuted" class="ctrl-icon" />
                  <Volume2 v-else class="ctrl-icon" />
                </button>
              </div>
            </template>

            <!-- Image Media (or Video Fallback Poster) -->
            <template v-else>
              <img
                v-if="!imageLoadFailed"
                :src="currentCampaign.mediaType === 'video' ? currentCampaign.posterUrl : currentCampaign.mediaUrl"
                :alt="currentCampaign.mediaAlt || currentCampaign.title"
                :class="[
                  'media-element media-image',
                  currentCampaign.orientation === 'portrait' ? 'media-portrait' : 'media-landscape'
                ]"
                loading="eager"
                @error="imageLoadFailed = true"
              />
              <div v-else class="media-fallback">
                <Sparkles class="fallback-icon" />
                <span>DJO Brothers Featured Asset</span>
              </div>
            </template>

            <!-- Subtle Editorial Edge Scrim -->
            <div class="media-scrim"></div>

            <!-- Floating Top-Left Media Status Pill -->
            <div v-if="currentCampaign.mediaTag" class="media-tag">
              <Film v-if="currentCampaign.mediaType === 'video'" class="media-tag-icon" />
              <Sparkles v-else class="media-tag-icon" />
              <span>{{ currentCampaign.mediaTag }}</span>
            </div>

            <!-- Responsive Segmented Progress Indicator Bar inside Media Stage -->
            <div
              v-if="activeCampaigns.length > 1"
              class="media-progress-bar"
              role="tablist"
              aria-label="Gallery slides progress"
            >
              <button
                v-for="(camp, idx) in activeCampaigns"
                :key="camp.id"
                type="button"
                role="tab"
                :aria-selected="idx === currentIndex"
                :aria-label="`View slide ${idx + 1} of ${activeCampaigns.length}: ${camp.title}`"
                :class="['progress-segment', { active: idx === currentIndex, passed: idx < currentIndex }]"
                @click="handleSelectSlide(idx)"
              >
                <span class="segment-fill"></span>
              </button>
            </div>
          </div>

          <!-- Classic Interactive Asset Thumbnail Strip -->
          <div v-if="activeCampaigns.length > 1" class="thumb-strip" role="group" aria-label="Asset gallery thumbnails">
            <button
              v-for="(camp, idx) in activeCampaigns"
              :key="camp.id"
              type="button"
              :class="['thumb-item', { active: idx === currentIndex }]"
              :aria-label="`Jump to ${camp.mediaTag || camp.title}`"
              :title="camp.mediaTag || camp.title"
              @click="handleSelectSlide(idx)"
            >
              <img
                :src="camp.posterUrl || camp.mediaUrl"
                :alt="camp.mediaTag || camp.title"
                class="thumb-img"
                loading="lazy"
              />
              <span v-if="camp.mediaType === 'video'" class="thumb-video-badge" aria-hidden="true">
                <Play class="thumb-play-icon" />
              </span>
            </button>
          </div>

          <!-- Editorial Offer Copy -->
          <div class="spotlight-copy">
            <h3 class="spotlight-title">{{ currentCampaign.title }}</h3>
            <p class="spotlight-subtitle">{{ currentCampaign.subtitle }}</p>

            <!-- Key Highlights / Specs -->
            <div v-if="currentCampaign.highlights && currentCampaign.highlights.length" class="highlights-row">
              <span
                v-for="(item, idx) in currentCampaign.highlights"
                :key="idx"
                class="highlight-chip"
              >
                <CheckCircle2 class="chip-icon" />
                <span>{{ item }}</span>
              </span>
            </div>
          </div>

          <!-- Footer: Value Tag + Dots + Primary CTA to Enquiry Form -->
          <div class="spotlight-footer">
            <div class="footer-meta">
              <span v-if="currentCampaign.offerTag" class="offer-tag">
                {{ currentCampaign.offerTag }}
              </span>

              <div v-if="activeCampaigns.length > 1" class="slide-dots" aria-hidden="true">
                <button
                  v-for="(camp, idx) in activeCampaigns"
                  :key="camp.id"
                  type="button"
                  :class="['dot-btn', { active: idx === currentIndex }]"
                  @click="handleSelectSlide(idx)"
                >
                  <span class="dot-visual"></span>
                </button>
              </div>
            </div>

            <button
              type="button"
              class="btn-primary spotlight-cta"
              @click="handleEnquire"
            >
              <span>{{ currentCampaign.ctaText || 'Request Quote' }}</span>
              <ArrowRight class="cta-icon" />
            </button>
          </div>
        </div>
      </transition>
      <!-- Semantic indexable listing of all active advert slides for search engine crawlers & screen readers -->
      <section v-if="activeCampaigns.length > 1" class="sr-only-seo" aria-label="All featured asset views">
        <article v-for="camp in activeCampaigns" :key="`seo-${camp.id}`">
          <h4>{{ camp.title }}</h4>
          <p>{{ camp.subtitle }}</p>
          <p v-if="camp.offerTag">{{ camp.offerTag }}</p>
          <router-link :to="{ path: '/contact', query: { service: camp.targetService, campaign: camp.id } }">
            {{ camp.ctaText || 'Enquire Now' }} — {{ camp.title }}
          </router-link>
        </article>
      </section>
    </div>

    <!-- Classic Engineering Operations Hub Fallback when campaigns are turned off -->
    <div v-else class="glass-panel classic-hub-card">
      <div class="hub-header">
        <div class="hub-live-status">
          <div class="hub-live-dot"></div>
          <span class="hub-status-label">{{ t('home.hub.statusLabel') }}</span>
        </div>
        <span class="hub-status-badge">{{ t('home.hub.matrixActive') }}</span>
      </div>

      <div class="hub-node-box">
        <div class="hub-node-target">
          <span>{{ t('home.hub.scopeLabel') }}</span>
          <span class="hub-target-status">{{ t('home.hub.operational') }}</span>
        </div>

        <div class="hub-node-grid">
          <div class="hub-node-card">
            <div class="hub-node-title">
              <span>{{ t('home.hub.radarTitle') }}</span>
              <Radio class="hub-node-icon text-sky" />
            </div>
            <div class="hub-node-val">{{ t('home.hub.radarSub') }}</div>
          </div>

          <div class="hub-node-card">
            <div class="hub-node-title">
              <span>{{ t('home.hub.fleetTitle') }}</span>
              <Ship class="hub-node-icon text-teal" />
            </div>
            <div class="hub-node-val">{{ t('home.hub.fleetSub') }}</div>
          </div>

          <div class="hub-node-card">
            <div class="hub-node-title">
              <span>{{ t('home.hub.factoryTitle') }}</span>
              <Factory class="hub-node-icon text-emerald" />
            </div>
            <div class="hub-node-val">{{ t('home.hub.factorySub') }}</div>
          </div>

          <div class="hub-node-card">
            <div class="hub-node-title">
              <span>{{ t('home.hub.cyberTitle') }}</span>
              <Lock class="hub-node-icon text-indigo" />
            </div>
            <div class="hub-node-val">{{ t('home.hub.cyberSub') }}</div>
          </div>
        </div>

        <div class="hub-node-ai">
          <div class="hub-ai-label">
            <Cpu class="hub-ai-icon" />
            <span>{{ t('home.hub.aiLabel') }}</span>
          </div>
          <span class="hub-ai-time">{{ t('home.hub.aiTime') }}</span>
        </div>
      </div>

      <div class="hub-footer">
        <router-link to="/services" class="btn-primary w-full justify-center">
          <Wrench class="cta-icon" />
          <span>{{ t('home.hub.btnExplore') }}</span>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Film,
  Sparkles,
  Radio,
  Ship,
  Factory,
  Lock,
  Cpu,
  Wrench,
} from 'lucide-vue-next';
import { useCampaigns } from '../../composables/useCampaigns';
import { t } from '../../i18n';

const router = useRouter();
const route = useRoute();

const {
  campaignSettings,
  activeCampaigns,
  currentCampaign,
  currentIndex,
  setCampaignIndex,
  nextCampaign,
  prevCampaign,
  enquireAboutCampaign,
} = useCampaigns();

const isHovered = ref(false);
const isPlaying = ref(true);
const isMuted = ref(true);
const mediaError = ref(false);
const imageLoadFailed = ref(false);
const videoRef = ref(null);

let rotationTimer = null;
let touchStartX = 0;
let touchStartY = 0;

const formatIndex = (zeroBasedIdx, isCount = false) => {
  const num = isCount
    ? zeroBasedIdx + 1
    : (zeroBasedIdx % Math.max(activeCampaigns.value.length, 1)) + 1;
  return String(num).padStart(2, '0');
};

const resetMediaState = () => {
  mediaError.value = false;
  imageLoadFailed.value = false;
  isPlaying.value = true;
  isMuted.value = true;
};

watch(
  () => currentCampaign.value?.id,
  () => {
    resetMediaState();
  }
);

const startAutoRotate = () => {
  stopAutoRotate();
  const interval = campaignSettings.autoPlayIntervalMs;
  if (!interval || interval <= 0 || activeCampaigns.value.length <= 1) return;

  rotationTimer = setInterval(() => {
    if (isHovered.value || (!isMuted.value && currentCampaign.value?.mediaType === 'video')) {
      return;
    }
    nextCampaign();
  }, interval);
};

const stopAutoRotate = () => {
  if (rotationTimer) {
    clearInterval(rotationTimer);
    rotationTimer = null;
  }
};

const handleNext = () => {
  nextCampaign();
  startAutoRotate();
};

const handlePrev = () => {
  prevCampaign();
  startAutoRotate();
};

const handleSelectSlide = (idx) => {
  setCampaignIndex(idx);
  startAutoRotate();
};

// Mobile touch swipe navigation on media stage
const onTouchStart = (e) => {
  if (!e.touches || !e.touches.length) return;
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
};

const onTouchEnd = (e) => {
  if (!e.changedTouches || !e.changedTouches.length || activeCampaigns.value.length <= 1) return;
  const dx = e.changedTouches[0].clientX - touchStartX;
  const dy = e.changedTouches[0].clientY - touchStartY;
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
    if (dx < 0) handleNext();
    else handlePrev();
  }
};

const togglePlay = () => {
  const el = videoRef.value;
  if (!el) return;
  if (el.paused) {
    el.play().catch(() => {});
  } else {
    el.pause();
  }
};

const toggleMute = () => {
  isMuted.value = !isMuted.value;
  if (videoRef.value) {
    videoRef.value.muted = isMuted.value;
  }
};

const handleMediaError = () => {
  mediaError.value = true;
};

const handleEnquire = () => {
  enquireAboutCampaign(currentCampaign.value, router, route);
};

onMounted(() => {
  startAutoRotate();
});

onUnmounted(() => {
  stopAutoRotate();
});
</script>

<style scoped>
.spotlight-wrapper {
  width: 100%;
  max-width: 100%;
  min-width: 0;
  box-sizing: border-box;
}

.spotlight-card {
  position: relative;
  overflow: hidden;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  box-sizing: border-box;
  padding: 1.75rem;
  border-radius: 24px;
  background: var(--glass-bg);
  backdrop-filter: var(--glass-backdrop);
  -webkit-backdrop-filter: var(--glass-backdrop);
  border: 1.5px solid var(--spotlight-border, var(--color-border-glow));
  box-shadow: 0 28px 65px -14px rgba(0, 0, 0, 0.55), 0 0 40px var(--spotlight-glow, rgba(56, 189, 248, 0.14));
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
  transition: background-color 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
}

html.light-mode .spotlight-card {
  box-shadow: 0 26px 55px -15px rgba(15, 23, 42, 0.16), 0 0 32px var(--spotlight-glow, rgba(2, 132, 199, 0.1));
}

/* Campaign Accent Color System */
.accent-amber {
  --spotlight-accent: #F59E0B;
  --spotlight-accent-soft: rgba(245, 158, 11, 0.15);
  --spotlight-border: rgba(245, 158, 11, 0.44);
  --spotlight-glow: rgba(245, 158, 11, 0.14);
  --spotlight-bar: linear-gradient(90deg, #F59E0B, #FBBF24, #0284C7);
}

.accent-sky {
  --spotlight-accent: #38BDF8;
  --spotlight-accent-soft: rgba(56, 189, 248, 0.15);
  --spotlight-border: rgba(56, 189, 248, 0.44);
  --spotlight-glow: rgba(56, 189, 248, 0.16);
  --spotlight-bar: linear-gradient(90deg, #0284C7, #38BDF8, #14B8A6);
}

.accent-teal {
  --spotlight-accent: #14B8A6;
  --spotlight-accent-soft: rgba(20, 184, 166, 0.15);
  --spotlight-border: rgba(20, 184, 166, 0.44);
  --spotlight-glow: rgba(20, 184, 166, 0.15);
  --spotlight-bar: linear-gradient(90deg, #0D9488, #2DD4BF, #0284C7);
}

.accent-indigo {
  --spotlight-accent: #818CF8;
  --spotlight-accent-soft: rgba(129, 140, 248, 0.15);
  --spotlight-border: rgba(129, 140, 248, 0.44);
  --spotlight-glow: rgba(129, 140, 248, 0.15);
  --spotlight-bar: linear-gradient(90deg, #4F46E5, #818CF8, #38BDF8);
}

html.light-mode .accent-amber {
  --spotlight-accent: #B45309;
  --spotlight-accent-soft: rgba(245, 158, 11, 0.13);
}
html.light-mode .accent-sky {
  --spotlight-accent: #0369A1;
  --spotlight-accent-soft: rgba(2, 132, 199, 0.12);
}
html.light-mode .accent-teal {
  --spotlight-accent: #0F766E;
  --spotlight-accent-soft: rgba(13, 148, 136, 0.12);
}
html.light-mode .accent-indigo {
  --spotlight-accent: #4338CA;
  --spotlight-accent-soft: rgba(79, 70, 229, 0.12);
}

.accent-top-bar {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: var(--spotlight-bar);
  z-index: 2;
}

/* Header Bar */
.spotlight-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  box-sizing: border-box;
}

.spotlight-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.36rem 0.85rem;
  border-radius: 9999px;
  background: var(--spotlight-accent-soft);
  border: 1px solid var(--spotlight-border);
  color: var(--spotlight-accent);
  font-size: 0.74rem;
  font-weight: 800;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  flex: 0 1 auto;
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
}

.badge-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.pulse-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: var(--spotlight-accent);
  box-shadow: 0 0 10px var(--spotlight-accent);
  flex-shrink: 0;
}

.spotlight-nav {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;
}

.slide-counter-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.22rem;
  padding: 0.3rem 0.65rem;
  border-radius: 9999px;
  background: var(--bg-navy-900);
  border: 1px solid var(--glass-border);
  font-size: 0.76rem;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  flex-shrink: 0;
}

.counter-current {
  color: var(--spotlight-accent);
}

.counter-sep {
  color: var(--color-text-muted);
  font-weight: 600;
}

.counter-total {
  color: var(--color-text-secondary);
}

.nav-btn-group {
  display: flex;
  align-items: center;
  gap: 0.35rem;
}

.nav-icon-btn {
  width: 34px;
  height: 34px;
  border-radius: 9px;
  border: 1px solid var(--glass-border);
  background: var(--bg-navy-900);
  color: var(--color-text-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  transition: all 0.2s ease;
}

.nav-icon-btn:hover {
  border-color: var(--spotlight-accent);
  color: var(--spotlight-accent);
  transform: translateY(-1px);
}

.nav-icon {
  width: 16px;
  height: 16px;
}

/* Slide Content Wrapper */
.spotlight-slide {
  display: flex;
  flex-direction: column;
  gap: 1.05rem;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  box-sizing: border-box;
}

/* Pronounced Orientation-Aware Media Stage */
.media-stage {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  min-height: 300px;
  border-radius: 16px;
  overflow: hidden;
  background: #060A14;
  border: 1px solid var(--glass-border);
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Ambient blurred backdrop for portrait photos & vertical videos */
.ambient-backdrop {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: blur(24px) brightness(0.42) saturate(1.25);
  transform: scale(1.18);
  pointer-events: none;
  z-index: 0;
}

.media-element {
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
  display: block;
}

/* Landscape assets fill edge-to-edge cleanly */
.media-landscape {
  object-fit: cover;
  object-position: center;
}

/* Portrait photos & vertical videos show uncropped with cinema depth */
.media-portrait {
  object-fit: contain;
  object-position: center;
  filter: drop-shadow(0 14px 32px rgba(0, 0, 0, 0.65));
}

/* Subtle live color & clarity boost for field video footage */
.media-video {
  filter: contrast(1.08) saturate(1.1) brightness(1.02) drop-shadow(0 14px 32px rgba(0, 0, 0, 0.65));
}

.media-image.media-landscape {
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.spotlight-card:hover .media-image.media-landscape {
  transform: scale(1.035);
}

.media-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    rgba(6, 9, 19, 0.72) 0%,
    rgba(6, 9, 19, 0.04) 36%,
    rgba(6, 9, 19, 0.28) 100%
  );
  pointer-events: none;
  z-index: 2;
}

.media-tag {
  position: absolute;
  top: 0.85rem;
  left: 0.85rem;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.35rem 0.78rem;
  border-radius: 9999px;
  background: rgba(6, 9, 19, 0.78);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.22);
  color: #F8FAFC;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  z-index: 3;
}

.media-tag-icon {
  width: 13px;
  height: 13px;
  color: #38BDF8;
}

.video-controls {
  position: absolute;
  bottom: 1.4rem;
  right: 0.85rem;
  display: flex;
  align-items: center;
  gap: 0.45rem;
  z-index: 4;
}

.media-ctrl-btn {
  width: 36px;
  height: 36px;
  border-radius: 9999px;
  background: rgba(6, 9, 19, 0.82);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.26);
  color: #FFFFFF;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.media-ctrl-btn:hover {
  background: rgba(2, 132, 199, 0.92);
  border-color: rgba(255, 255, 255, 0.48);
}

.ctrl-icon {
  width: 15px;
  height: 15px;
}

/* Segmented Story-Style Progress Bar along bottom edge of media */
.media-progress-bar {
  position: absolute;
  left: 0.85rem;
  right: 0.85rem;
  bottom: 0.65rem;
  display: flex;
  align-items: center;
  gap: 0.38rem;
  z-index: 4;
}

.progress-segment {
  flex: 1;
  height: 18px;
  padding: 7px 0;
  background: transparent;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
}

.segment-fill {
  display: block;
  width: 100%;
  height: 3.5px;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.3);
  transition: background-color 0.25s ease, transform 0.2s ease;
}

.progress-segment.passed .segment-fill {
  background: rgba(255, 255, 255, 0.74);
}

.progress-segment.active .segment-fill {
  background: var(--spotlight-accent);
  box-shadow: 0 0 10px var(--spotlight-accent);
  height: 4.5px;
}

/* Classic Asset Thumbnail Filmstrip */
.thumb-strip {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 0.45rem;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  box-sizing: border-box;
}

.thumb-item {
  position: relative;
  aspect-ratio: 16 / 10;
  border-radius: 9px;
  overflow: hidden;
  border: 2px solid transparent;
  padding: 0;
  background: #070C18;
  cursor: pointer;
  opacity: 0.62;
  transition: all 0.2s ease;
}

.thumb-item:hover {
  opacity: 0.92;
  transform: translateY(-1px);
}

.thumb-item.active {
  opacity: 1;
  border-color: var(--spotlight-accent);
  box-shadow: 0 0 0 2px var(--spotlight-accent-soft);
}

.thumb-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.thumb-video-badge {
  position: absolute;
  inset: 0;
  background: rgba(6, 9, 19, 0.42);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #FFFFFF;
}

.thumb-play-icon {
  width: 14px;
  height: 14px;
  fill: #FFFFFF;
}

.media-fallback {
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #0B162C, #08262B);
  color: #CBD5E1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-size: 0.9rem;
  font-weight: 600;
}

.fallback-icon {
  width: 30px;
  height: 30px;
  color: #38BDF8;
}

/* Copy Section */
.spotlight-copy {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  box-sizing: border-box;
}

.spotlight-title {
  font-size: 1.48rem;
  font-weight: 800;
  color: var(--color-text-primary);
  line-height: 1.24;
  letter-spacing: -0.02em;
  overflow-wrap: break-word;
  word-wrap: break-word;
}

.spotlight-subtitle {
  font-size: 0.93rem;
  color: var(--color-text-secondary);
  line-height: 1.58;
  overflow-wrap: break-word;
  word-wrap: break-word;
}

.highlights-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding-top: 0.15rem;
}

.highlight-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.38rem;
  padding: 0.34rem 0.7rem;
  border-radius: 8px;
  background: var(--bg-navy-900);
  border: 1px solid var(--glass-border);
  font-size: 0.77rem;
  font-weight: 600;
  color: var(--color-text-primary);
}

.chip-icon {
  width: 14px;
  height: 14px;
  color: var(--spotlight-accent);
  flex-shrink: 0;
}

/* Footer */
.spotlight-footer {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  padding-top: 0.95rem;
  border-top: 1px solid var(--glass-border);
  width: 100%;
  max-width: 100%;
  min-width: 0;
  box-sizing: border-box;
}

.footer-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem 0.65rem;
  width: 100%;
  min-width: 0;
}

.offer-tag {
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--spotlight-accent);
  min-width: 0;
  overflow-wrap: break-word;
}

.slide-dots {
  display: flex;
  align-items: center;
  gap: 0.18rem;
  flex-shrink: 0;
}

.dot-btn {
  padding: 6px 3px;
  background: transparent;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.dot-visual {
  display: block;
  height: 7px;
  width: 7px;
  border-radius: 9999px;
  background: var(--color-text-muted);
  opacity: 0.42;
  transition: all 0.25s ease;
}

.dot-btn.active .dot-visual {
  width: 24px;
  background: var(--spotlight-accent);
  opacity: 1;
}

.spotlight-cta {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
  padding: 0.95rem 1.5rem;
  font-size: 0.98rem;
  font-weight: 700;
  border-radius: 12px;
  margin: 0;
}

.cta-icon {
  width: 17px;
  height: 17px;
}

/* Classic Engineering Operations Hub Fallback Styles */
.classic-hub-card {
  padding: 1.75rem;
  border-color: var(--color-border-glow);
}

.hub-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid var(--glass-border);
  gap: 0.5rem;
  flex-wrap: wrap;
}

.hub-live-status {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.hub-live-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: #10B981;
  box-shadow: 0 0 10px #10B981;
}

.hub-status-label {
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--color-text-primary);
}

.hub-status-badge {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--color-electric-500);
  background: rgba(2, 132, 199, 0.14);
  padding: 0.25rem 0.6rem;
  border-radius: 6px;
}

.hub-node-box {
  padding: 1.25rem 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.hub-node-target {
  display: flex;
  justify-content: space-between;
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--color-text-secondary);
}

.hub-target-status {
  color: #10B981;
}

.hub-node-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.85rem;
}

.hub-node-card {
  padding: 0.85rem;
  background: var(--bg-navy-900);
  border: 1px solid var(--glass-border);
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.hub-node-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.775rem;
  font-weight: 700;
  color: var(--color-text-primary);
}

.hub-node-icon {
  width: 16px;
  height: 16px;
}

.hub-node-val {
  font-size: 0.725rem;
  color: var(--color-text-muted);
}

.hub-node-ai {
  padding: 0.85rem 1rem;
  background: linear-gradient(90deg, rgba(2, 132, 199, 0.1), rgba(13, 148, 136, 0.1));
  border: 1px solid var(--glass-border);
  border-radius: 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.8125rem;
  gap: 0.5rem;
}

.hub-ai-label {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-weight: 700;
  color: var(--color-text-primary);
}

.hub-ai-icon {
  width: 18px;
  height: 18px;
  color: var(--color-electric-500);
  flex-shrink: 0;
}

.hub-ai-time {
  font-size: 0.75rem;
  color: var(--color-electric-500);
  font-weight: 700;
  white-space: nowrap;
}

.hub-footer {
  padding-top: 1rem;
  border-top: 1px solid var(--glass-border);
}

.sr-only-seo {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* Slide Cross-Fade Transition */
.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: opacity 0.28s ease, transform 0.28s ease;
}
.slide-fade-enter-from {
  opacity: 0;
  transform: translateY(6px);
}
.slide-fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

/* ===================================================
   Mobile & Tablet Edge-to-End Full-Bleed Showcase
   =================================================== */
@media (max-width: 768px) {
  .spotlight-card {
    padding: 0;
    border-radius: 0;
    border-left: none;
    border-right: none;
    gap: 0;
  }

  .spotlight-header {
    padding: 0.95rem 1.25rem 0.8rem;
    gap: 0.6rem;
  }

  .spotlight-slide {
    gap: 0;
  }

  /* End-to-End Full-Width Images & Videos on Mobile */
  .media-stage {
    width: 100%;
    border-radius: 0;
    border-left: none;
    border-right: none;
    aspect-ratio: 16 / 10;
    min-height: 250px;
  }

  /* Taller stage for vertical rig derrick, mud vessel & drilling video on mobile */
  .media-stage.is-portrait {
    aspect-ratio: 4 / 3;
    min-height: 295px;
  }

  .thumb-strip {
    padding: 0.7rem 1.25rem 0;
    gap: 0.4rem;
  }

  .spotlight-copy {
    padding: 0.95rem 1.25rem 0.9rem;
    gap: 0.6rem;
  }

  .spotlight-footer {
    padding: 0.9rem 1.25rem 1.25rem;
    gap: 0.85rem;
  }
}

@media (max-width: 640px) {
  .spotlight-header {
    padding: 0.85rem 1.15rem 0.72rem;
    gap: 0.5rem;
  }

  .spotlight-badge {
    font-size: 0.66rem;
    padding: 0.3rem 0.65rem;
    gap: 0.4rem;
  }

  .slide-counter-pill {
    font-size: 0.72rem;
    padding: 0.28rem 0.58rem;
  }

  .nav-icon-btn {
    width: 34px;
    height: 34px;
  }

  .media-stage {
    min-height: 235px;
  }

  .media-stage.is-portrait {
    aspect-ratio: 4 / 3;
    min-height: 280px;
  }

  .media-tag {
    font-size: 0.66rem;
    padding: 0.28rem 0.65rem;
    top: 0.7rem;
    left: 0.75rem;
  }

  .video-controls {
    bottom: 1.25rem;
    right: 0.75rem;
  }

  .media-ctrl-btn {
    width: 34px;
    height: 34px;
  }

  .thumb-strip {
    padding: 0.65rem 1.15rem 0;
    gap: 0.35rem;
  }

  .thumb-item {
    border-radius: 7px;
  }

  .spotlight-copy {
    padding: 0.9rem 1.15rem 0.85rem;
  }

  .spotlight-title {
    font-size: 1.26rem;
  }

  .spotlight-subtitle {
    font-size: 0.86rem;
  }

  .highlight-chip {
    font-size: 0.74rem;
    padding: 0.3rem 0.6rem;
  }

  .spotlight-footer {
    padding: 0.85rem 1.15rem 1.15rem;
  }

  .offer-tag {
    font-size: 0.78rem;
  }

  .spotlight-cta {
    padding: 0.88rem 1.2rem;
    font-size: 0.925rem;
  }
}

@media (max-width: 380px) {
  .spotlight-header {
    padding: 0.8rem 1rem 0.65rem;
    gap: 0.4rem;
  }

  .spotlight-badge {
    font-size: 0.62rem;
    padding: 0.26rem 0.55rem;
  }

  .slide-counter-pill {
    font-size: 0.68rem;
    padding: 0.24rem 0.5rem;
  }

  .nav-icon-btn {
    width: 30px;
    height: 30px;
  }

  .media-stage {
    min-height: 215px;
  }

  .media-stage.is-portrait {
    min-height: 260px;
  }

  .thumb-strip {
    padding: 0.55rem 1rem 0;
    gap: 0.3rem;
  }

  .spotlight-copy {
    padding: 0.85rem 1rem 0.8rem;
  }

  .spotlight-title {
    font-size: 1.16rem;
  }

  .spotlight-footer {
    padding: 0.8rem 1rem 1.05rem;
  }
}
</style>
