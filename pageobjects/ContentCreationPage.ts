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

export class ContentCreationPage {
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
    linkToEnInApplications: { strategy: 'role' as const, value: 'Link to /en-IN/applications', role: 'link', actionKind: 'link' as const },
    playPauseVideo: { strategy: 'role' as const, value: 'play pause video', role: 'button', actionKind: 'button' as const },
    contentCreationMicrophones: { strategy: 'role' as const, value: 'Content creation Microphones', role: 'heading', level: 1, actionKind: 'text' as const },
    linkToEnInApplicationsPodcasting: { strategy: 'role' as const, value: 'Link to /en-IN/applications/podcasting', role: 'link', actionKind: 'link' as const },
    linkToEnInApplicationsLiveStreaming: { strategy: 'role' as const, value: 'Link to /en-IN/applications/live-streaming', role: 'link', actionKind: 'link' as const },
    linkToEnInApplicationsPodcastingLink: { strategy: 'role' as const, value: 'Link to /en-IN/applications/podcasting', role: 'link', actionKind: 'link' as const },
    sM7dBStillPodcasterSideHorizontalWebp: { strategy: 'altText' as const, value: 'SM7dB_Still_Podcaster_Side_Horizontal.webp', role: 'img', actionKind: 'generic' as const },
    makeYourPodcastSound: { strategy: 'role' as const, value: 'Make Your Podcast Sound Extraordinary', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInApplicationsPodcastingLinkToEnInApplicationsPo: { strategy: 'role' as const, value: 'Link to /en-IN/applications/podcasting', role: 'link', actionKind: 'link' as const },
    linkToEnInApplicationsLiveStreamingLink: { strategy: 'role' as const, value: 'Link to /en-IN/applications/live-streaming', role: 'link', actionKind: 'link' as const },
    mV6StreamerSRH840ALucyMediumHorizontal03Webp: { strategy: 'altText' as const, value: 'MV6_Streamer_SRH840A_Lucy_Medium_Horizontal_03.webp', role: 'img', actionKind: 'generic' as const },
    streamYourTrueColors: { strategy: 'role' as const, value: 'Stream Your True Colors', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInApplicationsLiveStreamingLinkToEnInApplicationsLi: { strategy: 'role' as const, value: 'Link to /en-IN/applications/live-streaming', role: 'link', actionKind: 'link' as const },
    linkToEnInApplicationsVideography: { strategy: 'role' as const, value: 'Link to /en-IN/applications/videography', role: 'link', actionKind: 'link' as const },
    moveMicTwoReceiverKitWithCameraWebp: { strategy: 'altText' as const, value: 'MoveMic_Two_Receiver_Kit_With_Camera.webp', role: 'img', actionKind: 'generic' as const },
    makeYourVideoSound: { strategy: 'role' as const, value: 'Make Your Video Sound Extraordinary', role: 'heading', level: 3, actionKind: 'text' as const },
    visitVideography: { strategy: 'role' as const, value: 'Visit Videography', role: 'link', actionKind: 'link' as const },
    recommendedProducts: { strategy: 'role' as const, value: 'Recommended Products', role: 'heading', level: 2, actionKind: 'text' as const },
    newMV360SpatialAudio: { strategy: 'role' as const, value: 'NEW MV360 Spatial Audio Microphone Kit Learn More', role: 'link', actionKind: 'link' as const },
    newMV88UsbCStereo: { strategy: 'role' as const, value: 'NEW MV88 USB-C Stereo Microphone Learn More', role: 'link', actionKind: 'link' as const },
    mV7iSmartMicrophone: { strategy: 'role' as const, value: 'MV7i Smart Microphone & Interface Learn More', role: 'link', actionKind: 'link' as const },
    newMV6Gen2: { strategy: 'role' as const, value: 'NEW MV6 Gen 2 USB Gaming Microphone Learn More', role: 'link', actionKind: 'link' as const },
    moveMic88WirelessVideo: { strategy: 'role' as const, value: 'MoveMic 88+ Wireless Video Microphone Learn More', role: 'link', actionKind: 'link' as const },
    mV7PodcastMicrophoneLearn: { strategy: 'role' as const, value: 'MV7+ Podcast Microphone Learn More', role: 'link', actionKind: 'link' as const },
    sM7dBDynamicVocalMicrophone: { strategy: 'text' as const, value: 'SM7dB Dynamic Vocal Microphone With Built-in Preamp Learn More', role: 'link', actionKind: 'link' as const },
    moveMicTwoTwoChannelWireless: { strategy: 'text' as const, value: 'MoveMic Two Two-Channel Wireless Lavalier Microphones Learn More', role: 'link', actionKind: 'link' as const },
    bestSellersSM7BVocal: { strategy: 'role' as const, value: 'BEST SELLERS SM7B Vocal Microphone Learn More', role: 'link', actionKind: 'link' as const },
    newMVX2UGen2: { strategy: 'role' as const, value: 'NEW MVX2U Gen 2 Digital Audio Interface Learn More', role: 'link', actionKind: 'link' as const },
    previousSlide: { strategy: 'role' as const, value: 'Previous slide', role: 'button', actionKind: 'button' as const },
    nextSlide: { strategy: 'role' as const, value: 'Next slide', role: 'button', actionKind: 'button' as const },
    furtherReading: { strategy: 'role' as const, value: 'Further Reading', role: 'heading', level: 2, actionKind: 'text' as const },
    linkToEnInInsightsSm7bOrSm7dbWhichMicrophoneIsRightForYou: { strategy: 'role' as const, value: 'Link to /en-IN/insights/sm7b-or-sm7db-which-microphone-is-right-for-you', role: 'link', actionKind: 'link' as const },
    sm7bOrSm7dbWhichMicrophoneIsRightForYouHeaderWebp: { strategy: 'altText' as const, value: 'sm7b-or-sm7db-which-microphone-is-right-for-you_header.webp', role: 'img', actionKind: 'generic' as const },
    sM7BOrSM7DBWhich: { strategy: 'role' as const, value: 'SM7B or SM7DB: Which Microphone is Right for You?', role: 'heading', level: 3, actionKind: 'text' as const },
    readMore: { strategy: 'role' as const, value: 'Read More', role: 'link', actionKind: 'link' as const },
    linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMore: { strategy: 'role' as const, value: 'Link to /en-IN/insights/mv360-capture-modes-explained-immersive-binaural-auto-tracking-and-more', role: 'link', actionKind: 'link' as const },
    mV360StereoMotivAudioAppUiPhoneScreenJpeg: { strategy: 'altText' as const, value: 'MV360_Stereo_MOTIV_Audio_App_UI_Phone_Screen.jpeg', role: 'img', actionKind: 'generic' as const },
    mV360CaptureModesExplained: { strategy: 'role' as const, value: 'MV360 Capture Modes Explained Immersive Binaural', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreLink: { strategy: 'role' as const, value: 'Link to /en-IN/insights/mv360-capture-modes-explained-immersive-binaural-auto-tracking-and-more', role: 'link', actionKind: 'link' as const },
    readyToUpgradeYour: { strategy: 'role' as const, value: 'Ready to Upgrade Your Experience?', role: 'heading', level: 2, actionKind: 'text' as const },
    linkToEnInProductsMicrophones: { strategy: 'role' as const, value: 'Link to /en-IN/products/microphones', role: 'link', actionKind: 'link' as const },
    planningYourNextTour: { strategy: 'role' as const, value: 'Planning Your Next Tour? Talk to Shure', role: 'heading', level: 2, actionKind: 'text' as const },
    linkToEnInProductRequest: { strategy: 'role' as const, value: 'Link to /en-IN/product-request', role: 'link', actionKind: 'link' as const },
    linkToHttpsStoreShureComInfoShipping: { strategy: 'role' as const, value: 'Link to https://store.shure.com/info/shipping', role: 'link', actionKind: 'link' as const },
    freeShipping: { strategy: 'role' as const, value: 'Free Shipping', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToHttpsStoreShureComInfoShippingLink: { strategy: 'role' as const, value: 'Link to https://store.shure.com/info/shipping', role: 'link', actionKind: 'link' as const },
    linkToHttpsStoreShureComInfoReturns: { strategy: 'role' as const, value: 'Link to https://store.shure.com/info/returns', role: 'link', actionKind: 'link' as const },
    dayReturnPolicy: { strategy: 'role' as const, value: '30 Day Return Policy', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToHttpsStoreShureComInfoReturnsLink: { strategy: 'role' as const, value: 'Link to https://store.shure.com/info/returns', role: 'link', actionKind: 'link' as const },
    linkToEnInSupport: { strategy: 'role' as const, value: 'Link to /en-IN/support', role: 'link', actionKind: 'link' as const },
    expertTechSupport: { strategy: 'role' as const, value: 'Expert Tech Support', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInSupportLink: { strategy: 'role' as const, value: 'Link to /en-IN/support', role: 'link', actionKind: 'link' as const },
    linkToEnInLink: { strategy: 'role' as const, value: 'Link to /en-IN', role: 'link', actionKind: 'link' as const },
    stayConnected: { strategy: 'role' as const, value: 'Stay Connected!', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInNewsletter: { strategy: 'role' as const, value: 'Link to /en-IN/newsletter', role: 'link', actionKind: 'link' as const },
    productsButton: { strategy: 'role' as const, value: 'Products', role: 'button', actionKind: 'button' as const },
    linkToEnInProductsMicrophonesLink: { strategy: 'role' as const, value: 'Link to /en-IN/products/microphones', role: 'link', actionKind: 'link' as const },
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
    linkToEnInSupportLinkToEnInSupport: { strategy: 'role' as const, value: 'Link to /en-IN/support', role: 'link', actionKind: 'link' as const },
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
    productColorButton: { strategy: 'role' as const, value: 'product color button', role: 'button', scope: 'ul.splide__list > li', actionKind: 'button' as const },
  } as const;

  constructor(private readonly page: Page) {}

  async clickSkipToContent(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.skipToContent));
  }

  async doubleClickSkipToContent(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.skipToContent));
  }

  async expectSkipToContentVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.skipToContent), timeoutMs, soft);
  }

  async clickIndia(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.india));
  }

  async doubleClickIndia(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.india));
  }

  async expectIndiaVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.india), timeoutMs, soft);
  }

  async clickLinkToEnInPartnerLocator(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInPartnerLocator));
  }

  async expectLinkToEnInPartnerLocatorVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInPartnerLocator), timeoutMs, soft);
  }

  async clickLinkToHttpsCloudShureCom(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsCloudShureCom));
  }

  async expectLinkToHttpsCloudShureComVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsCloudShureCom), timeoutMs, soft);
  }

  async clickLinkToEnIn(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnIn));
  }

  async expectLinkToEnInVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnIn), timeoutMs, soft);
  }

  async clickProducts(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.products));
  }

  async doubleClickProducts(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.products));
  }

  async expectProductsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.products), timeoutMs, soft);
  }

  async clickDiscover(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.discover));
  }

  async doubleClickDiscover(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.discover));
  }

  async expectDiscoverVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.discover), timeoutMs, soft);
  }

  async clickSupport(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.support));
  }

  async doubleClickSupport(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.support));
  }

  async expectSupportVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.support), timeoutMs, soft);
  }

  async fillSearch(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, ContentCreationPage.L.search), value);
  }

  async clearSearch(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, ContentCreationPage.L.search));
  }

  async getSearchValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ContentCreationPage.L.search));
  }

  async expectSearchVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.search), timeoutMs, soft);
  }

  async clickSearchIcon(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.searchIcon));
  }

  async expectSearchIconVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.searchIcon), timeoutMs, soft);
  }

  async clickLinkToEnInApplications(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplications));
  }

  async expectLinkToEnInApplicationsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplications), timeoutMs, soft);
  }

  async clickPlayPauseVideo(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.playPauseVideo));
  }

  async doubleClickPlayPauseVideo(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.playPauseVideo));
  }

  async expectPlayPauseVideoVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.playPauseVideo), timeoutMs, soft);
  }

  async getInnerTextContentCreationMicrophones(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ContentCreationPage.L.contentCreationMicrophones));
  }

  async expectContentCreationMicrophonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.contentCreationMicrophones), timeoutMs, soft);
  }

  async clickLinkToEnInApplicationsPodcasting(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcasting));
  }

  async expectLinkToEnInApplicationsPodcastingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcasting), timeoutMs, soft);
  }

  async clickLinkToEnInApplicationsLiveStreaming(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreaming));
  }

  async expectLinkToEnInApplicationsLiveStreamingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreaming), timeoutMs, soft);
  }

  async clickLinkToEnInApplicationsPodcastingLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcastingLink));
  }

  async expectLinkToEnInApplicationsPodcastingLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcastingLink), timeoutMs, soft);
  }

  async clickSM7dBStillPodcasterSideHorizontalWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.sM7dBStillPodcasterSideHorizontalWebp));
  }

  async expectSM7dBStillPodcasterSideHorizontalWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.sM7dBStillPodcasterSideHorizontalWebp), timeoutMs, soft);
  }

  async getInnerTextMakeYourPodcastSound(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ContentCreationPage.L.makeYourPodcastSound));
  }

  async expectMakeYourPodcastSoundVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.makeYourPodcastSound), timeoutMs, soft);
  }

  async clickLinkToEnInApplicationsPodcastingLinkToEnInApplicationsPo(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcastingLinkToEnInApplicationsPo));
  }

  async expectLinkToEnInApplicationsPodcastingLinkToEnInApplicationsPoVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcastingLinkToEnInApplicationsPo), timeoutMs, soft);
  }

  async clickLinkToEnInApplicationsLiveStreamingLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreamingLink));
  }

  async expectLinkToEnInApplicationsLiveStreamingLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreamingLink), timeoutMs, soft);
  }

  async clickMV6StreamerSRH840ALucyMediumHorizontal03Webp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.mV6StreamerSRH840ALucyMediumHorizontal03Webp));
  }

  async expectMV6StreamerSRH840ALucyMediumHorizontal03WebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.mV6StreamerSRH840ALucyMediumHorizontal03Webp), timeoutMs, soft);
  }

  async getInnerTextStreamYourTrueColors(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ContentCreationPage.L.streamYourTrueColors));
  }

  async expectStreamYourTrueColorsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.streamYourTrueColors), timeoutMs, soft);
  }

  async clickLinkToEnInApplicationsLiveStreamingLinkToEnInApplicationsLi(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreamingLinkToEnInApplicationsLi));
  }

  async expectLinkToEnInApplicationsLiveStreamingLinkToEnInApplicationsLiVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreamingLinkToEnInApplicationsLi), timeoutMs, soft);
  }

  async clickLinkToEnInApplicationsVideography(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsVideography));
  }

  async expectLinkToEnInApplicationsVideographyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsVideography), timeoutMs, soft);
  }

  async clickMoveMicTwoReceiverKitWithCameraWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.moveMicTwoReceiverKitWithCameraWebp));
  }

  async expectMoveMicTwoReceiverKitWithCameraWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.moveMicTwoReceiverKitWithCameraWebp), timeoutMs, soft);
  }

  async getInnerTextMakeYourVideoSound(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ContentCreationPage.L.makeYourVideoSound));
  }

  async expectMakeYourVideoSoundVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.makeYourVideoSound), timeoutMs, soft);
  }

  async clickVisitVideography(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.visitVideography));
  }

  async expectVisitVideographyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.visitVideography), timeoutMs, soft);
  }

  async getInnerTextRecommendedProducts(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ContentCreationPage.L.recommendedProducts));
  }

  async expectRecommendedProductsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.recommendedProducts), timeoutMs, soft);
  }

  async clickNewMV360SpatialAudio(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.newMV360SpatialAudio));
  }

  async expectNewMV360SpatialAudioVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.newMV360SpatialAudio), timeoutMs, soft);
  }

  async clickNewMV88UsbCStereo(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.newMV88UsbCStereo));
  }

  async expectNewMV88UsbCStereoVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.newMV88UsbCStereo), timeoutMs, soft);
  }

  async clickMV7iSmartMicrophone(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.mV7iSmartMicrophone));
  }

  async expectMV7iSmartMicrophoneVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.mV7iSmartMicrophone), timeoutMs, soft);
  }

  async clickNewMV6Gen2(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.newMV6Gen2));
  }

  async expectNewMV6Gen2Visible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.newMV6Gen2), timeoutMs, soft);
  }

  async clickMoveMic88WirelessVideo(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.moveMic88WirelessVideo));
  }

  async expectMoveMic88WirelessVideoVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.moveMic88WirelessVideo), timeoutMs, soft);
  }

  async clickMV7PodcastMicrophoneLearn(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.mV7PodcastMicrophoneLearn));
  }

  async expectMV7PodcastMicrophoneLearnVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.mV7PodcastMicrophoneLearn), timeoutMs, soft);
  }

  async clickSM7dBDynamicVocalMicrophone(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.sM7dBDynamicVocalMicrophone));
  }

  async expectSM7dBDynamicVocalMicrophoneVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.sM7dBDynamicVocalMicrophone), timeoutMs, soft);
  }

  async clickMoveMicTwoTwoChannelWireless(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.moveMicTwoTwoChannelWireless));
  }

  async expectMoveMicTwoTwoChannelWirelessVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.moveMicTwoTwoChannelWireless), timeoutMs, soft);
  }

  async clickBestSellersSM7BVocal(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.bestSellersSM7BVocal));
  }

  async expectBestSellersSM7BVocalVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.bestSellersSM7BVocal), timeoutMs, soft);
  }

  async clickNewMVX2UGen2(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.newMVX2UGen2));
  }

  async expectNewMVX2UGen2Visible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.newMVX2UGen2), timeoutMs, soft);
  }

  async clickPreviousSlide(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.previousSlide));
  }

  async doubleClickPreviousSlide(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.previousSlide));
  }

  async expectPreviousSlideVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.previousSlide), timeoutMs, soft);
  }

  async clickNextSlide(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.nextSlide));
  }

  async doubleClickNextSlide(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.nextSlide));
  }

  async expectNextSlideVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.nextSlide), timeoutMs, soft);
  }

  async getInnerTextFurtherReading(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ContentCreationPage.L.furtherReading));
  }

  async expectFurtherReadingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.furtherReading), timeoutMs, soft);
  }

  async clickLinkToEnInInsightsSm7bOrSm7dbWhichMicrophoneIsRightForYou(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsSm7bOrSm7dbWhichMicrophoneIsRightForYou));
  }

  async expectLinkToEnInInsightsSm7bOrSm7dbWhichMicrophoneIsRightForYouVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsSm7bOrSm7dbWhichMicrophoneIsRightForYou), timeoutMs, soft);
  }

  async clickSm7bOrSm7dbWhichMicrophoneIsRightForYouHeaderWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.sm7bOrSm7dbWhichMicrophoneIsRightForYouHeaderWebp));
  }

  async expectSm7bOrSm7dbWhichMicrophoneIsRightForYouHeaderWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.sm7bOrSm7dbWhichMicrophoneIsRightForYouHeaderWebp), timeoutMs, soft);
  }

  async getInnerTextSM7BOrSM7DBWhich(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ContentCreationPage.L.sM7BOrSM7DBWhich));
  }

  async expectSM7BOrSM7DBWhichVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.sM7BOrSM7DBWhich), timeoutMs, soft);
  }

  async clickReadMore(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.readMore));
  }

  async expectReadMoreVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.readMore), timeoutMs, soft);
  }

  async clickLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMore(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMore));
  }

  async expectLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMore), timeoutMs, soft);
  }

  async clickMV360StereoMotivAudioAppUiPhoneScreenJpeg(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.mV360StereoMotivAudioAppUiPhoneScreenJpeg));
  }

  async expectMV360StereoMotivAudioAppUiPhoneScreenJpegVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.mV360StereoMotivAudioAppUiPhoneScreenJpeg), timeoutMs, soft);
  }

  async getInnerTextMV360CaptureModesExplained(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ContentCreationPage.L.mV360CaptureModesExplained));
  }

  async expectMV360CaptureModesExplainedVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.mV360CaptureModesExplained), timeoutMs, soft);
  }

  async clickLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreLink));
  }

  async expectLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreLink), timeoutMs, soft);
  }

  async getInnerTextReadyToUpgradeYour(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ContentCreationPage.L.readyToUpgradeYour));
  }

  async expectReadyToUpgradeYourVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.readyToUpgradeYour), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMicrophones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMicrophones));
  }

  async expectLinkToEnInProductsMicrophonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMicrophones), timeoutMs, soft);
  }

  async getInnerTextPlanningYourNextTour(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ContentCreationPage.L.planningYourNextTour));
  }

  async expectPlanningYourNextTourVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.planningYourNextTour), timeoutMs, soft);
  }

  async clickLinkToEnInProductRequest(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductRequest));
  }

  async expectLinkToEnInProductRequestVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductRequest), timeoutMs, soft);
  }

  async clickLinkToHttpsStoreShureComInfoShipping(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoShipping));
  }

  async expectLinkToHttpsStoreShureComInfoShippingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoShipping), timeoutMs, soft);
  }

  async getInnerTextFreeShipping(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ContentCreationPage.L.freeShipping));
  }

  async expectFreeShippingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.freeShipping), timeoutMs, soft);
  }

  async clickLinkToHttpsStoreShureComInfoShippingLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoShippingLink));
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoShippingLink), timeoutMs, soft);
  }

  async clickLinkToHttpsStoreShureComInfoReturns(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoReturns));
  }

  async expectLinkToHttpsStoreShureComInfoReturnsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoReturns), timeoutMs, soft);
  }

  async getInnerTextDayReturnPolicy(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ContentCreationPage.L.dayReturnPolicy));
  }

  async expectDayReturnPolicyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.dayReturnPolicy), timeoutMs, soft);
  }

  async clickLinkToHttpsStoreShureComInfoReturnsLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoReturnsLink));
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoReturnsLink), timeoutMs, soft);
  }

  async clickLinkToEnInSupport(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSupport));
  }

  async expectLinkToEnInSupportVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSupport), timeoutMs, soft);
  }

  async getInnerTextExpertTechSupport(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ContentCreationPage.L.expertTechSupport));
  }

  async expectExpertTechSupportVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.expertTechSupport), timeoutMs, soft);
  }

  async clickLinkToEnInSupportLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportLink));
  }

  async expectLinkToEnInSupportLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportLink), timeoutMs, soft);
  }

  async clickLinkToEnInLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInLink));
  }

  async expectLinkToEnInLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInLink), timeoutMs, soft);
  }

  async getInnerTextStayConnected(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ContentCreationPage.L.stayConnected));
  }

  async expectStayConnectedVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.stayConnected), timeoutMs, soft);
  }

  async clickLinkToEnInNewsletter(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInNewsletter));
  }

  async expectLinkToEnInNewsletterVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInNewsletter), timeoutMs, soft);
  }

  async clickProductsButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.productsButton));
  }

  async doubleClickProductsButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.productsButton));
  }

  async expectProductsButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.productsButton), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMicrophonesLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMicrophonesLink));
  }

  async expectLinkToEnInProductsMicrophonesLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMicrophonesLink), timeoutMs, soft);
  }

  async clickLinkToEnInProductsWirelessSystems(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsWirelessSystems));
  }

  async expectLinkToEnInProductsWirelessSystemsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsWirelessSystems), timeoutMs, soft);
  }

  async clickLinkToEnInProductsVideoConferencing(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsVideoConferencing));
  }

  async expectLinkToEnInProductsVideoConferencingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsVideoConferencing), timeoutMs, soft);
  }

  async clickLinkToEnInProductsHeadphones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsHeadphones));
  }

  async expectLinkToEnInProductsHeadphonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsHeadphones), timeoutMs, soft);
  }

  async clickLinkToEnInProductsEarphones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsEarphones));
  }

  async expectLinkToEnInProductsEarphonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsEarphones), timeoutMs, soft);
  }

  async clickLinkToEnInProductsInEarMonitoring(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsInEarMonitoring));
  }

  async expectLinkToEnInProductsInEarMonitoringVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsInEarMonitoring), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMixers(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMixers));
  }

  async expectLinkToEnInProductsMixersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMixers), timeoutMs, soft);
  }

  async clickLinkToEnInProductsAccessories(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsAccessories));
  }

  async expectLinkToEnInProductsAccessoriesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsAccessories), timeoutMs, soft);
  }

  async clickLinkToEnInProductsSoftware(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsSoftware));
  }

  async expectLinkToEnInProductsSoftwareVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsSoftware), timeoutMs, soft);
  }

  async clickLinkToEnInProducts(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProducts));
  }

  async expectLinkToEnInProductsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProducts), timeoutMs, soft);
  }

  async clickAboutShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.aboutShure));
  }

  async doubleClickAboutShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.aboutShure));
  }

  async expectAboutShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.aboutShure), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUs(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUs));
  }

  async expectLinkToEnInAboutUsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUs), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsHistory(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsHistory));
  }

  async expectLinkToEnInAboutUsHistoryVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsHistory), timeoutMs, soft);
  }

  async clickLinkToEnInCareers(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInCareers));
  }

  async expectLinkToEnInCareersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInCareers), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsTheMixMatters(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async expectLinkToEnInAboutUsTheMixMattersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsSustainability(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSustainability));
  }

  async expectLinkToEnInAboutUsSustainabilityVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSustainability), timeoutMs, soft);
  }

  async clickLinkToEnInPartners(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInPartners));
  }

  async expectLinkToEnInPartnersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInPartners), timeoutMs, soft);
  }

  async clickChangeCookiePreferences(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.changeCookiePreferences));
  }

  async expectChangeCookiePreferencesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.changeCookiePreferences), timeoutMs, soft);
  }

  async clickLinkToEnInLegalCandidatePrivacyPolicy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs, soft);
  }

  async clickInsightsEvents(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.insightsEvents));
  }

  async doubleClickInsightsEvents(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.insightsEvents));
  }

  async expectInsightsEventsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.insightsEvents), timeoutMs, soft);
  }

  async clickLinkToEnInInsights(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInInsights));
  }

  async expectLinkToEnInInsightsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInInsights), timeoutMs, soft);
  }

  async clickLinkToEnInNewsroom(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInNewsroom));
  }

  async expectLinkToEnInNewsroomVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInNewsroom), timeoutMs, soft);
  }

  async clickLinkToEnInEvents(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInEvents));
  }

  async expectLinkToEnInEventsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInEvents), timeoutMs, soft);
  }

  async clickLinkToEnInLivestream(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInLivestream));
  }

  async expectLinkToEnInLivestreamVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInLivestream), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsSpectrum(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSpectrum));
  }

  async expectLinkToEnInAboutUsSpectrumVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSpectrum), timeoutMs, soft);
  }

  async clickSupportButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.supportButton));
  }

  async doubleClickSupportButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.supportButton));
  }

  async expectSupportButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.supportButton), timeoutMs, soft);
  }

  async clickLinkToEnInSupportServiceRepair(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportServiceRepair));
  }

  async expectLinkToEnInSupportServiceRepairVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportServiceRepair), timeoutMs, soft);
  }

  async clickLinkToEnInSearch(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSearch));
  }

  async expectLinkToEnInSearchVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSearch), timeoutMs, soft);
  }

  async clickLinkToEnInSupportTools(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportTools));
  }

  async expectLinkToEnInSupportToolsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportTools), timeoutMs, soft);
  }

  async clickLinkToEnInShureAcademy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInShureAcademy));
  }

  async expectLinkToEnInShureAcademyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInShureAcademy), timeoutMs, soft);
  }

  async clickLinkToEnInSupportDownloadsSoftwareFirmwareArchive(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs, soft);
  }

  async clickLinkToEnInSupportWarranty(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportWarranty));
  }

  async expectLinkToEnInSupportWarrantyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportWarranty), timeoutMs, soft);
  }

  async clickLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsSecurity(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSecurity));
  }

  async expectLinkToEnInAboutUsSecurityVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSecurity), timeoutMs, soft);
  }

  async clickLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs, soft);
  }

  async clickLinkToEnInSupportLinkToEnInSupport(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportLinkToEnInSupport));
  }

  async expectLinkToEnInSupportLinkToEnInSupportVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwFacebookComShureinc(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async expectLinkToHttpsWwwFacebookComShureincVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs, soft);
  }

  async clickLinkToHttpsTwitterComShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsTwitterComShure));
  }

  async expectLinkToHttpsTwitterComShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsTwitterComShure), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwInstagramComShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwInstagramComShure));
  }

  async expectLinkToHttpsWwwInstagramComShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwInstagramComShure), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwLinkedinComCompanyShureIncorporated(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs, soft);
  }

  async clickLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwYoutubeComUserShureinc(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwTiktokComShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwTiktokComShure));
  }

  async expectLinkToHttpsWwwTiktokComShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwTiktokComShure), timeoutMs, soft);
  }

  async clickLinkToEnInLegalPrivacy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalPrivacy));
  }

  async expectLinkToEnInLegalPrivacyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalPrivacy), timeoutMs, soft);
  }

  async clickLinkToEnInLegalTermsAndConditionsOfWebsiteUse(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs, soft);
  }

  async clickLinkToEnInLegal(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInLegal));
  }

  async expectLinkToEnInLegalVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInLegal), timeoutMs, soft);
  }

  async clickLinkToEnInLegalImprint(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalImprint));
  }

  async expectLinkToEnInLegalImprintVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalImprint), timeoutMs, soft);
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
    await expectPageTitle(this.page, 'Content Creation Microphones - Shure India', timeoutMs);
  }

  /** Repeats once per item in a repeating list/feed (2 occurrences captured) — pass itemText (any distinguishing text from the specific item/row/post) to target the right one. Example item text seen while recording: "NEW MV6 Gen 2 USB Gaming Microphone Learn More", "MV7+ Podcast Microphone Learn More". */
  async clickProductColorButton(itemText: string): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...ContentCreationPage.L.productColorButton, scopeText: itemText }));
  }

  async doubleClickProductColorButton(itemText: string): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, { ...ContentCreationPage.L.productColorButton, scopeText: itemText }));
  }

  async expectProductColorButtonVisible(itemText: string, timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, { ...ContentCreationPage.L.productColorButton, scopeText: itemText }), timeoutMs, soft);
  }


  async longPressSkipToContent(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.skipToContent));
  }

  async expectSkipToContentHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.skipToContent), expected, timeoutMs);
  }

  async expectSkipToContentContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.skipToContent), substring, timeoutMs);
  }

  async expectSkipToContentValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.skipToContent), value, timeoutMs);
  }

  async expectSkipToContentEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.skipToContent), count, timeoutMs);
  }

  async scrollSkipToContentIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.skipToContent));
  }

  async longPressIndia(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.india));
  }

  async expectIndiaHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.india), timeoutMs);
  }

  async expectIndiaText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.india), expected, timeoutMs);
  }

  async expectIndiaContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.india), substring, timeoutMs);
  }

  async expectIndiaValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.india), value, timeoutMs);
  }

  async expectIndiaEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.india), timeoutMs);
  }

  async expectIndiaDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.india), timeoutMs);
  }

  async expectIndiaChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.india), timeoutMs);
  }

  async expectIndiaUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.india), timeoutMs);
  }

  async expectIndiaFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.india), timeoutMs);
  }

  async expectIndiaCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.india), count, timeoutMs);
  }

  async scrollIndiaIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.india));
  }

  async doubleClickLinkToEnInPartnerLocator(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInPartnerLocator));
  }

  async longPressLinkToEnInPartnerLocator(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInPartnerLocator));
  }

  async expectLinkToEnInPartnerLocatorHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInPartnerLocator), expected, timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInPartnerLocator), substring, timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInPartnerLocator), value, timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInPartnerLocator), count, timeoutMs);
  }

  async scrollLinkToEnInPartnerLocatorIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInPartnerLocator));
  }

  async doubleClickLinkToHttpsCloudShureCom(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsCloudShureCom));
  }

  async longPressLinkToHttpsCloudShureCom(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsCloudShureCom));
  }

  async expectLinkToHttpsCloudShureComHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToHttpsCloudShureCom), expected, timeoutMs);
  }

  async expectLinkToHttpsCloudShureComContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToHttpsCloudShureCom), substring, timeoutMs);
  }

  async expectLinkToHttpsCloudShureComValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToHttpsCloudShureCom), value, timeoutMs);
  }

  async expectLinkToHttpsCloudShureComEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToHttpsCloudShureCom), count, timeoutMs);
  }

  async scrollLinkToHttpsCloudShureComIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsCloudShureCom));
  }

  async doubleClickLinkToEnIn(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnIn));
  }

  async longPressLinkToEnIn(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnIn));
  }

  async expectLinkToEnInHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnIn), expected, timeoutMs);
  }

  async expectLinkToEnInContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnIn), substring, timeoutMs);
  }

  async expectLinkToEnInValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnIn), value, timeoutMs);
  }

  async expectLinkToEnInEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnIn), count, timeoutMs);
  }

  async scrollLinkToEnInIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnIn));
  }

  async longPressProducts(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.products));
  }

  async expectProductsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.products), timeoutMs);
  }

  async expectProductsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.products), expected, timeoutMs);
  }

  async expectProductsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.products), substring, timeoutMs);
  }

  async expectProductsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.products), value, timeoutMs);
  }

  async expectProductsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.products), timeoutMs);
  }

  async expectProductsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.products), timeoutMs);
  }

  async expectProductsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.products), timeoutMs);
  }

  async expectProductsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.products), timeoutMs);
  }

  async expectProductsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.products), timeoutMs);
  }

  async expectProductsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.products), count, timeoutMs);
  }

  async scrollProductsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.products));
  }

  async longPressDiscover(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.discover));
  }

  async expectDiscoverHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.discover), timeoutMs);
  }

  async expectDiscoverText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.discover), expected, timeoutMs);
  }

  async expectDiscoverContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.discover), substring, timeoutMs);
  }

  async expectDiscoverValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.discover), value, timeoutMs);
  }

  async expectDiscoverEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.discover), timeoutMs);
  }

  async expectDiscoverDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.discover), timeoutMs);
  }

  async expectDiscoverChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.discover), timeoutMs);
  }

  async expectDiscoverUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.discover), timeoutMs);
  }

  async expectDiscoverFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.discover), timeoutMs);
  }

  async expectDiscoverCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.discover), count, timeoutMs);
  }

  async scrollDiscoverIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.discover));
  }

  async longPressSupport(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.support));
  }

  async expectSupportHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.support), timeoutMs);
  }

  async expectSupportText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.support), expected, timeoutMs);
  }

  async expectSupportContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.support), substring, timeoutMs);
  }

  async expectSupportValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.support), value, timeoutMs);
  }

  async expectSupportEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.support), timeoutMs);
  }

  async expectSupportDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.support), timeoutMs);
  }

  async expectSupportChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.support), timeoutMs);
  }

  async expectSupportUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.support), timeoutMs);
  }

  async expectSupportFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.support), timeoutMs);
  }

  async expectSupportCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.support), count, timeoutMs);
  }

  async scrollSupportIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.support));
  }

  async typeTextSearch(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, ContentCreationPage.L.search), value);
  }

  async expectSearchHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.search), timeoutMs);
  }

  async expectSearchText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.search), expected, timeoutMs);
  }

  async expectSearchContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.search), substring, timeoutMs);
  }

  async expectSearchValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.search), value, timeoutMs);
  }

  async expectSearchEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.search), timeoutMs);
  }

  async expectSearchDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.search), timeoutMs);
  }

  async expectSearchChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.search), timeoutMs);
  }

  async expectSearchUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.search), timeoutMs);
  }

  async expectSearchFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.search), timeoutMs);
  }

  async expectSearchCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.search), count, timeoutMs);
  }

  async scrollSearchIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.search));
  }

  async doubleClickSearchIcon(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.searchIcon));
  }

  async longPressSearchIcon(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.searchIcon));
  }

  async expectSearchIconHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.searchIcon), expected, timeoutMs);
  }

  async expectSearchIconContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.searchIcon), substring, timeoutMs);
  }

  async expectSearchIconValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.searchIcon), value, timeoutMs);
  }

  async expectSearchIconEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.searchIcon), count, timeoutMs);
  }

  async scrollSearchIconIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.searchIcon));
  }

  async doubleClickLinkToEnInApplications(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplications));
  }

  async longPressLinkToEnInApplications(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplications));
  }

  async expectLinkToEnInApplicationsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInApplications), timeoutMs);
  }

  async expectLinkToEnInApplicationsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInApplications), expected, timeoutMs);
  }

  async expectLinkToEnInApplicationsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInApplications), substring, timeoutMs);
  }

  async expectLinkToEnInApplicationsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInApplications), value, timeoutMs);
  }

  async expectLinkToEnInApplicationsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInApplications), timeoutMs);
  }

  async expectLinkToEnInApplicationsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInApplications), timeoutMs);
  }

  async expectLinkToEnInApplicationsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInApplications), timeoutMs);
  }

  async expectLinkToEnInApplicationsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInApplications), timeoutMs);
  }

  async expectLinkToEnInApplicationsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInApplications), timeoutMs);
  }

  async expectLinkToEnInApplicationsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInApplications), count, timeoutMs);
  }

  async scrollLinkToEnInApplicationsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplications));
  }

  async longPressPlayPauseVideo(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.playPauseVideo));
  }

  async expectPlayPauseVideoHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.playPauseVideo), timeoutMs);
  }

  async expectPlayPauseVideoText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.playPauseVideo), expected, timeoutMs);
  }

  async expectPlayPauseVideoContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.playPauseVideo), substring, timeoutMs);
  }

  async expectPlayPauseVideoValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.playPauseVideo), value, timeoutMs);
  }

  async expectPlayPauseVideoEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.playPauseVideo), timeoutMs);
  }

  async expectPlayPauseVideoDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.playPauseVideo), timeoutMs);
  }

  async expectPlayPauseVideoChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.playPauseVideo), timeoutMs);
  }

  async expectPlayPauseVideoUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.playPauseVideo), timeoutMs);
  }

  async expectPlayPauseVideoFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.playPauseVideo), timeoutMs);
  }

  async expectPlayPauseVideoCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.playPauseVideo), count, timeoutMs);
  }

  async scrollPlayPauseVideoIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.playPauseVideo));
  }

  async clickContentCreationMicrophones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.contentCreationMicrophones));
  }

  async doubleClickContentCreationMicrophones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.contentCreationMicrophones));
  }

  async longPressContentCreationMicrophones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.contentCreationMicrophones));
  }

  async expectContentCreationMicrophonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.contentCreationMicrophones), timeoutMs);
  }

  async expectContentCreationMicrophonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.contentCreationMicrophones), expected, timeoutMs);
  }

  async expectContentCreationMicrophonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.contentCreationMicrophones), substring, timeoutMs);
  }

  async expectContentCreationMicrophonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.contentCreationMicrophones), value, timeoutMs);
  }

  async expectContentCreationMicrophonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.contentCreationMicrophones), timeoutMs);
  }

  async expectContentCreationMicrophonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.contentCreationMicrophones), timeoutMs);
  }

  async expectContentCreationMicrophonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.contentCreationMicrophones), timeoutMs);
  }

  async expectContentCreationMicrophonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.contentCreationMicrophones), timeoutMs);
  }

  async expectContentCreationMicrophonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.contentCreationMicrophones), timeoutMs);
  }

  async expectContentCreationMicrophonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.contentCreationMicrophones), count, timeoutMs);
  }

  async scrollContentCreationMicrophonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.contentCreationMicrophones));
  }

  async doubleClickLinkToEnInApplicationsPodcasting(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcasting));
  }

  async longPressLinkToEnInApplicationsPodcasting(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcasting));
  }

  async expectLinkToEnInApplicationsPodcastingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcasting), timeoutMs);
  }

  async expectLinkToEnInApplicationsPodcastingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcasting), expected, timeoutMs);
  }

  async expectLinkToEnInApplicationsPodcastingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcasting), substring, timeoutMs);
  }

  async expectLinkToEnInApplicationsPodcastingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcasting), value, timeoutMs);
  }

  async expectLinkToEnInApplicationsPodcastingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcasting), timeoutMs);
  }

  async expectLinkToEnInApplicationsPodcastingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcasting), timeoutMs);
  }

  async expectLinkToEnInApplicationsPodcastingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcasting), timeoutMs);
  }

  async expectLinkToEnInApplicationsPodcastingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcasting), timeoutMs);
  }

  async expectLinkToEnInApplicationsPodcastingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcasting), timeoutMs);
  }

  async expectLinkToEnInApplicationsPodcastingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcasting), count, timeoutMs);
  }

  async scrollLinkToEnInApplicationsPodcastingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcasting));
  }

  async doubleClickLinkToEnInApplicationsLiveStreaming(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreaming));
  }

  async longPressLinkToEnInApplicationsLiveStreaming(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreaming));
  }

  async expectLinkToEnInApplicationsLiveStreamingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreaming), timeoutMs);
  }

  async expectLinkToEnInApplicationsLiveStreamingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreaming), expected, timeoutMs);
  }

  async expectLinkToEnInApplicationsLiveStreamingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreaming), substring, timeoutMs);
  }

  async expectLinkToEnInApplicationsLiveStreamingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreaming), value, timeoutMs);
  }

  async expectLinkToEnInApplicationsLiveStreamingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreaming), timeoutMs);
  }

  async expectLinkToEnInApplicationsLiveStreamingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreaming), timeoutMs);
  }

  async expectLinkToEnInApplicationsLiveStreamingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreaming), timeoutMs);
  }

  async expectLinkToEnInApplicationsLiveStreamingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreaming), timeoutMs);
  }

  async expectLinkToEnInApplicationsLiveStreamingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreaming), timeoutMs);
  }

  async expectLinkToEnInApplicationsLiveStreamingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreaming), count, timeoutMs);
  }

  async scrollLinkToEnInApplicationsLiveStreamingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreaming));
  }

  async doubleClickLinkToEnInApplicationsPodcastingLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcastingLink));
  }

  async longPressLinkToEnInApplicationsPodcastingLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcastingLink));
  }

  async expectLinkToEnInApplicationsPodcastingLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcastingLink), timeoutMs);
  }

  async expectLinkToEnInApplicationsPodcastingLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcastingLink), expected, timeoutMs);
  }

  async expectLinkToEnInApplicationsPodcastingLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcastingLink), substring, timeoutMs);
  }

  async expectLinkToEnInApplicationsPodcastingLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcastingLink), value, timeoutMs);
  }

  async expectLinkToEnInApplicationsPodcastingLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcastingLink), timeoutMs);
  }

  async expectLinkToEnInApplicationsPodcastingLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcastingLink), timeoutMs);
  }

  async expectLinkToEnInApplicationsPodcastingLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcastingLink), timeoutMs);
  }

  async expectLinkToEnInApplicationsPodcastingLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcastingLink), timeoutMs);
  }

  async expectLinkToEnInApplicationsPodcastingLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcastingLink), timeoutMs);
  }

  async expectLinkToEnInApplicationsPodcastingLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcastingLink), count, timeoutMs);
  }

  async scrollLinkToEnInApplicationsPodcastingLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcastingLink));
  }

  async doubleClickSM7dBStillPodcasterSideHorizontalWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.sM7dBStillPodcasterSideHorizontalWebp));
  }

  async longPressSM7dBStillPodcasterSideHorizontalWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.sM7dBStillPodcasterSideHorizontalWebp));
  }

  async expectSM7dBStillPodcasterSideHorizontalWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.sM7dBStillPodcasterSideHorizontalWebp), timeoutMs);
  }

  async expectSM7dBStillPodcasterSideHorizontalWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.sM7dBStillPodcasterSideHorizontalWebp), expected, timeoutMs);
  }

  async expectSM7dBStillPodcasterSideHorizontalWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.sM7dBStillPodcasterSideHorizontalWebp), substring, timeoutMs);
  }

  async expectSM7dBStillPodcasterSideHorizontalWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.sM7dBStillPodcasterSideHorizontalWebp), value, timeoutMs);
  }

  async expectSM7dBStillPodcasterSideHorizontalWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.sM7dBStillPodcasterSideHorizontalWebp), timeoutMs);
  }

  async expectSM7dBStillPodcasterSideHorizontalWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.sM7dBStillPodcasterSideHorizontalWebp), timeoutMs);
  }

  async expectSM7dBStillPodcasterSideHorizontalWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.sM7dBStillPodcasterSideHorizontalWebp), timeoutMs);
  }

  async expectSM7dBStillPodcasterSideHorizontalWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.sM7dBStillPodcasterSideHorizontalWebp), timeoutMs);
  }

  async expectSM7dBStillPodcasterSideHorizontalWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.sM7dBStillPodcasterSideHorizontalWebp), timeoutMs);
  }

  async expectSM7dBStillPodcasterSideHorizontalWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.sM7dBStillPodcasterSideHorizontalWebp), count, timeoutMs);
  }

  async scrollSM7dBStillPodcasterSideHorizontalWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.sM7dBStillPodcasterSideHorizontalWebp));
  }

  async clickMakeYourPodcastSound(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.makeYourPodcastSound));
  }

  async doubleClickMakeYourPodcastSound(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.makeYourPodcastSound));
  }

  async longPressMakeYourPodcastSound(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.makeYourPodcastSound));
  }

  async expectMakeYourPodcastSoundHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.makeYourPodcastSound), timeoutMs);
  }

  async expectMakeYourPodcastSoundText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.makeYourPodcastSound), expected, timeoutMs);
  }

  async expectMakeYourPodcastSoundContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.makeYourPodcastSound), substring, timeoutMs);
  }

  async expectMakeYourPodcastSoundValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.makeYourPodcastSound), value, timeoutMs);
  }

  async expectMakeYourPodcastSoundEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.makeYourPodcastSound), timeoutMs);
  }

  async expectMakeYourPodcastSoundDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.makeYourPodcastSound), timeoutMs);
  }

  async expectMakeYourPodcastSoundChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.makeYourPodcastSound), timeoutMs);
  }

  async expectMakeYourPodcastSoundUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.makeYourPodcastSound), timeoutMs);
  }

  async expectMakeYourPodcastSoundFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.makeYourPodcastSound), timeoutMs);
  }

  async expectMakeYourPodcastSoundCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.makeYourPodcastSound), count, timeoutMs);
  }

  async scrollMakeYourPodcastSoundIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.makeYourPodcastSound));
  }

  async doubleClickLinkToEnInApplicationsPodcastingLinkToEnInApplicationsPo(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcastingLinkToEnInApplicationsPo));
  }

  async longPressLinkToEnInApplicationsPodcastingLinkToEnInApplicationsPo(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcastingLinkToEnInApplicationsPo));
  }

  async expectLinkToEnInApplicationsPodcastingLinkToEnInApplicationsPoHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcastingLinkToEnInApplicationsPo), timeoutMs);
  }

  async expectLinkToEnInApplicationsPodcastingLinkToEnInApplicationsPoText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcastingLinkToEnInApplicationsPo), expected, timeoutMs);
  }

  async expectLinkToEnInApplicationsPodcastingLinkToEnInApplicationsPoContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcastingLinkToEnInApplicationsPo), substring, timeoutMs);
  }

  async expectLinkToEnInApplicationsPodcastingLinkToEnInApplicationsPoValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcastingLinkToEnInApplicationsPo), value, timeoutMs);
  }

  async expectLinkToEnInApplicationsPodcastingLinkToEnInApplicationsPoEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcastingLinkToEnInApplicationsPo), timeoutMs);
  }

  async expectLinkToEnInApplicationsPodcastingLinkToEnInApplicationsPoDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcastingLinkToEnInApplicationsPo), timeoutMs);
  }

  async expectLinkToEnInApplicationsPodcastingLinkToEnInApplicationsPoChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcastingLinkToEnInApplicationsPo), timeoutMs);
  }

  async expectLinkToEnInApplicationsPodcastingLinkToEnInApplicationsPoUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcastingLinkToEnInApplicationsPo), timeoutMs);
  }

  async expectLinkToEnInApplicationsPodcastingLinkToEnInApplicationsPoFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcastingLinkToEnInApplicationsPo), timeoutMs);
  }

  async expectLinkToEnInApplicationsPodcastingLinkToEnInApplicationsPoCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcastingLinkToEnInApplicationsPo), count, timeoutMs);
  }

  async scrollLinkToEnInApplicationsPodcastingLinkToEnInApplicationsPoIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsPodcastingLinkToEnInApplicationsPo));
  }

  async doubleClickLinkToEnInApplicationsLiveStreamingLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreamingLink));
  }

  async longPressLinkToEnInApplicationsLiveStreamingLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreamingLink));
  }

  async expectLinkToEnInApplicationsLiveStreamingLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreamingLink), timeoutMs);
  }

  async expectLinkToEnInApplicationsLiveStreamingLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreamingLink), expected, timeoutMs);
  }

  async expectLinkToEnInApplicationsLiveStreamingLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreamingLink), substring, timeoutMs);
  }

  async expectLinkToEnInApplicationsLiveStreamingLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreamingLink), value, timeoutMs);
  }

  async expectLinkToEnInApplicationsLiveStreamingLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreamingLink), timeoutMs);
  }

  async expectLinkToEnInApplicationsLiveStreamingLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreamingLink), timeoutMs);
  }

  async expectLinkToEnInApplicationsLiveStreamingLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreamingLink), timeoutMs);
  }

  async expectLinkToEnInApplicationsLiveStreamingLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreamingLink), timeoutMs);
  }

  async expectLinkToEnInApplicationsLiveStreamingLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreamingLink), timeoutMs);
  }

  async expectLinkToEnInApplicationsLiveStreamingLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreamingLink), count, timeoutMs);
  }

  async scrollLinkToEnInApplicationsLiveStreamingLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreamingLink));
  }

  async doubleClickMV6StreamerSRH840ALucyMediumHorizontal03Webp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.mV6StreamerSRH840ALucyMediumHorizontal03Webp));
  }

  async longPressMV6StreamerSRH840ALucyMediumHorizontal03Webp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.mV6StreamerSRH840ALucyMediumHorizontal03Webp));
  }

  async expectMV6StreamerSRH840ALucyMediumHorizontal03WebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.mV6StreamerSRH840ALucyMediumHorizontal03Webp), timeoutMs);
  }

  async expectMV6StreamerSRH840ALucyMediumHorizontal03WebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.mV6StreamerSRH840ALucyMediumHorizontal03Webp), expected, timeoutMs);
  }

  async expectMV6StreamerSRH840ALucyMediumHorizontal03WebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.mV6StreamerSRH840ALucyMediumHorizontal03Webp), substring, timeoutMs);
  }

  async expectMV6StreamerSRH840ALucyMediumHorizontal03WebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.mV6StreamerSRH840ALucyMediumHorizontal03Webp), value, timeoutMs);
  }

  async expectMV6StreamerSRH840ALucyMediumHorizontal03WebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.mV6StreamerSRH840ALucyMediumHorizontal03Webp), timeoutMs);
  }

  async expectMV6StreamerSRH840ALucyMediumHorizontal03WebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.mV6StreamerSRH840ALucyMediumHorizontal03Webp), timeoutMs);
  }

  async expectMV6StreamerSRH840ALucyMediumHorizontal03WebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.mV6StreamerSRH840ALucyMediumHorizontal03Webp), timeoutMs);
  }

  async expectMV6StreamerSRH840ALucyMediumHorizontal03WebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.mV6StreamerSRH840ALucyMediumHorizontal03Webp), timeoutMs);
  }

  async expectMV6StreamerSRH840ALucyMediumHorizontal03WebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.mV6StreamerSRH840ALucyMediumHorizontal03Webp), timeoutMs);
  }

  async expectMV6StreamerSRH840ALucyMediumHorizontal03WebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.mV6StreamerSRH840ALucyMediumHorizontal03Webp), count, timeoutMs);
  }

  async scrollMV6StreamerSRH840ALucyMediumHorizontal03WebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.mV6StreamerSRH840ALucyMediumHorizontal03Webp));
  }

  async clickStreamYourTrueColors(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.streamYourTrueColors));
  }

  async doubleClickStreamYourTrueColors(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.streamYourTrueColors));
  }

  async longPressStreamYourTrueColors(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.streamYourTrueColors));
  }

  async expectStreamYourTrueColorsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.streamYourTrueColors), timeoutMs);
  }

  async expectStreamYourTrueColorsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.streamYourTrueColors), expected, timeoutMs);
  }

  async expectStreamYourTrueColorsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.streamYourTrueColors), substring, timeoutMs);
  }

  async expectStreamYourTrueColorsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.streamYourTrueColors), value, timeoutMs);
  }

  async expectStreamYourTrueColorsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.streamYourTrueColors), timeoutMs);
  }

  async expectStreamYourTrueColorsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.streamYourTrueColors), timeoutMs);
  }

  async expectStreamYourTrueColorsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.streamYourTrueColors), timeoutMs);
  }

  async expectStreamYourTrueColorsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.streamYourTrueColors), timeoutMs);
  }

  async expectStreamYourTrueColorsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.streamYourTrueColors), timeoutMs);
  }

  async expectStreamYourTrueColorsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.streamYourTrueColors), count, timeoutMs);
  }

  async scrollStreamYourTrueColorsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.streamYourTrueColors));
  }

  async doubleClickLinkToEnInApplicationsLiveStreamingLinkToEnInApplicationsLi(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreamingLinkToEnInApplicationsLi));
  }

  async longPressLinkToEnInApplicationsLiveStreamingLinkToEnInApplicationsLi(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreamingLinkToEnInApplicationsLi));
  }

  async expectLinkToEnInApplicationsLiveStreamingLinkToEnInApplicationsLiHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreamingLinkToEnInApplicationsLi), timeoutMs);
  }

  async expectLinkToEnInApplicationsLiveStreamingLinkToEnInApplicationsLiText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreamingLinkToEnInApplicationsLi), expected, timeoutMs);
  }

  async expectLinkToEnInApplicationsLiveStreamingLinkToEnInApplicationsLiContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreamingLinkToEnInApplicationsLi), substring, timeoutMs);
  }

  async expectLinkToEnInApplicationsLiveStreamingLinkToEnInApplicationsLiValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreamingLinkToEnInApplicationsLi), value, timeoutMs);
  }

  async expectLinkToEnInApplicationsLiveStreamingLinkToEnInApplicationsLiEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreamingLinkToEnInApplicationsLi), timeoutMs);
  }

  async expectLinkToEnInApplicationsLiveStreamingLinkToEnInApplicationsLiDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreamingLinkToEnInApplicationsLi), timeoutMs);
  }

  async expectLinkToEnInApplicationsLiveStreamingLinkToEnInApplicationsLiChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreamingLinkToEnInApplicationsLi), timeoutMs);
  }

  async expectLinkToEnInApplicationsLiveStreamingLinkToEnInApplicationsLiUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreamingLinkToEnInApplicationsLi), timeoutMs);
  }

  async expectLinkToEnInApplicationsLiveStreamingLinkToEnInApplicationsLiFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreamingLinkToEnInApplicationsLi), timeoutMs);
  }

  async expectLinkToEnInApplicationsLiveStreamingLinkToEnInApplicationsLiCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreamingLinkToEnInApplicationsLi), count, timeoutMs);
  }

  async scrollLinkToEnInApplicationsLiveStreamingLinkToEnInApplicationsLiIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsLiveStreamingLinkToEnInApplicationsLi));
  }

  async doubleClickLinkToEnInApplicationsVideography(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsVideography));
  }

  async longPressLinkToEnInApplicationsVideography(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsVideography));
  }

  async expectLinkToEnInApplicationsVideographyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsVideography), timeoutMs);
  }

  async expectLinkToEnInApplicationsVideographyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsVideography), expected, timeoutMs);
  }

  async expectLinkToEnInApplicationsVideographyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsVideography), substring, timeoutMs);
  }

  async expectLinkToEnInApplicationsVideographyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsVideography), value, timeoutMs);
  }

  async expectLinkToEnInApplicationsVideographyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsVideography), timeoutMs);
  }

  async expectLinkToEnInApplicationsVideographyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsVideography), timeoutMs);
  }

  async expectLinkToEnInApplicationsVideographyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsVideography), timeoutMs);
  }

  async expectLinkToEnInApplicationsVideographyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsVideography), timeoutMs);
  }

  async expectLinkToEnInApplicationsVideographyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsVideography), timeoutMs);
  }

  async expectLinkToEnInApplicationsVideographyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsVideography), count, timeoutMs);
  }

  async scrollLinkToEnInApplicationsVideographyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInApplicationsVideography));
  }

  async doubleClickMoveMicTwoReceiverKitWithCameraWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.moveMicTwoReceiverKitWithCameraWebp));
  }

  async longPressMoveMicTwoReceiverKitWithCameraWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.moveMicTwoReceiverKitWithCameraWebp));
  }

  async expectMoveMicTwoReceiverKitWithCameraWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.moveMicTwoReceiverKitWithCameraWebp), timeoutMs);
  }

  async expectMoveMicTwoReceiverKitWithCameraWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.moveMicTwoReceiverKitWithCameraWebp), expected, timeoutMs);
  }

  async expectMoveMicTwoReceiverKitWithCameraWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.moveMicTwoReceiverKitWithCameraWebp), substring, timeoutMs);
  }

  async expectMoveMicTwoReceiverKitWithCameraWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.moveMicTwoReceiverKitWithCameraWebp), value, timeoutMs);
  }

  async expectMoveMicTwoReceiverKitWithCameraWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.moveMicTwoReceiverKitWithCameraWebp), timeoutMs);
  }

  async expectMoveMicTwoReceiverKitWithCameraWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.moveMicTwoReceiverKitWithCameraWebp), timeoutMs);
  }

  async expectMoveMicTwoReceiverKitWithCameraWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.moveMicTwoReceiverKitWithCameraWebp), timeoutMs);
  }

  async expectMoveMicTwoReceiverKitWithCameraWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.moveMicTwoReceiverKitWithCameraWebp), timeoutMs);
  }

  async expectMoveMicTwoReceiverKitWithCameraWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.moveMicTwoReceiverKitWithCameraWebp), timeoutMs);
  }

  async expectMoveMicTwoReceiverKitWithCameraWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.moveMicTwoReceiverKitWithCameraWebp), count, timeoutMs);
  }

  async scrollMoveMicTwoReceiverKitWithCameraWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.moveMicTwoReceiverKitWithCameraWebp));
  }

  async clickMakeYourVideoSound(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.makeYourVideoSound));
  }

  async doubleClickMakeYourVideoSound(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.makeYourVideoSound));
  }

  async longPressMakeYourVideoSound(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.makeYourVideoSound));
  }

  async expectMakeYourVideoSoundHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.makeYourVideoSound), timeoutMs);
  }

  async expectMakeYourVideoSoundText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.makeYourVideoSound), expected, timeoutMs);
  }

  async expectMakeYourVideoSoundContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.makeYourVideoSound), substring, timeoutMs);
  }

  async expectMakeYourVideoSoundValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.makeYourVideoSound), value, timeoutMs);
  }

  async expectMakeYourVideoSoundEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.makeYourVideoSound), timeoutMs);
  }

  async expectMakeYourVideoSoundDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.makeYourVideoSound), timeoutMs);
  }

  async expectMakeYourVideoSoundChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.makeYourVideoSound), timeoutMs);
  }

  async expectMakeYourVideoSoundUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.makeYourVideoSound), timeoutMs);
  }

  async expectMakeYourVideoSoundFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.makeYourVideoSound), timeoutMs);
  }

  async expectMakeYourVideoSoundCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.makeYourVideoSound), count, timeoutMs);
  }

  async scrollMakeYourVideoSoundIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.makeYourVideoSound));
  }

  async doubleClickVisitVideography(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.visitVideography));
  }

  async longPressVisitVideography(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.visitVideography));
  }

  async expectVisitVideographyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.visitVideography), timeoutMs);
  }

  async expectVisitVideographyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.visitVideography), expected, timeoutMs);
  }

  async expectVisitVideographyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.visitVideography), substring, timeoutMs);
  }

  async expectVisitVideographyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.visitVideography), value, timeoutMs);
  }

  async expectVisitVideographyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.visitVideography), timeoutMs);
  }

  async expectVisitVideographyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.visitVideography), timeoutMs);
  }

  async expectVisitVideographyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.visitVideography), timeoutMs);
  }

  async expectVisitVideographyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.visitVideography), timeoutMs);
  }

  async expectVisitVideographyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.visitVideography), timeoutMs);
  }

  async expectVisitVideographyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.visitVideography), count, timeoutMs);
  }

  async scrollVisitVideographyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.visitVideography));
  }

  async clickRecommendedProducts(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.recommendedProducts));
  }

  async doubleClickRecommendedProducts(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.recommendedProducts));
  }

  async longPressRecommendedProducts(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.recommendedProducts));
  }

  async expectRecommendedProductsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.recommendedProducts), timeoutMs);
  }

  async expectRecommendedProductsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.recommendedProducts), expected, timeoutMs);
  }

  async expectRecommendedProductsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.recommendedProducts), substring, timeoutMs);
  }

  async expectRecommendedProductsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.recommendedProducts), value, timeoutMs);
  }

  async expectRecommendedProductsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.recommendedProducts), timeoutMs);
  }

  async expectRecommendedProductsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.recommendedProducts), timeoutMs);
  }

  async expectRecommendedProductsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.recommendedProducts), timeoutMs);
  }

  async expectRecommendedProductsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.recommendedProducts), timeoutMs);
  }

  async expectRecommendedProductsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.recommendedProducts), timeoutMs);
  }

  async expectRecommendedProductsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.recommendedProducts), count, timeoutMs);
  }

  async scrollRecommendedProductsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.recommendedProducts));
  }

  async doubleClickNewMV360SpatialAudio(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.newMV360SpatialAudio));
  }

  async longPressNewMV360SpatialAudio(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.newMV360SpatialAudio));
  }

  async expectNewMV360SpatialAudioHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.newMV360SpatialAudio), timeoutMs);
  }

  async expectNewMV360SpatialAudioText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.newMV360SpatialAudio), expected, timeoutMs);
  }

  async expectNewMV360SpatialAudioContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.newMV360SpatialAudio), substring, timeoutMs);
  }

  async expectNewMV360SpatialAudioValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.newMV360SpatialAudio), value, timeoutMs);
  }

  async expectNewMV360SpatialAudioEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.newMV360SpatialAudio), timeoutMs);
  }

  async expectNewMV360SpatialAudioDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.newMV360SpatialAudio), timeoutMs);
  }

  async expectNewMV360SpatialAudioChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.newMV360SpatialAudio), timeoutMs);
  }

  async expectNewMV360SpatialAudioUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.newMV360SpatialAudio), timeoutMs);
  }

  async expectNewMV360SpatialAudioFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.newMV360SpatialAudio), timeoutMs);
  }

  async expectNewMV360SpatialAudioCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.newMV360SpatialAudio), count, timeoutMs);
  }

  async scrollNewMV360SpatialAudioIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.newMV360SpatialAudio));
  }

  async doubleClickNewMV88UsbCStereo(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.newMV88UsbCStereo));
  }

  async longPressNewMV88UsbCStereo(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.newMV88UsbCStereo));
  }

  async expectNewMV88UsbCStereoHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.newMV88UsbCStereo), timeoutMs);
  }

  async expectNewMV88UsbCStereoText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.newMV88UsbCStereo), expected, timeoutMs);
  }

  async expectNewMV88UsbCStereoContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.newMV88UsbCStereo), substring, timeoutMs);
  }

  async expectNewMV88UsbCStereoValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.newMV88UsbCStereo), value, timeoutMs);
  }

  async expectNewMV88UsbCStereoEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.newMV88UsbCStereo), timeoutMs);
  }

  async expectNewMV88UsbCStereoDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.newMV88UsbCStereo), timeoutMs);
  }

  async expectNewMV88UsbCStereoChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.newMV88UsbCStereo), timeoutMs);
  }

  async expectNewMV88UsbCStereoUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.newMV88UsbCStereo), timeoutMs);
  }

  async expectNewMV88UsbCStereoFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.newMV88UsbCStereo), timeoutMs);
  }

  async expectNewMV88UsbCStereoCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.newMV88UsbCStereo), count, timeoutMs);
  }

  async scrollNewMV88UsbCStereoIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.newMV88UsbCStereo));
  }

  async doubleClickMV7iSmartMicrophone(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.mV7iSmartMicrophone));
  }

  async longPressMV7iSmartMicrophone(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.mV7iSmartMicrophone));
  }

  async expectMV7iSmartMicrophoneHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.mV7iSmartMicrophone), timeoutMs);
  }

  async expectMV7iSmartMicrophoneText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.mV7iSmartMicrophone), expected, timeoutMs);
  }

  async expectMV7iSmartMicrophoneContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.mV7iSmartMicrophone), substring, timeoutMs);
  }

  async expectMV7iSmartMicrophoneValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.mV7iSmartMicrophone), value, timeoutMs);
  }

  async expectMV7iSmartMicrophoneEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.mV7iSmartMicrophone), timeoutMs);
  }

  async expectMV7iSmartMicrophoneDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.mV7iSmartMicrophone), timeoutMs);
  }

  async expectMV7iSmartMicrophoneChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.mV7iSmartMicrophone), timeoutMs);
  }

  async expectMV7iSmartMicrophoneUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.mV7iSmartMicrophone), timeoutMs);
  }

  async expectMV7iSmartMicrophoneFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.mV7iSmartMicrophone), timeoutMs);
  }

  async expectMV7iSmartMicrophoneCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.mV7iSmartMicrophone), count, timeoutMs);
  }

  async scrollMV7iSmartMicrophoneIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.mV7iSmartMicrophone));
  }

  async doubleClickNewMV6Gen2(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.newMV6Gen2));
  }

  async longPressNewMV6Gen2(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.newMV6Gen2));
  }

  async expectNewMV6Gen2Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.newMV6Gen2), timeoutMs);
  }

  async expectNewMV6Gen2Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.newMV6Gen2), expected, timeoutMs);
  }

  async expectNewMV6Gen2ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.newMV6Gen2), substring, timeoutMs);
  }

  async expectNewMV6Gen2Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.newMV6Gen2), value, timeoutMs);
  }

  async expectNewMV6Gen2Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.newMV6Gen2), timeoutMs);
  }

  async expectNewMV6Gen2Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.newMV6Gen2), timeoutMs);
  }

  async expectNewMV6Gen2Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.newMV6Gen2), timeoutMs);
  }

  async expectNewMV6Gen2Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.newMV6Gen2), timeoutMs);
  }

  async expectNewMV6Gen2Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.newMV6Gen2), timeoutMs);
  }

  async expectNewMV6Gen2Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.newMV6Gen2), count, timeoutMs);
  }

  async scrollNewMV6Gen2IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.newMV6Gen2));
  }

  async doubleClickMoveMic88WirelessVideo(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.moveMic88WirelessVideo));
  }

  async longPressMoveMic88WirelessVideo(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.moveMic88WirelessVideo));
  }

  async expectMoveMic88WirelessVideoHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.moveMic88WirelessVideo), timeoutMs);
  }

  async expectMoveMic88WirelessVideoText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.moveMic88WirelessVideo), expected, timeoutMs);
  }

  async expectMoveMic88WirelessVideoContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.moveMic88WirelessVideo), substring, timeoutMs);
  }

  async expectMoveMic88WirelessVideoValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.moveMic88WirelessVideo), value, timeoutMs);
  }

  async expectMoveMic88WirelessVideoEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.moveMic88WirelessVideo), timeoutMs);
  }

  async expectMoveMic88WirelessVideoDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.moveMic88WirelessVideo), timeoutMs);
  }

  async expectMoveMic88WirelessVideoChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.moveMic88WirelessVideo), timeoutMs);
  }

  async expectMoveMic88WirelessVideoUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.moveMic88WirelessVideo), timeoutMs);
  }

  async expectMoveMic88WirelessVideoFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.moveMic88WirelessVideo), timeoutMs);
  }

  async expectMoveMic88WirelessVideoCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.moveMic88WirelessVideo), count, timeoutMs);
  }

  async scrollMoveMic88WirelessVideoIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.moveMic88WirelessVideo));
  }

  async doubleClickMV7PodcastMicrophoneLearn(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.mV7PodcastMicrophoneLearn));
  }

  async longPressMV7PodcastMicrophoneLearn(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.mV7PodcastMicrophoneLearn));
  }

  async expectMV7PodcastMicrophoneLearnHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.mV7PodcastMicrophoneLearn), timeoutMs);
  }

  async expectMV7PodcastMicrophoneLearnText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.mV7PodcastMicrophoneLearn), expected, timeoutMs);
  }

  async expectMV7PodcastMicrophoneLearnContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.mV7PodcastMicrophoneLearn), substring, timeoutMs);
  }

  async expectMV7PodcastMicrophoneLearnValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.mV7PodcastMicrophoneLearn), value, timeoutMs);
  }

  async expectMV7PodcastMicrophoneLearnEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.mV7PodcastMicrophoneLearn), timeoutMs);
  }

  async expectMV7PodcastMicrophoneLearnDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.mV7PodcastMicrophoneLearn), timeoutMs);
  }

  async expectMV7PodcastMicrophoneLearnChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.mV7PodcastMicrophoneLearn), timeoutMs);
  }

  async expectMV7PodcastMicrophoneLearnUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.mV7PodcastMicrophoneLearn), timeoutMs);
  }

  async expectMV7PodcastMicrophoneLearnFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.mV7PodcastMicrophoneLearn), timeoutMs);
  }

  async expectMV7PodcastMicrophoneLearnCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.mV7PodcastMicrophoneLearn), count, timeoutMs);
  }

  async scrollMV7PodcastMicrophoneLearnIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.mV7PodcastMicrophoneLearn));
  }

  async doubleClickSM7dBDynamicVocalMicrophone(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.sM7dBDynamicVocalMicrophone));
  }

  async longPressSM7dBDynamicVocalMicrophone(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.sM7dBDynamicVocalMicrophone));
  }

  async expectSM7dBDynamicVocalMicrophoneHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.sM7dBDynamicVocalMicrophone), timeoutMs);
  }

  async expectSM7dBDynamicVocalMicrophoneText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.sM7dBDynamicVocalMicrophone), expected, timeoutMs);
  }

  async expectSM7dBDynamicVocalMicrophoneContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.sM7dBDynamicVocalMicrophone), substring, timeoutMs);
  }

  async expectSM7dBDynamicVocalMicrophoneValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.sM7dBDynamicVocalMicrophone), value, timeoutMs);
  }

  async expectSM7dBDynamicVocalMicrophoneEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.sM7dBDynamicVocalMicrophone), timeoutMs);
  }

  async expectSM7dBDynamicVocalMicrophoneDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.sM7dBDynamicVocalMicrophone), timeoutMs);
  }

  async expectSM7dBDynamicVocalMicrophoneChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.sM7dBDynamicVocalMicrophone), timeoutMs);
  }

  async expectSM7dBDynamicVocalMicrophoneUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.sM7dBDynamicVocalMicrophone), timeoutMs);
  }

  async expectSM7dBDynamicVocalMicrophoneFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.sM7dBDynamicVocalMicrophone), timeoutMs);
  }

  async expectSM7dBDynamicVocalMicrophoneCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.sM7dBDynamicVocalMicrophone), count, timeoutMs);
  }

  async scrollSM7dBDynamicVocalMicrophoneIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.sM7dBDynamicVocalMicrophone));
  }

  async doubleClickMoveMicTwoTwoChannelWireless(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.moveMicTwoTwoChannelWireless));
  }

  async longPressMoveMicTwoTwoChannelWireless(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.moveMicTwoTwoChannelWireless));
  }

  async expectMoveMicTwoTwoChannelWirelessHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.moveMicTwoTwoChannelWireless), timeoutMs);
  }

  async expectMoveMicTwoTwoChannelWirelessText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.moveMicTwoTwoChannelWireless), expected, timeoutMs);
  }

  async expectMoveMicTwoTwoChannelWirelessContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.moveMicTwoTwoChannelWireless), substring, timeoutMs);
  }

  async expectMoveMicTwoTwoChannelWirelessValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.moveMicTwoTwoChannelWireless), value, timeoutMs);
  }

  async expectMoveMicTwoTwoChannelWirelessEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.moveMicTwoTwoChannelWireless), timeoutMs);
  }

  async expectMoveMicTwoTwoChannelWirelessDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.moveMicTwoTwoChannelWireless), timeoutMs);
  }

  async expectMoveMicTwoTwoChannelWirelessChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.moveMicTwoTwoChannelWireless), timeoutMs);
  }

  async expectMoveMicTwoTwoChannelWirelessUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.moveMicTwoTwoChannelWireless), timeoutMs);
  }

  async expectMoveMicTwoTwoChannelWirelessFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.moveMicTwoTwoChannelWireless), timeoutMs);
  }

  async expectMoveMicTwoTwoChannelWirelessCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.moveMicTwoTwoChannelWireless), count, timeoutMs);
  }

  async scrollMoveMicTwoTwoChannelWirelessIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.moveMicTwoTwoChannelWireless));
  }

  async doubleClickBestSellersSM7BVocal(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.bestSellersSM7BVocal));
  }

  async longPressBestSellersSM7BVocal(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.bestSellersSM7BVocal));
  }

  async expectBestSellersSM7BVocalHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.bestSellersSM7BVocal), timeoutMs);
  }

  async expectBestSellersSM7BVocalText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.bestSellersSM7BVocal), expected, timeoutMs);
  }

  async expectBestSellersSM7BVocalContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.bestSellersSM7BVocal), substring, timeoutMs);
  }

  async expectBestSellersSM7BVocalValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.bestSellersSM7BVocal), value, timeoutMs);
  }

  async expectBestSellersSM7BVocalEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.bestSellersSM7BVocal), timeoutMs);
  }

  async expectBestSellersSM7BVocalDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.bestSellersSM7BVocal), timeoutMs);
  }

  async expectBestSellersSM7BVocalChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.bestSellersSM7BVocal), timeoutMs);
  }

  async expectBestSellersSM7BVocalUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.bestSellersSM7BVocal), timeoutMs);
  }

  async expectBestSellersSM7BVocalFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.bestSellersSM7BVocal), timeoutMs);
  }

  async expectBestSellersSM7BVocalCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.bestSellersSM7BVocal), count, timeoutMs);
  }

  async scrollBestSellersSM7BVocalIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.bestSellersSM7BVocal));
  }

  async doubleClickNewMVX2UGen2(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.newMVX2UGen2));
  }

  async longPressNewMVX2UGen2(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.newMVX2UGen2));
  }

  async expectNewMVX2UGen2Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.newMVX2UGen2), timeoutMs);
  }

  async expectNewMVX2UGen2Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.newMVX2UGen2), expected, timeoutMs);
  }

  async expectNewMVX2UGen2ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.newMVX2UGen2), substring, timeoutMs);
  }

  async expectNewMVX2UGen2Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.newMVX2UGen2), value, timeoutMs);
  }

  async expectNewMVX2UGen2Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.newMVX2UGen2), timeoutMs);
  }

  async expectNewMVX2UGen2Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.newMVX2UGen2), timeoutMs);
  }

  async expectNewMVX2UGen2Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.newMVX2UGen2), timeoutMs);
  }

  async expectNewMVX2UGen2Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.newMVX2UGen2), timeoutMs);
  }

  async expectNewMVX2UGen2Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.newMVX2UGen2), timeoutMs);
  }

  async expectNewMVX2UGen2Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.newMVX2UGen2), count, timeoutMs);
  }

  async scrollNewMVX2UGen2IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.newMVX2UGen2));
  }

  async longPressPreviousSlide(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.previousSlide));
  }

  async expectPreviousSlideHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.previousSlide), expected, timeoutMs);
  }

  async expectPreviousSlideContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.previousSlide), substring, timeoutMs);
  }

  async expectPreviousSlideValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.previousSlide), value, timeoutMs);
  }

  async expectPreviousSlideEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.previousSlide), count, timeoutMs);
  }

  async scrollPreviousSlideIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.previousSlide));
  }

  async longPressNextSlide(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.nextSlide));
  }

  async expectNextSlideHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.nextSlide), expected, timeoutMs);
  }

  async expectNextSlideContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.nextSlide), substring, timeoutMs);
  }

  async expectNextSlideValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.nextSlide), value, timeoutMs);
  }

  async expectNextSlideEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.nextSlide), count, timeoutMs);
  }

  async scrollNextSlideIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.nextSlide));
  }

  async clickFurtherReading(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.furtherReading));
  }

  async doubleClickFurtherReading(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.furtherReading));
  }

  async longPressFurtherReading(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.furtherReading));
  }

  async expectFurtherReadingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.furtherReading), timeoutMs);
  }

  async expectFurtherReadingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.furtherReading), expected, timeoutMs);
  }

  async expectFurtherReadingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.furtherReading), substring, timeoutMs);
  }

  async expectFurtherReadingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.furtherReading), value, timeoutMs);
  }

  async expectFurtherReadingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.furtherReading), timeoutMs);
  }

  async expectFurtherReadingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.furtherReading), timeoutMs);
  }

  async expectFurtherReadingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.furtherReading), timeoutMs);
  }

  async expectFurtherReadingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.furtherReading), timeoutMs);
  }

  async expectFurtherReadingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.furtherReading), timeoutMs);
  }

  async expectFurtherReadingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.furtherReading), count, timeoutMs);
  }

  async scrollFurtherReadingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.furtherReading));
  }

  async doubleClickLinkToEnInInsightsSm7bOrSm7dbWhichMicrophoneIsRightForYou(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsSm7bOrSm7dbWhichMicrophoneIsRightForYou));
  }

  async longPressLinkToEnInInsightsSm7bOrSm7dbWhichMicrophoneIsRightForYou(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsSm7bOrSm7dbWhichMicrophoneIsRightForYou));
  }

  async expectLinkToEnInInsightsSm7bOrSm7dbWhichMicrophoneIsRightForYouHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsSm7bOrSm7dbWhichMicrophoneIsRightForYou), timeoutMs);
  }

  async expectLinkToEnInInsightsSm7bOrSm7dbWhichMicrophoneIsRightForYouText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsSm7bOrSm7dbWhichMicrophoneIsRightForYou), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsSm7bOrSm7dbWhichMicrophoneIsRightForYouContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsSm7bOrSm7dbWhichMicrophoneIsRightForYou), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsSm7bOrSm7dbWhichMicrophoneIsRightForYouValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsSm7bOrSm7dbWhichMicrophoneIsRightForYou), value, timeoutMs);
  }

  async expectLinkToEnInInsightsSm7bOrSm7dbWhichMicrophoneIsRightForYouEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsSm7bOrSm7dbWhichMicrophoneIsRightForYou), timeoutMs);
  }

  async expectLinkToEnInInsightsSm7bOrSm7dbWhichMicrophoneIsRightForYouDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsSm7bOrSm7dbWhichMicrophoneIsRightForYou), timeoutMs);
  }

  async expectLinkToEnInInsightsSm7bOrSm7dbWhichMicrophoneIsRightForYouChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsSm7bOrSm7dbWhichMicrophoneIsRightForYou), timeoutMs);
  }

  async expectLinkToEnInInsightsSm7bOrSm7dbWhichMicrophoneIsRightForYouUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsSm7bOrSm7dbWhichMicrophoneIsRightForYou), timeoutMs);
  }

  async expectLinkToEnInInsightsSm7bOrSm7dbWhichMicrophoneIsRightForYouFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsSm7bOrSm7dbWhichMicrophoneIsRightForYou), timeoutMs);
  }

  async expectLinkToEnInInsightsSm7bOrSm7dbWhichMicrophoneIsRightForYouCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsSm7bOrSm7dbWhichMicrophoneIsRightForYou), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsSm7bOrSm7dbWhichMicrophoneIsRightForYouIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsSm7bOrSm7dbWhichMicrophoneIsRightForYou));
  }

  async doubleClickSm7bOrSm7dbWhichMicrophoneIsRightForYouHeaderWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.sm7bOrSm7dbWhichMicrophoneIsRightForYouHeaderWebp));
  }

  async longPressSm7bOrSm7dbWhichMicrophoneIsRightForYouHeaderWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.sm7bOrSm7dbWhichMicrophoneIsRightForYouHeaderWebp));
  }

  async expectSm7bOrSm7dbWhichMicrophoneIsRightForYouHeaderWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.sm7bOrSm7dbWhichMicrophoneIsRightForYouHeaderWebp), timeoutMs);
  }

  async expectSm7bOrSm7dbWhichMicrophoneIsRightForYouHeaderWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.sm7bOrSm7dbWhichMicrophoneIsRightForYouHeaderWebp), expected, timeoutMs);
  }

  async expectSm7bOrSm7dbWhichMicrophoneIsRightForYouHeaderWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.sm7bOrSm7dbWhichMicrophoneIsRightForYouHeaderWebp), substring, timeoutMs);
  }

  async expectSm7bOrSm7dbWhichMicrophoneIsRightForYouHeaderWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.sm7bOrSm7dbWhichMicrophoneIsRightForYouHeaderWebp), value, timeoutMs);
  }

  async expectSm7bOrSm7dbWhichMicrophoneIsRightForYouHeaderWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.sm7bOrSm7dbWhichMicrophoneIsRightForYouHeaderWebp), timeoutMs);
  }

  async expectSm7bOrSm7dbWhichMicrophoneIsRightForYouHeaderWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.sm7bOrSm7dbWhichMicrophoneIsRightForYouHeaderWebp), timeoutMs);
  }

  async expectSm7bOrSm7dbWhichMicrophoneIsRightForYouHeaderWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.sm7bOrSm7dbWhichMicrophoneIsRightForYouHeaderWebp), timeoutMs);
  }

  async expectSm7bOrSm7dbWhichMicrophoneIsRightForYouHeaderWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.sm7bOrSm7dbWhichMicrophoneIsRightForYouHeaderWebp), timeoutMs);
  }

  async expectSm7bOrSm7dbWhichMicrophoneIsRightForYouHeaderWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.sm7bOrSm7dbWhichMicrophoneIsRightForYouHeaderWebp), timeoutMs);
  }

  async expectSm7bOrSm7dbWhichMicrophoneIsRightForYouHeaderWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.sm7bOrSm7dbWhichMicrophoneIsRightForYouHeaderWebp), count, timeoutMs);
  }

  async scrollSm7bOrSm7dbWhichMicrophoneIsRightForYouHeaderWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.sm7bOrSm7dbWhichMicrophoneIsRightForYouHeaderWebp));
  }

  async clickSM7BOrSM7DBWhich(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.sM7BOrSM7DBWhich));
  }

  async doubleClickSM7BOrSM7DBWhich(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.sM7BOrSM7DBWhich));
  }

  async longPressSM7BOrSM7DBWhich(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.sM7BOrSM7DBWhich));
  }

  async expectSM7BOrSM7DBWhichHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.sM7BOrSM7DBWhich), timeoutMs);
  }

  async expectSM7BOrSM7DBWhichText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.sM7BOrSM7DBWhich), expected, timeoutMs);
  }

  async expectSM7BOrSM7DBWhichContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.sM7BOrSM7DBWhich), substring, timeoutMs);
  }

  async expectSM7BOrSM7DBWhichValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.sM7BOrSM7DBWhich), value, timeoutMs);
  }

  async expectSM7BOrSM7DBWhichEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.sM7BOrSM7DBWhich), timeoutMs);
  }

  async expectSM7BOrSM7DBWhichDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.sM7BOrSM7DBWhich), timeoutMs);
  }

  async expectSM7BOrSM7DBWhichChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.sM7BOrSM7DBWhich), timeoutMs);
  }

  async expectSM7BOrSM7DBWhichUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.sM7BOrSM7DBWhich), timeoutMs);
  }

  async expectSM7BOrSM7DBWhichFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.sM7BOrSM7DBWhich), timeoutMs);
  }

  async expectSM7BOrSM7DBWhichCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.sM7BOrSM7DBWhich), count, timeoutMs);
  }

  async scrollSM7BOrSM7DBWhichIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.sM7BOrSM7DBWhich));
  }

  async doubleClickReadMore(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.readMore));
  }

  async longPressReadMore(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.readMore));
  }

  async expectReadMoreHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.readMore), timeoutMs);
  }

  async expectReadMoreText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.readMore), expected, timeoutMs);
  }

  async expectReadMoreContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.readMore), substring, timeoutMs);
  }

  async expectReadMoreValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.readMore), value, timeoutMs);
  }

  async expectReadMoreEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.readMore), timeoutMs);
  }

  async expectReadMoreDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.readMore), timeoutMs);
  }

  async expectReadMoreChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.readMore), timeoutMs);
  }

  async expectReadMoreUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.readMore), timeoutMs);
  }

  async expectReadMoreFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.readMore), timeoutMs);
  }

  async expectReadMoreCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.readMore), count, timeoutMs);
  }

  async scrollReadMoreIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.readMore));
  }

  async doubleClickLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMore(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMore));
  }

  async longPressLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMore(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMore));
  }

  async expectLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMore), timeoutMs);
  }

  async expectLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMore), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMore), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMore), value, timeoutMs);
  }

  async expectLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMore), timeoutMs);
  }

  async expectLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMore), timeoutMs);
  }

  async expectLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMore), timeoutMs);
  }

  async expectLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMore), timeoutMs);
  }

  async expectLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMore), timeoutMs);
  }

  async expectLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMore), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMore));
  }

  async doubleClickMV360StereoMotivAudioAppUiPhoneScreenJpeg(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.mV360StereoMotivAudioAppUiPhoneScreenJpeg));
  }

  async longPressMV360StereoMotivAudioAppUiPhoneScreenJpeg(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.mV360StereoMotivAudioAppUiPhoneScreenJpeg));
  }

  async expectMV360StereoMotivAudioAppUiPhoneScreenJpegHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.mV360StereoMotivAudioAppUiPhoneScreenJpeg), timeoutMs);
  }

  async expectMV360StereoMotivAudioAppUiPhoneScreenJpegText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.mV360StereoMotivAudioAppUiPhoneScreenJpeg), expected, timeoutMs);
  }

  async expectMV360StereoMotivAudioAppUiPhoneScreenJpegContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.mV360StereoMotivAudioAppUiPhoneScreenJpeg), substring, timeoutMs);
  }

  async expectMV360StereoMotivAudioAppUiPhoneScreenJpegValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.mV360StereoMotivAudioAppUiPhoneScreenJpeg), value, timeoutMs);
  }

  async expectMV360StereoMotivAudioAppUiPhoneScreenJpegEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.mV360StereoMotivAudioAppUiPhoneScreenJpeg), timeoutMs);
  }

  async expectMV360StereoMotivAudioAppUiPhoneScreenJpegDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.mV360StereoMotivAudioAppUiPhoneScreenJpeg), timeoutMs);
  }

  async expectMV360StereoMotivAudioAppUiPhoneScreenJpegChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.mV360StereoMotivAudioAppUiPhoneScreenJpeg), timeoutMs);
  }

  async expectMV360StereoMotivAudioAppUiPhoneScreenJpegUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.mV360StereoMotivAudioAppUiPhoneScreenJpeg), timeoutMs);
  }

  async expectMV360StereoMotivAudioAppUiPhoneScreenJpegFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.mV360StereoMotivAudioAppUiPhoneScreenJpeg), timeoutMs);
  }

  async expectMV360StereoMotivAudioAppUiPhoneScreenJpegCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.mV360StereoMotivAudioAppUiPhoneScreenJpeg), count, timeoutMs);
  }

  async scrollMV360StereoMotivAudioAppUiPhoneScreenJpegIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.mV360StereoMotivAudioAppUiPhoneScreenJpeg));
  }

  async clickMV360CaptureModesExplained(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.mV360CaptureModesExplained));
  }

  async doubleClickMV360CaptureModesExplained(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.mV360CaptureModesExplained));
  }

  async longPressMV360CaptureModesExplained(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.mV360CaptureModesExplained));
  }

  async expectMV360CaptureModesExplainedHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.mV360CaptureModesExplained), timeoutMs);
  }

  async expectMV360CaptureModesExplainedText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.mV360CaptureModesExplained), expected, timeoutMs);
  }

  async expectMV360CaptureModesExplainedContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.mV360CaptureModesExplained), substring, timeoutMs);
  }

  async expectMV360CaptureModesExplainedValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.mV360CaptureModesExplained), value, timeoutMs);
  }

  async expectMV360CaptureModesExplainedEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.mV360CaptureModesExplained), timeoutMs);
  }

  async expectMV360CaptureModesExplainedDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.mV360CaptureModesExplained), timeoutMs);
  }

  async expectMV360CaptureModesExplainedChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.mV360CaptureModesExplained), timeoutMs);
  }

  async expectMV360CaptureModesExplainedUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.mV360CaptureModesExplained), timeoutMs);
  }

  async expectMV360CaptureModesExplainedFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.mV360CaptureModesExplained), timeoutMs);
  }

  async expectMV360CaptureModesExplainedCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.mV360CaptureModesExplained), count, timeoutMs);
  }

  async scrollMV360CaptureModesExplainedIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.mV360CaptureModesExplained));
  }

  async doubleClickLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreLink));
  }

  async longPressLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreLink));
  }

  async expectLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreLink), timeoutMs);
  }

  async expectLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreLink), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreLink), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreLink), value, timeoutMs);
  }

  async expectLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreLink), timeoutMs);
  }

  async expectLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreLink), timeoutMs);
  }

  async expectLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreLink), timeoutMs);
  }

  async expectLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreLink), timeoutMs);
  }

  async expectLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreLink), timeoutMs);
  }

  async expectLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreLink), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInInsightsMv360CaptureModesExplainedImmersiveBinauralAutoTrackingAndMoreLink));
  }

  async clickReadyToUpgradeYour(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.readyToUpgradeYour));
  }

  async doubleClickReadyToUpgradeYour(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.readyToUpgradeYour));
  }

  async longPressReadyToUpgradeYour(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.readyToUpgradeYour));
  }

  async expectReadyToUpgradeYourHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.readyToUpgradeYour), timeoutMs);
  }

  async expectReadyToUpgradeYourText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.readyToUpgradeYour), expected, timeoutMs);
  }

  async expectReadyToUpgradeYourContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.readyToUpgradeYour), substring, timeoutMs);
  }

  async expectReadyToUpgradeYourValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.readyToUpgradeYour), value, timeoutMs);
  }

  async expectReadyToUpgradeYourEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.readyToUpgradeYour), timeoutMs);
  }

  async expectReadyToUpgradeYourDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.readyToUpgradeYour), timeoutMs);
  }

  async expectReadyToUpgradeYourChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.readyToUpgradeYour), timeoutMs);
  }

  async expectReadyToUpgradeYourUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.readyToUpgradeYour), timeoutMs);
  }

  async expectReadyToUpgradeYourFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.readyToUpgradeYour), timeoutMs);
  }

  async expectReadyToUpgradeYourCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.readyToUpgradeYour), count, timeoutMs);
  }

  async scrollReadyToUpgradeYourIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.readyToUpgradeYour));
  }

  async doubleClickLinkToEnInProductsMicrophones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMicrophones));
  }

  async longPressLinkToEnInProductsMicrophones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMicrophones));
  }

  async expectLinkToEnInProductsMicrophonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMicrophones), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMicrophones), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMicrophones), value, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMicrophones), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMicrophonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMicrophones));
  }

  async clickPlanningYourNextTour(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.planningYourNextTour));
  }

  async doubleClickPlanningYourNextTour(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.planningYourNextTour));
  }

  async longPressPlanningYourNextTour(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.planningYourNextTour));
  }

  async expectPlanningYourNextTourHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.planningYourNextTour), timeoutMs);
  }

  async expectPlanningYourNextTourText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.planningYourNextTour), expected, timeoutMs);
  }

  async expectPlanningYourNextTourContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.planningYourNextTour), substring, timeoutMs);
  }

  async expectPlanningYourNextTourValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.planningYourNextTour), value, timeoutMs);
  }

  async expectPlanningYourNextTourEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.planningYourNextTour), timeoutMs);
  }

  async expectPlanningYourNextTourDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.planningYourNextTour), timeoutMs);
  }

  async expectPlanningYourNextTourChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.planningYourNextTour), timeoutMs);
  }

  async expectPlanningYourNextTourUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.planningYourNextTour), timeoutMs);
  }

  async expectPlanningYourNextTourFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.planningYourNextTour), timeoutMs);
  }

  async expectPlanningYourNextTourCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.planningYourNextTour), count, timeoutMs);
  }

  async scrollPlanningYourNextTourIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.planningYourNextTour));
  }

  async doubleClickLinkToEnInProductRequest(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductRequest));
  }

  async longPressLinkToEnInProductRequest(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductRequest));
  }

  async expectLinkToEnInProductRequestHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInProductRequest), timeoutMs);
  }

  async expectLinkToEnInProductRequestText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInProductRequest), expected, timeoutMs);
  }

  async expectLinkToEnInProductRequestContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInProductRequest), substring, timeoutMs);
  }

  async expectLinkToEnInProductRequestValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInProductRequest), value, timeoutMs);
  }

  async expectLinkToEnInProductRequestEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInProductRequest), timeoutMs);
  }

  async expectLinkToEnInProductRequestDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInProductRequest), timeoutMs);
  }

  async expectLinkToEnInProductRequestChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInProductRequest), timeoutMs);
  }

  async expectLinkToEnInProductRequestUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInProductRequest), timeoutMs);
  }

  async expectLinkToEnInProductRequestFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInProductRequest), timeoutMs);
  }

  async expectLinkToEnInProductRequestCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInProductRequest), count, timeoutMs);
  }

  async scrollLinkToEnInProductRequestIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductRequest));
  }

  async doubleClickLinkToHttpsStoreShureComInfoShipping(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoShipping));
  }

  async longPressLinkToHttpsStoreShureComInfoShipping(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoShipping));
  }

  async expectLinkToHttpsStoreShureComInfoShippingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoShipping), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoShipping), expected, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoShipping), substring, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoShipping), value, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoShipping), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoShipping), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoShipping), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoShipping), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoShipping), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoShipping), count, timeoutMs);
  }

  async scrollLinkToHttpsStoreShureComInfoShippingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoShipping));
  }

  async clickFreeShipping(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.freeShipping));
  }

  async doubleClickFreeShipping(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.freeShipping));
  }

  async longPressFreeShipping(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.freeShipping));
  }

  async expectFreeShippingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.freeShipping), timeoutMs);
  }

  async expectFreeShippingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.freeShipping), expected, timeoutMs);
  }

  async expectFreeShippingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.freeShipping), substring, timeoutMs);
  }

  async expectFreeShippingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.freeShipping), value, timeoutMs);
  }

  async expectFreeShippingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.freeShipping), timeoutMs);
  }

  async expectFreeShippingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.freeShipping), timeoutMs);
  }

  async expectFreeShippingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.freeShipping), timeoutMs);
  }

  async expectFreeShippingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.freeShipping), timeoutMs);
  }

  async expectFreeShippingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.freeShipping), timeoutMs);
  }

  async expectFreeShippingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.freeShipping), count, timeoutMs);
  }

  async scrollFreeShippingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.freeShipping));
  }

  async doubleClickLinkToHttpsStoreShureComInfoShippingLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoShippingLink));
  }

  async longPressLinkToHttpsStoreShureComInfoShippingLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoShippingLink));
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoShippingLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoShippingLink), expected, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoShippingLink), substring, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoShippingLink), value, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoShippingLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoShippingLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoShippingLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoShippingLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoShippingLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoShippingLink), count, timeoutMs);
  }

  async scrollLinkToHttpsStoreShureComInfoShippingLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoShippingLink));
  }

  async doubleClickLinkToHttpsStoreShureComInfoReturns(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoReturns));
  }

  async longPressLinkToHttpsStoreShureComInfoReturns(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoReturns));
  }

  async expectLinkToHttpsStoreShureComInfoReturnsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoReturns), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoReturns), expected, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoReturns), substring, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoReturns), value, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoReturns), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoReturns), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoReturns), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoReturns), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoReturns), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoReturns), count, timeoutMs);
  }

  async scrollLinkToHttpsStoreShureComInfoReturnsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoReturns));
  }

  async clickDayReturnPolicy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.dayReturnPolicy));
  }

  async doubleClickDayReturnPolicy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.dayReturnPolicy));
  }

  async longPressDayReturnPolicy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.dayReturnPolicy));
  }

  async expectDayReturnPolicyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.dayReturnPolicy), timeoutMs);
  }

  async expectDayReturnPolicyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.dayReturnPolicy), expected, timeoutMs);
  }

  async expectDayReturnPolicyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.dayReturnPolicy), substring, timeoutMs);
  }

  async expectDayReturnPolicyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.dayReturnPolicy), value, timeoutMs);
  }

  async expectDayReturnPolicyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.dayReturnPolicy), timeoutMs);
  }

  async expectDayReturnPolicyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.dayReturnPolicy), timeoutMs);
  }

  async expectDayReturnPolicyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.dayReturnPolicy), timeoutMs);
  }

  async expectDayReturnPolicyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.dayReturnPolicy), timeoutMs);
  }

  async expectDayReturnPolicyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.dayReturnPolicy), timeoutMs);
  }

  async expectDayReturnPolicyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.dayReturnPolicy), count, timeoutMs);
  }

  async scrollDayReturnPolicyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.dayReturnPolicy));
  }

  async doubleClickLinkToHttpsStoreShureComInfoReturnsLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoReturnsLink));
  }

  async longPressLinkToHttpsStoreShureComInfoReturnsLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoReturnsLink));
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoReturnsLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoReturnsLink), expected, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoReturnsLink), substring, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoReturnsLink), value, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoReturnsLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoReturnsLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoReturnsLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoReturnsLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoReturnsLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoReturnsLink), count, timeoutMs);
  }

  async scrollLinkToHttpsStoreShureComInfoReturnsLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsStoreShureComInfoReturnsLink));
  }

  async doubleClickLinkToEnInSupport(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSupport));
  }

  async longPressLinkToEnInSupport(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSupport));
  }

  async expectLinkToEnInSupportHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInSupport), expected, timeoutMs);
  }

  async expectLinkToEnInSupportContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInSupport), substring, timeoutMs);
  }

  async expectLinkToEnInSupportValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInSupport), value, timeoutMs);
  }

  async expectLinkToEnInSupportEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInSupport), count, timeoutMs);
  }

  async scrollLinkToEnInSupportIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSupport));
  }

  async clickExpertTechSupport(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.expertTechSupport));
  }

  async doubleClickExpertTechSupport(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.expertTechSupport));
  }

  async longPressExpertTechSupport(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.expertTechSupport));
  }

  async expectExpertTechSupportHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.expertTechSupport), timeoutMs);
  }

  async expectExpertTechSupportText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.expertTechSupport), expected, timeoutMs);
  }

  async expectExpertTechSupportContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.expertTechSupport), substring, timeoutMs);
  }

  async expectExpertTechSupportValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.expertTechSupport), value, timeoutMs);
  }

  async expectExpertTechSupportEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.expertTechSupport), timeoutMs);
  }

  async expectExpertTechSupportDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.expertTechSupport), timeoutMs);
  }

  async expectExpertTechSupportChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.expertTechSupport), timeoutMs);
  }

  async expectExpertTechSupportUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.expertTechSupport), timeoutMs);
  }

  async expectExpertTechSupportFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.expertTechSupport), timeoutMs);
  }

  async expectExpertTechSupportCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.expertTechSupport), count, timeoutMs);
  }

  async scrollExpertTechSupportIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.expertTechSupport));
  }

  async doubleClickLinkToEnInSupportLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportLink));
  }

  async longPressLinkToEnInSupportLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportLink));
  }

  async expectLinkToEnInSupportLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportLink), timeoutMs);
  }

  async expectLinkToEnInSupportLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportLink), expected, timeoutMs);
  }

  async expectLinkToEnInSupportLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportLink), substring, timeoutMs);
  }

  async expectLinkToEnInSupportLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportLink), value, timeoutMs);
  }

  async expectLinkToEnInSupportLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportLink), timeoutMs);
  }

  async expectLinkToEnInSupportLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportLink), timeoutMs);
  }

  async expectLinkToEnInSupportLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportLink), timeoutMs);
  }

  async expectLinkToEnInSupportLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportLink), timeoutMs);
  }

  async expectLinkToEnInSupportLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportLink), timeoutMs);
  }

  async expectLinkToEnInSupportLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportLink), count, timeoutMs);
  }

  async scrollLinkToEnInSupportLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportLink));
  }

  async doubleClickLinkToEnInLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInLink));
  }

  async longPressLinkToEnInLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInLink));
  }

  async expectLinkToEnInLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInLink), expected, timeoutMs);
  }

  async expectLinkToEnInLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInLink), substring, timeoutMs);
  }

  async expectLinkToEnInLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInLink), value, timeoutMs);
  }

  async expectLinkToEnInLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInLink), count, timeoutMs);
  }

  async scrollLinkToEnInLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInLink));
  }

  async clickStayConnected(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ContentCreationPage.L.stayConnected));
  }

  async doubleClickStayConnected(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.stayConnected));
  }

  async longPressStayConnected(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.stayConnected));
  }

  async expectStayConnectedHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.stayConnected), expected, timeoutMs);
  }

  async expectStayConnectedContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.stayConnected), substring, timeoutMs);
  }

  async expectStayConnectedValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.stayConnected), value, timeoutMs);
  }

  async expectStayConnectedEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.stayConnected), count, timeoutMs);
  }

  async scrollStayConnectedIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.stayConnected));
  }

  async doubleClickLinkToEnInNewsletter(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInNewsletter));
  }

  async longPressLinkToEnInNewsletter(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInNewsletter));
  }

  async expectLinkToEnInNewsletterHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInNewsletter), expected, timeoutMs);
  }

  async expectLinkToEnInNewsletterContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInNewsletter), substring, timeoutMs);
  }

  async expectLinkToEnInNewsletterValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInNewsletter), value, timeoutMs);
  }

  async expectLinkToEnInNewsletterEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInNewsletter), count, timeoutMs);
  }

  async scrollLinkToEnInNewsletterIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInNewsletter));
  }

  async longPressProductsButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.productsButton));
  }

  async expectProductsButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.productsButton), expected, timeoutMs);
  }

  async expectProductsButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.productsButton), substring, timeoutMs);
  }

  async expectProductsButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.productsButton), value, timeoutMs);
  }

  async expectProductsButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.productsButton), count, timeoutMs);
  }

  async scrollProductsButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.productsButton));
  }

  async doubleClickLinkToEnInProductsMicrophonesLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMicrophonesLink));
  }

  async longPressLinkToEnInProductsMicrophonesLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMicrophonesLink));
  }

  async expectLinkToEnInProductsMicrophonesLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMicrophonesLink), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMicrophonesLink), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMicrophonesLink), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMicrophonesLink), value, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMicrophonesLink), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMicrophonesLink), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMicrophonesLink), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMicrophonesLink), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMicrophonesLink), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMicrophonesLink), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMicrophonesLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMicrophonesLink));
  }

  async doubleClickLinkToEnInProductsWirelessSystems(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsWirelessSystems));
  }

  async longPressLinkToEnInProductsWirelessSystems(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsWirelessSystems));
  }

  async expectLinkToEnInProductsWirelessSystemsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsWirelessSystems), expected, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsWirelessSystems), substring, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsWirelessSystems), value, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsWirelessSystems), count, timeoutMs);
  }

  async scrollLinkToEnInProductsWirelessSystemsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsWirelessSystems));
  }

  async doubleClickLinkToEnInProductsVideoConferencing(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsVideoConferencing));
  }

  async longPressLinkToEnInProductsVideoConferencing(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsVideoConferencing));
  }

  async expectLinkToEnInProductsVideoConferencingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsVideoConferencing), expected, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsVideoConferencing), substring, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsVideoConferencing), value, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsVideoConferencing), count, timeoutMs);
  }

  async scrollLinkToEnInProductsVideoConferencingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsVideoConferencing));
  }

  async doubleClickLinkToEnInProductsHeadphones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsHeadphones));
  }

  async longPressLinkToEnInProductsHeadphones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsHeadphones));
  }

  async expectLinkToEnInProductsHeadphonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsHeadphones), expected, timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsHeadphones), substring, timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsHeadphones), value, timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsHeadphones), count, timeoutMs);
  }

  async scrollLinkToEnInProductsHeadphonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsHeadphones));
  }

  async doubleClickLinkToEnInProductsEarphones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsEarphones));
  }

  async longPressLinkToEnInProductsEarphones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsEarphones));
  }

  async expectLinkToEnInProductsEarphonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsEarphones), expected, timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsEarphones), substring, timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsEarphones), value, timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsEarphones), count, timeoutMs);
  }

  async scrollLinkToEnInProductsEarphonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsEarphones));
  }

  async doubleClickLinkToEnInProductsInEarMonitoring(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsInEarMonitoring));
  }

  async longPressLinkToEnInProductsInEarMonitoring(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsInEarMonitoring));
  }

  async expectLinkToEnInProductsInEarMonitoringHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsInEarMonitoring), expected, timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsInEarMonitoring), substring, timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsInEarMonitoring), value, timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsInEarMonitoring), count, timeoutMs);
  }

  async scrollLinkToEnInProductsInEarMonitoringIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsInEarMonitoring));
  }

  async doubleClickLinkToEnInProductsMixers(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMixers));
  }

  async longPressLinkToEnInProductsMixers(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMixers));
  }

  async expectLinkToEnInProductsMixersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMixers), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMixersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMixers), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMixersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMixers), value, timeoutMs);
  }

  async expectLinkToEnInProductsMixersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMixers), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMixersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsMixers));
  }

  async doubleClickLinkToEnInProductsAccessories(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsAccessories));
  }

  async longPressLinkToEnInProductsAccessories(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsAccessories));
  }

  async expectLinkToEnInProductsAccessoriesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsAccessories), expected, timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsAccessories), substring, timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsAccessories), value, timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsAccessories), count, timeoutMs);
  }

  async scrollLinkToEnInProductsAccessoriesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsAccessories));
  }

  async doubleClickLinkToEnInProductsSoftware(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsSoftware));
  }

  async longPressLinkToEnInProductsSoftware(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsSoftware));
  }

  async expectLinkToEnInProductsSoftwareHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsSoftware), expected, timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsSoftware), substring, timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsSoftware), value, timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsSoftware), count, timeoutMs);
  }

  async scrollLinkToEnInProductsSoftwareIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProductsSoftware));
  }

  async doubleClickLinkToEnInProducts(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProducts));
  }

  async longPressLinkToEnInProducts(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProducts));
  }

  async expectLinkToEnInProductsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInProducts), expected, timeoutMs);
  }

  async expectLinkToEnInProductsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInProducts), substring, timeoutMs);
  }

  async expectLinkToEnInProductsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInProducts), value, timeoutMs);
  }

  async expectLinkToEnInProductsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInProducts), count, timeoutMs);
  }

  async scrollLinkToEnInProductsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInProducts));
  }

  async longPressAboutShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.aboutShure));
  }

  async expectAboutShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.aboutShure), expected, timeoutMs);
  }

  async expectAboutShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.aboutShure), substring, timeoutMs);
  }

  async expectAboutShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.aboutShure), value, timeoutMs);
  }

  async expectAboutShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.aboutShure), count, timeoutMs);
  }

  async scrollAboutShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.aboutShure));
  }

  async doubleClickLinkToEnInAboutUs(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUs));
  }

  async longPressLinkToEnInAboutUs(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUs));
  }

  async expectLinkToEnInAboutUsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUs), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUs), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUs), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUs), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUs));
  }

  async doubleClickLinkToEnInAboutUsHistory(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsHistory));
  }

  async longPressLinkToEnInAboutUsHistory(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsHistory));
  }

  async expectLinkToEnInAboutUsHistoryHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsHistory), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsHistory), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsHistory), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsHistory), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsHistoryIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsHistory));
  }

  async doubleClickLinkToEnInCareers(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInCareers));
  }

  async longPressLinkToEnInCareers(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInCareers));
  }

  async expectLinkToEnInCareersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInCareers), expected, timeoutMs);
  }

  async expectLinkToEnInCareersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInCareers), substring, timeoutMs);
  }

  async expectLinkToEnInCareersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInCareers), value, timeoutMs);
  }

  async expectLinkToEnInCareersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInCareers), count, timeoutMs);
  }

  async scrollLinkToEnInCareersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInCareers));
  }

  async doubleClickLinkToEnInAboutUsTheMixMatters(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async longPressLinkToEnInAboutUsTheMixMatters(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async expectLinkToEnInAboutUsTheMixMattersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsTheMixMatters), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsTheMixMatters), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsTheMixMatters), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsTheMixMatters), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsTheMixMattersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async doubleClickLinkToEnInAboutUsSustainability(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSustainability));
  }

  async longPressLinkToEnInAboutUsSustainability(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSustainability));
  }

  async expectLinkToEnInAboutUsSustainabilityHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSustainability), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSustainability), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSustainability), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSustainability), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsSustainabilityIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSustainability));
  }

  async doubleClickLinkToEnInPartners(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInPartners));
  }

  async longPressLinkToEnInPartners(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInPartners));
  }

  async expectLinkToEnInPartnersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInPartners), expected, timeoutMs);
  }

  async expectLinkToEnInPartnersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInPartners), substring, timeoutMs);
  }

  async expectLinkToEnInPartnersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInPartners), value, timeoutMs);
  }

  async expectLinkToEnInPartnersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInPartners), count, timeoutMs);
  }

  async scrollLinkToEnInPartnersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInPartners));
  }

  async doubleClickChangeCookiePreferences(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.changeCookiePreferences));
  }

  async longPressChangeCookiePreferences(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.changeCookiePreferences));
  }

  async expectChangeCookiePreferencesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.changeCookiePreferences), expected, timeoutMs);
  }

  async expectChangeCookiePreferencesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.changeCookiePreferences), substring, timeoutMs);
  }

  async expectChangeCookiePreferencesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.changeCookiePreferences), value, timeoutMs);
  }

  async expectChangeCookiePreferencesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.changeCookiePreferences), count, timeoutMs);
  }

  async scrollChangeCookiePreferencesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.changeCookiePreferences));
  }

  async doubleClickLinkToEnInLegalCandidatePrivacyPolicy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async longPressLinkToEnInLegalCandidatePrivacyPolicy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalCandidatePrivacyPolicy), expected, timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalCandidatePrivacyPolicy), substring, timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalCandidatePrivacyPolicy), value, timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalCandidatePrivacyPolicy), count, timeoutMs);
  }

  async scrollLinkToEnInLegalCandidatePrivacyPolicyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async longPressInsightsEvents(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.insightsEvents));
  }

  async expectInsightsEventsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.insightsEvents), expected, timeoutMs);
  }

  async expectInsightsEventsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.insightsEvents), substring, timeoutMs);
  }

  async expectInsightsEventsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.insightsEvents), value, timeoutMs);
  }

  async expectInsightsEventsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.insightsEvents), count, timeoutMs);
  }

  async scrollInsightsEventsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.insightsEvents));
  }

  async doubleClickLinkToEnInInsights(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInInsights));
  }

  async longPressLinkToEnInInsights(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInInsights));
  }

  async expectLinkToEnInInsightsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInInsights), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInInsights), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInInsights), value, timeoutMs);
  }

  async expectLinkToEnInInsightsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInInsights), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInInsights));
  }

  async doubleClickLinkToEnInNewsroom(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInNewsroom));
  }

  async longPressLinkToEnInNewsroom(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInNewsroom));
  }

  async expectLinkToEnInNewsroomHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInNewsroom), expected, timeoutMs);
  }

  async expectLinkToEnInNewsroomContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInNewsroom), substring, timeoutMs);
  }

  async expectLinkToEnInNewsroomValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInNewsroom), value, timeoutMs);
  }

  async expectLinkToEnInNewsroomEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInNewsroom), count, timeoutMs);
  }

  async scrollLinkToEnInNewsroomIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInNewsroom));
  }

  async doubleClickLinkToEnInEvents(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInEvents));
  }

  async longPressLinkToEnInEvents(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInEvents));
  }

  async expectLinkToEnInEventsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInEvents), expected, timeoutMs);
  }

  async expectLinkToEnInEventsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInEvents), substring, timeoutMs);
  }

  async expectLinkToEnInEventsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInEvents), value, timeoutMs);
  }

  async expectLinkToEnInEventsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInEvents), count, timeoutMs);
  }

  async scrollLinkToEnInEventsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInEvents));
  }

  async doubleClickLinkToEnInLivestream(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInLivestream));
  }

  async longPressLinkToEnInLivestream(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInLivestream));
  }

  async expectLinkToEnInLivestreamHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInLivestream), expected, timeoutMs);
  }

  async expectLinkToEnInLivestreamContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInLivestream), substring, timeoutMs);
  }

  async expectLinkToEnInLivestreamValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInLivestream), value, timeoutMs);
  }

  async expectLinkToEnInLivestreamEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInLivestream), count, timeoutMs);
  }

  async scrollLinkToEnInLivestreamIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInLivestream));
  }

  async doubleClickLinkToEnInAboutUsSpectrum(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSpectrum));
  }

  async longPressLinkToEnInAboutUsSpectrum(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSpectrum));
  }

  async expectLinkToEnInAboutUsSpectrumHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSpectrum), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSpectrum), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSpectrum), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSpectrum), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsSpectrumIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSpectrum));
  }

  async longPressSupportButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.supportButton));
  }

  async expectSupportButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.supportButton), expected, timeoutMs);
  }

  async expectSupportButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.supportButton), substring, timeoutMs);
  }

  async expectSupportButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.supportButton), value, timeoutMs);
  }

  async expectSupportButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.supportButton), count, timeoutMs);
  }

  async scrollSupportButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.supportButton));
  }

  async doubleClickLinkToEnInSupportServiceRepair(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportServiceRepair));
  }

  async longPressLinkToEnInSupportServiceRepair(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportServiceRepair));
  }

  async expectLinkToEnInSupportServiceRepairHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportServiceRepair), expected, timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportServiceRepair), substring, timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportServiceRepair), value, timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportServiceRepair), count, timeoutMs);
  }

  async scrollLinkToEnInSupportServiceRepairIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportServiceRepair));
  }

  async doubleClickLinkToEnInSearch(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSearch));
  }

  async longPressLinkToEnInSearch(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSearch));
  }

  async expectLinkToEnInSearchHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInSearch), expected, timeoutMs);
  }

  async expectLinkToEnInSearchContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInSearch), substring, timeoutMs);
  }

  async expectLinkToEnInSearchValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInSearch), value, timeoutMs);
  }

  async expectLinkToEnInSearchEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInSearch), count, timeoutMs);
  }

  async scrollLinkToEnInSearchIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSearch));
  }

  async doubleClickLinkToEnInSupportTools(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportTools));
  }

  async longPressLinkToEnInSupportTools(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportTools));
  }

  async expectLinkToEnInSupportToolsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportTools), expected, timeoutMs);
  }

  async expectLinkToEnInSupportToolsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportTools), substring, timeoutMs);
  }

  async expectLinkToEnInSupportToolsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportTools), value, timeoutMs);
  }

  async expectLinkToEnInSupportToolsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportTools), count, timeoutMs);
  }

  async scrollLinkToEnInSupportToolsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportTools));
  }

  async doubleClickLinkToEnInShureAcademy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInShureAcademy));
  }

  async longPressLinkToEnInShureAcademy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInShureAcademy));
  }

  async expectLinkToEnInShureAcademyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInShureAcademy), expected, timeoutMs);
  }

  async expectLinkToEnInShureAcademyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInShureAcademy), substring, timeoutMs);
  }

  async expectLinkToEnInShureAcademyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInShureAcademy), value, timeoutMs);
  }

  async expectLinkToEnInShureAcademyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInShureAcademy), count, timeoutMs);
  }

  async scrollLinkToEnInShureAcademyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInShureAcademy));
  }

  async doubleClickLinkToEnInSupportDownloadsSoftwareFirmwareArchive(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async longPressLinkToEnInSupportDownloadsSoftwareFirmwareArchive(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), expected, timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), substring, timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), value, timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), count, timeoutMs);
  }

  async scrollLinkToEnInSupportDownloadsSoftwareFirmwareArchiveIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async doubleClickLinkToEnInSupportWarranty(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportWarranty));
  }

  async longPressLinkToEnInSupportWarranty(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportWarranty));
  }

  async expectLinkToEnInSupportWarrantyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportWarranty), expected, timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportWarranty), substring, timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportWarranty), value, timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportWarranty), count, timeoutMs);
  }

  async scrollLinkToEnInSupportWarrantyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportWarranty));
  }

  async doubleClickLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async longPressLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), expected, timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), substring, timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), value, timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), count, timeoutMs);
  }

  async scrollLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async doubleClickLinkToEnInAboutUsSecurity(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSecurity));
  }

  async longPressLinkToEnInAboutUsSecurity(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSecurity));
  }

  async expectLinkToEnInAboutUsSecurityHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSecurity), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSecurity), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSecurity), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSecurity), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsSecurityIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInAboutUsSecurity));
  }

  async doubleClickLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async longPressLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), expected, timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), substring, timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), value, timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), count, timeoutMs);
  }

  async scrollLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async doubleClickLinkToEnInSupportLinkToEnInSupport(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportLinkToEnInSupport));
  }

  async longPressLinkToEnInSupportLinkToEnInSupport(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportLinkToEnInSupport));
  }

  async expectLinkToEnInSupportLinkToEnInSupportHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportLinkToEnInSupport), expected, timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportLinkToEnInSupport), substring, timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportLinkToEnInSupport), value, timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportLinkToEnInSupport), count, timeoutMs);
  }

  async scrollLinkToEnInSupportLinkToEnInSupportIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInSupportLinkToEnInSupport));
  }

  async doubleClickLinkToHttpsWwwFacebookComShureinc(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async longPressLinkToHttpsWwwFacebookComShureinc(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async expectLinkToHttpsWwwFacebookComShureincHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwFacebookComShureinc), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwFacebookComShureinc), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwFacebookComShureinc), value, timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwFacebookComShureinc), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwFacebookComShureincIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async doubleClickLinkToHttpsTwitterComShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsTwitterComShure));
  }

  async longPressLinkToHttpsTwitterComShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsTwitterComShure));
  }

  async expectLinkToHttpsTwitterComShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToHttpsTwitterComShure), expected, timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToHttpsTwitterComShure), substring, timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToHttpsTwitterComShure), value, timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToHttpsTwitterComShure), count, timeoutMs);
  }

  async scrollLinkToHttpsTwitterComShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsTwitterComShure));
  }

  async doubleClickLinkToHttpsWwwInstagramComShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwInstagramComShure));
  }

  async longPressLinkToHttpsWwwInstagramComShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwInstagramComShure));
  }

  async expectLinkToHttpsWwwInstagramComShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwInstagramComShure), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwInstagramComShure), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwInstagramComShure), value, timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwInstagramComShure), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwInstagramComShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwInstagramComShure));
  }

  async doubleClickLinkToHttpsWwwLinkedinComCompanyShureIncorporated(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async longPressLinkToHttpsWwwLinkedinComCompanyShureIncorporated(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), value, timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwLinkedinComCompanyShureIncorporatedIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async doubleClickLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async longPressLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), expected, timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), substring, timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), value, timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), count, timeoutMs);
  }

  async scrollLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async doubleClickLinkToHttpsWwwYoutubeComUserShureinc(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async longPressLinkToHttpsWwwYoutubeComUserShureinc(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwYoutubeComUserShureinc), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwYoutubeComUserShureinc), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwYoutubeComUserShureinc), value, timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwYoutubeComUserShureinc), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwYoutubeComUserShureincIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async doubleClickLinkToHttpsWwwTiktokComShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwTiktokComShure));
  }

  async longPressLinkToHttpsWwwTiktokComShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwTiktokComShure));
  }

  async expectLinkToHttpsWwwTiktokComShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwTiktokComShure), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwTiktokComShure), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwTiktokComShure), value, timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwTiktokComShure), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwTiktokComShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToHttpsWwwTiktokComShure));
  }

  async doubleClickLinkToEnInLegalPrivacy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalPrivacy));
  }

  async longPressLinkToEnInLegalPrivacy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalPrivacy));
  }

  async expectLinkToEnInLegalPrivacyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalPrivacy), expected, timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalPrivacy), substring, timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalPrivacy), value, timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalPrivacy), count, timeoutMs);
  }

  async scrollLinkToEnInLegalPrivacyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalPrivacy));
  }

  async doubleClickLinkToEnInLegalTermsAndConditionsOfWebsiteUse(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async longPressLinkToEnInLegalTermsAndConditionsOfWebsiteUse(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), expected, timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), substring, timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), value, timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), count, timeoutMs);
  }

  async scrollLinkToEnInLegalTermsAndConditionsOfWebsiteUseIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async doubleClickLinkToEnInLegal(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInLegal));
  }

  async longPressLinkToEnInLegal(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInLegal));
  }

  async expectLinkToEnInLegalHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInLegal), expected, timeoutMs);
  }

  async expectLinkToEnInLegalContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInLegal), substring, timeoutMs);
  }

  async expectLinkToEnInLegalValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInLegal), value, timeoutMs);
  }

  async expectLinkToEnInLegalEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInLegal), count, timeoutMs);
  }

  async scrollLinkToEnInLegalIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInLegal));
  }

  async doubleClickLinkToEnInLegalImprint(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalImprint));
  }

  async longPressLinkToEnInLegalImprint(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalImprint));
  }

  async expectLinkToEnInLegalImprintHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalImprint), expected, timeoutMs);
  }

  async expectLinkToEnInLegalImprintContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalImprint), substring, timeoutMs);
  }

  async expectLinkToEnInLegalImprintValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalImprint), value, timeoutMs);
  }

  async expectLinkToEnInLegalImprintEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalImprint), count, timeoutMs);
  }

  async scrollLinkToEnInLegalImprintIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.linkToEnInLegalImprint));
  }

  async longPressProductColorButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ContentCreationPage.L.productColorButton));
  }

  async expectProductColorButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ContentCreationPage.L.productColorButton), timeoutMs);
  }

  async expectProductColorButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ContentCreationPage.L.productColorButton), expected, timeoutMs);
  }

  async expectProductColorButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ContentCreationPage.L.productColorButton), substring, timeoutMs);
  }

  async expectProductColorButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ContentCreationPage.L.productColorButton), value, timeoutMs);
  }

  async expectProductColorButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ContentCreationPage.L.productColorButton), timeoutMs);
  }

  async expectProductColorButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ContentCreationPage.L.productColorButton), timeoutMs);
  }

  async expectProductColorButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ContentCreationPage.L.productColorButton), timeoutMs);
  }

  async expectProductColorButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ContentCreationPage.L.productColorButton), timeoutMs);
  }

  async expectProductColorButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ContentCreationPage.L.productColorButton), timeoutMs);
  }

  async expectProductColorButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ContentCreationPage.L.productColorButton), count, timeoutMs);
  }

  async scrollProductColorButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ContentCreationPage.L.productColorButton));
  }

}
