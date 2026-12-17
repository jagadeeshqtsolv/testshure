import type { Page } from "@playwright/test";
import {
  checkWhenVisible,
  clearWhenVisible,
  clickOpensNewPage,
  clickWhenVisible,
  closePage,
  doubleClickWhenVisible,
  expectChecked,
  expectContainsText,
  expectCount,
  expectCountGreaterThan,
  expectDisabled,
  expectEnabled,
  expectFocused,
  expectHidden,
  expectPageTitle,
  expectSelected,
  expectText,
  expectUnchecked,
  expectValue,
  expectVisible,
  fill,
  fillWhenVisible,
  getTextWhenVisible,
  goBack,
  hoverWhenVisible,
  longPressWhenVisible,
  navigateTo,
  scrollIntoView,
  scrollIntoViewWhenVisible,
  selectOptionWhenVisible,
  takeScreenshot,
  typeTextWhenVisible,
  uncheckWhenVisible,
  waitForHidden,
  waitForNewPage,
  waitForVisible,
  waitMs,
  webLocator,
} from "../support/web-actions";

export class AudioProfessionalsPage {
  private static readonly L = {
    skipToContent: { strategy: 'role' as const, value: 'Skip To Content', role: 'button', actionKind: 'button' as const },
    india: { strategy: 'role' as const, value: 'India', role: 'button', actionKind: 'button' as const },
    linkToEnInPartnerLocator: { strategy: 'role' as const, value: 'Link to /en-IN/partner-locator', role: 'link', actionKind: 'link' as const },
    linkToHttpsCloudShureCom: { strategy: 'role' as const, value: 'Link to https://cloud.shure.com', role: 'link', actionKind: 'link' as const },
    linkToEnIn: { strategy: 'role' as const, value: 'Link to /en-IN', role: 'link', actionKind: 'link' as const },
    products: { strategy: 'role' as const, value: 'Products', role: 'button', actionKind: 'button' as const },
    discover: { strategy: 'role' as const, value: 'Discover', role: 'button', actionKind: 'button' as const },
    support: { strategy: 'role' as const, value: 'Support', role: 'button', actionKind: 'button' as const },
    search: { strategy: 'role' as const, value: 'Search', role: 'textbox', actionKind: 'textbox' as const },
    searchIcon: { strategy: 'css' as const, value: '#header-search-form', role: 'textbox', actionKind: 'generic' as const },
    vocalistBandQlxdKSM9Tif: { strategy: 'altText' as const, value: 'Vocalist_Band_QLXD_KSM9.tif', role: 'img', actionKind: 'generic' as const },
    amplifyYourImpactWith: { strategy: 'role' as const, value: 'Amplify your impact with pro audio excellence', role: 'heading', level: 1, actionKind: 'text' as const },
    exploreApplications: { strategy: 'role' as const, value: 'Explore Applications', role: 'heading', level: 2, actionKind: 'text' as const },
    linkToEnInApplicationsLivePerformanceLivePerformance: { strategy: 'role' as const, value: 'Link to /en-IN/applications/live-performance', role: 'link', scope: 'ul.splide__list > li', scopeText: 'Live Performance', actionKind: 'link' as const },
    kSM11BlackK11BHandheldOnStage4PortraitWebp: { strategy: 'altText' as const, value: 'KSM11_Black_K11B_handheld_On-Stage-4_Portrait.webp', role: 'img', actionKind: 'generic' as const },
    livePerformance: { strategy: 'role' as const, value: 'Live Performance', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInApplicationsBroadcastBroadcast: { strategy: 'role' as const, value: 'Link to /en-IN/applications/broadcast', role: 'link', scope: 'ul.splide__list > li', scopeText: 'Broadcast', actionKind: 'link' as const },
    duraPlexLifestyleBroadcastAnchorModelModelDL4DesatWebp: { strategy: 'altText' as const, value: 'DuraPlex_Lifestyle_Broadcast_Anchor_Model-Model-DL4_Desat.webp', role: 'img', actionKind: 'generic' as const },
    broadcast: { strategy: 'role' as const, value: 'Broadcast', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInApplicationsLocationSoundLocationSound: { strategy: 'role' as const, value: 'Link to /en-IN/applications/location-sound', role: 'link', scope: 'ul.splide__list > li', scopeText: 'Location Sound', actionKind: 'link' as const },
    aDX5DEfpEngineerSetSoundcartClose2Webp: { strategy: 'altText' as const, value: 'ADX5D_EFP_Engineer_Set_Soundcart_Close_2.webp', role: 'img', actionKind: 'generic' as const },
    locationSound: { strategy: 'role' as const, value: 'Location Sound', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInApplicationsTheaterTheater: { strategy: 'role' as const, value: 'Link to /en-IN/applications/theater', role: 'link', scope: 'ul.splide__list > li', scopeText: 'Theater', actionKind: 'link' as const },
    theaterCurtainHrDesatWebp: { strategy: 'altText' as const, value: 'theater_curtain_HR_Desat.webp', role: 'img', actionKind: 'generic' as const },
    theater: { strategy: 'role' as const, value: 'Theater', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInApplicationsHousesOfWorshipHousesOfWorship: { strategy: 'role' as const, value: 'Link to /en-IN/applications/houses-of-worship', role: 'link', scope: 'ul.splide__list > li', scopeText: 'Houses of Worship', actionKind: 'link' as const },
    qlxDWorshipAlt1EnviroEmeaNoScreenDesatWebp: { strategy: 'altText' as const, value: 'QLX-D_Worship ALT 1_Enviro_EMEA_NO SCREEN_Desat.webp', role: 'img', actionKind: 'generic' as const },
    housesOfWorship: { strategy: 'role' as const, value: 'Houses of Worship', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInApplicationsStudioRecordingStudioRecording: { strategy: 'role' as const, value: 'Link to /en-IN/applications/studio-recording', role: 'link', scope: 'ul.splide__list > li', scopeText: 'Studio Recording', actionKind: 'link' as const },
    goldwatchKSM141OnStandMediumVerticalWebp: { strategy: 'altText' as const, value: 'Goldwatch_KSM141_onStand_Medium_Vertical.webp', role: 'img', actionKind: 'generic' as const },
    studioRecording: { strategy: 'role' as const, value: 'Studio Recording', role: 'heading', level: 3, actionKind: 'text' as const },
    previousSlide: { strategy: 'role' as const, value: 'Previous slide', role: 'button', actionKind: 'button' as const },
    nextSlide: { strategy: 'role' as const, value: 'Next slide', role: 'button', actionKind: 'button' as const },
    exceedingTheDemandsOf: { strategy: 'role' as const, value: 'Exceeding the demands of Pro Audio', role: 'heading', level: 2, actionKind: 'text' as const },
    axientDigitalDigitalWireless: { strategy: 'role' as const, value: 'Axient Digital Digital Wireless Systems Learn More', role: 'link', actionKind: 'link' as const },
    getExpertAssistanceToday: { strategy: 'role' as const, value: 'Get expert assistance today', role: 'heading', level: 2, actionKind: 'text' as const },
    linkToEnInProductRequest: { strategy: 'role' as const, value: 'Link to /en-IN/product-request', role: 'link', actionKind: 'link' as const },
    furtherReading: { strategy: 'role' as const, value: 'Further Reading', role: 'heading', level: 2, actionKind: 'text' as const },
    linkToEnInInsightsWhatIsImmersiveBinauralAudioAndDoesYourContentIn2026NeedItWhatIsImmersiveBinauralAud: { strategy: 'role' as const, value: 'Link to /en-IN/insights/what-is-immersive-binaural-audio-and-does-your-content-in-2026-need-it', role: 'link', scope: 'ul.splide__list > li', scopeText: 'What is Immersive Binaural Audio and Does Your Content in 2026 Need It?', actionKind: 'link' as const },
    mV360BinauralMotivAudioAppUiPhoneScreenJpeg: { strategy: 'altText' as const, value: 'MV360_Binaural_MOTIV_Audio_App_UI_Phone_Screen.jpeg', role: 'img', actionKind: 'generic' as const },
    whatIsImmersiveBinaural: { strategy: 'role' as const, value: 'What is Immersive Binaural Audio and Does Your', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreMV360CaptureModesExplained: { strategy: 'role' as const, value: 'Link to /en-IN/insights/mv360-capture-modes-explained-immersive-binaural-auto-tracking-and-more', role: 'link', scope: 'ul.splide__list > li', scopeText: 'MV360 CAPTURE MODES EXPLAINED: Immersive Binaural, Auto Tracking and More', actionKind: 'link' as const },
    mV360MobilePhoneRigTripodSideMountainVideographerMidJpeg: { strategy: 'altText' as const, value: 'MV360_Mobile_Phone_Rig_Tripod_Side_Mountain_Videographer_Mid.jpeg', role: 'img', actionKind: 'generic' as const },
    mV360CaptureModesExplained: { strategy: 'role' as const, value: 'MV360 CAPTURE MODES EXPLAINED: Immersive Binaural,', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillaz: { strategy: 'role' as const, value: 'Link to /en-IN/insights/shure-axient-digital-psm-eliminates-wireless-in-ear-interference-for-gorillaz', role: 'link', actionKind: 'link' as const },
    gorillazTheMountainTour: { strategy: 'altText' as const, value: 'Gorillaz The Mountain Tour - HERO IMAGE.webp', role: 'img', actionKind: 'generic' as const },
    shureAxientDigitalPsm: { strategy: 'role' as const, value: 'Shure Axient® Digital PSM Eliminates Wireless', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLink: { strategy: 'role' as const, value: 'Link to /en-IN/insights/shure-axient-digital-psm-eliminates-wireless-in-ear-interference-for-gorillaz', role: 'link', actionKind: 'link' as const },
    linkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvix: { strategy: 'role' as const, value: 'Link to /en-IN/insights/behind-the-broadcast-how-avixa-tv-scaled-wireless-audio', role: 'link', scope: 'ul.splide__list > li', scopeText: 'Behind The Broadcast: How AVIXA TV Scaled Wireless Audio', actionKind: 'link' as const },
    image4Webp: { strategy: 'altText' as const, value: 'image (4).webp', role: 'img', actionKind: 'generic' as const },
    behindTheBroadcastHow: { strategy: 'role' as const, value: 'Behind The Broadcast: How AVIXA TV Scaled Wireless', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInInsightsIdcInsightHowCollaborationMultipliesTechnologyRoiIdcInsightHowCollaboration: { strategy: 'role' as const, value: 'Link to /en-IN/insights/idc-insight-how-collaboration-multiplies-technology-roi', role: 'link', scope: 'ul.splide__list > li', scopeText: 'IDC Insight: How Collaboration Multiplies Technology ROI', actionKind: 'link' as const },
    idc2025Banner31280x720En3NoCTAJpeg: { strategy: 'altText' as const, value: 'IDC_2025_banner_3_1280x720_EN 3_noCTA.jpeg', role: 'img', actionKind: 'generic' as const },
    idcInsightHowCollaboration: { strategy: 'role' as const, value: 'IDC Insight: How Collaboration Multiplies', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeri: { strategy: 'role' as const, value: 'Link to /en-IN/insights/axient-digital-ad-vs-adx-series', role: 'link', scope: 'ul.splide__list > li', scopeText: 'Axient Digital AD vs. ADX Series: What’s the Difference?', actionKind: 'link' as const },
    axientDigitalBlogHeaderJpeg: { strategy: 'altText' as const, value: 'Axient-Digital_Blog_header.jpeg', role: 'img', actionKind: 'generic' as const },
    axientDigitalAdVs: { strategy: 'role' as const, value: 'Axient Digital AD vs. ADX Series: What’s the', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTel: { strategy: 'role' as const, value: 'Link to /en-IN/insights/hear-what-the-meters-cant-tell-you-with-wavetool', role: 'link', scope: 'ul.splide__list > li', scopeText: 'Hear What the Meters Can’t Tell You with WAVETOOL', actionKind: 'link' as const },
    wavetool4TheaterA2IPadStageHorizontalJpeg: { strategy: 'altText' as const, value: 'Wavetool_4_Theater_A2_iPad_Stage_Horizontal.jpeg', role: 'img', actionKind: 'generic' as const },
    hearWhatTheMeters: { strategy: 'role' as const, value: 'Hear What the Meters Can’t Tell You with WAVETOOL', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4Wha: { strategy: 'role' as const, value: 'Link to /en-IN/insights/wavetool3-vs-wavetool4-whats-new-and-why-it-matters', role: 'link', scope: 'ul.splide__list > li', scopeText: 'WAVETOOL 3 vs. WAVETOOL 4: What’s New and Why It Matters', actionKind: 'link' as const },
    wavetool4TheaterA2DesktopOvershoulder01Jpeg: { strategy: 'altText' as const, value: 'Wavetool_4_Theater_A2_Desktop_Overshoulder_01.jpeg', role: 'img', actionKind: 'generic' as const },
    wavetool3VsWavetool: { strategy: 'role' as const, value: 'WAVETOOL 3 vs. WAVETOOL 4: What’s New and Why It', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWh: { strategy: 'role' as const, value: 'Link to /en-IN/insights/action-isolator-is-changing-what-live-sports-broadcasts-sound-like', role: 'link', scope: 'ul.splide__list > li', scopeText: 'Action Isolator Is Changing What Live Sports Broadcasts Sound Like', actionKind: 'link' as const },
    actionIsolatorHockeyImageJpeg: { strategy: 'altText' as const, value: 'Action-Isolator_Hockey-Image.jpeg', role: 'img', actionKind: 'generic' as const },
    actionIsolatorIsChanging: { strategy: 'role' as const, value: 'Action Isolator Is Changing What Live Sports', role: 'heading', level: 3, actionKind: 'text' as const },
    previousSlideButton: { strategy: 'role' as const, value: 'Previous slide', role: 'button', actionKind: 'button' as const },
    nextSlideButton: { strategy: 'role' as const, value: 'Next slide', role: 'button', actionKind: 'button' as const },
    linkToEnInLink: { strategy: 'role' as const, value: 'Link to /en-IN', role: 'link', actionKind: 'link' as const },
    stayConnected: { strategy: 'role' as const, value: 'Stay Connected!', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInNewsletter: { strategy: 'role' as const, value: 'Link to /en-IN/newsletter', role: 'link', actionKind: 'link' as const },
    productsButton: { strategy: 'role' as const, value: 'Products', role: 'button', actionKind: 'button' as const },
    linkToEnInProductsMicrophones: { strategy: 'role' as const, value: 'Link to /en-IN/products/microphones', role: 'link', actionKind: 'link' as const },
    linkToEnInProductsWirelessSystems: { strategy: 'role' as const, value: 'Link to /en-IN/products/wireless-systems', role: 'link', actionKind: 'link' as const },
    linkToEnInProductsVideoConferencing: { strategy: 'role' as const, value: 'Link to /en-IN/products/video-conferencing', role: 'link', actionKind: 'link' as const },
    linkToEnInProductsHeadphones: { strategy: 'role' as const, value: 'Link to /en-IN/products/headphones', role: 'link', actionKind: 'link' as const },
    linkToEnInProductsEarphones: { strategy: 'role' as const, value: 'Link to /en-IN/products/earphones', role: 'link', actionKind: 'link' as const },
    linkToEnInProductsInEarMonitoring: { strategy: 'role' as const, value: 'Link to /en-IN/products/in-ear-monitoring', role: 'link', actionKind: 'link' as const },
    linkToEnInProductsMixers: { strategy: 'role' as const, value: 'Link to /en-IN/products/mixers', role: 'link', actionKind: 'link' as const },
    linkToEnInProductsAccessories: { strategy: 'role' as const, value: 'Link to /en-IN/products/accessories', role: 'link', actionKind: 'link' as const },
    linkToEnInProductsSoftware: { strategy: 'role' as const, value: 'Link to /en-IN/products/software', role: 'link', actionKind: 'link' as const },
    linkToEnInProducts: { strategy: 'role' as const, value: 'Link to /en-IN/products', role: 'link', actionKind: 'link' as const },
    aboutShure: { strategy: 'role' as const, value: 'About Shure', role: 'button', actionKind: 'button' as const },
    linkToEnInAboutUs: { strategy: 'role' as const, value: 'Link to /en-IN/about-us', role: 'link', actionKind: 'link' as const },
    linkToEnInAboutUsHistory: { strategy: 'role' as const, value: 'Link to /en-IN/about-us/history', role: 'link', actionKind: 'link' as const },
    linkToEnInCareers: { strategy: 'role' as const, value: 'Link to /en-IN/careers', role: 'link', actionKind: 'link' as const },
    linkToEnInAboutUsTheMixMatters: { strategy: 'role' as const, value: 'Link to /en-IN/about-us/the-mix-matters', role: 'link', actionKind: 'link' as const },
    linkToEnInAboutUsSustainability: { strategy: 'role' as const, value: 'Link to /en-IN/about-us/sustainability', role: 'link', actionKind: 'link' as const },
    linkToEnInPartners: { strategy: 'role' as const, value: 'Link to /en-IN/partners', role: 'link', actionKind: 'link' as const },
    changeCookiePreferences: { strategy: 'role' as const, value: 'Change Cookie Preferences', role: 'link', actionKind: 'link' as const },
    linkToEnInLegalCandidatePrivacyPolicy: { strategy: 'role' as const, value: 'Link to /en-IN/legal/candidate-privacy-policy', role: 'link', actionKind: 'link' as const },
    insightsEvents: { strategy: 'role' as const, value: 'Insights & Events', role: 'button', actionKind: 'button' as const },
    linkToEnInInsights: { strategy: 'role' as const, value: 'Link to /en-IN/insights', role: 'link', actionKind: 'link' as const },
    linkToEnInNewsroom: { strategy: 'role' as const, value: 'Link to /en-IN/newsroom', role: 'link', actionKind: 'link' as const },
    linkToEnInEvents: { strategy: 'role' as const, value: 'Link to /en-IN/events', role: 'link', actionKind: 'link' as const },
    linkToEnInLivestream: { strategy: 'role' as const, value: 'Link to /en-IN/livestream', role: 'link', actionKind: 'link' as const },
    linkToEnInAboutUsSpectrum: { strategy: 'role' as const, value: 'Link to /en-IN/about-us/spectrum', role: 'link', actionKind: 'link' as const },
    supportButton: { strategy: 'role' as const, value: 'Support', role: 'button', actionKind: 'button' as const },
    linkToEnInSupportServiceRepair: { strategy: 'role' as const, value: 'Link to /en-IN/support/service-repair', role: 'link', actionKind: 'link' as const },
    linkToEnInSearch: { strategy: 'role' as const, value: 'Link to /en-IN/search', role: 'link', actionKind: 'link' as const },
    linkToEnInSupportTools: { strategy: 'role' as const, value: 'Link to /en-IN/support/tools', role: 'link', actionKind: 'link' as const },
    linkToEnInShureAcademy: { strategy: 'role' as const, value: 'Link to /en-IN/shure-academy', role: 'link', actionKind: 'link' as const },
    linkToEnInSupportDownloadsSoftwareFirmwareArchive: { strategy: 'role' as const, value: 'Link to /en-IN/support/downloads/software-firmware-archive', role: 'link', actionKind: 'link' as const },
    linkToEnInSupportWarranty: { strategy: 'role' as const, value: 'Link to /en-IN/support/warranty', role: 'link', actionKind: 'link' as const },
    linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf: { strategy: 'role' as const, value: 'Link to https://content-files.shure.com/publications/overview/en/supplier-partnership-handbook.pdf', role: 'link', actionKind: 'link' as const },
    linkToEnInAboutUsSecurity: { strategy: 'role' as const, value: 'Link to /en-IN/about-us/security', role: 'link', actionKind: 'link' as const },
    linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs: { strategy: 'role' as const, value: 'Link to https://service.shure.com/s/contact-us?language=en_US&region=en-US', role: 'link', actionKind: 'link' as const },
    linkToEnInSupport: { strategy: 'role' as const, value: 'Link to /en-IN/support', role: 'link', actionKind: 'link' as const },
    linkToHttpsWwwFacebookComShureinc: { strategy: 'role' as const, value: 'Link to https://www.facebook.com/shureinc', role: 'link', actionKind: 'link' as const },
    linkToHttpsTwitterComShure: { strategy: 'role' as const, value: 'Link to https://twitter.com/shure', role: 'link', actionKind: 'link' as const },
    linkToHttpsWwwInstagramComShure: { strategy: 'role' as const, value: 'Link to https://www.instagram.com/shure', role: 'link', actionKind: 'link' as const },
    linkToHttpsWwwLinkedinComCompanyShureIncorporated: { strategy: 'role' as const, value: 'Link to https://www.linkedin.com/company/shure-incorporated', role: 'link', actionKind: 'link' as const },
    linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw: { strategy: 'role' as const, value: 'Link to https://open.spotify.com/user/shure_artists?si=OqSwAl-yTpuUwHapu9tzPw', role: 'link', actionKind: 'link' as const },
    linkToHttpsWwwYoutubeComUserShureinc: { strategy: 'role' as const, value: 'Link to https://www.youtube.com/user/shureinc', role: 'link', actionKind: 'link' as const },
    linkToHttpsWwwTiktokComShure: { strategy: 'role' as const, value: 'Link to https://www.tiktok.com/@shure', role: 'link', actionKind: 'link' as const },
    linkToEnInLegalPrivacy: { strategy: 'role' as const, value: 'Link to /en-IN/legal/privacy', role: 'link', actionKind: 'link' as const },
    linkToEnInLegalTermsAndConditionsOfWebsiteUse: { strategy: 'role' as const, value: 'Link to /en-IN/legal/terms-and-conditions-of-website-use', role: 'link', actionKind: 'link' as const },
    linkToEnInLegal: { strategy: 'role' as const, value: 'Link to /en-IN/legal', role: 'link', actionKind: 'link' as const },
    linkToEnInLegalImprint: { strategy: 'role' as const, value: 'Link to /en-IN/legal/imprint', role: 'link', actionKind: 'link' as const },
  } as const;

  constructor(private readonly page: Page) {}

  async clickSkipToContent(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.skipToContent));
  }

  async doubleClickSkipToContent(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.skipToContent));
  }

  async expectSkipToContentVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.skipToContent), timeoutMs, soft);
  }

  async clickIndia(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.india));
  }

  async doubleClickIndia(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.india));
  }

  async expectIndiaVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.india), timeoutMs, soft);
  }

