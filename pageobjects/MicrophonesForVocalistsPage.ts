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

export class MicrophonesForVocalistsPage {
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
    vocalMicrophones: { strategy: 'role' as const, value: 'vocal microphones', role: 'heading', level: 1, actionKind: 'text' as const },
    linkToEnInProductsMicrophonesSm58: { strategy: 'role' as const, value: 'Link to /en-IN/products/microphones/sm58', role: 'link', actionKind: 'link' as const },
    linkToEnInProductsMicrophonesNexadyne8: { strategy: 'role' as const, value: 'Link to /en-IN/products/microphones/nexadyne8', role: 'link', actionKind: 'link' as const },
    linkToEnInProductsWirelessSystems: { strategy: 'role' as const, value: 'Link to /en-IN/products/wireless-systems', role: 'link', actionKind: 'link' as const },
    linkToEnInProductsMicrophonesSm58Link: { strategy: 'role' as const, value: 'Link to /en-IN/products/microphones/sm58', role: 'link', actionKind: 'link' as const },
    sM58LightGrayWebp: { strategy: 'altText' as const, value: 'SM58_Light_Gray.webp', role: 'img', actionKind: 'generic' as const },
    giveTheAudience58: { strategy: 'role' as const, value: 'Give the audience 58 reasons to remember you.', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInProductsMicrophonesSm58LinkToEnInProductsMicrop: { strategy: 'role' as const, value: 'Link to /en-IN/products/microphones/sm58', role: 'link', actionKind: 'link' as const },
    linkToEnInProductsMicrophonesNexadyne8Link: { strategy: 'role' as const, value: 'Link to /en-IN/products/microphones/nexadyne8', role: 'link', actionKind: 'link' as const },
    nexadyneEnvironmentStageGear3855Webp: { strategy: 'altText' as const, value: 'Nexadyne_Environment_Stage_Gear_3855.webp', role: 'img', actionKind: 'generic' as const },
    yourVoiceTheWay: { strategy: 'role' as const, value: 'Your voice, the way it’s mean to be heard.', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInProductsMicrophonesNexadyne8LinkToEnInProductsMicrop: { strategy: 'role' as const, value: 'Link to /en-IN/products/microphones/nexadyne8', role: 'link', actionKind: 'link' as const },
    linkToEnInProductsWirelessSystemsLink: { strategy: 'role' as const, value: 'Link to /en-IN/products/wireless-systems', role: 'link', actionKind: 'link' as const },
    blxRefreshVocalistSM58216x9Webp: { strategy: 'altText' as const, value: 'BLX_Refresh_Vocalist_SM58_2_16x9.webp', role: 'img', actionKind: 'generic' as const },
    extraordinarySoundWithoutWires: { strategy: 'role' as const, value: 'Extraordinary sound without wires', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInProductsWirelessSystemsLinkToEnInProductsWirele: { strategy: 'role' as const, value: 'Link to /en-IN/products/wireless-systems', role: 'link', actionKind: 'link' as const },
    relatedArticles: { strategy: 'role' as const, value: 'Related Articles', role: 'heading', level: 2, actionKind: 'text' as const },
    linkToEnInInsightsHowToChooseTheBestMicrophoneForVocals: { strategy: 'role' as const, value: 'Link to /en-IN/insights/how-to-choose-the-best-microphone-for-vocals', role: 'link', actionKind: 'link' as const },
    wiredSM5803Webp: { strategy: 'altText' as const, value: 'Wired SM58_03.webp', role: 'img', actionKind: 'generic' as const },
    howToChooseThe: { strategy: 'role' as const, value: 'How to Choose the Best Microphone for Vocals', role: 'heading', level: 3, actionKind: 'text' as const },
    readMore: { strategy: 'role' as const, value: 'Read More', role: 'link', actionKind: 'link' as const },
    linkToEnInInsightsHowToChooseTheRightWirelessMicrophoneSystem: { strategy: 'role' as const, value: 'Link to /en-IN/insights/how-to-choose-the-right-wireless-microphone-system', role: 'link', actionKind: 'link' as const },
    glxDPlusSM58CloseUpVocalistWebp: { strategy: 'altText' as const, value: 'GLX-D_Plus_SM58_CloseUp_Vocalist.webp', role: 'img', actionKind: 'generic' as const },
    howToChooseThe2: { strategy: 'role' as const, value: 'How to Choose the Right Wireless Microphone System', role: 'heading', level: 3, actionKind: 'text' as const },
    readMoreLink: { strategy: 'role' as const, value: 'Read More', role: 'link', actionKind: 'link' as const },
    microphonesForVocalists: { strategy: 'role' as const, value: 'Microphones for Vocalists', role: 'heading', level: 2, actionKind: 'text' as const },
    newNexadyne8Dynamic: { strategy: 'role' as const, value: 'NEW Nexadyne™ 8 Dynamic Vocal Microphone Learn', role: 'link', actionKind: 'link' as const },
    bestSellersSM58Vocal: { strategy: 'role' as const, value: 'BEST SELLERS SM58 Vocal Microphone Learn More', role: 'link', actionKind: 'link' as const },
    blxWirelessMicrophoneSystem: { strategy: 'role' as const, value: 'BLX Wireless Microphone System Learn More', role: 'link', actionKind: 'link' as const },
    glxDDualBandDigital: { strategy: 'role' as const, value: 'GLX-D+ Dual Band Digital Wireless Systems Learn', role: 'link', actionKind: 'link' as const },
    bestSellersSM7BVocal: { strategy: 'role' as const, value: 'BEST SELLERS SM7B Vocal Microphone Learn More', role: 'link', actionKind: 'link' as const },
    beta58AVocalMicrophone: { strategy: 'role' as const, value: 'BETA 58A Vocal Microphone Learn More', role: 'link', actionKind: 'link' as const },
    kSM11CardioidCondenserVocal: { strategy: 'role' as const, value: 'KSM11 Cardioid Condenser Vocal Microphone Learn', role: 'link', actionKind: 'link' as const },
    kSM8DualdyneCardioidDynamic: { strategy: 'role' as const, value: 'KSM8 Dualdyne Cardioid Dynamic Vocal Microphone', role: 'link', actionKind: 'link' as const },
    productColorButtonKSM8DualdyneCardioidDynamic: { strategy: 'role' as const, value: 'product color button', role: 'button', scope: 'ul.splide__list > li', scopeText: 'KSM8 Dualdyne Cardioid Dynamic Vocal Microphone Learn More', actionKind: 'button' as const },
    sM39CardioidSingingHeadset: { strategy: 'text' as const, value: 'SM39 Cardioid Singing Headset Microphone for Performing Artists Learn More', role: 'link', actionKind: 'link' as const },
    previousSlide: { strategy: 'role' as const, value: 'Previous slide', role: 'button', actionKind: 'button' as const },
    nextSlide: { strategy: 'role' as const, value: 'Next slide', role: 'button', actionKind: 'button' as const },
    findTheRightWireless: { strategy: 'role' as const, value: 'Find the Right Wireless System for Your Show', role: 'heading', level: 2, actionKind: 'text' as const },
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
    linkToEnInProductsMicrophones: { strategy: 'role' as const, value: 'Link to /en-IN/products/microphones', role: 'link', actionKind: 'link' as const },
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
  } as const;

  constructor(private readonly page: Page) {}

  async clickSkipToContent(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.skipToContent));
  }

