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

export class MicrophonesForMusiciansPage {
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
    sM58SM4LifestyleAcousticGuitar02Webp: { strategy: 'altText' as const, value: 'SM58_SM4_Lifestyle_AcousticGuitar_02.webp', role: 'img', actionKind: 'generic' as const },
    microphonesForMusicians: { strategy: 'role' as const, value: 'Microphones for Musicians', role: 'heading', level: 1, actionKind: 'text' as const },
    linkToEnInApplicationsHomeRecording: { strategy: 'role' as const, value: 'Link to /en-IN/applications/home-recording', role: 'link', actionKind: 'link' as const },
    linkToEnInApplicationsVocals: { strategy: 'role' as const, value: 'Link to /en-IN/applications/vocals', role: 'link', actionKind: 'link' as const },
    linkToEnInApplicationsGuitarBass: { strategy: 'role' as const, value: 'Link to /en-IN/applications/guitar-bass', role: 'link', actionKind: 'link' as const },
    microphonesForMusicians2: { strategy: 'role' as const, value: 'Microphones for Musicians', role: 'heading', level: 2, actionKind: 'text' as const },
    linkToEnInApplicationsHomeRecordingLink: { strategy: 'role' as const, value: 'Link to /en-IN/applications/home-recording', role: 'link', actionKind: 'link' as const },
    sM4GatorBoomArmEnvironmentWebp: { strategy: 'altText' as const, value: 'SM4_Gator_BoomArm_Environment.webp', role: 'img', actionKind: 'generic' as const },
    homeRecordingEssentialsTo: { strategy: 'role' as const, value: 'Home recording essentials to achieve', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInApplicationsHomeRecordingLinkToEnInApplicationsHo: { strategy: 'role' as const, value: 'Link to /en-IN/applications/home-recording', role: 'link', actionKind: 'link' as const },
    linkToEnInApplicationsVocalsLink: { strategy: 'role' as const, value: 'Link to /en-IN/applications/vocals', role: 'link', actionKind: 'link' as const },
    sM58MusicianVocalsInHandCloseUpWebWebp: { strategy: 'altText' as const, value: 'SM58_Musician_Vocals_InHand_CloseUp_web.webp', role: 'img', actionKind: 'generic' as const },
    meetTheWorldSMost: { strategy: 'role' as const, value: 'Meet the world’s most famous mics.', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInApplicationsVocalsLinkToEnInApplicationsVo: { strategy: 'role' as const, value: 'Link to /en-IN/applications/vocals', role: 'link', actionKind: 'link' as const },
    linkToEnInApplicationsGuitarBassLink: { strategy: 'role' as const, value: 'Link to /en-IN/applications/guitar-bass', role: 'link', actionKind: 'link' as const },
    glxDPlusBodypackGuitarStrapBackWebWebp: { strategy: 'altText' as const, value: 'GLX-D_Plus_Bodypack_GuitarStrap_Back_web.webp', role: 'img', actionKind: 'generic' as const },
    pushYourPerformanceWay: { strategy: 'role' as const, value: 'Push your performance way past the fretboard.', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInApplicationsGuitarBassLinkToEnInApplicationsGu: { strategy: 'role' as const, value: 'Link to /en-IN/applications/guitar-bass', role: 'link', actionKind: 'link' as const },
    featuredProducts: { strategy: 'role' as const, value: 'Featured Products', role: 'heading', level: 2, actionKind: 'text' as const },
    linkToEnInAudioProfessionalsNexadyne: { strategy: 'role' as const, value: 'Link to /en-IN/audio-professionals/nexadyne', role: 'link', actionKind: 'link' as const },
    nexadyneMicsOnStageWithVocalMicsFinalCmykWebp: { strategy: 'altText' as const, value: 'Nexadyne Mics on Stage_WithVocalMics_Final_CMYK.webp', role: 'img', actionKind: 'generic' as const },
    bringYourVocalsGuitars: { strategy: 'role' as const, value: 'Bring your vocals, guitars and drums to life -', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInAudioProfessionalsNexadyneLink: { strategy: 'role' as const, value: 'Link to /en-IN/audio-professionals/nexadyne', role: 'link', actionKind: 'link' as const },
    linkToEnInProductsMicrophonesSm58: { strategy: 'role' as const, value: 'Link to /en-IN/products/microphones/sm58', role: 'link', actionKind: 'link' as const },
    sM58LightGrayWebWebp: { strategy: 'altText' as const, value: 'SM58_Light_Gray_web.webp', role: 'img', actionKind: 'generic' as const },
    itSTheMicEmoji: { strategy: 'role' as const, value: 'It’s the mic emoji. What does that tell you?', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInProductsMicrophonesSm58Link: { strategy: 'role' as const, value: 'Link to /en-IN/products/microphones/sm58', role: 'link', actionKind: 'link' as const },
    linkToEnInProductsWirelessSystemsGlxDPlusGlxd16p: { strategy: 'role' as const, value: 'Link to /en-IN/products/wireless-systems/glx-d_plus/glxd16p', role: 'link', actionKind: 'link' as const },
    glxDPlusCloseUpPedalBoardShoeWebWebp: { strategy: 'altText' as const, value: 'GLX-D_Plus_CloseUp_PedalBoard_Shoe_web.webp', role: 'img', actionKind: 'generic' as const },
    legendaryWirelessSoundOn: { strategy: 'role' as const, value: 'Legendary wireless sound on your pedalboard.', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInProductsWirelessSystemsGlxDPlusGlxd16pLink: { strategy: 'role' as const, value: 'Link to /en-IN/products/wireless-systems/glx-d_plus/glxd16p', role: 'link', actionKind: 'link' as const },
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
  } as const;

  constructor(private readonly page: Page) {}

  async clickSkipToContent(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.skipToContent));
  }

  async doubleClickSkipToContent(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.skipToContent));
  }

  async expectSkipToContentVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.skipToContent), timeoutMs, soft);
  }

  async clickIndia(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.india));
  }

  async doubleClickIndia(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.india));
  }

  async expectIndiaVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.india), timeoutMs, soft);
  }

  async clickLinkToEnInPartnerLocator(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInPartnerLocator));
  }

  async expectLinkToEnInPartnerLocatorVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInPartnerLocator), timeoutMs, soft);
  }

  async clickLinkToHttpsCloudShureCom(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsCloudShureCom));
  }

  async expectLinkToHttpsCloudShureComVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsCloudShureCom), timeoutMs, soft);
  }

  async clickLinkToEnIn(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnIn));
  }

  async expectLinkToEnInVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnIn), timeoutMs, soft);
  }

  async clickProducts(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.products));
  }

  async doubleClickProducts(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.products));
  }

  async expectProductsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.products), timeoutMs, soft);
  }

  async clickDiscover(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.discover));
  }

  async doubleClickDiscover(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.discover));
  }

  async expectDiscoverVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.discover), timeoutMs, soft);
  }

  async clickSupport(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.support));
  }

  async doubleClickSupport(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.support));
  }

  async expectSupportVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.support), timeoutMs, soft);
  }

  async fillSearch(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.search), value);
  }

  async clearSearch(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.search));
  }

  async getSearchValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.search));
  }

  async expectSearchVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.search), timeoutMs, soft);
  }

  async clickSearchIcon(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.searchIcon));
  }

  async expectSearchIconVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.searchIcon), timeoutMs, soft);
  }

  async clickLinkToEnInApplications(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplications));
  }

  async expectLinkToEnInApplicationsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplications), timeoutMs, soft);
  }

  async clickSM58SM4LifestyleAcousticGuitar02Webp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58SM4LifestyleAcousticGuitar02Webp));
  }

  async expectSM58SM4LifestyleAcousticGuitar02WebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58SM4LifestyleAcousticGuitar02Webp), timeoutMs, soft);
  }

  async getInnerTextMicrophonesForMusicians(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.microphonesForMusicians));
  }

  async expectMicrophonesForMusiciansVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.microphonesForMusicians), timeoutMs, soft);
  }

  async clickLinkToEnInApplicationsHomeRecording(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecording));
  }

  async expectLinkToEnInApplicationsHomeRecordingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecording), timeoutMs, soft);
  }

  async clickLinkToEnInApplicationsVocals(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocals));
  }

  async expectLinkToEnInApplicationsVocalsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocals), timeoutMs, soft);
  }

  async clickLinkToEnInApplicationsGuitarBass(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBass));
  }

  async expectLinkToEnInApplicationsGuitarBassVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBass), timeoutMs, soft);
  }

  async getInnerTextMicrophonesForMusicians2(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.microphonesForMusicians2));
  }

  async expectMicrophonesForMusicians2Visible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.microphonesForMusicians2), timeoutMs, soft);
  }

  async clickLinkToEnInApplicationsHomeRecordingLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecordingLink));
  }

  async expectLinkToEnInApplicationsHomeRecordingLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecordingLink), timeoutMs, soft);
  }

  async clickSM4GatorBoomArmEnvironmentWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.sM4GatorBoomArmEnvironmentWebp));
  }

  async expectSM4GatorBoomArmEnvironmentWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.sM4GatorBoomArmEnvironmentWebp), timeoutMs, soft);
  }

  async getInnerTextHomeRecordingEssentialsTo(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.homeRecordingEssentialsTo));
  }

  async expectHomeRecordingEssentialsToVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.homeRecordingEssentialsTo), timeoutMs, soft);
  }

  async clickLinkToEnInApplicationsHomeRecordingLinkToEnInApplicationsHo(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecordingLinkToEnInApplicationsHo));
  }

  async expectLinkToEnInApplicationsHomeRecordingLinkToEnInApplicationsHoVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecordingLinkToEnInApplicationsHo), timeoutMs, soft);
  }

  async clickLinkToEnInApplicationsVocalsLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocalsLink));
  }

  async expectLinkToEnInApplicationsVocalsLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocalsLink), timeoutMs, soft);
  }

  async clickSM58MusicianVocalsInHandCloseUpWebWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58MusicianVocalsInHandCloseUpWebWebp));
  }

  async expectSM58MusicianVocalsInHandCloseUpWebWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58MusicianVocalsInHandCloseUpWebWebp), timeoutMs, soft);
  }

  async getInnerTextMeetTheWorldSMost(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.meetTheWorldSMost));
  }

  async expectMeetTheWorldSMostVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.meetTheWorldSMost), timeoutMs, soft);
  }

  async clickLinkToEnInApplicationsVocalsLinkToEnInApplicationsVo(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocalsLinkToEnInApplicationsVo));
  }

  async expectLinkToEnInApplicationsVocalsLinkToEnInApplicationsVoVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocalsLinkToEnInApplicationsVo), timeoutMs, soft);
  }

  async clickLinkToEnInApplicationsGuitarBassLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBassLink));
  }

  async expectLinkToEnInApplicationsGuitarBassLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBassLink), timeoutMs, soft);
  }

  async clickGlxDPlusBodypackGuitarStrapBackWebWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.glxDPlusBodypackGuitarStrapBackWebWebp));
  }

  async expectGlxDPlusBodypackGuitarStrapBackWebWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.glxDPlusBodypackGuitarStrapBackWebWebp), timeoutMs, soft);
  }

  async getInnerTextPushYourPerformanceWay(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.pushYourPerformanceWay));
  }

  async expectPushYourPerformanceWayVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.pushYourPerformanceWay), timeoutMs, soft);
  }

  async clickLinkToEnInApplicationsGuitarBassLinkToEnInApplicationsGu(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBassLinkToEnInApplicationsGu));
  }

  async expectLinkToEnInApplicationsGuitarBassLinkToEnInApplicationsGuVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBassLinkToEnInApplicationsGu), timeoutMs, soft);
  }

  async getInnerTextFeaturedProducts(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.featuredProducts));
  }

  async expectFeaturedProductsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.featuredProducts), timeoutMs, soft);
  }

  async clickLinkToEnInAudioProfessionalsNexadyne(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAudioProfessionalsNexadyne));
  }

  async expectLinkToEnInAudioProfessionalsNexadyneVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAudioProfessionalsNexadyne), timeoutMs, soft);
  }

  async clickNexadyneMicsOnStageWithVocalMicsFinalCmykWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.nexadyneMicsOnStageWithVocalMicsFinalCmykWebp));
  }

  async expectNexadyneMicsOnStageWithVocalMicsFinalCmykWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.nexadyneMicsOnStageWithVocalMicsFinalCmykWebp), timeoutMs, soft);
  }

  async getInnerTextBringYourVocalsGuitars(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.bringYourVocalsGuitars));
  }

  async expectBringYourVocalsGuitarsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.bringYourVocalsGuitars), timeoutMs, soft);
  }

  async clickLinkToEnInAudioProfessionalsNexadyneLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAudioProfessionalsNexadyneLink));
  }

  async expectLinkToEnInAudioProfessionalsNexadyneLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAudioProfessionalsNexadyneLink), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMicrophonesSm58(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesSm58));
  }

  async expectLinkToEnInProductsMicrophonesSm58Visible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesSm58), timeoutMs, soft);
  }

  async clickSM58LightGrayWebWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58LightGrayWebWebp));
  }

  async expectSM58LightGrayWebWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58LightGrayWebWebp), timeoutMs, soft);
  }

  async getInnerTextItSTheMicEmoji(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.itSTheMicEmoji));
  }

  async expectItSTheMicEmojiVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.itSTheMicEmoji), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMicrophonesSm58Link(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesSm58Link));
  }

  async expectLinkToEnInProductsMicrophonesSm58LinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesSm58Link), timeoutMs, soft);
  }

  async clickLinkToEnInProductsWirelessSystemsGlxDPlusGlxd16p(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystemsGlxDPlusGlxd16p));
  }

  async expectLinkToEnInProductsWirelessSystemsGlxDPlusGlxd16pVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystemsGlxDPlusGlxd16p), timeoutMs, soft);
  }

  async clickGlxDPlusCloseUpPedalBoardShoeWebWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.glxDPlusCloseUpPedalBoardShoeWebWebp));
  }

  async expectGlxDPlusCloseUpPedalBoardShoeWebWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.glxDPlusCloseUpPedalBoardShoeWebWebp), timeoutMs, soft);
  }

  async getInnerTextLegendaryWirelessSoundOn(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.legendaryWirelessSoundOn));
  }

  async expectLegendaryWirelessSoundOnVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.legendaryWirelessSoundOn), timeoutMs, soft);
  }

  async clickLinkToEnInProductsWirelessSystemsGlxDPlusGlxd16pLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystemsGlxDPlusGlxd16pLink));
  }

  async expectLinkToEnInProductsWirelessSystemsGlxDPlusGlxd16pLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystemsGlxDPlusGlxd16pLink), timeoutMs, soft);
  }

  async getInnerTextReadyToUpgradeYour(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.readyToUpgradeYour));
  }

  async expectReadyToUpgradeYourVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.readyToUpgradeYour), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMicrophones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophones));
  }

  async expectLinkToEnInProductsMicrophonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophones), timeoutMs, soft);
  }

  async getInnerTextPlanningYourNextTour(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.planningYourNextTour));
  }

  async expectPlanningYourNextTourVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.planningYourNextTour), timeoutMs, soft);
  }

  async clickLinkToEnInProductRequest(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductRequest));
  }

  async expectLinkToEnInProductRequestVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductRequest), timeoutMs, soft);
  }

  async clickLinkToHttpsStoreShureComInfoShipping(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoShipping));
  }

  async expectLinkToHttpsStoreShureComInfoShippingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoShipping), timeoutMs, soft);
  }

  async getInnerTextFreeShipping(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.freeShipping));
  }

  async expectFreeShippingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.freeShipping), timeoutMs, soft);
  }

  async clickLinkToHttpsStoreShureComInfoShippingLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoShippingLink));
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoShippingLink), timeoutMs, soft);
  }

  async clickLinkToHttpsStoreShureComInfoReturns(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoReturns));
  }

  async expectLinkToHttpsStoreShureComInfoReturnsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoReturns), timeoutMs, soft);
  }

  async getInnerTextDayReturnPolicy(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.dayReturnPolicy));
  }

  async expectDayReturnPolicyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.dayReturnPolicy), timeoutMs, soft);
  }

  async clickLinkToHttpsStoreShureComInfoReturnsLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoReturnsLink));
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoReturnsLink), timeoutMs, soft);
  }

  async clickLinkToEnInSupport(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupport));
  }

  async expectLinkToEnInSupportVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupport), timeoutMs, soft);
  }

  async getInnerTextExpertTechSupport(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.expertTechSupport));
  }

  async expectExpertTechSupportVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.expertTechSupport), timeoutMs, soft);
  }

  async clickLinkToEnInSupportLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportLink));
  }

  async expectLinkToEnInSupportLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportLink), timeoutMs, soft);
  }

  async clickLinkToEnInLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLink));
  }

  async expectLinkToEnInLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLink), timeoutMs, soft);
  }

  async getInnerTextStayConnected(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.stayConnected));
  }

  async expectStayConnectedVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.stayConnected), timeoutMs, soft);
  }

  async clickLinkToEnInNewsletter(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInNewsletter));
  }

  async expectLinkToEnInNewsletterVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInNewsletter), timeoutMs, soft);
  }

  async clickProductsButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.productsButton));
  }

  async doubleClickProductsButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.productsButton));
  }

  async expectProductsButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.productsButton), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMicrophonesLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesLink));
  }

  async expectLinkToEnInProductsMicrophonesLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesLink), timeoutMs, soft);
  }

  async clickLinkToEnInProductsWirelessSystems(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystems));
  }

  async expectLinkToEnInProductsWirelessSystemsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystems), timeoutMs, soft);
  }

  async clickLinkToEnInProductsVideoConferencing(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsVideoConferencing));
  }

  async expectLinkToEnInProductsVideoConferencingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsVideoConferencing), timeoutMs, soft);
  }

  async clickLinkToEnInProductsHeadphones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsHeadphones));
  }

  async expectLinkToEnInProductsHeadphonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsHeadphones), timeoutMs, soft);
  }

  async clickLinkToEnInProductsEarphones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsEarphones));
  }

  async expectLinkToEnInProductsEarphonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsEarphones), timeoutMs, soft);
  }

  async clickLinkToEnInProductsInEarMonitoring(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsInEarMonitoring));
  }

  async expectLinkToEnInProductsInEarMonitoringVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsInEarMonitoring), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMixers(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMixers));
  }

  async expectLinkToEnInProductsMixersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMixers), timeoutMs, soft);
  }

  async clickLinkToEnInProductsAccessories(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsAccessories));
  }

  async expectLinkToEnInProductsAccessoriesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsAccessories), timeoutMs, soft);
  }

  async clickLinkToEnInProductsSoftware(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsSoftware));
  }

  async expectLinkToEnInProductsSoftwareVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsSoftware), timeoutMs, soft);
  }

  async clickLinkToEnInProducts(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProducts));
  }

  async expectLinkToEnInProductsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProducts), timeoutMs, soft);
  }

  async clickAboutShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.aboutShure));
  }

  async doubleClickAboutShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.aboutShure));
  }

  async expectAboutShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.aboutShure), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUs(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUs));
  }

  async expectLinkToEnInAboutUsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUs), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsHistory(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsHistory));
  }

  async expectLinkToEnInAboutUsHistoryVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsHistory), timeoutMs, soft);
  }

  async clickLinkToEnInCareers(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInCareers));
  }

  async expectLinkToEnInCareersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInCareers), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsTheMixMatters(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async expectLinkToEnInAboutUsTheMixMattersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsSustainability(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSustainability));
  }

  async expectLinkToEnInAboutUsSustainabilityVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSustainability), timeoutMs, soft);
  }

  async clickLinkToEnInPartners(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInPartners));
  }

  async expectLinkToEnInPartnersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInPartners), timeoutMs, soft);
  }

  async clickChangeCookiePreferences(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.changeCookiePreferences));
  }

  async expectChangeCookiePreferencesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.changeCookiePreferences), timeoutMs, soft);
  }

  async clickLinkToEnInLegalCandidatePrivacyPolicy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs, soft);
  }

  async clickInsightsEvents(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.insightsEvents));
  }

  async doubleClickInsightsEvents(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.insightsEvents));
  }

  async expectInsightsEventsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.insightsEvents), timeoutMs, soft);
  }

  async clickLinkToEnInInsights(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInInsights));
  }

  async expectLinkToEnInInsightsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInInsights), timeoutMs, soft);
  }

  async clickLinkToEnInNewsroom(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInNewsroom));
  }

  async expectLinkToEnInNewsroomVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInNewsroom), timeoutMs, soft);
  }

  async clickLinkToEnInEvents(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInEvents));
  }

  async expectLinkToEnInEventsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInEvents), timeoutMs, soft);
  }

  async clickLinkToEnInLivestream(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLivestream));
  }

  async expectLinkToEnInLivestreamVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLivestream), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsSpectrum(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSpectrum));
  }

  async expectLinkToEnInAboutUsSpectrumVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSpectrum), timeoutMs, soft);
  }

  async clickSupportButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.supportButton));
  }

  async doubleClickSupportButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.supportButton));
  }

  async expectSupportButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.supportButton), timeoutMs, soft);
  }

  async clickLinkToEnInSupportServiceRepair(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportServiceRepair));
  }

  async expectLinkToEnInSupportServiceRepairVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportServiceRepair), timeoutMs, soft);
  }

  async clickLinkToEnInSearch(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSearch));
  }

  async expectLinkToEnInSearchVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSearch), timeoutMs, soft);
  }

  async clickLinkToEnInSupportTools(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportTools));
  }

  async expectLinkToEnInSupportToolsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportTools), timeoutMs, soft);
  }

  async clickLinkToEnInShureAcademy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInShureAcademy));
  }

  async expectLinkToEnInShureAcademyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInShureAcademy), timeoutMs, soft);
  }

  async clickLinkToEnInSupportDownloadsSoftwareFirmwareArchive(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs, soft);
  }

  async clickLinkToEnInSupportWarranty(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportWarranty));
  }

  async expectLinkToEnInSupportWarrantyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportWarranty), timeoutMs, soft);
  }

  async clickLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsSecurity(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSecurity));
  }

  async expectLinkToEnInAboutUsSecurityVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSecurity), timeoutMs, soft);
  }

  async clickLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs, soft);
  }

  async clickLinkToEnInSupportLinkToEnInSupport(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportLinkToEnInSupport));
  }

  async expectLinkToEnInSupportLinkToEnInSupportVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwFacebookComShureinc(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async expectLinkToHttpsWwwFacebookComShureincVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs, soft);
  }

  async clickLinkToHttpsTwitterComShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsTwitterComShure));
  }

  async expectLinkToHttpsTwitterComShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsTwitterComShure), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwInstagramComShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwInstagramComShure));
  }

  async expectLinkToHttpsWwwInstagramComShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwInstagramComShure), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwLinkedinComCompanyShureIncorporated(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs, soft);
  }

  async clickLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwYoutubeComUserShureinc(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwTiktokComShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwTiktokComShure));
  }

  async expectLinkToHttpsWwwTiktokComShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwTiktokComShure), timeoutMs, soft);
  }

  async clickLinkToEnInLegalPrivacy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalPrivacy));
  }

  async expectLinkToEnInLegalPrivacyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalPrivacy), timeoutMs, soft);
  }

  async clickLinkToEnInLegalTermsAndConditionsOfWebsiteUse(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs, soft);
  }

  async clickLinkToEnInLegal(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegal));
  }

  async expectLinkToEnInLegalVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegal), timeoutMs, soft);
  }

  async clickLinkToEnInLegalImprint(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalImprint));
  }

  async expectLinkToEnInLegalImprintVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalImprint), timeoutMs, soft);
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
    await expectPageTitle(this.page, 'Microphones for Musicians - Shure India', timeoutMs);
  }


  async longPressSkipToContent(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.skipToContent));
  }

  async expectSkipToContentHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.skipToContent), expected, timeoutMs);
  }

  async expectSkipToContentContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.skipToContent), substring, timeoutMs);
  }

  async expectSkipToContentValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.skipToContent), value, timeoutMs);
  }

  async expectSkipToContentEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.skipToContent), count, timeoutMs);
  }

  async scrollSkipToContentIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.skipToContent));
  }

  async longPressIndia(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.india));
  }

  async expectIndiaHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.india), timeoutMs);
  }

  async expectIndiaText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.india), expected, timeoutMs);
  }

  async expectIndiaContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.india), substring, timeoutMs);
  }

  async expectIndiaValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.india), value, timeoutMs);
  }

  async expectIndiaEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.india), timeoutMs);
  }

  async expectIndiaDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.india), timeoutMs);
  }

  async expectIndiaChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.india), timeoutMs);
  }

  async expectIndiaUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.india), timeoutMs);
  }

  async expectIndiaFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.india), timeoutMs);
  }

  async expectIndiaCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.india), count, timeoutMs);
  }

  async scrollIndiaIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.india));
  }

  async doubleClickLinkToEnInPartnerLocator(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInPartnerLocator));
  }

  async longPressLinkToEnInPartnerLocator(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInPartnerLocator));
  }

  async expectLinkToEnInPartnerLocatorHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInPartnerLocator), expected, timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInPartnerLocator), substring, timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInPartnerLocator), value, timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInPartnerLocator), count, timeoutMs);
  }

  async scrollLinkToEnInPartnerLocatorIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInPartnerLocator));
  }

  async doubleClickLinkToHttpsCloudShureCom(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsCloudShureCom));
  }

  async longPressLinkToHttpsCloudShureCom(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsCloudShureCom));
  }

  async expectLinkToHttpsCloudShureComHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsCloudShureCom), expected, timeoutMs);
  }

  async expectLinkToHttpsCloudShureComContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsCloudShureCom), substring, timeoutMs);
  }

  async expectLinkToHttpsCloudShureComValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsCloudShureCom), value, timeoutMs);
  }

  async expectLinkToHttpsCloudShureComEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsCloudShureCom), count, timeoutMs);
  }

  async scrollLinkToHttpsCloudShureComIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsCloudShureCom));
  }

  async doubleClickLinkToEnIn(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnIn));
  }

  async longPressLinkToEnIn(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnIn));
  }

  async expectLinkToEnInHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnIn), expected, timeoutMs);
  }

  async expectLinkToEnInContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnIn), substring, timeoutMs);
  }

  async expectLinkToEnInValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnIn), value, timeoutMs);
  }

  async expectLinkToEnInEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnIn), count, timeoutMs);
  }

  async scrollLinkToEnInIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnIn));
  }

  async longPressProducts(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.products));
  }

  async expectProductsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.products), timeoutMs);
  }

  async expectProductsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.products), expected, timeoutMs);
  }

  async expectProductsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.products), substring, timeoutMs);
  }

  async expectProductsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.products), value, timeoutMs);
  }

  async expectProductsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.products), timeoutMs);
  }

  async expectProductsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.products), timeoutMs);
  }

  async expectProductsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.products), timeoutMs);
  }

  async expectProductsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.products), timeoutMs);
  }

  async expectProductsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.products), timeoutMs);
  }

  async expectProductsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.products), count, timeoutMs);
  }

  async scrollProductsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.products));
  }

  async longPressDiscover(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.discover));
  }

  async expectDiscoverHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.discover), timeoutMs);
  }

  async expectDiscoverText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.discover), expected, timeoutMs);
  }

  async expectDiscoverContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.discover), substring, timeoutMs);
  }

  async expectDiscoverValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.discover), value, timeoutMs);
  }

  async expectDiscoverEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.discover), timeoutMs);
  }

  async expectDiscoverDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.discover), timeoutMs);
  }

  async expectDiscoverChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.discover), timeoutMs);
  }

  async expectDiscoverUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.discover), timeoutMs);
  }

  async expectDiscoverFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.discover), timeoutMs);
  }

  async expectDiscoverCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.discover), count, timeoutMs);
  }

  async scrollDiscoverIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.discover));
  }

  async longPressSupport(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.support));
  }

  async expectSupportHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.support), timeoutMs);
  }

  async expectSupportText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.support), expected, timeoutMs);
  }

  async expectSupportContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.support), substring, timeoutMs);
  }

  async expectSupportValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.support), value, timeoutMs);
  }

  async expectSupportEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.support), timeoutMs);
  }

  async expectSupportDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.support), timeoutMs);
  }

  async expectSupportChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.support), timeoutMs);
  }

  async expectSupportUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.support), timeoutMs);
  }

  async expectSupportFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.support), timeoutMs);
  }

  async expectSupportCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.support), count, timeoutMs);
  }

  async scrollSupportIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.support));
  }

  async typeTextSearch(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.search), value);
  }

  async expectSearchHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.search), timeoutMs);
  }

  async expectSearchText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.search), expected, timeoutMs);
  }

  async expectSearchContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.search), substring, timeoutMs);
  }

  async expectSearchValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.search), value, timeoutMs);
  }

  async expectSearchEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.search), timeoutMs);
  }

  async expectSearchDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.search), timeoutMs);
  }

  async expectSearchChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.search), timeoutMs);
  }

  async expectSearchUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.search), timeoutMs);
  }

  async expectSearchFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.search), timeoutMs);
  }

  async expectSearchCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.search), count, timeoutMs);
  }

  async scrollSearchIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.search));
  }

  async doubleClickSearchIcon(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.searchIcon));
  }

  async longPressSearchIcon(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.searchIcon));
  }

  async expectSearchIconHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.searchIcon), expected, timeoutMs);
  }

  async expectSearchIconContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.searchIcon), substring, timeoutMs);
  }

  async expectSearchIconValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.searchIcon), value, timeoutMs);
  }

  async expectSearchIconEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.searchIcon), count, timeoutMs);
  }

  async scrollSearchIconIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.searchIcon));
  }

  async doubleClickLinkToEnInApplications(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplications));
  }

  async longPressLinkToEnInApplications(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplications));
  }

  async expectLinkToEnInApplicationsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplications), timeoutMs);
  }

  async expectLinkToEnInApplicationsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplications), expected, timeoutMs);
  }

  async expectLinkToEnInApplicationsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplications), substring, timeoutMs);
  }

  async expectLinkToEnInApplicationsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplications), value, timeoutMs);
  }

  async expectLinkToEnInApplicationsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplications), timeoutMs);
  }

  async expectLinkToEnInApplicationsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplications), timeoutMs);
  }

  async expectLinkToEnInApplicationsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplications), timeoutMs);
  }

  async expectLinkToEnInApplicationsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplications), timeoutMs);
  }

  async expectLinkToEnInApplicationsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplications), timeoutMs);
  }

  async expectLinkToEnInApplicationsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplications), count, timeoutMs);
  }

  async scrollLinkToEnInApplicationsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplications));
  }

  async doubleClickSM58SM4LifestyleAcousticGuitar02Webp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58SM4LifestyleAcousticGuitar02Webp));
  }

  async longPressSM58SM4LifestyleAcousticGuitar02Webp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58SM4LifestyleAcousticGuitar02Webp));
  }

  async expectSM58SM4LifestyleAcousticGuitar02WebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58SM4LifestyleAcousticGuitar02Webp), timeoutMs);
  }

  async expectSM58SM4LifestyleAcousticGuitar02WebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58SM4LifestyleAcousticGuitar02Webp), expected, timeoutMs);
  }

  async expectSM58SM4LifestyleAcousticGuitar02WebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58SM4LifestyleAcousticGuitar02Webp), substring, timeoutMs);
  }

  async expectSM58SM4LifestyleAcousticGuitar02WebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58SM4LifestyleAcousticGuitar02Webp), value, timeoutMs);
  }

  async expectSM58SM4LifestyleAcousticGuitar02WebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58SM4LifestyleAcousticGuitar02Webp), timeoutMs);
  }

  async expectSM58SM4LifestyleAcousticGuitar02WebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58SM4LifestyleAcousticGuitar02Webp), timeoutMs);
  }

  async expectSM58SM4LifestyleAcousticGuitar02WebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58SM4LifestyleAcousticGuitar02Webp), timeoutMs);
  }

  async expectSM58SM4LifestyleAcousticGuitar02WebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58SM4LifestyleAcousticGuitar02Webp), timeoutMs);
  }

  async expectSM58SM4LifestyleAcousticGuitar02WebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58SM4LifestyleAcousticGuitar02Webp), timeoutMs);
  }

  async expectSM58SM4LifestyleAcousticGuitar02WebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58SM4LifestyleAcousticGuitar02Webp), count, timeoutMs);
  }

  async scrollSM58SM4LifestyleAcousticGuitar02WebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58SM4LifestyleAcousticGuitar02Webp));
  }

  async clickMicrophonesForMusicians(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.microphonesForMusicians));
  }

  async doubleClickMicrophonesForMusicians(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.microphonesForMusicians));
  }

  async longPressMicrophonesForMusicians(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.microphonesForMusicians));
  }

  async expectMicrophonesForMusiciansHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.microphonesForMusicians), timeoutMs);
  }

  async expectMicrophonesForMusiciansText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.microphonesForMusicians), expected, timeoutMs);
  }

  async expectMicrophonesForMusiciansContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.microphonesForMusicians), substring, timeoutMs);
  }

  async expectMicrophonesForMusiciansValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.microphonesForMusicians), value, timeoutMs);
  }

  async expectMicrophonesForMusiciansEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.microphonesForMusicians), timeoutMs);
  }

  async expectMicrophonesForMusiciansDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.microphonesForMusicians), timeoutMs);
  }

  async expectMicrophonesForMusiciansChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.microphonesForMusicians), timeoutMs);
  }

  async expectMicrophonesForMusiciansUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.microphonesForMusicians), timeoutMs);
  }

  async expectMicrophonesForMusiciansFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.microphonesForMusicians), timeoutMs);
  }

  async expectMicrophonesForMusiciansCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.microphonesForMusicians), count, timeoutMs);
  }

  async scrollMicrophonesForMusiciansIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.microphonesForMusicians));
  }

  async doubleClickLinkToEnInApplicationsHomeRecording(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecording));
  }

  async longPressLinkToEnInApplicationsHomeRecording(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecording));
  }

  async expectLinkToEnInApplicationsHomeRecordingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecording), timeoutMs);
  }

  async expectLinkToEnInApplicationsHomeRecordingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecording), expected, timeoutMs);
  }

  async expectLinkToEnInApplicationsHomeRecordingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecording), substring, timeoutMs);
  }

  async expectLinkToEnInApplicationsHomeRecordingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecording), value, timeoutMs);
  }

  async expectLinkToEnInApplicationsHomeRecordingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecording), timeoutMs);
  }

  async expectLinkToEnInApplicationsHomeRecordingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecording), timeoutMs);
  }

  async expectLinkToEnInApplicationsHomeRecordingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecording), timeoutMs);
  }

  async expectLinkToEnInApplicationsHomeRecordingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecording), timeoutMs);
  }

  async expectLinkToEnInApplicationsHomeRecordingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecording), timeoutMs);
  }

  async expectLinkToEnInApplicationsHomeRecordingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecording), count, timeoutMs);
  }

  async scrollLinkToEnInApplicationsHomeRecordingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecording));
  }

  async doubleClickLinkToEnInApplicationsVocals(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocals));
  }

  async longPressLinkToEnInApplicationsVocals(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocals));
  }

  async expectLinkToEnInApplicationsVocalsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocals), timeoutMs);
  }

  async expectLinkToEnInApplicationsVocalsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocals), expected, timeoutMs);
  }

  async expectLinkToEnInApplicationsVocalsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocals), substring, timeoutMs);
  }

  async expectLinkToEnInApplicationsVocalsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocals), value, timeoutMs);
  }

  async expectLinkToEnInApplicationsVocalsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocals), timeoutMs);
  }

  async expectLinkToEnInApplicationsVocalsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocals), timeoutMs);
  }

  async expectLinkToEnInApplicationsVocalsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocals), timeoutMs);
  }

  async expectLinkToEnInApplicationsVocalsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocals), timeoutMs);
  }

  async expectLinkToEnInApplicationsVocalsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocals), timeoutMs);
  }

  async expectLinkToEnInApplicationsVocalsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocals), count, timeoutMs);
  }

  async scrollLinkToEnInApplicationsVocalsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocals));
  }

  async doubleClickLinkToEnInApplicationsGuitarBass(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBass));
  }

  async longPressLinkToEnInApplicationsGuitarBass(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBass));
  }

  async expectLinkToEnInApplicationsGuitarBassHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBass), timeoutMs);
  }

  async expectLinkToEnInApplicationsGuitarBassText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBass), expected, timeoutMs);
  }

  async expectLinkToEnInApplicationsGuitarBassContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBass), substring, timeoutMs);
  }

  async expectLinkToEnInApplicationsGuitarBassValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBass), value, timeoutMs);
  }

  async expectLinkToEnInApplicationsGuitarBassEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBass), timeoutMs);
  }

  async expectLinkToEnInApplicationsGuitarBassDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBass), timeoutMs);
  }

  async expectLinkToEnInApplicationsGuitarBassChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBass), timeoutMs);
  }

  async expectLinkToEnInApplicationsGuitarBassUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBass), timeoutMs);
  }

  async expectLinkToEnInApplicationsGuitarBassFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBass), timeoutMs);
  }

  async expectLinkToEnInApplicationsGuitarBassCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBass), count, timeoutMs);
  }

  async scrollLinkToEnInApplicationsGuitarBassIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBass));
  }

  async clickMicrophonesForMusicians2(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.microphonesForMusicians2));
  }

  async doubleClickMicrophonesForMusicians2(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.microphonesForMusicians2));
  }

  async longPressMicrophonesForMusicians2(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.microphonesForMusicians2));
  }

  async expectMicrophonesForMusicians2Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.microphonesForMusicians2), timeoutMs);
  }

  async expectMicrophonesForMusicians2Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.microphonesForMusicians2), expected, timeoutMs);
  }

  async expectMicrophonesForMusicians2ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.microphonesForMusicians2), substring, timeoutMs);
  }

  async expectMicrophonesForMusicians2Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.microphonesForMusicians2), value, timeoutMs);
  }

  async expectMicrophonesForMusicians2Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.microphonesForMusicians2), timeoutMs);
  }

  async expectMicrophonesForMusicians2Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.microphonesForMusicians2), timeoutMs);
  }

  async expectMicrophonesForMusicians2Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.microphonesForMusicians2), timeoutMs);
  }

  async expectMicrophonesForMusicians2Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.microphonesForMusicians2), timeoutMs);
  }

  async expectMicrophonesForMusicians2Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.microphonesForMusicians2), timeoutMs);
  }

  async expectMicrophonesForMusicians2Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.microphonesForMusicians2), count, timeoutMs);
  }

  async scrollMicrophonesForMusicians2IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.microphonesForMusicians2));
  }

  async doubleClickLinkToEnInApplicationsHomeRecordingLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecordingLink));
  }

  async longPressLinkToEnInApplicationsHomeRecordingLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecordingLink));
  }

  async expectLinkToEnInApplicationsHomeRecordingLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecordingLink), timeoutMs);
  }

  async expectLinkToEnInApplicationsHomeRecordingLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecordingLink), expected, timeoutMs);
  }

  async expectLinkToEnInApplicationsHomeRecordingLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecordingLink), substring, timeoutMs);
  }

  async expectLinkToEnInApplicationsHomeRecordingLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecordingLink), value, timeoutMs);
  }

  async expectLinkToEnInApplicationsHomeRecordingLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecordingLink), timeoutMs);
  }

  async expectLinkToEnInApplicationsHomeRecordingLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecordingLink), timeoutMs);
  }

  async expectLinkToEnInApplicationsHomeRecordingLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecordingLink), timeoutMs);
  }

  async expectLinkToEnInApplicationsHomeRecordingLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecordingLink), timeoutMs);
  }

  async expectLinkToEnInApplicationsHomeRecordingLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecordingLink), timeoutMs);
  }

  async expectLinkToEnInApplicationsHomeRecordingLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecordingLink), count, timeoutMs);
  }

  async scrollLinkToEnInApplicationsHomeRecordingLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecordingLink));
  }

  async doubleClickSM4GatorBoomArmEnvironmentWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.sM4GatorBoomArmEnvironmentWebp));
  }

  async longPressSM4GatorBoomArmEnvironmentWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.sM4GatorBoomArmEnvironmentWebp));
  }

  async expectSM4GatorBoomArmEnvironmentWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.sM4GatorBoomArmEnvironmentWebp), timeoutMs);
  }

  async expectSM4GatorBoomArmEnvironmentWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.sM4GatorBoomArmEnvironmentWebp), expected, timeoutMs);
  }

  async expectSM4GatorBoomArmEnvironmentWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.sM4GatorBoomArmEnvironmentWebp), substring, timeoutMs);
  }

  async expectSM4GatorBoomArmEnvironmentWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.sM4GatorBoomArmEnvironmentWebp), value, timeoutMs);
  }

  async expectSM4GatorBoomArmEnvironmentWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.sM4GatorBoomArmEnvironmentWebp), timeoutMs);
  }

  async expectSM4GatorBoomArmEnvironmentWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.sM4GatorBoomArmEnvironmentWebp), timeoutMs);
  }

  async expectSM4GatorBoomArmEnvironmentWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.sM4GatorBoomArmEnvironmentWebp), timeoutMs);
  }

  async expectSM4GatorBoomArmEnvironmentWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.sM4GatorBoomArmEnvironmentWebp), timeoutMs);
  }

  async expectSM4GatorBoomArmEnvironmentWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.sM4GatorBoomArmEnvironmentWebp), timeoutMs);
  }

  async expectSM4GatorBoomArmEnvironmentWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.sM4GatorBoomArmEnvironmentWebp), count, timeoutMs);
  }

  async scrollSM4GatorBoomArmEnvironmentWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.sM4GatorBoomArmEnvironmentWebp));
  }

  async clickHomeRecordingEssentialsTo(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.homeRecordingEssentialsTo));
  }

  async doubleClickHomeRecordingEssentialsTo(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.homeRecordingEssentialsTo));
  }

  async longPressHomeRecordingEssentialsTo(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.homeRecordingEssentialsTo));
  }

  async expectHomeRecordingEssentialsToHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.homeRecordingEssentialsTo), timeoutMs);
  }

  async expectHomeRecordingEssentialsToText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.homeRecordingEssentialsTo), expected, timeoutMs);
  }

  async expectHomeRecordingEssentialsToContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.homeRecordingEssentialsTo), substring, timeoutMs);
  }

  async expectHomeRecordingEssentialsToValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.homeRecordingEssentialsTo), value, timeoutMs);
  }

  async expectHomeRecordingEssentialsToEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.homeRecordingEssentialsTo), timeoutMs);
  }

  async expectHomeRecordingEssentialsToDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.homeRecordingEssentialsTo), timeoutMs);
  }

  async expectHomeRecordingEssentialsToChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.homeRecordingEssentialsTo), timeoutMs);
  }

  async expectHomeRecordingEssentialsToUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.homeRecordingEssentialsTo), timeoutMs);
  }

  async expectHomeRecordingEssentialsToFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.homeRecordingEssentialsTo), timeoutMs);
  }

  async expectHomeRecordingEssentialsToCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.homeRecordingEssentialsTo), count, timeoutMs);
  }

  async scrollHomeRecordingEssentialsToIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.homeRecordingEssentialsTo));
  }

  async doubleClickLinkToEnInApplicationsHomeRecordingLinkToEnInApplicationsHo(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecordingLinkToEnInApplicationsHo));
  }

  async longPressLinkToEnInApplicationsHomeRecordingLinkToEnInApplicationsHo(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecordingLinkToEnInApplicationsHo));
  }

  async expectLinkToEnInApplicationsHomeRecordingLinkToEnInApplicationsHoHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecordingLinkToEnInApplicationsHo), timeoutMs);
  }

  async expectLinkToEnInApplicationsHomeRecordingLinkToEnInApplicationsHoText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecordingLinkToEnInApplicationsHo), expected, timeoutMs);
  }

  async expectLinkToEnInApplicationsHomeRecordingLinkToEnInApplicationsHoContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecordingLinkToEnInApplicationsHo), substring, timeoutMs);
  }

  async expectLinkToEnInApplicationsHomeRecordingLinkToEnInApplicationsHoValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecordingLinkToEnInApplicationsHo), value, timeoutMs);
  }

  async expectLinkToEnInApplicationsHomeRecordingLinkToEnInApplicationsHoEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecordingLinkToEnInApplicationsHo), timeoutMs);
  }

  async expectLinkToEnInApplicationsHomeRecordingLinkToEnInApplicationsHoDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecordingLinkToEnInApplicationsHo), timeoutMs);
  }

  async expectLinkToEnInApplicationsHomeRecordingLinkToEnInApplicationsHoChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecordingLinkToEnInApplicationsHo), timeoutMs);
  }

  async expectLinkToEnInApplicationsHomeRecordingLinkToEnInApplicationsHoUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecordingLinkToEnInApplicationsHo), timeoutMs);
  }

  async expectLinkToEnInApplicationsHomeRecordingLinkToEnInApplicationsHoFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecordingLinkToEnInApplicationsHo), timeoutMs);
  }

  async expectLinkToEnInApplicationsHomeRecordingLinkToEnInApplicationsHoCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecordingLinkToEnInApplicationsHo), count, timeoutMs);
  }

  async scrollLinkToEnInApplicationsHomeRecordingLinkToEnInApplicationsHoIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsHomeRecordingLinkToEnInApplicationsHo));
  }

  async doubleClickLinkToEnInApplicationsVocalsLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocalsLink));
  }

  async longPressLinkToEnInApplicationsVocalsLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocalsLink));
  }

  async expectLinkToEnInApplicationsVocalsLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocalsLink), timeoutMs);
  }

  async expectLinkToEnInApplicationsVocalsLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocalsLink), expected, timeoutMs);
  }

  async expectLinkToEnInApplicationsVocalsLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocalsLink), substring, timeoutMs);
  }

  async expectLinkToEnInApplicationsVocalsLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocalsLink), value, timeoutMs);
  }

  async expectLinkToEnInApplicationsVocalsLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocalsLink), timeoutMs);
  }

  async expectLinkToEnInApplicationsVocalsLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocalsLink), timeoutMs);
  }

  async expectLinkToEnInApplicationsVocalsLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocalsLink), timeoutMs);
  }

  async expectLinkToEnInApplicationsVocalsLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocalsLink), timeoutMs);
  }

  async expectLinkToEnInApplicationsVocalsLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocalsLink), timeoutMs);
  }

  async expectLinkToEnInApplicationsVocalsLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocalsLink), count, timeoutMs);
  }

  async scrollLinkToEnInApplicationsVocalsLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocalsLink));
  }

  async doubleClickSM58MusicianVocalsInHandCloseUpWebWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58MusicianVocalsInHandCloseUpWebWebp));
  }

  async longPressSM58MusicianVocalsInHandCloseUpWebWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58MusicianVocalsInHandCloseUpWebWebp));
  }

  async expectSM58MusicianVocalsInHandCloseUpWebWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58MusicianVocalsInHandCloseUpWebWebp), timeoutMs);
  }

  async expectSM58MusicianVocalsInHandCloseUpWebWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58MusicianVocalsInHandCloseUpWebWebp), expected, timeoutMs);
  }

  async expectSM58MusicianVocalsInHandCloseUpWebWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58MusicianVocalsInHandCloseUpWebWebp), substring, timeoutMs);
  }

  async expectSM58MusicianVocalsInHandCloseUpWebWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58MusicianVocalsInHandCloseUpWebWebp), value, timeoutMs);
  }

  async expectSM58MusicianVocalsInHandCloseUpWebWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58MusicianVocalsInHandCloseUpWebWebp), timeoutMs);
  }

  async expectSM58MusicianVocalsInHandCloseUpWebWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58MusicianVocalsInHandCloseUpWebWebp), timeoutMs);
  }

  async expectSM58MusicianVocalsInHandCloseUpWebWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58MusicianVocalsInHandCloseUpWebWebp), timeoutMs);
  }

  async expectSM58MusicianVocalsInHandCloseUpWebWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58MusicianVocalsInHandCloseUpWebWebp), timeoutMs);
  }

  async expectSM58MusicianVocalsInHandCloseUpWebWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58MusicianVocalsInHandCloseUpWebWebp), timeoutMs);
  }

  async expectSM58MusicianVocalsInHandCloseUpWebWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58MusicianVocalsInHandCloseUpWebWebp), count, timeoutMs);
  }

  async scrollSM58MusicianVocalsInHandCloseUpWebWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58MusicianVocalsInHandCloseUpWebWebp));
  }

  async clickMeetTheWorldSMost(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.meetTheWorldSMost));
  }

  async doubleClickMeetTheWorldSMost(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.meetTheWorldSMost));
  }

  async longPressMeetTheWorldSMost(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.meetTheWorldSMost));
  }

  async expectMeetTheWorldSMostHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.meetTheWorldSMost), timeoutMs);
  }

  async expectMeetTheWorldSMostText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.meetTheWorldSMost), expected, timeoutMs);
  }

  async expectMeetTheWorldSMostContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.meetTheWorldSMost), substring, timeoutMs);
  }

  async expectMeetTheWorldSMostValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.meetTheWorldSMost), value, timeoutMs);
  }

  async expectMeetTheWorldSMostEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.meetTheWorldSMost), timeoutMs);
  }

  async expectMeetTheWorldSMostDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.meetTheWorldSMost), timeoutMs);
  }

  async expectMeetTheWorldSMostChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.meetTheWorldSMost), timeoutMs);
  }

  async expectMeetTheWorldSMostUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.meetTheWorldSMost), timeoutMs);
  }

  async expectMeetTheWorldSMostFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.meetTheWorldSMost), timeoutMs);
  }

  async expectMeetTheWorldSMostCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.meetTheWorldSMost), count, timeoutMs);
  }

  async scrollMeetTheWorldSMostIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.meetTheWorldSMost));
  }

  async doubleClickLinkToEnInApplicationsVocalsLinkToEnInApplicationsVo(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocalsLinkToEnInApplicationsVo));
  }

  async longPressLinkToEnInApplicationsVocalsLinkToEnInApplicationsVo(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocalsLinkToEnInApplicationsVo));
  }

  async expectLinkToEnInApplicationsVocalsLinkToEnInApplicationsVoHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocalsLinkToEnInApplicationsVo), timeoutMs);
  }

  async expectLinkToEnInApplicationsVocalsLinkToEnInApplicationsVoText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocalsLinkToEnInApplicationsVo), expected, timeoutMs);
  }

  async expectLinkToEnInApplicationsVocalsLinkToEnInApplicationsVoContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocalsLinkToEnInApplicationsVo), substring, timeoutMs);
  }

  async expectLinkToEnInApplicationsVocalsLinkToEnInApplicationsVoValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocalsLinkToEnInApplicationsVo), value, timeoutMs);
  }

  async expectLinkToEnInApplicationsVocalsLinkToEnInApplicationsVoEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocalsLinkToEnInApplicationsVo), timeoutMs);
  }

  async expectLinkToEnInApplicationsVocalsLinkToEnInApplicationsVoDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocalsLinkToEnInApplicationsVo), timeoutMs);
  }

  async expectLinkToEnInApplicationsVocalsLinkToEnInApplicationsVoChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocalsLinkToEnInApplicationsVo), timeoutMs);
  }

  async expectLinkToEnInApplicationsVocalsLinkToEnInApplicationsVoUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocalsLinkToEnInApplicationsVo), timeoutMs);
  }

  async expectLinkToEnInApplicationsVocalsLinkToEnInApplicationsVoFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocalsLinkToEnInApplicationsVo), timeoutMs);
  }

  async expectLinkToEnInApplicationsVocalsLinkToEnInApplicationsVoCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocalsLinkToEnInApplicationsVo), count, timeoutMs);
  }

  async scrollLinkToEnInApplicationsVocalsLinkToEnInApplicationsVoIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsVocalsLinkToEnInApplicationsVo));
  }

  async doubleClickLinkToEnInApplicationsGuitarBassLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBassLink));
  }

  async longPressLinkToEnInApplicationsGuitarBassLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBassLink));
  }

  async expectLinkToEnInApplicationsGuitarBassLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBassLink), timeoutMs);
  }

  async expectLinkToEnInApplicationsGuitarBassLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBassLink), expected, timeoutMs);
  }

  async expectLinkToEnInApplicationsGuitarBassLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBassLink), substring, timeoutMs);
  }

  async expectLinkToEnInApplicationsGuitarBassLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBassLink), value, timeoutMs);
  }

  async expectLinkToEnInApplicationsGuitarBassLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBassLink), timeoutMs);
  }

  async expectLinkToEnInApplicationsGuitarBassLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBassLink), timeoutMs);
  }

  async expectLinkToEnInApplicationsGuitarBassLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBassLink), timeoutMs);
  }

  async expectLinkToEnInApplicationsGuitarBassLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBassLink), timeoutMs);
  }

  async expectLinkToEnInApplicationsGuitarBassLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBassLink), timeoutMs);
  }

  async expectLinkToEnInApplicationsGuitarBassLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBassLink), count, timeoutMs);
  }

  async scrollLinkToEnInApplicationsGuitarBassLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBassLink));
  }

  async doubleClickGlxDPlusBodypackGuitarStrapBackWebWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.glxDPlusBodypackGuitarStrapBackWebWebp));
  }

  async longPressGlxDPlusBodypackGuitarStrapBackWebWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.glxDPlusBodypackGuitarStrapBackWebWebp));
  }

  async expectGlxDPlusBodypackGuitarStrapBackWebWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.glxDPlusBodypackGuitarStrapBackWebWebp), timeoutMs);
  }

  async expectGlxDPlusBodypackGuitarStrapBackWebWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.glxDPlusBodypackGuitarStrapBackWebWebp), expected, timeoutMs);
  }

  async expectGlxDPlusBodypackGuitarStrapBackWebWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.glxDPlusBodypackGuitarStrapBackWebWebp), substring, timeoutMs);
  }

  async expectGlxDPlusBodypackGuitarStrapBackWebWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.glxDPlusBodypackGuitarStrapBackWebWebp), value, timeoutMs);
  }

  async expectGlxDPlusBodypackGuitarStrapBackWebWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.glxDPlusBodypackGuitarStrapBackWebWebp), timeoutMs);
  }

  async expectGlxDPlusBodypackGuitarStrapBackWebWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.glxDPlusBodypackGuitarStrapBackWebWebp), timeoutMs);
  }

  async expectGlxDPlusBodypackGuitarStrapBackWebWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.glxDPlusBodypackGuitarStrapBackWebWebp), timeoutMs);
  }

  async expectGlxDPlusBodypackGuitarStrapBackWebWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.glxDPlusBodypackGuitarStrapBackWebWebp), timeoutMs);
  }

  async expectGlxDPlusBodypackGuitarStrapBackWebWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.glxDPlusBodypackGuitarStrapBackWebWebp), timeoutMs);
  }

  async expectGlxDPlusBodypackGuitarStrapBackWebWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.glxDPlusBodypackGuitarStrapBackWebWebp), count, timeoutMs);
  }

  async scrollGlxDPlusBodypackGuitarStrapBackWebWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.glxDPlusBodypackGuitarStrapBackWebWebp));
  }

  async clickPushYourPerformanceWay(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.pushYourPerformanceWay));
  }

  async doubleClickPushYourPerformanceWay(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.pushYourPerformanceWay));
  }

  async longPressPushYourPerformanceWay(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.pushYourPerformanceWay));
  }

  async expectPushYourPerformanceWayHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.pushYourPerformanceWay), timeoutMs);
  }

  async expectPushYourPerformanceWayText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.pushYourPerformanceWay), expected, timeoutMs);
  }

  async expectPushYourPerformanceWayContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.pushYourPerformanceWay), substring, timeoutMs);
  }

  async expectPushYourPerformanceWayValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.pushYourPerformanceWay), value, timeoutMs);
  }

  async expectPushYourPerformanceWayEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.pushYourPerformanceWay), timeoutMs);
  }

  async expectPushYourPerformanceWayDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.pushYourPerformanceWay), timeoutMs);
  }

  async expectPushYourPerformanceWayChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.pushYourPerformanceWay), timeoutMs);
  }

  async expectPushYourPerformanceWayUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.pushYourPerformanceWay), timeoutMs);
  }

  async expectPushYourPerformanceWayFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.pushYourPerformanceWay), timeoutMs);
  }

  async expectPushYourPerformanceWayCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.pushYourPerformanceWay), count, timeoutMs);
  }

  async scrollPushYourPerformanceWayIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.pushYourPerformanceWay));
  }

  async doubleClickLinkToEnInApplicationsGuitarBassLinkToEnInApplicationsGu(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBassLinkToEnInApplicationsGu));
  }

  async longPressLinkToEnInApplicationsGuitarBassLinkToEnInApplicationsGu(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBassLinkToEnInApplicationsGu));
  }

  async expectLinkToEnInApplicationsGuitarBassLinkToEnInApplicationsGuHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBassLinkToEnInApplicationsGu), timeoutMs);
  }

  async expectLinkToEnInApplicationsGuitarBassLinkToEnInApplicationsGuText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBassLinkToEnInApplicationsGu), expected, timeoutMs);
  }

  async expectLinkToEnInApplicationsGuitarBassLinkToEnInApplicationsGuContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBassLinkToEnInApplicationsGu), substring, timeoutMs);
  }

  async expectLinkToEnInApplicationsGuitarBassLinkToEnInApplicationsGuValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBassLinkToEnInApplicationsGu), value, timeoutMs);
  }

  async expectLinkToEnInApplicationsGuitarBassLinkToEnInApplicationsGuEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBassLinkToEnInApplicationsGu), timeoutMs);
  }

  async expectLinkToEnInApplicationsGuitarBassLinkToEnInApplicationsGuDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBassLinkToEnInApplicationsGu), timeoutMs);
  }

  async expectLinkToEnInApplicationsGuitarBassLinkToEnInApplicationsGuChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBassLinkToEnInApplicationsGu), timeoutMs);
  }

  async expectLinkToEnInApplicationsGuitarBassLinkToEnInApplicationsGuUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBassLinkToEnInApplicationsGu), timeoutMs);
  }

  async expectLinkToEnInApplicationsGuitarBassLinkToEnInApplicationsGuFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBassLinkToEnInApplicationsGu), timeoutMs);
  }

  async expectLinkToEnInApplicationsGuitarBassLinkToEnInApplicationsGuCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBassLinkToEnInApplicationsGu), count, timeoutMs);
  }

  async scrollLinkToEnInApplicationsGuitarBassLinkToEnInApplicationsGuIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInApplicationsGuitarBassLinkToEnInApplicationsGu));
  }

  async clickFeaturedProducts(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.featuredProducts));
  }

  async doubleClickFeaturedProducts(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.featuredProducts));
  }

  async longPressFeaturedProducts(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.featuredProducts));
  }

  async expectFeaturedProductsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.featuredProducts), timeoutMs);
  }

  async expectFeaturedProductsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.featuredProducts), expected, timeoutMs);
  }

  async expectFeaturedProductsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.featuredProducts), substring, timeoutMs);
  }

  async expectFeaturedProductsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.featuredProducts), value, timeoutMs);
  }

  async expectFeaturedProductsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.featuredProducts), timeoutMs);
  }

  async expectFeaturedProductsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.featuredProducts), timeoutMs);
  }

  async expectFeaturedProductsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.featuredProducts), timeoutMs);
  }

  async expectFeaturedProductsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.featuredProducts), timeoutMs);
  }

  async expectFeaturedProductsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.featuredProducts), timeoutMs);
  }

  async expectFeaturedProductsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.featuredProducts), count, timeoutMs);
  }

  async scrollFeaturedProductsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.featuredProducts));
  }

  async doubleClickLinkToEnInAudioProfessionalsNexadyne(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAudioProfessionalsNexadyne));
  }

  async longPressLinkToEnInAudioProfessionalsNexadyne(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAudioProfessionalsNexadyne));
  }

  async expectLinkToEnInAudioProfessionalsNexadyneHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAudioProfessionalsNexadyne), timeoutMs);
  }

  async expectLinkToEnInAudioProfessionalsNexadyneText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAudioProfessionalsNexadyne), expected, timeoutMs);
  }

  async expectLinkToEnInAudioProfessionalsNexadyneContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAudioProfessionalsNexadyne), substring, timeoutMs);
  }

  async expectLinkToEnInAudioProfessionalsNexadyneValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAudioProfessionalsNexadyne), value, timeoutMs);
  }

  async expectLinkToEnInAudioProfessionalsNexadyneEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAudioProfessionalsNexadyne), timeoutMs);
  }

  async expectLinkToEnInAudioProfessionalsNexadyneDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAudioProfessionalsNexadyne), timeoutMs);
  }

  async expectLinkToEnInAudioProfessionalsNexadyneChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAudioProfessionalsNexadyne), timeoutMs);
  }

  async expectLinkToEnInAudioProfessionalsNexadyneUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAudioProfessionalsNexadyne), timeoutMs);
  }

  async expectLinkToEnInAudioProfessionalsNexadyneFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAudioProfessionalsNexadyne), timeoutMs);
  }

  async expectLinkToEnInAudioProfessionalsNexadyneCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAudioProfessionalsNexadyne), count, timeoutMs);
  }

  async scrollLinkToEnInAudioProfessionalsNexadyneIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAudioProfessionalsNexadyne));
  }

  async doubleClickNexadyneMicsOnStageWithVocalMicsFinalCmykWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.nexadyneMicsOnStageWithVocalMicsFinalCmykWebp));
  }

  async longPressNexadyneMicsOnStageWithVocalMicsFinalCmykWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.nexadyneMicsOnStageWithVocalMicsFinalCmykWebp));
  }

  async expectNexadyneMicsOnStageWithVocalMicsFinalCmykWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.nexadyneMicsOnStageWithVocalMicsFinalCmykWebp), timeoutMs);
  }

  async expectNexadyneMicsOnStageWithVocalMicsFinalCmykWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.nexadyneMicsOnStageWithVocalMicsFinalCmykWebp), expected, timeoutMs);
  }

  async expectNexadyneMicsOnStageWithVocalMicsFinalCmykWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.nexadyneMicsOnStageWithVocalMicsFinalCmykWebp), substring, timeoutMs);
  }

  async expectNexadyneMicsOnStageWithVocalMicsFinalCmykWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.nexadyneMicsOnStageWithVocalMicsFinalCmykWebp), value, timeoutMs);
  }

  async expectNexadyneMicsOnStageWithVocalMicsFinalCmykWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.nexadyneMicsOnStageWithVocalMicsFinalCmykWebp), timeoutMs);
  }

  async expectNexadyneMicsOnStageWithVocalMicsFinalCmykWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.nexadyneMicsOnStageWithVocalMicsFinalCmykWebp), timeoutMs);
  }

  async expectNexadyneMicsOnStageWithVocalMicsFinalCmykWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.nexadyneMicsOnStageWithVocalMicsFinalCmykWebp), timeoutMs);
  }

  async expectNexadyneMicsOnStageWithVocalMicsFinalCmykWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.nexadyneMicsOnStageWithVocalMicsFinalCmykWebp), timeoutMs);
  }

  async expectNexadyneMicsOnStageWithVocalMicsFinalCmykWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.nexadyneMicsOnStageWithVocalMicsFinalCmykWebp), timeoutMs);
  }

  async expectNexadyneMicsOnStageWithVocalMicsFinalCmykWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.nexadyneMicsOnStageWithVocalMicsFinalCmykWebp), count, timeoutMs);
  }

  async scrollNexadyneMicsOnStageWithVocalMicsFinalCmykWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.nexadyneMicsOnStageWithVocalMicsFinalCmykWebp));
  }

  async clickBringYourVocalsGuitars(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.bringYourVocalsGuitars));
  }

  async doubleClickBringYourVocalsGuitars(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.bringYourVocalsGuitars));
  }

  async longPressBringYourVocalsGuitars(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.bringYourVocalsGuitars));
  }

  async expectBringYourVocalsGuitarsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.bringYourVocalsGuitars), timeoutMs);
  }

  async expectBringYourVocalsGuitarsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.bringYourVocalsGuitars), expected, timeoutMs);
  }

  async expectBringYourVocalsGuitarsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.bringYourVocalsGuitars), substring, timeoutMs);
  }

  async expectBringYourVocalsGuitarsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.bringYourVocalsGuitars), value, timeoutMs);
  }

  async expectBringYourVocalsGuitarsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.bringYourVocalsGuitars), timeoutMs);
  }

  async expectBringYourVocalsGuitarsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.bringYourVocalsGuitars), timeoutMs);
  }

  async expectBringYourVocalsGuitarsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.bringYourVocalsGuitars), timeoutMs);
  }

  async expectBringYourVocalsGuitarsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.bringYourVocalsGuitars), timeoutMs);
  }

  async expectBringYourVocalsGuitarsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.bringYourVocalsGuitars), timeoutMs);
  }

  async expectBringYourVocalsGuitarsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.bringYourVocalsGuitars), count, timeoutMs);
  }

  async scrollBringYourVocalsGuitarsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.bringYourVocalsGuitars));
  }

  async doubleClickLinkToEnInAudioProfessionalsNexadyneLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAudioProfessionalsNexadyneLink));
  }

  async longPressLinkToEnInAudioProfessionalsNexadyneLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAudioProfessionalsNexadyneLink));
  }

  async expectLinkToEnInAudioProfessionalsNexadyneLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAudioProfessionalsNexadyneLink), timeoutMs);
  }

  async expectLinkToEnInAudioProfessionalsNexadyneLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAudioProfessionalsNexadyneLink), expected, timeoutMs);
  }

  async expectLinkToEnInAudioProfessionalsNexadyneLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAudioProfessionalsNexadyneLink), substring, timeoutMs);
  }

  async expectLinkToEnInAudioProfessionalsNexadyneLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAudioProfessionalsNexadyneLink), value, timeoutMs);
  }

  async expectLinkToEnInAudioProfessionalsNexadyneLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAudioProfessionalsNexadyneLink), timeoutMs);
  }

  async expectLinkToEnInAudioProfessionalsNexadyneLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAudioProfessionalsNexadyneLink), timeoutMs);
  }

  async expectLinkToEnInAudioProfessionalsNexadyneLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAudioProfessionalsNexadyneLink), timeoutMs);
  }

  async expectLinkToEnInAudioProfessionalsNexadyneLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAudioProfessionalsNexadyneLink), timeoutMs);
  }

  async expectLinkToEnInAudioProfessionalsNexadyneLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAudioProfessionalsNexadyneLink), timeoutMs);
  }

  async expectLinkToEnInAudioProfessionalsNexadyneLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAudioProfessionalsNexadyneLink), count, timeoutMs);
  }

  async scrollLinkToEnInAudioProfessionalsNexadyneLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAudioProfessionalsNexadyneLink));
  }

  async doubleClickLinkToEnInProductsMicrophonesSm58(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesSm58));
  }

  async longPressLinkToEnInProductsMicrophonesSm58(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesSm58));
  }

  async expectLinkToEnInProductsMicrophonesSm58Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesSm58), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesSm58), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesSm58), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesSm58), value, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesSm58), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesSm58), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesSm58), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesSm58), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesSm58), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesSm58), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMicrophonesSm58IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesSm58));
  }

  async doubleClickSM58LightGrayWebWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58LightGrayWebWebp));
  }

  async longPressSM58LightGrayWebWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58LightGrayWebWebp));
  }

  async expectSM58LightGrayWebWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58LightGrayWebWebp), timeoutMs);
  }

  async expectSM58LightGrayWebWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58LightGrayWebWebp), expected, timeoutMs);
  }

  async expectSM58LightGrayWebWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58LightGrayWebWebp), substring, timeoutMs);
  }

  async expectSM58LightGrayWebWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58LightGrayWebWebp), value, timeoutMs);
  }

  async expectSM58LightGrayWebWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58LightGrayWebWebp), timeoutMs);
  }

  async expectSM58LightGrayWebWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58LightGrayWebWebp), timeoutMs);
  }

  async expectSM58LightGrayWebWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58LightGrayWebWebp), timeoutMs);
  }

  async expectSM58LightGrayWebWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58LightGrayWebWebp), timeoutMs);
  }

  async expectSM58LightGrayWebWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58LightGrayWebWebp), timeoutMs);
  }

  async expectSM58LightGrayWebWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58LightGrayWebWebp), count, timeoutMs);
  }

  async scrollSM58LightGrayWebWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.sM58LightGrayWebWebp));
  }

  async clickItSTheMicEmoji(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.itSTheMicEmoji));
  }

  async doubleClickItSTheMicEmoji(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.itSTheMicEmoji));
  }

  async longPressItSTheMicEmoji(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.itSTheMicEmoji));
  }

  async expectItSTheMicEmojiHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.itSTheMicEmoji), timeoutMs);
  }

  async expectItSTheMicEmojiText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.itSTheMicEmoji), expected, timeoutMs);
  }

  async expectItSTheMicEmojiContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.itSTheMicEmoji), substring, timeoutMs);
  }

  async expectItSTheMicEmojiValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.itSTheMicEmoji), value, timeoutMs);
  }

  async expectItSTheMicEmojiEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.itSTheMicEmoji), timeoutMs);
  }

  async expectItSTheMicEmojiDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.itSTheMicEmoji), timeoutMs);
  }

  async expectItSTheMicEmojiChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.itSTheMicEmoji), timeoutMs);
  }

  async expectItSTheMicEmojiUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.itSTheMicEmoji), timeoutMs);
  }

  async expectItSTheMicEmojiFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.itSTheMicEmoji), timeoutMs);
  }

  async expectItSTheMicEmojiCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.itSTheMicEmoji), count, timeoutMs);
  }

  async scrollItSTheMicEmojiIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.itSTheMicEmoji));
  }

  async doubleClickLinkToEnInProductsMicrophonesSm58Link(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesSm58Link));
  }

  async longPressLinkToEnInProductsMicrophonesSm58Link(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesSm58Link));
  }

  async expectLinkToEnInProductsMicrophonesSm58LinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesSm58Link), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58LinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesSm58Link), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58LinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesSm58Link), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58LinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesSm58Link), value, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58LinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesSm58Link), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58LinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesSm58Link), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58LinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesSm58Link), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58LinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesSm58Link), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58LinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesSm58Link), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesSm58LinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesSm58Link), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMicrophonesSm58LinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesSm58Link));
  }

  async doubleClickLinkToEnInProductsWirelessSystemsGlxDPlusGlxd16p(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystemsGlxDPlusGlxd16p));
  }

  async longPressLinkToEnInProductsWirelessSystemsGlxDPlusGlxd16p(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystemsGlxDPlusGlxd16p));
  }

  async expectLinkToEnInProductsWirelessSystemsGlxDPlusGlxd16pHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystemsGlxDPlusGlxd16p), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsGlxDPlusGlxd16pText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystemsGlxDPlusGlxd16p), expected, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsGlxDPlusGlxd16pContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystemsGlxDPlusGlxd16p), substring, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsGlxDPlusGlxd16pValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystemsGlxDPlusGlxd16p), value, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsGlxDPlusGlxd16pEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystemsGlxDPlusGlxd16p), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsGlxDPlusGlxd16pDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystemsGlxDPlusGlxd16p), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsGlxDPlusGlxd16pChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystemsGlxDPlusGlxd16p), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsGlxDPlusGlxd16pUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystemsGlxDPlusGlxd16p), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsGlxDPlusGlxd16pFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystemsGlxDPlusGlxd16p), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsGlxDPlusGlxd16pCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystemsGlxDPlusGlxd16p), count, timeoutMs);
  }

  async scrollLinkToEnInProductsWirelessSystemsGlxDPlusGlxd16pIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystemsGlxDPlusGlxd16p));
  }

  async doubleClickGlxDPlusCloseUpPedalBoardShoeWebWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.glxDPlusCloseUpPedalBoardShoeWebWebp));
  }

  async longPressGlxDPlusCloseUpPedalBoardShoeWebWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.glxDPlusCloseUpPedalBoardShoeWebWebp));
  }

  async expectGlxDPlusCloseUpPedalBoardShoeWebWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.glxDPlusCloseUpPedalBoardShoeWebWebp), timeoutMs);
  }

  async expectGlxDPlusCloseUpPedalBoardShoeWebWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.glxDPlusCloseUpPedalBoardShoeWebWebp), expected, timeoutMs);
  }

  async expectGlxDPlusCloseUpPedalBoardShoeWebWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.glxDPlusCloseUpPedalBoardShoeWebWebp), substring, timeoutMs);
  }

  async expectGlxDPlusCloseUpPedalBoardShoeWebWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.glxDPlusCloseUpPedalBoardShoeWebWebp), value, timeoutMs);
  }

  async expectGlxDPlusCloseUpPedalBoardShoeWebWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.glxDPlusCloseUpPedalBoardShoeWebWebp), timeoutMs);
  }

  async expectGlxDPlusCloseUpPedalBoardShoeWebWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.glxDPlusCloseUpPedalBoardShoeWebWebp), timeoutMs);
  }

  async expectGlxDPlusCloseUpPedalBoardShoeWebWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.glxDPlusCloseUpPedalBoardShoeWebWebp), timeoutMs);
  }

  async expectGlxDPlusCloseUpPedalBoardShoeWebWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.glxDPlusCloseUpPedalBoardShoeWebWebp), timeoutMs);
  }

  async expectGlxDPlusCloseUpPedalBoardShoeWebWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.glxDPlusCloseUpPedalBoardShoeWebWebp), timeoutMs);
  }

  async expectGlxDPlusCloseUpPedalBoardShoeWebWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.glxDPlusCloseUpPedalBoardShoeWebWebp), count, timeoutMs);
  }

  async scrollGlxDPlusCloseUpPedalBoardShoeWebWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.glxDPlusCloseUpPedalBoardShoeWebWebp));
  }

  async clickLegendaryWirelessSoundOn(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.legendaryWirelessSoundOn));
  }

  async doubleClickLegendaryWirelessSoundOn(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.legendaryWirelessSoundOn));
  }

  async longPressLegendaryWirelessSoundOn(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.legendaryWirelessSoundOn));
  }

  async expectLegendaryWirelessSoundOnHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.legendaryWirelessSoundOn), timeoutMs);
  }

  async expectLegendaryWirelessSoundOnText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.legendaryWirelessSoundOn), expected, timeoutMs);
  }

  async expectLegendaryWirelessSoundOnContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.legendaryWirelessSoundOn), substring, timeoutMs);
  }

  async expectLegendaryWirelessSoundOnValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.legendaryWirelessSoundOn), value, timeoutMs);
  }

  async expectLegendaryWirelessSoundOnEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.legendaryWirelessSoundOn), timeoutMs);
  }

  async expectLegendaryWirelessSoundOnDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.legendaryWirelessSoundOn), timeoutMs);
  }

  async expectLegendaryWirelessSoundOnChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.legendaryWirelessSoundOn), timeoutMs);
  }

  async expectLegendaryWirelessSoundOnUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.legendaryWirelessSoundOn), timeoutMs);
  }

  async expectLegendaryWirelessSoundOnFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.legendaryWirelessSoundOn), timeoutMs);
  }

  async expectLegendaryWirelessSoundOnCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.legendaryWirelessSoundOn), count, timeoutMs);
  }

  async scrollLegendaryWirelessSoundOnIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.legendaryWirelessSoundOn));
  }

  async doubleClickLinkToEnInProductsWirelessSystemsGlxDPlusGlxd16pLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystemsGlxDPlusGlxd16pLink));
  }

  async longPressLinkToEnInProductsWirelessSystemsGlxDPlusGlxd16pLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystemsGlxDPlusGlxd16pLink));
  }

  async expectLinkToEnInProductsWirelessSystemsGlxDPlusGlxd16pLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystemsGlxDPlusGlxd16pLink), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsGlxDPlusGlxd16pLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystemsGlxDPlusGlxd16pLink), expected, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsGlxDPlusGlxd16pLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystemsGlxDPlusGlxd16pLink), substring, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsGlxDPlusGlxd16pLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystemsGlxDPlusGlxd16pLink), value, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsGlxDPlusGlxd16pLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystemsGlxDPlusGlxd16pLink), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsGlxDPlusGlxd16pLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystemsGlxDPlusGlxd16pLink), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsGlxDPlusGlxd16pLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystemsGlxDPlusGlxd16pLink), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsGlxDPlusGlxd16pLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystemsGlxDPlusGlxd16pLink), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsGlxDPlusGlxd16pLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystemsGlxDPlusGlxd16pLink), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsGlxDPlusGlxd16pLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystemsGlxDPlusGlxd16pLink), count, timeoutMs);
  }

  async scrollLinkToEnInProductsWirelessSystemsGlxDPlusGlxd16pLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystemsGlxDPlusGlxd16pLink));
  }

  async clickReadyToUpgradeYour(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.readyToUpgradeYour));
  }

  async doubleClickReadyToUpgradeYour(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.readyToUpgradeYour));
  }

  async longPressReadyToUpgradeYour(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.readyToUpgradeYour));
  }

  async expectReadyToUpgradeYourHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.readyToUpgradeYour), timeoutMs);
  }

  async expectReadyToUpgradeYourText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.readyToUpgradeYour), expected, timeoutMs);
  }

  async expectReadyToUpgradeYourContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.readyToUpgradeYour), substring, timeoutMs);
  }

  async expectReadyToUpgradeYourValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.readyToUpgradeYour), value, timeoutMs);
  }

  async expectReadyToUpgradeYourEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.readyToUpgradeYour), timeoutMs);
  }

  async expectReadyToUpgradeYourDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.readyToUpgradeYour), timeoutMs);
  }

  async expectReadyToUpgradeYourChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.readyToUpgradeYour), timeoutMs);
  }

  async expectReadyToUpgradeYourUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.readyToUpgradeYour), timeoutMs);
  }

  async expectReadyToUpgradeYourFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.readyToUpgradeYour), timeoutMs);
  }

  async expectReadyToUpgradeYourCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.readyToUpgradeYour), count, timeoutMs);
  }

  async scrollReadyToUpgradeYourIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.readyToUpgradeYour));
  }

  async doubleClickLinkToEnInProductsMicrophones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophones));
  }

  async longPressLinkToEnInProductsMicrophones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophones));
  }

  async expectLinkToEnInProductsMicrophonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophones), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophones), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophones), value, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophones), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMicrophonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophones));
  }

  async clickPlanningYourNextTour(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.planningYourNextTour));
  }

  async doubleClickPlanningYourNextTour(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.planningYourNextTour));
  }

  async longPressPlanningYourNextTour(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.planningYourNextTour));
  }

  async expectPlanningYourNextTourHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.planningYourNextTour), timeoutMs);
  }

  async expectPlanningYourNextTourText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.planningYourNextTour), expected, timeoutMs);
  }

  async expectPlanningYourNextTourContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.planningYourNextTour), substring, timeoutMs);
  }

  async expectPlanningYourNextTourValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.planningYourNextTour), value, timeoutMs);
  }

  async expectPlanningYourNextTourEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.planningYourNextTour), timeoutMs);
  }

  async expectPlanningYourNextTourDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.planningYourNextTour), timeoutMs);
  }

  async expectPlanningYourNextTourChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.planningYourNextTour), timeoutMs);
  }

  async expectPlanningYourNextTourUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.planningYourNextTour), timeoutMs);
  }

  async expectPlanningYourNextTourFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.planningYourNextTour), timeoutMs);
  }

  async expectPlanningYourNextTourCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.planningYourNextTour), count, timeoutMs);
  }

  async scrollPlanningYourNextTourIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.planningYourNextTour));
  }

  async doubleClickLinkToEnInProductRequest(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductRequest));
  }

  async longPressLinkToEnInProductRequest(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductRequest));
  }

  async expectLinkToEnInProductRequestHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductRequest), timeoutMs);
  }

  async expectLinkToEnInProductRequestText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductRequest), expected, timeoutMs);
  }

  async expectLinkToEnInProductRequestContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductRequest), substring, timeoutMs);
  }

  async expectLinkToEnInProductRequestValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductRequest), value, timeoutMs);
  }

  async expectLinkToEnInProductRequestEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductRequest), timeoutMs);
  }

  async expectLinkToEnInProductRequestDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductRequest), timeoutMs);
  }

  async expectLinkToEnInProductRequestChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductRequest), timeoutMs);
  }

  async expectLinkToEnInProductRequestUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductRequest), timeoutMs);
  }

  async expectLinkToEnInProductRequestFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductRequest), timeoutMs);
  }

  async expectLinkToEnInProductRequestCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductRequest), count, timeoutMs);
  }

  async scrollLinkToEnInProductRequestIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductRequest));
  }

  async doubleClickLinkToHttpsStoreShureComInfoShipping(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoShipping));
  }

  async longPressLinkToHttpsStoreShureComInfoShipping(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoShipping));
  }

  async expectLinkToHttpsStoreShureComInfoShippingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoShipping), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoShipping), expected, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoShipping), substring, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoShipping), value, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoShipping), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoShipping), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoShipping), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoShipping), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoShipping), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoShipping), count, timeoutMs);
  }

  async scrollLinkToHttpsStoreShureComInfoShippingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoShipping));
  }

  async clickFreeShipping(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.freeShipping));
  }

  async doubleClickFreeShipping(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.freeShipping));
  }

  async longPressFreeShipping(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.freeShipping));
  }

  async expectFreeShippingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.freeShipping), timeoutMs);
  }

  async expectFreeShippingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.freeShipping), expected, timeoutMs);
  }

  async expectFreeShippingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.freeShipping), substring, timeoutMs);
  }

  async expectFreeShippingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.freeShipping), value, timeoutMs);
  }

  async expectFreeShippingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.freeShipping), timeoutMs);
  }

  async expectFreeShippingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.freeShipping), timeoutMs);
  }

  async expectFreeShippingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.freeShipping), timeoutMs);
  }

  async expectFreeShippingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.freeShipping), timeoutMs);
  }

  async expectFreeShippingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.freeShipping), timeoutMs);
  }

  async expectFreeShippingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.freeShipping), count, timeoutMs);
  }

  async scrollFreeShippingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.freeShipping));
  }

  async doubleClickLinkToHttpsStoreShureComInfoShippingLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoShippingLink));
  }

  async longPressLinkToHttpsStoreShureComInfoShippingLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoShippingLink));
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoShippingLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoShippingLink), expected, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoShippingLink), substring, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoShippingLink), value, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoShippingLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoShippingLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoShippingLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoShippingLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoShippingLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoShippingLink), count, timeoutMs);
  }

  async scrollLinkToHttpsStoreShureComInfoShippingLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoShippingLink));
  }

  async doubleClickLinkToHttpsStoreShureComInfoReturns(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoReturns));
  }

  async longPressLinkToHttpsStoreShureComInfoReturns(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoReturns));
  }

  async expectLinkToHttpsStoreShureComInfoReturnsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoReturns), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoReturns), expected, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoReturns), substring, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoReturns), value, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoReturns), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoReturns), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoReturns), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoReturns), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoReturns), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoReturns), count, timeoutMs);
  }

  async scrollLinkToHttpsStoreShureComInfoReturnsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoReturns));
  }

  async clickDayReturnPolicy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.dayReturnPolicy));
  }

  async doubleClickDayReturnPolicy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.dayReturnPolicy));
  }

  async longPressDayReturnPolicy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.dayReturnPolicy));
  }

  async expectDayReturnPolicyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.dayReturnPolicy), timeoutMs);
  }

  async expectDayReturnPolicyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.dayReturnPolicy), expected, timeoutMs);
  }

  async expectDayReturnPolicyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.dayReturnPolicy), substring, timeoutMs);
  }

  async expectDayReturnPolicyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.dayReturnPolicy), value, timeoutMs);
  }

  async expectDayReturnPolicyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.dayReturnPolicy), timeoutMs);
  }

  async expectDayReturnPolicyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.dayReturnPolicy), timeoutMs);
  }

  async expectDayReturnPolicyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.dayReturnPolicy), timeoutMs);
  }

  async expectDayReturnPolicyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.dayReturnPolicy), timeoutMs);
  }

  async expectDayReturnPolicyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.dayReturnPolicy), timeoutMs);
  }

  async expectDayReturnPolicyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.dayReturnPolicy), count, timeoutMs);
  }

  async scrollDayReturnPolicyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.dayReturnPolicy));
  }

  async doubleClickLinkToHttpsStoreShureComInfoReturnsLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoReturnsLink));
  }

  async longPressLinkToHttpsStoreShureComInfoReturnsLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoReturnsLink));
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoReturnsLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoReturnsLink), expected, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoReturnsLink), substring, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoReturnsLink), value, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoReturnsLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoReturnsLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoReturnsLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoReturnsLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoReturnsLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoReturnsLink), count, timeoutMs);
  }

  async scrollLinkToHttpsStoreShureComInfoReturnsLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsStoreShureComInfoReturnsLink));
  }

  async doubleClickLinkToEnInSupport(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupport));
  }

  async longPressLinkToEnInSupport(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupport));
  }

  async expectLinkToEnInSupportHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupport), expected, timeoutMs);
  }

  async expectLinkToEnInSupportContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupport), substring, timeoutMs);
  }

  async expectLinkToEnInSupportValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupport), value, timeoutMs);
  }

  async expectLinkToEnInSupportEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupport), count, timeoutMs);
  }

  async scrollLinkToEnInSupportIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupport));
  }

  async clickExpertTechSupport(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.expertTechSupport));
  }

  async doubleClickExpertTechSupport(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.expertTechSupport));
  }

  async longPressExpertTechSupport(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.expertTechSupport));
  }

  async expectExpertTechSupportHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.expertTechSupport), timeoutMs);
  }

  async expectExpertTechSupportText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.expertTechSupport), expected, timeoutMs);
  }

  async expectExpertTechSupportContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.expertTechSupport), substring, timeoutMs);
  }

  async expectExpertTechSupportValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.expertTechSupport), value, timeoutMs);
  }

  async expectExpertTechSupportEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.expertTechSupport), timeoutMs);
  }

  async expectExpertTechSupportDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.expertTechSupport), timeoutMs);
  }

  async expectExpertTechSupportChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.expertTechSupport), timeoutMs);
  }

  async expectExpertTechSupportUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.expertTechSupport), timeoutMs);
  }

  async expectExpertTechSupportFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.expertTechSupport), timeoutMs);
  }

  async expectExpertTechSupportCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.expertTechSupport), count, timeoutMs);
  }

  async scrollExpertTechSupportIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.expertTechSupport));
  }

  async doubleClickLinkToEnInSupportLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportLink));
  }

  async longPressLinkToEnInSupportLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportLink));
  }

  async expectLinkToEnInSupportLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportLink), timeoutMs);
  }

  async expectLinkToEnInSupportLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportLink), expected, timeoutMs);
  }

  async expectLinkToEnInSupportLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportLink), substring, timeoutMs);
  }

  async expectLinkToEnInSupportLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportLink), value, timeoutMs);
  }

  async expectLinkToEnInSupportLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportLink), timeoutMs);
  }

  async expectLinkToEnInSupportLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportLink), timeoutMs);
  }

  async expectLinkToEnInSupportLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportLink), timeoutMs);
  }

  async expectLinkToEnInSupportLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportLink), timeoutMs);
  }

  async expectLinkToEnInSupportLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportLink), timeoutMs);
  }

  async expectLinkToEnInSupportLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportLink), count, timeoutMs);
  }

  async scrollLinkToEnInSupportLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportLink));
  }

  async doubleClickLinkToEnInLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLink));
  }

  async longPressLinkToEnInLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLink));
  }

  async expectLinkToEnInLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLink), expected, timeoutMs);
  }

  async expectLinkToEnInLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLink), substring, timeoutMs);
  }

  async expectLinkToEnInLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLink), value, timeoutMs);
  }

  async expectLinkToEnInLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLink), count, timeoutMs);
  }

  async scrollLinkToEnInLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLink));
  }

  async clickStayConnected(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.stayConnected));
  }

  async doubleClickStayConnected(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.stayConnected));
  }

  async longPressStayConnected(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.stayConnected));
  }

  async expectStayConnectedHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.stayConnected), expected, timeoutMs);
  }

  async expectStayConnectedContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.stayConnected), substring, timeoutMs);
  }

  async expectStayConnectedValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.stayConnected), value, timeoutMs);
  }

  async expectStayConnectedEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.stayConnected), count, timeoutMs);
  }

  async scrollStayConnectedIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.stayConnected));
  }

  async doubleClickLinkToEnInNewsletter(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInNewsletter));
  }

  async longPressLinkToEnInNewsletter(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInNewsletter));
  }

  async expectLinkToEnInNewsletterHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInNewsletter), expected, timeoutMs);
  }

  async expectLinkToEnInNewsletterContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInNewsletter), substring, timeoutMs);
  }

  async expectLinkToEnInNewsletterValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInNewsletter), value, timeoutMs);
  }

  async expectLinkToEnInNewsletterEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInNewsletter), count, timeoutMs);
  }

  async scrollLinkToEnInNewsletterIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInNewsletter));
  }

  async longPressProductsButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.productsButton));
  }

  async expectProductsButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.productsButton), expected, timeoutMs);
  }

  async expectProductsButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.productsButton), substring, timeoutMs);
  }

  async expectProductsButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.productsButton), value, timeoutMs);
  }

  async expectProductsButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.productsButton), count, timeoutMs);
  }

  async scrollProductsButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.productsButton));
  }

  async doubleClickLinkToEnInProductsMicrophonesLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesLink));
  }

  async longPressLinkToEnInProductsMicrophonesLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesLink));
  }

  async expectLinkToEnInProductsMicrophonesLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesLink), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesLink), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesLink), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesLink), value, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesLink), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesLink), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesLink), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesLink), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesLink), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesLink), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMicrophonesLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMicrophonesLink));
  }

  async doubleClickLinkToEnInProductsWirelessSystems(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystems));
  }

  async longPressLinkToEnInProductsWirelessSystems(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystems));
  }

  async expectLinkToEnInProductsWirelessSystemsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystems), expected, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystems), substring, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystems), value, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystems), count, timeoutMs);
  }

  async scrollLinkToEnInProductsWirelessSystemsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsWirelessSystems));
  }

  async doubleClickLinkToEnInProductsVideoConferencing(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsVideoConferencing));
  }

  async longPressLinkToEnInProductsVideoConferencing(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsVideoConferencing));
  }

  async expectLinkToEnInProductsVideoConferencingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsVideoConferencing), expected, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsVideoConferencing), substring, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsVideoConferencing), value, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsVideoConferencing), count, timeoutMs);
  }

  async scrollLinkToEnInProductsVideoConferencingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsVideoConferencing));
  }

  async doubleClickLinkToEnInProductsHeadphones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsHeadphones));
  }

  async longPressLinkToEnInProductsHeadphones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsHeadphones));
  }

  async expectLinkToEnInProductsHeadphonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsHeadphones), expected, timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsHeadphones), substring, timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsHeadphones), value, timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsHeadphones), count, timeoutMs);
  }

  async scrollLinkToEnInProductsHeadphonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsHeadphones));
  }

  async doubleClickLinkToEnInProductsEarphones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsEarphones));
  }

  async longPressLinkToEnInProductsEarphones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsEarphones));
  }

  async expectLinkToEnInProductsEarphonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsEarphones), expected, timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsEarphones), substring, timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsEarphones), value, timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsEarphones), count, timeoutMs);
  }

  async scrollLinkToEnInProductsEarphonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsEarphones));
  }

  async doubleClickLinkToEnInProductsInEarMonitoring(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsInEarMonitoring));
  }

  async longPressLinkToEnInProductsInEarMonitoring(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsInEarMonitoring));
  }

  async expectLinkToEnInProductsInEarMonitoringHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsInEarMonitoring), expected, timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsInEarMonitoring), substring, timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsInEarMonitoring), value, timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsInEarMonitoring), count, timeoutMs);
  }

  async scrollLinkToEnInProductsInEarMonitoringIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsInEarMonitoring));
  }

  async doubleClickLinkToEnInProductsMixers(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMixers));
  }

  async longPressLinkToEnInProductsMixers(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMixers));
  }

  async expectLinkToEnInProductsMixersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMixers), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMixersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMixers), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMixersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMixers), value, timeoutMs);
  }

  async expectLinkToEnInProductsMixersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMixers), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMixersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsMixers));
  }

  async doubleClickLinkToEnInProductsAccessories(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsAccessories));
  }

  async longPressLinkToEnInProductsAccessories(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsAccessories));
  }

  async expectLinkToEnInProductsAccessoriesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsAccessories), expected, timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsAccessories), substring, timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsAccessories), value, timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsAccessories), count, timeoutMs);
  }

  async scrollLinkToEnInProductsAccessoriesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsAccessories));
  }

  async doubleClickLinkToEnInProductsSoftware(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsSoftware));
  }

  async longPressLinkToEnInProductsSoftware(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsSoftware));
  }

  async expectLinkToEnInProductsSoftwareHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsSoftware), expected, timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsSoftware), substring, timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsSoftware), value, timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsSoftware), count, timeoutMs);
  }

  async scrollLinkToEnInProductsSoftwareIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProductsSoftware));
  }

  async doubleClickLinkToEnInProducts(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProducts));
  }

  async longPressLinkToEnInProducts(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProducts));
  }

  async expectLinkToEnInProductsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProducts), expected, timeoutMs);
  }

  async expectLinkToEnInProductsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProducts), substring, timeoutMs);
  }

  async expectLinkToEnInProductsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProducts), value, timeoutMs);
  }

  async expectLinkToEnInProductsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProducts), count, timeoutMs);
  }

  async scrollLinkToEnInProductsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInProducts));
  }

  async longPressAboutShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.aboutShure));
  }

  async expectAboutShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.aboutShure), expected, timeoutMs);
  }

  async expectAboutShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.aboutShure), substring, timeoutMs);
  }

  async expectAboutShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.aboutShure), value, timeoutMs);
  }

  async expectAboutShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.aboutShure), count, timeoutMs);
  }

  async scrollAboutShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.aboutShure));
  }

  async doubleClickLinkToEnInAboutUs(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUs));
  }

  async longPressLinkToEnInAboutUs(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUs));
  }

  async expectLinkToEnInAboutUsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUs), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUs), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUs), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUs), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUs));
  }

  async doubleClickLinkToEnInAboutUsHistory(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsHistory));
  }

  async longPressLinkToEnInAboutUsHistory(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsHistory));
  }

  async expectLinkToEnInAboutUsHistoryHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsHistory), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsHistory), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsHistory), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsHistory), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsHistoryIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsHistory));
  }

  async doubleClickLinkToEnInCareers(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInCareers));
  }

  async longPressLinkToEnInCareers(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInCareers));
  }

  async expectLinkToEnInCareersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInCareers), expected, timeoutMs);
  }

  async expectLinkToEnInCareersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInCareers), substring, timeoutMs);
  }

  async expectLinkToEnInCareersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInCareers), value, timeoutMs);
  }

  async expectLinkToEnInCareersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInCareers), count, timeoutMs);
  }

  async scrollLinkToEnInCareersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInCareers));
  }

  async doubleClickLinkToEnInAboutUsTheMixMatters(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async longPressLinkToEnInAboutUsTheMixMatters(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async expectLinkToEnInAboutUsTheMixMattersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsTheMixMatters), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsTheMixMatters), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsTheMixMatters), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsTheMixMatters), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsTheMixMattersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async doubleClickLinkToEnInAboutUsSustainability(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSustainability));
  }

  async longPressLinkToEnInAboutUsSustainability(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSustainability));
  }

  async expectLinkToEnInAboutUsSustainabilityHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSustainability), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSustainability), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSustainability), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSustainability), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsSustainabilityIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSustainability));
  }

  async doubleClickLinkToEnInPartners(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInPartners));
  }

  async longPressLinkToEnInPartners(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInPartners));
  }

  async expectLinkToEnInPartnersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInPartners), expected, timeoutMs);
  }

  async expectLinkToEnInPartnersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInPartners), substring, timeoutMs);
  }

  async expectLinkToEnInPartnersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInPartners), value, timeoutMs);
  }

  async expectLinkToEnInPartnersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInPartners), count, timeoutMs);
  }

  async scrollLinkToEnInPartnersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInPartners));
  }

  async doubleClickChangeCookiePreferences(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.changeCookiePreferences));
  }

  async longPressChangeCookiePreferences(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.changeCookiePreferences));
  }

  async expectChangeCookiePreferencesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.changeCookiePreferences), expected, timeoutMs);
  }

  async expectChangeCookiePreferencesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.changeCookiePreferences), substring, timeoutMs);
  }

  async expectChangeCookiePreferencesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.changeCookiePreferences), value, timeoutMs);
  }

  async expectChangeCookiePreferencesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.changeCookiePreferences), count, timeoutMs);
  }

  async scrollChangeCookiePreferencesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.changeCookiePreferences));
  }

  async doubleClickLinkToEnInLegalCandidatePrivacyPolicy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async longPressLinkToEnInLegalCandidatePrivacyPolicy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalCandidatePrivacyPolicy), expected, timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalCandidatePrivacyPolicy), substring, timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalCandidatePrivacyPolicy), value, timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalCandidatePrivacyPolicy), count, timeoutMs);
  }

  async scrollLinkToEnInLegalCandidatePrivacyPolicyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async longPressInsightsEvents(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.insightsEvents));
  }

  async expectInsightsEventsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.insightsEvents), expected, timeoutMs);
  }

  async expectInsightsEventsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.insightsEvents), substring, timeoutMs);
  }

  async expectInsightsEventsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.insightsEvents), value, timeoutMs);
  }

  async expectInsightsEventsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.insightsEvents), count, timeoutMs);
  }

  async scrollInsightsEventsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.insightsEvents));
  }

  async doubleClickLinkToEnInInsights(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInInsights));
  }

  async longPressLinkToEnInInsights(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInInsights));
  }

  async expectLinkToEnInInsightsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInInsights), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInInsights), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInInsights), value, timeoutMs);
  }

  async expectLinkToEnInInsightsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInInsights), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInInsights));
  }

  async doubleClickLinkToEnInNewsroom(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInNewsroom));
  }

  async longPressLinkToEnInNewsroom(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInNewsroom));
  }

  async expectLinkToEnInNewsroomHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInNewsroom), expected, timeoutMs);
  }

  async expectLinkToEnInNewsroomContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInNewsroom), substring, timeoutMs);
  }

  async expectLinkToEnInNewsroomValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInNewsroom), value, timeoutMs);
  }

  async expectLinkToEnInNewsroomEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInNewsroom), count, timeoutMs);
  }

  async scrollLinkToEnInNewsroomIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInNewsroom));
  }

  async doubleClickLinkToEnInEvents(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInEvents));
  }

  async longPressLinkToEnInEvents(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInEvents));
  }

  async expectLinkToEnInEventsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInEvents), expected, timeoutMs);
  }

  async expectLinkToEnInEventsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInEvents), substring, timeoutMs);
  }

  async expectLinkToEnInEventsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInEvents), value, timeoutMs);
  }

  async expectLinkToEnInEventsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInEvents), count, timeoutMs);
  }

  async scrollLinkToEnInEventsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInEvents));
  }

  async doubleClickLinkToEnInLivestream(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLivestream));
  }

  async longPressLinkToEnInLivestream(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLivestream));
  }

  async expectLinkToEnInLivestreamHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLivestream), expected, timeoutMs);
  }

  async expectLinkToEnInLivestreamContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLivestream), substring, timeoutMs);
  }

  async expectLinkToEnInLivestreamValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLivestream), value, timeoutMs);
  }

  async expectLinkToEnInLivestreamEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLivestream), count, timeoutMs);
  }

  async scrollLinkToEnInLivestreamIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLivestream));
  }

  async doubleClickLinkToEnInAboutUsSpectrum(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSpectrum));
  }

  async longPressLinkToEnInAboutUsSpectrum(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSpectrum));
  }

  async expectLinkToEnInAboutUsSpectrumHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSpectrum), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSpectrum), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSpectrum), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSpectrum), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsSpectrumIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSpectrum));
  }

  async longPressSupportButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.supportButton));
  }

  async expectSupportButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.supportButton), expected, timeoutMs);
  }

  async expectSupportButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.supportButton), substring, timeoutMs);
  }

  async expectSupportButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.supportButton), value, timeoutMs);
  }

  async expectSupportButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.supportButton), count, timeoutMs);
  }

  async scrollSupportButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.supportButton));
  }

  async doubleClickLinkToEnInSupportServiceRepair(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportServiceRepair));
  }

  async longPressLinkToEnInSupportServiceRepair(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportServiceRepair));
  }

  async expectLinkToEnInSupportServiceRepairHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportServiceRepair), expected, timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportServiceRepair), substring, timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportServiceRepair), value, timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportServiceRepair), count, timeoutMs);
  }

  async scrollLinkToEnInSupportServiceRepairIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportServiceRepair));
  }

  async doubleClickLinkToEnInSearch(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSearch));
  }

  async longPressLinkToEnInSearch(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSearch));
  }

  async expectLinkToEnInSearchHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSearch), expected, timeoutMs);
  }

  async expectLinkToEnInSearchContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSearch), substring, timeoutMs);
  }

  async expectLinkToEnInSearchValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSearch), value, timeoutMs);
  }

  async expectLinkToEnInSearchEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSearch), count, timeoutMs);
  }

  async scrollLinkToEnInSearchIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSearch));
  }

  async doubleClickLinkToEnInSupportTools(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportTools));
  }

  async longPressLinkToEnInSupportTools(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportTools));
  }

  async expectLinkToEnInSupportToolsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportTools), expected, timeoutMs);
  }

  async expectLinkToEnInSupportToolsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportTools), substring, timeoutMs);
  }

  async expectLinkToEnInSupportToolsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportTools), value, timeoutMs);
  }

  async expectLinkToEnInSupportToolsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportTools), count, timeoutMs);
  }

  async scrollLinkToEnInSupportToolsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportTools));
  }

  async doubleClickLinkToEnInShureAcademy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInShureAcademy));
  }

  async longPressLinkToEnInShureAcademy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInShureAcademy));
  }

  async expectLinkToEnInShureAcademyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInShureAcademy), expected, timeoutMs);
  }

  async expectLinkToEnInShureAcademyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInShureAcademy), substring, timeoutMs);
  }

  async expectLinkToEnInShureAcademyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInShureAcademy), value, timeoutMs);
  }

  async expectLinkToEnInShureAcademyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInShureAcademy), count, timeoutMs);
  }

  async scrollLinkToEnInShureAcademyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInShureAcademy));
  }

  async doubleClickLinkToEnInSupportDownloadsSoftwareFirmwareArchive(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async longPressLinkToEnInSupportDownloadsSoftwareFirmwareArchive(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), expected, timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), substring, timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), value, timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), count, timeoutMs);
  }

  async scrollLinkToEnInSupportDownloadsSoftwareFirmwareArchiveIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async doubleClickLinkToEnInSupportWarranty(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportWarranty));
  }

  async longPressLinkToEnInSupportWarranty(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportWarranty));
  }

  async expectLinkToEnInSupportWarrantyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportWarranty), expected, timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportWarranty), substring, timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportWarranty), value, timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportWarranty), count, timeoutMs);
  }

  async scrollLinkToEnInSupportWarrantyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportWarranty));
  }

  async doubleClickLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async longPressLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), expected, timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), substring, timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), value, timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), count, timeoutMs);
  }

  async scrollLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async doubleClickLinkToEnInAboutUsSecurity(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSecurity));
  }

  async longPressLinkToEnInAboutUsSecurity(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSecurity));
  }

  async expectLinkToEnInAboutUsSecurityHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSecurity), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSecurity), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSecurity), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSecurity), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsSecurityIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInAboutUsSecurity));
  }

  async doubleClickLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async longPressLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), expected, timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), substring, timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), value, timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), count, timeoutMs);
  }

  async scrollLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async doubleClickLinkToEnInSupportLinkToEnInSupport(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportLinkToEnInSupport));
  }

  async longPressLinkToEnInSupportLinkToEnInSupport(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportLinkToEnInSupport));
  }

  async expectLinkToEnInSupportLinkToEnInSupportHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportLinkToEnInSupport), expected, timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportLinkToEnInSupport), substring, timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportLinkToEnInSupport), value, timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportLinkToEnInSupport), count, timeoutMs);
  }

  async scrollLinkToEnInSupportLinkToEnInSupportIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInSupportLinkToEnInSupport));
  }

  async doubleClickLinkToHttpsWwwFacebookComShureinc(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async longPressLinkToHttpsWwwFacebookComShureinc(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async expectLinkToHttpsWwwFacebookComShureincHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwFacebookComShureinc), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwFacebookComShureinc), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwFacebookComShureinc), value, timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwFacebookComShureinc), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwFacebookComShureincIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async doubleClickLinkToHttpsTwitterComShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsTwitterComShure));
  }

  async longPressLinkToHttpsTwitterComShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsTwitterComShure));
  }

  async expectLinkToHttpsTwitterComShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsTwitterComShure), expected, timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsTwitterComShure), substring, timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsTwitterComShure), value, timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsTwitterComShure), count, timeoutMs);
  }

  async scrollLinkToHttpsTwitterComShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsTwitterComShure));
  }

  async doubleClickLinkToHttpsWwwInstagramComShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwInstagramComShure));
  }

  async longPressLinkToHttpsWwwInstagramComShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwInstagramComShure));
  }

  async expectLinkToHttpsWwwInstagramComShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwInstagramComShure), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwInstagramComShure), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwInstagramComShure), value, timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwInstagramComShure), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwInstagramComShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwInstagramComShure));
  }

  async doubleClickLinkToHttpsWwwLinkedinComCompanyShureIncorporated(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async longPressLinkToHttpsWwwLinkedinComCompanyShureIncorporated(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), value, timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwLinkedinComCompanyShureIncorporatedIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async doubleClickLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async longPressLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), expected, timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), substring, timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), value, timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), count, timeoutMs);
  }

  async scrollLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async doubleClickLinkToHttpsWwwYoutubeComUserShureinc(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async longPressLinkToHttpsWwwYoutubeComUserShureinc(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwYoutubeComUserShureinc), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwYoutubeComUserShureinc), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwYoutubeComUserShureinc), value, timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwYoutubeComUserShureinc), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwYoutubeComUserShureincIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async doubleClickLinkToHttpsWwwTiktokComShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwTiktokComShure));
  }

  async longPressLinkToHttpsWwwTiktokComShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwTiktokComShure));
  }

  async expectLinkToHttpsWwwTiktokComShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwTiktokComShure), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwTiktokComShure), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwTiktokComShure), value, timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwTiktokComShure), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwTiktokComShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToHttpsWwwTiktokComShure));
  }

  async doubleClickLinkToEnInLegalPrivacy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalPrivacy));
  }

  async longPressLinkToEnInLegalPrivacy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalPrivacy));
  }

  async expectLinkToEnInLegalPrivacyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalPrivacy), expected, timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalPrivacy), substring, timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalPrivacy), value, timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalPrivacy), count, timeoutMs);
  }

  async scrollLinkToEnInLegalPrivacyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalPrivacy));
  }

  async doubleClickLinkToEnInLegalTermsAndConditionsOfWebsiteUse(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async longPressLinkToEnInLegalTermsAndConditionsOfWebsiteUse(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), expected, timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), substring, timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), value, timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), count, timeoutMs);
  }

  async scrollLinkToEnInLegalTermsAndConditionsOfWebsiteUseIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async doubleClickLinkToEnInLegal(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegal));
  }

  async longPressLinkToEnInLegal(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegal));
  }

  async expectLinkToEnInLegalHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegal), expected, timeoutMs);
  }

  async expectLinkToEnInLegalContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegal), substring, timeoutMs);
  }

  async expectLinkToEnInLegalValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegal), value, timeoutMs);
  }

  async expectLinkToEnInLegalEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegal), count, timeoutMs);
  }

  async scrollLinkToEnInLegalIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegal));
  }

  async doubleClickLinkToEnInLegalImprint(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalImprint));
  }

  async longPressLinkToEnInLegalImprint(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalImprint));
  }

  async expectLinkToEnInLegalImprintHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalImprint), expected, timeoutMs);
  }

  async expectLinkToEnInLegalImprintContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalImprint), substring, timeoutMs);
  }

  async expectLinkToEnInLegalImprintValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalImprint), value, timeoutMs);
  }

  async expectLinkToEnInLegalImprintEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalImprint), count, timeoutMs);
  }

  async scrollLinkToEnInLegalImprintIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MicrophonesForMusiciansPage.L.linkToEnInLegalImprint));
  }

}
