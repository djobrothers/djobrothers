<template>
  <div class="page-wrapper">
    <!-- Banner -->
    <section class="page-banner bg-tech-grid">
      <div class="container">
        <div class="banner-content space-y-4">
          <div class="badge-tech">{{ t('contactPage.badge') }}</div>
          <h1 class="page-title">{{ t('contactPage.heroTitle') }} <span class="gradient-text">{{ t('contactPage.heroTitleHighlight') }}</span></h1>
          <p class="page-subtitle">{{ t('contactPage.heroDesc') }}</p>
        </div>
      </div>
    </section>

    <!-- Main Section -->
    <section class="section-padding container">
      <div class="grid lg-grid-cols-12 gap-12 items-start">
        
        <!-- Info Column -->
        <div class="col-span-5 space-y-8">
          <div class="glass-panel info-card">
            <h3 class="card-title pb-5 border-b">{{ t('contactPage.hqTitle') }}</h3>
            
            <ul class="info-list">

              <li class="info-item">
                <div class="info-icon-box"><MapPin class="icon text-sky" /></div>
                <div>
                  <h4 class="info-title">{{ t('contactPage.addressTitle') }}</h4>
                  <p class="info-desc">54 Enerhen Road, Enerhen,<br />Warri, Delta State, Nigeria</p>
                </div>
              </li>

              <li class="info-item">
                <div class="info-icon-box"><Phone class="icon text-sky" /></div>
                <div>
                  <h4 class="info-title">{{ t('contactPage.phoneTitle') }}</h4>
                  <p class="info-desc">+234 905 197 4366</p>
                </div>
              </li>

              <li class="info-item">
                <div class="info-icon-box"><Mail class="icon text-sky" /></div>
                <div>
                  <h4 class="info-title">{{ t('contactPage.emailTitle') }}</h4>
                  <p class="info-desc">contact@djobrothers.com</p>
                </div>
              </li>

              <li class="info-item">
                <div class="info-icon-box teal-box"><Clock class="icon text-teal" /></div>
                <div>
                  <h4 class="info-title">{{ t('contactPage.hoursTitle') }}</h4>
                  <p class="info-desc">{{ t('contactPage.hoursVal') }}</p>
                  <span class="sla-tag">{{ t('contactPage.slaTag') }}</span>
                </div>
              </li>
            </ul>
          </div>

          <div class="priority-box">
            <div class="flex items-center gap-2 text-sky font-bold text-sm">
              <ShieldCheck class="w-5 h-5 text-sky" />
              <span>{{ t('contactPage.priorityTitle') }}</span>
            </div>
            <p class="text-xs text-muted leading-relaxed">
              {{ t('contactPage.priorityDesc') }}
            </p>
          </div>
        </div>

        <!-- Form Column -->
        <div class="col-span-7">
          <EnquiryForm :initialService="selectedService" />
        </div>

      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import { MapPin, Phone, Mail, Clock, ShieldCheck } from 'lucide-vue-next';
import EnquiryForm from '../components/contact/EnquiryForm.vue';
import { useCampaigns } from '../composables/useCampaigns';
import { t } from '../i18n';

const route = useRoute();
const { getCampaignById, setSelectedOffer } = useCampaigns();
const selectedService = ref('Cybersecurity Consultation');

const syncFromQuery = () => {
  if (route.query.campaign) {
    const campaign = getCampaignById(String(route.query.campaign));
    if (campaign) {
      selectedService.value = campaign.targetService;
      setSelectedOffer(campaign);
      return;
    }
  }
  if (route.query.service) {
    selectedService.value = String(route.query.service);
  }
};

onMounted(() => { syncFromQuery(); });
watch(() => [route.query.service, route.query.campaign], () => { syncFromQuery(); });
</script>

<style scoped>
.page-wrapper { padding-top: calc(5rem + var(--promo-offset, 0px)); padding-bottom: 5rem; }
.page-banner { padding: 4rem 0; background: var(--bg-navy-950); border-bottom: 1px solid var(--glass-border); transition: background-color 0.3s ease; }
.banner-content { max-width: 800px; display: flex; flex-direction: column; gap: 1rem; }
.page-title { font-size: 3rem; font-weight: 800; color: var(--color-text-primary); line-height: 1.1; }
.page-subtitle { font-size: 1.15rem; color: var(--color-text-secondary); line-height: 1.6; }

.info-card { padding: 2.5rem; border-color: var(--glass-border); background: var(--glass-bg); border-radius: 20px; }
.card-title { font-size: 1.5rem; font-weight: 800; color: var(--color-text-primary); }
.border-b { border-bottom: 1px solid var(--glass-border); }

.info-list { list-style: none; display: flex; flex-direction: column; gap: 2rem; margin-top: 1.75rem; }
.info-item { display: flex; gap: 1.25rem; align-items: flex-start; }
.info-icon-box { width: 44px; height: 44px; border-radius: 12px; background: rgba(2, 132, 199, 0.1); border: 1px solid rgba(2, 132, 199, 0.25); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.teal-box { background: rgba(13, 148, 136, 0.1); border: 1px solid rgba(13, 148, 136, 0.25); }
.icon { width: 22px; height: 22px; }

.info-title { font-size: 1.05rem; font-weight: 700; color: var(--color-text-primary); }
.info-desc { font-size: 0.9rem; color: var(--color-text-secondary); margin-top: 0.35rem; line-height: 1.5; }

.sla-tag { display: inline-block; margin-top: 0.5rem; font-size: 0.75rem; font-weight: 700; color: #0284C7; background: rgba(2, 132, 199, 0.12); padding: 0.25rem 0.6rem; border-radius: 6px; }

.priority-box { padding: 1.75rem; border-radius: 16px; background: var(--glass-bg); border: 1px solid var(--glass-border); display: flex; flex-direction: column; gap: 0.75rem; box-shadow: var(--shadow-card); }
.space-y-4 > * + * { margin-top: 1rem; }
.space-y-8 > * + * { margin-top: 2rem; }

/* Mobile Responsiveness */
@media (max-width: 768px) {
  .page-title {
    font-size: 2rem;
  }
  .info-card {
    padding: 1.75rem;
  }
}

@media (max-width: 640px) {
  .page-wrapper {
    padding-top: calc(4.25rem + var(--promo-offset, 0px));
    padding-bottom: 3rem;
  }
  .page-banner {
    padding: 2.5rem 0;
  }
  .page-title {
    font-size: 1.65rem;
    line-height: 1.2;
  }
  .page-subtitle {
    font-size: 0.875rem;
  }
  .card-title {
    font-size: 1.2rem;
  }
  .info-card {
    padding: 1.25rem;
    border-radius: 16px;
  }
  .info-list {
    gap: 1.5rem;
    margin-top: 1.25rem;
  }
  .info-item {
    gap: 1rem;
  }
  .info-icon-box {
    width: 38px;
    height: 38px;
    border-radius: 10px;
  }
  .icon {
    width: 18px;
    height: 18px;
  }
  .info-title {
    font-size: 0.925rem;
  }
  .info-desc {
    font-size: 0.825rem;
  }
  .sla-tag {
    font-size: 0.675rem;
    padding: 0.2rem 0.45rem;
  }
  .priority-box {
    padding: 1.25rem;
    border-radius: 12px;
    gap: 0.5rem;
  }
}

@media (max-width: 380px) {
  .page-title {
    font-size: 1.45rem;
  }
  .card-title {
    font-size: 1.1rem;
  }
}
</style>