  async clickLinkToEnInPartnerLocator(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInPartnerLocator));
  }

  async expectLinkToEnInPartnerLocatorVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInPartnerLocator), timeoutMs, soft);
  }

  async clickLinkToHttpsCloudShureCom(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsCloudShureCom));
  }

  async expectLinkToHttpsCloudShureComVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsCloudShureCom), timeoutMs, soft);
  }

  async clickLinkToEnIn(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnIn));
  }

  async expectLinkToEnInVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnIn), timeoutMs, soft);
  }

  async clickProducts(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.products));
  }

  async doubleClickProducts(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.products));
  }

  async expectProductsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.products), timeoutMs, soft);
  }

  async clickDiscover(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.discover));
  }

  async doubleClickDiscover(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.discover));
  }

  async expectDiscoverVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.discover), timeoutMs, soft);
  }

  async clickSupport(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.support));
  }

  async doubleClickSupport(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.support));
  }

  async expectSupportVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.support), timeoutMs, soft);
  }

  async fillSearch(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.search), value);
  }

  async clearSearch(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.search));
  }

  async getSearchValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.search));
  }

  async expectSearchVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.search), timeoutMs, soft);
  }

  async clickSearchIcon(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.searchIcon));
  }

  async expectSearchIconVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.searchIcon), timeoutMs, soft);
  }

  async clickVocalistBandQlxdKSM9Tif(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.vocalistBandQlxdKSM9Tif));
  }

  async expectVocalistBandQlxdKSM9TifVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.vocalistBandQlxdKSM9Tif), timeoutMs, soft);
  }

  async getInnerTextAmplifyYourImpactWith(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.amplifyYourImpactWith));
  }

  async expectAmplifyYourImpactWithVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.amplifyYourImpactWith), timeoutMs, soft);
  }

  async getInnerTextExploreApplications(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.exploreApplications));
  }

  async expectExploreApplicationsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.exploreApplications), timeoutMs, soft);
  }

  /** "Link to /en-IN/applications/live-performance" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: Live Performance | Live Performance. */
  async clickLinkToEnInApplicationsLivePerformanceLivePerformance(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...AudioProfessionalsPage.L.linkToEnInApplicationsLivePerformanceLivePerformance, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInApplicationsLivePerformanceLivePerformanceVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...AudioProfessionalsPage.L.linkToEnInApplicationsLivePerformanceLivePerformance, index }), timeoutMs, soft, index !== undefined);
  }

  async clickKSM11BlackK11BHandheldOnStage4PortraitWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.kSM11BlackK11BHandheldOnStage4PortraitWebp));
  }

  async expectKSM11BlackK11BHandheldOnStage4PortraitWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.kSM11BlackK11BHandheldOnStage4PortraitWebp), timeoutMs, soft);
  }

  async getInnerTextLivePerformance(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.livePerformance));
  }

  async expectLivePerformanceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.livePerformance), timeoutMs, soft);
  }

  /** "Link to /en-IN/applications/broadcast" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: Broadcast | Broadcast. */
  async clickLinkToEnInApplicationsBroadcastBroadcast(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...AudioProfessionalsPage.L.linkToEnInApplicationsBroadcastBroadcast, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInApplicationsBroadcastBroadcastVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...AudioProfessionalsPage.L.linkToEnInApplicationsBroadcastBroadcast, index }), timeoutMs, soft, index !== undefined);
  }

  async clickDuraPlexLifestyleBroadcastAnchorModelModelDL4DesatWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.duraPlexLifestyleBroadcastAnchorModelModelDL4DesatWebp));
  }

  async expectDuraPlexLifestyleBroadcastAnchorModelModelDL4DesatWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.duraPlexLifestyleBroadcastAnchorModelModelDL4DesatWebp), timeoutMs, soft);
  }

  async getInnerTextBroadcast(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.broadcast));
  }

  async expectBroadcastVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.broadcast), timeoutMs, soft);
  }

  /** "Link to /en-IN/applications/location-sound" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: Location Sound | Location Sound. */
  async clickLinkToEnInApplicationsLocationSoundLocationSound(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...AudioProfessionalsPage.L.linkToEnInApplicationsLocationSoundLocationSound, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInApplicationsLocationSoundLocationSoundVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...AudioProfessionalsPage.L.linkToEnInApplicationsLocationSoundLocationSound, index }), timeoutMs, soft, index !== undefined);
  }

  async clickADX5DEfpEngineerSetSoundcartClose2Webp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.aDX5DEfpEngineerSetSoundcartClose2Webp));
  }

  async expectADX5DEfpEngineerSetSoundcartClose2WebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.aDX5DEfpEngineerSetSoundcartClose2Webp), timeoutMs, soft);
  }

  async getInnerTextLocationSound(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.locationSound));
  }

  async expectLocationSoundVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.locationSound), timeoutMs, soft);
  }

  /** "Link to /en-IN/applications/theater" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: Theater | Theater. */
  async clickLinkToEnInApplicationsTheaterTheater(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...AudioProfessionalsPage.L.linkToEnInApplicationsTheaterTheater, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInApplicationsTheaterTheaterVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...AudioProfessionalsPage.L.linkToEnInApplicationsTheaterTheater, index }), timeoutMs, soft, index !== undefined);
  }

  async clickTheaterCurtainHrDesatWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.theaterCurtainHrDesatWebp));
  }

  async expectTheaterCurtainHrDesatWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.theaterCurtainHrDesatWebp), timeoutMs, soft);
  }

  async getInnerTextTheater(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.theater));
  }

  async expectTheaterVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.theater), timeoutMs, soft);
  }

  /** "Link to /en-IN/applications/houses-of-worship" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: Houses of Worship | Houses of Worship. */
  async clickLinkToEnInApplicationsHousesOfWorshipHousesOfWorship(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...AudioProfessionalsPage.L.linkToEnInApplicationsHousesOfWorshipHousesOfWorship, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInApplicationsHousesOfWorshipHousesOfWorshipVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...AudioProfessionalsPage.L.linkToEnInApplicationsHousesOfWorshipHousesOfWorship, index }), timeoutMs, soft, index !== undefined);
  }

  async clickQlxDWorshipAlt1EnviroEmeaNoScreenDesatWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.qlxDWorshipAlt1EnviroEmeaNoScreenDesatWebp));
  }

  async expectQlxDWorshipAlt1EnviroEmeaNoScreenDesatWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.qlxDWorshipAlt1EnviroEmeaNoScreenDesatWebp), timeoutMs, soft);
  }

  async getInnerTextHousesOfWorship(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.housesOfWorship));
  }

  async expectHousesOfWorshipVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.housesOfWorship), timeoutMs, soft);
  }

  /** "Link to /en-IN/applications/studio-recording" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: Studio Recording | Studio Recording. */
  async clickLinkToEnInApplicationsStudioRecordingStudioRecording(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...AudioProfessionalsPage.L.linkToEnInApplicationsStudioRecordingStudioRecording, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInApplicationsStudioRecordingStudioRecordingVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...AudioProfessionalsPage.L.linkToEnInApplicationsStudioRecordingStudioRecording, index }), timeoutMs, soft, index !== undefined);
  }

  async clickGoldwatchKSM141OnStandMediumVerticalWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.goldwatchKSM141OnStandMediumVerticalWebp));
  }

  async expectGoldwatchKSM141OnStandMediumVerticalWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.goldwatchKSM141OnStandMediumVerticalWebp), timeoutMs, soft);
  }

  async getInnerTextStudioRecording(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.studioRecording));
  }

  async expectStudioRecordingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.studioRecording), timeoutMs, soft);
  }

  async clickPreviousSlide(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.previousSlide));
  }

  async doubleClickPreviousSlide(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.previousSlide));
  }

  async expectPreviousSlideVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.previousSlide), timeoutMs, soft);
  }

  async clickNextSlide(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.nextSlide));
  }

  async doubleClickNextSlide(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.nextSlide));
  }

  async expectNextSlideVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.nextSlide), timeoutMs, soft);
  }

  async getInnerTextExceedingTheDemandsOf(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.exceedingTheDemandsOf));
  }

  async expectExceedingTheDemandsOfVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.exceedingTheDemandsOf), timeoutMs, soft);
  }

  async clickAxientDigitalDigitalWireless(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalDigitalWireless));
  }

  async expectAxientDigitalDigitalWirelessVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalDigitalWireless), timeoutMs, soft);
  }

  async getInnerTextGetExpertAssistanceToday(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.getExpertAssistanceToday));
  }

  async expectGetExpertAssistanceTodayVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.getExpertAssistanceToday), timeoutMs, soft);
  }

  async clickLinkToEnInProductRequest(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductRequest));
  }

  async expectLinkToEnInProductRequestVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductRequest), timeoutMs, soft);
  }

  async getInnerTextFurtherReading(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.furtherReading));
  }

  async expectFurtherReadingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.furtherReading), timeoutMs, soft);
  }

  /** "Link to /en-IN/insights/what-is-immersive-binaural-audio-and-does-your-content-in-2026-need-it" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: What is Immersive Binaural Audio and Does Your Content in 2026 Need It? | What is Immersive Binaural Audio and Does Your Content in 2026 Need It?. */
  async clickLinkToEnInInsightsWhatIsImmersiveBinauralAudioAndDoesYourContentIn2026NeedItWhatIsImmersiveBinauralAud(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...AudioProfessionalsPage.L.linkToEnInInsightsWhatIsImmersiveBinauralAudioAndDoesYourContentIn2026NeedItWhatIsImmersiveBinauralAud, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInInsightsWhatIsImmersiveBinauralAudioAndDoesYourContentIn2026NeedItWhatIsImmersiveBinauralAudVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...AudioProfessionalsPage.L.linkToEnInInsightsWhatIsImmersiveBinauralAudioAndDoesYourContentIn2026NeedItWhatIsImmersiveBinauralAud, index }), timeoutMs, soft, index !== undefined);
  }

  async clickMV360BinauralMotivAudioAppUiPhoneScreenJpeg(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.mV360BinauralMotivAudioAppUiPhoneScreenJpeg));
  }

  async expectMV360BinauralMotivAudioAppUiPhoneScreenJpegVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.mV360BinauralMotivAudioAppUiPhoneScreenJpeg), timeoutMs, soft);
  }

  async getInnerTextWhatIsImmersiveBinaural(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.whatIsImmersiveBinaural));
  }

  async expectWhatIsImmersiveBinauralVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.whatIsImmersiveBinaural), timeoutMs, soft);
  }

  /** "Link to /en-IN/insights/mv360-capture-modes-explained-immersive-binaural-auto-tracking-and-more" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: MV360 CAPTURE MODES EXPLAINED: Immersive Binaural, Auto Tracking and More | MV360 CAPTURE MODES EXPLAINED: Immersive Binaural, Auto Tracking and More. */
  async clickLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreMV360CaptureModesExplained(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...AudioProfessionalsPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreMV360CaptureModesExplained, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreMV360CaptureModesExplainedVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...AudioProfessionalsPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreMV360CaptureModesExplained, index }), timeoutMs, soft, index !== undefined);
  }

  async clickMV360MobilePhoneRigTripodSideMountainVideographerMidJpeg(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.mV360MobilePhoneRigTripodSideMountainVideographerMidJpeg));
  }

  async expectMV360MobilePhoneRigTripodSideMountainVideographerMidJpegVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.mV360MobilePhoneRigTripodSideMountainVideographerMidJpeg), timeoutMs, soft);
  }

  async getInnerTextMV360CaptureModesExplained(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.mV360CaptureModesExplained));
  }

  async expectMV360CaptureModesExplainedVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.mV360CaptureModesExplained), timeoutMs, soft);
  }

  async clickLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillaz(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillaz));
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillaz), timeoutMs, soft);
  }

  async clickGorillazTheMountainTour(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.gorillazTheMountainTour));
  }

  async expectGorillazTheMountainTourVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.gorillazTheMountainTour), timeoutMs, soft);
  }

  async getInnerTextShureAxientDigitalPsm(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.shureAxientDigitalPsm));
  }

  async expectShureAxientDigitalPsmVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.shureAxientDigitalPsm), timeoutMs, soft);
  }

  async clickLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLink));
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLink), timeoutMs, soft);
  }

  /** "Link to /en-IN/insights/behind-the-broadcast-how-avixa-tv-scaled-wireless-audio" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: Behind The Broadcast: How AVIXA TV Scaled Wireless Audio | Behind The Broadcast: How AVIXA TV Scaled Wireless Audio. */
  async clickLinkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvix(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...AudioProfessionalsPage.L.linkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvix, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvixVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...AudioProfessionalsPage.L.linkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvix, index }), timeoutMs, soft, index !== undefined);
  }

  async clickImage4Webp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.image4Webp));
  }

  async expectImage4WebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.image4Webp), timeoutMs, soft);
  }

  async getInnerTextBehindTheBroadcastHow(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.behindTheBroadcastHow));
  }

  async expectBehindTheBroadcastHowVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.behindTheBroadcastHow), timeoutMs, soft);
  }

  /** "Link to /en-IN/insights/idc-insight-how-collaboration-multiplies-technology-roi" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: IDC Insight: How Collaboration Multiplies Technology ROI | IDC Insight: How Collaboration Multiplies Technology ROI. */
  async clickLinkToEnInInsightsIdcInsightHowCollaborationMultipliesTechnologyRoiIdcInsightHowCollaboration(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...AudioProfessionalsPage.L.linkToEnInInsightsIdcInsightHowCollaborationMultipliesTechnologyRoiIdcInsightHowCollaboration, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInInsightsIdcInsightHowCollaborationMultipliesTechnologyRoiIdcInsightHowCollaborationVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...AudioProfessionalsPage.L.linkToEnInInsightsIdcInsightHowCollaborationMultipliesTechnologyRoiIdcInsightHowCollaboration, index }), timeoutMs, soft, index !== undefined);
  }

  async clickIdc2025Banner31280x720En3NoCTAJpeg(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.idc2025Banner31280x720En3NoCTAJpeg));
  }

  async expectIdc2025Banner31280x720En3NoCTAJpegVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.idc2025Banner31280x720En3NoCTAJpeg), timeoutMs, soft);
  }

  async getInnerTextIdcInsightHowCollaboration(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.idcInsightHowCollaboration));
  }

  async expectIdcInsightHowCollaborationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.idcInsightHowCollaboration), timeoutMs, soft);
  }

  /** "Link to /en-IN/insights/axient-digital-ad-vs-adx-series" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: Axient Digital AD vs. ADX Series: What’s the Difference? | Axient Digital AD vs. ADX Series: What’s the Difference?. */
  async clickLinkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeri(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...AudioProfessionalsPage.L.linkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeri, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeriVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...AudioProfessionalsPage.L.linkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeri, index }), timeoutMs, soft, index !== undefined);
  }

  async clickAxientDigitalBlogHeaderJpeg(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalBlogHeaderJpeg));
  }

  async expectAxientDigitalBlogHeaderJpegVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalBlogHeaderJpeg), timeoutMs, soft);
  }

  async getInnerTextAxientDigitalAdVs(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalAdVs));
  }

  async expectAxientDigitalAdVsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalAdVs), timeoutMs, soft);
  }

  /** "Link to /en-IN/insights/hear-what-the-meters-cant-tell-you-with-wavetool" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: Hear What the Meters Can’t Tell You with WAVETOOL | Hear What the Meters Can’t Tell You with WAVETOOL. */
  async clickLinkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTel(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...AudioProfessionalsPage.L.linkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTel, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTelVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...AudioProfessionalsPage.L.linkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTel, index }), timeoutMs, soft, index !== undefined);
  }

  async clickWavetool4TheaterA2IPadStageHorizontalJpeg(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.wavetool4TheaterA2IPadStageHorizontalJpeg));
  }

  async expectWavetool4TheaterA2IPadStageHorizontalJpegVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.wavetool4TheaterA2IPadStageHorizontalJpeg), timeoutMs, soft);
  }

  async getInnerTextHearWhatTheMeters(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.hearWhatTheMeters));
  }

  async expectHearWhatTheMetersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.hearWhatTheMeters), timeoutMs, soft);
  }

  /** "Link to /en-IN/insights/wavetool3-vs-wavetool4-whats-new-and-why-it-matters" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: WAVETOOL 3 vs. WAVETOOL 4: What’s New and Why It Matters | WAVETOOL 3 vs. WAVETOOL 4: What’s New and Why It Matters. */
  async clickLinkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4Wha(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...AudioProfessionalsPage.L.linkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4Wha, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4WhaVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...AudioProfessionalsPage.L.linkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4Wha, index }), timeoutMs, soft, index !== undefined);
  }

  async clickWavetool4TheaterA2DesktopOvershoulder01Jpeg(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.wavetool4TheaterA2DesktopOvershoulder01Jpeg));
  }

  async expectWavetool4TheaterA2DesktopOvershoulder01JpegVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.wavetool4TheaterA2DesktopOvershoulder01Jpeg), timeoutMs, soft);
  }

  async getInnerTextWavetool3VsWavetool(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.wavetool3VsWavetool));
  }

  async expectWavetool3VsWavetoolVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.wavetool3VsWavetool), timeoutMs, soft);
  }

  /** "Link to /en-IN/insights/action-isolator-is-changing-what-live-sports-broadcasts-sound-like" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: Action Isolator Is Changing What Live Sports Broadcasts Sound Like | Action Isolator Is Changing What Live Sports Broadcasts Sound Like. */
  async clickLinkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWh(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...AudioProfessionalsPage.L.linkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWh, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWhVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...AudioProfessionalsPage.L.linkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWh, index }), timeoutMs, soft, index !== undefined);
  }

  async clickActionIsolatorHockeyImageJpeg(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.actionIsolatorHockeyImageJpeg));
  }

  async expectActionIsolatorHockeyImageJpegVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.actionIsolatorHockeyImageJpeg), timeoutMs, soft);
  }

  async getInnerTextActionIsolatorIsChanging(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.actionIsolatorIsChanging));
  }

  async expectActionIsolatorIsChangingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.actionIsolatorIsChanging), timeoutMs, soft);
  }

  async clickPreviousSlideButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.previousSlideButton));
  }

  async doubleClickPreviousSlideButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.previousSlideButton));
  }

  async expectPreviousSlideButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.previousSlideButton), timeoutMs, soft);
  }

  async clickNextSlideButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.nextSlideButton));
  }

  async doubleClickNextSlideButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.nextSlideButton));
  }

  async expectNextSlideButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.nextSlideButton), timeoutMs, soft);
  }

  async clickLinkToEnInLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLink));
  }

  async expectLinkToEnInLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLink), timeoutMs, soft);
  }

  async getInnerTextStayConnected(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.stayConnected));
  }

  async expectStayConnectedVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.stayConnected), timeoutMs, soft);
  }

  async clickLinkToEnInNewsletter(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInNewsletter));
  }

  async expectLinkToEnInNewsletterVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInNewsletter), timeoutMs, soft);
  }

  async clickProductsButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.productsButton));
  }

  async doubleClickProductsButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.productsButton));
  }

  async expectProductsButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.productsButton), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMicrophones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsMicrophones));
  }

  async expectLinkToEnInProductsMicrophonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsMicrophones), timeoutMs, soft);
  }

  async clickLinkToEnInProductsWirelessSystems(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsWirelessSystems));
  }

  async expectLinkToEnInProductsWirelessSystemsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsWirelessSystems), timeoutMs, soft);
  }

  async clickLinkToEnInProductsVideoConferencing(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsVideoConferencing));
  }

  async expectLinkToEnInProductsVideoConferencingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsVideoConferencing), timeoutMs, soft);
  }

  async clickLinkToEnInProductsHeadphones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsHeadphones));
  }

  async expectLinkToEnInProductsHeadphonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsHeadphones), timeoutMs, soft);
  }

  async clickLinkToEnInProductsEarphones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsEarphones));
  }

  async expectLinkToEnInProductsEarphonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsEarphones), timeoutMs, soft);
  }

  async clickLinkToEnInProductsInEarMonitoring(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsInEarMonitoring));
  }

  async expectLinkToEnInProductsInEarMonitoringVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsInEarMonitoring), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMixers(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsMixers));
  }

  async expectLinkToEnInProductsMixersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsMixers), timeoutMs, soft);
  }

  async clickLinkToEnInProductsAccessories(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsAccessories));
  }

  async expectLinkToEnInProductsAccessoriesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsAccessories), timeoutMs, soft);
  }

  async clickLinkToEnInProductsSoftware(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsSoftware));
  }

  async expectLinkToEnInProductsSoftwareVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsSoftware), timeoutMs, soft);
  }

  async clickLinkToEnInProducts(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProducts));
  }

  async expectLinkToEnInProductsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProducts), timeoutMs, soft);
  }

  async clickAboutShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.aboutShure));
  }

  async doubleClickAboutShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.aboutShure));
  }

  async expectAboutShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.aboutShure), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUs(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUs));
  }

  async expectLinkToEnInAboutUsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUs), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsHistory(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsHistory));
  }

  async expectLinkToEnInAboutUsHistoryVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsHistory), timeoutMs, soft);
  }

  async clickLinkToEnInCareers(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInCareers));
  }

  async expectLinkToEnInCareersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInCareers), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsTheMixMatters(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async expectLinkToEnInAboutUsTheMixMattersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsSustainability(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSustainability));
  }

  async expectLinkToEnInAboutUsSustainabilityVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSustainability), timeoutMs, soft);
  }

  async clickLinkToEnInPartners(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInPartners));
  }

  async expectLinkToEnInPartnersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInPartners), timeoutMs, soft);
  }

  async clickChangeCookiePreferences(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.changeCookiePreferences));
  }

  async expectChangeCookiePreferencesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.changeCookiePreferences), timeoutMs, soft);
  }

  async clickLinkToEnInLegalCandidatePrivacyPolicy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs, soft);
  }

  async clickInsightsEvents(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.insightsEvents));
  }

  async doubleClickInsightsEvents(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.insightsEvents));
  }

  async expectInsightsEventsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.insightsEvents), timeoutMs, soft);
  }

  async clickLinkToEnInInsights(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsights));
  }

  async expectLinkToEnInInsightsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsights), timeoutMs, soft);
  }

  async clickLinkToEnInNewsroom(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInNewsroom));
  }

  async expectLinkToEnInNewsroomVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInNewsroom), timeoutMs, soft);
  }

  async clickLinkToEnInEvents(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInEvents));
  }

  async expectLinkToEnInEventsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInEvents), timeoutMs, soft);
  }

  async clickLinkToEnInLivestream(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLivestream));
  }

  async expectLinkToEnInLivestreamVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLivestream), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsSpectrum(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSpectrum));
  }

  async expectLinkToEnInAboutUsSpectrumVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSpectrum), timeoutMs, soft);
  }

  async clickSupportButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.supportButton));
  }

  async doubleClickSupportButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.supportButton));
  }

  async expectSupportButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.supportButton), timeoutMs, soft);
  }

  async clickLinkToEnInSupportServiceRepair(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportServiceRepair));
  }

  async expectLinkToEnInSupportServiceRepairVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportServiceRepair), timeoutMs, soft);
  }

  async clickLinkToEnInSearch(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSearch));
  }

  async expectLinkToEnInSearchVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSearch), timeoutMs, soft);
  }

  async clickLinkToEnInSupportTools(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportTools));
  }

  async expectLinkToEnInSupportToolsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportTools), timeoutMs, soft);
  }

  async clickLinkToEnInShureAcademy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInShureAcademy));
  }

  async expectLinkToEnInShureAcademyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInShureAcademy), timeoutMs, soft);
  }

  async clickLinkToEnInSupportDownloadsSoftwareFirmwareArchive(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs, soft);
  }

  async clickLinkToEnInSupportWarranty(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportWarranty));
  }

  async expectLinkToEnInSupportWarrantyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportWarranty), timeoutMs, soft);
  }

  async clickLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsSecurity(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSecurity));
  }

  async expectLinkToEnInAboutUsSecurityVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSecurity), timeoutMs, soft);
  }

  async clickLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs, soft);
  }

  async clickLinkToEnInSupport(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupport));
  }

  async expectLinkToEnInSupportVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupport), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwFacebookComShureinc(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async expectLinkToHttpsWwwFacebookComShureincVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs, soft);
  }

  async clickLinkToHttpsTwitterComShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsTwitterComShure));
  }

  async expectLinkToHttpsTwitterComShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsTwitterComShure), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwInstagramComShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwInstagramComShure));
  }

  async expectLinkToHttpsWwwInstagramComShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwInstagramComShure), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwLinkedinComCompanyShureIncorporated(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs, soft);
  }

  async clickLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwYoutubeComUserShureinc(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwTiktokComShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwTiktokComShure));
  }

  async expectLinkToHttpsWwwTiktokComShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwTiktokComShure), timeoutMs, soft);
  }

  async clickLinkToEnInLegalPrivacy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalPrivacy));
  }

  async expectLinkToEnInLegalPrivacyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalPrivacy), timeoutMs, soft);
  }

  async clickLinkToEnInLegalTermsAndConditionsOfWebsiteUse(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs, soft);
  }

  async clickLinkToEnInLegal(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegal));
  }

  async expectLinkToEnInLegalVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegal), timeoutMs, soft);
  }

  async clickLinkToEnInLegalImprint(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalImprint));
  }

  async expectLinkToEnInLegalImprintVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalImprint), timeoutMs, soft);
  }

  async getPageTitle(): Promise<string> {
    return this.page.title();
  }

  /** Assert page title matches an expected string or regex. */
  async expectPageTitle(expected: string | RegExp, timeoutMs = 30_000): Promise<void> {
    await expectPageTitle(this.page, expected, timeoutMs);
  }

  /** Verify we are on the correct page using the title captured at record time. */
  async verifyOnPage(timeoutMs = 30_000): Promise<void> {
    await expectPageTitle(this.page, 'Audio Professionals - Shure India', timeoutMs);
  }


  async longPressSkipToContent(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.skipToContent));
  }

  async expectSkipToContentHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.skipToContent), expected, timeoutMs);
  }

  async expectSkipToContentContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.skipToContent), substring, timeoutMs);
  }

  async expectSkipToContentValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.skipToContent), value, timeoutMs);
  }

  async expectSkipToContentEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.skipToContent), count, timeoutMs);
  }

  async scrollSkipToContentIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.skipToContent));
  }

  async longPressIndia(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.india));
  }

  async expectIndiaHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.india), timeoutMs);
  }

  async expectIndiaText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.india), expected, timeoutMs);
  }

  async expectIndiaContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.india), substring, timeoutMs);
  }

  async expectIndiaValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.india), value, timeoutMs);
  }

  async expectIndiaEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.india), timeoutMs);
  }

  async expectIndiaDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.india), timeoutMs);
  }

  async expectIndiaChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.india), timeoutMs);
  }

  async expectIndiaUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.india), timeoutMs);
  }

  async expectIndiaFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.india), timeoutMs);
  }

  async expectIndiaCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.india), count, timeoutMs);
  }

  async scrollIndiaIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.india));
  }

  async doubleClickLinkToEnInPartnerLocator(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInPartnerLocator));
  }

  async longPressLinkToEnInPartnerLocator(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInPartnerLocator));
  }

  async expectLinkToEnInPartnerLocatorHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInPartnerLocator), expected, timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInPartnerLocator), substring, timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInPartnerLocator), value, timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInPartnerLocator), count, timeoutMs);
  }

  async scrollLinkToEnInPartnerLocatorIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInPartnerLocator));
  }

  async doubleClickLinkToHttpsCloudShureCom(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsCloudShureCom));
  }

  async longPressLinkToHttpsCloudShureCom(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsCloudShureCom));
  }

  async expectLinkToHttpsCloudShureComHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsCloudShureCom), expected, timeoutMs);
  }

  async expectLinkToHttpsCloudShureComContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsCloudShureCom), substring, timeoutMs);
  }

  async expectLinkToHttpsCloudShureComValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsCloudShureCom), value, timeoutMs);
  }

  async expectLinkToHttpsCloudShureComEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsCloudShureCom), count, timeoutMs);
  }

  async scrollLinkToHttpsCloudShureComIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsCloudShureCom));
  }

  async doubleClickLinkToEnIn(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnIn));
  }

  async longPressLinkToEnIn(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnIn));
  }

  async expectLinkToEnInHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnIn), expected, timeoutMs);
  }

  async expectLinkToEnInContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnIn), substring, timeoutMs);
  }

  async expectLinkToEnInValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnIn), value, timeoutMs);
  }

  async expectLinkToEnInEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnIn), count, timeoutMs);
  }

  async scrollLinkToEnInIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnIn));
  }

  async longPressProducts(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.products));
  }

  async expectProductsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.products), timeoutMs);
  }

  async expectProductsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.products), expected, timeoutMs);
  }

  async expectProductsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.products), substring, timeoutMs);
  }

  async expectProductsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.products), value, timeoutMs);
  }

  async expectProductsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.products), timeoutMs);
  }

  async expectProductsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.products), timeoutMs);
  }

  async expectProductsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.products), timeoutMs);
  }

  async expectProductsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.products), timeoutMs);
  }

  async expectProductsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.products), timeoutMs);
  }

  async expectProductsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.products), count, timeoutMs);
  }

  async scrollProductsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.products));
  }

  async longPressDiscover(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.discover));
  }

  async expectDiscoverHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.discover), timeoutMs);
  }

  async expectDiscoverText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.discover), expected, timeoutMs);
  }

  async expectDiscoverContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.discover), substring, timeoutMs);
  }

  async expectDiscoverValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.discover), value, timeoutMs);
  }

  async expectDiscoverEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.discover), timeoutMs);
  }

  async expectDiscoverDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.discover), timeoutMs);
  }

  async expectDiscoverChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.discover), timeoutMs);
  }

  async expectDiscoverUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.discover), timeoutMs);
  }

  async expectDiscoverFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.discover), timeoutMs);
  }

  async expectDiscoverCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.discover), count, timeoutMs);
  }

  async scrollDiscoverIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.discover));
  }

  async longPressSupport(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.support));
  }

  async expectSupportHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.support), timeoutMs);
  }

  async expectSupportText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.support), expected, timeoutMs);
  }

  async expectSupportContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.support), substring, timeoutMs);
  }

  async expectSupportValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.support), value, timeoutMs);
  }

  async expectSupportEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.support), timeoutMs);
  }

  async expectSupportDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.support), timeoutMs);
  }

  async expectSupportChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.support), timeoutMs);
  }

  async expectSupportUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.support), timeoutMs);
  }

  async expectSupportFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.support), timeoutMs);
  }

  async expectSupportCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.support), count, timeoutMs);
  }

  async scrollSupportIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.support));
  }

  async typeTextSearch(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.search), value);
  }

  async expectSearchHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.search), timeoutMs);
  }

  async expectSearchText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.search), expected, timeoutMs);
  }

  async expectSearchContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.search), substring, timeoutMs);
  }

  async expectSearchValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.search), value, timeoutMs);
  }

  async expectSearchEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.search), timeoutMs);
  }

  async expectSearchDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.search), timeoutMs);
  }

  async expectSearchChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.search), timeoutMs);
  }

  async expectSearchUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.search), timeoutMs);
  }

  async expectSearchFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.search), timeoutMs);
  }

  async expectSearchCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.search), count, timeoutMs);
  }

  async scrollSearchIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.search));
  }

  async doubleClickSearchIcon(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.searchIcon));
  }

  async longPressSearchIcon(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.searchIcon));
  }

  async expectSearchIconHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.searchIcon), expected, timeoutMs);
  }

  async expectSearchIconContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.searchIcon), substring, timeoutMs);
  }

  async expectSearchIconValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.searchIcon), value, timeoutMs);
  }

  async expectSearchIconEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.searchIcon), count, timeoutMs);
  }

  async scrollSearchIconIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.searchIcon));
  }

  async doubleClickVocalistBandQlxdKSM9Tif(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.vocalistBandQlxdKSM9Tif));
  }

  async longPressVocalistBandQlxdKSM9Tif(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.vocalistBandQlxdKSM9Tif));
  }

  async expectVocalistBandQlxdKSM9TifHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.vocalistBandQlxdKSM9Tif), timeoutMs);
  }

  async expectVocalistBandQlxdKSM9TifText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.vocalistBandQlxdKSM9Tif), expected, timeoutMs);
  }

  async expectVocalistBandQlxdKSM9TifContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.vocalistBandQlxdKSM9Tif), substring, timeoutMs);
  }

  async expectVocalistBandQlxdKSM9TifValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.vocalistBandQlxdKSM9Tif), value, timeoutMs);
  }

  async expectVocalistBandQlxdKSM9TifEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.vocalistBandQlxdKSM9Tif), timeoutMs);
  }

  async expectVocalistBandQlxdKSM9TifDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.vocalistBandQlxdKSM9Tif), timeoutMs);
  }

  async expectVocalistBandQlxdKSM9TifChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.vocalistBandQlxdKSM9Tif), timeoutMs);
  }

  async expectVocalistBandQlxdKSM9TifUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.vocalistBandQlxdKSM9Tif), timeoutMs);
  }

  async expectVocalistBandQlxdKSM9TifFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.vocalistBandQlxdKSM9Tif), timeoutMs);
  }

  async expectVocalistBandQlxdKSM9TifCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.vocalistBandQlxdKSM9Tif), count, timeoutMs);
  }

  async scrollVocalistBandQlxdKSM9TifIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.vocalistBandQlxdKSM9Tif));
  }

  async clickAmplifyYourImpactWith(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.amplifyYourImpactWith));
  }

  async doubleClickAmplifyYourImpactWith(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.amplifyYourImpactWith));
  }

  async longPressAmplifyYourImpactWith(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.amplifyYourImpactWith));
  }

  async expectAmplifyYourImpactWithHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.amplifyYourImpactWith), timeoutMs);
  }

  async expectAmplifyYourImpactWithText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.amplifyYourImpactWith), expected, timeoutMs);
  }

  async expectAmplifyYourImpactWithContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.amplifyYourImpactWith), substring, timeoutMs);
  }

  async expectAmplifyYourImpactWithValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.amplifyYourImpactWith), value, timeoutMs);
  }

  async expectAmplifyYourImpactWithEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.amplifyYourImpactWith), timeoutMs);
  }

  async expectAmplifyYourImpactWithDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.amplifyYourImpactWith), timeoutMs);
  }

  async expectAmplifyYourImpactWithChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.amplifyYourImpactWith), timeoutMs);
  }

  async expectAmplifyYourImpactWithUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.amplifyYourImpactWith), timeoutMs);
  }

  async expectAmplifyYourImpactWithFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.amplifyYourImpactWith), timeoutMs);
  }

  async expectAmplifyYourImpactWithCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.amplifyYourImpactWith), count, timeoutMs);
  }

  async scrollAmplifyYourImpactWithIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.amplifyYourImpactWith));
  }

  async clickExploreApplications(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.exploreApplications));
  }

  async doubleClickExploreApplications(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.exploreApplications));
  }

  async longPressExploreApplications(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.exploreApplications));
  }

  async expectExploreApplicationsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.exploreApplications), timeoutMs);
  }

  async expectExploreApplicationsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.exploreApplications), expected, timeoutMs);
  }

  async expectExploreApplicationsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.exploreApplications), substring, timeoutMs);
  }

  async expectExploreApplicationsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.exploreApplications), value, timeoutMs);
  }

  async expectExploreApplicationsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.exploreApplications), timeoutMs);
  }

  async expectExploreApplicationsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.exploreApplications), timeoutMs);
  }

  async expectExploreApplicationsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.exploreApplications), timeoutMs);
  }

  async expectExploreApplicationsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.exploreApplications), timeoutMs);
  }

  async expectExploreApplicationsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.exploreApplications), timeoutMs);
  }

  async expectExploreApplicationsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.exploreApplications), count, timeoutMs);
  }

  async scrollExploreApplicationsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.exploreApplications));
  }

  async doubleClickLinkToEnInApplicationsLivePerformanceLivePerformance(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsLivePerformanceLivePerformance));
  }

  async longPressLinkToEnInApplicationsLivePerformanceLivePerformance(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsLivePerformanceLivePerformance));
  }

  async expectLinkToEnInApplicationsLivePerformanceLivePerformanceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsLivePerformanceLivePerformance), timeoutMs);
  }

  async expectLinkToEnInApplicationsLivePerformanceLivePerformanceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsLivePerformanceLivePerformance), expected, timeoutMs);
  }

  async expectLinkToEnInApplicationsLivePerformanceLivePerformanceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsLivePerformanceLivePerformance), substring, timeoutMs);
  }

  async expectLinkToEnInApplicationsLivePerformanceLivePerformanceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsLivePerformanceLivePerformance), value, timeoutMs);
  }

  async expectLinkToEnInApplicationsLivePerformanceLivePerformanceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsLivePerformanceLivePerformance), timeoutMs);
  }

  async expectLinkToEnInApplicationsLivePerformanceLivePerformanceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsLivePerformanceLivePerformance), timeoutMs);
  }

  async expectLinkToEnInApplicationsLivePerformanceLivePerformanceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsLivePerformanceLivePerformance), timeoutMs);
  }

  async expectLinkToEnInApplicationsLivePerformanceLivePerformanceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsLivePerformanceLivePerformance), timeoutMs);
  }

  async expectLinkToEnInApplicationsLivePerformanceLivePerformanceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsLivePerformanceLivePerformance), timeoutMs);
  }

  async expectLinkToEnInApplicationsLivePerformanceLivePerformanceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsLivePerformanceLivePerformance), count, timeoutMs);
  }

  async scrollLinkToEnInApplicationsLivePerformanceLivePerformanceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsLivePerformanceLivePerformance));
  }

  async doubleClickKSM11BlackK11BHandheldOnStage4PortraitWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.kSM11BlackK11BHandheldOnStage4PortraitWebp));
  }

  async longPressKSM11BlackK11BHandheldOnStage4PortraitWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.kSM11BlackK11BHandheldOnStage4PortraitWebp));
  }

  async expectKSM11BlackK11BHandheldOnStage4PortraitWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.kSM11BlackK11BHandheldOnStage4PortraitWebp), timeoutMs);
  }

  async expectKSM11BlackK11BHandheldOnStage4PortraitWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.kSM11BlackK11BHandheldOnStage4PortraitWebp), expected, timeoutMs);
  }

  async expectKSM11BlackK11BHandheldOnStage4PortraitWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.kSM11BlackK11BHandheldOnStage4PortraitWebp), substring, timeoutMs);
  }

  async expectKSM11BlackK11BHandheldOnStage4PortraitWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.kSM11BlackK11BHandheldOnStage4PortraitWebp), value, timeoutMs);
  }

  async expectKSM11BlackK11BHandheldOnStage4PortraitWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.kSM11BlackK11BHandheldOnStage4PortraitWebp), timeoutMs);
  }

  async expectKSM11BlackK11BHandheldOnStage4PortraitWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.kSM11BlackK11BHandheldOnStage4PortraitWebp), timeoutMs);
  }

  async expectKSM11BlackK11BHandheldOnStage4PortraitWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.kSM11BlackK11BHandheldOnStage4PortraitWebp), timeoutMs);
  }

  async expectKSM11BlackK11BHandheldOnStage4PortraitWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.kSM11BlackK11BHandheldOnStage4PortraitWebp), timeoutMs);
  }

  async expectKSM11BlackK11BHandheldOnStage4PortraitWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.kSM11BlackK11BHandheldOnStage4PortraitWebp), timeoutMs);
  }

  async expectKSM11BlackK11BHandheldOnStage4PortraitWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.kSM11BlackK11BHandheldOnStage4PortraitWebp), count, timeoutMs);
  }

  async scrollKSM11BlackK11BHandheldOnStage4PortraitWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.kSM11BlackK11BHandheldOnStage4PortraitWebp));
  }

  async clickLivePerformance(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.livePerformance));
  }

  async doubleClickLivePerformance(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.livePerformance));
  }

  async longPressLivePerformance(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.livePerformance));
  }

  async expectLivePerformanceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.livePerformance), timeoutMs);
  }

  async expectLivePerformanceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.livePerformance), expected, timeoutMs);
  }

  async expectLivePerformanceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.livePerformance), substring, timeoutMs);
  }

  async expectLivePerformanceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.livePerformance), value, timeoutMs);
  }

  async expectLivePerformanceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.livePerformance), timeoutMs);
  }

  async expectLivePerformanceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.livePerformance), timeoutMs);
  }

  async expectLivePerformanceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.livePerformance), timeoutMs);
  }

  async expectLivePerformanceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.livePerformance), timeoutMs);
  }

  async expectLivePerformanceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.livePerformance), timeoutMs);
  }

  async expectLivePerformanceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.livePerformance), count, timeoutMs);
  }

  async scrollLivePerformanceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.livePerformance));
  }

  async doubleClickLinkToEnInApplicationsBroadcastBroadcast(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsBroadcastBroadcast));
  }

  async longPressLinkToEnInApplicationsBroadcastBroadcast(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsBroadcastBroadcast));
  }

  async expectLinkToEnInApplicationsBroadcastBroadcastHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsBroadcastBroadcast), timeoutMs);
  }

  async expectLinkToEnInApplicationsBroadcastBroadcastText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsBroadcastBroadcast), expected, timeoutMs);
  }

  async expectLinkToEnInApplicationsBroadcastBroadcastContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsBroadcastBroadcast), substring, timeoutMs);
  }

  async expectLinkToEnInApplicationsBroadcastBroadcastValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsBroadcastBroadcast), value, timeoutMs);
  }

  async expectLinkToEnInApplicationsBroadcastBroadcastEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsBroadcastBroadcast), timeoutMs);
  }

  async expectLinkToEnInApplicationsBroadcastBroadcastDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsBroadcastBroadcast), timeoutMs);
  }

  async expectLinkToEnInApplicationsBroadcastBroadcastChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsBroadcastBroadcast), timeoutMs);
  }

  async expectLinkToEnInApplicationsBroadcastBroadcastUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsBroadcastBroadcast), timeoutMs);
  }

  async expectLinkToEnInApplicationsBroadcastBroadcastFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsBroadcastBroadcast), timeoutMs);
  }

  async expectLinkToEnInApplicationsBroadcastBroadcastCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsBroadcastBroadcast), count, timeoutMs);
  }

  async scrollLinkToEnInApplicationsBroadcastBroadcastIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsBroadcastBroadcast));
  }

  async doubleClickDuraPlexLifestyleBroadcastAnchorModelModelDL4DesatWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.duraPlexLifestyleBroadcastAnchorModelModelDL4DesatWebp));
  }

  async longPressDuraPlexLifestyleBroadcastAnchorModelModelDL4DesatWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.duraPlexLifestyleBroadcastAnchorModelModelDL4DesatWebp));
  }

  async expectDuraPlexLifestyleBroadcastAnchorModelModelDL4DesatWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.duraPlexLifestyleBroadcastAnchorModelModelDL4DesatWebp), timeoutMs);
  }

  async expectDuraPlexLifestyleBroadcastAnchorModelModelDL4DesatWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.duraPlexLifestyleBroadcastAnchorModelModelDL4DesatWebp), expected, timeoutMs);
  }

  async expectDuraPlexLifestyleBroadcastAnchorModelModelDL4DesatWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.duraPlexLifestyleBroadcastAnchorModelModelDL4DesatWebp), substring, timeoutMs);
  }

  async expectDuraPlexLifestyleBroadcastAnchorModelModelDL4DesatWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.duraPlexLifestyleBroadcastAnchorModelModelDL4DesatWebp), value, timeoutMs);
  }

  async expectDuraPlexLifestyleBroadcastAnchorModelModelDL4DesatWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.duraPlexLifestyleBroadcastAnchorModelModelDL4DesatWebp), timeoutMs);
  }

  async expectDuraPlexLifestyleBroadcastAnchorModelModelDL4DesatWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.duraPlexLifestyleBroadcastAnchorModelModelDL4DesatWebp), timeoutMs);
  }

  async expectDuraPlexLifestyleBroadcastAnchorModelModelDL4DesatWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.duraPlexLifestyleBroadcastAnchorModelModelDL4DesatWebp), timeoutMs);
  }

  async expectDuraPlexLifestyleBroadcastAnchorModelModelDL4DesatWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.duraPlexLifestyleBroadcastAnchorModelModelDL4DesatWebp), timeoutMs);
  }

  async expectDuraPlexLifestyleBroadcastAnchorModelModelDL4DesatWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.duraPlexLifestyleBroadcastAnchorModelModelDL4DesatWebp), timeoutMs);
  }

  async expectDuraPlexLifestyleBroadcastAnchorModelModelDL4DesatWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.duraPlexLifestyleBroadcastAnchorModelModelDL4DesatWebp), count, timeoutMs);
  }

  async scrollDuraPlexLifestyleBroadcastAnchorModelModelDL4DesatWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.duraPlexLifestyleBroadcastAnchorModelModelDL4DesatWebp));
  }

  async clickBroadcast(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.broadcast));
  }

  async doubleClickBroadcast(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.broadcast));
  }

  async longPressBroadcast(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.broadcast));
  }

  async expectBroadcastHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.broadcast), timeoutMs);
  }

  async expectBroadcastText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.broadcast), expected, timeoutMs);
  }

  async expectBroadcastContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.broadcast), substring, timeoutMs);
  }

  async expectBroadcastValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.broadcast), value, timeoutMs);
  }

  async expectBroadcastEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.broadcast), timeoutMs);
  }

  async expectBroadcastDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.broadcast), timeoutMs);
  }

  async expectBroadcastChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.broadcast), timeoutMs);
  }

  async expectBroadcastUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.broadcast), timeoutMs);
  }

  async expectBroadcastFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.broadcast), timeoutMs);
  }

  async expectBroadcastCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.broadcast), count, timeoutMs);
  }

  async scrollBroadcastIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.broadcast));
  }

  async doubleClickLinkToEnInApplicationsLocationSoundLocationSound(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsLocationSoundLocationSound));
  }

  async longPressLinkToEnInApplicationsLocationSoundLocationSound(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsLocationSoundLocationSound));
  }

  async expectLinkToEnInApplicationsLocationSoundLocationSoundHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsLocationSoundLocationSound), timeoutMs);
  }

  async expectLinkToEnInApplicationsLocationSoundLocationSoundText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsLocationSoundLocationSound), expected, timeoutMs);
  }

  async expectLinkToEnInApplicationsLocationSoundLocationSoundContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsLocationSoundLocationSound), substring, timeoutMs);
  }

  async expectLinkToEnInApplicationsLocationSoundLocationSoundValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsLocationSoundLocationSound), value, timeoutMs);
  }

  async expectLinkToEnInApplicationsLocationSoundLocationSoundEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsLocationSoundLocationSound), timeoutMs);
  }

  async expectLinkToEnInApplicationsLocationSoundLocationSoundDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsLocationSoundLocationSound), timeoutMs);
  }

  async expectLinkToEnInApplicationsLocationSoundLocationSoundChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsLocationSoundLocationSound), timeoutMs);
  }

  async expectLinkToEnInApplicationsLocationSoundLocationSoundUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsLocationSoundLocationSound), timeoutMs);
  }

  async expectLinkToEnInApplicationsLocationSoundLocationSoundFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsLocationSoundLocationSound), timeoutMs);
  }

  async expectLinkToEnInApplicationsLocationSoundLocationSoundCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsLocationSoundLocationSound), count, timeoutMs);
  }

  async scrollLinkToEnInApplicationsLocationSoundLocationSoundIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsLocationSoundLocationSound));
  }

  async doubleClickADX5DEfpEngineerSetSoundcartClose2Webp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.aDX5DEfpEngineerSetSoundcartClose2Webp));
  }

  async longPressADX5DEfpEngineerSetSoundcartClose2Webp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.aDX5DEfpEngineerSetSoundcartClose2Webp));
  }

  async expectADX5DEfpEngineerSetSoundcartClose2WebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.aDX5DEfpEngineerSetSoundcartClose2Webp), timeoutMs);
  }

  async expectADX5DEfpEngineerSetSoundcartClose2WebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.aDX5DEfpEngineerSetSoundcartClose2Webp), expected, timeoutMs);
  }

  async expectADX5DEfpEngineerSetSoundcartClose2WebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.aDX5DEfpEngineerSetSoundcartClose2Webp), substring, timeoutMs);
  }

  async expectADX5DEfpEngineerSetSoundcartClose2WebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.aDX5DEfpEngineerSetSoundcartClose2Webp), value, timeoutMs);
  }

  async expectADX5DEfpEngineerSetSoundcartClose2WebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.aDX5DEfpEngineerSetSoundcartClose2Webp), timeoutMs);
  }

  async expectADX5DEfpEngineerSetSoundcartClose2WebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.aDX5DEfpEngineerSetSoundcartClose2Webp), timeoutMs);
  }

  async expectADX5DEfpEngineerSetSoundcartClose2WebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.aDX5DEfpEngineerSetSoundcartClose2Webp), timeoutMs);
  }

  async expectADX5DEfpEngineerSetSoundcartClose2WebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.aDX5DEfpEngineerSetSoundcartClose2Webp), timeoutMs);
  }

  async expectADX5DEfpEngineerSetSoundcartClose2WebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.aDX5DEfpEngineerSetSoundcartClose2Webp), timeoutMs);
  }

  async expectADX5DEfpEngineerSetSoundcartClose2WebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.aDX5DEfpEngineerSetSoundcartClose2Webp), count, timeoutMs);
  }

  async scrollADX5DEfpEngineerSetSoundcartClose2WebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.aDX5DEfpEngineerSetSoundcartClose2Webp));
  }

  async clickLocationSound(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.locationSound));
  }

  async doubleClickLocationSound(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.locationSound));
  }

  async longPressLocationSound(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.locationSound));
  }

  async expectLocationSoundHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.locationSound), timeoutMs);
  }

  async expectLocationSoundText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.locationSound), expected, timeoutMs);
  }

  async expectLocationSoundContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.locationSound), substring, timeoutMs);
  }

  async expectLocationSoundValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.locationSound), value, timeoutMs);
  }

  async expectLocationSoundEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.locationSound), timeoutMs);
  }

  async expectLocationSoundDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.locationSound), timeoutMs);
  }

  async expectLocationSoundChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.locationSound), timeoutMs);
  }

  async expectLocationSoundUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.locationSound), timeoutMs);
  }

  async expectLocationSoundFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.locationSound), timeoutMs);
  }

  async expectLocationSoundCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.locationSound), count, timeoutMs);
  }

  async scrollLocationSoundIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.locationSound));
  }

  async doubleClickLinkToEnInApplicationsTheaterTheater(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsTheaterTheater));
  }

  async longPressLinkToEnInApplicationsTheaterTheater(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsTheaterTheater));
  }

  async expectLinkToEnInApplicationsTheaterTheaterHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsTheaterTheater), timeoutMs);
  }

  async expectLinkToEnInApplicationsTheaterTheaterText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsTheaterTheater), expected, timeoutMs);
  }

  async expectLinkToEnInApplicationsTheaterTheaterContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsTheaterTheater), substring, timeoutMs);
  }

  async expectLinkToEnInApplicationsTheaterTheaterValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsTheaterTheater), value, timeoutMs);
  }

  async expectLinkToEnInApplicationsTheaterTheaterEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsTheaterTheater), timeoutMs);
  }

  async expectLinkToEnInApplicationsTheaterTheaterDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsTheaterTheater), timeoutMs);
  }

  async expectLinkToEnInApplicationsTheaterTheaterChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsTheaterTheater), timeoutMs);
  }

  async expectLinkToEnInApplicationsTheaterTheaterUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsTheaterTheater), timeoutMs);
  }

  async expectLinkToEnInApplicationsTheaterTheaterFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsTheaterTheater), timeoutMs);
  }

  async expectLinkToEnInApplicationsTheaterTheaterCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsTheaterTheater), count, timeoutMs);
  }

  async scrollLinkToEnInApplicationsTheaterTheaterIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsTheaterTheater));
  }

  async doubleClickTheaterCurtainHrDesatWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.theaterCurtainHrDesatWebp));
  }

  async longPressTheaterCurtainHrDesatWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.theaterCurtainHrDesatWebp));
  }

  async expectTheaterCurtainHrDesatWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.theaterCurtainHrDesatWebp), timeoutMs);
  }

  async expectTheaterCurtainHrDesatWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.theaterCurtainHrDesatWebp), expected, timeoutMs);
  }

  async expectTheaterCurtainHrDesatWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.theaterCurtainHrDesatWebp), substring, timeoutMs);
  }

  async expectTheaterCurtainHrDesatWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.theaterCurtainHrDesatWebp), value, timeoutMs);
  }

  async expectTheaterCurtainHrDesatWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.theaterCurtainHrDesatWebp), timeoutMs);
  }

  async expectTheaterCurtainHrDesatWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.theaterCurtainHrDesatWebp), timeoutMs);
  }

  async expectTheaterCurtainHrDesatWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.theaterCurtainHrDesatWebp), timeoutMs);
  }

  async expectTheaterCurtainHrDesatWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.theaterCurtainHrDesatWebp), timeoutMs);
  }

  async expectTheaterCurtainHrDesatWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.theaterCurtainHrDesatWebp), timeoutMs);
  }

  async expectTheaterCurtainHrDesatWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.theaterCurtainHrDesatWebp), count, timeoutMs);
  }

  async scrollTheaterCurtainHrDesatWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.theaterCurtainHrDesatWebp));
  }

  async clickTheater(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.theater));
  }

  async doubleClickTheater(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.theater));
  }

  async longPressTheater(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.theater));
  }

  async expectTheaterHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.theater), timeoutMs);
  }

  async expectTheaterText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.theater), expected, timeoutMs);
  }

  async expectTheaterContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.theater), substring, timeoutMs);
  }

  async expectTheaterValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.theater), value, timeoutMs);
  }

  async expectTheaterEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.theater), timeoutMs);
  }

  async expectTheaterDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.theater), timeoutMs);
  }

  async expectTheaterChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.theater), timeoutMs);
  }

  async expectTheaterUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.theater), timeoutMs);
  }

  async expectTheaterFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.theater), timeoutMs);
  }

  async expectTheaterCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.theater), count, timeoutMs);
  }

  async scrollTheaterIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.theater));
  }

  async doubleClickLinkToEnInApplicationsHousesOfWorshipHousesOfWorship(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsHousesOfWorshipHousesOfWorship));
  }

  async longPressLinkToEnInApplicationsHousesOfWorshipHousesOfWorship(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsHousesOfWorshipHousesOfWorship));
  }

  async expectLinkToEnInApplicationsHousesOfWorshipHousesOfWorshipHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsHousesOfWorshipHousesOfWorship), timeoutMs);
  }

  async expectLinkToEnInApplicationsHousesOfWorshipHousesOfWorshipText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsHousesOfWorshipHousesOfWorship), expected, timeoutMs);
  }

  async expectLinkToEnInApplicationsHousesOfWorshipHousesOfWorshipContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsHousesOfWorshipHousesOfWorship), substring, timeoutMs);
  }

  async expectLinkToEnInApplicationsHousesOfWorshipHousesOfWorshipValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsHousesOfWorshipHousesOfWorship), value, timeoutMs);
  }

  async expectLinkToEnInApplicationsHousesOfWorshipHousesOfWorshipEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsHousesOfWorshipHousesOfWorship), timeoutMs);
  }

  async expectLinkToEnInApplicationsHousesOfWorshipHousesOfWorshipDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsHousesOfWorshipHousesOfWorship), timeoutMs);
  }

  async expectLinkToEnInApplicationsHousesOfWorshipHousesOfWorshipChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsHousesOfWorshipHousesOfWorship), timeoutMs);
  }

  async expectLinkToEnInApplicationsHousesOfWorshipHousesOfWorshipUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsHousesOfWorshipHousesOfWorship), timeoutMs);
  }

  async expectLinkToEnInApplicationsHousesOfWorshipHousesOfWorshipFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsHousesOfWorshipHousesOfWorship), timeoutMs);
  }

  async expectLinkToEnInApplicationsHousesOfWorshipHousesOfWorshipCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsHousesOfWorshipHousesOfWorship), count, timeoutMs);
  }

  async scrollLinkToEnInApplicationsHousesOfWorshipHousesOfWorshipIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsHousesOfWorshipHousesOfWorship));
  }

  async doubleClickQlxDWorshipAlt1EnviroEmeaNoScreenDesatWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.qlxDWorshipAlt1EnviroEmeaNoScreenDesatWebp));
  }

  async longPressQlxDWorshipAlt1EnviroEmeaNoScreenDesatWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.qlxDWorshipAlt1EnviroEmeaNoScreenDesatWebp));
  }

  async expectQlxDWorshipAlt1EnviroEmeaNoScreenDesatWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.qlxDWorshipAlt1EnviroEmeaNoScreenDesatWebp), timeoutMs);
  }

  async expectQlxDWorshipAlt1EnviroEmeaNoScreenDesatWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.qlxDWorshipAlt1EnviroEmeaNoScreenDesatWebp), expected, timeoutMs);
  }

  async expectQlxDWorshipAlt1EnviroEmeaNoScreenDesatWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.qlxDWorshipAlt1EnviroEmeaNoScreenDesatWebp), substring, timeoutMs);
  }

  async expectQlxDWorshipAlt1EnviroEmeaNoScreenDesatWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.qlxDWorshipAlt1EnviroEmeaNoScreenDesatWebp), value, timeoutMs);
  }

  async expectQlxDWorshipAlt1EnviroEmeaNoScreenDesatWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.qlxDWorshipAlt1EnviroEmeaNoScreenDesatWebp), timeoutMs);
  }

  async expectQlxDWorshipAlt1EnviroEmeaNoScreenDesatWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.qlxDWorshipAlt1EnviroEmeaNoScreenDesatWebp), timeoutMs);
  }

  async expectQlxDWorshipAlt1EnviroEmeaNoScreenDesatWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.qlxDWorshipAlt1EnviroEmeaNoScreenDesatWebp), timeoutMs);
  }

  async expectQlxDWorshipAlt1EnviroEmeaNoScreenDesatWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.qlxDWorshipAlt1EnviroEmeaNoScreenDesatWebp), timeoutMs);
  }

  async expectQlxDWorshipAlt1EnviroEmeaNoScreenDesatWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.qlxDWorshipAlt1EnviroEmeaNoScreenDesatWebp), timeoutMs);
  }

  async expectQlxDWorshipAlt1EnviroEmeaNoScreenDesatWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.qlxDWorshipAlt1EnviroEmeaNoScreenDesatWebp), count, timeoutMs);
  }

  async scrollQlxDWorshipAlt1EnviroEmeaNoScreenDesatWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.qlxDWorshipAlt1EnviroEmeaNoScreenDesatWebp));
  }

  async clickHousesOfWorship(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.housesOfWorship));
  }

  async doubleClickHousesOfWorship(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.housesOfWorship));
  }

  async longPressHousesOfWorship(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.housesOfWorship));
  }

  async expectHousesOfWorshipHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.housesOfWorship), timeoutMs);
  }

  async expectHousesOfWorshipText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.housesOfWorship), expected, timeoutMs);
  }

  async expectHousesOfWorshipContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.housesOfWorship), substring, timeoutMs);
  }

  async expectHousesOfWorshipValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.housesOfWorship), value, timeoutMs);
  }

  async expectHousesOfWorshipEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.housesOfWorship), timeoutMs);
  }

  async expectHousesOfWorshipDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.housesOfWorship), timeoutMs);
  }

  async expectHousesOfWorshipChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.housesOfWorship), timeoutMs);
  }

  async expectHousesOfWorshipUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.housesOfWorship), timeoutMs);
  }

  async expectHousesOfWorshipFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.housesOfWorship), timeoutMs);
  }

  async expectHousesOfWorshipCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.housesOfWorship), count, timeoutMs);
  }

  async scrollHousesOfWorshipIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.housesOfWorship));
  }

  async doubleClickLinkToEnInApplicationsStudioRecordingStudioRecording(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsStudioRecordingStudioRecording));
  }

  async longPressLinkToEnInApplicationsStudioRecordingStudioRecording(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsStudioRecordingStudioRecording));
  }

  async expectLinkToEnInApplicationsStudioRecordingStudioRecordingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsStudioRecordingStudioRecording), timeoutMs);
  }

  async expectLinkToEnInApplicationsStudioRecordingStudioRecordingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsStudioRecordingStudioRecording), expected, timeoutMs);
  }

  async expectLinkToEnInApplicationsStudioRecordingStudioRecordingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsStudioRecordingStudioRecording), substring, timeoutMs);
  }

  async expectLinkToEnInApplicationsStudioRecordingStudioRecordingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsStudioRecordingStudioRecording), value, timeoutMs);
  }

  async expectLinkToEnInApplicationsStudioRecordingStudioRecordingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsStudioRecordingStudioRecording), timeoutMs);
  }

  async expectLinkToEnInApplicationsStudioRecordingStudioRecordingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsStudioRecordingStudioRecording), timeoutMs);
  }

  async expectLinkToEnInApplicationsStudioRecordingStudioRecordingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsStudioRecordingStudioRecording), timeoutMs);
  }

  async expectLinkToEnInApplicationsStudioRecordingStudioRecordingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsStudioRecordingStudioRecording), timeoutMs);
  }

  async expectLinkToEnInApplicationsStudioRecordingStudioRecordingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsStudioRecordingStudioRecording), timeoutMs);
  }

  async expectLinkToEnInApplicationsStudioRecordingStudioRecordingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsStudioRecordingStudioRecording), count, timeoutMs);
  }

  async scrollLinkToEnInApplicationsStudioRecordingStudioRecordingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInApplicationsStudioRecordingStudioRecording));
  }

  async doubleClickGoldwatchKSM141OnStandMediumVerticalWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.goldwatchKSM141OnStandMediumVerticalWebp));
  }

  async longPressGoldwatchKSM141OnStandMediumVerticalWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.goldwatchKSM141OnStandMediumVerticalWebp));
  }

  async expectGoldwatchKSM141OnStandMediumVerticalWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.goldwatchKSM141OnStandMediumVerticalWebp), timeoutMs);
  }

  async expectGoldwatchKSM141OnStandMediumVerticalWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.goldwatchKSM141OnStandMediumVerticalWebp), expected, timeoutMs);
  }

  async expectGoldwatchKSM141OnStandMediumVerticalWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.goldwatchKSM141OnStandMediumVerticalWebp), substring, timeoutMs);
  }

  async expectGoldwatchKSM141OnStandMediumVerticalWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.goldwatchKSM141OnStandMediumVerticalWebp), value, timeoutMs);
  }

  async expectGoldwatchKSM141OnStandMediumVerticalWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.goldwatchKSM141OnStandMediumVerticalWebp), timeoutMs);
  }

  async expectGoldwatchKSM141OnStandMediumVerticalWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.goldwatchKSM141OnStandMediumVerticalWebp), timeoutMs);
  }

  async expectGoldwatchKSM141OnStandMediumVerticalWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.goldwatchKSM141OnStandMediumVerticalWebp), timeoutMs);
  }

  async expectGoldwatchKSM141OnStandMediumVerticalWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.goldwatchKSM141OnStandMediumVerticalWebp), timeoutMs);
  }

  async expectGoldwatchKSM141OnStandMediumVerticalWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.goldwatchKSM141OnStandMediumVerticalWebp), timeoutMs);
  }

  async expectGoldwatchKSM141OnStandMediumVerticalWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.goldwatchKSM141OnStandMediumVerticalWebp), count, timeoutMs);
  }

  async scrollGoldwatchKSM141OnStandMediumVerticalWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.goldwatchKSM141OnStandMediumVerticalWebp));
  }

  async clickStudioRecording(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.studioRecording));
  }

  async doubleClickStudioRecording(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.studioRecording));
  }

  async longPressStudioRecording(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.studioRecording));
  }

  async expectStudioRecordingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.studioRecording), timeoutMs);
  }

  async expectStudioRecordingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.studioRecording), expected, timeoutMs);
  }

  async expectStudioRecordingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.studioRecording), substring, timeoutMs);
  }

  async expectStudioRecordingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.studioRecording), value, timeoutMs);
  }

  async expectStudioRecordingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.studioRecording), timeoutMs);
  }

  async expectStudioRecordingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.studioRecording), timeoutMs);
  }

  async expectStudioRecordingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.studioRecording), timeoutMs);
  }

  async expectStudioRecordingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.studioRecording), timeoutMs);
  }

  async expectStudioRecordingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.studioRecording), timeoutMs);
  }

  async expectStudioRecordingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.studioRecording), count, timeoutMs);
  }

  async scrollStudioRecordingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.studioRecording));
  }

  async longPressPreviousSlide(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.previousSlide));
  }

  async expectPreviousSlideHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.previousSlide), expected, timeoutMs);
  }

  async expectPreviousSlideContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.previousSlide), substring, timeoutMs);
  }

  async expectPreviousSlideValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.previousSlide), value, timeoutMs);
  }

  async expectPreviousSlideEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.previousSlide), count, timeoutMs);
  }

  async scrollPreviousSlideIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.previousSlide));
  }

  async longPressNextSlide(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.nextSlide));
  }

  async expectNextSlideHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.nextSlide), expected, timeoutMs);
  }

  async expectNextSlideContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.nextSlide), substring, timeoutMs);
  }

  async expectNextSlideValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.nextSlide), value, timeoutMs);
  }

  async expectNextSlideEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.nextSlide), count, timeoutMs);
  }

  async scrollNextSlideIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.nextSlide));
  }

  async clickExceedingTheDemandsOf(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.exceedingTheDemandsOf));
  }

  async doubleClickExceedingTheDemandsOf(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.exceedingTheDemandsOf));
  }

  async longPressExceedingTheDemandsOf(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.exceedingTheDemandsOf));
  }

  async expectExceedingTheDemandsOfHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.exceedingTheDemandsOf), timeoutMs);
  }

  async expectExceedingTheDemandsOfText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.exceedingTheDemandsOf), expected, timeoutMs);
  }

  async expectExceedingTheDemandsOfContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.exceedingTheDemandsOf), substring, timeoutMs);
  }

  async expectExceedingTheDemandsOfValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.exceedingTheDemandsOf), value, timeoutMs);
  }

  async expectExceedingTheDemandsOfEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.exceedingTheDemandsOf), timeoutMs);
  }

  async expectExceedingTheDemandsOfDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.exceedingTheDemandsOf), timeoutMs);
  }

  async expectExceedingTheDemandsOfChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.exceedingTheDemandsOf), timeoutMs);
  }

  async expectExceedingTheDemandsOfUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.exceedingTheDemandsOf), timeoutMs);
  }

  async expectExceedingTheDemandsOfFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.exceedingTheDemandsOf), timeoutMs);
  }

  async expectExceedingTheDemandsOfCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.exceedingTheDemandsOf), count, timeoutMs);
  }

  async scrollExceedingTheDemandsOfIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.exceedingTheDemandsOf));
  }

  async doubleClickAxientDigitalDigitalWireless(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalDigitalWireless));
  }

  async longPressAxientDigitalDigitalWireless(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalDigitalWireless));
  }

  async expectAxientDigitalDigitalWirelessHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalDigitalWireless), timeoutMs);
  }

  async expectAxientDigitalDigitalWirelessText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalDigitalWireless), expected, timeoutMs);
  }

  async expectAxientDigitalDigitalWirelessContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalDigitalWireless), substring, timeoutMs);
  }

  async expectAxientDigitalDigitalWirelessValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalDigitalWireless), value, timeoutMs);
  }

  async expectAxientDigitalDigitalWirelessEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalDigitalWireless), timeoutMs);
  }

  async expectAxientDigitalDigitalWirelessDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalDigitalWireless), timeoutMs);
  }

  async expectAxientDigitalDigitalWirelessChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalDigitalWireless), timeoutMs);
  }

  async expectAxientDigitalDigitalWirelessUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalDigitalWireless), timeoutMs);
  }

  async expectAxientDigitalDigitalWirelessFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalDigitalWireless), timeoutMs);
  }

  async expectAxientDigitalDigitalWirelessCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalDigitalWireless), count, timeoutMs);
  }

  async scrollAxientDigitalDigitalWirelessIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalDigitalWireless));
  }

  async clickGetExpertAssistanceToday(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.getExpertAssistanceToday));
  }

  async doubleClickGetExpertAssistanceToday(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.getExpertAssistanceToday));
  }

  async longPressGetExpertAssistanceToday(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.getExpertAssistanceToday));
  }

  async expectGetExpertAssistanceTodayHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.getExpertAssistanceToday), timeoutMs);
  }

  async expectGetExpertAssistanceTodayText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.getExpertAssistanceToday), expected, timeoutMs);
  }

  async expectGetExpertAssistanceTodayContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.getExpertAssistanceToday), substring, timeoutMs);
  }

  async expectGetExpertAssistanceTodayValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.getExpertAssistanceToday), value, timeoutMs);
  }

  async expectGetExpertAssistanceTodayEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.getExpertAssistanceToday), timeoutMs);
  }

  async expectGetExpertAssistanceTodayDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.getExpertAssistanceToday), timeoutMs);
  }

  async expectGetExpertAssistanceTodayChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.getExpertAssistanceToday), timeoutMs);
  }

  async expectGetExpertAssistanceTodayUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.getExpertAssistanceToday), timeoutMs);
  }

  async expectGetExpertAssistanceTodayFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.getExpertAssistanceToday), timeoutMs);
  }

  async expectGetExpertAssistanceTodayCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.getExpertAssistanceToday), count, timeoutMs);
  }

  async scrollGetExpertAssistanceTodayIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.getExpertAssistanceToday));
  }

  async doubleClickLinkToEnInProductRequest(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductRequest));
  }

  async longPressLinkToEnInProductRequest(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductRequest));
  }

  async expectLinkToEnInProductRequestHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductRequest), timeoutMs);
  }

  async expectLinkToEnInProductRequestText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductRequest), expected, timeoutMs);
  }

  async expectLinkToEnInProductRequestContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductRequest), substring, timeoutMs);
  }

  async expectLinkToEnInProductRequestValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductRequest), value, timeoutMs);
  }

  async expectLinkToEnInProductRequestEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductRequest), timeoutMs);
  }

  async expectLinkToEnInProductRequestDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductRequest), timeoutMs);
  }

  async expectLinkToEnInProductRequestChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductRequest), timeoutMs);
  }

  async expectLinkToEnInProductRequestUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductRequest), timeoutMs);
  }

  async expectLinkToEnInProductRequestFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductRequest), timeoutMs);
  }

  async expectLinkToEnInProductRequestCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductRequest), count, timeoutMs);
  }

  async scrollLinkToEnInProductRequestIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductRequest));
  }

  async clickFurtherReading(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.furtherReading));
  }

  async doubleClickFurtherReading(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.furtherReading));
  }

  async longPressFurtherReading(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.furtherReading));
  }

  async expectFurtherReadingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.furtherReading), timeoutMs);
  }

  async expectFurtherReadingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.furtherReading), expected, timeoutMs);
  }

  async expectFurtherReadingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.furtherReading), substring, timeoutMs);
  }

  async expectFurtherReadingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.furtherReading), value, timeoutMs);
  }

  async expectFurtherReadingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.furtherReading), timeoutMs);
  }

  async expectFurtherReadingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.furtherReading), timeoutMs);
  }

  async expectFurtherReadingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.furtherReading), timeoutMs);
  }

  async expectFurtherReadingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.furtherReading), timeoutMs);
  }

  async expectFurtherReadingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.furtherReading), timeoutMs);
  }

  async expectFurtherReadingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.furtherReading), count, timeoutMs);
  }

  async scrollFurtherReadingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.furtherReading));
  }

  async doubleClickLinkToEnInInsightsWhatIsImmersiveBinauralAudioAndDoesYourContentIn2026NeedItWhatIsImmersiveBinauralAud(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsWhatIsImmersiveBinauralAudioAndDoesYourContentIn2026NeedItWhatIsImmersiveBinauralAud));
  }

  async longPressLinkToEnInInsightsWhatIsImmersiveBinauralAudioAndDoesYourContentIn2026NeedItWhatIsImmersiveBinauralAud(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsWhatIsImmersiveBinauralAudioAndDoesYourContentIn2026NeedItWhatIsImmersiveBinauralAud));
  }

  async expectLinkToEnInInsightsWhatIsImmersiveBinauralAudioAndDoesYourContentIn2026NeedItWhatIsImmersiveBinauralAudHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsWhatIsImmersiveBinauralAudioAndDoesYourContentIn2026NeedItWhatIsImmersiveBinauralAud), timeoutMs);
  }

  async expectLinkToEnInInsightsWhatIsImmersiveBinauralAudioAndDoesYourContentIn2026NeedItWhatIsImmersiveBinauralAudText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsWhatIsImmersiveBinauralAudioAndDoesYourContentIn2026NeedItWhatIsImmersiveBinauralAud), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsWhatIsImmersiveBinauralAudioAndDoesYourContentIn2026NeedItWhatIsImmersiveBinauralAudContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsWhatIsImmersiveBinauralAudioAndDoesYourContentIn2026NeedItWhatIsImmersiveBinauralAud), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsWhatIsImmersiveBinauralAudioAndDoesYourContentIn2026NeedItWhatIsImmersiveBinauralAudValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsWhatIsImmersiveBinauralAudioAndDoesYourContentIn2026NeedItWhatIsImmersiveBinauralAud), value, timeoutMs);
  }

  async expectLinkToEnInInsightsWhatIsImmersiveBinauralAudioAndDoesYourContentIn2026NeedItWhatIsImmersiveBinauralAudEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsWhatIsImmersiveBinauralAudioAndDoesYourContentIn2026NeedItWhatIsImmersiveBinauralAud), timeoutMs);
  }

  async expectLinkToEnInInsightsWhatIsImmersiveBinauralAudioAndDoesYourContentIn2026NeedItWhatIsImmersiveBinauralAudDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsWhatIsImmersiveBinauralAudioAndDoesYourContentIn2026NeedItWhatIsImmersiveBinauralAud), timeoutMs);
  }

  async expectLinkToEnInInsightsWhatIsImmersiveBinauralAudioAndDoesYourContentIn2026NeedItWhatIsImmersiveBinauralAudChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsWhatIsImmersiveBinauralAudioAndDoesYourContentIn2026NeedItWhatIsImmersiveBinauralAud), timeoutMs);
  }

  async expectLinkToEnInInsightsWhatIsImmersiveBinauralAudioAndDoesYourContentIn2026NeedItWhatIsImmersiveBinauralAudUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsWhatIsImmersiveBinauralAudioAndDoesYourContentIn2026NeedItWhatIsImmersiveBinauralAud), timeoutMs);
  }

  async expectLinkToEnInInsightsWhatIsImmersiveBinauralAudioAndDoesYourContentIn2026NeedItWhatIsImmersiveBinauralAudFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsWhatIsImmersiveBinauralAudioAndDoesYourContentIn2026NeedItWhatIsImmersiveBinauralAud), timeoutMs);
  }

  async expectLinkToEnInInsightsWhatIsImmersiveBinauralAudioAndDoesYourContentIn2026NeedItWhatIsImmersiveBinauralAudCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsWhatIsImmersiveBinauralAudioAndDoesYourContentIn2026NeedItWhatIsImmersiveBinauralAud), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsWhatIsImmersiveBinauralAudioAndDoesYourContentIn2026NeedItWhatIsImmersiveBinauralAudIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsWhatIsImmersiveBinauralAudioAndDoesYourContentIn2026NeedItWhatIsImmersiveBinauralAud));
  }

  async doubleClickMV360BinauralMotivAudioAppUiPhoneScreenJpeg(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.mV360BinauralMotivAudioAppUiPhoneScreenJpeg));
  }

  async longPressMV360BinauralMotivAudioAppUiPhoneScreenJpeg(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.mV360BinauralMotivAudioAppUiPhoneScreenJpeg));
  }

  async expectMV360BinauralMotivAudioAppUiPhoneScreenJpegHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.mV360BinauralMotivAudioAppUiPhoneScreenJpeg), timeoutMs);
  }

  async expectMV360BinauralMotivAudioAppUiPhoneScreenJpegText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.mV360BinauralMotivAudioAppUiPhoneScreenJpeg), expected, timeoutMs);
  }

  async expectMV360BinauralMotivAudioAppUiPhoneScreenJpegContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.mV360BinauralMotivAudioAppUiPhoneScreenJpeg), substring, timeoutMs);
  }

  async expectMV360BinauralMotivAudioAppUiPhoneScreenJpegValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.mV360BinauralMotivAudioAppUiPhoneScreenJpeg), value, timeoutMs);
  }

  async expectMV360BinauralMotivAudioAppUiPhoneScreenJpegEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.mV360BinauralMotivAudioAppUiPhoneScreenJpeg), timeoutMs);
  }

  async expectMV360BinauralMotivAudioAppUiPhoneScreenJpegDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.mV360BinauralMotivAudioAppUiPhoneScreenJpeg), timeoutMs);
  }

  async expectMV360BinauralMotivAudioAppUiPhoneScreenJpegChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.mV360BinauralMotivAudioAppUiPhoneScreenJpeg), timeoutMs);
  }

  async expectMV360BinauralMotivAudioAppUiPhoneScreenJpegUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.mV360BinauralMotivAudioAppUiPhoneScreenJpeg), timeoutMs);
  }

  async expectMV360BinauralMotivAudioAppUiPhoneScreenJpegFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.mV360BinauralMotivAudioAppUiPhoneScreenJpeg), timeoutMs);
  }

  async expectMV360BinauralMotivAudioAppUiPhoneScreenJpegCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.mV360BinauralMotivAudioAppUiPhoneScreenJpeg), count, timeoutMs);
  }

  async scrollMV360BinauralMotivAudioAppUiPhoneScreenJpegIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.mV360BinauralMotivAudioAppUiPhoneScreenJpeg));
  }

  async clickWhatIsImmersiveBinaural(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.whatIsImmersiveBinaural));
  }

  async doubleClickWhatIsImmersiveBinaural(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.whatIsImmersiveBinaural));
  }

  async longPressWhatIsImmersiveBinaural(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.whatIsImmersiveBinaural));
  }

  async expectWhatIsImmersiveBinauralHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.whatIsImmersiveBinaural), timeoutMs);
  }

  async expectWhatIsImmersiveBinauralText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.whatIsImmersiveBinaural), expected, timeoutMs);
  }

  async expectWhatIsImmersiveBinauralContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.whatIsImmersiveBinaural), substring, timeoutMs);
  }

  async expectWhatIsImmersiveBinauralValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.whatIsImmersiveBinaural), value, timeoutMs);
  }

  async expectWhatIsImmersiveBinauralEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.whatIsImmersiveBinaural), timeoutMs);
  }

  async expectWhatIsImmersiveBinauralDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.whatIsImmersiveBinaural), timeoutMs);
  }

  async expectWhatIsImmersiveBinauralChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.whatIsImmersiveBinaural), timeoutMs);
  }

  async expectWhatIsImmersiveBinauralUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.whatIsImmersiveBinaural), timeoutMs);
  }

  async expectWhatIsImmersiveBinauralFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.whatIsImmersiveBinaural), timeoutMs);
  }

  async expectWhatIsImmersiveBinauralCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.whatIsImmersiveBinaural), count, timeoutMs);
  }

  async scrollWhatIsImmersiveBinauralIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.whatIsImmersiveBinaural));
  }

  async doubleClickLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreMV360CaptureModesExplained(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreMV360CaptureModesExplained));
  }

  async longPressLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreMV360CaptureModesExplained(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreMV360CaptureModesExplained));
  }

  async expectLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreMV360CaptureModesExplainedHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreMV360CaptureModesExplained), timeoutMs);
  }

  async expectLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreMV360CaptureModesExplainedText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreMV360CaptureModesExplained), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreMV360CaptureModesExplainedContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreMV360CaptureModesExplained), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreMV360CaptureModesExplainedValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreMV360CaptureModesExplained), value, timeoutMs);
  }

  async expectLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreMV360CaptureModesExplainedEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreMV360CaptureModesExplained), timeoutMs);
  }

  async expectLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreMV360CaptureModesExplainedDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreMV360CaptureModesExplained), timeoutMs);
  }

  async expectLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreMV360CaptureModesExplainedChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreMV360CaptureModesExplained), timeoutMs);
  }

  async expectLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreMV360CaptureModesExplainedUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreMV360CaptureModesExplained), timeoutMs);
  }

  async expectLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreMV360CaptureModesExplainedFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreMV360CaptureModesExplained), timeoutMs);
  }

  async expectLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreMV360CaptureModesExplainedCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreMV360CaptureModesExplained), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreMV360CaptureModesExplainedIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreMV360CaptureModesExplained));
  }

  async doubleClickMV360MobilePhoneRigTripodSideMountainVideographerMidJpeg(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.mV360MobilePhoneRigTripodSideMountainVideographerMidJpeg));
  }

  async longPressMV360MobilePhoneRigTripodSideMountainVideographerMidJpeg(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.mV360MobilePhoneRigTripodSideMountainVideographerMidJpeg));
  }

  async expectMV360MobilePhoneRigTripodSideMountainVideographerMidJpegHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.mV360MobilePhoneRigTripodSideMountainVideographerMidJpeg), timeoutMs);
  }

  async expectMV360MobilePhoneRigTripodSideMountainVideographerMidJpegText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.mV360MobilePhoneRigTripodSideMountainVideographerMidJpeg), expected, timeoutMs);
  }

  async expectMV360MobilePhoneRigTripodSideMountainVideographerMidJpegContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.mV360MobilePhoneRigTripodSideMountainVideographerMidJpeg), substring, timeoutMs);
  }

  async expectMV360MobilePhoneRigTripodSideMountainVideographerMidJpegValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.mV360MobilePhoneRigTripodSideMountainVideographerMidJpeg), value, timeoutMs);
  }

  async expectMV360MobilePhoneRigTripodSideMountainVideographerMidJpegEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.mV360MobilePhoneRigTripodSideMountainVideographerMidJpeg), timeoutMs);
  }

  async expectMV360MobilePhoneRigTripodSideMountainVideographerMidJpegDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.mV360MobilePhoneRigTripodSideMountainVideographerMidJpeg), timeoutMs);
  }

  async expectMV360MobilePhoneRigTripodSideMountainVideographerMidJpegChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.mV360MobilePhoneRigTripodSideMountainVideographerMidJpeg), timeoutMs);
  }

  async expectMV360MobilePhoneRigTripodSideMountainVideographerMidJpegUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.mV360MobilePhoneRigTripodSideMountainVideographerMidJpeg), timeoutMs);
  }

  async expectMV360MobilePhoneRigTripodSideMountainVideographerMidJpegFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.mV360MobilePhoneRigTripodSideMountainVideographerMidJpeg), timeoutMs);
  }

  async expectMV360MobilePhoneRigTripodSideMountainVideographerMidJpegCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.mV360MobilePhoneRigTripodSideMountainVideographerMidJpeg), count, timeoutMs);
  }

  async scrollMV360MobilePhoneRigTripodSideMountainVideographerMidJpegIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.mV360MobilePhoneRigTripodSideMountainVideographerMidJpeg));
  }

  async clickMV360CaptureModesExplained(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.mV360CaptureModesExplained));
  }

  async doubleClickMV360CaptureModesExplained(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.mV360CaptureModesExplained));
  }

  async longPressMV360CaptureModesExplained(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.mV360CaptureModesExplained));
  }

  async expectMV360CaptureModesExplainedHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.mV360CaptureModesExplained), timeoutMs);
  }

  async expectMV360CaptureModesExplainedText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.mV360CaptureModesExplained), expected, timeoutMs);
  }

  async expectMV360CaptureModesExplainedContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.mV360CaptureModesExplained), substring, timeoutMs);
  }

  async expectMV360CaptureModesExplainedValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.mV360CaptureModesExplained), value, timeoutMs);
  }

  async expectMV360CaptureModesExplainedEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.mV360CaptureModesExplained), timeoutMs);
  }

  async expectMV360CaptureModesExplainedDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.mV360CaptureModesExplained), timeoutMs);
  }

  async expectMV360CaptureModesExplainedChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.mV360CaptureModesExplained), timeoutMs);
  }

  async expectMV360CaptureModesExplainedUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.mV360CaptureModesExplained), timeoutMs);
  }

  async expectMV360CaptureModesExplainedFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.mV360CaptureModesExplained), timeoutMs);
  }

  async expectMV360CaptureModesExplainedCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.mV360CaptureModesExplained), count, timeoutMs);
  }

  async scrollMV360CaptureModesExplainedIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.mV360CaptureModesExplained));
  }

  async doubleClickLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillaz(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillaz));
  }

  async longPressLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillaz(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillaz));
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillaz), timeoutMs);
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillaz), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillaz), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillaz), value, timeoutMs);
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillaz), timeoutMs);
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillaz), timeoutMs);
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillaz), timeoutMs);
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillaz), timeoutMs);
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillaz), timeoutMs);
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillaz), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillaz));
  }

  async doubleClickGorillazTheMountainTour(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.gorillazTheMountainTour));
  }

  async longPressGorillazTheMountainTour(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.gorillazTheMountainTour));
  }

  async expectGorillazTheMountainTourHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.gorillazTheMountainTour), timeoutMs);
  }

  async expectGorillazTheMountainTourText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.gorillazTheMountainTour), expected, timeoutMs);
  }

  async expectGorillazTheMountainTourContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.gorillazTheMountainTour), substring, timeoutMs);
  }

  async expectGorillazTheMountainTourValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.gorillazTheMountainTour), value, timeoutMs);
  }

  async expectGorillazTheMountainTourEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.gorillazTheMountainTour), timeoutMs);
  }

  async expectGorillazTheMountainTourDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.gorillazTheMountainTour), timeoutMs);
  }

  async expectGorillazTheMountainTourChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.gorillazTheMountainTour), timeoutMs);
  }

  async expectGorillazTheMountainTourUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.gorillazTheMountainTour), timeoutMs);
  }

  async expectGorillazTheMountainTourFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.gorillazTheMountainTour), timeoutMs);
  }

  async expectGorillazTheMountainTourCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.gorillazTheMountainTour), count, timeoutMs);
  }

  async scrollGorillazTheMountainTourIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.gorillazTheMountainTour));
  }

  async clickShureAxientDigitalPsm(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.shureAxientDigitalPsm));
  }

  async doubleClickShureAxientDigitalPsm(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.shureAxientDigitalPsm));
  }

  async longPressShureAxientDigitalPsm(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.shureAxientDigitalPsm));
  }

  async expectShureAxientDigitalPsmHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.shureAxientDigitalPsm), timeoutMs);
  }

  async expectShureAxientDigitalPsmText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.shureAxientDigitalPsm), expected, timeoutMs);
  }

  async expectShureAxientDigitalPsmContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.shureAxientDigitalPsm), substring, timeoutMs);
  }

  async expectShureAxientDigitalPsmValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.shureAxientDigitalPsm), value, timeoutMs);
  }

  async expectShureAxientDigitalPsmEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.shureAxientDigitalPsm), timeoutMs);
  }

  async expectShureAxientDigitalPsmDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.shureAxientDigitalPsm), timeoutMs);
  }

  async expectShureAxientDigitalPsmChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.shureAxientDigitalPsm), timeoutMs);
  }

  async expectShureAxientDigitalPsmUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.shureAxientDigitalPsm), timeoutMs);
  }

  async expectShureAxientDigitalPsmFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.shureAxientDigitalPsm), timeoutMs);
  }

  async expectShureAxientDigitalPsmCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.shureAxientDigitalPsm), count, timeoutMs);
  }

  async scrollShureAxientDigitalPsmIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.shureAxientDigitalPsm));
  }

  async doubleClickLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLink));
  }

  async longPressLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLink));
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLink), timeoutMs);
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLink), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLink), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLink), value, timeoutMs);
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLink), timeoutMs);
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLink), timeoutMs);
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLink), timeoutMs);
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLink), timeoutMs);
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLink), timeoutMs);
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLink), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLink));
  }

  async doubleClickLinkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvix(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvix));
  }

  async longPressLinkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvix(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvix));
  }

  async expectLinkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvixHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvix), timeoutMs);
  }

  async expectLinkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvixText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvix), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvixContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvix), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvixValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvix), value, timeoutMs);
  }

  async expectLinkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvixEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvix), timeoutMs);
  }

  async expectLinkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvixDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvix), timeoutMs);
  }

  async expectLinkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvixChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvix), timeoutMs);
  }

  async expectLinkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvixUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvix), timeoutMs);
  }

  async expectLinkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvixFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvix), timeoutMs);
  }

  async expectLinkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvixCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvix), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvixIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvix));
  }

  async doubleClickImage4Webp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.image4Webp));
  }

  async longPressImage4Webp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.image4Webp));
  }

  async expectImage4WebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.image4Webp), timeoutMs);
  }

  async expectImage4WebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.image4Webp), expected, timeoutMs);
  }

  async expectImage4WebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.image4Webp), substring, timeoutMs);
  }

  async expectImage4WebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.image4Webp), value, timeoutMs);
  }

  async expectImage4WebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.image4Webp), timeoutMs);
  }

  async expectImage4WebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.image4Webp), timeoutMs);
  }

  async expectImage4WebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.image4Webp), timeoutMs);
  }

  async expectImage4WebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.image4Webp), timeoutMs);
  }

  async expectImage4WebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.image4Webp), timeoutMs);
  }

  async expectImage4WebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.image4Webp), count, timeoutMs);
  }

  async scrollImage4WebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.image4Webp));
  }

  async clickBehindTheBroadcastHow(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.behindTheBroadcastHow));
  }

  async doubleClickBehindTheBroadcastHow(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.behindTheBroadcastHow));
  }

  async longPressBehindTheBroadcastHow(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.behindTheBroadcastHow));
  }

  async expectBehindTheBroadcastHowHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.behindTheBroadcastHow), timeoutMs);
  }

  async expectBehindTheBroadcastHowText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.behindTheBroadcastHow), expected, timeoutMs);
  }

  async expectBehindTheBroadcastHowContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.behindTheBroadcastHow), substring, timeoutMs);
  }

  async expectBehindTheBroadcastHowValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.behindTheBroadcastHow), value, timeoutMs);
  }

  async expectBehindTheBroadcastHowEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.behindTheBroadcastHow), timeoutMs);
  }

  async expectBehindTheBroadcastHowDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.behindTheBroadcastHow), timeoutMs);
  }

  async expectBehindTheBroadcastHowChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.behindTheBroadcastHow), timeoutMs);
  }

  async expectBehindTheBroadcastHowUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.behindTheBroadcastHow), timeoutMs);
  }

  async expectBehindTheBroadcastHowFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.behindTheBroadcastHow), timeoutMs);
  }

  async expectBehindTheBroadcastHowCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.behindTheBroadcastHow), count, timeoutMs);
  }

  async scrollBehindTheBroadcastHowIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.behindTheBroadcastHow));
  }

  async doubleClickLinkToEnInInsightsIdcInsightHowCollaborationMultipliesTechnologyRoiIdcInsightHowCollaboration(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsIdcInsightHowCollaborationMultipliesTechnologyRoiIdcInsightHowCollaboration));
  }

  async longPressLinkToEnInInsightsIdcInsightHowCollaborationMultipliesTechnologyRoiIdcInsightHowCollaboration(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsIdcInsightHowCollaborationMultipliesTechnologyRoiIdcInsightHowCollaboration));
  }

  async expectLinkToEnInInsightsIdcInsightHowCollaborationMultipliesTechnologyRoiIdcInsightHowCollaborationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsIdcInsightHowCollaborationMultipliesTechnologyRoiIdcInsightHowCollaboration), timeoutMs);
  }

  async expectLinkToEnInInsightsIdcInsightHowCollaborationMultipliesTechnologyRoiIdcInsightHowCollaborationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsIdcInsightHowCollaborationMultipliesTechnologyRoiIdcInsightHowCollaboration), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsIdcInsightHowCollaborationMultipliesTechnologyRoiIdcInsightHowCollaborationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsIdcInsightHowCollaborationMultipliesTechnologyRoiIdcInsightHowCollaboration), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsIdcInsightHowCollaborationMultipliesTechnologyRoiIdcInsightHowCollaborationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsIdcInsightHowCollaborationMultipliesTechnologyRoiIdcInsightHowCollaboration), value, timeoutMs);
  }

  async expectLinkToEnInInsightsIdcInsightHowCollaborationMultipliesTechnologyRoiIdcInsightHowCollaborationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsIdcInsightHowCollaborationMultipliesTechnologyRoiIdcInsightHowCollaboration), timeoutMs);
  }

  async expectLinkToEnInInsightsIdcInsightHowCollaborationMultipliesTechnologyRoiIdcInsightHowCollaborationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsIdcInsightHowCollaborationMultipliesTechnologyRoiIdcInsightHowCollaboration), timeoutMs);
  }

  async expectLinkToEnInInsightsIdcInsightHowCollaborationMultipliesTechnologyRoiIdcInsightHowCollaborationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsIdcInsightHowCollaborationMultipliesTechnologyRoiIdcInsightHowCollaboration), timeoutMs);
  }

  async expectLinkToEnInInsightsIdcInsightHowCollaborationMultipliesTechnologyRoiIdcInsightHowCollaborationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsIdcInsightHowCollaborationMultipliesTechnologyRoiIdcInsightHowCollaboration), timeoutMs);
  }

  async expectLinkToEnInInsightsIdcInsightHowCollaborationMultipliesTechnologyRoiIdcInsightHowCollaborationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsIdcInsightHowCollaborationMultipliesTechnologyRoiIdcInsightHowCollaboration), timeoutMs);
  }

  async expectLinkToEnInInsightsIdcInsightHowCollaborationMultipliesTechnologyRoiIdcInsightHowCollaborationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsIdcInsightHowCollaborationMultipliesTechnologyRoiIdcInsightHowCollaboration), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsIdcInsightHowCollaborationMultipliesTechnologyRoiIdcInsightHowCollaborationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsIdcInsightHowCollaborationMultipliesTechnologyRoiIdcInsightHowCollaboration));
  }

  async doubleClickIdc2025Banner31280x720En3NoCTAJpeg(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.idc2025Banner31280x720En3NoCTAJpeg));
  }

  async longPressIdc2025Banner31280x720En3NoCTAJpeg(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.idc2025Banner31280x720En3NoCTAJpeg));
  }

  async expectIdc2025Banner31280x720En3NoCTAJpegHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.idc2025Banner31280x720En3NoCTAJpeg), timeoutMs);
  }

  async expectIdc2025Banner31280x720En3NoCTAJpegText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.idc2025Banner31280x720En3NoCTAJpeg), expected, timeoutMs);
  }

  async expectIdc2025Banner31280x720En3NoCTAJpegContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.idc2025Banner31280x720En3NoCTAJpeg), substring, timeoutMs);
  }

  async expectIdc2025Banner31280x720En3NoCTAJpegValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.idc2025Banner31280x720En3NoCTAJpeg), value, timeoutMs);
  }

  async expectIdc2025Banner31280x720En3NoCTAJpegEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.idc2025Banner31280x720En3NoCTAJpeg), timeoutMs);
  }

  async expectIdc2025Banner31280x720En3NoCTAJpegDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.idc2025Banner31280x720En3NoCTAJpeg), timeoutMs);
  }

  async expectIdc2025Banner31280x720En3NoCTAJpegChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.idc2025Banner31280x720En3NoCTAJpeg), timeoutMs);
  }

  async expectIdc2025Banner31280x720En3NoCTAJpegUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.idc2025Banner31280x720En3NoCTAJpeg), timeoutMs);
  }

  async expectIdc2025Banner31280x720En3NoCTAJpegFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.idc2025Banner31280x720En3NoCTAJpeg), timeoutMs);
  }

  async expectIdc2025Banner31280x720En3NoCTAJpegCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.idc2025Banner31280x720En3NoCTAJpeg), count, timeoutMs);
  }

  async scrollIdc2025Banner31280x720En3NoCTAJpegIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.idc2025Banner31280x720En3NoCTAJpeg));
  }

  async clickIdcInsightHowCollaboration(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.idcInsightHowCollaboration));
  }

  async doubleClickIdcInsightHowCollaboration(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.idcInsightHowCollaboration));
  }

  async longPressIdcInsightHowCollaboration(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.idcInsightHowCollaboration));
  }

  async expectIdcInsightHowCollaborationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.idcInsightHowCollaboration), timeoutMs);
  }

  async expectIdcInsightHowCollaborationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.idcInsightHowCollaboration), expected, timeoutMs);
  }

  async expectIdcInsightHowCollaborationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.idcInsightHowCollaboration), substring, timeoutMs);
  }

  async expectIdcInsightHowCollaborationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.idcInsightHowCollaboration), value, timeoutMs);
  }

  async expectIdcInsightHowCollaborationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.idcInsightHowCollaboration), timeoutMs);
  }

  async expectIdcInsightHowCollaborationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.idcInsightHowCollaboration), timeoutMs);
  }

  async expectIdcInsightHowCollaborationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.idcInsightHowCollaboration), timeoutMs);
  }

  async expectIdcInsightHowCollaborationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.idcInsightHowCollaboration), timeoutMs);
  }

  async expectIdcInsightHowCollaborationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.idcInsightHowCollaboration), timeoutMs);
  }

  async expectIdcInsightHowCollaborationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.idcInsightHowCollaboration), count, timeoutMs);
  }

  async scrollIdcInsightHowCollaborationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.idcInsightHowCollaboration));
  }

  async doubleClickLinkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeri(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeri));
  }

  async longPressLinkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeri(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeri));
  }

  async expectLinkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeriHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeri), timeoutMs);
  }

  async expectLinkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeriText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeri), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeriContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeri), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeriValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeri), value, timeoutMs);
  }

  async expectLinkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeriEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeri), timeoutMs);
  }

  async expectLinkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeriDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeri), timeoutMs);
  }

  async expectLinkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeriChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeri), timeoutMs);
  }

  async expectLinkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeriUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeri), timeoutMs);
  }

  async expectLinkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeriFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeri), timeoutMs);
  }

  async expectLinkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeriCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeri), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeriIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeri));
  }

  async doubleClickAxientDigitalBlogHeaderJpeg(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalBlogHeaderJpeg));
  }

  async longPressAxientDigitalBlogHeaderJpeg(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalBlogHeaderJpeg));
  }

  async expectAxientDigitalBlogHeaderJpegHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalBlogHeaderJpeg), timeoutMs);
  }

  async expectAxientDigitalBlogHeaderJpegText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalBlogHeaderJpeg), expected, timeoutMs);
  }

  async expectAxientDigitalBlogHeaderJpegContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalBlogHeaderJpeg), substring, timeoutMs);
  }

  async expectAxientDigitalBlogHeaderJpegValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalBlogHeaderJpeg), value, timeoutMs);
  }

  async expectAxientDigitalBlogHeaderJpegEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalBlogHeaderJpeg), timeoutMs);
  }

  async expectAxientDigitalBlogHeaderJpegDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalBlogHeaderJpeg), timeoutMs);
  }

  async expectAxientDigitalBlogHeaderJpegChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalBlogHeaderJpeg), timeoutMs);
  }

  async expectAxientDigitalBlogHeaderJpegUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalBlogHeaderJpeg), timeoutMs);
  }

  async expectAxientDigitalBlogHeaderJpegFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalBlogHeaderJpeg), timeoutMs);
  }

  async expectAxientDigitalBlogHeaderJpegCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalBlogHeaderJpeg), count, timeoutMs);
  }

  async scrollAxientDigitalBlogHeaderJpegIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalBlogHeaderJpeg));
  }

  async clickAxientDigitalAdVs(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalAdVs));
  }

  async doubleClickAxientDigitalAdVs(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalAdVs));
  }

  async longPressAxientDigitalAdVs(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalAdVs));
  }

  async expectAxientDigitalAdVsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalAdVs), timeoutMs);
  }

  async expectAxientDigitalAdVsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalAdVs), expected, timeoutMs);
  }

  async expectAxientDigitalAdVsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalAdVs), substring, timeoutMs);
  }

  async expectAxientDigitalAdVsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalAdVs), value, timeoutMs);
  }

  async expectAxientDigitalAdVsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalAdVs), timeoutMs);
  }

  async expectAxientDigitalAdVsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalAdVs), timeoutMs);
  }

  async expectAxientDigitalAdVsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalAdVs), timeoutMs);
  }

  async expectAxientDigitalAdVsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalAdVs), timeoutMs);
  }

  async expectAxientDigitalAdVsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalAdVs), timeoutMs);
  }

  async expectAxientDigitalAdVsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalAdVs), count, timeoutMs);
  }

  async scrollAxientDigitalAdVsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.axientDigitalAdVs));
  }

  async doubleClickLinkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTel(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTel));
  }

  async longPressLinkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTel(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTel));
  }

  async expectLinkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTelHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTel), timeoutMs);
  }

  async expectLinkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTelText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTel), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTelContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTel), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTelValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTel), value, timeoutMs);
  }

  async expectLinkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTelEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTel), timeoutMs);
  }

  async expectLinkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTelDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTel), timeoutMs);
  }

  async expectLinkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTelChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTel), timeoutMs);
  }

  async expectLinkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTelUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTel), timeoutMs);
  }

  async expectLinkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTelFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTel), timeoutMs);
  }

  async expectLinkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTelCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTel), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTelIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTel));
  }

  async doubleClickWavetool4TheaterA2IPadStageHorizontalJpeg(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.wavetool4TheaterA2IPadStageHorizontalJpeg));
  }

  async longPressWavetool4TheaterA2IPadStageHorizontalJpeg(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.wavetool4TheaterA2IPadStageHorizontalJpeg));
  }

  async expectWavetool4TheaterA2IPadStageHorizontalJpegHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.wavetool4TheaterA2IPadStageHorizontalJpeg), timeoutMs);
  }

  async expectWavetool4TheaterA2IPadStageHorizontalJpegText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.wavetool4TheaterA2IPadStageHorizontalJpeg), expected, timeoutMs);
  }

  async expectWavetool4TheaterA2IPadStageHorizontalJpegContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.wavetool4TheaterA2IPadStageHorizontalJpeg), substring, timeoutMs);
  }

  async expectWavetool4TheaterA2IPadStageHorizontalJpegValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.wavetool4TheaterA2IPadStageHorizontalJpeg), value, timeoutMs);
  }

  async expectWavetool4TheaterA2IPadStageHorizontalJpegEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.wavetool4TheaterA2IPadStageHorizontalJpeg), timeoutMs);
  }

  async expectWavetool4TheaterA2IPadStageHorizontalJpegDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.wavetool4TheaterA2IPadStageHorizontalJpeg), timeoutMs);
  }

  async expectWavetool4TheaterA2IPadStageHorizontalJpegChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.wavetool4TheaterA2IPadStageHorizontalJpeg), timeoutMs);
  }

  async expectWavetool4TheaterA2IPadStageHorizontalJpegUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.wavetool4TheaterA2IPadStageHorizontalJpeg), timeoutMs);
  }

  async expectWavetool4TheaterA2IPadStageHorizontalJpegFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.wavetool4TheaterA2IPadStageHorizontalJpeg), timeoutMs);
  }

  async expectWavetool4TheaterA2IPadStageHorizontalJpegCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.wavetool4TheaterA2IPadStageHorizontalJpeg), count, timeoutMs);
  }

  async scrollWavetool4TheaterA2IPadStageHorizontalJpegIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.wavetool4TheaterA2IPadStageHorizontalJpeg));
  }

  async clickHearWhatTheMeters(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.hearWhatTheMeters));
  }

  async doubleClickHearWhatTheMeters(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.hearWhatTheMeters));
  }

  async longPressHearWhatTheMeters(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.hearWhatTheMeters));
  }

  async expectHearWhatTheMetersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.hearWhatTheMeters), timeoutMs);
  }

  async expectHearWhatTheMetersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.hearWhatTheMeters), expected, timeoutMs);
  }

  async expectHearWhatTheMetersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.hearWhatTheMeters), substring, timeoutMs);
  }

  async expectHearWhatTheMetersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.hearWhatTheMeters), value, timeoutMs);
  }

  async expectHearWhatTheMetersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.hearWhatTheMeters), timeoutMs);
  }

  async expectHearWhatTheMetersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.hearWhatTheMeters), timeoutMs);
  }

  async expectHearWhatTheMetersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.hearWhatTheMeters), timeoutMs);
  }

  async expectHearWhatTheMetersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.hearWhatTheMeters), timeoutMs);
  }

  async expectHearWhatTheMetersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.hearWhatTheMeters), timeoutMs);
  }

  async expectHearWhatTheMetersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.hearWhatTheMeters), count, timeoutMs);
  }

  async scrollHearWhatTheMetersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.hearWhatTheMeters));
  }

  async doubleClickLinkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4Wha(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4Wha));
  }

  async longPressLinkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4Wha(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4Wha));
  }

  async expectLinkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4WhaHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4Wha), timeoutMs);
  }

  async expectLinkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4WhaText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4Wha), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4WhaContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4Wha), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4WhaValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4Wha), value, timeoutMs);
  }

  async expectLinkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4WhaEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4Wha), timeoutMs);
  }

  async expectLinkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4WhaDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4Wha), timeoutMs);
  }

  async expectLinkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4WhaChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4Wha), timeoutMs);
  }

  async expectLinkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4WhaUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4Wha), timeoutMs);
  }

  async expectLinkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4WhaFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4Wha), timeoutMs);
  }

  async expectLinkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4WhaCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4Wha), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4WhaIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4Wha));
  }

  async doubleClickWavetool4TheaterA2DesktopOvershoulder01Jpeg(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.wavetool4TheaterA2DesktopOvershoulder01Jpeg));
  }

  async longPressWavetool4TheaterA2DesktopOvershoulder01Jpeg(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.wavetool4TheaterA2DesktopOvershoulder01Jpeg));
  }

  async expectWavetool4TheaterA2DesktopOvershoulder01JpegHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.wavetool4TheaterA2DesktopOvershoulder01Jpeg), timeoutMs);
  }

  async expectWavetool4TheaterA2DesktopOvershoulder01JpegText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.wavetool4TheaterA2DesktopOvershoulder01Jpeg), expected, timeoutMs);
  }

  async expectWavetool4TheaterA2DesktopOvershoulder01JpegContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.wavetool4TheaterA2DesktopOvershoulder01Jpeg), substring, timeoutMs);
  }

  async expectWavetool4TheaterA2DesktopOvershoulder01JpegValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.wavetool4TheaterA2DesktopOvershoulder01Jpeg), value, timeoutMs);
  }

  async expectWavetool4TheaterA2DesktopOvershoulder01JpegEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.wavetool4TheaterA2DesktopOvershoulder01Jpeg), timeoutMs);
  }

  async expectWavetool4TheaterA2DesktopOvershoulder01JpegDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.wavetool4TheaterA2DesktopOvershoulder01Jpeg), timeoutMs);
  }

  async expectWavetool4TheaterA2DesktopOvershoulder01JpegChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.wavetool4TheaterA2DesktopOvershoulder01Jpeg), timeoutMs);
  }

  async expectWavetool4TheaterA2DesktopOvershoulder01JpegUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.wavetool4TheaterA2DesktopOvershoulder01Jpeg), timeoutMs);
  }

  async expectWavetool4TheaterA2DesktopOvershoulder01JpegFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.wavetool4TheaterA2DesktopOvershoulder01Jpeg), timeoutMs);
  }

  async expectWavetool4TheaterA2DesktopOvershoulder01JpegCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.wavetool4TheaterA2DesktopOvershoulder01Jpeg), count, timeoutMs);
  }

  async scrollWavetool4TheaterA2DesktopOvershoulder01JpegIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.wavetool4TheaterA2DesktopOvershoulder01Jpeg));
  }

  async clickWavetool3VsWavetool(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.wavetool3VsWavetool));
  }

  async doubleClickWavetool3VsWavetool(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.wavetool3VsWavetool));
  }

  async longPressWavetool3VsWavetool(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.wavetool3VsWavetool));
  }

  async expectWavetool3VsWavetoolHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.wavetool3VsWavetool), timeoutMs);
  }

  async expectWavetool3VsWavetoolText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.wavetool3VsWavetool), expected, timeoutMs);
  }

  async expectWavetool3VsWavetoolContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.wavetool3VsWavetool), substring, timeoutMs);
  }

  async expectWavetool3VsWavetoolValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.wavetool3VsWavetool), value, timeoutMs);
  }

  async expectWavetool3VsWavetoolEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.wavetool3VsWavetool), timeoutMs);
  }

  async expectWavetool3VsWavetoolDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.wavetool3VsWavetool), timeoutMs);
  }

  async expectWavetool3VsWavetoolChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.wavetool3VsWavetool), timeoutMs);
  }

  async expectWavetool3VsWavetoolUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.wavetool3VsWavetool), timeoutMs);
  }

  async expectWavetool3VsWavetoolFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.wavetool3VsWavetool), timeoutMs);
  }

  async expectWavetool3VsWavetoolCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.wavetool3VsWavetool), count, timeoutMs);
  }

  async scrollWavetool3VsWavetoolIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.wavetool3VsWavetool));
  }

  async doubleClickLinkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWh(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWh));
  }

  async longPressLinkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWh(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWh));
  }

  async expectLinkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWhHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWh), timeoutMs);
  }

  async expectLinkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWhText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWh), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWhContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWh), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWhValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWh), value, timeoutMs);
  }

  async expectLinkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWhEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWh), timeoutMs);
  }

  async expectLinkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWhDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWh), timeoutMs);
  }

  async expectLinkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWhChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWh), timeoutMs);
  }

  async expectLinkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWhUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWh), timeoutMs);
  }

  async expectLinkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWhFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWh), timeoutMs);
  }

  async expectLinkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWhCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWh), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWhIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWh));
  }

  async doubleClickActionIsolatorHockeyImageJpeg(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.actionIsolatorHockeyImageJpeg));
  }

  async longPressActionIsolatorHockeyImageJpeg(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.actionIsolatorHockeyImageJpeg));
  }

  async expectActionIsolatorHockeyImageJpegHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.actionIsolatorHockeyImageJpeg), timeoutMs);
  }

  async expectActionIsolatorHockeyImageJpegText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.actionIsolatorHockeyImageJpeg), expected, timeoutMs);
  }

  async expectActionIsolatorHockeyImageJpegContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.actionIsolatorHockeyImageJpeg), substring, timeoutMs);
  }

  async expectActionIsolatorHockeyImageJpegValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.actionIsolatorHockeyImageJpeg), value, timeoutMs);
  }

  async expectActionIsolatorHockeyImageJpegEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.actionIsolatorHockeyImageJpeg), timeoutMs);
  }

  async expectActionIsolatorHockeyImageJpegDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.actionIsolatorHockeyImageJpeg), timeoutMs);
  }

  async expectActionIsolatorHockeyImageJpegChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.actionIsolatorHockeyImageJpeg), timeoutMs);
  }

  async expectActionIsolatorHockeyImageJpegUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.actionIsolatorHockeyImageJpeg), timeoutMs);
  }

  async expectActionIsolatorHockeyImageJpegFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.actionIsolatorHockeyImageJpeg), timeoutMs);
  }

  async expectActionIsolatorHockeyImageJpegCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.actionIsolatorHockeyImageJpeg), count, timeoutMs);
  }

  async scrollActionIsolatorHockeyImageJpegIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.actionIsolatorHockeyImageJpeg));
  }

  async clickActionIsolatorIsChanging(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.actionIsolatorIsChanging));
  }

  async doubleClickActionIsolatorIsChanging(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.actionIsolatorIsChanging));
  }

  async longPressActionIsolatorIsChanging(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.actionIsolatorIsChanging));
  }

  async expectActionIsolatorIsChangingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.actionIsolatorIsChanging), timeoutMs);
  }

  async expectActionIsolatorIsChangingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.actionIsolatorIsChanging), expected, timeoutMs);
  }

  async expectActionIsolatorIsChangingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.actionIsolatorIsChanging), substring, timeoutMs);
  }

  async expectActionIsolatorIsChangingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.actionIsolatorIsChanging), value, timeoutMs);
  }

  async expectActionIsolatorIsChangingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.actionIsolatorIsChanging), timeoutMs);
  }

  async expectActionIsolatorIsChangingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.actionIsolatorIsChanging), timeoutMs);
  }

  async expectActionIsolatorIsChangingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.actionIsolatorIsChanging), timeoutMs);
  }

  async expectActionIsolatorIsChangingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.actionIsolatorIsChanging), timeoutMs);
  }

  async expectActionIsolatorIsChangingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.actionIsolatorIsChanging), timeoutMs);
  }

  async expectActionIsolatorIsChangingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.actionIsolatorIsChanging), count, timeoutMs);
  }

  async scrollActionIsolatorIsChangingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.actionIsolatorIsChanging));
  }

  async longPressPreviousSlideButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.previousSlideButton));
  }

  async expectPreviousSlideButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.previousSlideButton), timeoutMs);
  }

  async expectPreviousSlideButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.previousSlideButton), expected, timeoutMs);
  }

  async expectPreviousSlideButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.previousSlideButton), substring, timeoutMs);
  }

  async expectPreviousSlideButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.previousSlideButton), value, timeoutMs);
  }

  async expectPreviousSlideButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.previousSlideButton), timeoutMs);
  }

  async expectPreviousSlideButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.previousSlideButton), timeoutMs);
  }

  async expectPreviousSlideButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.previousSlideButton), timeoutMs);
  }

  async expectPreviousSlideButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.previousSlideButton), timeoutMs);
  }

  async expectPreviousSlideButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.previousSlideButton), timeoutMs);
  }

  async expectPreviousSlideButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.previousSlideButton), count, timeoutMs);
  }

  async scrollPreviousSlideButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.previousSlideButton));
  }

  async longPressNextSlideButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.nextSlideButton));
  }

  async expectNextSlideButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.nextSlideButton), timeoutMs);
  }

  async expectNextSlideButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.nextSlideButton), expected, timeoutMs);
  }

  async expectNextSlideButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.nextSlideButton), substring, timeoutMs);
  }

  async expectNextSlideButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.nextSlideButton), value, timeoutMs);
  }

  async expectNextSlideButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.nextSlideButton), timeoutMs);
  }

  async expectNextSlideButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.nextSlideButton), timeoutMs);
  }

  async expectNextSlideButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.nextSlideButton), timeoutMs);
  }

  async expectNextSlideButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.nextSlideButton), timeoutMs);
  }

  async expectNextSlideButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.nextSlideButton), timeoutMs);
  }

  async expectNextSlideButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.nextSlideButton), count, timeoutMs);
  }

  async scrollNextSlideButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.nextSlideButton));
  }

  async doubleClickLinkToEnInLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLink));
  }

  async longPressLinkToEnInLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLink));
  }

  async expectLinkToEnInLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLink), expected, timeoutMs);
  }

  async expectLinkToEnInLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLink), substring, timeoutMs);
  }

  async expectLinkToEnInLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLink), value, timeoutMs);
  }

  async expectLinkToEnInLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLink), count, timeoutMs);
  }

  async scrollLinkToEnInLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLink));
  }

  async clickStayConnected(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.stayConnected));
  }

  async doubleClickStayConnected(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.stayConnected));
  }

  async longPressStayConnected(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.stayConnected));
  }

  async expectStayConnectedHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.stayConnected), expected, timeoutMs);
  }

  async expectStayConnectedContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.stayConnected), substring, timeoutMs);
  }

  async expectStayConnectedValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.stayConnected), value, timeoutMs);
  }

  async expectStayConnectedEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.stayConnected), count, timeoutMs);
  }

  async scrollStayConnectedIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.stayConnected));
  }

  async doubleClickLinkToEnInNewsletter(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInNewsletter));
  }

  async longPressLinkToEnInNewsletter(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInNewsletter));
  }

  async expectLinkToEnInNewsletterHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInNewsletter), expected, timeoutMs);
  }

  async expectLinkToEnInNewsletterContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInNewsletter), substring, timeoutMs);
  }

  async expectLinkToEnInNewsletterValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInNewsletter), value, timeoutMs);
  }

  async expectLinkToEnInNewsletterEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInNewsletter), count, timeoutMs);
  }

  async scrollLinkToEnInNewsletterIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInNewsletter));
  }

  async longPressProductsButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.productsButton));
  }

  async expectProductsButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.productsButton), expected, timeoutMs);
  }

  async expectProductsButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.productsButton), substring, timeoutMs);
  }

  async expectProductsButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.productsButton), value, timeoutMs);
  }

  async expectProductsButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.productsButton), count, timeoutMs);
  }

  async scrollProductsButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.productsButton));
  }

  async doubleClickLinkToEnInProductsMicrophones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsMicrophones));
  }

  async longPressLinkToEnInProductsMicrophones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsMicrophones));
  }

  async expectLinkToEnInProductsMicrophonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsMicrophones), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsMicrophones), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsMicrophones), value, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsMicrophones), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMicrophonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsMicrophones));
  }

  async doubleClickLinkToEnInProductsWirelessSystems(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsWirelessSystems));
  }

  async longPressLinkToEnInProductsWirelessSystems(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsWirelessSystems));
  }

  async expectLinkToEnInProductsWirelessSystemsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsWirelessSystems), expected, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsWirelessSystems), substring, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsWirelessSystems), value, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsWirelessSystems), count, timeoutMs);
  }

  async scrollLinkToEnInProductsWirelessSystemsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsWirelessSystems));
  }

  async doubleClickLinkToEnInProductsVideoConferencing(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsVideoConferencing));
  }

  async longPressLinkToEnInProductsVideoConferencing(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsVideoConferencing));
  }

  async expectLinkToEnInProductsVideoConferencingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsVideoConferencing), expected, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsVideoConferencing), substring, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsVideoConferencing), value, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsVideoConferencing), count, timeoutMs);
  }

  async scrollLinkToEnInProductsVideoConferencingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsVideoConferencing));
  }

  async doubleClickLinkToEnInProductsHeadphones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsHeadphones));
  }

  async longPressLinkToEnInProductsHeadphones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsHeadphones));
  }

  async expectLinkToEnInProductsHeadphonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsHeadphones), expected, timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsHeadphones), substring, timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsHeadphones), value, timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsHeadphones), count, timeoutMs);
  }

  async scrollLinkToEnInProductsHeadphonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsHeadphones));
  }

  async doubleClickLinkToEnInProductsEarphones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsEarphones));
  }

  async longPressLinkToEnInProductsEarphones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsEarphones));
  }

  async expectLinkToEnInProductsEarphonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsEarphones), expected, timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsEarphones), substring, timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsEarphones), value, timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsEarphones), count, timeoutMs);
  }

  async scrollLinkToEnInProductsEarphonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsEarphones));
  }

  async doubleClickLinkToEnInProductsInEarMonitoring(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsInEarMonitoring));
  }

  async longPressLinkToEnInProductsInEarMonitoring(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsInEarMonitoring));
  }

  async expectLinkToEnInProductsInEarMonitoringHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsInEarMonitoring), expected, timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsInEarMonitoring), substring, timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsInEarMonitoring), value, timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsInEarMonitoring), count, timeoutMs);
  }

  async scrollLinkToEnInProductsInEarMonitoringIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsInEarMonitoring));
  }

  async doubleClickLinkToEnInProductsMixers(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsMixers));
  }

  async longPressLinkToEnInProductsMixers(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsMixers));
  }

  async expectLinkToEnInProductsMixersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsMixers), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMixersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsMixers), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMixersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsMixers), value, timeoutMs);
  }

  async expectLinkToEnInProductsMixersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsMixers), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMixersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsMixers));
  }

  async doubleClickLinkToEnInProductsAccessories(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsAccessories));
  }

  async longPressLinkToEnInProductsAccessories(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsAccessories));
  }

  async expectLinkToEnInProductsAccessoriesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsAccessories), expected, timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsAccessories), substring, timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsAccessories), value, timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsAccessories), count, timeoutMs);
  }

  async scrollLinkToEnInProductsAccessoriesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsAccessories));
  }

  async doubleClickLinkToEnInProductsSoftware(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsSoftware));
  }

  async longPressLinkToEnInProductsSoftware(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsSoftware));
  }

  async expectLinkToEnInProductsSoftwareHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsSoftware), expected, timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsSoftware), substring, timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsSoftware), value, timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsSoftware), count, timeoutMs);
  }

  async scrollLinkToEnInProductsSoftwareIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProductsSoftware));
  }

  async doubleClickLinkToEnInProducts(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProducts));
  }

  async longPressLinkToEnInProducts(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProducts));
  }

  async expectLinkToEnInProductsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProducts), expected, timeoutMs);
  }

  async expectLinkToEnInProductsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProducts), substring, timeoutMs);
  }

  async expectLinkToEnInProductsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProducts), value, timeoutMs);
  }

  async expectLinkToEnInProductsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProducts), count, timeoutMs);
  }

  async scrollLinkToEnInProductsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInProducts));
  }

  async longPressAboutShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.aboutShure));
  }

  async expectAboutShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.aboutShure), expected, timeoutMs);
  }

  async expectAboutShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.aboutShure), substring, timeoutMs);
  }

  async expectAboutShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.aboutShure), value, timeoutMs);
  }

  async expectAboutShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.aboutShure), count, timeoutMs);
  }

  async scrollAboutShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.aboutShure));
  }

  async doubleClickLinkToEnInAboutUs(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUs));
  }

  async longPressLinkToEnInAboutUs(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUs));
  }

  async expectLinkToEnInAboutUsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUs), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUs), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUs), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUs), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUs));
  }

  async doubleClickLinkToEnInAboutUsHistory(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsHistory));
  }

  async longPressLinkToEnInAboutUsHistory(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsHistory));
  }

  async expectLinkToEnInAboutUsHistoryHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsHistory), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsHistory), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsHistory), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsHistory), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsHistoryIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsHistory));
  }

  async doubleClickLinkToEnInCareers(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInCareers));
  }

  async longPressLinkToEnInCareers(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInCareers));
  }

  async expectLinkToEnInCareersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInCareers), expected, timeoutMs);
  }

  async expectLinkToEnInCareersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInCareers), substring, timeoutMs);
  }

  async expectLinkToEnInCareersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInCareers), value, timeoutMs);
  }

  async expectLinkToEnInCareersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInCareers), count, timeoutMs);
  }

  async scrollLinkToEnInCareersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInCareers));
  }

  async doubleClickLinkToEnInAboutUsTheMixMatters(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async longPressLinkToEnInAboutUsTheMixMatters(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async expectLinkToEnInAboutUsTheMixMattersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsTheMixMatters), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsTheMixMatters), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsTheMixMatters), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsTheMixMatters), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsTheMixMattersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async doubleClickLinkToEnInAboutUsSustainability(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSustainability));
  }

  async longPressLinkToEnInAboutUsSustainability(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSustainability));
  }

  async expectLinkToEnInAboutUsSustainabilityHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSustainability), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSustainability), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSustainability), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSustainability), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsSustainabilityIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSustainability));
  }

  async doubleClickLinkToEnInPartners(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInPartners));
  }

  async longPressLinkToEnInPartners(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInPartners));
  }

  async expectLinkToEnInPartnersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInPartners), expected, timeoutMs);
  }

  async expectLinkToEnInPartnersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInPartners), substring, timeoutMs);
  }

  async expectLinkToEnInPartnersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInPartners), value, timeoutMs);
  }

  async expectLinkToEnInPartnersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInPartners), count, timeoutMs);
  }

  async scrollLinkToEnInPartnersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInPartners));
  }

  async doubleClickChangeCookiePreferences(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.changeCookiePreferences));
  }

  async longPressChangeCookiePreferences(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.changeCookiePreferences));
  }

  async expectChangeCookiePreferencesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.changeCookiePreferences), expected, timeoutMs);
  }

  async expectChangeCookiePreferencesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.changeCookiePreferences), substring, timeoutMs);
  }

  async expectChangeCookiePreferencesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.changeCookiePreferences), value, timeoutMs);
  }

  async expectChangeCookiePreferencesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.changeCookiePreferences), count, timeoutMs);
  }

  async scrollChangeCookiePreferencesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.changeCookiePreferences));
  }

  async doubleClickLinkToEnInLegalCandidatePrivacyPolicy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async longPressLinkToEnInLegalCandidatePrivacyPolicy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalCandidatePrivacyPolicy), expected, timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalCandidatePrivacyPolicy), substring, timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalCandidatePrivacyPolicy), value, timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalCandidatePrivacyPolicy), count, timeoutMs);
  }

  async scrollLinkToEnInLegalCandidatePrivacyPolicyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async longPressInsightsEvents(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.insightsEvents));
  }

  async expectInsightsEventsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.insightsEvents), expected, timeoutMs);
  }

  async expectInsightsEventsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.insightsEvents), substring, timeoutMs);
  }

  async expectInsightsEventsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.insightsEvents), value, timeoutMs);
  }

  async expectInsightsEventsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.insightsEvents), count, timeoutMs);
  }

  async scrollInsightsEventsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.insightsEvents));
  }

  async doubleClickLinkToEnInInsights(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsights));
  }

  async longPressLinkToEnInInsights(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsights));
  }

  async expectLinkToEnInInsightsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsights), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsights), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsights), value, timeoutMs);
  }

  async expectLinkToEnInInsightsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsights), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInInsights));
  }

  async doubleClickLinkToEnInNewsroom(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInNewsroom));
  }

  async longPressLinkToEnInNewsroom(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInNewsroom));
  }

  async expectLinkToEnInNewsroomHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInNewsroom), expected, timeoutMs);
  }

  async expectLinkToEnInNewsroomContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInNewsroom), substring, timeoutMs);
  }

  async expectLinkToEnInNewsroomValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInNewsroom), value, timeoutMs);
  }

  async expectLinkToEnInNewsroomEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInNewsroom), count, timeoutMs);
  }

  async scrollLinkToEnInNewsroomIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInNewsroom));
  }

  async doubleClickLinkToEnInEvents(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInEvents));
  }

  async longPressLinkToEnInEvents(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInEvents));
  }

  async expectLinkToEnInEventsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInEvents), expected, timeoutMs);
  }

  async expectLinkToEnInEventsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInEvents), substring, timeoutMs);
  }

  async expectLinkToEnInEventsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInEvents), value, timeoutMs);
  }

  async expectLinkToEnInEventsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInEvents), count, timeoutMs);
  }

  async scrollLinkToEnInEventsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInEvents));
  }

  async doubleClickLinkToEnInLivestream(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLivestream));
  }

  async longPressLinkToEnInLivestream(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLivestream));
  }

  async expectLinkToEnInLivestreamHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLivestream), expected, timeoutMs);
  }

  async expectLinkToEnInLivestreamContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLivestream), substring, timeoutMs);
  }

  async expectLinkToEnInLivestreamValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLivestream), value, timeoutMs);
  }

  async expectLinkToEnInLivestreamEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLivestream), count, timeoutMs);
  }

  async scrollLinkToEnInLivestreamIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLivestream));
  }

  async doubleClickLinkToEnInAboutUsSpectrum(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSpectrum));
  }

  async longPressLinkToEnInAboutUsSpectrum(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSpectrum));
  }

  async expectLinkToEnInAboutUsSpectrumHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSpectrum), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSpectrum), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSpectrum), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSpectrum), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsSpectrumIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSpectrum));
  }

  async longPressSupportButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.supportButton));
  }

  async expectSupportButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.supportButton), expected, timeoutMs);
  }

  async expectSupportButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.supportButton), substring, timeoutMs);
  }

  async expectSupportButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.supportButton), value, timeoutMs);
  }

  async expectSupportButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.supportButton), count, timeoutMs);
  }

  async scrollSupportButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.supportButton));
  }

  async doubleClickLinkToEnInSupportServiceRepair(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportServiceRepair));
  }

  async longPressLinkToEnInSupportServiceRepair(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportServiceRepair));
  }

  async expectLinkToEnInSupportServiceRepairHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportServiceRepair), expected, timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportServiceRepair), substring, timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportServiceRepair), value, timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportServiceRepair), count, timeoutMs);
  }

  async scrollLinkToEnInSupportServiceRepairIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportServiceRepair));
  }

  async doubleClickLinkToEnInSearch(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSearch));
  }

  async longPressLinkToEnInSearch(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSearch));
  }

  async expectLinkToEnInSearchHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSearch), expected, timeoutMs);
  }

  async expectLinkToEnInSearchContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSearch), substring, timeoutMs);
  }

  async expectLinkToEnInSearchValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSearch), value, timeoutMs);
  }

  async expectLinkToEnInSearchEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSearch), count, timeoutMs);
  }

  async scrollLinkToEnInSearchIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSearch));
  }

  async doubleClickLinkToEnInSupportTools(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportTools));
  }

  async longPressLinkToEnInSupportTools(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportTools));
  }

  async expectLinkToEnInSupportToolsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportTools), expected, timeoutMs);
  }

  async expectLinkToEnInSupportToolsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportTools), substring, timeoutMs);
  }

  async expectLinkToEnInSupportToolsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportTools), value, timeoutMs);
  }

  async expectLinkToEnInSupportToolsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportTools), count, timeoutMs);
  }

  async scrollLinkToEnInSupportToolsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportTools));
  }

  async doubleClickLinkToEnInShureAcademy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInShureAcademy));
  }

  async longPressLinkToEnInShureAcademy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInShureAcademy));
  }

  async expectLinkToEnInShureAcademyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInShureAcademy), expected, timeoutMs);
  }

  async expectLinkToEnInShureAcademyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInShureAcademy), substring, timeoutMs);
  }

  async expectLinkToEnInShureAcademyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInShureAcademy), value, timeoutMs);
  }

  async expectLinkToEnInShureAcademyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInShureAcademy), count, timeoutMs);
  }

  async scrollLinkToEnInShureAcademyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInShureAcademy));
  }

  async doubleClickLinkToEnInSupportDownloadsSoftwareFirmwareArchive(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async longPressLinkToEnInSupportDownloadsSoftwareFirmwareArchive(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), expected, timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), substring, timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), value, timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), count, timeoutMs);
  }

  async scrollLinkToEnInSupportDownloadsSoftwareFirmwareArchiveIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async doubleClickLinkToEnInSupportWarranty(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportWarranty));
  }

  async longPressLinkToEnInSupportWarranty(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportWarranty));
  }

  async expectLinkToEnInSupportWarrantyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportWarranty), expected, timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportWarranty), substring, timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportWarranty), value, timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportWarranty), count, timeoutMs);
  }

  async scrollLinkToEnInSupportWarrantyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupportWarranty));
  }

  async doubleClickLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async longPressLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), expected, timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), substring, timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), value, timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), count, timeoutMs);
  }

  async scrollLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async doubleClickLinkToEnInAboutUsSecurity(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSecurity));
  }

  async longPressLinkToEnInAboutUsSecurity(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSecurity));
  }

  async expectLinkToEnInAboutUsSecurityHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSecurity), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSecurity), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSecurity), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSecurity), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsSecurityIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInAboutUsSecurity));
  }

  async doubleClickLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async longPressLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), expected, timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), substring, timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), value, timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), count, timeoutMs);
  }

  async scrollLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async doubleClickLinkToEnInSupport(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupport));
  }

  async longPressLinkToEnInSupport(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupport));
  }

  async expectLinkToEnInSupportHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupport), expected, timeoutMs);
  }

  async expectLinkToEnInSupportContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupport), substring, timeoutMs);
  }

  async expectLinkToEnInSupportValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupport), value, timeoutMs);
  }

  async expectLinkToEnInSupportEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupport), count, timeoutMs);
  }

  async scrollLinkToEnInSupportIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInSupport));
  }

  async doubleClickLinkToHttpsWwwFacebookComShureinc(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async longPressLinkToHttpsWwwFacebookComShureinc(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async expectLinkToHttpsWwwFacebookComShureincHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwFacebookComShureinc), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwFacebookComShureinc), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwFacebookComShureinc), value, timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwFacebookComShureinc), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwFacebookComShureincIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async doubleClickLinkToHttpsTwitterComShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsTwitterComShure));
  }

  async longPressLinkToHttpsTwitterComShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsTwitterComShure));
  }

  async expectLinkToHttpsTwitterComShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsTwitterComShure), expected, timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsTwitterComShure), substring, timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsTwitterComShure), value, timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsTwitterComShure), count, timeoutMs);
  }

  async scrollLinkToHttpsTwitterComShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsTwitterComShure));
  }

  async doubleClickLinkToHttpsWwwInstagramComShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwInstagramComShure));
  }

  async longPressLinkToHttpsWwwInstagramComShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwInstagramComShure));
  }

  async expectLinkToHttpsWwwInstagramComShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwInstagramComShure), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwInstagramComShure), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwInstagramComShure), value, timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwInstagramComShure), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwInstagramComShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwInstagramComShure));
  }

  async doubleClickLinkToHttpsWwwLinkedinComCompanyShureIncorporated(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async longPressLinkToHttpsWwwLinkedinComCompanyShureIncorporated(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), value, timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwLinkedinComCompanyShureIncorporatedIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async doubleClickLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async longPressLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), expected, timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), substring, timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), value, timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), count, timeoutMs);
  }

  async scrollLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async doubleClickLinkToHttpsWwwYoutubeComUserShureinc(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async longPressLinkToHttpsWwwYoutubeComUserShureinc(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwYoutubeComUserShureinc), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwYoutubeComUserShureinc), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwYoutubeComUserShureinc), value, timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwYoutubeComUserShureinc), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwYoutubeComUserShureincIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async doubleClickLinkToHttpsWwwTiktokComShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwTiktokComShure));
  }

  async longPressLinkToHttpsWwwTiktokComShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwTiktokComShure));
  }

  async expectLinkToHttpsWwwTiktokComShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwTiktokComShure), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwTiktokComShure), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwTiktokComShure), value, timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwTiktokComShure), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwTiktokComShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToHttpsWwwTiktokComShure));
  }

  async doubleClickLinkToEnInLegalPrivacy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalPrivacy));
  }

  async longPressLinkToEnInLegalPrivacy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalPrivacy));
  }

  async expectLinkToEnInLegalPrivacyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalPrivacy), expected, timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalPrivacy), substring, timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalPrivacy), value, timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalPrivacy), count, timeoutMs);
  }

  async scrollLinkToEnInLegalPrivacyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalPrivacy));
  }

  async doubleClickLinkToEnInLegalTermsAndConditionsOfWebsiteUse(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async longPressLinkToEnInLegalTermsAndConditionsOfWebsiteUse(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), expected, timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), substring, timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), value, timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), count, timeoutMs);
  }

  async scrollLinkToEnInLegalTermsAndConditionsOfWebsiteUseIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async doubleClickLinkToEnInLegal(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegal));
  }

  async longPressLinkToEnInLegal(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegal));
  }

  async expectLinkToEnInLegalHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegal), expected, timeoutMs);
  }

  async expectLinkToEnInLegalContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegal), substring, timeoutMs);
  }

  async expectLinkToEnInLegalValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegal), value, timeoutMs);
  }

  async expectLinkToEnInLegalEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegal), count, timeoutMs);
  }

  async scrollLinkToEnInLegalIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegal));
  }

  async doubleClickLinkToEnInLegalImprint(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalImprint));
  }

  async longPressLinkToEnInLegalImprint(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalImprint));
  }

  async expectLinkToEnInLegalImprintHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalImprint), expected, timeoutMs);
  }

  async expectLinkToEnInLegalImprintContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalImprint), substring, timeoutMs);
  }

  async expectLinkToEnInLegalImprintValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalImprint), value, timeoutMs);
  }

  async expectLinkToEnInLegalImprintEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalImprint), count, timeoutMs);
  }

  async scrollLinkToEnInLegalImprintIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AudioProfessionalsPage.L.linkToEnInLegalImprint));
  }

}