  async doubleClickSkipToContent(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.skipToContent));
  }

  async expectSkipToContentVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.skipToContent), timeoutMs, soft);
  }

  async clickIndia(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.india));
  }

  async doubleClickIndia(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.india));
  }

  async expectIndiaVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.india), timeoutMs, soft);
  }

  async clickLinkToEnInPartnerLocator(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInPartnerLocator));
  }

  async expectLinkToEnInPartnerLocatorVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInPartnerLocator), timeoutMs, soft);
  }

  async clickLinkToHttpsCloudShureCom(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsCloudShureCom));
  }

  async expectLinkToHttpsCloudShureComVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsCloudShureCom), timeoutMs, soft);
  }

  async clickLinkToEnIn(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnIn));
  }

  async expectLinkToEnInVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnIn), timeoutMs, soft);
  }

  async clickProducts(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.products));
  }

  async doubleClickProducts(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.products));
  }

  async expectProductsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.products), timeoutMs, soft);
  }

  async clickDiscover(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.discover));
  }

  async doubleClickDiscover(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.discover));
  }

  async expectDiscoverVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.discover), timeoutMs, soft);
  }

  async clickSupport(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.support));
  }

  async doubleClickSupport(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.support));
  }

  async expectSupportVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.support), timeoutMs, soft);
  }

  async fillSearch(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.search), value);
  }

  async clearSearch(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.search));
  }

  async getSearchValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.search));
  }

  async expectSearchVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.search), timeoutMs, soft);
  }

  async clickSearchIcon(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.searchIcon));
  }

  async expectSearchIconVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.searchIcon), timeoutMs, soft);
  }

  async clickLinkToEnInApplications(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInApplications));
  }

  async expectLinkToEnInApplicationsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInApplications), timeoutMs, soft);
  }

  async clickPlayPauseVideo(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.playPauseVideo));
  }

  async doubleClickPlayPauseVideo(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.playPauseVideo));
  }

  async expectPlayPauseVideoVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.playPauseVideo), timeoutMs, soft);
  }

  async getInnerTextVocalMicrophones(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.vocalMicrophones));
  }

  async expectVocalMicrophonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.vocalMicrophones), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMicrophonesSm58(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58));
  }

  async expectLinkToEnInProductsMicrophonesSm58Visible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMicrophonesNexadyne8(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8));
  }

  async expectLinkToEnInProductsMicrophonesNexadyne8Visible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8), timeoutMs, soft);
  }

  /** "Link to /en-IN/products/wireless-systems" matches 3 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). No distinguishing context was found between occurrences — check the page manually to know which is which. */
  async clickLinkToEnInProductsWirelessSystems(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystems, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInProductsWirelessSystemsVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystems, index }), timeoutMs, soft, index !== undefined);
  }

  async clickLinkToEnInProductsMicrophonesSm58Link(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58Link));
  }

  async expectLinkToEnInProductsMicrophonesSm58LinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58Link), timeoutMs, soft);
  }

  async clickSM58LightGrayWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.sM58LightGrayWebp));
  }

  async expectSM58LightGrayWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.sM58LightGrayWebp), timeoutMs, soft);
  }

  async getInnerTextGiveTheAudience58(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.giveTheAudience58));
  }

  async expectGiveTheAudience58Visible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.giveTheAudience58), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMicrophonesSm58LinkToEnInProductsMicrop(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58LinkToEnInProductsMicrop));
  }

  async expectLinkToEnInProductsMicrophonesSm58LinkToEnInProductsMicropVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58LinkToEnInProductsMicrop), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMicrophonesNexadyne8Link(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8Link));
  }

  async expectLinkToEnInProductsMicrophonesNexadyne8LinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8Link), timeoutMs, soft);
  }

  async clickNexadyneEnvironmentStageGear3855Webp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.nexadyneEnvironmentStageGear3855Webp));
  }

  async expectNexadyneEnvironmentStageGear3855WebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.nexadyneEnvironmentStageGear3855Webp), timeoutMs, soft);
  }

  async getInnerTextYourVoiceTheWay(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.yourVoiceTheWay));
  }

  async expectYourVoiceTheWayVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.yourVoiceTheWay), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMicrophonesNexadyne8LinkToEnInProductsMicrop(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8LinkToEnInProductsMicrop));
  }

  async expectLinkToEnInProductsMicrophonesNexadyne8LinkToEnInProductsMicropVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8LinkToEnInProductsMicrop), timeoutMs, soft);
  }

  async clickLinkToEnInProductsWirelessSystemsLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystemsLink));
  }

  async expectLinkToEnInProductsWirelessSystemsLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystemsLink), timeoutMs, soft);
  }

  async clickBlxRefreshVocalistSM58216x9Webp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.blxRefreshVocalistSM58216x9Webp));
  }

  async expectBlxRefreshVocalistSM58216x9WebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.blxRefreshVocalistSM58216x9Webp), timeoutMs, soft);
  }

  async getInnerTextExtraordinarySoundWithoutWires(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.extraordinarySoundWithoutWires));
  }

  async expectExtraordinarySoundWithoutWiresVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.extraordinarySoundWithoutWires), timeoutMs, soft);
  }

  async clickLinkToEnInProductsWirelessSystemsLinkToEnInProductsWirele(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystemsLinkToEnInProductsWirele));
  }

  async expectLinkToEnInProductsWirelessSystemsLinkToEnInProductsWireleVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystemsLinkToEnInProductsWirele), timeoutMs, soft);
  }

  async getInnerTextRelatedArticles(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.relatedArticles));
  }

  async expectRelatedArticlesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.relatedArticles), timeoutMs, soft);
  }

  async clickLinkToEnInInsightsHowToChooseTheBestMicrophoneForVocals(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsightsHowToChooseTheBestMicrophoneForVocals));
  }

  async expectLinkToEnInInsightsHowToChooseTheBestMicrophoneForVocalsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsightsHowToChooseTheBestMicrophoneForVocals), timeoutMs, soft);
  }

  async clickWiredSM5803Webp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.wiredSM5803Webp));
  }

  async expectWiredSM5803WebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.wiredSM5803Webp), timeoutMs, soft);
  }

  async getInnerTextHowToChooseThe(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.howToChooseThe));
  }

  async expectHowToChooseTheVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.howToChooseThe), timeoutMs, soft);
  }

  async clickReadMore(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.readMore));
  }

  async expectReadMoreVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.readMore), timeoutMs, soft);
  }

  async clickLinkToEnInInsightsHowToChooseTheRightWirelessMicrophoneSystem(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsightsHowToChooseTheRightWirelessMicrophoneSystem));
  }

  async expectLinkToEnInInsightsHowToChooseTheRightWirelessMicrophoneSystemVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsightsHowToChooseTheRightWirelessMicrophoneSystem), timeoutMs, soft);
  }

  async clickGlxDPlusSM58CloseUpVocalistWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.glxDPlusSM58CloseUpVocalistWebp));
  }

  async expectGlxDPlusSM58CloseUpVocalistWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.glxDPlusSM58CloseUpVocalistWebp), timeoutMs, soft);
  }

  async getInnerTextHowToChooseThe2(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.howToChooseThe2));
  }

  async expectHowToChooseThe2Visible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.howToChooseThe2), timeoutMs, soft);
  }

  async clickReadMoreLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.readMoreLink));
  }

  async expectReadMoreLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.readMoreLink), timeoutMs, soft);
  }

  async getInnerTextMicrophonesForVocalists(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.microphonesForVocalists));
  }

  async expectMicrophonesForVocalistsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.microphonesForVocalists), timeoutMs, soft);
  }

  async clickNewNexadyne8Dynamic(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.newNexadyne8Dynamic));
  }

  async expectNewNexadyne8DynamicVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.newNexadyne8Dynamic), timeoutMs, soft);
  }

  async clickBestSellersSM58Vocal(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.bestSellersSM58Vocal));
  }

  async expectBestSellersSM58VocalVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.bestSellersSM58Vocal), timeoutMs, soft);
  }

  async clickBlxWirelessMicrophoneSystem(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.blxWirelessMicrophoneSystem));
  }

  async expectBlxWirelessMicrophoneSystemVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.blxWirelessMicrophoneSystem), timeoutMs, soft);
  }

  async clickGlxDDualBandDigital(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.glxDDualBandDigital));
  }

  async expectGlxDDualBandDigitalVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.glxDDualBandDigital), timeoutMs, soft);
  }

  async clickBestSellersSM7BVocal(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.bestSellersSM7BVocal));
  }

  async expectBestSellersSM7BVocalVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.bestSellersSM7BVocal), timeoutMs, soft);
  }

  async clickBeta58AVocalMicrophone(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.beta58AVocalMicrophone));
  }

  async expectBeta58AVocalMicrophoneVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.beta58AVocalMicrophone), timeoutMs, soft);
  }

  async clickKSM11CardioidCondenserVocal(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.kSM11CardioidCondenserVocal));
  }

  async expectKSM11CardioidCondenserVocalVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.kSM11CardioidCondenserVocal), timeoutMs, soft);
  }

  async clickKSM8DualdyneCardioidDynamic(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.kSM8DualdyneCardioidDynamic));
  }

  async expectKSM8DualdyneCardioidDynamicVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.kSM8DualdyneCardioidDynamic), timeoutMs, soft);
  }

  /** "product color button" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: KSM8 Dualdyne Cardioid Dynamic Vocal Microphone Learn More | KSM8 Dualdyne Cardioid Dynamic Vocal Microphone Learn More. */
  async clickProductColorButtonKSM8DualdyneCardioidDynamic(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...MicrophonesForVocalistsPage.L.productColorButtonKSM8DualdyneCardioidDynamic, index }), undefined, index !== undefined);
  }

  async doubleClickProductColorButtonKSM8DualdyneCardioidDynamic(index?: number): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, { ...MicrophonesForVocalistsPage.L.productColorButtonKSM8DualdyneCardioidDynamic, index }));
  }

  async expectProductColorButtonKSM8DualdyneCardioidDynamicVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...MicrophonesForVocalistsPage.L.productColorButtonKSM8DualdyneCardioidDynamic, index }), timeoutMs, soft, index !== undefined);
  }

  async clickSM39CardioidSingingHeadset(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.sM39CardioidSingingHeadset));
  }

  async expectSM39CardioidSingingHeadsetVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.sM39CardioidSingingHeadset), timeoutMs, soft);
  }

  async clickPreviousSlide(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.previousSlide));
  }

  async doubleClickPreviousSlide(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.previousSlide));
  }

  async expectPreviousSlideVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.previousSlide), timeoutMs, soft);
  }

  async clickNextSlide(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.nextSlide));
  }

  async doubleClickNextSlide(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.nextSlide));
  }

  async expectNextSlideVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.nextSlide), timeoutMs, soft);
  }

  async getInnerTextFindTheRightWireless(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.findTheRightWireless));
  }

  async expectFindTheRightWirelessVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.findTheRightWireless), timeoutMs, soft);
  }

  async getInnerTextPlanningYourNextTour(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.planningYourNextTour));
  }

  async expectPlanningYourNextTourVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.planningYourNextTour), timeoutMs, soft);
  }

  async clickLinkToEnInProductRequest(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductRequest));
  }

  async expectLinkToEnInProductRequestVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductRequest), timeoutMs, soft);
  }

  async clickLinkToHttpsStoreShureComInfoShipping(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoShipping));
  }

  async expectLinkToHttpsStoreShureComInfoShippingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoShipping), timeoutMs, soft);
  }

  async getInnerTextFreeShipping(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.freeShipping));
  }

  async expectFreeShippingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.freeShipping), timeoutMs, soft);
  }

  async clickLinkToHttpsStoreShureComInfoShippingLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoShippingLink));
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoShippingLink), timeoutMs, soft);
  }

  async clickLinkToHttpsStoreShureComInfoReturns(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoReturns));
  }

  async expectLinkToHttpsStoreShureComInfoReturnsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoReturns), timeoutMs, soft);
  }

  async getInnerTextDayReturnPolicy(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.dayReturnPolicy));
  }

  async expectDayReturnPolicyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.dayReturnPolicy), timeoutMs, soft);
  }

  async clickLinkToHttpsStoreShureComInfoReturnsLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoReturnsLink));
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoReturnsLink), timeoutMs, soft);
  }

  async clickLinkToEnInSupport(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupport));
  }

  async expectLinkToEnInSupportVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupport), timeoutMs, soft);
  }

  async getInnerTextExpertTechSupport(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.expertTechSupport));
  }

  async expectExpertTechSupportVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.expertTechSupport), timeoutMs, soft);
  }

  async clickLinkToEnInSupportLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportLink));
  }

  async expectLinkToEnInSupportLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportLink), timeoutMs, soft);
  }

  async clickLinkToEnInLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLink));
  }

  async expectLinkToEnInLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLink), timeoutMs, soft);
  }

  async getInnerTextStayConnected(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.stayConnected));
  }

  async expectStayConnectedVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.stayConnected), timeoutMs, soft);
  }

  async clickLinkToEnInNewsletter(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInNewsletter));
  }

  async expectLinkToEnInNewsletterVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInNewsletter), timeoutMs, soft);
  }

  async clickProductsButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.productsButton));
  }

  async doubleClickProductsButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.productsButton));
  }

  async expectProductsButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.productsButton), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMicrophones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophones));
  }

  async expectLinkToEnInProductsMicrophonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophones), timeoutMs, soft);
  }

  async clickLinkToEnInProductsVideoConferencing(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsVideoConferencing));
  }

  async expectLinkToEnInProductsVideoConferencingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsVideoConferencing), timeoutMs, soft);
  }

  async clickLinkToEnInProductsHeadphones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsHeadphones));
  }

  async expectLinkToEnInProductsHeadphonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsHeadphones), timeoutMs, soft);
  }

  async clickLinkToEnInProductsEarphones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsEarphones));
  }

  async expectLinkToEnInProductsEarphonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsEarphones), timeoutMs, soft);
  }

  async clickLinkToEnInProductsInEarMonitoring(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsInEarMonitoring));
  }

  async expectLinkToEnInProductsInEarMonitoringVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsInEarMonitoring), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMixers(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMixers));
  }

  async expectLinkToEnInProductsMixersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMixers), timeoutMs, soft);
  }

  async clickLinkToEnInProductsAccessories(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsAccessories));
  }

  async expectLinkToEnInProductsAccessoriesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsAccessories), timeoutMs, soft);
  }

  async clickLinkToEnInProductsSoftware(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsSoftware));
  }

  async expectLinkToEnInProductsSoftwareVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsSoftware), timeoutMs, soft);
  }

  async clickLinkToEnInProducts(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProducts));
  }

  async expectLinkToEnInProductsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProducts), timeoutMs, soft);
  }

  async clickAboutShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.aboutShure));
  }

  async doubleClickAboutShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.aboutShure));
  }

  async expectAboutShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.aboutShure), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUs(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUs));
  }

  async expectLinkToEnInAboutUsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUs), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsHistory(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsHistory));
  }

  async expectLinkToEnInAboutUsHistoryVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsHistory), timeoutMs, soft);
  }

  async clickLinkToEnInCareers(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInCareers));
  }

  async expectLinkToEnInCareersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInCareers), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsTheMixMatters(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async expectLinkToEnInAboutUsTheMixMattersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsSustainability(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSustainability));
  }

  async expectLinkToEnInAboutUsSustainabilityVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSustainability), timeoutMs, soft);
  }

  async clickLinkToEnInPartners(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInPartners));
  }

  async expectLinkToEnInPartnersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInPartners), timeoutMs, soft);
  }

  async clickChangeCookiePreferences(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.changeCookiePreferences));
  }

  async expectChangeCookiePreferencesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.changeCookiePreferences), timeoutMs, soft);
  }

  async clickLinkToEnInLegalCandidatePrivacyPolicy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs, soft);
  }

  async clickInsightsEvents(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.insightsEvents));
  }

  async doubleClickInsightsEvents(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.insightsEvents));
  }

  async expectInsightsEventsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.insightsEvents), timeoutMs, soft);
  }

  async clickLinkToEnInInsights(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsights));
  }

  async expectLinkToEnInInsightsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsights), timeoutMs, soft);
  }

  async clickLinkToEnInNewsroom(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInNewsroom));
  }

  async expectLinkToEnInNewsroomVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInNewsroom), timeoutMs, soft);
  }

  async clickLinkToEnInEvents(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInEvents));
  }

  async expectLinkToEnInEventsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInEvents), timeoutMs, soft);
  }

  async clickLinkToEnInLivestream(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLivestream));
  }

  async expectLinkToEnInLivestreamVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLivestream), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsSpectrum(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSpectrum));
  }

  async expectLinkToEnInAboutUsSpectrumVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSpectrum), timeoutMs, soft);
  }

  async clickSupportButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.supportButton));
  }

  async doubleClickSupportButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.supportButton));
  }

  async expectSupportButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.supportButton), timeoutMs, soft);
  }

  async clickLinkToEnInSupportServiceRepair(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportServiceRepair));
  }

  async expectLinkToEnInSupportServiceRepairVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportServiceRepair), timeoutMs, soft);
  }

  async clickLinkToEnInSearch(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSearch));
  }

  async expectLinkToEnInSearchVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSearch), timeoutMs, soft);
  }

  async clickLinkToEnInSupportTools(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportTools));
  }

  async expectLinkToEnInSupportToolsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportTools), timeoutMs, soft);
  }

  async clickLinkToEnInShureAcademy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInShureAcademy));
  }

  async expectLinkToEnInShureAcademyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInShureAcademy), timeoutMs, soft);
  }

  async clickLinkToEnInSupportDownloadsSoftwareFirmwareArchive(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs, soft);
  }

  async clickLinkToEnInSupportWarranty(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportWarranty));
  }

  async expectLinkToEnInSupportWarrantyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportWarranty), timeoutMs, soft);
  }

  async clickLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsSecurity(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSecurity));
  }

  async expectLinkToEnInAboutUsSecurityVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSecurity), timeoutMs, soft);
  }

  async clickLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs, soft);
  }

  async clickLinkToEnInSupportLinkToEnInSupport(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportLinkToEnInSupport));
  }

  async expectLinkToEnInSupportLinkToEnInSupportVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwFacebookComShureinc(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async expectLinkToHttpsWwwFacebookComShureincVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs, soft);
  }

  async clickLinkToHttpsTwitterComShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsTwitterComShure));
  }

  async expectLinkToHttpsTwitterComShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsTwitterComShure), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwInstagramComShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwInstagramComShure));
  }

  async expectLinkToHttpsWwwInstagramComShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwInstagramComShure), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwLinkedinComCompanyShureIncorporated(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs, soft);
  }

  async clickLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwYoutubeComUserShureinc(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwTiktokComShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwTiktokComShure));
  }

  async expectLinkToHttpsWwwTiktokComShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwTiktokComShure), timeoutMs, soft);
  }

  async clickLinkToEnInLegalPrivacy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalPrivacy));
  }

  async expectLinkToEnInLegalPrivacyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalPrivacy), timeoutMs, soft);
  }

  async clickLinkToEnInLegalTermsAndConditionsOfWebsiteUse(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs, soft);
  }

  async clickLinkToEnInLegal(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegal));
  }

  async expectLinkToEnInLegalVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegal), timeoutMs, soft);
  }

  async clickLinkToEnInLegalImprint(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalImprint));
  }

  async expectLinkToEnInLegalImprintVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalImprint), timeoutMs, soft);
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
    await expectPageTitle(this.page, 'Microphones for Vocalists - Shure India', timeoutMs);
  }


  async longPressSkipToContent(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.skipToContent));
  }

  async expectSkipToContentHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.skipToContent), expected, timeoutMs);
  }

  async expectSkipToContentContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.skipToContent), substring, timeoutMs);
  }

  async expectSkipToContentValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.skipToContent), value, timeoutMs);
  }

  async expectSkipToContentEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.skipToContent), count, timeoutMs);
  }

  async scrollSkipToContentIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.skipToContent));
  }

  async longPressIndia(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.india));
  }

  async expectIndiaHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.india), timeoutMs);
  }

  async expectIndiaText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.india), expected, timeoutMs);
  }

  async expectIndiaContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.india), substring, timeoutMs);
  }

  async expectIndiaValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.india), value, timeoutMs);
  }

  async expectIndiaEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.india), timeoutMs);
  }

  async expectIndiaDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.india), timeoutMs);
  }

  async expectIndiaChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.india), timeoutMs);
  }

  async expectIndiaUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.india), timeoutMs);
  }

  async expectIndiaFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.india), timeoutMs);
  }

  async expectIndiaCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.india), count, timeoutMs);
  }

  async scrollIndiaIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.india));
  }

  async doubleClickLinkToEnInPartnerLocator(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInPartnerLocator));
  }

  async longPressLinkToEnInPartnerLocator(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInPartnerLocator));
  }

  async expectLinkToEnInPartnerLocatorHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInPartnerLocator), expected, timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInPartnerLocator), substring, timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInPartnerLocator), value, timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInPartnerLocator), count, timeoutMs);
  }

  async scrollLinkToEnInPartnerLocatorIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInPartnerLocator));
  }

  async doubleClickLinkToHttpsCloudShureCom(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsCloudShureCom));
  }

  async longPressLinkToHttpsCloudShureCom(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsCloudShureCom));
  }

  async expectLinkToHttpsCloudShureComHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsCloudShureCom), expected, timeoutMs);
  }

  async expectLinkToHttpsCloudShureComContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsCloudShureCom), substring, timeoutMs);
  }

  async expectLinkToHttpsCloudShureComValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsCloudShureCom), value, timeoutMs);
  }

  async expectLinkToHttpsCloudShureComEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsCloudShureCom), count, timeoutMs);
  }

  async scrollLinkToHttpsCloudShureComIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsCloudShureCom));
  }

  async doubleClickLinkToEnIn(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnIn));
  }

  async longPressLinkToEnIn(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnIn));
  }

  async expectLinkToEnInHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnIn), expected, timeoutMs);
  }

  async expectLinkToEnInContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnIn), substring, timeoutMs);
  }

  async expectLinkToEnInValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnIn), value, timeoutMs);
  }

  async expectLinkToEnInEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnIn), count, timeoutMs);
  }

  async scrollLinkToEnInIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnIn));
  }

  async longPressProducts(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.products));
  }

  async expectProductsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.products), timeoutMs);
  }

  async expectProductsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.products), expected, timeoutMs);
  }

  async expectProductsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.products), substring, timeoutMs);
  }

  async expectProductsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.products), value, timeoutMs);
  }

  async expectProductsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.products), timeoutMs);
  }

  async expectProductsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.products), timeoutMs);
  }

  async expectProductsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.products), timeoutMs);
  }

  async expectProductsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.products), timeoutMs);
  }

  async expectProductsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.products), timeoutMs);
  }

  async expectProductsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.products), count, timeoutMs);
  }

  async scrollProductsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.products));
  }

  async longPressDiscover(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.discover));
  }

  async expectDiscoverHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.discover), timeoutMs);
  }

  async expectDiscoverText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.discover), expected, timeoutMs);
  }

  async expectDiscoverContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.discover), substring, timeoutMs);
  }

  async expectDiscoverValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.discover), value, timeoutMs);
  }

  async expectDiscoverEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.discover), timeoutMs);
  }

  async expectDiscoverDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.discover), timeoutMs);
  }

  async expectDiscoverChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.discover), timeoutMs);
  }

  async expectDiscoverUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.discover), timeoutMs);
  }

  async expectDiscoverFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.discover), timeoutMs);
  }

  async expectDiscoverCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.discover), count, timeoutMs);
  }

  async scrollDiscoverIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.discover));
  }

  async longPressSupport(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.support));
  }

  async expectSupportHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.support), timeoutMs);
  }

  async expectSupportText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.support), expected, timeoutMs);
  }

  async expectSupportContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.support), substring, timeoutMs);
  }

  async expectSupportValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.support), value, timeoutMs);
  }

  async expectSupportEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.support), timeoutMs);
  }

  async expectSupportDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.support), timeoutMs);
  }

  async expectSupportChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.support), timeoutMs);
  }

  async expectSupportUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.support), timeoutMs);
  }

  async expectSupportFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.support), timeoutMs);
  }

  async expectSupportCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.support), count, timeoutMs);
  }

  async scrollSupportIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.support));
  }

  async typeTextSearch(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.search), value);
  }

  async expectSearchHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.search), timeoutMs);
  }

  async expectSearchText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.search), expected, timeoutMs);
  }

  async expectSearchContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.search), substring, timeoutMs);
  }

  async expectSearchValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.search), value, timeoutMs);
  }

  async expectSearchEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.search), timeoutMs);
  }

  async expectSearchDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.search), timeoutMs);
  }

  async expectSearchChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.search), timeoutMs);
  }

  async expectSearchUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.search), timeoutMs);
  }

  async expectSearchFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.search), timeoutMs);
  }

  async expectSearchCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.search), count, timeoutMs);
  }

  async scrollSearchIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.search));
  }

  async doubleClickSearchIcon(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.searchIcon));
  }

  async longPressSearchIcon(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.searchIcon));
  }

  async expectSearchIconHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.searchIcon), expected, timeoutMs);
  }

  async expectSearchIconContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.searchIcon), substring, timeoutMs);
  }

  async expectSearchIconValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.searchIcon), value, timeoutMs);
  }

  async expectSearchIconEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.searchIcon), count, timeoutMs);
  }

  async scrollSearchIconIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.searchIcon));
  }

  async doubleClickLinkToEnInApplications(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInApplications));
  }

  async longPressLinkToEnInApplications(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInApplications));
  }

  async expectLinkToEnInApplicationsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInApplications), timeoutMs);
  }

  async expectLinkToEnInApplicationsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInApplications), expected, timeoutMs);
  }

  async expectLinkToEnInApplicationsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInApplications), substring, timeoutMs);
  }

  async expectLinkToEnInApplicationsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInApplications), value, timeoutMs);
  }

  async expectLinkToEnInApplicationsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInApplications), timeoutMs);
  }

  async expectLinkToEnInApplicationsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInApplications), timeoutMs);
  }

  async expectLinkToEnInApplicationsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInApplications), timeoutMs);
  }

  async expectLinkToEnInApplicationsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInApplications), timeoutMs);
  }

  async expectLinkToEnInApplicationsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInApplications), timeoutMs);
  }

  async expectLinkToEnInApplicationsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInApplications), count, timeoutMs);
  }

  async scrollLinkToEnInApplicationsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInApplications));
  }

  async longPressPlayPauseVideo(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.playPauseVideo));
  }

  async expectPlayPauseVideoHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.playPauseVideo), timeoutMs);
  }

  async expectPlayPauseVideoText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.playPauseVideo), expected, timeoutMs);
  }

  async expectPlayPauseVideoContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.playPauseVideo), substring, timeoutMs);
  }

  async expectPlayPauseVideoValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.playPauseVideo), value, timeoutMs);
  }

  async expectPlayPauseVideoEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.playPauseVideo), timeoutMs);
  }

  async expectPlayPauseVideoDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.playPauseVideo), timeoutMs);
  }

  async expectPlayPauseVideoChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.playPauseVideo), timeoutMs);
  }

  async expectPlayPauseVideoUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.playPauseVideo), timeoutMs);
  }

  async expectPlayPauseVideoFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.playPauseVideo), timeoutMs);
  }

  async expectPlayPauseVideoCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.playPauseVideo), count, timeoutMs);
  }

  async scrollPlayPauseVideoIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.playPauseVideo));
  }

  async clickVocalMicrophones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.vocalMicrophones));
  }

  async doubleClickVocalMicrophones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.vocalMicrophones));
  }

  async longPressVocalMicrophones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.vocalMicrophones));
  }

  async expectVocalMicrophonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.vocalMicrophones), timeoutMs);
  }

  async expectVocalMicrophonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.vocalMicrophones), expected, timeoutMs);
  }

  async expectVocalMicrophonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.vocalMicrophones), substring, timeoutMs);
  }

  async expectVocalMicrophonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.vocalMicrophones), value, timeoutMs);
  }

  async expectVocalMicrophonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.vocalMicrophones), timeoutMs);
  }

  async expectVocalMicrophonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.vocalMicrophones), timeoutMs);
  }

  async expectVocalMicrophonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.vocalMicrophones), timeoutMs);
  }

  async expectVocalMicrophonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.vocalMicrophones), timeoutMs);
  }

  async expectVocalMicrophonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.vocalMicrophones), timeoutMs);
  }

  async expectVocalMicrophonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.vocalMicrophones), count, timeoutMs);
  }

  async scrollVocalMicrophonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.vocalMicrophones));
  }

  async doubleClickLinkToEnInProductsMicrophonesSm58(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58));
  }

  async longPressLinkToEnInProductsMicrophonesSm58(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58));
  }

  async expectLinkToEnInProductsMicrophonesSm58Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58), value, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMicrophonesSm58IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58));
  }

  async doubleClickLinkToEnInProductsMicrophonesNexadyne8(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8));
  }

  async longPressLinkToEnInProductsMicrophonesNexadyne8(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8));
  }

  async expectLinkToEnInProductsMicrophonesNexadyne8Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesNexadyne8Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesNexadyne8ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesNexadyne8Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8), value, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesNexadyne8Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesNexadyne8Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesNexadyne8Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesNexadyne8Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesNexadyne8Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesNexadyne8Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMicrophonesNexadyne8IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8));
  }

  async doubleClickLinkToEnInProductsWirelessSystems(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystems));
  }

  async longPressLinkToEnInProductsWirelessSystems(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystems));
  }

  async expectLinkToEnInProductsWirelessSystemsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystems), expected, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystems), substring, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystems), value, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystems), count, timeoutMs);
  }

  async scrollLinkToEnInProductsWirelessSystemsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystems));
  }

  async doubleClickLinkToEnInProductsMicrophonesSm58Link(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58Link));
  }

  async longPressLinkToEnInProductsMicrophonesSm58Link(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58Link));
  }

  async expectLinkToEnInProductsMicrophonesSm58LinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58Link), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58LinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58Link), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58LinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58Link), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58LinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58Link), value, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58LinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58Link), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58LinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58Link), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58LinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58Link), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58LinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58Link), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58LinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58Link), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58LinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58Link), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMicrophonesSm58LinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58Link));
  }

  async doubleClickSM58LightGrayWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.sM58LightGrayWebp));
  }

  async longPressSM58LightGrayWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.sM58LightGrayWebp));
  }

  async expectSM58LightGrayWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.sM58LightGrayWebp), timeoutMs);
  }

  async expectSM58LightGrayWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.sM58LightGrayWebp), expected, timeoutMs);
  }

  async expectSM58LightGrayWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.sM58LightGrayWebp), substring, timeoutMs);
  }

  async expectSM58LightGrayWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.sM58LightGrayWebp), value, timeoutMs);
  }

  async expectSM58LightGrayWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.sM58LightGrayWebp), timeoutMs);
  }

  async expectSM58LightGrayWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.sM58LightGrayWebp), timeoutMs);
  }

  async expectSM58LightGrayWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.sM58LightGrayWebp), timeoutMs);
  }

  async expectSM58LightGrayWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.sM58LightGrayWebp), timeoutMs);
  }

  async expectSM58LightGrayWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.sM58LightGrayWebp), timeoutMs);
  }

  async expectSM58LightGrayWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.sM58LightGrayWebp), count, timeoutMs);
  }

  async scrollSM58LightGrayWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.sM58LightGrayWebp));
  }

  async clickGiveTheAudience58(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.giveTheAudience58));
  }

  async doubleClickGiveTheAudience58(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.giveTheAudience58));
  }

  async longPressGiveTheAudience58(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.giveTheAudience58));
  }

  async expectGiveTheAudience58Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.giveTheAudience58), timeoutMs);
  }

  async expectGiveTheAudience58Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.giveTheAudience58), expected, timeoutMs);
  }

  async expectGiveTheAudience58ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.giveTheAudience58), substring, timeoutMs);
  }

  async expectGiveTheAudience58Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.giveTheAudience58), value, timeoutMs);
  }

  async expectGiveTheAudience58Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.giveTheAudience58), timeoutMs);
  }

  async expectGiveTheAudience58Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.giveTheAudience58), timeoutMs);
  }

  async expectGiveTheAudience58Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.giveTheAudience58), timeoutMs);
  }

  async expectGiveTheAudience58Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.giveTheAudience58), timeoutMs);
  }

  async expectGiveTheAudience58Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.giveTheAudience58), timeoutMs);
  }

  async expectGiveTheAudience58Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.giveTheAudience58), count, timeoutMs);
  }

  async scrollGiveTheAudience58IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.giveTheAudience58));
  }

  async doubleClickLinkToEnInProductsMicrophonesSm58LinkToEnInProductsMicrop(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58LinkToEnInProductsMicrop));
  }

  async longPressLinkToEnInProductsMicrophonesSm58LinkToEnInProductsMicrop(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58LinkToEnInProductsMicrop));
  }

  async expectLinkToEnInProductsMicrophonesSm58LinkToEnInProductsMicropHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58LinkToEnInProductsMicrop), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58LinkToEnInProductsMicropText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58LinkToEnInProductsMicrop), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58LinkToEnInProductsMicropContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58LinkToEnInProductsMicrop), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58LinkToEnInProductsMicropValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58LinkToEnInProductsMicrop), value, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58LinkToEnInProductsMicropEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58LinkToEnInProductsMicrop), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58LinkToEnInProductsMicropDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58LinkToEnInProductsMicrop), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58LinkToEnInProductsMicropChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58LinkToEnInProductsMicrop), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58LinkToEnInProductsMicropUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58LinkToEnInProductsMicrop), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58LinkToEnInProductsMicropFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58LinkToEnInProductsMicrop), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58LinkToEnInProductsMicropCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58LinkToEnInProductsMicrop), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMicrophonesSm58LinkToEnInProductsMicropIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesSm58LinkToEnInProductsMicrop));
  }

  async doubleClickLinkToEnInProductsMicrophonesNexadyne8Link(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8Link));
  }

  async longPressLinkToEnInProductsMicrophonesNexadyne8Link(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8Link));
  }

  async expectLinkToEnInProductsMicrophonesNexadyne8LinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8Link), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesNexadyne8LinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8Link), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesNexadyne8LinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8Link), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesNexadyne8LinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8Link), value, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesNexadyne8LinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8Link), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesNexadyne8LinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8Link), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesNexadyne8LinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8Link), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesNexadyne8LinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8Link), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesNexadyne8LinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8Link), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesNexadyne8LinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8Link), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMicrophonesNexadyne8LinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8Link));
  }

  async doubleClickNexadyneEnvironmentStageGear3855Webp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.nexadyneEnvironmentStageGear3855Webp));
  }

  async longPressNexadyneEnvironmentStageGear3855Webp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.nexadyneEnvironmentStageGear3855Webp));
  }

  async expectNexadyneEnvironmentStageGear3855WebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.nexadyneEnvironmentStageGear3855Webp), timeoutMs);
  }

  async expectNexadyneEnvironmentStageGear3855WebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.nexadyneEnvironmentStageGear3855Webp), expected, timeoutMs);
  }

  async expectNexadyneEnvironmentStageGear3855WebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.nexadyneEnvironmentStageGear3855Webp), substring, timeoutMs);
  }

  async expectNexadyneEnvironmentStageGear3855WebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.nexadyneEnvironmentStageGear3855Webp), value, timeoutMs);
  }

  async expectNexadyneEnvironmentStageGear3855WebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.nexadyneEnvironmentStageGear3855Webp), timeoutMs);
  }

  async expectNexadyneEnvironmentStageGear3855WebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.nexadyneEnvironmentStageGear3855Webp), timeoutMs);
  }

  async expectNexadyneEnvironmentStageGear3855WebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.nexadyneEnvironmentStageGear3855Webp), timeoutMs);
  }

  async expectNexadyneEnvironmentStageGear3855WebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.nexadyneEnvironmentStageGear3855Webp), timeoutMs);
  }

  async expectNexadyneEnvironmentStageGear3855WebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.nexadyneEnvironmentStageGear3855Webp), timeoutMs);
  }

  async expectNexadyneEnvironmentStageGear3855WebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.nexadyneEnvironmentStageGear3855Webp), count, timeoutMs);
  }

  async scrollNexadyneEnvironmentStageGear3855WebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.nexadyneEnvironmentStageGear3855Webp));
  }

  async clickYourVoiceTheWay(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.yourVoiceTheWay));
  }

  async doubleClickYourVoiceTheWay(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.yourVoiceTheWay));
  }

  async longPressYourVoiceTheWay(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.yourVoiceTheWay));
  }

  async expectYourVoiceTheWayHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.yourVoiceTheWay), timeoutMs);
  }

  async expectYourVoiceTheWayText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.yourVoiceTheWay), expected, timeoutMs);
  }

  async expectYourVoiceTheWayContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.yourVoiceTheWay), substring, timeoutMs);
  }

  async expectYourVoiceTheWayValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.yourVoiceTheWay), value, timeoutMs);
  }

  async expectYourVoiceTheWayEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.yourVoiceTheWay), timeoutMs);
  }

  async expectYourVoiceTheWayDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.yourVoiceTheWay), timeoutMs);
  }

  async expectYourVoiceTheWayChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.yourVoiceTheWay), timeoutMs);
  }

  async expectYourVoiceTheWayUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.yourVoiceTheWay), timeoutMs);
  }

  async expectYourVoiceTheWayFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.yourVoiceTheWay), timeoutMs);
  }

  async expectYourVoiceTheWayCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.yourVoiceTheWay), count, timeoutMs);
  }

  async scrollYourVoiceTheWayIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.yourVoiceTheWay));
  }

  async doubleClickLinkToEnInProductsMicrophonesNexadyne8LinkToEnInProductsMicrop(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8LinkToEnInProductsMicrop));
  }

  async longPressLinkToEnInProductsMicrophonesNexadyne8LinkToEnInProductsMicrop(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8LinkToEnInProductsMicrop));
  }

  async expectLinkToEnInProductsMicrophonesNexadyne8LinkToEnInProductsMicropHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8LinkToEnInProductsMicrop), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesNexadyne8LinkToEnInProductsMicropText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8LinkToEnInProductsMicrop), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesNexadyne8LinkToEnInProductsMicropContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8LinkToEnInProductsMicrop), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesNexadyne8LinkToEnInProductsMicropValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8LinkToEnInProductsMicrop), value, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesNexadyne8LinkToEnInProductsMicropEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8LinkToEnInProductsMicrop), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesNexadyne8LinkToEnInProductsMicropDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8LinkToEnInProductsMicrop), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesNexadyne8LinkToEnInProductsMicropChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8LinkToEnInProductsMicrop), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesNexadyne8LinkToEnInProductsMicropUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8LinkToEnInProductsMicrop), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesNexadyne8LinkToEnInProductsMicropFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8LinkToEnInProductsMicrop), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesNexadyne8LinkToEnInProductsMicropCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8LinkToEnInProductsMicrop), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMicrophonesNexadyne8LinkToEnInProductsMicropIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophonesNexadyne8LinkToEnInProductsMicrop));
  }

  async doubleClickLinkToEnInProductsWirelessSystemsLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystemsLink));
  }

  async longPressLinkToEnInProductsWirelessSystemsLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystemsLink));
  }

  async expectLinkToEnInProductsWirelessSystemsLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystemsLink), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystemsLink), expected, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystemsLink), substring, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystemsLink), value, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystemsLink), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystemsLink), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystemsLink), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystemsLink), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystemsLink), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystemsLink), count, timeoutMs);
  }

  async scrollLinkToEnInProductsWirelessSystemsLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystemsLink));
  }

  async doubleClickBlxRefreshVocalistSM58216x9Webp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.blxRefreshVocalistSM58216x9Webp));
  }

  async longPressBlxRefreshVocalistSM58216x9Webp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.blxRefreshVocalistSM58216x9Webp));
  }

  async expectBlxRefreshVocalistSM58216x9WebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.blxRefreshVocalistSM58216x9Webp), timeoutMs);
  }

  async expectBlxRefreshVocalistSM58216x9WebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.blxRefreshVocalistSM58216x9Webp), expected, timeoutMs);
  }

  async expectBlxRefreshVocalistSM58216x9WebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.blxRefreshVocalistSM58216x9Webp), substring, timeoutMs);
  }

  async expectBlxRefreshVocalistSM58216x9WebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.blxRefreshVocalistSM58216x9Webp), value, timeoutMs);
  }

  async expectBlxRefreshVocalistSM58216x9WebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.blxRefreshVocalistSM58216x9Webp), timeoutMs);
  }

  async expectBlxRefreshVocalistSM58216x9WebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.blxRefreshVocalistSM58216x9Webp), timeoutMs);
  }

  async expectBlxRefreshVocalistSM58216x9WebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.blxRefreshVocalistSM58216x9Webp), timeoutMs);
  }

  async expectBlxRefreshVocalistSM58216x9WebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.blxRefreshVocalistSM58216x9Webp), timeoutMs);
  }

  async expectBlxRefreshVocalistSM58216x9WebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.blxRefreshVocalistSM58216x9Webp), timeoutMs);
  }

  async expectBlxRefreshVocalistSM58216x9WebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.blxRefreshVocalistSM58216x9Webp), count, timeoutMs);
  }

  async scrollBlxRefreshVocalistSM58216x9WebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.blxRefreshVocalistSM58216x9Webp));
  }

  async clickExtraordinarySoundWithoutWires(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.extraordinarySoundWithoutWires));
  }

  async doubleClickExtraordinarySoundWithoutWires(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.extraordinarySoundWithoutWires));
  }

  async longPressExtraordinarySoundWithoutWires(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.extraordinarySoundWithoutWires));
  }

  async expectExtraordinarySoundWithoutWiresHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.extraordinarySoundWithoutWires), timeoutMs);
  }

  async expectExtraordinarySoundWithoutWiresText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.extraordinarySoundWithoutWires), expected, timeoutMs);
  }

  async expectExtraordinarySoundWithoutWiresContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.extraordinarySoundWithoutWires), substring, timeoutMs);
  }

  async expectExtraordinarySoundWithoutWiresValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.extraordinarySoundWithoutWires), value, timeoutMs);
  }

  async expectExtraordinarySoundWithoutWiresEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.extraordinarySoundWithoutWires), timeoutMs);
  }

  async expectExtraordinarySoundWithoutWiresDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.extraordinarySoundWithoutWires), timeoutMs);
  }

  async expectExtraordinarySoundWithoutWiresChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.extraordinarySoundWithoutWires), timeoutMs);
  }

  async expectExtraordinarySoundWithoutWiresUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.extraordinarySoundWithoutWires), timeoutMs);
  }

  async expectExtraordinarySoundWithoutWiresFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.extraordinarySoundWithoutWires), timeoutMs);
  }

  async expectExtraordinarySoundWithoutWiresCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.extraordinarySoundWithoutWires), count, timeoutMs);
  }

  async scrollExtraordinarySoundWithoutWiresIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.extraordinarySoundWithoutWires));
  }

  async doubleClickLinkToEnInProductsWirelessSystemsLinkToEnInProductsWirele(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystemsLinkToEnInProductsWirele));
  }

  async longPressLinkToEnInProductsWirelessSystemsLinkToEnInProductsWirele(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystemsLinkToEnInProductsWirele));
  }

  async expectLinkToEnInProductsWirelessSystemsLinkToEnInProductsWireleHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystemsLinkToEnInProductsWirele), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsLinkToEnInProductsWireleText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystemsLinkToEnInProductsWirele), expected, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsLinkToEnInProductsWireleContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystemsLinkToEnInProductsWirele), substring, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsLinkToEnInProductsWireleValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystemsLinkToEnInProductsWirele), value, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsLinkToEnInProductsWireleEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystemsLinkToEnInProductsWirele), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsLinkToEnInProductsWireleDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystemsLinkToEnInProductsWirele), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsLinkToEnInProductsWireleChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystemsLinkToEnInProductsWirele), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsLinkToEnInProductsWireleUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystemsLinkToEnInProductsWirele), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsLinkToEnInProductsWireleFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystemsLinkToEnInProductsWirele), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsLinkToEnInProductsWireleCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystemsLinkToEnInProductsWirele), count, timeoutMs);
  }

  async scrollLinkToEnInProductsWirelessSystemsLinkToEnInProductsWireleIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsWirelessSystemsLinkToEnInProductsWirele));
  }

  async clickRelatedArticles(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.relatedArticles));
  }

  async doubleClickRelatedArticles(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.relatedArticles));
  }

  async longPressRelatedArticles(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.relatedArticles));
  }

  async expectRelatedArticlesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.relatedArticles), timeoutMs);
  }

  async expectRelatedArticlesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.relatedArticles), expected, timeoutMs);
  }

  async expectRelatedArticlesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.relatedArticles), substring, timeoutMs);
  }

  async expectRelatedArticlesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.relatedArticles), value, timeoutMs);
  }

  async expectRelatedArticlesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.relatedArticles), timeoutMs);
  }

  async expectRelatedArticlesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.relatedArticles), timeoutMs);
  }

  async expectRelatedArticlesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.relatedArticles), timeoutMs);
  }

  async expectRelatedArticlesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.relatedArticles), timeoutMs);
  }

  async expectRelatedArticlesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.relatedArticles), timeoutMs);
  }

  async expectRelatedArticlesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.relatedArticles), count, timeoutMs);
  }

  async scrollRelatedArticlesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.relatedArticles));
  }

  async doubleClickLinkToEnInInsightsHowToChooseTheBestMicrophoneForVocals(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsightsHowToChooseTheBestMicrophoneForVocals));
  }

  async longPressLinkToEnInInsightsHowToChooseTheBestMicrophoneForVocals(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsightsHowToChooseTheBestMicrophoneForVocals));
  }

  async expectLinkToEnInInsightsHowToChooseTheBestMicrophoneForVocalsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsightsHowToChooseTheBestMicrophoneForVocals), timeoutMs);
  }

  async expectLinkToEnInInsightsHowToChooseTheBestMicrophoneForVocalsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsightsHowToChooseTheBestMicrophoneForVocals), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsHowToChooseTheBestMicrophoneForVocalsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsightsHowToChooseTheBestMicrophoneForVocals), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsHowToChooseTheBestMicrophoneForVocalsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsightsHowToChooseTheBestMicrophoneForVocals), value, timeoutMs);
  }

  async expectLinkToEnInInsightsHowToChooseTheBestMicrophoneForVocalsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsightsHowToChooseTheBestMicrophoneForVocals), timeoutMs);
  }

  async expectLinkToEnInInsightsHowToChooseTheBestMicrophoneForVocalsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsightsHowToChooseTheBestMicrophoneForVocals), timeoutMs);
  }

  async expectLinkToEnInInsightsHowToChooseTheBestMicrophoneForVocalsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsightsHowToChooseTheBestMicrophoneForVocals), timeoutMs);
  }

  async expectLinkToEnInInsightsHowToChooseTheBestMicrophoneForVocalsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsightsHowToChooseTheBestMicrophoneForVocals), timeoutMs);
  }

  async expectLinkToEnInInsightsHowToChooseTheBestMicrophoneForVocalsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsightsHowToChooseTheBestMicrophoneForVocals), timeoutMs);
  }

  async expectLinkToEnInInsightsHowToChooseTheBestMicrophoneForVocalsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsightsHowToChooseTheBestMicrophoneForVocals), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsHowToChooseTheBestMicrophoneForVocalsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsightsHowToChooseTheBestMicrophoneForVocals));
  }

  async doubleClickWiredSM5803Webp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.wiredSM5803Webp));
  }

  async longPressWiredSM5803Webp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.wiredSM5803Webp));
  }

  async expectWiredSM5803WebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.wiredSM5803Webp), timeoutMs);
  }

  async expectWiredSM5803WebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.wiredSM5803Webp), expected, timeoutMs);
  }

  async expectWiredSM5803WebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.wiredSM5803Webp), substring, timeoutMs);
  }

  async expectWiredSM5803WebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.wiredSM5803Webp), value, timeoutMs);
  }

  async expectWiredSM5803WebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.wiredSM5803Webp), timeoutMs);
  }

  async expectWiredSM5803WebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.wiredSM5803Webp), timeoutMs);
  }

  async expectWiredSM5803WebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.wiredSM5803Webp), timeoutMs);
  }

  async expectWiredSM5803WebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.wiredSM5803Webp), timeoutMs);
  }

  async expectWiredSM5803WebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.wiredSM5803Webp), timeoutMs);
  }

  async expectWiredSM5803WebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.wiredSM5803Webp), count, timeoutMs);
  }

  async scrollWiredSM5803WebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.wiredSM5803Webp));
  }

  async clickHowToChooseThe(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.howToChooseThe));
  }

  async doubleClickHowToChooseThe(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.howToChooseThe));
  }

  async longPressHowToChooseThe(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.howToChooseThe));
  }

  async expectHowToChooseTheHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.howToChooseThe), timeoutMs);
  }

  async expectHowToChooseTheText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.howToChooseThe), expected, timeoutMs);
  }

  async expectHowToChooseTheContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.howToChooseThe), substring, timeoutMs);
  }

  async expectHowToChooseTheValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.howToChooseThe), value, timeoutMs);
  }

  async expectHowToChooseTheEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.howToChooseThe), timeoutMs);
  }

  async expectHowToChooseTheDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.howToChooseThe), timeoutMs);
  }

  async expectHowToChooseTheChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.howToChooseThe), timeoutMs);
  }

  async expectHowToChooseTheUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.howToChooseThe), timeoutMs);
  }

  async expectHowToChooseTheFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.howToChooseThe), timeoutMs);
  }

  async expectHowToChooseTheCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.howToChooseThe), count, timeoutMs);
  }

  async scrollHowToChooseTheIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.howToChooseThe));
  }

  async doubleClickReadMore(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.readMore));
  }

  async longPressReadMore(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.readMore));
  }

  async expectReadMoreHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.readMore), timeoutMs);
  }

  async expectReadMoreText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.readMore), expected, timeoutMs);
  }

  async expectReadMoreContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.readMore), substring, timeoutMs);
  }

  async expectReadMoreValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.readMore), value, timeoutMs);
  }

  async expectReadMoreEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.readMore), timeoutMs);
  }

  async expectReadMoreDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.readMore), timeoutMs);
  }

  async expectReadMoreChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.readMore), timeoutMs);
  }

  async expectReadMoreUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.readMore), timeoutMs);
  }

  async expectReadMoreFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.readMore), timeoutMs);
  }

  async expectReadMoreCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.readMore), count, timeoutMs);
  }

  async scrollReadMoreIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.readMore));
  }

  async doubleClickLinkToEnInInsightsHowToChooseTheRightWirelessMicrophoneSystem(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsightsHowToChooseTheRightWirelessMicrophoneSystem));
  }

  async longPressLinkToEnInInsightsHowToChooseTheRightWirelessMicrophoneSystem(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsightsHowToChooseTheRightWirelessMicrophoneSystem));
  }

  async expectLinkToEnInInsightsHowToChooseTheRightWirelessMicrophoneSystemHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsightsHowToChooseTheRightWirelessMicrophoneSystem), timeoutMs);
  }

  async expectLinkToEnInInsightsHowToChooseTheRightWirelessMicrophoneSystemText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsightsHowToChooseTheRightWirelessMicrophoneSystem), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsHowToChooseTheRightWirelessMicrophoneSystemContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsightsHowToChooseTheRightWirelessMicrophoneSystem), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsHowToChooseTheRightWirelessMicrophoneSystemValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsightsHowToChooseTheRightWirelessMicrophoneSystem), value, timeoutMs);
  }

  async expectLinkToEnInInsightsHowToChooseTheRightWirelessMicrophoneSystemEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsightsHowToChooseTheRightWirelessMicrophoneSystem), timeoutMs);
  }

  async expectLinkToEnInInsightsHowToChooseTheRightWirelessMicrophoneSystemDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsightsHowToChooseTheRightWirelessMicrophoneSystem), timeoutMs);
  }

  async expectLinkToEnInInsightsHowToChooseTheRightWirelessMicrophoneSystemChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsightsHowToChooseTheRightWirelessMicrophoneSystem), timeoutMs);
  }

  async expectLinkToEnInInsightsHowToChooseTheRightWirelessMicrophoneSystemUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsightsHowToChooseTheRightWirelessMicrophoneSystem), timeoutMs);
  }

  async expectLinkToEnInInsightsHowToChooseTheRightWirelessMicrophoneSystemFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsightsHowToChooseTheRightWirelessMicrophoneSystem), timeoutMs);
  }

  async expectLinkToEnInInsightsHowToChooseTheRightWirelessMicrophoneSystemCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsightsHowToChooseTheRightWirelessMicrophoneSystem), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsHowToChooseTheRightWirelessMicrophoneSystemIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsightsHowToChooseTheRightWirelessMicrophoneSystem));
  }

  async doubleClickGlxDPlusSM58CloseUpVocalistWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.glxDPlusSM58CloseUpVocalistWebp));
  }

  async longPressGlxDPlusSM58CloseUpVocalistWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.glxDPlusSM58CloseUpVocalistWebp));
  }

  async expectGlxDPlusSM58CloseUpVocalistWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.glxDPlusSM58CloseUpVocalistWebp), timeoutMs);
  }

  async expectGlxDPlusSM58CloseUpVocalistWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.glxDPlusSM58CloseUpVocalistWebp), expected, timeoutMs);
  }

  async expectGlxDPlusSM58CloseUpVocalistWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.glxDPlusSM58CloseUpVocalistWebp), substring, timeoutMs);
  }

  async expectGlxDPlusSM58CloseUpVocalistWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.glxDPlusSM58CloseUpVocalistWebp), value, timeoutMs);
  }

  async expectGlxDPlusSM58CloseUpVocalistWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.glxDPlusSM58CloseUpVocalistWebp), timeoutMs);
  }

  async expectGlxDPlusSM58CloseUpVocalistWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.glxDPlusSM58CloseUpVocalistWebp), timeoutMs);
  }

  async expectGlxDPlusSM58CloseUpVocalistWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.glxDPlusSM58CloseUpVocalistWebp), timeoutMs);
  }

  async expectGlxDPlusSM58CloseUpVocalistWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.glxDPlusSM58CloseUpVocalistWebp), timeoutMs);
  }

  async expectGlxDPlusSM58CloseUpVocalistWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.glxDPlusSM58CloseUpVocalistWebp), timeoutMs);
  }

  async expectGlxDPlusSM58CloseUpVocalistWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.glxDPlusSM58CloseUpVocalistWebp), count, timeoutMs);
  }

  async scrollGlxDPlusSM58CloseUpVocalistWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.glxDPlusSM58CloseUpVocalistWebp));
  }

  async clickHowToChooseThe2(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.howToChooseThe2));
  }

  async doubleClickHowToChooseThe2(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.howToChooseThe2));
  }

  async longPressHowToChooseThe2(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.howToChooseThe2));
  }

  async expectHowToChooseThe2Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.howToChooseThe2), timeoutMs);
  }

  async expectHowToChooseThe2Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.howToChooseThe2), expected, timeoutMs);
  }

  async expectHowToChooseThe2ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.howToChooseThe2), substring, timeoutMs);
  }

  async expectHowToChooseThe2Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.howToChooseThe2), value, timeoutMs);
  }

  async expectHowToChooseThe2Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.howToChooseThe2), timeoutMs);
  }

  async expectHowToChooseThe2Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.howToChooseThe2), timeoutMs);
  }

  async expectHowToChooseThe2Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.howToChooseThe2), timeoutMs);
  }

  async expectHowToChooseThe2Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.howToChooseThe2), timeoutMs);
  }

  async expectHowToChooseThe2Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.howToChooseThe2), timeoutMs);
  }

  async expectHowToChooseThe2Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.howToChooseThe2), count, timeoutMs);
  }

  async scrollHowToChooseThe2IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.howToChooseThe2));
  }

  async doubleClickReadMoreLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.readMoreLink));
  }

  async longPressReadMoreLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.readMoreLink));
  }

  async expectReadMoreLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.readMoreLink), timeoutMs);
  }

  async expectReadMoreLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.readMoreLink), expected, timeoutMs);
  }

  async expectReadMoreLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.readMoreLink), substring, timeoutMs);
  }

  async expectReadMoreLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.readMoreLink), value, timeoutMs);
  }

  async expectReadMoreLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.readMoreLink), timeoutMs);
  }

  async expectReadMoreLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.readMoreLink), timeoutMs);
  }

  async expectReadMoreLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.readMoreLink), timeoutMs);
  }

  async expectReadMoreLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.readMoreLink), timeoutMs);
  }

  async expectReadMoreLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.readMoreLink), timeoutMs);
  }

  async expectReadMoreLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.readMoreLink), count, timeoutMs);
  }

  async scrollReadMoreLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.readMoreLink));
  }

  async clickMicrophonesForVocalists(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.microphonesForVocalists));
  }

  async doubleClickMicrophonesForVocalists(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.microphonesForVocalists));
  }

  async longPressMicrophonesForVocalists(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.microphonesForVocalists));
  }

  async expectMicrophonesForVocalistsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.microphonesForVocalists), timeoutMs);
  }

  async expectMicrophonesForVocalistsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.microphonesForVocalists), expected, timeoutMs);
  }

  async expectMicrophonesForVocalistsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.microphonesForVocalists), substring, timeoutMs);
  }

  async expectMicrophonesForVocalistsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.microphonesForVocalists), value, timeoutMs);
  }

  async expectMicrophonesForVocalistsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.microphonesForVocalists), timeoutMs);
  }

  async expectMicrophonesForVocalistsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.microphonesForVocalists), timeoutMs);
  }

  async expectMicrophonesForVocalistsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.microphonesForVocalists), timeoutMs);
  }

  async expectMicrophonesForVocalistsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.microphonesForVocalists), timeoutMs);
  }

  async expectMicrophonesForVocalistsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.microphonesForVocalists), timeoutMs);
  }

  async expectMicrophonesForVocalistsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.microphonesForVocalists), count, timeoutMs);
  }

  async scrollMicrophonesForVocalistsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.microphonesForVocalists));
  }

  async doubleClickNewNexadyne8Dynamic(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.newNexadyne8Dynamic));
  }

  async longPressNewNexadyne8Dynamic(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.newNexadyne8Dynamic));
  }

  async expectNewNexadyne8DynamicHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.newNexadyne8Dynamic), timeoutMs);
  }

  async expectNewNexadyne8DynamicText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.newNexadyne8Dynamic), expected, timeoutMs);
  }

  async expectNewNexadyne8DynamicContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.newNexadyne8Dynamic), substring, timeoutMs);
  }

  async expectNewNexadyne8DynamicValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.newNexadyne8Dynamic), value, timeoutMs);
  }

  async expectNewNexadyne8DynamicEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.newNexadyne8Dynamic), timeoutMs);
  }

  async expectNewNexadyne8DynamicDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.newNexadyne8Dynamic), timeoutMs);
  }

  async expectNewNexadyne8DynamicChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.newNexadyne8Dynamic), timeoutMs);
  }

  async expectNewNexadyne8DynamicUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.newNexadyne8Dynamic), timeoutMs);
  }

  async expectNewNexadyne8DynamicFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.newNexadyne8Dynamic), timeoutMs);
  }

  async expectNewNexadyne8DynamicCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.newNexadyne8Dynamic), count, timeoutMs);
  }

  async scrollNewNexadyne8DynamicIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.newNexadyne8Dynamic));
  }

  async doubleClickBestSellersSM58Vocal(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.bestSellersSM58Vocal));
  }

  async longPressBestSellersSM58Vocal(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.bestSellersSM58Vocal));
  }

  async expectBestSellersSM58VocalHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.bestSellersSM58Vocal), timeoutMs);
  }

  async expectBestSellersSM58VocalText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.bestSellersSM58Vocal), expected, timeoutMs);
  }

  async expectBestSellersSM58VocalContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.bestSellersSM58Vocal), substring, timeoutMs);
  }

  async expectBestSellersSM58VocalValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.bestSellersSM58Vocal), value, timeoutMs);
  }

  async expectBestSellersSM58VocalEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.bestSellersSM58Vocal), timeoutMs);
  }

  async expectBestSellersSM58VocalDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.bestSellersSM58Vocal), timeoutMs);
  }

  async expectBestSellersSM58VocalChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.bestSellersSM58Vocal), timeoutMs);
  }

  async expectBestSellersSM58VocalUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.bestSellersSM58Vocal), timeoutMs);
  }

  async expectBestSellersSM58VocalFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.bestSellersSM58Vocal), timeoutMs);
  }

  async expectBestSellersSM58VocalCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.bestSellersSM58Vocal), count, timeoutMs);
  }

  async scrollBestSellersSM58VocalIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.bestSellersSM58Vocal));
  }

  async doubleClickBlxWirelessMicrophoneSystem(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.blxWirelessMicrophoneSystem));
  }

  async longPressBlxWirelessMicrophoneSystem(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.blxWirelessMicrophoneSystem));
  }

  async expectBlxWirelessMicrophoneSystemHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.blxWirelessMicrophoneSystem), timeoutMs);
  }

  async expectBlxWirelessMicrophoneSystemText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.blxWirelessMicrophoneSystem), expected, timeoutMs);
  }

  async expectBlxWirelessMicrophoneSystemContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.blxWirelessMicrophoneSystem), substring, timeoutMs);
  }

  async expectBlxWirelessMicrophoneSystemValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.blxWirelessMicrophoneSystem), value, timeoutMs);
  }

  async expectBlxWirelessMicrophoneSystemEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.blxWirelessMicrophoneSystem), timeoutMs);
  }

  async expectBlxWirelessMicrophoneSystemDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.blxWirelessMicrophoneSystem), timeoutMs);
  }

  async expectBlxWirelessMicrophoneSystemChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.blxWirelessMicrophoneSystem), timeoutMs);
  }

  async expectBlxWirelessMicrophoneSystemUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.blxWirelessMicrophoneSystem), timeoutMs);
  }

  async expectBlxWirelessMicrophoneSystemFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.blxWirelessMicrophoneSystem), timeoutMs);
  }

  async expectBlxWirelessMicrophoneSystemCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.blxWirelessMicrophoneSystem), count, timeoutMs);
  }

  async scrollBlxWirelessMicrophoneSystemIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.blxWirelessMicrophoneSystem));
  }

  async doubleClickGlxDDualBandDigital(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.glxDDualBandDigital));
  }

  async longPressGlxDDualBandDigital(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.glxDDualBandDigital));
  }

  async expectGlxDDualBandDigitalHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.glxDDualBandDigital), timeoutMs);
  }

  async expectGlxDDualBandDigitalText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.glxDDualBandDigital), expected, timeoutMs);
  }

  async expectGlxDDualBandDigitalContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.glxDDualBandDigital), substring, timeoutMs);
  }

  async expectGlxDDualBandDigitalValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.glxDDualBandDigital), value, timeoutMs);
  }

  async expectGlxDDualBandDigitalEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.glxDDualBandDigital), timeoutMs);
  }

  async expectGlxDDualBandDigitalDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.glxDDualBandDigital), timeoutMs);
  }

  async expectGlxDDualBandDigitalChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.glxDDualBandDigital), timeoutMs);
  }

  async expectGlxDDualBandDigitalUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.glxDDualBandDigital), timeoutMs);
  }

  async expectGlxDDualBandDigitalFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.glxDDualBandDigital), timeoutMs);
  }

  async expectGlxDDualBandDigitalCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.glxDDualBandDigital), count, timeoutMs);
  }

  async scrollGlxDDualBandDigitalIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.glxDDualBandDigital));
  }

  async doubleClickBestSellersSM7BVocal(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.bestSellersSM7BVocal));
  }

  async longPressBestSellersSM7BVocal(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.bestSellersSM7BVocal));
  }

  async expectBestSellersSM7BVocalHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.bestSellersSM7BVocal), timeoutMs);
  }

  async expectBestSellersSM7BVocalText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.bestSellersSM7BVocal), expected, timeoutMs);
  }

  async expectBestSellersSM7BVocalContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.bestSellersSM7BVocal), substring, timeoutMs);
  }

  async expectBestSellersSM7BVocalValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.bestSellersSM7BVocal), value, timeoutMs);
  }

  async expectBestSellersSM7BVocalEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.bestSellersSM7BVocal), timeoutMs);
  }

  async expectBestSellersSM7BVocalDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.bestSellersSM7BVocal), timeoutMs);
  }

  async expectBestSellersSM7BVocalChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.bestSellersSM7BVocal), timeoutMs);
  }

  async expectBestSellersSM7BVocalUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.bestSellersSM7BVocal), timeoutMs);
  }

  async expectBestSellersSM7BVocalFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.bestSellersSM7BVocal), timeoutMs);
  }

  async expectBestSellersSM7BVocalCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.bestSellersSM7BVocal), count, timeoutMs);
  }

  async scrollBestSellersSM7BVocalIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.bestSellersSM7BVocal));
  }

  async doubleClickBeta58AVocalMicrophone(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.beta58AVocalMicrophone));
  }

  async longPressBeta58AVocalMicrophone(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.beta58AVocalMicrophone));
  }

  async expectBeta58AVocalMicrophoneHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.beta58AVocalMicrophone), timeoutMs);
  }

  async expectBeta58AVocalMicrophoneText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.beta58AVocalMicrophone), expected, timeoutMs);
  }

  async expectBeta58AVocalMicrophoneContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.beta58AVocalMicrophone), substring, timeoutMs);
  }

  async expectBeta58AVocalMicrophoneValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.beta58AVocalMicrophone), value, timeoutMs);
  }

  async expectBeta58AVocalMicrophoneEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.beta58AVocalMicrophone), timeoutMs);
  }

  async expectBeta58AVocalMicrophoneDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.beta58AVocalMicrophone), timeoutMs);
  }

  async expectBeta58AVocalMicrophoneChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.beta58AVocalMicrophone), timeoutMs);
  }

  async expectBeta58AVocalMicrophoneUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.beta58AVocalMicrophone), timeoutMs);
  }

  async expectBeta58AVocalMicrophoneFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.beta58AVocalMicrophone), timeoutMs);
  }

  async expectBeta58AVocalMicrophoneCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.beta58AVocalMicrophone), count, timeoutMs);
  }

  async scrollBeta58AVocalMicrophoneIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.beta58AVocalMicrophone));
  }

  async doubleClickKSM11CardioidCondenserVocal(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.kSM11CardioidCondenserVocal));
  }

  async longPressKSM11CardioidCondenserVocal(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.kSM11CardioidCondenserVocal));
  }

  async expectKSM11CardioidCondenserVocalHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.kSM11CardioidCondenserVocal), timeoutMs);
  }

  async expectKSM11CardioidCondenserVocalText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.kSM11CardioidCondenserVocal), expected, timeoutMs);
  }

  async expectKSM11CardioidCondenserVocalContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.kSM11CardioidCondenserVocal), substring, timeoutMs);
  }

  async expectKSM11CardioidCondenserVocalValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.kSM11CardioidCondenserVocal), value, timeoutMs);
  }

  async expectKSM11CardioidCondenserVocalEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.kSM11CardioidCondenserVocal), timeoutMs);
  }

  async expectKSM11CardioidCondenserVocalDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.kSM11CardioidCondenserVocal), timeoutMs);
  }

  async expectKSM11CardioidCondenserVocalChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.kSM11CardioidCondenserVocal), timeoutMs);
  }

  async expectKSM11CardioidCondenserVocalUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.kSM11CardioidCondenserVocal), timeoutMs);
  }

  async expectKSM11CardioidCondenserVocalFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.kSM11CardioidCondenserVocal), timeoutMs);
  }

  async expectKSM11CardioidCondenserVocalCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.kSM11CardioidCondenserVocal), count, timeoutMs);
  }

  async scrollKSM11CardioidCondenserVocalIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.kSM11CardioidCondenserVocal));
  }

  async doubleClickKSM8DualdyneCardioidDynamic(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.kSM8DualdyneCardioidDynamic));
  }

  async longPressKSM8DualdyneCardioidDynamic(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.kSM8DualdyneCardioidDynamic));
  }

  async expectKSM8DualdyneCardioidDynamicHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.kSM8DualdyneCardioidDynamic), timeoutMs);
  }

  async expectKSM8DualdyneCardioidDynamicText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.kSM8DualdyneCardioidDynamic), expected, timeoutMs);
  }

  async expectKSM8DualdyneCardioidDynamicContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.kSM8DualdyneCardioidDynamic), substring, timeoutMs);
  }

  async expectKSM8DualdyneCardioidDynamicValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.kSM8DualdyneCardioidDynamic), value, timeoutMs);
  }

  async expectKSM8DualdyneCardioidDynamicEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.kSM8DualdyneCardioidDynamic), timeoutMs);
  }

  async expectKSM8DualdyneCardioidDynamicDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.kSM8DualdyneCardioidDynamic), timeoutMs);
  }

  async expectKSM8DualdyneCardioidDynamicChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.kSM8DualdyneCardioidDynamic), timeoutMs);
  }

  async expectKSM8DualdyneCardioidDynamicUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.kSM8DualdyneCardioidDynamic), timeoutMs);
  }

  async expectKSM8DualdyneCardioidDynamicFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.kSM8DualdyneCardioidDynamic), timeoutMs);
  }

  async expectKSM8DualdyneCardioidDynamicCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.kSM8DualdyneCardioidDynamic), count, timeoutMs);
  }

  async scrollKSM8DualdyneCardioidDynamicIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.kSM8DualdyneCardioidDynamic));
  }

  async longPressProductColorButtonKSM8DualdyneCardioidDynamic(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.productColorButtonKSM8DualdyneCardioidDynamic));
  }

  async expectProductColorButtonKSM8DualdyneCardioidDynamicHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.productColorButtonKSM8DualdyneCardioidDynamic), timeoutMs);
  }

  async expectProductColorButtonKSM8DualdyneCardioidDynamicText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.productColorButtonKSM8DualdyneCardioidDynamic), expected, timeoutMs);
  }

  async expectProductColorButtonKSM8DualdyneCardioidDynamicContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.productColorButtonKSM8DualdyneCardioidDynamic), substring, timeoutMs);
  }

  async expectProductColorButtonKSM8DualdyneCardioidDynamicValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.productColorButtonKSM8DualdyneCardioidDynamic), value, timeoutMs);
  }

  async expectProductColorButtonKSM8DualdyneCardioidDynamicEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.productColorButtonKSM8DualdyneCardioidDynamic), timeoutMs);
  }

  async expectProductColorButtonKSM8DualdyneCardioidDynamicDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.productColorButtonKSM8DualdyneCardioidDynamic), timeoutMs);
  }

  async expectProductColorButtonKSM8DualdyneCardioidDynamicChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.productColorButtonKSM8DualdyneCardioidDynamic), timeoutMs);
  }

  async expectProductColorButtonKSM8DualdyneCardioidDynamicUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.productColorButtonKSM8DualdyneCardioidDynamic), timeoutMs);
  }

  async expectProductColorButtonKSM8DualdyneCardioidDynamicFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.productColorButtonKSM8DualdyneCardioidDynamic), timeoutMs);
  }

  async expectProductColorButtonKSM8DualdyneCardioidDynamicCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.productColorButtonKSM8DualdyneCardioidDynamic), count, timeoutMs);
  }

  async scrollProductColorButtonKSM8DualdyneCardioidDynamicIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.productColorButtonKSM8DualdyneCardioidDynamic));
  }

  async doubleClickSM39CardioidSingingHeadset(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.sM39CardioidSingingHeadset));
  }

  async longPressSM39CardioidSingingHeadset(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.sM39CardioidSingingHeadset));
  }

  async expectSM39CardioidSingingHeadsetHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.sM39CardioidSingingHeadset), timeoutMs);
  }

  async expectSM39CardioidSingingHeadsetText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.sM39CardioidSingingHeadset), expected, timeoutMs);
  }

  async expectSM39CardioidSingingHeadsetContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.sM39CardioidSingingHeadset), substring, timeoutMs);
  }

  async expectSM39CardioidSingingHeadsetValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.sM39CardioidSingingHeadset), value, timeoutMs);
  }

  async expectSM39CardioidSingingHeadsetEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.sM39CardioidSingingHeadset), timeoutMs);
  }

  async expectSM39CardioidSingingHeadsetDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.sM39CardioidSingingHeadset), timeoutMs);
  }

  async expectSM39CardioidSingingHeadsetChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.sM39CardioidSingingHeadset), timeoutMs);
  }

  async expectSM39CardioidSingingHeadsetUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.sM39CardioidSingingHeadset), timeoutMs);
  }

  async expectSM39CardioidSingingHeadsetFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.sM39CardioidSingingHeadset), timeoutMs);
  }

  async expectSM39CardioidSingingHeadsetCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.sM39CardioidSingingHeadset), count, timeoutMs);
  }

  async scrollSM39CardioidSingingHeadsetIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.sM39CardioidSingingHeadset));
  }

  async longPressPreviousSlide(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.previousSlide));
  }

  async expectPreviousSlideHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.previousSlide), expected, timeoutMs);
  }

  async expectPreviousSlideContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.previousSlide), substring, timeoutMs);
  }

  async expectPreviousSlideValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.previousSlide), value, timeoutMs);
  }

  async expectPreviousSlideEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.previousSlide), count, timeoutMs);
  }

  async scrollPreviousSlideIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.previousSlide));
  }

  async longPressNextSlide(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.nextSlide));
  }

  async expectNextSlideHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.nextSlide), expected, timeoutMs);
  }

  async expectNextSlideContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.nextSlide), substring, timeoutMs);
  }

  async expectNextSlideValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.nextSlide), value, timeoutMs);
  }

  async expectNextSlideEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.nextSlide), count, timeoutMs);
  }

  async scrollNextSlideIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.nextSlide));
  }

  async clickFindTheRightWireless(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.findTheRightWireless));
  }

  async doubleClickFindTheRightWireless(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.findTheRightWireless));
  }

  async longPressFindTheRightWireless(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.findTheRightWireless));
  }

  async expectFindTheRightWirelessHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.findTheRightWireless), timeoutMs);
  }

  async expectFindTheRightWirelessText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.findTheRightWireless), expected, timeoutMs);
  }

  async expectFindTheRightWirelessContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.findTheRightWireless), substring, timeoutMs);
  }

  async expectFindTheRightWirelessValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.findTheRightWireless), value, timeoutMs);
  }

  async expectFindTheRightWirelessEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.findTheRightWireless), timeoutMs);
  }

  async expectFindTheRightWirelessDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.findTheRightWireless), timeoutMs);
  }

  async expectFindTheRightWirelessChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.findTheRightWireless), timeoutMs);
  }

  async expectFindTheRightWirelessUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.findTheRightWireless), timeoutMs);
  }

  async expectFindTheRightWirelessFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.findTheRightWireless), timeoutMs);
  }

  async expectFindTheRightWirelessCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.findTheRightWireless), count, timeoutMs);
  }

  async scrollFindTheRightWirelessIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.findTheRightWireless));
  }

  async clickPlanningYourNextTour(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.planningYourNextTour));
  }

  async doubleClickPlanningYourNextTour(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.planningYourNextTour));
  }

  async longPressPlanningYourNextTour(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.planningYourNextTour));
  }

  async expectPlanningYourNextTourHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.planningYourNextTour), timeoutMs);
  }

  async expectPlanningYourNextTourText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.planningYourNextTour), expected, timeoutMs);
  }

  async expectPlanningYourNextTourContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.planningYourNextTour), substring, timeoutMs);
  }

  async expectPlanningYourNextTourValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.planningYourNextTour), value, timeoutMs);
  }

  async expectPlanningYourNextTourEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.planningYourNextTour), timeoutMs);
  }

  async expectPlanningYourNextTourDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.planningYourNextTour), timeoutMs);
  }

  async expectPlanningYourNextTourChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.planningYourNextTour), timeoutMs);
  }

  async expectPlanningYourNextTourUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.planningYourNextTour), timeoutMs);
  }

  async expectPlanningYourNextTourFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.planningYourNextTour), timeoutMs);
  }

  async expectPlanningYourNextTourCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.planningYourNextTour), count, timeoutMs);
  }

  async scrollPlanningYourNextTourIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.planningYourNextTour));
  }

  async doubleClickLinkToEnInProductRequest(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductRequest));
  }

  async longPressLinkToEnInProductRequest(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductRequest));
  }

  async expectLinkToEnInProductRequestHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductRequest), timeoutMs);
  }

  async expectLinkToEnInProductRequestText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductRequest), expected, timeoutMs);
  }

  async expectLinkToEnInProductRequestContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductRequest), substring, timeoutMs);
  }

  async expectLinkToEnInProductRequestValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductRequest), value, timeoutMs);
  }

  async expectLinkToEnInProductRequestEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductRequest), timeoutMs);
  }

  async expectLinkToEnInProductRequestDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductRequest), timeoutMs);
  }

  async expectLinkToEnInProductRequestChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductRequest), timeoutMs);
  }

  async expectLinkToEnInProductRequestUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductRequest), timeoutMs);
  }

  async expectLinkToEnInProductRequestFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductRequest), timeoutMs);
  }

  async expectLinkToEnInProductRequestCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductRequest), count, timeoutMs);
  }

  async scrollLinkToEnInProductRequestIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductRequest));
  }

  async doubleClickLinkToHttpsStoreShureComInfoShipping(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoShipping));
  }

  async longPressLinkToHttpsStoreShureComInfoShipping(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoShipping));
  }

  async expectLinkToHttpsStoreShureComInfoShippingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoShipping), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoShipping), expected, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoShipping), substring, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoShipping), value, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoShipping), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoShipping), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoShipping), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoShipping), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoShipping), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoShipping), count, timeoutMs);
  }

  async scrollLinkToHttpsStoreShureComInfoShippingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoShipping));
  }

  async clickFreeShipping(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.freeShipping));
  }

  async doubleClickFreeShipping(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.freeShipping));
  }

  async longPressFreeShipping(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.freeShipping));
  }

  async expectFreeShippingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.freeShipping), timeoutMs);
  }

  async expectFreeShippingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.freeShipping), expected, timeoutMs);
  }

  async expectFreeShippingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.freeShipping), substring, timeoutMs);
  }

  async expectFreeShippingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.freeShipping), value, timeoutMs);
  }

  async expectFreeShippingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.freeShipping), timeoutMs);
  }

  async expectFreeShippingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.freeShipping), timeoutMs);
  }

  async expectFreeShippingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.freeShipping), timeoutMs);
  }

  async expectFreeShippingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.freeShipping), timeoutMs);
  }

  async expectFreeShippingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.freeShipping), timeoutMs);
  }

  async expectFreeShippingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.freeShipping), count, timeoutMs);
  }

  async scrollFreeShippingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.freeShipping));
  }

  async doubleClickLinkToHttpsStoreShureComInfoShippingLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoShippingLink));
  }

  async longPressLinkToHttpsStoreShureComInfoShippingLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoShippingLink));
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoShippingLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoShippingLink), expected, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoShippingLink), substring, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoShippingLink), value, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoShippingLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoShippingLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoShippingLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoShippingLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoShippingLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoShippingLink), count, timeoutMs);
  }

  async scrollLinkToHttpsStoreShureComInfoShippingLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoShippingLink));
  }

  async doubleClickLinkToHttpsStoreShureComInfoReturns(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoReturns));
  }

  async longPressLinkToHttpsStoreShureComInfoReturns(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoReturns));
  }

  async expectLinkToHttpsStoreShureComInfoReturnsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoReturns), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoReturns), expected, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoReturns), substring, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoReturns), value, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoReturns), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoReturns), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoReturns), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoReturns), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoReturns), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoReturns), count, timeoutMs);
  }

  async scrollLinkToHttpsStoreShureComInfoReturnsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoReturns));
  }

  async clickDayReturnPolicy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.dayReturnPolicy));
  }

  async doubleClickDayReturnPolicy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.dayReturnPolicy));
  }

  async longPressDayReturnPolicy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.dayReturnPolicy));
  }

  async expectDayReturnPolicyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.dayReturnPolicy), timeoutMs);
  }

  async expectDayReturnPolicyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.dayReturnPolicy), expected, timeoutMs);
  }

  async expectDayReturnPolicyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.dayReturnPolicy), substring, timeoutMs);
  }

  async expectDayReturnPolicyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.dayReturnPolicy), value, timeoutMs);
  }

  async expectDayReturnPolicyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.dayReturnPolicy), timeoutMs);
  }

  async expectDayReturnPolicyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.dayReturnPolicy), timeoutMs);
  }

  async expectDayReturnPolicyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.dayReturnPolicy), timeoutMs);
  }

  async expectDayReturnPolicyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.dayReturnPolicy), timeoutMs);
  }

  async expectDayReturnPolicyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.dayReturnPolicy), timeoutMs);
  }

  async expectDayReturnPolicyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.dayReturnPolicy), count, timeoutMs);
  }

  async scrollDayReturnPolicyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.dayReturnPolicy));
  }

  async doubleClickLinkToHttpsStoreShureComInfoReturnsLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoReturnsLink));
  }

  async longPressLinkToHttpsStoreShureComInfoReturnsLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoReturnsLink));
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoReturnsLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoReturnsLink), expected, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoReturnsLink), substring, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoReturnsLink), value, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoReturnsLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoReturnsLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoReturnsLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoReturnsLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoReturnsLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoReturnsLink), count, timeoutMs);
  }

  async scrollLinkToHttpsStoreShureComInfoReturnsLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsStoreShureComInfoReturnsLink));
  }

  async doubleClickLinkToEnInSupport(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupport));
  }

  async longPressLinkToEnInSupport(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupport));
  }

  async expectLinkToEnInSupportHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupport), expected, timeoutMs);
  }

  async expectLinkToEnInSupportContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupport), substring, timeoutMs);
  }

  async expectLinkToEnInSupportValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupport), value, timeoutMs);
  }

  async expectLinkToEnInSupportEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupport), count, timeoutMs);
  }

  async scrollLinkToEnInSupportIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupport));
  }

  async clickExpertTechSupport(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.expertTechSupport));
  }

  async doubleClickExpertTechSupport(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.expertTechSupport));
  }

  async longPressExpertTechSupport(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.expertTechSupport));
  }

  async expectExpertTechSupportHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.expertTechSupport), timeoutMs);
  }

  async expectExpertTechSupportText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.expertTechSupport), expected, timeoutMs);
  }

  async expectExpertTechSupportContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.expertTechSupport), substring, timeoutMs);
  }

  async expectExpertTechSupportValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.expertTechSupport), value, timeoutMs);
  }

  async expectExpertTechSupportEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.expertTechSupport), timeoutMs);
  }

  async expectExpertTechSupportDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.expertTechSupport), timeoutMs);
  }

  async expectExpertTechSupportChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.expertTechSupport), timeoutMs);
  }

  async expectExpertTechSupportUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.expertTechSupport), timeoutMs);
  }

  async expectExpertTechSupportFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.expertTechSupport), timeoutMs);
  }

  async expectExpertTechSupportCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.expertTechSupport), count, timeoutMs);
  }

  async scrollExpertTechSupportIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.expertTechSupport));
  }

  async doubleClickLinkToEnInSupportLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportLink));
  }

  async longPressLinkToEnInSupportLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportLink));
  }

  async expectLinkToEnInSupportLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportLink), timeoutMs);
  }

  async expectLinkToEnInSupportLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportLink), expected, timeoutMs);
  }

  async expectLinkToEnInSupportLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportLink), substring, timeoutMs);
  }

  async expectLinkToEnInSupportLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportLink), value, timeoutMs);
  }

  async expectLinkToEnInSupportLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportLink), timeoutMs);
  }

  async expectLinkToEnInSupportLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportLink), timeoutMs);
  }

  async expectLinkToEnInSupportLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportLink), timeoutMs);
  }

  async expectLinkToEnInSupportLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportLink), timeoutMs);
  }

  async expectLinkToEnInSupportLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportLink), timeoutMs);
  }

  async expectLinkToEnInSupportLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportLink), count, timeoutMs);
  }

  async scrollLinkToEnInSupportLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportLink));
  }

  async doubleClickLinkToEnInLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLink));
  }

  async longPressLinkToEnInLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLink));
  }

  async expectLinkToEnInLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLink), expected, timeoutMs);
  }

  async expectLinkToEnInLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLink), substring, timeoutMs);
  }

  async expectLinkToEnInLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLink), value, timeoutMs);
  }

  async expectLinkToEnInLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLink), count, timeoutMs);
  }

  async scrollLinkToEnInLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLink));
  }

  async clickStayConnected(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.stayConnected));
  }

  async doubleClickStayConnected(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.stayConnected));
  }

  async longPressStayConnected(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.stayConnected));
  }

  async expectStayConnectedHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.stayConnected), expected, timeoutMs);
  }

  async expectStayConnectedContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.stayConnected), substring, timeoutMs);
  }

  async expectStayConnectedValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.stayConnected), value, timeoutMs);
  }

  async expectStayConnectedEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.stayConnected), count, timeoutMs);
  }

  async scrollStayConnectedIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.stayConnected));
  }

  async doubleClickLinkToEnInNewsletter(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInNewsletter));
  }

  async longPressLinkToEnInNewsletter(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInNewsletter));
  }

  async expectLinkToEnInNewsletterHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInNewsletter), expected, timeoutMs);
  }

  async expectLinkToEnInNewsletterContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInNewsletter), substring, timeoutMs);
  }

  async expectLinkToEnInNewsletterValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInNewsletter), value, timeoutMs);
  }

  async expectLinkToEnInNewsletterEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInNewsletter), count, timeoutMs);
  }

  async scrollLinkToEnInNewsletterIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInNewsletter));
  }

  async longPressProductsButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.productsButton));
  }

  async expectProductsButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.productsButton), expected, timeoutMs);
  }

  async expectProductsButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.productsButton), substring, timeoutMs);
  }

  async expectProductsButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.productsButton), value, timeoutMs);
  }

  async expectProductsButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.productsButton), count, timeoutMs);
  }

  async scrollProductsButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.productsButton));
  }

  async doubleClickLinkToEnInProductsMicrophones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophones));
  }

  async longPressLinkToEnInProductsMicrophones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophones));
  }

  async expectLinkToEnInProductsMicrophonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophones), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophones), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophones), value, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophones), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMicrophonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMicrophones));
  }

  async doubleClickLinkToEnInProductsVideoConferencing(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsVideoConferencing));
  }

  async longPressLinkToEnInProductsVideoConferencing(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsVideoConferencing));
  }

  async expectLinkToEnInProductsVideoConferencingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsVideoConferencing), expected, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsVideoConferencing), substring, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsVideoConferencing), value, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsVideoConferencing), count, timeoutMs);
  }

  async scrollLinkToEnInProductsVideoConferencingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsVideoConferencing));
  }

  async doubleClickLinkToEnInProductsHeadphones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsHeadphones));
  }

  async longPressLinkToEnInProductsHeadphones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsHeadphones));
  }

  async expectLinkToEnInProductsHeadphonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsHeadphones), expected, timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsHeadphones), substring, timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsHeadphones), value, timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsHeadphones), count, timeoutMs);
  }

  async scrollLinkToEnInProductsHeadphonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsHeadphones));
  }

  async doubleClickLinkToEnInProductsEarphones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsEarphones));
  }

  async longPressLinkToEnInProductsEarphones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsEarphones));
  }

  async expectLinkToEnInProductsEarphonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsEarphones), expected, timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsEarphones), substring, timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsEarphones), value, timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsEarphones), count, timeoutMs);
  }

  async scrollLinkToEnInProductsEarphonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsEarphones));
  }

  async doubleClickLinkToEnInProductsInEarMonitoring(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsInEarMonitoring));
  }

  async longPressLinkToEnInProductsInEarMonitoring(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsInEarMonitoring));
  }

  async expectLinkToEnInProductsInEarMonitoringHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsInEarMonitoring), expected, timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsInEarMonitoring), substring, timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsInEarMonitoring), value, timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsInEarMonitoring), count, timeoutMs);
  }

  async scrollLinkToEnInProductsInEarMonitoringIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsInEarMonitoring));
  }

  async doubleClickLinkToEnInProductsMixers(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMixers));
  }

  async longPressLinkToEnInProductsMixers(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMixers));
  }

  async expectLinkToEnInProductsMixersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMixers), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMixersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMixers), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMixersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMixers), value, timeoutMs);
  }

  async expectLinkToEnInProductsMixersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMixers), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMixersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsMixers));
  }

  async doubleClickLinkToEnInProductsAccessories(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsAccessories));
  }

  async longPressLinkToEnInProductsAccessories(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsAccessories));
  }

  async expectLinkToEnInProductsAccessoriesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsAccessories), expected, timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsAccessories), substring, timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsAccessories), value, timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsAccessories), count, timeoutMs);
  }

  async scrollLinkToEnInProductsAccessoriesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsAccessories));
  }

  async doubleClickLinkToEnInProductsSoftware(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsSoftware));
  }

  async longPressLinkToEnInProductsSoftware(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsSoftware));
  }

  async expectLinkToEnInProductsSoftwareHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsSoftware), expected, timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsSoftware), substring, timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsSoftware), value, timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsSoftware), count, timeoutMs);
  }

  async scrollLinkToEnInProductsSoftwareIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProductsSoftware));
  }

  async doubleClickLinkToEnInProducts(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProducts));
  }

  async longPressLinkToEnInProducts(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProducts));
  }

  async expectLinkToEnInProductsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProducts), expected, timeoutMs);
  }

  async expectLinkToEnInProductsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProducts), substring, timeoutMs);
  }

  async expectLinkToEnInProductsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProducts), value, timeoutMs);
  }

  async expectLinkToEnInProductsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProducts), count, timeoutMs);
  }

  async scrollLinkToEnInProductsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInProducts));
  }

  async longPressAboutShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.aboutShure));
  }

  async expectAboutShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.aboutShure), expected, timeoutMs);
  }

  async expectAboutShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.aboutShure), substring, timeoutMs);
  }

  async expectAboutShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.aboutShure), value, timeoutMs);
  }

  async expectAboutShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.aboutShure), count, timeoutMs);
  }

  async scrollAboutShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.aboutShure));
  }

  async doubleClickLinkToEnInAboutUs(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUs));
  }

  async longPressLinkToEnInAboutUs(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUs));
  }

  async expectLinkToEnInAboutUsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUs), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUs), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUs), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUs), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUs));
  }

  async doubleClickLinkToEnInAboutUsHistory(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsHistory));
  }

  async longPressLinkToEnInAboutUsHistory(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsHistory));
  }

  async expectLinkToEnInAboutUsHistoryHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsHistory), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsHistory), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsHistory), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsHistory), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsHistoryIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsHistory));
  }

  async doubleClickLinkToEnInCareers(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInCareers));
  }

  async longPressLinkToEnInCareers(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInCareers));
  }

  async expectLinkToEnInCareersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInCareers), expected, timeoutMs);
  }

  async expectLinkToEnInCareersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInCareers), substring, timeoutMs);
  }

  async expectLinkToEnInCareersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInCareers), value, timeoutMs);
  }

  async expectLinkToEnInCareersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInCareers), count, timeoutMs);
  }

  async scrollLinkToEnInCareersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInCareers));
  }

  async doubleClickLinkToEnInAboutUsTheMixMatters(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async longPressLinkToEnInAboutUsTheMixMatters(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async expectLinkToEnInAboutUsTheMixMattersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsTheMixMatters), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsTheMixMatters), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsTheMixMatters), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsTheMixMatters), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsTheMixMattersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async doubleClickLinkToEnInAboutUsSustainability(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSustainability));
  }

  async longPressLinkToEnInAboutUsSustainability(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSustainability));
  }

  async expectLinkToEnInAboutUsSustainabilityHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSustainability), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSustainability), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSustainability), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSustainability), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsSustainabilityIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSustainability));
  }

  async doubleClickLinkToEnInPartners(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInPartners));
  }

  async longPressLinkToEnInPartners(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInPartners));
  }

  async expectLinkToEnInPartnersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInPartners), expected, timeoutMs);
  }

  async expectLinkToEnInPartnersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInPartners), substring, timeoutMs);
  }

  async expectLinkToEnInPartnersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInPartners), value, timeoutMs);
  }

  async expectLinkToEnInPartnersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInPartners), count, timeoutMs);
  }

  async scrollLinkToEnInPartnersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInPartners));
  }

  async doubleClickChangeCookiePreferences(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.changeCookiePreferences));
  }

  async longPressChangeCookiePreferences(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.changeCookiePreferences));
  }

  async expectChangeCookiePreferencesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.changeCookiePreferences), expected, timeoutMs);
  }

  async expectChangeCookiePreferencesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.changeCookiePreferences), substring, timeoutMs);
  }

  async expectChangeCookiePreferencesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.changeCookiePreferences), value, timeoutMs);
  }

  async expectChangeCookiePreferencesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.changeCookiePreferences), count, timeoutMs);
  }

  async scrollChangeCookiePreferencesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.changeCookiePreferences));
  }

  async doubleClickLinkToEnInLegalCandidatePrivacyPolicy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async longPressLinkToEnInLegalCandidatePrivacyPolicy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalCandidatePrivacyPolicy), expected, timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalCandidatePrivacyPolicy), substring, timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalCandidatePrivacyPolicy), value, timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalCandidatePrivacyPolicy), count, timeoutMs);
  }

  async scrollLinkToEnInLegalCandidatePrivacyPolicyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async longPressInsightsEvents(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.insightsEvents));
  }

  async expectInsightsEventsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.insightsEvents), expected, timeoutMs);
  }

  async expectInsightsEventsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.insightsEvents), substring, timeoutMs);
  }

  async expectInsightsEventsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.insightsEvents), value, timeoutMs);
  }

  async expectInsightsEventsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.insightsEvents), count, timeoutMs);
  }

  async scrollInsightsEventsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.insightsEvents));
  }

  async doubleClickLinkToEnInInsights(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsights));
  }

  async longPressLinkToEnInInsights(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsights));
  }

  async expectLinkToEnInInsightsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsights), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsights), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsights), value, timeoutMs);
  }

  async expectLinkToEnInInsightsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsights), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInInsights));
  }

  async doubleClickLinkToEnInNewsroom(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInNewsroom));
  }

  async longPressLinkToEnInNewsroom(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInNewsroom));
  }

  async expectLinkToEnInNewsroomHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInNewsroom), expected, timeoutMs);
  }

  async expectLinkToEnInNewsroomContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInNewsroom), substring, timeoutMs);
  }

  async expectLinkToEnInNewsroomValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInNewsroom), value, timeoutMs);
  }

  async expectLinkToEnInNewsroomEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInNewsroom), count, timeoutMs);
  }

  async scrollLinkToEnInNewsroomIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInNewsroom));
  }

  async doubleClickLinkToEnInEvents(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInEvents));
  }

  async longPressLinkToEnInEvents(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInEvents));
  }

  async expectLinkToEnInEventsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInEvents), expected, timeoutMs);
  }

  async expectLinkToEnInEventsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInEvents), substring, timeoutMs);
  }

  async expectLinkToEnInEventsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInEvents), value, timeoutMs);
  }

  async expectLinkToEnInEventsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInEvents), count, timeoutMs);
  }

  async scrollLinkToEnInEventsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInEvents));
  }

  async doubleClickLinkToEnInLivestream(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLivestream));
  }

  async longPressLinkToEnInLivestream(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLivestream));
  }

  async expectLinkToEnInLivestreamHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLivestream), expected, timeoutMs);
  }

  async expectLinkToEnInLivestreamContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLivestream), substring, timeoutMs);
  }

  async expectLinkToEnInLivestreamValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLivestream), value, timeoutMs);
  }

  async expectLinkToEnInLivestreamEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLivestream), count, timeoutMs);
  }

  async scrollLinkToEnInLivestreamIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLivestream));
  }

  async doubleClickLinkToEnInAboutUsSpectrum(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSpectrum));
  }

  async longPressLinkToEnInAboutUsSpectrum(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSpectrum));
  }

  async expectLinkToEnInAboutUsSpectrumHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSpectrum), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSpectrum), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSpectrum), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSpectrum), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsSpectrumIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSpectrum));
  }

  async longPressSupportButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.supportButton));
  }

  async expectSupportButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.supportButton), expected, timeoutMs);
  }

  async expectSupportButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.supportButton), substring, timeoutMs);
  }

  async expectSupportButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.supportButton), value, timeoutMs);
  }

  async expectSupportButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.supportButton), count, timeoutMs);
  }

  async scrollSupportButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.supportButton));
  }

  async doubleClickLinkToEnInSupportServiceRepair(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportServiceRepair));
  }

  async longPressLinkToEnInSupportServiceRepair(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportServiceRepair));
  }

  async expectLinkToEnInSupportServiceRepairHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportServiceRepair), expected, timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportServiceRepair), substring, timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportServiceRepair), value, timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportServiceRepair), count, timeoutMs);
  }

  async scrollLinkToEnInSupportServiceRepairIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportServiceRepair));
  }

  async doubleClickLinkToEnInSearch(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSearch));
  }

  async longPressLinkToEnInSearch(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSearch));
  }

  async expectLinkToEnInSearchHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSearch), expected, timeoutMs);
  }

  async expectLinkToEnInSearchContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSearch), substring, timeoutMs);
  }

  async expectLinkToEnInSearchValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSearch), value, timeoutMs);
  }

  async expectLinkToEnInSearchEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSearch), count, timeoutMs);
  }

  async scrollLinkToEnInSearchIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSearch));
  }

  async doubleClickLinkToEnInSupportTools(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportTools));
  }

  async longPressLinkToEnInSupportTools(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportTools));
  }

  async expectLinkToEnInSupportToolsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportTools), expected, timeoutMs);
  }

  async expectLinkToEnInSupportToolsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportTools), substring, timeoutMs);
  }

  async expectLinkToEnInSupportToolsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportTools), value, timeoutMs);
  }

  async expectLinkToEnInSupportToolsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportTools), count, timeoutMs);
  }

  async scrollLinkToEnInSupportToolsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportTools));
  }

  async doubleClickLinkToEnInShureAcademy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInShureAcademy));
  }

  async longPressLinkToEnInShureAcademy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInShureAcademy));
  }

  async expectLinkToEnInShureAcademyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInShureAcademy), expected, timeoutMs);
  }

  async expectLinkToEnInShureAcademyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInShureAcademy), substring, timeoutMs);
  }

  async expectLinkToEnInShureAcademyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInShureAcademy), value, timeoutMs);
  }

  async expectLinkToEnInShureAcademyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInShureAcademy), count, timeoutMs);
  }

  async scrollLinkToEnInShureAcademyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInShureAcademy));
  }

  async doubleClickLinkToEnInSupportDownloadsSoftwareFirmwareArchive(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async longPressLinkToEnInSupportDownloadsSoftwareFirmwareArchive(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), expected, timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), substring, timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), value, timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), count, timeoutMs);
  }

  async scrollLinkToEnInSupportDownloadsSoftwareFirmwareArchiveIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async doubleClickLinkToEnInSupportWarranty(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportWarranty));
  }

  async longPressLinkToEnInSupportWarranty(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportWarranty));
  }

  async expectLinkToEnInSupportWarrantyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportWarranty), expected, timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportWarranty), substring, timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportWarranty), value, timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportWarranty), count, timeoutMs);
  }

  async scrollLinkToEnInSupportWarrantyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportWarranty));
  }

  async doubleClickLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async longPressLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), expected, timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), substring, timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), value, timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), count, timeoutMs);
  }

  async scrollLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async doubleClickLinkToEnInAboutUsSecurity(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSecurity));
  }

  async longPressLinkToEnInAboutUsSecurity(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSecurity));
  }

  async expectLinkToEnInAboutUsSecurityHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSecurity), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSecurity), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSecurity), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSecurity), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsSecurityIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInAboutUsSecurity));
  }

  async doubleClickLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async longPressLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), expected, timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), substring, timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), value, timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), count, timeoutMs);
  }

  async scrollLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async doubleClickLinkToEnInSupportLinkToEnInSupport(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportLinkToEnInSupport));
  }

  async longPressLinkToEnInSupportLinkToEnInSupport(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportLinkToEnInSupport));
  }

  async expectLinkToEnInSupportLinkToEnInSupportHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportLinkToEnInSupport), expected, timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportLinkToEnInSupport), substring, timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportLinkToEnInSupport), value, timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportLinkToEnInSupport), count, timeoutMs);
  }

  async scrollLinkToEnInSupportLinkToEnInSupportIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInSupportLinkToEnInSupport));
  }

  async doubleClickLinkToHttpsWwwFacebookComShureinc(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async longPressLinkToHttpsWwwFacebookComShureinc(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async expectLinkToHttpsWwwFacebookComShureincHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwFacebookComShureinc), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwFacebookComShureinc), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwFacebookComShureinc), value, timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwFacebookComShureinc), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwFacebookComShureincIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async doubleClickLinkToHttpsTwitterComShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsTwitterComShure));
  }

  async longPressLinkToHttpsTwitterComShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsTwitterComShure));
  }

  async expectLinkToHttpsTwitterComShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsTwitterComShure), expected, timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsTwitterComShure), substring, timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsTwitterComShure), value, timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsTwitterComShure), count, timeoutMs);
  }

  async scrollLinkToHttpsTwitterComShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsTwitterComShure));
  }

  async doubleClickLinkToHttpsWwwInstagramComShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwInstagramComShure));
  }

  async longPressLinkToHttpsWwwInstagramComShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwInstagramComShure));
  }

  async expectLinkToHttpsWwwInstagramComShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwInstagramComShure), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwInstagramComShure), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwInstagramComShure), value, timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwInstagramComShure), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwInstagramComShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwInstagramComShure));
  }

  async doubleClickLinkToHttpsWwwLinkedinComCompanyShureIncorporated(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async longPressLinkToHttpsWwwLinkedinComCompanyShureIncorporated(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), value, timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwLinkedinComCompanyShureIncorporatedIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async doubleClickLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async longPressLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), expected, timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), substring, timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), value, timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), count, timeoutMs);
  }

  async scrollLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async doubleClickLinkToHttpsWwwYoutubeComUserShureinc(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async longPressLinkToHttpsWwwYoutubeComUserShureinc(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwYoutubeComUserShureinc), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwYoutubeComUserShureinc), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwYoutubeComUserShureinc), value, timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwYoutubeComUserShureinc), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwYoutubeComUserShureincIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async doubleClickLinkToHttpsWwwTiktokComShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwTiktokComShure));
  }

  async longPressLinkToHttpsWwwTiktokComShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwTiktokComShure));
  }

  async expectLinkToHttpsWwwTiktokComShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwTiktokComShure), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwTiktokComShure), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwTiktokComShure), value, timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwTiktokComShure), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwTiktokComShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToHttpsWwwTiktokComShure));
  }

  async doubleClickLinkToEnInLegalPrivacy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalPrivacy));
  }

  async longPressLinkToEnInLegalPrivacy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalPrivacy));
  }

  async expectLinkToEnInLegalPrivacyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalPrivacy), expected, timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalPrivacy), substring, timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalPrivacy), value, timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalPrivacy), count, timeoutMs);
  }

  async scrollLinkToEnInLegalPrivacyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalPrivacy));
  }

  async doubleClickLinkToEnInLegalTermsAndConditionsOfWebsiteUse(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async longPressLinkToEnInLegalTermsAndConditionsOfWebsiteUse(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), expected, timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), substring, timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), value, timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), count, timeoutMs);
  }

  async scrollLinkToEnInLegalTermsAndConditionsOfWebsiteUseIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async doubleClickLinkToEnInLegal(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegal));
  }

  async longPressLinkToEnInLegal(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegal));
  }

  async expectLinkToEnInLegalHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegal), expected, timeoutMs);
  }

  async expectLinkToEnInLegalContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegal), substring, timeoutMs);
  }

  async expectLinkToEnInLegalValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegal), value, timeoutMs);
  }

  async expectLinkToEnInLegalEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegal), count, timeoutMs);
  }

  async scrollLinkToEnInLegalIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegal));
  }

  async doubleClickLinkToEnInLegalImprint(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalImprint));
  }

  async longPressLinkToEnInLegalImprint(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalImprint));
  }

  async expectLinkToEnInLegalImprintHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalImprint), expected, timeoutMs);
  }

  async expectLinkToEnInLegalImprintContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalImprint), substring, timeoutMs);
  }

  async expectLinkToEnInLegalImprintValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalImprint), value, timeoutMs);
  }

  async expectLinkToEnInLegalImprintEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalImprint), count, timeoutMs);
  }

  async scrollLinkToEnInLegalImprintIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForVocalistsPage.L.linkToEnInLegalImprint));
  }

}
