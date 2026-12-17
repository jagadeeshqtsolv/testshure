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

export class LiveStreamingMicrophonesPage {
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
    liveStreamingMicrophones: { strategy: 'role' as const, value: 'Live Streaming Microphones', role: 'heading', level: 1, actionKind: 'text' as const },
    linkToEnInProductsMicrophonesMv7: { strategy: 'role' as const, value: 'Link to /en-IN/products/microphones/mv7', role: 'link', actionKind: 'link' as const },
    linkToEnInProductsMicrophonesSm7db: { strategy: 'role' as const, value: 'Link to /en-IN/products/microphones/sm7db', role: 'link', actionKind: 'link' as const },
    liveStreamingMicrophones2: { strategy: 'role' as const, value: 'Live Streaming Microphones', role: 'heading', level: 2, actionKind: 'text' as const },
    linkToEnInProductsMicrophonesSm7dbLink: { strategy: 'role' as const, value: 'Link to /en-IN/products/microphones/sm7db', role: 'link', actionKind: 'link' as const },
    sM7dBHeroBackBlackPortraitWebWebp: { strategy: 'altText' as const, value: 'SM7dB_Hero_Back_Black_Portrait_Web.webp', role: 'img', actionKind: 'generic' as const },
    builtInPreampBuiltOn: { strategy: 'role' as const, value: 'Built-in Preamp. Built On Legacy', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInProductsMicrophonesSm7dbLinkToEnInProductsMicrop: { strategy: 'role' as const, value: 'Link to /en-IN/products/microphones/sm7db', role: 'link', actionKind: 'link' as const },
    linkToEnInProductsMicrophonesMv7Link: { strategy: 'role' as const, value: 'Link to /en-IN/products/microphones/mv7', role: 'link', actionKind: 'link' as const },
    mV7BlackHeroCroppedWebWebp: { strategy: 'altText' as const, value: 'MV7-_Black_Hero_Cropped_Web.webp', role: 'img', actionKind: 'generic' as const },
    cutThroughTheStatic: { strategy: 'role' as const, value: 'Cut Through the Static – with a Real-time Denoiser', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInProductsMicrophonesMv7LinkToEnInProductsMicrop: { strategy: 'role' as const, value: 'Link to /en-IN/products/microphones/mv7', role: 'link', actionKind: 'link' as const },
    cardMV6Stills1BlackHeroExpandedWebp: { strategy: 'altText' as const, value: 'card_MV6_Stills_1_Black_Hero_Expanded.webp', role: 'img', actionKind: 'generic' as const },
    smartAudioThatAdapts: { strategy: 'role' as const, value: 'Smart audio that adapts to you', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInLink: { strategy: 'role' as const, value: 'Link to /en-IN', role: 'link', actionKind: 'link' as const },
    linkToEnInProductsMicrophonesSm7b: { strategy: 'role' as const, value: 'Link to /en-IN/products/microphones/sm7b', role: 'link', actionKind: 'link' as const },
    sM7BHeroHangingLeftWebWebp: { strategy: 'altText' as const, value: 'SM7B_HERO_HANGING_LEFT_web.webp', role: 'img', actionKind: 'generic' as const },
    simplyTheFirstChoice: { strategy: 'role' as const, value: 'Simply the First Choice for Voice', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInProductsMicrophonesSm7bLink: { strategy: 'role' as const, value: 'Link to /en-IN/products/microphones/sm7b', role: 'link', actionKind: 'link' as const },
    mV7WhiteStreamerImogenSpeakingCloseUpWebWebp: { strategy: 'altText' as const, value: 'MV7 _White_Streamer_Imogen_Speaking_Close_up_Web.webp', role: 'img', actionKind: 'generic' as const },
    mikedUpLiveStreaming: { strategy: 'role' as const, value: 'Miked-Up Live-streaming', role: 'heading', level: 2, actionKind: 'text' as const },
    linkToHttpsShureWidenNetSRmbg2lljg8MikedUpLivestreaming: { strategy: 'role' as const, value: 'Link to https://shure.widen.net/s/rmbg2lljg8/miked-up-livestreaming ', role: 'link', actionKind: 'link' as const },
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
    linkToEnInLinkToEnIn: { strategy: 'role' as const, value: 'Link to /en-IN', role: 'link', actionKind: 'link' as const },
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
  } as const;

  constructor(private readonly page: Page) {}

  async clickSkipToContent(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.skipToContent));
  }

  async doubleClickSkipToContent(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.skipToContent));
  }

  async expectSkipToContentVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.skipToContent), timeoutMs, soft);
  }

  async clickIndia(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.india));
  }

  async doubleClickIndia(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.india));
  }

  async expectIndiaVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.india), timeoutMs, soft);
  }

  async clickLinkToEnInPartnerLocator(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInPartnerLocator));
  }

  async expectLinkToEnInPartnerLocatorVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInPartnerLocator), timeoutMs, soft);
  }

  async clickLinkToHttpsCloudShureCom(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsCloudShureCom));
  }

  async expectLinkToHttpsCloudShureComVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsCloudShureCom), timeoutMs, soft);
  }

  async clickLinkToEnIn(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnIn));
  }

  async expectLinkToEnInVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnIn), timeoutMs, soft);
  }

  async clickProducts(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.products));
  }

  async doubleClickProducts(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.products));
  }

  async expectProductsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.products), timeoutMs, soft);
  }

  async clickDiscover(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.discover));
  }

  async doubleClickDiscover(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.discover));
  }

  async expectDiscoverVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.discover), timeoutMs, soft);
  }

  async clickSupport(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.support));
  }

  async doubleClickSupport(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.support));
  }

  async expectSupportVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.support), timeoutMs, soft);
  }

  async fillSearch(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.search), value);
  }

  async clearSearch(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.search));
  }

  async getSearchValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.search));
  }

  async expectSearchVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.search), timeoutMs, soft);
  }

  async clickSearchIcon(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.searchIcon));
  }

  async expectSearchIconVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.searchIcon), timeoutMs, soft);
  }

  async clickLinkToEnInApplications(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInApplications));
  }

  async expectLinkToEnInApplicationsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInApplications), timeoutMs, soft);
  }

  async clickPlayPauseVideo(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.playPauseVideo));
  }

  async doubleClickPlayPauseVideo(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.playPauseVideo));
  }

  async expectPlayPauseVideoVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.playPauseVideo), timeoutMs, soft);
  }

  async getInnerTextLiveStreamingMicrophones(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.liveStreamingMicrophones));
  }

  async expectLiveStreamingMicrophonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.liveStreamingMicrophones), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMicrophonesMv7(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7));
  }

  async expectLinkToEnInProductsMicrophonesMv7Visible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMicrophonesSm7db(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7db));
  }

  async expectLinkToEnInProductsMicrophonesSm7dbVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7db), timeoutMs, soft);
  }

  async getInnerTextLiveStreamingMicrophones2(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.liveStreamingMicrophones2));
  }

  async expectLiveStreamingMicrophones2Visible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.liveStreamingMicrophones2), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMicrophonesSm7dbLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7dbLink));
  }

  async expectLinkToEnInProductsMicrophonesSm7dbLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7dbLink), timeoutMs, soft);
  }

  async clickSM7dBHeroBackBlackPortraitWebWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.sM7dBHeroBackBlackPortraitWebWebp));
  }

  async expectSM7dBHeroBackBlackPortraitWebWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.sM7dBHeroBackBlackPortraitWebWebp), timeoutMs, soft);
  }

  async getInnerTextBuiltInPreampBuiltOn(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.builtInPreampBuiltOn));
  }

  async expectBuiltInPreampBuiltOnVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.builtInPreampBuiltOn), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMicrophonesSm7dbLinkToEnInProductsMicrop(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7dbLinkToEnInProductsMicrop));
  }

  async expectLinkToEnInProductsMicrophonesSm7dbLinkToEnInProductsMicropVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7dbLinkToEnInProductsMicrop), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMicrophonesMv7Link(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7Link));
  }

  async expectLinkToEnInProductsMicrophonesMv7LinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7Link), timeoutMs, soft);
  }

  async clickMV7BlackHeroCroppedWebWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.mV7BlackHeroCroppedWebWebp));
  }

  async expectMV7BlackHeroCroppedWebWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.mV7BlackHeroCroppedWebWebp), timeoutMs, soft);
  }

  async getInnerTextCutThroughTheStatic(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.cutThroughTheStatic));
  }

  async expectCutThroughTheStaticVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.cutThroughTheStatic), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMicrophonesMv7LinkToEnInProductsMicrop(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7LinkToEnInProductsMicrop));
  }

  async expectLinkToEnInProductsMicrophonesMv7LinkToEnInProductsMicropVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7LinkToEnInProductsMicrop), timeoutMs, soft);
  }

  async clickCardMV6Stills1BlackHeroExpandedWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.cardMV6Stills1BlackHeroExpandedWebp));
  }

  async expectCardMV6Stills1BlackHeroExpandedWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.cardMV6Stills1BlackHeroExpandedWebp), timeoutMs, soft);
  }

  async getInnerTextSmartAudioThatAdapts(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.smartAudioThatAdapts));
  }

  async expectSmartAudioThatAdaptsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.smartAudioThatAdapts), timeoutMs, soft);
  }

  async clickLinkToEnInLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLink));
  }

  async expectLinkToEnInLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLink), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMicrophonesSm7b(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7b));
  }

  async expectLinkToEnInProductsMicrophonesSm7bVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7b), timeoutMs, soft);
  }

  async clickSM7BHeroHangingLeftWebWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.sM7BHeroHangingLeftWebWebp));
  }

  async expectSM7BHeroHangingLeftWebWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.sM7BHeroHangingLeftWebWebp), timeoutMs, soft);
  }

  async getInnerTextSimplyTheFirstChoice(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.simplyTheFirstChoice));
  }

  async expectSimplyTheFirstChoiceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.simplyTheFirstChoice), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMicrophonesSm7bLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7bLink));
  }

  async expectLinkToEnInProductsMicrophonesSm7bLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7bLink), timeoutMs, soft);
  }

  async clickMV7WhiteStreamerImogenSpeakingCloseUpWebWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.mV7WhiteStreamerImogenSpeakingCloseUpWebWebp));
  }

  async expectMV7WhiteStreamerImogenSpeakingCloseUpWebWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.mV7WhiteStreamerImogenSpeakingCloseUpWebWebp), timeoutMs, soft);
  }

  async getInnerTextMikedUpLiveStreaming(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.mikedUpLiveStreaming));
  }

  async expectMikedUpLiveStreamingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.mikedUpLiveStreaming), timeoutMs, soft);
  }

  async clickLinkToHttpsShureWidenNetSRmbg2lljg8MikedUpLivestreaming(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsShureWidenNetSRmbg2lljg8MikedUpLivestreaming));
  }

  async expectLinkToHttpsShureWidenNetSRmbg2lljg8MikedUpLivestreamingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsShureWidenNetSRmbg2lljg8MikedUpLivestreaming), timeoutMs, soft);
  }

  async getInnerTextReadyToUpgradeYour(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.readyToUpgradeYour));
  }

  async expectReadyToUpgradeYourVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.readyToUpgradeYour), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMicrophones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophones));
  }

  async expectLinkToEnInProductsMicrophonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophones), timeoutMs, soft);
  }

  async getInnerTextPlanningYourNextTour(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.planningYourNextTour));
  }

  async expectPlanningYourNextTourVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.planningYourNextTour), timeoutMs, soft);
  }

  async clickLinkToEnInProductRequest(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductRequest));
  }

  async expectLinkToEnInProductRequestVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductRequest), timeoutMs, soft);
  }

  async clickLinkToHttpsStoreShureComInfoShipping(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoShipping));
  }

  async expectLinkToHttpsStoreShureComInfoShippingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoShipping), timeoutMs, soft);
  }

  async getInnerTextFreeShipping(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.freeShipping));
  }

  async expectFreeShippingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.freeShipping), timeoutMs, soft);
  }

  async clickLinkToHttpsStoreShureComInfoShippingLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoShippingLink));
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoShippingLink), timeoutMs, soft);
  }

  async clickLinkToHttpsStoreShureComInfoReturns(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoReturns));
  }

  async expectLinkToHttpsStoreShureComInfoReturnsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoReturns), timeoutMs, soft);
  }

  async getInnerTextDayReturnPolicy(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.dayReturnPolicy));
  }

  async expectDayReturnPolicyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.dayReturnPolicy), timeoutMs, soft);
  }

  async clickLinkToHttpsStoreShureComInfoReturnsLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoReturnsLink));
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoReturnsLink), timeoutMs, soft);
  }

  async clickLinkToEnInSupport(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupport));
  }

  async expectLinkToEnInSupportVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupport), timeoutMs, soft);
  }

  async getInnerTextExpertTechSupport(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.expertTechSupport));
  }

  async expectExpertTechSupportVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.expertTechSupport), timeoutMs, soft);
  }

  async clickLinkToEnInSupportLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportLink));
  }

  async expectLinkToEnInSupportLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportLink), timeoutMs, soft);
  }

  async clickLinkToEnInLinkToEnIn(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLinkToEnIn));
  }

  async expectLinkToEnInLinkToEnInVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLinkToEnIn), timeoutMs, soft);
  }

  async getInnerTextStayConnected(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.stayConnected));
  }

  async expectStayConnectedVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.stayConnected), timeoutMs, soft);
  }

  async clickLinkToEnInNewsletter(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInNewsletter));
  }

  async expectLinkToEnInNewsletterVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInNewsletter), timeoutMs, soft);
  }

  async clickProductsButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.productsButton));
  }

  async doubleClickProductsButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.productsButton));
  }

  async expectProductsButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.productsButton), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMicrophonesLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesLink));
  }

  async expectLinkToEnInProductsMicrophonesLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesLink), timeoutMs, soft);
  }

  async clickLinkToEnInProductsWirelessSystems(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsWirelessSystems));
  }

  async expectLinkToEnInProductsWirelessSystemsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsWirelessSystems), timeoutMs, soft);
  }

  async clickLinkToEnInProductsVideoConferencing(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsVideoConferencing));
  }

  async expectLinkToEnInProductsVideoConferencingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsVideoConferencing), timeoutMs, soft);
  }

  async clickLinkToEnInProductsHeadphones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsHeadphones));
  }

  async expectLinkToEnInProductsHeadphonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsHeadphones), timeoutMs, soft);
  }

  async clickLinkToEnInProductsEarphones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsEarphones));
  }

  async expectLinkToEnInProductsEarphonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsEarphones), timeoutMs, soft);
  }

  async clickLinkToEnInProductsInEarMonitoring(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsInEarMonitoring));
  }

  async expectLinkToEnInProductsInEarMonitoringVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsInEarMonitoring), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMixers(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMixers));
  }

  async expectLinkToEnInProductsMixersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMixers), timeoutMs, soft);
  }

  async clickLinkToEnInProductsAccessories(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsAccessories));
  }

  async expectLinkToEnInProductsAccessoriesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsAccessories), timeoutMs, soft);
  }

  async clickLinkToEnInProductsSoftware(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsSoftware));
  }

  async expectLinkToEnInProductsSoftwareVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsSoftware), timeoutMs, soft);
  }

  async clickLinkToEnInProducts(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProducts));
  }

  async expectLinkToEnInProductsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProducts), timeoutMs, soft);
  }

  async clickAboutShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.aboutShure));
  }

  async doubleClickAboutShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.aboutShure));
  }

  async expectAboutShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.aboutShure), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUs(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUs));
  }

  async expectLinkToEnInAboutUsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUs), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsHistory(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsHistory));
  }

  async expectLinkToEnInAboutUsHistoryVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsHistory), timeoutMs, soft);
  }

  async clickLinkToEnInCareers(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInCareers));
  }

  async expectLinkToEnInCareersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInCareers), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsTheMixMatters(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async expectLinkToEnInAboutUsTheMixMattersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsSustainability(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSustainability));
  }

  async expectLinkToEnInAboutUsSustainabilityVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSustainability), timeoutMs, soft);
  }

  async clickLinkToEnInPartners(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInPartners));
  }

  async expectLinkToEnInPartnersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInPartners), timeoutMs, soft);
  }

  async clickChangeCookiePreferences(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.changeCookiePreferences));
  }

  async expectChangeCookiePreferencesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.changeCookiePreferences), timeoutMs, soft);
  }

  async clickLinkToEnInLegalCandidatePrivacyPolicy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs, soft);
  }

  async clickInsightsEvents(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.insightsEvents));
  }

  async doubleClickInsightsEvents(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.insightsEvents));
  }

  async expectInsightsEventsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.insightsEvents), timeoutMs, soft);
  }

  async clickLinkToEnInInsights(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInInsights));
  }

  async expectLinkToEnInInsightsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInInsights), timeoutMs, soft);
  }

  async clickLinkToEnInNewsroom(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInNewsroom));
  }

  async expectLinkToEnInNewsroomVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInNewsroom), timeoutMs, soft);
  }

  async clickLinkToEnInEvents(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInEvents));
  }

  async expectLinkToEnInEventsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInEvents), timeoutMs, soft);
  }

  async clickLinkToEnInLivestream(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLivestream));
  }

  async expectLinkToEnInLivestreamVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLivestream), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsSpectrum(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSpectrum));
  }

  async expectLinkToEnInAboutUsSpectrumVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSpectrum), timeoutMs, soft);
  }

  async clickSupportButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.supportButton));
  }

  async doubleClickSupportButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.supportButton));
  }

  async expectSupportButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.supportButton), timeoutMs, soft);
  }

  async clickLinkToEnInSupportServiceRepair(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportServiceRepair));
  }

  async expectLinkToEnInSupportServiceRepairVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportServiceRepair), timeoutMs, soft);
  }

  async clickLinkToEnInSearch(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSearch));
  }

  async expectLinkToEnInSearchVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSearch), timeoutMs, soft);
  }

  async clickLinkToEnInSupportTools(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportTools));
  }

  async expectLinkToEnInSupportToolsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportTools), timeoutMs, soft);
  }

  async clickLinkToEnInShureAcademy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInShureAcademy));
  }

  async expectLinkToEnInShureAcademyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInShureAcademy), timeoutMs, soft);
  }

  async clickLinkToEnInSupportDownloadsSoftwareFirmwareArchive(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs, soft);
  }

  async clickLinkToEnInSupportWarranty(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportWarranty));
  }

  async expectLinkToEnInSupportWarrantyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportWarranty), timeoutMs, soft);
  }

  async clickLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsSecurity(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSecurity));
  }

  async expectLinkToEnInAboutUsSecurityVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSecurity), timeoutMs, soft);
  }

  async clickLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs, soft);
  }

  async clickLinkToEnInSupportLinkToEnInSupport(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportLinkToEnInSupport));
  }

  async expectLinkToEnInSupportLinkToEnInSupportVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwFacebookComShureinc(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async expectLinkToHttpsWwwFacebookComShureincVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs, soft);
  }

  async clickLinkToHttpsTwitterComShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsTwitterComShure));
  }

  async expectLinkToHttpsTwitterComShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsTwitterComShure), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwInstagramComShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwInstagramComShure));
  }

  async expectLinkToHttpsWwwInstagramComShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwInstagramComShure), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwLinkedinComCompanyShureIncorporated(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs, soft);
  }

  async clickLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwYoutubeComUserShureinc(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwTiktokComShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwTiktokComShure));
  }

  async expectLinkToHttpsWwwTiktokComShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwTiktokComShure), timeoutMs, soft);
  }

  async clickLinkToEnInLegalPrivacy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalPrivacy));
  }

  async expectLinkToEnInLegalPrivacyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalPrivacy), timeoutMs, soft);
  }

  async clickLinkToEnInLegalTermsAndConditionsOfWebsiteUse(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs, soft);
  }

  async clickLinkToEnInLegal(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegal));
  }

  async expectLinkToEnInLegalVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegal), timeoutMs, soft);
  }

  async clickLinkToEnInLegalImprint(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalImprint));
  }

  async expectLinkToEnInLegalImprintVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalImprint), timeoutMs, soft);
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
    await expectPageTitle(this.page, 'Live Streaming Microphones Shure - Shure India', timeoutMs);
  }


  async longPressSkipToContent(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.skipToContent));
  }

  async expectSkipToContentHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.skipToContent), expected, timeoutMs);
  }

  async expectSkipToContentContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.skipToContent), substring, timeoutMs);
  }

  async expectSkipToContentValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.skipToContent), value, timeoutMs);
  }

  async expectSkipToContentEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.skipToContent), count, timeoutMs);
  }

  async scrollSkipToContentIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.skipToContent));
  }

  async longPressIndia(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.india));
  }

  async expectIndiaHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.india), timeoutMs);
  }

  async expectIndiaText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.india), expected, timeoutMs);
  }

  async expectIndiaContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.india), substring, timeoutMs);
  }

  async expectIndiaValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.india), value, timeoutMs);
  }

  async expectIndiaEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.india), timeoutMs);
  }

  async expectIndiaDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.india), timeoutMs);
  }

  async expectIndiaChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.india), timeoutMs);
  }

  async expectIndiaUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.india), timeoutMs);
  }

  async expectIndiaFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.india), timeoutMs);
  }

  async expectIndiaCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.india), count, timeoutMs);
  }

  async scrollIndiaIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.india));
  }

  async doubleClickLinkToEnInPartnerLocator(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInPartnerLocator));
  }

  async longPressLinkToEnInPartnerLocator(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInPartnerLocator));
  }

  async expectLinkToEnInPartnerLocatorHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInPartnerLocator), expected, timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInPartnerLocator), substring, timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInPartnerLocator), value, timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInPartnerLocator), count, timeoutMs);
  }

  async scrollLinkToEnInPartnerLocatorIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInPartnerLocator));
  }

  async doubleClickLinkToHttpsCloudShureCom(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsCloudShureCom));
  }

  async longPressLinkToHttpsCloudShureCom(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsCloudShureCom));
  }

  async expectLinkToHttpsCloudShureComHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsCloudShureCom), expected, timeoutMs);
  }

  async expectLinkToHttpsCloudShureComContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsCloudShureCom), substring, timeoutMs);
  }

  async expectLinkToHttpsCloudShureComValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsCloudShureCom), value, timeoutMs);
  }

  async expectLinkToHttpsCloudShureComEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsCloudShureCom), count, timeoutMs);
  }

  async scrollLinkToHttpsCloudShureComIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsCloudShureCom));
  }

  async doubleClickLinkToEnIn(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnIn));
  }

  async longPressLinkToEnIn(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnIn));
  }

  async expectLinkToEnInHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnIn), expected, timeoutMs);
  }

  async expectLinkToEnInContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnIn), substring, timeoutMs);
  }

  async expectLinkToEnInValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnIn), value, timeoutMs);
  }

  async expectLinkToEnInEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnIn), count, timeoutMs);
  }

  async scrollLinkToEnInIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnIn));
  }

  async longPressProducts(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.products));
  }

  async expectProductsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.products), timeoutMs);
  }

  async expectProductsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.products), expected, timeoutMs);
  }

  async expectProductsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.products), substring, timeoutMs);
  }

  async expectProductsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.products), value, timeoutMs);
  }

  async expectProductsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.products), timeoutMs);
  }

  async expectProductsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.products), timeoutMs);
  }

  async expectProductsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.products), timeoutMs);
  }

  async expectProductsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.products), timeoutMs);
  }

  async expectProductsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.products), timeoutMs);
  }

  async expectProductsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.products), count, timeoutMs);
  }

  async scrollProductsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.products));
  }

  async longPressDiscover(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.discover));
  }

  async expectDiscoverHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.discover), timeoutMs);
  }

  async expectDiscoverText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.discover), expected, timeoutMs);
  }

  async expectDiscoverContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.discover), substring, timeoutMs);
  }

  async expectDiscoverValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.discover), value, timeoutMs);
  }

  async expectDiscoverEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.discover), timeoutMs);
  }

  async expectDiscoverDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.discover), timeoutMs);
  }

  async expectDiscoverChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.discover), timeoutMs);
  }

  async expectDiscoverUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.discover), timeoutMs);
  }

  async expectDiscoverFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.discover), timeoutMs);
  }

  async expectDiscoverCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.discover), count, timeoutMs);
  }

  async scrollDiscoverIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.discover));
  }

  async longPressSupport(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.support));
  }

  async expectSupportHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.support), timeoutMs);
  }

  async expectSupportText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.support), expected, timeoutMs);
  }

  async expectSupportContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.support), substring, timeoutMs);
  }

  async expectSupportValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.support), value, timeoutMs);
  }

  async expectSupportEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.support), timeoutMs);
  }

  async expectSupportDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.support), timeoutMs);
  }

  async expectSupportChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.support), timeoutMs);
  }

  async expectSupportUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.support), timeoutMs);
  }

  async expectSupportFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.support), timeoutMs);
  }

  async expectSupportCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.support), count, timeoutMs);
  }

  async scrollSupportIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.support));
  }

  async typeTextSearch(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.search), value);
  }

  async expectSearchHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.search), timeoutMs);
  }

  async expectSearchText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.search), expected, timeoutMs);
  }

  async expectSearchContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.search), substring, timeoutMs);
  }

  async expectSearchValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.search), value, timeoutMs);
  }

  async expectSearchEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.search), timeoutMs);
  }

  async expectSearchDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.search), timeoutMs);
  }

  async expectSearchChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.search), timeoutMs);
  }

  async expectSearchUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.search), timeoutMs);
  }

  async expectSearchFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.search), timeoutMs);
  }

  async expectSearchCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.search), count, timeoutMs);
  }

  async scrollSearchIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.search));
  }

  async doubleClickSearchIcon(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.searchIcon));
  }

  async longPressSearchIcon(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.searchIcon));
  }

  async expectSearchIconHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.searchIcon), expected, timeoutMs);
  }

  async expectSearchIconContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.searchIcon), substring, timeoutMs);
  }

  async expectSearchIconValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.searchIcon), value, timeoutMs);
  }

  async expectSearchIconEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.searchIcon), count, timeoutMs);
  }

  async scrollSearchIconIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.searchIcon));
  }

  async doubleClickLinkToEnInApplications(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInApplications));
  }

  async longPressLinkToEnInApplications(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInApplications));
  }

  async expectLinkToEnInApplicationsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInApplications), timeoutMs);
  }

  async expectLinkToEnInApplicationsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInApplications), expected, timeoutMs);
  }

  async expectLinkToEnInApplicationsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInApplications), substring, timeoutMs);
  }

  async expectLinkToEnInApplicationsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInApplications), value, timeoutMs);
  }

  async expectLinkToEnInApplicationsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInApplications), timeoutMs);
  }

  async expectLinkToEnInApplicationsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInApplications), timeoutMs);
  }

  async expectLinkToEnInApplicationsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInApplications), timeoutMs);
  }

  async expectLinkToEnInApplicationsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInApplications), timeoutMs);
  }

  async expectLinkToEnInApplicationsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInApplications), timeoutMs);
  }

  async expectLinkToEnInApplicationsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInApplications), count, timeoutMs);
  }

  async scrollLinkToEnInApplicationsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInApplications));
  }

  async longPressPlayPauseVideo(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.playPauseVideo));
  }

  async expectPlayPauseVideoHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.playPauseVideo), timeoutMs);
  }

  async expectPlayPauseVideoText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.playPauseVideo), expected, timeoutMs);
  }

  async expectPlayPauseVideoContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.playPauseVideo), substring, timeoutMs);
  }

  async expectPlayPauseVideoValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.playPauseVideo), value, timeoutMs);
  }

  async expectPlayPauseVideoEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.playPauseVideo), timeoutMs);
  }

  async expectPlayPauseVideoDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.playPauseVideo), timeoutMs);
  }

  async expectPlayPauseVideoChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.playPauseVideo), timeoutMs);
  }

  async expectPlayPauseVideoUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.playPauseVideo), timeoutMs);
  }

  async expectPlayPauseVideoFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.playPauseVideo), timeoutMs);
  }

  async expectPlayPauseVideoCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.playPauseVideo), count, timeoutMs);
  }

  async scrollPlayPauseVideoIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.playPauseVideo));
  }

  async clickLiveStreamingMicrophones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.liveStreamingMicrophones));
  }

  async doubleClickLiveStreamingMicrophones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.liveStreamingMicrophones));
  }

  async longPressLiveStreamingMicrophones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.liveStreamingMicrophones));
  }

  async expectLiveStreamingMicrophonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.liveStreamingMicrophones), timeoutMs);
  }

  async expectLiveStreamingMicrophonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.liveStreamingMicrophones), expected, timeoutMs);
  }

  async expectLiveStreamingMicrophonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.liveStreamingMicrophones), substring, timeoutMs);
  }

  async expectLiveStreamingMicrophonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.liveStreamingMicrophones), value, timeoutMs);
  }

  async expectLiveStreamingMicrophonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.liveStreamingMicrophones), timeoutMs);
  }

  async expectLiveStreamingMicrophonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.liveStreamingMicrophones), timeoutMs);
  }

  async expectLiveStreamingMicrophonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.liveStreamingMicrophones), timeoutMs);
  }

  async expectLiveStreamingMicrophonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.liveStreamingMicrophones), timeoutMs);
  }

  async expectLiveStreamingMicrophonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.liveStreamingMicrophones), timeoutMs);
  }

  async expectLiveStreamingMicrophonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.liveStreamingMicrophones), count, timeoutMs);
  }

  async scrollLiveStreamingMicrophonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.liveStreamingMicrophones));
  }

  async doubleClickLinkToEnInProductsMicrophonesMv7(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7));
  }

  async longPressLinkToEnInProductsMicrophonesMv7(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7));
  }

  async expectLinkToEnInProductsMicrophonesMv7Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv7Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv7ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv7Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7), value, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv7Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv7Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv7Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv7Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv7Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv7Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMicrophonesMv7IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7));
  }

  async doubleClickLinkToEnInProductsMicrophonesSm7db(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7db));
  }

  async longPressLinkToEnInProductsMicrophonesSm7db(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7db));
  }

  async expectLinkToEnInProductsMicrophonesSm7dbHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7db), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7dbText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7db), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7dbContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7db), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7dbValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7db), value, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7dbEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7db), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7dbDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7db), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7dbChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7db), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7dbUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7db), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7dbFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7db), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7dbCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7db), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMicrophonesSm7dbIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7db));
  }

  async clickLiveStreamingMicrophones2(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.liveStreamingMicrophones2));
  }

  async doubleClickLiveStreamingMicrophones2(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.liveStreamingMicrophones2));
  }

  async longPressLiveStreamingMicrophones2(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.liveStreamingMicrophones2));
  }

  async expectLiveStreamingMicrophones2Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.liveStreamingMicrophones2), timeoutMs);
  }

  async expectLiveStreamingMicrophones2Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.liveStreamingMicrophones2), expected, timeoutMs);
  }

  async expectLiveStreamingMicrophones2ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.liveStreamingMicrophones2), substring, timeoutMs);
  }

  async expectLiveStreamingMicrophones2Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.liveStreamingMicrophones2), value, timeoutMs);
  }

  async expectLiveStreamingMicrophones2Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.liveStreamingMicrophones2), timeoutMs);
  }

  async expectLiveStreamingMicrophones2Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.liveStreamingMicrophones2), timeoutMs);
  }

  async expectLiveStreamingMicrophones2Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.liveStreamingMicrophones2), timeoutMs);
  }

  async expectLiveStreamingMicrophones2Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.liveStreamingMicrophones2), timeoutMs);
  }

  async expectLiveStreamingMicrophones2Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.liveStreamingMicrophones2), timeoutMs);
  }

  async expectLiveStreamingMicrophones2Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.liveStreamingMicrophones2), count, timeoutMs);
  }

  async scrollLiveStreamingMicrophones2IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.liveStreamingMicrophones2));
  }

  async doubleClickLinkToEnInProductsMicrophonesSm7dbLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7dbLink));
  }

  async longPressLinkToEnInProductsMicrophonesSm7dbLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7dbLink));
  }

  async expectLinkToEnInProductsMicrophonesSm7dbLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7dbLink), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7dbLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7dbLink), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7dbLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7dbLink), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7dbLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7dbLink), value, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7dbLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7dbLink), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7dbLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7dbLink), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7dbLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7dbLink), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7dbLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7dbLink), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7dbLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7dbLink), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7dbLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7dbLink), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMicrophonesSm7dbLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7dbLink));
  }

  async doubleClickSM7dBHeroBackBlackPortraitWebWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.sM7dBHeroBackBlackPortraitWebWebp));
  }

  async longPressSM7dBHeroBackBlackPortraitWebWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.sM7dBHeroBackBlackPortraitWebWebp));
  }

  async expectSM7dBHeroBackBlackPortraitWebWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.sM7dBHeroBackBlackPortraitWebWebp), timeoutMs);
  }

  async expectSM7dBHeroBackBlackPortraitWebWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.sM7dBHeroBackBlackPortraitWebWebp), expected, timeoutMs);
  }

  async expectSM7dBHeroBackBlackPortraitWebWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.sM7dBHeroBackBlackPortraitWebWebp), substring, timeoutMs);
  }

  async expectSM7dBHeroBackBlackPortraitWebWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.sM7dBHeroBackBlackPortraitWebWebp), value, timeoutMs);
  }

  async expectSM7dBHeroBackBlackPortraitWebWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.sM7dBHeroBackBlackPortraitWebWebp), timeoutMs);
  }

  async expectSM7dBHeroBackBlackPortraitWebWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.sM7dBHeroBackBlackPortraitWebWebp), timeoutMs);
  }

  async expectSM7dBHeroBackBlackPortraitWebWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.sM7dBHeroBackBlackPortraitWebWebp), timeoutMs);
  }

  async expectSM7dBHeroBackBlackPortraitWebWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.sM7dBHeroBackBlackPortraitWebWebp), timeoutMs);
  }

  async expectSM7dBHeroBackBlackPortraitWebWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.sM7dBHeroBackBlackPortraitWebWebp), timeoutMs);
  }

  async expectSM7dBHeroBackBlackPortraitWebWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.sM7dBHeroBackBlackPortraitWebWebp), count, timeoutMs);
  }

  async scrollSM7dBHeroBackBlackPortraitWebWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.sM7dBHeroBackBlackPortraitWebWebp));
  }

  async clickBuiltInPreampBuiltOn(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.builtInPreampBuiltOn));
  }

  async doubleClickBuiltInPreampBuiltOn(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.builtInPreampBuiltOn));
  }

  async longPressBuiltInPreampBuiltOn(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.builtInPreampBuiltOn));
  }

  async expectBuiltInPreampBuiltOnHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.builtInPreampBuiltOn), timeoutMs);
  }

  async expectBuiltInPreampBuiltOnText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.builtInPreampBuiltOn), expected, timeoutMs);
  }

  async expectBuiltInPreampBuiltOnContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.builtInPreampBuiltOn), substring, timeoutMs);
  }

  async expectBuiltInPreampBuiltOnValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.builtInPreampBuiltOn), value, timeoutMs);
  }

  async expectBuiltInPreampBuiltOnEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.builtInPreampBuiltOn), timeoutMs);
  }

  async expectBuiltInPreampBuiltOnDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.builtInPreampBuiltOn), timeoutMs);
  }

  async expectBuiltInPreampBuiltOnChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.builtInPreampBuiltOn), timeoutMs);
  }

  async expectBuiltInPreampBuiltOnUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.builtInPreampBuiltOn), timeoutMs);
  }

  async expectBuiltInPreampBuiltOnFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.builtInPreampBuiltOn), timeoutMs);
  }

  async expectBuiltInPreampBuiltOnCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.builtInPreampBuiltOn), count, timeoutMs);
  }

  async scrollBuiltInPreampBuiltOnIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.builtInPreampBuiltOn));
  }

  async doubleClickLinkToEnInProductsMicrophonesSm7dbLinkToEnInProductsMicrop(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7dbLinkToEnInProductsMicrop));
  }

  async longPressLinkToEnInProductsMicrophonesSm7dbLinkToEnInProductsMicrop(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7dbLinkToEnInProductsMicrop));
  }

  async expectLinkToEnInProductsMicrophonesSm7dbLinkToEnInProductsMicropHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7dbLinkToEnInProductsMicrop), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7dbLinkToEnInProductsMicropText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7dbLinkToEnInProductsMicrop), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7dbLinkToEnInProductsMicropContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7dbLinkToEnInProductsMicrop), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7dbLinkToEnInProductsMicropValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7dbLinkToEnInProductsMicrop), value, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7dbLinkToEnInProductsMicropEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7dbLinkToEnInProductsMicrop), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7dbLinkToEnInProductsMicropDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7dbLinkToEnInProductsMicrop), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7dbLinkToEnInProductsMicropChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7dbLinkToEnInProductsMicrop), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7dbLinkToEnInProductsMicropUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7dbLinkToEnInProductsMicrop), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7dbLinkToEnInProductsMicropFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7dbLinkToEnInProductsMicrop), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7dbLinkToEnInProductsMicropCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7dbLinkToEnInProductsMicrop), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMicrophonesSm7dbLinkToEnInProductsMicropIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7dbLinkToEnInProductsMicrop));
  }

  async doubleClickLinkToEnInProductsMicrophonesMv7Link(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7Link));
  }

  async longPressLinkToEnInProductsMicrophonesMv7Link(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7Link));
  }

  async expectLinkToEnInProductsMicrophonesMv7LinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7Link), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv7LinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7Link), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv7LinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7Link), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv7LinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7Link), value, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv7LinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7Link), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv7LinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7Link), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv7LinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7Link), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv7LinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7Link), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv7LinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7Link), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv7LinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7Link), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMicrophonesMv7LinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7Link));
  }

  async doubleClickMV7BlackHeroCroppedWebWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.mV7BlackHeroCroppedWebWebp));
  }

  async longPressMV7BlackHeroCroppedWebWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.mV7BlackHeroCroppedWebWebp));
  }

  async expectMV7BlackHeroCroppedWebWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.mV7BlackHeroCroppedWebWebp), timeoutMs);
  }

  async expectMV7BlackHeroCroppedWebWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.mV7BlackHeroCroppedWebWebp), expected, timeoutMs);
  }

  async expectMV7BlackHeroCroppedWebWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.mV7BlackHeroCroppedWebWebp), substring, timeoutMs);
  }

  async expectMV7BlackHeroCroppedWebWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.mV7BlackHeroCroppedWebWebp), value, timeoutMs);
  }

  async expectMV7BlackHeroCroppedWebWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.mV7BlackHeroCroppedWebWebp), timeoutMs);
  }

  async expectMV7BlackHeroCroppedWebWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.mV7BlackHeroCroppedWebWebp), timeoutMs);
  }

  async expectMV7BlackHeroCroppedWebWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.mV7BlackHeroCroppedWebWebp), timeoutMs);
  }

  async expectMV7BlackHeroCroppedWebWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.mV7BlackHeroCroppedWebWebp), timeoutMs);
  }

  async expectMV7BlackHeroCroppedWebWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.mV7BlackHeroCroppedWebWebp), timeoutMs);
  }

  async expectMV7BlackHeroCroppedWebWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.mV7BlackHeroCroppedWebWebp), count, timeoutMs);
  }

  async scrollMV7BlackHeroCroppedWebWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.mV7BlackHeroCroppedWebWebp));
  }

  async clickCutThroughTheStatic(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.cutThroughTheStatic));
  }

  async doubleClickCutThroughTheStatic(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.cutThroughTheStatic));
  }

  async longPressCutThroughTheStatic(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.cutThroughTheStatic));
  }

  async expectCutThroughTheStaticHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.cutThroughTheStatic), timeoutMs);
  }

  async expectCutThroughTheStaticText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.cutThroughTheStatic), expected, timeoutMs);
  }

  async expectCutThroughTheStaticContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.cutThroughTheStatic), substring, timeoutMs);
  }

  async expectCutThroughTheStaticValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.cutThroughTheStatic), value, timeoutMs);
  }

  async expectCutThroughTheStaticEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.cutThroughTheStatic), timeoutMs);
  }

  async expectCutThroughTheStaticDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.cutThroughTheStatic), timeoutMs);
  }

  async expectCutThroughTheStaticChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.cutThroughTheStatic), timeoutMs);
  }

  async expectCutThroughTheStaticUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.cutThroughTheStatic), timeoutMs);
  }

  async expectCutThroughTheStaticFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.cutThroughTheStatic), timeoutMs);
  }

  async expectCutThroughTheStaticCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.cutThroughTheStatic), count, timeoutMs);
  }

  async scrollCutThroughTheStaticIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.cutThroughTheStatic));
  }

  async doubleClickLinkToEnInProductsMicrophonesMv7LinkToEnInProductsMicrop(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7LinkToEnInProductsMicrop));
  }

  async longPressLinkToEnInProductsMicrophonesMv7LinkToEnInProductsMicrop(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7LinkToEnInProductsMicrop));
  }

  async expectLinkToEnInProductsMicrophonesMv7LinkToEnInProductsMicropHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7LinkToEnInProductsMicrop), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv7LinkToEnInProductsMicropText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7LinkToEnInProductsMicrop), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv7LinkToEnInProductsMicropContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7LinkToEnInProductsMicrop), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv7LinkToEnInProductsMicropValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7LinkToEnInProductsMicrop), value, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv7LinkToEnInProductsMicropEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7LinkToEnInProductsMicrop), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv7LinkToEnInProductsMicropDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7LinkToEnInProductsMicrop), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv7LinkToEnInProductsMicropChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7LinkToEnInProductsMicrop), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv7LinkToEnInProductsMicropUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7LinkToEnInProductsMicrop), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv7LinkToEnInProductsMicropFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7LinkToEnInProductsMicrop), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv7LinkToEnInProductsMicropCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7LinkToEnInProductsMicrop), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMicrophonesMv7LinkToEnInProductsMicropIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesMv7LinkToEnInProductsMicrop));
  }

  async doubleClickCardMV6Stills1BlackHeroExpandedWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.cardMV6Stills1BlackHeroExpandedWebp));
  }

  async longPressCardMV6Stills1BlackHeroExpandedWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.cardMV6Stills1BlackHeroExpandedWebp));
  }

  async expectCardMV6Stills1BlackHeroExpandedWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.cardMV6Stills1BlackHeroExpandedWebp), timeoutMs);
  }

  async expectCardMV6Stills1BlackHeroExpandedWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.cardMV6Stills1BlackHeroExpandedWebp), expected, timeoutMs);
  }

  async expectCardMV6Stills1BlackHeroExpandedWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.cardMV6Stills1BlackHeroExpandedWebp), substring, timeoutMs);
  }

  async expectCardMV6Stills1BlackHeroExpandedWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.cardMV6Stills1BlackHeroExpandedWebp), value, timeoutMs);
  }

  async expectCardMV6Stills1BlackHeroExpandedWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.cardMV6Stills1BlackHeroExpandedWebp), timeoutMs);
  }

  async expectCardMV6Stills1BlackHeroExpandedWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.cardMV6Stills1BlackHeroExpandedWebp), timeoutMs);
  }

  async expectCardMV6Stills1BlackHeroExpandedWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.cardMV6Stills1BlackHeroExpandedWebp), timeoutMs);
  }

  async expectCardMV6Stills1BlackHeroExpandedWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.cardMV6Stills1BlackHeroExpandedWebp), timeoutMs);
  }

  async expectCardMV6Stills1BlackHeroExpandedWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.cardMV6Stills1BlackHeroExpandedWebp), timeoutMs);
  }

  async expectCardMV6Stills1BlackHeroExpandedWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.cardMV6Stills1BlackHeroExpandedWebp), count, timeoutMs);
  }

  async scrollCardMV6Stills1BlackHeroExpandedWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.cardMV6Stills1BlackHeroExpandedWebp));
  }

  async clickSmartAudioThatAdapts(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.smartAudioThatAdapts));
  }

  async doubleClickSmartAudioThatAdapts(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.smartAudioThatAdapts));
  }

  async longPressSmartAudioThatAdapts(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.smartAudioThatAdapts));
  }

  async expectSmartAudioThatAdaptsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.smartAudioThatAdapts), timeoutMs);
  }

  async expectSmartAudioThatAdaptsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.smartAudioThatAdapts), expected, timeoutMs);
  }

  async expectSmartAudioThatAdaptsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.smartAudioThatAdapts), substring, timeoutMs);
  }

  async expectSmartAudioThatAdaptsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.smartAudioThatAdapts), value, timeoutMs);
  }

  async expectSmartAudioThatAdaptsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.smartAudioThatAdapts), timeoutMs);
  }

  async expectSmartAudioThatAdaptsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.smartAudioThatAdapts), timeoutMs);
  }

  async expectSmartAudioThatAdaptsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.smartAudioThatAdapts), timeoutMs);
  }

  async expectSmartAudioThatAdaptsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.smartAudioThatAdapts), timeoutMs);
  }

  async expectSmartAudioThatAdaptsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.smartAudioThatAdapts), timeoutMs);
  }

  async expectSmartAudioThatAdaptsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.smartAudioThatAdapts), count, timeoutMs);
  }

  async scrollSmartAudioThatAdaptsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.smartAudioThatAdapts));
  }

  async doubleClickLinkToEnInLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLink));
  }

  async longPressLinkToEnInLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLink));
  }

  async expectLinkToEnInLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLink), expected, timeoutMs);
  }

  async expectLinkToEnInLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLink), substring, timeoutMs);
  }

  async expectLinkToEnInLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLink), value, timeoutMs);
  }

  async expectLinkToEnInLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLink), count, timeoutMs);
  }

  async scrollLinkToEnInLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLink));
  }

  async doubleClickLinkToEnInProductsMicrophonesSm7b(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7b));
  }

  async longPressLinkToEnInProductsMicrophonesSm7b(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7b));
  }

  async expectLinkToEnInProductsMicrophonesSm7bHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7b), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7bText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7b), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7bContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7b), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7bValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7b), value, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7bEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7b), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7bDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7b), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7bChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7b), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7bUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7b), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7bFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7b), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7bCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7b), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMicrophonesSm7bIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7b));
  }

  async doubleClickSM7BHeroHangingLeftWebWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.sM7BHeroHangingLeftWebWebp));
  }

  async longPressSM7BHeroHangingLeftWebWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.sM7BHeroHangingLeftWebWebp));
  }

  async expectSM7BHeroHangingLeftWebWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.sM7BHeroHangingLeftWebWebp), timeoutMs);
  }

  async expectSM7BHeroHangingLeftWebWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.sM7BHeroHangingLeftWebWebp), expected, timeoutMs);
  }

  async expectSM7BHeroHangingLeftWebWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.sM7BHeroHangingLeftWebWebp), substring, timeoutMs);
  }

  async expectSM7BHeroHangingLeftWebWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.sM7BHeroHangingLeftWebWebp), value, timeoutMs);
  }

  async expectSM7BHeroHangingLeftWebWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.sM7BHeroHangingLeftWebWebp), timeoutMs);
  }

  async expectSM7BHeroHangingLeftWebWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.sM7BHeroHangingLeftWebWebp), timeoutMs);
  }

  async expectSM7BHeroHangingLeftWebWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.sM7BHeroHangingLeftWebWebp), timeoutMs);
  }

  async expectSM7BHeroHangingLeftWebWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.sM7BHeroHangingLeftWebWebp), timeoutMs);
  }

  async expectSM7BHeroHangingLeftWebWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.sM7BHeroHangingLeftWebWebp), timeoutMs);
  }

  async expectSM7BHeroHangingLeftWebWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.sM7BHeroHangingLeftWebWebp), count, timeoutMs);
  }

  async scrollSM7BHeroHangingLeftWebWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.sM7BHeroHangingLeftWebWebp));
  }

  async clickSimplyTheFirstChoice(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.simplyTheFirstChoice));
  }

  async doubleClickSimplyTheFirstChoice(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.simplyTheFirstChoice));
  }

  async longPressSimplyTheFirstChoice(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.simplyTheFirstChoice));
  }

  async expectSimplyTheFirstChoiceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.simplyTheFirstChoice), timeoutMs);
  }

  async expectSimplyTheFirstChoiceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.simplyTheFirstChoice), expected, timeoutMs);
  }

  async expectSimplyTheFirstChoiceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.simplyTheFirstChoice), substring, timeoutMs);
  }

  async expectSimplyTheFirstChoiceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.simplyTheFirstChoice), value, timeoutMs);
  }

  async expectSimplyTheFirstChoiceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.simplyTheFirstChoice), timeoutMs);
  }

  async expectSimplyTheFirstChoiceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.simplyTheFirstChoice), timeoutMs);
  }

  async expectSimplyTheFirstChoiceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.simplyTheFirstChoice), timeoutMs);
  }

  async expectSimplyTheFirstChoiceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.simplyTheFirstChoice), timeoutMs);
  }

  async expectSimplyTheFirstChoiceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.simplyTheFirstChoice), timeoutMs);
  }

  async expectSimplyTheFirstChoiceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.simplyTheFirstChoice), count, timeoutMs);
  }

  async scrollSimplyTheFirstChoiceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.simplyTheFirstChoice));
  }

  async doubleClickLinkToEnInProductsMicrophonesSm7bLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7bLink));
  }

  async longPressLinkToEnInProductsMicrophonesSm7bLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7bLink));
  }

  async expectLinkToEnInProductsMicrophonesSm7bLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7bLink), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7bLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7bLink), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7bLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7bLink), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7bLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7bLink), value, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7bLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7bLink), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7bLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7bLink), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7bLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7bLink), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7bLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7bLink), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7bLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7bLink), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm7bLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7bLink), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMicrophonesSm7bLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesSm7bLink));
  }

  async doubleClickMV7WhiteStreamerImogenSpeakingCloseUpWebWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.mV7WhiteStreamerImogenSpeakingCloseUpWebWebp));
  }

  async longPressMV7WhiteStreamerImogenSpeakingCloseUpWebWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.mV7WhiteStreamerImogenSpeakingCloseUpWebWebp));
  }

  async expectMV7WhiteStreamerImogenSpeakingCloseUpWebWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.mV7WhiteStreamerImogenSpeakingCloseUpWebWebp), timeoutMs);
  }

  async expectMV7WhiteStreamerImogenSpeakingCloseUpWebWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.mV7WhiteStreamerImogenSpeakingCloseUpWebWebp), expected, timeoutMs);
  }

  async expectMV7WhiteStreamerImogenSpeakingCloseUpWebWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.mV7WhiteStreamerImogenSpeakingCloseUpWebWebp), substring, timeoutMs);
  }

  async expectMV7WhiteStreamerImogenSpeakingCloseUpWebWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.mV7WhiteStreamerImogenSpeakingCloseUpWebWebp), value, timeoutMs);
  }

  async expectMV7WhiteStreamerImogenSpeakingCloseUpWebWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.mV7WhiteStreamerImogenSpeakingCloseUpWebWebp), timeoutMs);
  }

  async expectMV7WhiteStreamerImogenSpeakingCloseUpWebWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.mV7WhiteStreamerImogenSpeakingCloseUpWebWebp), timeoutMs);
  }

  async expectMV7WhiteStreamerImogenSpeakingCloseUpWebWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.mV7WhiteStreamerImogenSpeakingCloseUpWebWebp), timeoutMs);
  }

  async expectMV7WhiteStreamerImogenSpeakingCloseUpWebWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.mV7WhiteStreamerImogenSpeakingCloseUpWebWebp), timeoutMs);
  }

  async expectMV7WhiteStreamerImogenSpeakingCloseUpWebWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.mV7WhiteStreamerImogenSpeakingCloseUpWebWebp), timeoutMs);
  }

  async expectMV7WhiteStreamerImogenSpeakingCloseUpWebWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.mV7WhiteStreamerImogenSpeakingCloseUpWebWebp), count, timeoutMs);
  }

  async scrollMV7WhiteStreamerImogenSpeakingCloseUpWebWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.mV7WhiteStreamerImogenSpeakingCloseUpWebWebp));
  }

  async clickMikedUpLiveStreaming(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.mikedUpLiveStreaming));
  }

  async doubleClickMikedUpLiveStreaming(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.mikedUpLiveStreaming));
  }

  async longPressMikedUpLiveStreaming(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.mikedUpLiveStreaming));
  }

  async expectMikedUpLiveStreamingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.mikedUpLiveStreaming), timeoutMs);
  }

  async expectMikedUpLiveStreamingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.mikedUpLiveStreaming), expected, timeoutMs);
  }

  async expectMikedUpLiveStreamingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.mikedUpLiveStreaming), substring, timeoutMs);
  }

  async expectMikedUpLiveStreamingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.mikedUpLiveStreaming), value, timeoutMs);
  }

  async expectMikedUpLiveStreamingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.mikedUpLiveStreaming), timeoutMs);
  }

  async expectMikedUpLiveStreamingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.mikedUpLiveStreaming), timeoutMs);
  }

  async expectMikedUpLiveStreamingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.mikedUpLiveStreaming), timeoutMs);
  }

  async expectMikedUpLiveStreamingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.mikedUpLiveStreaming), timeoutMs);
  }

  async expectMikedUpLiveStreamingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.mikedUpLiveStreaming), timeoutMs);
  }

  async expectMikedUpLiveStreamingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.mikedUpLiveStreaming), count, timeoutMs);
  }

  async scrollMikedUpLiveStreamingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.mikedUpLiveStreaming));
  }

  async doubleClickLinkToHttpsShureWidenNetSRmbg2lljg8MikedUpLivestreaming(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsShureWidenNetSRmbg2lljg8MikedUpLivestreaming));
  }

  async longPressLinkToHttpsShureWidenNetSRmbg2lljg8MikedUpLivestreaming(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsShureWidenNetSRmbg2lljg8MikedUpLivestreaming));
  }

  async expectLinkToHttpsShureWidenNetSRmbg2lljg8MikedUpLivestreamingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsShureWidenNetSRmbg2lljg8MikedUpLivestreaming), timeoutMs);
  }

  async expectLinkToHttpsShureWidenNetSRmbg2lljg8MikedUpLivestreamingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsShureWidenNetSRmbg2lljg8MikedUpLivestreaming), expected, timeoutMs);
  }

  async expectLinkToHttpsShureWidenNetSRmbg2lljg8MikedUpLivestreamingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsShureWidenNetSRmbg2lljg8MikedUpLivestreaming), substring, timeoutMs);
  }

  async expectLinkToHttpsShureWidenNetSRmbg2lljg8MikedUpLivestreamingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsShureWidenNetSRmbg2lljg8MikedUpLivestreaming), value, timeoutMs);
  }

  async expectLinkToHttpsShureWidenNetSRmbg2lljg8MikedUpLivestreamingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsShureWidenNetSRmbg2lljg8MikedUpLivestreaming), timeoutMs);
  }

  async expectLinkToHttpsShureWidenNetSRmbg2lljg8MikedUpLivestreamingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsShureWidenNetSRmbg2lljg8MikedUpLivestreaming), timeoutMs);
  }

  async expectLinkToHttpsShureWidenNetSRmbg2lljg8MikedUpLivestreamingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsShureWidenNetSRmbg2lljg8MikedUpLivestreaming), timeoutMs);
  }

  async expectLinkToHttpsShureWidenNetSRmbg2lljg8MikedUpLivestreamingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsShureWidenNetSRmbg2lljg8MikedUpLivestreaming), timeoutMs);
  }

  async expectLinkToHttpsShureWidenNetSRmbg2lljg8MikedUpLivestreamingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsShureWidenNetSRmbg2lljg8MikedUpLivestreaming), timeoutMs);
  }

  async expectLinkToHttpsShureWidenNetSRmbg2lljg8MikedUpLivestreamingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsShureWidenNetSRmbg2lljg8MikedUpLivestreaming), count, timeoutMs);
  }

  async scrollLinkToHttpsShureWidenNetSRmbg2lljg8MikedUpLivestreamingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsShureWidenNetSRmbg2lljg8MikedUpLivestreaming));
  }

  async clickReadyToUpgradeYour(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.readyToUpgradeYour));
  }

  async doubleClickReadyToUpgradeYour(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.readyToUpgradeYour));
  }

  async longPressReadyToUpgradeYour(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.readyToUpgradeYour));
  }

  async expectReadyToUpgradeYourHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.readyToUpgradeYour), timeoutMs);
  }

  async expectReadyToUpgradeYourText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.readyToUpgradeYour), expected, timeoutMs);
  }

  async expectReadyToUpgradeYourContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.readyToUpgradeYour), substring, timeoutMs);
  }

  async expectReadyToUpgradeYourValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.readyToUpgradeYour), value, timeoutMs);
  }

  async expectReadyToUpgradeYourEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.readyToUpgradeYour), timeoutMs);
  }

  async expectReadyToUpgradeYourDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.readyToUpgradeYour), timeoutMs);
  }

  async expectReadyToUpgradeYourChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.readyToUpgradeYour), timeoutMs);
  }

  async expectReadyToUpgradeYourUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.readyToUpgradeYour), timeoutMs);
  }

  async expectReadyToUpgradeYourFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.readyToUpgradeYour), timeoutMs);
  }

  async expectReadyToUpgradeYourCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.readyToUpgradeYour), count, timeoutMs);
  }

  async scrollReadyToUpgradeYourIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.readyToUpgradeYour));
  }

  async doubleClickLinkToEnInProductsMicrophones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophones));
  }

  async longPressLinkToEnInProductsMicrophones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophones));
  }

  async expectLinkToEnInProductsMicrophonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophones), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophones), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophones), value, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophones), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMicrophonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophones));
  }

  async clickPlanningYourNextTour(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.planningYourNextTour));
  }

  async doubleClickPlanningYourNextTour(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.planningYourNextTour));
  }

  async longPressPlanningYourNextTour(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.planningYourNextTour));
  }

  async expectPlanningYourNextTourHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.planningYourNextTour), timeoutMs);
  }

  async expectPlanningYourNextTourText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.planningYourNextTour), expected, timeoutMs);
  }

  async expectPlanningYourNextTourContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.planningYourNextTour), substring, timeoutMs);
  }

  async expectPlanningYourNextTourValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.planningYourNextTour), value, timeoutMs);
  }

  async expectPlanningYourNextTourEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.planningYourNextTour), timeoutMs);
  }

  async expectPlanningYourNextTourDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.planningYourNextTour), timeoutMs);
  }

  async expectPlanningYourNextTourChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.planningYourNextTour), timeoutMs);
  }

  async expectPlanningYourNextTourUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.planningYourNextTour), timeoutMs);
  }

  async expectPlanningYourNextTourFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.planningYourNextTour), timeoutMs);
  }

  async expectPlanningYourNextTourCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.planningYourNextTour), count, timeoutMs);
  }

  async scrollPlanningYourNextTourIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.planningYourNextTour));
  }

  async doubleClickLinkToEnInProductRequest(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductRequest));
  }

  async longPressLinkToEnInProductRequest(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductRequest));
  }

  async expectLinkToEnInProductRequestHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductRequest), timeoutMs);
  }

  async expectLinkToEnInProductRequestText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductRequest), expected, timeoutMs);
  }

  async expectLinkToEnInProductRequestContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductRequest), substring, timeoutMs);
  }

  async expectLinkToEnInProductRequestValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductRequest), value, timeoutMs);
  }

  async expectLinkToEnInProductRequestEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductRequest), timeoutMs);
  }

  async expectLinkToEnInProductRequestDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductRequest), timeoutMs);
  }

  async expectLinkToEnInProductRequestChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductRequest), timeoutMs);
  }

  async expectLinkToEnInProductRequestUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductRequest), timeoutMs);
  }

  async expectLinkToEnInProductRequestFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductRequest), timeoutMs);
  }

  async expectLinkToEnInProductRequestCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductRequest), count, timeoutMs);
  }

  async scrollLinkToEnInProductRequestIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductRequest));
  }

  async doubleClickLinkToHttpsStoreShureComInfoShipping(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoShipping));
  }

  async longPressLinkToHttpsStoreShureComInfoShipping(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoShipping));
  }

  async expectLinkToHttpsStoreShureComInfoShippingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoShipping), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoShipping), expected, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoShipping), substring, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoShipping), value, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoShipping), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoShipping), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoShipping), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoShipping), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoShipping), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoShipping), count, timeoutMs);
  }

  async scrollLinkToHttpsStoreShureComInfoShippingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoShipping));
  }

  async clickFreeShipping(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.freeShipping));
  }

  async doubleClickFreeShipping(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.freeShipping));
  }

  async longPressFreeShipping(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.freeShipping));
  }

  async expectFreeShippingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.freeShipping), timeoutMs);
  }

  async expectFreeShippingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.freeShipping), expected, timeoutMs);
  }

  async expectFreeShippingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.freeShipping), substring, timeoutMs);
  }

  async expectFreeShippingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.freeShipping), value, timeoutMs);
  }

  async expectFreeShippingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.freeShipping), timeoutMs);
  }

  async expectFreeShippingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.freeShipping), timeoutMs);
  }

  async expectFreeShippingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.freeShipping), timeoutMs);
  }

  async expectFreeShippingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.freeShipping), timeoutMs);
  }

  async expectFreeShippingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.freeShipping), timeoutMs);
  }

  async expectFreeShippingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.freeShipping), count, timeoutMs);
  }

  async scrollFreeShippingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.freeShipping));
  }

  async doubleClickLinkToHttpsStoreShureComInfoShippingLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoShippingLink));
  }

  async longPressLinkToHttpsStoreShureComInfoShippingLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoShippingLink));
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoShippingLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoShippingLink), expected, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoShippingLink), substring, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoShippingLink), value, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoShippingLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoShippingLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoShippingLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoShippingLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoShippingLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoShippingLink), count, timeoutMs);
  }

  async scrollLinkToHttpsStoreShureComInfoShippingLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoShippingLink));
  }

  async doubleClickLinkToHttpsStoreShureComInfoReturns(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoReturns));
  }

  async longPressLinkToHttpsStoreShureComInfoReturns(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoReturns));
  }

  async expectLinkToHttpsStoreShureComInfoReturnsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoReturns), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoReturns), expected, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoReturns), substring, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoReturns), value, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoReturns), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoReturns), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoReturns), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoReturns), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoReturns), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoReturns), count, timeoutMs);
  }

  async scrollLinkToHttpsStoreShureComInfoReturnsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoReturns));
  }

  async clickDayReturnPolicy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.dayReturnPolicy));
  }

  async doubleClickDayReturnPolicy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.dayReturnPolicy));
  }

  async longPressDayReturnPolicy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.dayReturnPolicy));
  }

  async expectDayReturnPolicyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.dayReturnPolicy), timeoutMs);
  }

  async expectDayReturnPolicyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.dayReturnPolicy), expected, timeoutMs);
  }

  async expectDayReturnPolicyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.dayReturnPolicy), substring, timeoutMs);
  }

  async expectDayReturnPolicyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.dayReturnPolicy), value, timeoutMs);
  }

  async expectDayReturnPolicyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.dayReturnPolicy), timeoutMs);
  }

  async expectDayReturnPolicyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.dayReturnPolicy), timeoutMs);
  }

  async expectDayReturnPolicyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.dayReturnPolicy), timeoutMs);
  }

  async expectDayReturnPolicyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.dayReturnPolicy), timeoutMs);
  }

  async expectDayReturnPolicyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.dayReturnPolicy), timeoutMs);
  }

  async expectDayReturnPolicyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.dayReturnPolicy), count, timeoutMs);
  }

  async scrollDayReturnPolicyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.dayReturnPolicy));
  }

  async doubleClickLinkToHttpsStoreShureComInfoReturnsLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoReturnsLink));
  }

  async longPressLinkToHttpsStoreShureComInfoReturnsLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoReturnsLink));
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoReturnsLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoReturnsLink), expected, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoReturnsLink), substring, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoReturnsLink), value, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoReturnsLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoReturnsLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoReturnsLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoReturnsLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoReturnsLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoReturnsLink), count, timeoutMs);
  }

  async scrollLinkToHttpsStoreShureComInfoReturnsLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsStoreShureComInfoReturnsLink));
  }

  async doubleClickLinkToEnInSupport(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupport));
  }

  async longPressLinkToEnInSupport(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupport));
  }

  async expectLinkToEnInSupportHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupport), expected, timeoutMs);
  }

  async expectLinkToEnInSupportContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupport), substring, timeoutMs);
  }

  async expectLinkToEnInSupportValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupport), value, timeoutMs);
  }

  async expectLinkToEnInSupportEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupport), count, timeoutMs);
  }

  async scrollLinkToEnInSupportIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupport));
  }

  async clickExpertTechSupport(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.expertTechSupport));
  }

  async doubleClickExpertTechSupport(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.expertTechSupport));
  }

  async longPressExpertTechSupport(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.expertTechSupport));
  }

  async expectExpertTechSupportHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.expertTechSupport), timeoutMs);
  }

  async expectExpertTechSupportText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.expertTechSupport), expected, timeoutMs);
  }

  async expectExpertTechSupportContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.expertTechSupport), substring, timeoutMs);
  }

  async expectExpertTechSupportValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.expertTechSupport), value, timeoutMs);
  }

  async expectExpertTechSupportEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.expertTechSupport), timeoutMs);
  }

  async expectExpertTechSupportDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.expertTechSupport), timeoutMs);
  }

  async expectExpertTechSupportChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.expertTechSupport), timeoutMs);
  }

  async expectExpertTechSupportUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.expertTechSupport), timeoutMs);
  }

  async expectExpertTechSupportFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.expertTechSupport), timeoutMs);
  }

  async expectExpertTechSupportCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.expertTechSupport), count, timeoutMs);
  }

  async scrollExpertTechSupportIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.expertTechSupport));
  }

  async doubleClickLinkToEnInSupportLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportLink));
  }

  async longPressLinkToEnInSupportLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportLink));
  }

  async expectLinkToEnInSupportLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportLink), timeoutMs);
  }

  async expectLinkToEnInSupportLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportLink), expected, timeoutMs);
  }

  async expectLinkToEnInSupportLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportLink), substring, timeoutMs);
  }

  async expectLinkToEnInSupportLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportLink), value, timeoutMs);
  }

  async expectLinkToEnInSupportLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportLink), timeoutMs);
  }

  async expectLinkToEnInSupportLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportLink), timeoutMs);
  }

  async expectLinkToEnInSupportLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportLink), timeoutMs);
  }

  async expectLinkToEnInSupportLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportLink), timeoutMs);
  }

  async expectLinkToEnInSupportLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportLink), timeoutMs);
  }

  async expectLinkToEnInSupportLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportLink), count, timeoutMs);
  }

  async scrollLinkToEnInSupportLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportLink));
  }

  async doubleClickLinkToEnInLinkToEnIn(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLinkToEnIn));
  }

  async longPressLinkToEnInLinkToEnIn(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLinkToEnIn));
  }

  async expectLinkToEnInLinkToEnInHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLinkToEnIn), timeoutMs);
  }

  async expectLinkToEnInLinkToEnInText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLinkToEnIn), expected, timeoutMs);
  }

  async expectLinkToEnInLinkToEnInContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLinkToEnIn), substring, timeoutMs);
  }

  async expectLinkToEnInLinkToEnInValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLinkToEnIn), value, timeoutMs);
  }

  async expectLinkToEnInLinkToEnInEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLinkToEnIn), timeoutMs);
  }

  async expectLinkToEnInLinkToEnInDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLinkToEnIn), timeoutMs);
  }

  async expectLinkToEnInLinkToEnInChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLinkToEnIn), timeoutMs);
  }

  async expectLinkToEnInLinkToEnInUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLinkToEnIn), timeoutMs);
  }

  async expectLinkToEnInLinkToEnInFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLinkToEnIn), timeoutMs);
  }

  async expectLinkToEnInLinkToEnInCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLinkToEnIn), count, timeoutMs);
  }

  async scrollLinkToEnInLinkToEnInIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLinkToEnIn));
  }

  async clickStayConnected(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.stayConnected));
  }

  async doubleClickStayConnected(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.stayConnected));
  }

  async longPressStayConnected(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.stayConnected));
  }

  async expectStayConnectedHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.stayConnected), expected, timeoutMs);
  }

  async expectStayConnectedContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.stayConnected), substring, timeoutMs);
  }

  async expectStayConnectedValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.stayConnected), value, timeoutMs);
  }

  async expectStayConnectedEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.stayConnected), count, timeoutMs);
  }

  async scrollStayConnectedIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.stayConnected));
  }

  async doubleClickLinkToEnInNewsletter(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInNewsletter));
  }

  async longPressLinkToEnInNewsletter(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInNewsletter));
  }

  async expectLinkToEnInNewsletterHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInNewsletter), expected, timeoutMs);
  }

  async expectLinkToEnInNewsletterContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInNewsletter), substring, timeoutMs);
  }

  async expectLinkToEnInNewsletterValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInNewsletter), value, timeoutMs);
  }

  async expectLinkToEnInNewsletterEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInNewsletter), count, timeoutMs);
  }

  async scrollLinkToEnInNewsletterIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInNewsletter));
  }

  async longPressProductsButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.productsButton));
  }

  async expectProductsButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.productsButton), expected, timeoutMs);
  }

  async expectProductsButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.productsButton), substring, timeoutMs);
  }

  async expectProductsButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.productsButton), value, timeoutMs);
  }

  async expectProductsButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.productsButton), count, timeoutMs);
  }

  async scrollProductsButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.productsButton));
  }

  async doubleClickLinkToEnInProductsMicrophonesLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesLink));
  }

  async longPressLinkToEnInProductsMicrophonesLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesLink));
  }

  async expectLinkToEnInProductsMicrophonesLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesLink), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesLink), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesLink), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesLink), value, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesLink), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesLink), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesLink), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesLink), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesLink), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesLink), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMicrophonesLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMicrophonesLink));
  }

  async doubleClickLinkToEnInProductsWirelessSystems(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsWirelessSystems));
  }

  async longPressLinkToEnInProductsWirelessSystems(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsWirelessSystems));
  }

  async expectLinkToEnInProductsWirelessSystemsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsWirelessSystems), expected, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsWirelessSystems), substring, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsWirelessSystems), value, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsWirelessSystems), count, timeoutMs);
  }

  async scrollLinkToEnInProductsWirelessSystemsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsWirelessSystems));
  }

  async doubleClickLinkToEnInProductsVideoConferencing(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsVideoConferencing));
  }

  async longPressLinkToEnInProductsVideoConferencing(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsVideoConferencing));
  }

  async expectLinkToEnInProductsVideoConferencingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsVideoConferencing), expected, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsVideoConferencing), substring, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsVideoConferencing), value, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsVideoConferencing), count, timeoutMs);
  }

  async scrollLinkToEnInProductsVideoConferencingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsVideoConferencing));
  }

  async doubleClickLinkToEnInProductsHeadphones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsHeadphones));
  }

  async longPressLinkToEnInProductsHeadphones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsHeadphones));
  }

  async expectLinkToEnInProductsHeadphonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsHeadphones), expected, timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsHeadphones), substring, timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsHeadphones), value, timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsHeadphones), count, timeoutMs);
  }

  async scrollLinkToEnInProductsHeadphonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsHeadphones));
  }

  async doubleClickLinkToEnInProductsEarphones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsEarphones));
  }

  async longPressLinkToEnInProductsEarphones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsEarphones));
  }

  async expectLinkToEnInProductsEarphonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsEarphones), expected, timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsEarphones), substring, timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsEarphones), value, timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsEarphones), count, timeoutMs);
  }

  async scrollLinkToEnInProductsEarphonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsEarphones));
  }

  async doubleClickLinkToEnInProductsInEarMonitoring(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsInEarMonitoring));
  }

  async longPressLinkToEnInProductsInEarMonitoring(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsInEarMonitoring));
  }

  async expectLinkToEnInProductsInEarMonitoringHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsInEarMonitoring), expected, timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsInEarMonitoring), substring, timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsInEarMonitoring), value, timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsInEarMonitoring), count, timeoutMs);
  }

  async scrollLinkToEnInProductsInEarMonitoringIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsInEarMonitoring));
  }

  async doubleClickLinkToEnInProductsMixers(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMixers));
  }

  async longPressLinkToEnInProductsMixers(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMixers));
  }

  async expectLinkToEnInProductsMixersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMixers), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMixersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMixers), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMixersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMixers), value, timeoutMs);
  }

  async expectLinkToEnInProductsMixersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMixers), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMixersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsMixers));
  }

  async doubleClickLinkToEnInProductsAccessories(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsAccessories));
  }

  async longPressLinkToEnInProductsAccessories(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsAccessories));
  }

  async expectLinkToEnInProductsAccessoriesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsAccessories), expected, timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsAccessories), substring, timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsAccessories), value, timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsAccessories), count, timeoutMs);
  }

  async scrollLinkToEnInProductsAccessoriesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsAccessories));
  }

  async doubleClickLinkToEnInProductsSoftware(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsSoftware));
  }

  async longPressLinkToEnInProductsSoftware(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsSoftware));
  }

  async expectLinkToEnInProductsSoftwareHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsSoftware), expected, timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsSoftware), substring, timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsSoftware), value, timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsSoftware), count, timeoutMs);
  }

  async scrollLinkToEnInProductsSoftwareIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProductsSoftware));
  }

  async doubleClickLinkToEnInProducts(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProducts));
  }

  async longPressLinkToEnInProducts(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProducts));
  }

  async expectLinkToEnInProductsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProducts), expected, timeoutMs);
  }

  async expectLinkToEnInProductsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProducts), substring, timeoutMs);
  }

  async expectLinkToEnInProductsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProducts), value, timeoutMs);
  }

  async expectLinkToEnInProductsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProducts), count, timeoutMs);
  }

  async scrollLinkToEnInProductsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInProducts));
  }

  async longPressAboutShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.aboutShure));
  }

  async expectAboutShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.aboutShure), expected, timeoutMs);
  }

  async expectAboutShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.aboutShure), substring, timeoutMs);
  }

  async expectAboutShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.aboutShure), value, timeoutMs);
  }

  async expectAboutShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.aboutShure), count, timeoutMs);
  }

  async scrollAboutShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.aboutShure));
  }

  async doubleClickLinkToEnInAboutUs(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUs));
  }

  async longPressLinkToEnInAboutUs(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUs));
  }

  async expectLinkToEnInAboutUsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUs), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUs), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUs), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUs), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUs));
  }

  async doubleClickLinkToEnInAboutUsHistory(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsHistory));
  }

  async longPressLinkToEnInAboutUsHistory(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsHistory));
  }

  async expectLinkToEnInAboutUsHistoryHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsHistory), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsHistory), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsHistory), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsHistory), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsHistoryIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsHistory));
  }

  async doubleClickLinkToEnInCareers(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInCareers));
  }

  async longPressLinkToEnInCareers(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInCareers));
  }

  async expectLinkToEnInCareersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInCareers), expected, timeoutMs);
  }

  async expectLinkToEnInCareersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInCareers), substring, timeoutMs);
  }

  async expectLinkToEnInCareersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInCareers), value, timeoutMs);
  }

  async expectLinkToEnInCareersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInCareers), count, timeoutMs);
  }

  async scrollLinkToEnInCareersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInCareers));
  }

  async doubleClickLinkToEnInAboutUsTheMixMatters(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async longPressLinkToEnInAboutUsTheMixMatters(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async expectLinkToEnInAboutUsTheMixMattersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsTheMixMatters), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsTheMixMatters), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsTheMixMatters), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsTheMixMatters), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsTheMixMattersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async doubleClickLinkToEnInAboutUsSustainability(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSustainability));
  }

  async longPressLinkToEnInAboutUsSustainability(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSustainability));
  }

  async expectLinkToEnInAboutUsSustainabilityHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSustainability), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSustainability), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSustainability), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSustainability), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsSustainabilityIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSustainability));
  }

  async doubleClickLinkToEnInPartners(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInPartners));
  }

  async longPressLinkToEnInPartners(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInPartners));
  }

  async expectLinkToEnInPartnersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInPartners), expected, timeoutMs);
  }

  async expectLinkToEnInPartnersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInPartners), substring, timeoutMs);
  }

  async expectLinkToEnInPartnersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInPartners), value, timeoutMs);
  }

  async expectLinkToEnInPartnersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInPartners), count, timeoutMs);
  }

  async scrollLinkToEnInPartnersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInPartners));
  }

  async doubleClickChangeCookiePreferences(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.changeCookiePreferences));
  }

  async longPressChangeCookiePreferences(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.changeCookiePreferences));
  }

  async expectChangeCookiePreferencesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.changeCookiePreferences), expected, timeoutMs);
  }

  async expectChangeCookiePreferencesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.changeCookiePreferences), substring, timeoutMs);
  }

  async expectChangeCookiePreferencesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.changeCookiePreferences), value, timeoutMs);
  }

  async expectChangeCookiePreferencesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.changeCookiePreferences), count, timeoutMs);
  }

  async scrollChangeCookiePreferencesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.changeCookiePreferences));
  }

  async doubleClickLinkToEnInLegalCandidatePrivacyPolicy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async longPressLinkToEnInLegalCandidatePrivacyPolicy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalCandidatePrivacyPolicy), expected, timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalCandidatePrivacyPolicy), substring, timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalCandidatePrivacyPolicy), value, timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalCandidatePrivacyPolicy), count, timeoutMs);
  }

  async scrollLinkToEnInLegalCandidatePrivacyPolicyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async longPressInsightsEvents(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.insightsEvents));
  }

  async expectInsightsEventsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.insightsEvents), expected, timeoutMs);
  }

  async expectInsightsEventsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.insightsEvents), substring, timeoutMs);
  }

  async expectInsightsEventsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.insightsEvents), value, timeoutMs);
  }

  async expectInsightsEventsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.insightsEvents), count, timeoutMs);
  }

  async scrollInsightsEventsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.insightsEvents));
  }

  async doubleClickLinkToEnInInsights(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInInsights));
  }

  async longPressLinkToEnInInsights(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInInsights));
  }

  async expectLinkToEnInInsightsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInInsights), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInInsights), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInInsights), value, timeoutMs);
  }

  async expectLinkToEnInInsightsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInInsights), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInInsights));
  }

  async doubleClickLinkToEnInNewsroom(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInNewsroom));
  }

  async longPressLinkToEnInNewsroom(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInNewsroom));
  }

  async expectLinkToEnInNewsroomHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInNewsroom), expected, timeoutMs);
  }

  async expectLinkToEnInNewsroomContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInNewsroom), substring, timeoutMs);
  }

  async expectLinkToEnInNewsroomValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInNewsroom), value, timeoutMs);
  }

  async expectLinkToEnInNewsroomEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInNewsroom), count, timeoutMs);
  }

  async scrollLinkToEnInNewsroomIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInNewsroom));
  }

  async doubleClickLinkToEnInEvents(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInEvents));
  }

  async longPressLinkToEnInEvents(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInEvents));
  }

  async expectLinkToEnInEventsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInEvents), expected, timeoutMs);
  }

  async expectLinkToEnInEventsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInEvents), substring, timeoutMs);
  }

  async expectLinkToEnInEventsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInEvents), value, timeoutMs);
  }

  async expectLinkToEnInEventsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInEvents), count, timeoutMs);
  }

  async scrollLinkToEnInEventsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInEvents));
  }

  async doubleClickLinkToEnInLivestream(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLivestream));
  }

  async longPressLinkToEnInLivestream(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLivestream));
  }

  async expectLinkToEnInLivestreamHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLivestream), expected, timeoutMs);
  }

  async expectLinkToEnInLivestreamContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLivestream), substring, timeoutMs);
  }

  async expectLinkToEnInLivestreamValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLivestream), value, timeoutMs);
  }

  async expectLinkToEnInLivestreamEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLivestream), count, timeoutMs);
  }

  async scrollLinkToEnInLivestreamIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLivestream));
  }

  async doubleClickLinkToEnInAboutUsSpectrum(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSpectrum));
  }

  async longPressLinkToEnInAboutUsSpectrum(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSpectrum));
  }

  async expectLinkToEnInAboutUsSpectrumHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSpectrum), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSpectrum), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSpectrum), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSpectrum), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsSpectrumIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSpectrum));
  }

  async longPressSupportButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.supportButton));
  }

  async expectSupportButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.supportButton), expected, timeoutMs);
  }

  async expectSupportButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.supportButton), substring, timeoutMs);
  }

  async expectSupportButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.supportButton), value, timeoutMs);
  }

  async expectSupportButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.supportButton), count, timeoutMs);
  }

  async scrollSupportButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.supportButton));
  }

  async doubleClickLinkToEnInSupportServiceRepair(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportServiceRepair));
  }

  async longPressLinkToEnInSupportServiceRepair(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportServiceRepair));
  }

  async expectLinkToEnInSupportServiceRepairHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportServiceRepair), expected, timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportServiceRepair), substring, timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportServiceRepair), value, timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportServiceRepair), count, timeoutMs);
  }

  async scrollLinkToEnInSupportServiceRepairIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportServiceRepair));
  }

  async doubleClickLinkToEnInSearch(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSearch));
  }

  async longPressLinkToEnInSearch(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSearch));
  }

  async expectLinkToEnInSearchHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSearch), expected, timeoutMs);
  }

  async expectLinkToEnInSearchContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSearch), substring, timeoutMs);
  }

  async expectLinkToEnInSearchValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSearch), value, timeoutMs);
  }

  async expectLinkToEnInSearchEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSearch), count, timeoutMs);
  }

  async scrollLinkToEnInSearchIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSearch));
  }

  async doubleClickLinkToEnInSupportTools(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportTools));
  }

  async longPressLinkToEnInSupportTools(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportTools));
  }

  async expectLinkToEnInSupportToolsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportTools), expected, timeoutMs);
  }

  async expectLinkToEnInSupportToolsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportTools), substring, timeoutMs);
  }

  async expectLinkToEnInSupportToolsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportTools), value, timeoutMs);
  }

  async expectLinkToEnInSupportToolsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportTools), count, timeoutMs);
  }

  async scrollLinkToEnInSupportToolsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportTools));
  }

  async doubleClickLinkToEnInShureAcademy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInShureAcademy));
  }

  async longPressLinkToEnInShureAcademy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInShureAcademy));
  }

  async expectLinkToEnInShureAcademyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInShureAcademy), expected, timeoutMs);
  }

  async expectLinkToEnInShureAcademyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInShureAcademy), substring, timeoutMs);
  }

  async expectLinkToEnInShureAcademyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInShureAcademy), value, timeoutMs);
  }

  async expectLinkToEnInShureAcademyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInShureAcademy), count, timeoutMs);
  }

  async scrollLinkToEnInShureAcademyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInShureAcademy));
  }

  async doubleClickLinkToEnInSupportDownloadsSoftwareFirmwareArchive(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async longPressLinkToEnInSupportDownloadsSoftwareFirmwareArchive(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), expected, timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), substring, timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), value, timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), count, timeoutMs);
  }

  async scrollLinkToEnInSupportDownloadsSoftwareFirmwareArchiveIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async doubleClickLinkToEnInSupportWarranty(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportWarranty));
  }

  async longPressLinkToEnInSupportWarranty(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportWarranty));
  }

  async expectLinkToEnInSupportWarrantyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportWarranty), expected, timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportWarranty), substring, timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportWarranty), value, timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportWarranty), count, timeoutMs);
  }

  async scrollLinkToEnInSupportWarrantyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportWarranty));
  }

  async doubleClickLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async longPressLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), expected, timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), substring, timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), value, timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), count, timeoutMs);
  }

  async scrollLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async doubleClickLinkToEnInAboutUsSecurity(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSecurity));
  }

  async longPressLinkToEnInAboutUsSecurity(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSecurity));
  }

  async expectLinkToEnInAboutUsSecurityHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSecurity), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSecurity), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSecurity), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSecurity), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsSecurityIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInAboutUsSecurity));
  }

  async doubleClickLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async longPressLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), expected, timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), substring, timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), value, timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), count, timeoutMs);
  }

  async scrollLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async doubleClickLinkToEnInSupportLinkToEnInSupport(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportLinkToEnInSupport));
  }

  async longPressLinkToEnInSupportLinkToEnInSupport(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportLinkToEnInSupport));
  }

  async expectLinkToEnInSupportLinkToEnInSupportHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportLinkToEnInSupport), expected, timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportLinkToEnInSupport), substring, timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportLinkToEnInSupport), value, timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportLinkToEnInSupport), count, timeoutMs);
  }

  async scrollLinkToEnInSupportLinkToEnInSupportIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInSupportLinkToEnInSupport));
  }

  async doubleClickLinkToHttpsWwwFacebookComShureinc(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async longPressLinkToHttpsWwwFacebookComShureinc(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async expectLinkToHttpsWwwFacebookComShureincHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwFacebookComShureinc), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwFacebookComShureinc), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwFacebookComShureinc), value, timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwFacebookComShureinc), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwFacebookComShureincIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async doubleClickLinkToHttpsTwitterComShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsTwitterComShure));
  }

  async longPressLinkToHttpsTwitterComShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsTwitterComShure));
  }

  async expectLinkToHttpsTwitterComShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsTwitterComShure), expected, timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsTwitterComShure), substring, timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsTwitterComShure), value, timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsTwitterComShure), count, timeoutMs);
  }

  async scrollLinkToHttpsTwitterComShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsTwitterComShure));
  }

  async doubleClickLinkToHttpsWwwInstagramComShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwInstagramComShure));
  }

  async longPressLinkToHttpsWwwInstagramComShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwInstagramComShure));
  }

  async expectLinkToHttpsWwwInstagramComShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwInstagramComShure), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwInstagramComShure), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwInstagramComShure), value, timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwInstagramComShure), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwInstagramComShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwInstagramComShure));
  }

  async doubleClickLinkToHttpsWwwLinkedinComCompanyShureIncorporated(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async longPressLinkToHttpsWwwLinkedinComCompanyShureIncorporated(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), value, timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwLinkedinComCompanyShureIncorporatedIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async doubleClickLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async longPressLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), expected, timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), substring, timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), value, timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), count, timeoutMs);
  }

  async scrollLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async doubleClickLinkToHttpsWwwYoutubeComUserShureinc(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async longPressLinkToHttpsWwwYoutubeComUserShureinc(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwYoutubeComUserShureinc), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwYoutubeComUserShureinc), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwYoutubeComUserShureinc), value, timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwYoutubeComUserShureinc), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwYoutubeComUserShureincIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async doubleClickLinkToHttpsWwwTiktokComShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwTiktokComShure));
  }

  async longPressLinkToHttpsWwwTiktokComShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwTiktokComShure));
  }

  async expectLinkToHttpsWwwTiktokComShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwTiktokComShure), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwTiktokComShure), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwTiktokComShure), value, timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwTiktokComShure), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwTiktokComShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToHttpsWwwTiktokComShure));
  }

  async doubleClickLinkToEnInLegalPrivacy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalPrivacy));
  }

  async longPressLinkToEnInLegalPrivacy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalPrivacy));
  }

  async expectLinkToEnInLegalPrivacyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalPrivacy), expected, timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalPrivacy), substring, timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalPrivacy), value, timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalPrivacy), count, timeoutMs);
  }

  async scrollLinkToEnInLegalPrivacyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalPrivacy));
  }

  async doubleClickLinkToEnInLegalTermsAndConditionsOfWebsiteUse(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async longPressLinkToEnInLegalTermsAndConditionsOfWebsiteUse(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), expected, timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), substring, timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), value, timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), count, timeoutMs);
  }

  async scrollLinkToEnInLegalTermsAndConditionsOfWebsiteUseIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async doubleClickLinkToEnInLegal(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegal));
  }

  async longPressLinkToEnInLegal(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegal));
  }

  async expectLinkToEnInLegalHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegal), expected, timeoutMs);
  }

  async expectLinkToEnInLegalContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegal), substring, timeoutMs);
  }

  async expectLinkToEnInLegalValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegal), value, timeoutMs);
  }

  async expectLinkToEnInLegalEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegal), count, timeoutMs);
  }

  async scrollLinkToEnInLegalIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegal));
  }

  async doubleClickLinkToEnInLegalImprint(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalImprint));
  }

  async longPressLinkToEnInLegalImprint(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalImprint));
  }

  async expectLinkToEnInLegalImprintHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalImprint), expected, timeoutMs);
  }

  async expectLinkToEnInLegalImprintContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalImprint), substring, timeoutMs);
  }

  async expectLinkToEnInLegalImprintValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalImprint), value, timeoutMs);
  }

  async expectLinkToEnInLegalImprintEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalImprint), count, timeoutMs);
  }

  async scrollLinkToEnInLegalImprintIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LiveStreamingMicrophonesPage.L.linkToEnInLegalImprint));
  }

}
