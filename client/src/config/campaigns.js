/**
 * =============================================================================
 * DJO BROTHERS LIMITED — MARKETING & ADVERT CAMPAIGNS CONFIGURATION
 * =============================================================================
 *
 * HOW TO MANAGE ADVERTS:
 * 1. Turn any slide ON or OFF by changing `active: true` / `active: false`.
 * 2. Optional scheduling: set `startDate` / `endDate` as 'YYYY-MM-DD' (or null).
 * 3. Place images/videos in `client/public/campaigns/` and reference them as
 *    `/campaigns/...` (or paste any direct HTTPS URL).
 * 4. `mediaType`: `'image'` or `'video'`.
 * 5. `orientation`: `'landscape'` (full-bleed cover) or `'portrait'` (ambient
 *    cinema backdrop + uncropped centered frame so tall rigs & vertical videos
 *    are never clipped).
 * 6. `targetService` MUST match one of the Enquiry Form options:
 *    - 'Cybersecurity Consultation'
 *    - 'Factory Hardware'
 *    - 'Hardware Procurement'
 *    - 'Civil Engineering'
 *    - 'Machinery and Barge Hire'
 *    - 'Solar Installation'
 * =============================================================================
 */

export const campaignSettings = {
  // MASTER SWITCH: Set to `false` to turn off ALL adverts, hide the top promo ribbon,
  // hide the "Featured Offers" nav pill, and restore the classic Engineering Operations Hub.
  enableCampaigns: true,

  // Show the slim executive announcement ribbon above the navbar when campaigns are active
  enablePromoBar: true,

  // Auto-advance interval in milliseconds (pauses on hover or when video is unmuted)
  autoPlayIntervalMs: 7500,
};

