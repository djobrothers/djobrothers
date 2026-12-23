import { ref, computed } from 'vue';
import { campaigns as rawCampaigns, campaignSettings } from '../config/campaigns';

const currentIndex = ref(0);
const isPromoBarDismissed = ref(false);
const selectedOffer = ref(null);
const highlightTrigger = ref(0);

function isWithinSchedule(campaign) {
  const now = new Date();
  if (campaign.startDate) {
    const start = new Date(`${campaign.startDate}T00:00:00`);
    if (!Number.isNaN(start.getTime()) && now < start) return false;
  }
  if (campaign.endDate) {
    const end = new Date(`${campaign.endDate}T23:59:59`);
    if (!Number.isNaN(end.getTime()) && now > end) return false;
  }
  return true;
}

const activeCampaigns = computed(() => {
  if (!campaignSettings.enableCampaigns) return [];
  return rawCampaigns.filter((c) => c && c.active && isWithinSchedule(c));
});

const currentCampaign = computed(() => {
  const list = activeCampaigns.value;
  if (!list.length) return null;
  const safeIdx = ((currentIndex.value % list.length) + list.length) % list.length;
  return list[safeIdx];
});

const showPromoBar = computed(
  () =>
    campaignSettings.enablePromoBar &&
    !isPromoBarDismissed.value &&
    activeCampaigns.value.length > 0
);

function setCampaignIndex(idx) {
  const total = activeCampaigns.value.length;
  if (!total) return;
  currentIndex.value = ((idx % total) + total) % total;
}

function nextCampaign() {
  setCampaignIndex(currentIndex.value + 1);
}

function prevCampaign() {
  setCampaignIndex(currentIndex.value - 1);
}

function dismissPromoBar() {
  isPromoBarDismissed.value = true;
}

function getCampaignById(id) {
  if (!id) return null;
  return rawCampaigns.find((c) => c.id === id) || null;
}

function setSelectedOffer(campaign) {
  if (!campaign) return;
  selectedOffer.value = {
    id: campaign.id,
    title: campaign.title,
    badge: campaign.badge,
    service: campaign.targetService,
    message: campaign.prefillMessage,
  };
  highlightTrigger.value += 1;
}

function clearSelectedOffer() {
  selectedOffer.value = null;
}

/**
 * Routes any advert CTA directly to the Enquiry Form with the campaign's
 * service and message pre-populated.
 * - On the Homepage: smoothly scrolls directly to the homepage Enquiry Form.
 * - On any other page: navigates to /contact with campaign query params.
 */
function enquireAboutCampaign(campaign, router, route) {
  if (!campaign) return;
  setSelectedOffer(campaign);

  if (route && route.path === '/') {
    const target = document.getElementById('home-enquiry');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
  }

  if (router) {
    router.push({
      path: '/contact',
      query: {
        service: campaign.targetService,
        campaign: campaign.id,
      },
    });
  }
}

export function useCampaigns() {
  return {
    campaignSettings,
    activeCampaigns,
    currentCampaign,
    currentIndex,
    showPromoBar,
    selectedOffer,
    highlightTrigger,
    setCampaignIndex,
    nextCampaign,
    prevCampaign,
    dismissPromoBar,
    getCampaignById,
    setSelectedOffer,
    clearSelectedOffer,
    enquireAboutCampaign,
  };
}
