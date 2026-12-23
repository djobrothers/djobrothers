<template>
  <transition name="ribbon-collapse">
    <div v-if="showPromoBar && currentCampaign" class="promo-ribbon" role="region" aria-label="Featured announcement">
      <div class="container promo-ribbon-inner">
        <transition name="ribbon-fade" mode="out-in">
          <div :key="currentCampaign.id" class="promo-ribbon-content">
            <span class="ribbon-badge">
              <Sparkles class="ribbon-sparkle" />
              <span>{{ currentCampaign.ribbonBadge }}</span>
            </span>

            <span class="ribbon-text">{{ currentCampaign.ribbonText }}</span>

            <button
              type="button"
              class="ribbon-cta"
              @click="handleCtaClick"
            >
              <span>{{ currentCampaign.ribbonCta }}</span>
              <ArrowRight class="ribbon-arrow" />
            </button>
          </div>
        </transition>

        <button
          type="button"
          class="ribbon-close"
          aria-label="Dismiss announcement"
          title="Dismiss announcement"
          @click="dismissPromoBar"
        >
          <X class="close-icon" />
        </button>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { useRouter, useRoute } from 'vue-router';
import { Sparkles, ArrowRight, X } from 'lucide-vue-next';
import { useCampaigns } from '../../composables/useCampaigns';

const router = useRouter();
const route = useRoute();
const { showPromoBar, currentCampaign, dismissPromoBar, enquireAboutCampaign } = useCampaigns();

const handleCtaClick = () => {
  enquireAboutCampaign(currentCampaign.value, router, route);
};
</script>

<style scoped>
.promo-ribbon {
  width: 100%;
  background: linear-gradient(90deg, #072642 0%, #035388 48%, #0B5D63 100%);
  border-bottom: 1px solid rgba(56, 189, 248, 0.28);
  color: #F8FAFC;
  position: relative;
  z-index: 102;
}

.promo-ribbon-inner {
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  min-height: 38px;
  padding-top: 0.42rem;
  padding-bottom: 0.42rem;
  padding-right: 2.5rem;
}

.promo-ribbon-content {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.55rem 0.75rem;
  font-size: 0.8rem;
  line-height: 1.35;
  text-align: center;
}

.ribbon-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.16rem 0.55rem;
  border-radius: 9999px;
  background: rgba(6, 9, 19, 0.42);
  border: 1px solid rgba(255, 255, 255, 0.25);
  color: #7DD3FC;
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
}

.ribbon-sparkle {
  width: 11px;
  height: 11px;
  color: #FBBF24;
}

.ribbon-text {
  color: #F1F5F9;
  font-weight: 500;
}

.ribbon-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  background: rgba(255, 255, 255, 0.14);
  border: 1px solid rgba(255, 255, 255, 0.28);
  color: #FFFFFF;
  font-size: 0.74rem;
  font-weight: 700;
  padding: 0.2rem 0.65rem;
  border-radius: 9999px;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.2s ease;
}

.ribbon-cta:hover {
  background: rgba(255, 255, 255, 0.24);
  transform: translateY(-1px);
}

.ribbon-arrow {
  width: 13px;
  height: 13px;
}

.ribbon-close {
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  background: transparent;
  border: none;
  color: rgba(248, 250, 252, 0.72);
  width: 26px;
  height: 26px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.ribbon-close:hover {
  color: #FFFFFF;
  background: rgba(255, 255, 255, 0.14);
}

.close-icon {
  width: 14px;
  height: 14px;
}

.ribbon-fade-enter-active,
.ribbon-fade-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.ribbon-fade-enter-from {
  opacity: 0;
  transform: translateY(-4px);
}
.ribbon-fade-leave-to {
  opacity: 0;
  transform: translateY(4px);
}

.ribbon-collapse-enter-active,
.ribbon-collapse-leave-active {
  transition: max-height 0.28s ease, opacity 0.25s ease;
  max-height: 100px;
  overflow: hidden;
}
.ribbon-collapse-enter-from,
.ribbon-collapse-leave-to {
  max-height: 0;
  opacity: 0;
}

@media (max-width: 768px) {
  .promo-ribbon-inner {
    justify-content: flex-start;
    padding-right: 2.25rem;
  }
  .promo-ribbon-content {
    justify-content: flex-start;
    text-align: left;
    font-size: 0.74rem;
    gap: 0.35rem 0.5rem;
  }
  .ribbon-text {
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
    flex: 1 1 160px;
  }
}

@media (max-width: 480px) {
  .ribbon-badge {
    display: none;
  }
  .ribbon-cta {
    font-size: 0.7rem;
    padding: 0.16rem 0.55rem;
  }
}
</style>