export const campaigns = [
  {
    id: 'drilling-rig-helideck',
    active: true,
    startDate: null,
    endDate: null,
    accent: 'amber',

    mediaType: 'image',
    orientation: 'landscape',
    mediaUrl: '/campaigns/drilling-rig/rig-helideck.jpg',
    posterUrl: '/campaigns/drilling-rig/rig-helideck.jpg',
    mediaAlt: 'Offshore Jack-Up Drilling Rig Helideck and Upper Cantilever Deck',
    mediaTag: 'HELIDECK & UPPER DECK',

    ribbonBadge: 'ASSET FOR SALE',
    ribbonText:
      'Offshore Jack-Up Drilling Rig Available for Immediate Acquisition & Technical Inspection — Full Dossier Ready',
    ribbonCta: 'Request Dossier',

    badge: 'FOR SALE • OFFSHORE DRILLING RIG',
    title: 'Offshore Jack-Up Drilling Rig — Available For Sale',
    subtitle:
      'Complete offshore drilling unit featuring a certified structural helideck, full steel lattice derrick, operational top drive, high-pressure mud systems, command office, and turnkey crew galley.',
    offerTag: 'Direct Acquisition • Inspection Ready',
    highlights: [
      'Certified Offshore Helideck',
      'Live Operational Rotary & Top Drive',
      'Full Crew Quarters & Galley',
    ],
    ctaText: 'Enquire About This Rig',

    targetService: 'Hardware Procurement',
    prefillMessage:
      'Hello DJO Brothers team, I am enquiring about the Offshore Jack-Up Drilling Rig listed for sale. Please provide full technical specifications, inspection availability, pricing, and acquisition documentation.',
  },

  {
    id: 'drilling-rig-live-operation',
    active: true,
    startDate: null,
    endDate: null,
    accent: 'sky',

    mediaType: 'video',
    orientation: 'portrait',
    mediaUrl: '/campaigns/drilling-rig/rig-drilling-operation.mp4',
    posterUrl: '/campaigns/drilling-rig/rig-derrick.jpg',
    mediaAlt: 'Live Footage of Drilling Rig Top Drive and Rotary Table in Operation',
    mediaTag: 'LIVE DRILL FLOOR VIDEO',

    ribbonBadge: 'LIVE FOOTAGE',
    ribbonText:
      'Watch the Offshore Drilling Rig Top Drive & Rotary Table in Active Operation — Book an On-Site Technical Inspection',
    ribbonCta: 'Book Inspection',

    badge: 'LIVE VIDEO • DRILLING RIG FOR SALE',
    title: 'Active Top Drive & Rotary Table Operations',
    subtitle:
      'Live deck footage showcasing the rig’s heavy-duty top drive assembly, elevator links, and rotary table running smoothly under field operating conditions.',
    offerTag: 'Verified Operational Condition • Video Proof',
    highlights: [
      'Operational Top Drive Unit',
      'Heavy-Duty Rotary Table',
      'Ready for Technical Inspection',
    ],
    ctaText: 'Schedule Rig Inspection',

    targetService: 'Hardware Procurement',
    prefillMessage:
      'Hello DJO Brothers team, I viewed the live drilling operation video for the Offshore Drilling Rig for sale and would like to schedule a technical inspection and request the complete equipment dossier.',
  },

  {
    id: 'drilling-rig-derrick',
    active: true,
    startDate: null,
    endDate: null,
    accent: 'amber',

    mediaType: 'image',
    orientation: 'portrait',
    mediaUrl: '/campaigns/drilling-rig/rig-derrick.jpg',
    posterUrl: '/campaigns/drilling-rig/rig-derrick.jpg',
    mediaAlt: 'Main Steel Lattice Drilling Derrick, Drill Floor Structure, and Hoisting Crane',
    mediaTag: 'MAIN DERRICK & DRILL FLOOR',

    ribbonBadge: 'ASSET FOR SALE',
    ribbonText:
      'Offshore Jack-Up Drilling Rig — Heavy Lattice Derrick, Substructure Deck & Complete Hoisting Systems',
    ribbonCta: 'Request Specs',

    badge: 'MAIN STRUCTURE • DRILLING RIG FOR SALE',
    title: 'Full Steel Lattice Derrick & Substructure Deck',
    subtitle:
      'Heavy-duty steel lattice drilling mast, enclosed drill floor module, overhead hoisting hook, pipe-handling staging, and jack-up leg support structure.',
    offerTag: 'Complete Structural & Hoisting Package',
    highlights: [
      'Heavy Steel Lattice Mast',
      'Enclosed Drill Floor Module',
      'Jack-Up Leg & Hoist Gear',
    ],
    ctaText: 'Request Technical Specs',

    targetService: 'Hardware Procurement',
    prefillMessage:
      'Hello DJO Brothers team, please share the structural specifications, derrick load ratings, and acquisition terms for the Offshore Drilling Rig listed for sale.',
  },

  {
    id: 'drilling-rig-mud-system',
    active: true,
    startDate: null,
    endDate: null,
    accent: 'teal',

    mediaType: 'image',
    orientation: 'portrait',
    mediaUrl: '/campaigns/drilling-rig/rig-mud-system.jpg',
    posterUrl: '/campaigns/drilling-rig/rig-mud-system.jpg',
    mediaAlt: 'High-Pressure Cobalt-Blue Mud and Bulk Pressure Vessel and Manifold System',
    mediaTag: 'MUD & BULK TANK SYSTEMS',

    ribbonBadge: 'MACHINERY SUITE',
    ribbonText:
      'Offshore Drilling Rig For Sale — Equipped with Industrial High-Pressure Mud Tanks & Pumping Manifolds',
    ribbonCta: 'Request Inventory',

    badge: 'MACHINERY ROOM • DRILLING RIG FOR SALE',
    title: 'High-Pressure Mud & Bulk Storage Systems',
    subtitle:
      'Industrial-grade vertical pressure vessels, heavy-duty flanged circulation manifolds, control valves, and high-flow pumping infrastructure maintained to offshore standards.',
    offerTag: 'Full Machinery & Piping Inventory Available',
    highlights: [
      'Industrial Pressure Vessels',
      'High-Flow Flanged Manifolds',
      'Maintained Circulation Lines',
    ],
    ctaText: 'Request Machinery List',

    targetService: 'Hardware Procurement',
    prefillMessage:
      'Hello DJO Brothers team, I would like to review the full machinery, mud pump, and pressure vessel inventory for the Offshore Drilling Rig for sale.',
  },

  {
    id: 'drilling-rig-control-office',
    active: true,
    startDate: null,
    endDate: null,
    accent: 'sky',

    mediaType: 'image',
    orientation: 'landscape',
    mediaUrl: '/campaigns/drilling-rig/rig-control-office.jpg',
    posterUrl: '/campaigns/drilling-rig/rig-control-office.jpg',
    mediaAlt: 'Onboard Drilling Rig Operations Office with Marine VHF Radio and Safety Gear',
    mediaTag: 'RIG OPERATIONS OFFICE',

    ribbonBadge: 'COMMAND READY',
    ribbonText:
      'Offshore Drilling Rig For Sale — Complete with Onboard Command Office, Marine VHF Comms & HSE Setup',
    ribbonCta: 'Enquire Now',

    badge: 'OPERATIONS SUITE • DRILLING RIG FOR SALE',
    title: 'Onboard Rig Control & Marine Comms Office',
    subtitle:
      'Dedicated onboard operations command office outfitted with marine VHF communications, multi-channel handheld radios, workstations, and HSE visitor/crew gear.',
    offerTag: 'Turnkey Offshore Operations Infrastructure',
    highlights: [
      'Marine VHF Radio Suite',
      'Dedicated Command Desk',
      'HSE Safety & Comms Gear',
    ],
    ctaText: 'Request Acquisition Terms',

    targetService: 'Hardware Procurement',
    prefillMessage:
      'Hello DJO Brothers team, I am interested in acquiring the Offshore Drilling Rig listed on your website. Please contact me with pricing, inspection procedures, and documentation.',
  },

  {
    id: 'drilling-rig-galley',
    active: true,
    startDate: null,
    endDate: null,
    accent: 'teal',

    mediaType: 'image',
    orientation: 'landscape',
    mediaUrl: '/campaigns/drilling-rig/rig-galley.jpg',
    posterUrl: '/campaigns/drilling-rig/rig-galley.jpg',
    mediaAlt: 'Commercial Stainless-Steel Offshore Crew Galley with Vulcan Industrial Ranges',
    mediaTag: 'COMMERCIAL CREW GALLEY',

    ribbonBadge: 'TURNKEY LIVING QUARTERS',
    ribbonText:
      'Offshore Drilling Rig For Sale — Fully Outfitted Commercial Stainless-Steel Galley & Crew Facilities',
    ribbonCta: 'Enquire Now',

    badge: 'CREW FACILITIES • DRILLING RIG FOR SALE',
    title: 'Commercial Stainless-Steel Offshore Galley',
    subtitle:
      'Full offshore catering kitchen equipped with heavy-duty Vulcan commercial ranges, deep fryers, stainless exhaust extraction hoods, and turnkey crew provisioning setup.',
    offerTag: 'Complete Turnkey Accommodation & Catering',
    highlights: [
      'Vulcan Commercial Ranges',
      'Full Stainless-Steel Fit-Out',
      'Offshore Crew Provisioning',
    ],
    ctaText: 'Enquire About This Rig',

    targetService: 'Hardware Procurement',
    prefillMessage:
      'Hello DJO Brothers team, please share the full specification sheet, accommodation capacity, and purchase terms for the Offshore Drilling Rig for sale.',
  },
];
