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

export class VideoConferencingPage {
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
    linkToEnInProducts: { strategy: 'role' as const, value: 'Link to /en-IN/products', role: 'link', actionKind: 'link' as const },
    videoConferencing: { strategy: 'role' as const, value: 'Video Conferencing', role: 'heading', level: 1, actionKind: 'text' as const },
    filters: { strategy: 'role' as const, value: 'Filters', role: 'button', actionKind: 'button' as const },
    operatingSystem: { strategy: 'role' as const, value: 'Operating System', role: 'button', actionKind: 'button' as const },
    usageEnvironments: { strategy: 'role' as const, value: 'Usage Environments', role: 'button', actionKind: 'button' as const },
    certifications: { strategy: 'role' as const, value: 'Certifications', role: 'button', actionKind: 'button' as const },
    sortby: { strategy: 'css' as const, value: '#sortby[name="sortby"]', role: 'combobox', actionKind: 'combobox' as const },
    pageSize: { strategy: 'css' as const, value: '#pageSize[name="pageSize"]', role: 'combobox', actionKind: 'combobox' as const },
    intelliMixBarProKit: { strategy: 'text' as const, value: 'IntelliMix™ Bar Pro Kit All-in-one Video Conference Bar Learn More', role: 'link', actionKind: 'link' as const },
    productColorButton: { strategy: 'role' as const, value: 'product color button', role: 'button', actionKind: 'button' as const },
    productColorButtonButton: { strategy: 'role' as const, value: 'product color button', role: 'button', actionKind: 'button' as const },
    intelliMixRoomKitsComplete: { strategy: 'role' as const, value: 'IntelliMix™ Room Kits Complete Room Kits Learn', role: 'link', actionKind: 'link' as const },
    intelliMixFoundationSystemCollaboration: { strategy: 'text' as const, value: 'IntelliMix™ Foundation System Collaboration Room Base Kit Learn More', role: 'link', actionKind: 'link' as const },
    audioSystemsComponents: { strategy: 'role' as const, value: 'Audio Systems & Components', role: 'heading', level: 2, actionKind: 'text' as const },
    microphones: { strategy: 'role' as const, value: 'Microphones', role: 'tab', actionKind: 'button' as const },
    wirelessSystems: { strategy: 'role' as const, value: 'Wireless Systems', role: 'tab', actionKind: 'button' as const },
    dspInterfaces: { strategy: 'role' as const, value: 'DSP & Interfaces', role: 'tab', actionKind: 'button' as const },
    loudspeakers: { strategy: 'role' as const, value: 'Loudspeakers', role: 'tab', actionKind: 'button' as const },
    software: { strategy: 'role' as const, value: 'Software', role: 'tab', actionKind: 'button' as const },
    newMXA320TableArray: { strategy: 'role' as const, value: 'NEW MXA320 Table Array Microphone Learn More', role: 'link', actionKind: 'link' as const },
    productColorButtonProductColorButton: { strategy: 'role' as const, value: 'product color button', role: 'button', actionKind: 'button' as const },
    mXA902CeilingArrayMicrophone: { strategy: 'role' as const, value: 'MXA902 Ceiling Array Microphone + Loudspeaker', role: 'link', actionKind: 'link' as const },
    newMXA901CeilingArray: { strategy: 'role' as const, value: 'NEW MXA901 Ceiling Array Microphone Learn More', role: 'link', actionKind: 'link' as const },
    mXA710MXA710LinearArray: { strategy: 'role' as const, value: 'MXA710 MXA710 Linear Array Microphone Learn More', role: 'link', actionKind: 'link' as const },
    managementSupport: { strategy: 'role' as const, value: 'Management & Support', role: 'heading', level: 2, actionKind: 'text' as const },
    linkToEnInSupportShurecloud: { strategy: 'role' as const, value: 'Link to /en-IN/support/shurecloud', role: 'link', actionKind: 'link' as const },
    linkToEnInSupportWarrantyExtendedWarranty: { strategy: 'role' as const, value: 'Link to /en-IN/support/warranty/extended-warranty', role: 'link', actionKind: 'link' as const },
    exploreShureSCollaborationAnd: { strategy: 'role' as const, value: 'Explore Shure’s Collaboration and Conferencing', role: 'heading', level: 2, actionKind: 'text' as const },
    linkToEnInSolutionsIntellimixIntelliMixVideoConferencing: { strategy: 'role' as const, value: 'Link to /en-IN/solutions/intellimix', role: 'link', scope: 'ul.splide__list > li', scopeText: 'IntelliMix™ Video Conferencing Systems', actionKind: 'link' as const },
    imxbpkIMXRK50GreenWebp: { strategy: 'altText' as const, value: 'IMXBPK_IMXRK50_Green.webp', role: 'img', actionKind: 'generic' as const },
    intelliMixVideoConferencingSystems: { strategy: 'role' as const, value: 'IntelliMix™ Video Conferencing Systems', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInSolutionsMicroflexEcosystemMicroflexAudioEcosystem: { strategy: 'role' as const, value: 'Link to /en-IN/solutions/microflex-ecosystem', role: 'link', scope: 'ul.splide__list > li', scopeText: 'Microflex® Audio Ecosystem', actionKind: 'link' as const },
    iMXF5MxaMxwNeXtMxpStill04BgWhiteWebp: { strategy: 'altText' as const, value: 'IMXF5_MXA_MXW-neXt_MXP_Still-04_BG-White.webp', role: 'img', actionKind: 'generic' as const },
    microflexAudioEcosystem: { strategy: 'role' as const, value: 'Microflex® Audio Ecosystem', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInSolutionsMicroflexAdvanceMicroflexAdvanceArrayMicr: { strategy: 'role' as const, value: 'Link to /en-IN/solutions/microflex-advance', role: 'link', scope: 'ul.splide__list > li', scopeText: 'Microflex® Advance™ Array Microphones', actionKind: 'link' as const },
    mxaGroupMXA710MXA310MXA920MXA902MXA901Webp: { strategy: 'altText' as const, value: 'MXA_Group_MXA710_MXA310_MXA920_MXA902_MXA901.webp', role: 'img', actionKind: 'generic' as const },
    microflexAdvanceArrayMicrophones: { strategy: 'role' as const, value: 'Microflex® Advance™ Array Microphones', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInSolutionsCeilingArraysCeilingArrayMicrophones: { strategy: 'role' as const, value: 'Link to /en-IN/solutions/ceiling-arrays', role: 'link', scope: 'ul.splide__list > li', scopeText: 'Ceiling Array Microphones', actionKind: 'link' as const },
    mXA901WSuspensionMountWebWebp: { strategy: 'altText' as const, value: 'MXA901W_Suspension_Mount_web.webp', role: 'img', actionKind: 'generic' as const },
    ceilingArrayMicrophones: { strategy: 'role' as const, value: 'Ceiling Array Microphones', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInSolutionsMicroflexWiredMicroflexMicrophones: { strategy: 'role' as const, value: 'Link to /en-IN/solutions/microflex-wired', role: 'link', scope: 'ul.splide__list > li', scopeText: 'Microflex® Microphones', actionKind: 'link' as const },
    uLXD8VideoConferenceAttendeesLifestyleHrWebp: { strategy: 'altText' as const, value: 'ULXD8_Video-Conference_Attendees_Lifestyle_HR.webp', role: 'img', actionKind: 'generic' as const },
    microflexMicrophones: { strategy: 'role' as const, value: 'Microflex® Microphones', role: 'heading', level: 3, actionKind: 'text' as const },
    previousSlide: { strategy: 'role' as const, value: 'Previous slide', role: 'button', actionKind: 'button' as const },
    nextSlide: { strategy: 'role' as const, value: 'Next slide', role: 'button', actionKind: 'button' as const },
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
    linkToEnInProductsLink: { strategy: 'role' as const, value: 'Link to /en-IN/products', role: 'link', actionKind: 'link' as const },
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
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.skipToContent));
  }

  async doubleClickSkipToContent(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.skipToContent));
  }

  async expectSkipToContentVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.skipToContent), timeoutMs, soft);
  }

  async clickIndia(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.india));
  }

  async doubleClickIndia(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.india));
  }

  async expectIndiaVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.india), timeoutMs, soft);
  }

  async clickLinkToEnInPartnerLocator(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInPartnerLocator));
  }

  async expectLinkToEnInPartnerLocatorVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInPartnerLocator), timeoutMs, soft);
  }

  async clickLinkToHttpsCloudShureCom(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsCloudShureCom));
  }

  async expectLinkToHttpsCloudShureComVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsCloudShureCom), timeoutMs, soft);
  }

  async clickLinkToEnIn(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnIn));
  }

  async expectLinkToEnInVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnIn), timeoutMs, soft);
  }

  async clickProducts(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.products));
  }

  async doubleClickProducts(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.products));
  }

  async expectProductsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.products), timeoutMs, soft);
  }

  async clickDiscover(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.discover));
  }

  async doubleClickDiscover(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.discover));
  }

  async expectDiscoverVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.discover), timeoutMs, soft);
  }

  async clickSupport(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.support));
  }

  async doubleClickSupport(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.support));
  }

  async expectSupportVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.support), timeoutMs, soft);
  }

  async fillSearch(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, VideoConferencingPage.L.search), value);
  }

  async clearSearch(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, VideoConferencingPage.L.search));
  }

  async getSearchValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, VideoConferencingPage.L.search));
  }

  async expectSearchVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.search), timeoutMs, soft);
  }

  async clickSearchIcon(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.searchIcon));
  }

  async expectSearchIconVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.searchIcon), timeoutMs, soft);
  }

  async clickLinkToEnInProducts(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProducts));
  }

  async expectLinkToEnInProductsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProducts), timeoutMs, soft);
  }

  async getInnerTextVideoConferencing(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, VideoConferencingPage.L.videoConferencing));
  }

  async expectVideoConferencingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.videoConferencing), timeoutMs, soft);
  }

  async clickFilters(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.filters));
  }

  async doubleClickFilters(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.filters));
  }

  async expectFiltersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.filters), timeoutMs, soft);
  }

  async clickOperatingSystem(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.operatingSystem));
  }

  async doubleClickOperatingSystem(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.operatingSystem));
  }

  async expectOperatingSystemVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.operatingSystem), timeoutMs, soft);
  }

  async clickUsageEnvironments(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.usageEnvironments));
  }

  async doubleClickUsageEnvironments(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.usageEnvironments));
  }

  async expectUsageEnvironmentsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.usageEnvironments), timeoutMs, soft);
  }

  async clickCertifications(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.certifications));
  }

  async doubleClickCertifications(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.certifications));
  }

  async expectCertificationsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.certifications), timeoutMs, soft);
  }

  async selectSortby(value: string): Promise<void> {
    await selectOptionWhenVisible(webLocator(this.page, VideoConferencingPage.L.sortby), value);
  }

  async expectSortbyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.sortby), timeoutMs, soft);
  }

  async selectPageSize(value: string): Promise<void> {
    await selectOptionWhenVisible(webLocator(this.page, VideoConferencingPage.L.pageSize), value);
  }

  async expectPageSizeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.pageSize), timeoutMs, soft);
  }

  async clickIntelliMixBarProKit(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.intelliMixBarProKit));
  }

  async expectIntelliMixBarProKitVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.intelliMixBarProKit), timeoutMs, soft);
  }

  /** "product color button" matches 9 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). No distinguishing context was found between occurrences — check the page manually to know which is which. */
  async clickProductColorButton(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...VideoConferencingPage.L.productColorButton, index }), undefined, index !== undefined);
  }

  async doubleClickProductColorButton(index?: number): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, { ...VideoConferencingPage.L.productColorButton, index }));
  }

  async expectProductColorButtonVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...VideoConferencingPage.L.productColorButton, index }), timeoutMs, soft, index !== undefined);
  }

  async clickProductColorButtonButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.productColorButtonButton));
  }

  async doubleClickProductColorButtonButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.productColorButtonButton));
  }

  async expectProductColorButtonButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.productColorButtonButton), timeoutMs, soft);
  }

  async clickIntelliMixRoomKitsComplete(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.intelliMixRoomKitsComplete));
  }

  async expectIntelliMixRoomKitsCompleteVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.intelliMixRoomKitsComplete), timeoutMs, soft);
  }

  async clickIntelliMixFoundationSystemCollaboration(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.intelliMixFoundationSystemCollaboration));
  }

  async expectIntelliMixFoundationSystemCollaborationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.intelliMixFoundationSystemCollaboration), timeoutMs, soft);
  }

  async getInnerTextAudioSystemsComponents(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, VideoConferencingPage.L.audioSystemsComponents));
  }

  async expectAudioSystemsComponentsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.audioSystemsComponents), timeoutMs, soft);
  }

  async clickMicrophones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.microphones));
  }

  async doubleClickMicrophones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.microphones));
  }

  async expectMicrophonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.microphones), timeoutMs, soft);
  }

  async clickWirelessSystems(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.wirelessSystems));
  }

  async doubleClickWirelessSystems(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.wirelessSystems));
  }

  async expectWirelessSystemsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.wirelessSystems), timeoutMs, soft);
  }

  async clickDspInterfaces(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.dspInterfaces));
  }

  async doubleClickDspInterfaces(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.dspInterfaces));
  }

  async expectDspInterfacesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.dspInterfaces), timeoutMs, soft);
  }

  async clickLoudspeakers(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.loudspeakers));
  }

  async doubleClickLoudspeakers(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.loudspeakers));
  }

  async expectLoudspeakersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.loudspeakers), timeoutMs, soft);
  }

  async clickSoftware(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.software));
  }

  async doubleClickSoftware(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.software));
  }

  async expectSoftwareVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.software), timeoutMs, soft);
  }

  async clickNewMXA320TableArray(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.newMXA320TableArray));
  }

  async expectNewMXA320TableArrayVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.newMXA320TableArray), timeoutMs, soft);
  }

  async clickProductColorButtonProductColorButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.productColorButtonProductColorButton));
  }

  async doubleClickProductColorButtonProductColorButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.productColorButtonProductColorButton));
  }

  async expectProductColorButtonProductColorButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.productColorButtonProductColorButton), timeoutMs, soft);
  }

  async clickMXA902CeilingArrayMicrophone(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.mXA902CeilingArrayMicrophone));
  }

  async expectMXA902CeilingArrayMicrophoneVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.mXA902CeilingArrayMicrophone), timeoutMs, soft);
  }

  async clickNewMXA901CeilingArray(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.newMXA901CeilingArray));
  }

  async expectNewMXA901CeilingArrayVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.newMXA901CeilingArray), timeoutMs, soft);
  }

  async clickMXA710MXA710LinearArray(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.mXA710MXA710LinearArray));
  }

  async expectMXA710MXA710LinearArrayVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.mXA710MXA710LinearArray), timeoutMs, soft);
  }

  async getInnerTextManagementSupport(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, VideoConferencingPage.L.managementSupport));
  }

  async expectManagementSupportVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.managementSupport), timeoutMs, soft);
  }

  async clickLinkToEnInSupportShurecloud(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportShurecloud));
  }

  async expectLinkToEnInSupportShurecloudVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportShurecloud), timeoutMs, soft);
  }

  async clickLinkToEnInSupportWarrantyExtendedWarranty(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportWarrantyExtendedWarranty));
  }

  async expectLinkToEnInSupportWarrantyExtendedWarrantyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportWarrantyExtendedWarranty), timeoutMs, soft);
  }

  async getInnerTextExploreShureSCollaborationAnd(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, VideoConferencingPage.L.exploreShureSCollaborationAnd));
  }

  async expectExploreShureSCollaborationAndVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.exploreShureSCollaborationAnd), timeoutMs, soft);
  }

  /** "Link to /en-IN/solutions/intellimix" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: IntelliMix™ Video Conferencing Systems | IntelliMix™ Video Conferencing Systems. */
  async clickLinkToEnInSolutionsIntellimixIntelliMixVideoConferencing(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...VideoConferencingPage.L.linkToEnInSolutionsIntellimixIntelliMixVideoConferencing, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInSolutionsIntellimixIntelliMixVideoConferencingVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...VideoConferencingPage.L.linkToEnInSolutionsIntellimixIntelliMixVideoConferencing, index }), timeoutMs, soft, index !== undefined);
  }

  async clickImxbpkIMXRK50GreenWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.imxbpkIMXRK50GreenWebp));
  }

  async expectImxbpkIMXRK50GreenWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.imxbpkIMXRK50GreenWebp), timeoutMs, soft);
  }

  async getInnerTextIntelliMixVideoConferencingSystems(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, VideoConferencingPage.L.intelliMixVideoConferencingSystems));
  }

  async expectIntelliMixVideoConferencingSystemsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.intelliMixVideoConferencingSystems), timeoutMs, soft);
  }

  /** "Link to /en-IN/solutions/microflex-ecosystem" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: Microflex® Audio Ecosystem | Microflex® Audio Ecosystem. */
  async clickLinkToEnInSolutionsMicroflexEcosystemMicroflexAudioEcosystem(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...VideoConferencingPage.L.linkToEnInSolutionsMicroflexEcosystemMicroflexAudioEcosystem, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInSolutionsMicroflexEcosystemMicroflexAudioEcosystemVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...VideoConferencingPage.L.linkToEnInSolutionsMicroflexEcosystemMicroflexAudioEcosystem, index }), timeoutMs, soft, index !== undefined);
  }

  async clickIMXF5MxaMxwNeXtMxpStill04BgWhiteWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.iMXF5MxaMxwNeXtMxpStill04BgWhiteWebp));
  }

  async expectIMXF5MxaMxwNeXtMxpStill04BgWhiteWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.iMXF5MxaMxwNeXtMxpStill04BgWhiteWebp), timeoutMs, soft);
  }

  async getInnerTextMicroflexAudioEcosystem(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, VideoConferencingPage.L.microflexAudioEcosystem));
  }

  async expectMicroflexAudioEcosystemVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.microflexAudioEcosystem), timeoutMs, soft);
  }

  /** "Link to /en-IN/solutions/microflex-advance" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: Microflex® Advance™ Array Microphones | Microflex® Advance™ Array Microphones. */
  async clickLinkToEnInSolutionsMicroflexAdvanceMicroflexAdvanceArrayMicr(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...VideoConferencingPage.L.linkToEnInSolutionsMicroflexAdvanceMicroflexAdvanceArrayMicr, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInSolutionsMicroflexAdvanceMicroflexAdvanceArrayMicrVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...VideoConferencingPage.L.linkToEnInSolutionsMicroflexAdvanceMicroflexAdvanceArrayMicr, index }), timeoutMs, soft, index !== undefined);
  }

  async clickMxaGroupMXA710MXA310MXA920MXA902MXA901Webp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.mxaGroupMXA710MXA310MXA920MXA902MXA901Webp));
  }

  async expectMxaGroupMXA710MXA310MXA920MXA902MXA901WebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.mxaGroupMXA710MXA310MXA920MXA902MXA901Webp), timeoutMs, soft);
  }

  async getInnerTextMicroflexAdvanceArrayMicrophones(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, VideoConferencingPage.L.microflexAdvanceArrayMicrophones));
  }

  async expectMicroflexAdvanceArrayMicrophonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.microflexAdvanceArrayMicrophones), timeoutMs, soft);
  }

  /** "Link to /en-IN/solutions/ceiling-arrays" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: Ceiling Array Microphones | Ceiling Array Microphones. */
  async clickLinkToEnInSolutionsCeilingArraysCeilingArrayMicrophones(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...VideoConferencingPage.L.linkToEnInSolutionsCeilingArraysCeilingArrayMicrophones, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInSolutionsCeilingArraysCeilingArrayMicrophonesVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...VideoConferencingPage.L.linkToEnInSolutionsCeilingArraysCeilingArrayMicrophones, index }), timeoutMs, soft, index !== undefined);
  }

  async clickMXA901WSuspensionMountWebWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.mXA901WSuspensionMountWebWebp));
  }

  async expectMXA901WSuspensionMountWebWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.mXA901WSuspensionMountWebWebp), timeoutMs, soft);
  }

  async getInnerTextCeilingArrayMicrophones(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, VideoConferencingPage.L.ceilingArrayMicrophones));
  }

  async expectCeilingArrayMicrophonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.ceilingArrayMicrophones), timeoutMs, soft);
  }

  /** "Link to /en-IN/solutions/microflex-wired" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: Microflex® Microphones | Microflex® Microphones. */
  async clickLinkToEnInSolutionsMicroflexWiredMicroflexMicrophones(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...VideoConferencingPage.L.linkToEnInSolutionsMicroflexWiredMicroflexMicrophones, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInSolutionsMicroflexWiredMicroflexMicrophonesVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...VideoConferencingPage.L.linkToEnInSolutionsMicroflexWiredMicroflexMicrophones, index }), timeoutMs, soft, index !== undefined);
  }

  async clickULXD8VideoConferenceAttendeesLifestyleHrWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.uLXD8VideoConferenceAttendeesLifestyleHrWebp));
  }

  async expectULXD8VideoConferenceAttendeesLifestyleHrWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.uLXD8VideoConferenceAttendeesLifestyleHrWebp), timeoutMs, soft);
  }

  async getInnerTextMicroflexMicrophones(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, VideoConferencingPage.L.microflexMicrophones));
  }

  async expectMicroflexMicrophonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.microflexMicrophones), timeoutMs, soft);
  }

  async clickPreviousSlide(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.previousSlide));
  }

  async doubleClickPreviousSlide(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.previousSlide));
  }

  async expectPreviousSlideVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.previousSlide), timeoutMs, soft);
  }

  async clickNextSlide(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.nextSlide));
  }

  async doubleClickNextSlide(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.nextSlide));
  }

  async expectNextSlideVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.nextSlide), timeoutMs, soft);
  }

  async clickLinkToEnInLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInLink));
  }

  async expectLinkToEnInLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInLink), timeoutMs, soft);
  }

  async getInnerTextStayConnected(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, VideoConferencingPage.L.stayConnected));
  }

  async expectStayConnectedVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.stayConnected), timeoutMs, soft);
  }

  async clickLinkToEnInNewsletter(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInNewsletter));
  }

  async expectLinkToEnInNewsletterVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInNewsletter), timeoutMs, soft);
  }

  async clickProductsButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.productsButton));
  }

  async doubleClickProductsButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.productsButton));
  }

  async expectProductsButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.productsButton), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMicrophones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsMicrophones));
  }

  async expectLinkToEnInProductsMicrophonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsMicrophones), timeoutMs, soft);
  }

  async clickLinkToEnInProductsWirelessSystems(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsWirelessSystems));
  }

  async expectLinkToEnInProductsWirelessSystemsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsWirelessSystems), timeoutMs, soft);
  }

  async clickLinkToEnInProductsVideoConferencing(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsVideoConferencing));
  }

  async expectLinkToEnInProductsVideoConferencingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsVideoConferencing), timeoutMs, soft);
  }

  async clickLinkToEnInProductsHeadphones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsHeadphones));
  }

  async expectLinkToEnInProductsHeadphonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsHeadphones), timeoutMs, soft);
  }

  async clickLinkToEnInProductsEarphones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsEarphones));
  }

  async expectLinkToEnInProductsEarphonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsEarphones), timeoutMs, soft);
  }

  async clickLinkToEnInProductsInEarMonitoring(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsInEarMonitoring));
  }

  async expectLinkToEnInProductsInEarMonitoringVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsInEarMonitoring), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMixers(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsMixers));
  }

  async expectLinkToEnInProductsMixersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsMixers), timeoutMs, soft);
  }

  async clickLinkToEnInProductsAccessories(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsAccessories));
  }

  async expectLinkToEnInProductsAccessoriesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsAccessories), timeoutMs, soft);
  }

  async clickLinkToEnInProductsSoftware(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsSoftware));
  }

  async expectLinkToEnInProductsSoftwareVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsSoftware), timeoutMs, soft);
  }

  async clickLinkToEnInProductsLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsLink));
  }

  async expectLinkToEnInProductsLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsLink), timeoutMs, soft);
  }

  async clickAboutShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.aboutShure));
  }

  async doubleClickAboutShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.aboutShure));
  }

  async expectAboutShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.aboutShure), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUs(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUs));
  }

  async expectLinkToEnInAboutUsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUs), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsHistory(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsHistory));
  }

  async expectLinkToEnInAboutUsHistoryVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsHistory), timeoutMs, soft);
  }

  async clickLinkToEnInCareers(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInCareers));
  }

  async expectLinkToEnInCareersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInCareers), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsTheMixMatters(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async expectLinkToEnInAboutUsTheMixMattersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsSustainability(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSustainability));
  }

  async expectLinkToEnInAboutUsSustainabilityVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSustainability), timeoutMs, soft);
  }

  async clickLinkToEnInPartners(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInPartners));
  }

  async expectLinkToEnInPartnersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInPartners), timeoutMs, soft);
  }

  async clickChangeCookiePreferences(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.changeCookiePreferences));
  }

  async expectChangeCookiePreferencesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.changeCookiePreferences), timeoutMs, soft);
  }

  async clickLinkToEnInLegalCandidatePrivacyPolicy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs, soft);
  }

  async clickInsightsEvents(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.insightsEvents));
  }

  async doubleClickInsightsEvents(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.insightsEvents));
  }

  async expectInsightsEventsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.insightsEvents), timeoutMs, soft);
  }

  async clickLinkToEnInInsights(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInInsights));
  }

  async expectLinkToEnInInsightsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInInsights), timeoutMs, soft);
  }

  async clickLinkToEnInNewsroom(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInNewsroom));
  }

  async expectLinkToEnInNewsroomVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInNewsroom), timeoutMs, soft);
  }

  async clickLinkToEnInEvents(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInEvents));
  }

  async expectLinkToEnInEventsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInEvents), timeoutMs, soft);
  }

  async clickLinkToEnInLivestream(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInLivestream));
  }

  async expectLinkToEnInLivestreamVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInLivestream), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsSpectrum(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSpectrum));
  }

  async expectLinkToEnInAboutUsSpectrumVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSpectrum), timeoutMs, soft);
  }

  async clickSupportButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.supportButton));
  }

  async doubleClickSupportButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.supportButton));
  }

  async expectSupportButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.supportButton), timeoutMs, soft);
  }

  async clickLinkToEnInSupportServiceRepair(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportServiceRepair));
  }

  async expectLinkToEnInSupportServiceRepairVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportServiceRepair), timeoutMs, soft);
  }

  async clickLinkToEnInSearch(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSearch));
  }

  async expectLinkToEnInSearchVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSearch), timeoutMs, soft);
  }

  async clickLinkToEnInSupportTools(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportTools));
  }

  async expectLinkToEnInSupportToolsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportTools), timeoutMs, soft);
  }

  async clickLinkToEnInShureAcademy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInShureAcademy));
  }

  async expectLinkToEnInShureAcademyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInShureAcademy), timeoutMs, soft);
  }

  async clickLinkToEnInSupportDownloadsSoftwareFirmwareArchive(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs, soft);
  }

  async clickLinkToEnInSupportWarranty(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportWarranty));
  }

  async expectLinkToEnInSupportWarrantyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportWarranty), timeoutMs, soft);
  }

  async clickLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsSecurity(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSecurity));
  }

  async expectLinkToEnInAboutUsSecurityVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSecurity), timeoutMs, soft);
  }

  async clickLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs, soft);
  }

  async clickLinkToEnInSupport(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupport));
  }

  async expectLinkToEnInSupportVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupport), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwFacebookComShureinc(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async expectLinkToHttpsWwwFacebookComShureincVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs, soft);
  }

  async clickLinkToHttpsTwitterComShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsTwitterComShure));
  }

  async expectLinkToHttpsTwitterComShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsTwitterComShure), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwInstagramComShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwInstagramComShure));
  }

  async expectLinkToHttpsWwwInstagramComShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwInstagramComShure), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwLinkedinComCompanyShureIncorporated(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs, soft);
  }

  async clickLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwYoutubeComUserShureinc(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwTiktokComShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwTiktokComShure));
  }

  async expectLinkToHttpsWwwTiktokComShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwTiktokComShure), timeoutMs, soft);
  }

  async clickLinkToEnInLegalPrivacy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalPrivacy));
  }

  async expectLinkToEnInLegalPrivacyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalPrivacy), timeoutMs, soft);
  }

  async clickLinkToEnInLegalTermsAndConditionsOfWebsiteUse(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs, soft);
  }

  async clickLinkToEnInLegal(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegal));
  }

  async expectLinkToEnInLegalVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegal), timeoutMs, soft);
  }

  async clickLinkToEnInLegalImprint(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalImprint));
  }

  async expectLinkToEnInLegalImprintVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalImprint), timeoutMs, soft);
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
    await expectPageTitle(this.page, 'Video Conferencing - Shure India', timeoutMs);
  }


  async longPressSkipToContent(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.skipToContent));
  }

  async expectSkipToContentHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.skipToContent), expected, timeoutMs);
  }

  async expectSkipToContentContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.skipToContent), substring, timeoutMs);
  }

  async expectSkipToContentValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.skipToContent), value, timeoutMs);
  }

  async expectSkipToContentEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.skipToContent), count, timeoutMs);
  }

  async scrollSkipToContentIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.skipToContent));
  }

  async longPressIndia(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.india));
  }

  async expectIndiaHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.india), timeoutMs);
  }

  async expectIndiaText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.india), expected, timeoutMs);
  }

  async expectIndiaContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.india), substring, timeoutMs);
  }

  async expectIndiaValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.india), value, timeoutMs);
  }

  async expectIndiaEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.india), timeoutMs);
  }

  async expectIndiaDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.india), timeoutMs);
  }

  async expectIndiaChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.india), timeoutMs);
  }

  async expectIndiaUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.india), timeoutMs);
  }

  async expectIndiaFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.india), timeoutMs);
  }

  async expectIndiaCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.india), count, timeoutMs);
  }

  async scrollIndiaIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.india));
  }

  async doubleClickLinkToEnInPartnerLocator(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInPartnerLocator));
  }

  async longPressLinkToEnInPartnerLocator(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInPartnerLocator));
  }

  async expectLinkToEnInPartnerLocatorHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInPartnerLocator), expected, timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInPartnerLocator), substring, timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInPartnerLocator), value, timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInPartnerLocator), count, timeoutMs);
  }

  async scrollLinkToEnInPartnerLocatorIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInPartnerLocator));
  }

  async doubleClickLinkToHttpsCloudShureCom(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsCloudShureCom));
  }

  async longPressLinkToHttpsCloudShureCom(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsCloudShureCom));
  }

  async expectLinkToHttpsCloudShureComHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToHttpsCloudShureCom), expected, timeoutMs);
  }

  async expectLinkToHttpsCloudShureComContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToHttpsCloudShureCom), substring, timeoutMs);
  }

  async expectLinkToHttpsCloudShureComValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToHttpsCloudShureCom), value, timeoutMs);
  }

  async expectLinkToHttpsCloudShureComEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToHttpsCloudShureCom), count, timeoutMs);
  }

  async scrollLinkToHttpsCloudShureComIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsCloudShureCom));
  }

  async doubleClickLinkToEnIn(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnIn));
  }

  async longPressLinkToEnIn(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnIn));
  }

  async expectLinkToEnInHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnIn), expected, timeoutMs);
  }

  async expectLinkToEnInContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnIn), substring, timeoutMs);
  }

  async expectLinkToEnInValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnIn), value, timeoutMs);
  }

  async expectLinkToEnInEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnIn), count, timeoutMs);
  }

  async scrollLinkToEnInIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnIn));
  }

  async longPressProducts(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.products));
  }

  async expectProductsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.products), timeoutMs);
  }

  async expectProductsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.products), expected, timeoutMs);
  }

  async expectProductsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.products), substring, timeoutMs);
  }

  async expectProductsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.products), value, timeoutMs);
  }

  async expectProductsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.products), timeoutMs);
  }

  async expectProductsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.products), timeoutMs);
  }

  async expectProductsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.products), timeoutMs);
  }

  async expectProductsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.products), timeoutMs);
  }

  async expectProductsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.products), timeoutMs);
  }

  async expectProductsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.products), count, timeoutMs);
  }

  async scrollProductsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.products));
  }

  async longPressDiscover(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.discover));
  }

  async expectDiscoverHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.discover), timeoutMs);
  }

  async expectDiscoverText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.discover), expected, timeoutMs);
  }

  async expectDiscoverContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.discover), substring, timeoutMs);
  }

  async expectDiscoverValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.discover), value, timeoutMs);
  }

  async expectDiscoverEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.discover), timeoutMs);
  }

  async expectDiscoverDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.discover), timeoutMs);
  }

  async expectDiscoverChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.discover), timeoutMs);
  }

  async expectDiscoverUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.discover), timeoutMs);
  }

  async expectDiscoverFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.discover), timeoutMs);
  }

  async expectDiscoverCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.discover), count, timeoutMs);
  }

  async scrollDiscoverIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.discover));
  }

  async longPressSupport(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.support));
  }

  async expectSupportHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.support), timeoutMs);
  }

  async expectSupportText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.support), expected, timeoutMs);
  }

  async expectSupportContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.support), substring, timeoutMs);
  }

  async expectSupportValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.support), value, timeoutMs);
  }

  async expectSupportEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.support), timeoutMs);
  }

  async expectSupportDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.support), timeoutMs);
  }

  async expectSupportChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.support), timeoutMs);
  }

  async expectSupportUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.support), timeoutMs);
  }

  async expectSupportFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.support), timeoutMs);
  }

  async expectSupportCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.support), count, timeoutMs);
  }

  async scrollSupportIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.support));
  }

  async typeTextSearch(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, VideoConferencingPage.L.search), value);
  }

  async expectSearchHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.search), timeoutMs);
  }

  async expectSearchText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.search), expected, timeoutMs);
  }

  async expectSearchContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.search), substring, timeoutMs);
  }

  async expectSearchValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.search), value, timeoutMs);
  }

  async expectSearchEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.search), timeoutMs);
  }

  async expectSearchDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.search), timeoutMs);
  }

  async expectSearchChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.search), timeoutMs);
  }

  async expectSearchUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.search), timeoutMs);
  }

  async expectSearchFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.search), timeoutMs);
  }

  async expectSearchCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.search), count, timeoutMs);
  }

  async scrollSearchIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.search));
  }

  async doubleClickSearchIcon(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.searchIcon));
  }

  async longPressSearchIcon(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.searchIcon));
  }

  async expectSearchIconHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.searchIcon), expected, timeoutMs);
  }

  async expectSearchIconContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.searchIcon), substring, timeoutMs);
  }

  async expectSearchIconValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.searchIcon), value, timeoutMs);
  }

  async expectSearchIconEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.searchIcon), count, timeoutMs);
  }

  async scrollSearchIconIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.searchIcon));
  }

  async doubleClickLinkToEnInProducts(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProducts));
  }

  async longPressLinkToEnInProducts(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProducts));
  }

  async expectLinkToEnInProductsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInProducts), expected, timeoutMs);
  }

  async expectLinkToEnInProductsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInProducts), substring, timeoutMs);
  }

  async expectLinkToEnInProductsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInProducts), value, timeoutMs);
  }

  async expectLinkToEnInProductsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInProducts), count, timeoutMs);
  }

  async scrollLinkToEnInProductsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProducts));
  }

  async clickVideoConferencing(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.videoConferencing));
  }

  async doubleClickVideoConferencing(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.videoConferencing));
  }

  async longPressVideoConferencing(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.videoConferencing));
  }

  async expectVideoConferencingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.videoConferencing), timeoutMs);
  }

  async expectVideoConferencingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.videoConferencing), expected, timeoutMs);
  }

  async expectVideoConferencingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.videoConferencing), substring, timeoutMs);
  }

  async expectVideoConferencingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.videoConferencing), value, timeoutMs);
  }

  async expectVideoConferencingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.videoConferencing), timeoutMs);
  }

  async expectVideoConferencingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.videoConferencing), timeoutMs);
  }

  async expectVideoConferencingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.videoConferencing), timeoutMs);
  }

  async expectVideoConferencingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.videoConferencing), timeoutMs);
  }

  async expectVideoConferencingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.videoConferencing), timeoutMs);
  }

  async expectVideoConferencingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.videoConferencing), count, timeoutMs);
  }

  async scrollVideoConferencingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.videoConferencing));
  }

  async longPressFilters(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.filters));
  }

  async expectFiltersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.filters), timeoutMs);
  }

  async expectFiltersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.filters), expected, timeoutMs);
  }

  async expectFiltersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.filters), substring, timeoutMs);
  }

  async expectFiltersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.filters), value, timeoutMs);
  }

  async expectFiltersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.filters), timeoutMs);
  }

  async expectFiltersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.filters), timeoutMs);
  }

  async expectFiltersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.filters), timeoutMs);
  }

  async expectFiltersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.filters), timeoutMs);
  }

  async expectFiltersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.filters), timeoutMs);
  }

  async expectFiltersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.filters), count, timeoutMs);
  }

  async scrollFiltersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.filters));
  }

  async longPressOperatingSystem(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.operatingSystem));
  }

  async expectOperatingSystemHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.operatingSystem), timeoutMs);
  }

  async expectOperatingSystemText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.operatingSystem), expected, timeoutMs);
  }

  async expectOperatingSystemContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.operatingSystem), substring, timeoutMs);
  }

  async expectOperatingSystemValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.operatingSystem), value, timeoutMs);
  }

  async expectOperatingSystemEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.operatingSystem), timeoutMs);
  }

  async expectOperatingSystemDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.operatingSystem), timeoutMs);
  }

  async expectOperatingSystemChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.operatingSystem), timeoutMs);
  }

  async expectOperatingSystemUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.operatingSystem), timeoutMs);
  }

  async expectOperatingSystemFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.operatingSystem), timeoutMs);
  }

  async expectOperatingSystemCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.operatingSystem), count, timeoutMs);
  }

  async scrollOperatingSystemIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.operatingSystem));
  }

  async longPressUsageEnvironments(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.usageEnvironments));
  }

  async expectUsageEnvironmentsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.usageEnvironments), timeoutMs);
  }

  async expectUsageEnvironmentsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.usageEnvironments), expected, timeoutMs);
  }

  async expectUsageEnvironmentsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.usageEnvironments), substring, timeoutMs);
  }

  async expectUsageEnvironmentsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.usageEnvironments), value, timeoutMs);
  }

  async expectUsageEnvironmentsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.usageEnvironments), timeoutMs);
  }

  async expectUsageEnvironmentsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.usageEnvironments), timeoutMs);
  }

  async expectUsageEnvironmentsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.usageEnvironments), timeoutMs);
  }

  async expectUsageEnvironmentsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.usageEnvironments), timeoutMs);
  }

  async expectUsageEnvironmentsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.usageEnvironments), timeoutMs);
  }

  async expectUsageEnvironmentsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.usageEnvironments), count, timeoutMs);
  }

  async scrollUsageEnvironmentsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.usageEnvironments));
  }

  async longPressCertifications(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.certifications));
  }

  async expectCertificationsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.certifications), timeoutMs);
  }

  async expectCertificationsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.certifications), expected, timeoutMs);
  }

  async expectCertificationsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.certifications), substring, timeoutMs);
  }

  async expectCertificationsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.certifications), value, timeoutMs);
  }

  async expectCertificationsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.certifications), timeoutMs);
  }

  async expectCertificationsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.certifications), timeoutMs);
  }

  async expectCertificationsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.certifications), timeoutMs);
  }

  async expectCertificationsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.certifications), timeoutMs);
  }

  async expectCertificationsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.certifications), timeoutMs);
  }

  async expectCertificationsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.certifications), count, timeoutMs);
  }

  async scrollCertificationsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.certifications));
  }

  async expectSortbyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.sortby), timeoutMs);
  }

  async expectSortbyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.sortby), expected, timeoutMs);
  }

  async expectSortbyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.sortby), substring, timeoutMs);
  }

  async expectSortbyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.sortby), value, timeoutMs);
  }

  async expectSortbyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.sortby), timeoutMs);
  }

  async expectSortbyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.sortby), timeoutMs);
  }

  async expectSortbyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.sortby), timeoutMs);
  }

  async expectSortbyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.sortby), timeoutMs);
  }

  async expectSortbyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.sortby), timeoutMs);
  }

  async expectSortbyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.sortby), count, timeoutMs);
  }

  async scrollSortbyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.sortby));
  }

  async expectPageSizeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.pageSize), timeoutMs);
  }

  async expectPageSizeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.pageSize), expected, timeoutMs);
  }

  async expectPageSizeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.pageSize), substring, timeoutMs);
  }

  async expectPageSizeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.pageSize), value, timeoutMs);
  }

  async expectPageSizeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.pageSize), timeoutMs);
  }

  async expectPageSizeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.pageSize), timeoutMs);
  }

  async expectPageSizeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.pageSize), timeoutMs);
  }

  async expectPageSizeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.pageSize), timeoutMs);
  }

  async expectPageSizeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.pageSize), timeoutMs);
  }

  async expectPageSizeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.pageSize), count, timeoutMs);
  }

  async scrollPageSizeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.pageSize));
  }

  async doubleClickIntelliMixBarProKit(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.intelliMixBarProKit));
  }

  async longPressIntelliMixBarProKit(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.intelliMixBarProKit));
  }

  async expectIntelliMixBarProKitHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.intelliMixBarProKit), timeoutMs);
  }

  async expectIntelliMixBarProKitText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.intelliMixBarProKit), expected, timeoutMs);
  }

  async expectIntelliMixBarProKitContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.intelliMixBarProKit), substring, timeoutMs);
  }

  async expectIntelliMixBarProKitValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.intelliMixBarProKit), value, timeoutMs);
  }

  async expectIntelliMixBarProKitEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.intelliMixBarProKit), timeoutMs);
  }

  async expectIntelliMixBarProKitDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.intelliMixBarProKit), timeoutMs);
  }

  async expectIntelliMixBarProKitChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.intelliMixBarProKit), timeoutMs);
  }

  async expectIntelliMixBarProKitUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.intelliMixBarProKit), timeoutMs);
  }

  async expectIntelliMixBarProKitFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.intelliMixBarProKit), timeoutMs);
  }

  async expectIntelliMixBarProKitCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.intelliMixBarProKit), count, timeoutMs);
  }

  async scrollIntelliMixBarProKitIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.intelliMixBarProKit));
  }

  async longPressProductColorButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.productColorButton));
  }

  async expectProductColorButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.productColorButton), timeoutMs);
  }

  async expectProductColorButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.productColorButton), expected, timeoutMs);
  }

  async expectProductColorButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.productColorButton), substring, timeoutMs);
  }

  async expectProductColorButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.productColorButton), value, timeoutMs);
  }

  async expectProductColorButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.productColorButton), timeoutMs);
  }

  async expectProductColorButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.productColorButton), timeoutMs);
  }

  async expectProductColorButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.productColorButton), timeoutMs);
  }

  async expectProductColorButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.productColorButton), timeoutMs);
  }

  async expectProductColorButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.productColorButton), timeoutMs);
  }

  async expectProductColorButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.productColorButton), count, timeoutMs);
  }

  async scrollProductColorButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.productColorButton));
  }

  async longPressProductColorButtonButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.productColorButtonButton));
  }

  async expectProductColorButtonButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.productColorButtonButton), timeoutMs);
  }

  async expectProductColorButtonButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.productColorButtonButton), expected, timeoutMs);
  }

  async expectProductColorButtonButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.productColorButtonButton), substring, timeoutMs);
  }

  async expectProductColorButtonButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.productColorButtonButton), value, timeoutMs);
  }

  async expectProductColorButtonButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.productColorButtonButton), timeoutMs);
  }

  async expectProductColorButtonButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.productColorButtonButton), timeoutMs);
  }

  async expectProductColorButtonButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.productColorButtonButton), timeoutMs);
  }

  async expectProductColorButtonButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.productColorButtonButton), timeoutMs);
  }

  async expectProductColorButtonButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.productColorButtonButton), timeoutMs);
  }

  async expectProductColorButtonButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.productColorButtonButton), count, timeoutMs);
  }

  async scrollProductColorButtonButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.productColorButtonButton));
  }

  async doubleClickIntelliMixRoomKitsComplete(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.intelliMixRoomKitsComplete));
  }

  async longPressIntelliMixRoomKitsComplete(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.intelliMixRoomKitsComplete));
  }

  async expectIntelliMixRoomKitsCompleteHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.intelliMixRoomKitsComplete), timeoutMs);
  }

  async expectIntelliMixRoomKitsCompleteText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.intelliMixRoomKitsComplete), expected, timeoutMs);
  }

  async expectIntelliMixRoomKitsCompleteContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.intelliMixRoomKitsComplete), substring, timeoutMs);
  }

  async expectIntelliMixRoomKitsCompleteValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.intelliMixRoomKitsComplete), value, timeoutMs);
  }

  async expectIntelliMixRoomKitsCompleteEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.intelliMixRoomKitsComplete), timeoutMs);
  }

  async expectIntelliMixRoomKitsCompleteDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.intelliMixRoomKitsComplete), timeoutMs);
  }

  async expectIntelliMixRoomKitsCompleteChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.intelliMixRoomKitsComplete), timeoutMs);
  }

  async expectIntelliMixRoomKitsCompleteUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.intelliMixRoomKitsComplete), timeoutMs);
  }

  async expectIntelliMixRoomKitsCompleteFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.intelliMixRoomKitsComplete), timeoutMs);
  }

  async expectIntelliMixRoomKitsCompleteCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.intelliMixRoomKitsComplete), count, timeoutMs);
  }

  async scrollIntelliMixRoomKitsCompleteIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.intelliMixRoomKitsComplete));
  }

  async doubleClickIntelliMixFoundationSystemCollaboration(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.intelliMixFoundationSystemCollaboration));
  }

  async longPressIntelliMixFoundationSystemCollaboration(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.intelliMixFoundationSystemCollaboration));
  }

  async expectIntelliMixFoundationSystemCollaborationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.intelliMixFoundationSystemCollaboration), timeoutMs);
  }

  async expectIntelliMixFoundationSystemCollaborationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.intelliMixFoundationSystemCollaboration), expected, timeoutMs);
  }

  async expectIntelliMixFoundationSystemCollaborationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.intelliMixFoundationSystemCollaboration), substring, timeoutMs);
  }

  async expectIntelliMixFoundationSystemCollaborationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.intelliMixFoundationSystemCollaboration), value, timeoutMs);
  }

  async expectIntelliMixFoundationSystemCollaborationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.intelliMixFoundationSystemCollaboration), timeoutMs);
  }

  async expectIntelliMixFoundationSystemCollaborationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.intelliMixFoundationSystemCollaboration), timeoutMs);
  }

  async expectIntelliMixFoundationSystemCollaborationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.intelliMixFoundationSystemCollaboration), timeoutMs);
  }

  async expectIntelliMixFoundationSystemCollaborationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.intelliMixFoundationSystemCollaboration), timeoutMs);
  }

  async expectIntelliMixFoundationSystemCollaborationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.intelliMixFoundationSystemCollaboration), timeoutMs);
  }

  async expectIntelliMixFoundationSystemCollaborationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.intelliMixFoundationSystemCollaboration), count, timeoutMs);
  }

  async scrollIntelliMixFoundationSystemCollaborationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.intelliMixFoundationSystemCollaboration));
  }

  async clickAudioSystemsComponents(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.audioSystemsComponents));
  }

  async doubleClickAudioSystemsComponents(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.audioSystemsComponents));
  }

  async longPressAudioSystemsComponents(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.audioSystemsComponents));
  }

  async expectAudioSystemsComponentsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.audioSystemsComponents), timeoutMs);
  }

  async expectAudioSystemsComponentsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.audioSystemsComponents), expected, timeoutMs);
  }

  async expectAudioSystemsComponentsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.audioSystemsComponents), substring, timeoutMs);
  }

  async expectAudioSystemsComponentsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.audioSystemsComponents), value, timeoutMs);
  }

  async expectAudioSystemsComponentsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.audioSystemsComponents), timeoutMs);
  }

  async expectAudioSystemsComponentsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.audioSystemsComponents), timeoutMs);
  }

  async expectAudioSystemsComponentsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.audioSystemsComponents), timeoutMs);
  }

  async expectAudioSystemsComponentsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.audioSystemsComponents), timeoutMs);
  }

  async expectAudioSystemsComponentsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.audioSystemsComponents), timeoutMs);
  }

  async expectAudioSystemsComponentsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.audioSystemsComponents), count, timeoutMs);
  }

  async scrollAudioSystemsComponentsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.audioSystemsComponents));
  }

  async longPressMicrophones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.microphones));
  }

  async expectMicrophonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.microphones), timeoutMs);
  }

  async expectMicrophonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.microphones), expected, timeoutMs);
  }

  async expectMicrophonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.microphones), substring, timeoutMs);
  }

  async expectMicrophonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.microphones), value, timeoutMs);
  }

  async expectMicrophonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.microphones), timeoutMs);
  }

  async expectMicrophonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.microphones), timeoutMs);
  }

  async expectMicrophonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.microphones), timeoutMs);
  }

  async expectMicrophonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.microphones), timeoutMs);
  }

  async expectMicrophonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.microphones), timeoutMs);
  }

  async expectMicrophonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.microphones), count, timeoutMs);
  }

  async scrollMicrophonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.microphones));
  }

  async longPressWirelessSystems(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.wirelessSystems));
  }

  async expectWirelessSystemsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.wirelessSystems), timeoutMs);
  }

  async expectWirelessSystemsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.wirelessSystems), expected, timeoutMs);
  }

  async expectWirelessSystemsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.wirelessSystems), substring, timeoutMs);
  }

  async expectWirelessSystemsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.wirelessSystems), value, timeoutMs);
  }

  async expectWirelessSystemsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.wirelessSystems), timeoutMs);
  }

  async expectWirelessSystemsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.wirelessSystems), timeoutMs);
  }

  async expectWirelessSystemsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.wirelessSystems), timeoutMs);
  }

  async expectWirelessSystemsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.wirelessSystems), timeoutMs);
  }

  async expectWirelessSystemsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.wirelessSystems), timeoutMs);
  }

  async expectWirelessSystemsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.wirelessSystems), count, timeoutMs);
  }

  async scrollWirelessSystemsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.wirelessSystems));
  }

  async longPressDspInterfaces(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.dspInterfaces));
  }

  async expectDspInterfacesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.dspInterfaces), timeoutMs);
  }

  async expectDspInterfacesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.dspInterfaces), expected, timeoutMs);
  }

  async expectDspInterfacesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.dspInterfaces), substring, timeoutMs);
  }

  async expectDspInterfacesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.dspInterfaces), value, timeoutMs);
  }

  async expectDspInterfacesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.dspInterfaces), timeoutMs);
  }

  async expectDspInterfacesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.dspInterfaces), timeoutMs);
  }

  async expectDspInterfacesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.dspInterfaces), timeoutMs);
  }

  async expectDspInterfacesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.dspInterfaces), timeoutMs);
  }

  async expectDspInterfacesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.dspInterfaces), timeoutMs);
  }

  async expectDspInterfacesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.dspInterfaces), count, timeoutMs);
  }

  async scrollDspInterfacesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.dspInterfaces));
  }

  async longPressLoudspeakers(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.loudspeakers));
  }

  async expectLoudspeakersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.loudspeakers), timeoutMs);
  }

  async expectLoudspeakersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.loudspeakers), expected, timeoutMs);
  }

  async expectLoudspeakersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.loudspeakers), substring, timeoutMs);
  }

  async expectLoudspeakersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.loudspeakers), value, timeoutMs);
  }

  async expectLoudspeakersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.loudspeakers), timeoutMs);
  }

  async expectLoudspeakersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.loudspeakers), timeoutMs);
  }

  async expectLoudspeakersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.loudspeakers), timeoutMs);
  }

  async expectLoudspeakersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.loudspeakers), timeoutMs);
  }

  async expectLoudspeakersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.loudspeakers), timeoutMs);
  }

  async expectLoudspeakersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.loudspeakers), count, timeoutMs);
  }

  async scrollLoudspeakersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.loudspeakers));
  }

  async longPressSoftware(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.software));
  }

  async expectSoftwareHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.software), timeoutMs);
  }

  async expectSoftwareText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.software), expected, timeoutMs);
  }

  async expectSoftwareContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.software), substring, timeoutMs);
  }

  async expectSoftwareValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.software), value, timeoutMs);
  }

  async expectSoftwareEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.software), timeoutMs);
  }

  async expectSoftwareDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.software), timeoutMs);
  }

  async expectSoftwareChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.software), timeoutMs);
  }

  async expectSoftwareUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.software), timeoutMs);
  }

  async expectSoftwareFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.software), timeoutMs);
  }

  async expectSoftwareCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.software), count, timeoutMs);
  }

  async scrollSoftwareIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.software));
  }

  async doubleClickNewMXA320TableArray(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.newMXA320TableArray));
  }

  async longPressNewMXA320TableArray(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.newMXA320TableArray));
  }

  async expectNewMXA320TableArrayHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.newMXA320TableArray), timeoutMs);
  }

  async expectNewMXA320TableArrayText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.newMXA320TableArray), expected, timeoutMs);
  }

  async expectNewMXA320TableArrayContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.newMXA320TableArray), substring, timeoutMs);
  }

  async expectNewMXA320TableArrayValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.newMXA320TableArray), value, timeoutMs);
  }

  async expectNewMXA320TableArrayEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.newMXA320TableArray), timeoutMs);
  }

  async expectNewMXA320TableArrayDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.newMXA320TableArray), timeoutMs);
  }

  async expectNewMXA320TableArrayChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.newMXA320TableArray), timeoutMs);
  }

  async expectNewMXA320TableArrayUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.newMXA320TableArray), timeoutMs);
  }

  async expectNewMXA320TableArrayFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.newMXA320TableArray), timeoutMs);
  }

  async expectNewMXA320TableArrayCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.newMXA320TableArray), count, timeoutMs);
  }

  async scrollNewMXA320TableArrayIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.newMXA320TableArray));
  }

  async longPressProductColorButtonProductColorButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.productColorButtonProductColorButton));
  }

  async expectProductColorButtonProductColorButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.productColorButtonProductColorButton), timeoutMs);
  }

  async expectProductColorButtonProductColorButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.productColorButtonProductColorButton), expected, timeoutMs);
  }

  async expectProductColorButtonProductColorButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.productColorButtonProductColorButton), substring, timeoutMs);
  }

  async expectProductColorButtonProductColorButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.productColorButtonProductColorButton), value, timeoutMs);
  }

  async expectProductColorButtonProductColorButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.productColorButtonProductColorButton), timeoutMs);
  }

  async expectProductColorButtonProductColorButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.productColorButtonProductColorButton), timeoutMs);
  }

  async expectProductColorButtonProductColorButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.productColorButtonProductColorButton), timeoutMs);
  }

  async expectProductColorButtonProductColorButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.productColorButtonProductColorButton), timeoutMs);
  }

  async expectProductColorButtonProductColorButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.productColorButtonProductColorButton), timeoutMs);
  }

  async expectProductColorButtonProductColorButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.productColorButtonProductColorButton), count, timeoutMs);
  }

  async scrollProductColorButtonProductColorButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.productColorButtonProductColorButton));
  }

  async doubleClickMXA902CeilingArrayMicrophone(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.mXA902CeilingArrayMicrophone));
  }

  async longPressMXA902CeilingArrayMicrophone(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.mXA902CeilingArrayMicrophone));
  }

  async expectMXA902CeilingArrayMicrophoneHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.mXA902CeilingArrayMicrophone), timeoutMs);
  }

  async expectMXA902CeilingArrayMicrophoneText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.mXA902CeilingArrayMicrophone), expected, timeoutMs);
  }

  async expectMXA902CeilingArrayMicrophoneContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.mXA902CeilingArrayMicrophone), substring, timeoutMs);
  }

  async expectMXA902CeilingArrayMicrophoneValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.mXA902CeilingArrayMicrophone), value, timeoutMs);
  }

  async expectMXA902CeilingArrayMicrophoneEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.mXA902CeilingArrayMicrophone), timeoutMs);
  }

  async expectMXA902CeilingArrayMicrophoneDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.mXA902CeilingArrayMicrophone), timeoutMs);
  }

  async expectMXA902CeilingArrayMicrophoneChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.mXA902CeilingArrayMicrophone), timeoutMs);
  }

  async expectMXA902CeilingArrayMicrophoneUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.mXA902CeilingArrayMicrophone), timeoutMs);
  }

  async expectMXA902CeilingArrayMicrophoneFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.mXA902CeilingArrayMicrophone), timeoutMs);
  }

  async expectMXA902CeilingArrayMicrophoneCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.mXA902CeilingArrayMicrophone), count, timeoutMs);
  }

  async scrollMXA902CeilingArrayMicrophoneIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.mXA902CeilingArrayMicrophone));
  }

  async doubleClickNewMXA901CeilingArray(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.newMXA901CeilingArray));
  }

  async longPressNewMXA901CeilingArray(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.newMXA901CeilingArray));
  }

  async expectNewMXA901CeilingArrayHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.newMXA901CeilingArray), timeoutMs);
  }

  async expectNewMXA901CeilingArrayText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.newMXA901CeilingArray), expected, timeoutMs);
  }

  async expectNewMXA901CeilingArrayContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.newMXA901CeilingArray), substring, timeoutMs);
  }

  async expectNewMXA901CeilingArrayValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.newMXA901CeilingArray), value, timeoutMs);
  }

  async expectNewMXA901CeilingArrayEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.newMXA901CeilingArray), timeoutMs);
  }

  async expectNewMXA901CeilingArrayDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.newMXA901CeilingArray), timeoutMs);
  }

  async expectNewMXA901CeilingArrayChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.newMXA901CeilingArray), timeoutMs);
  }

  async expectNewMXA901CeilingArrayUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.newMXA901CeilingArray), timeoutMs);
  }

  async expectNewMXA901CeilingArrayFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.newMXA901CeilingArray), timeoutMs);
  }

  async expectNewMXA901CeilingArrayCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.newMXA901CeilingArray), count, timeoutMs);
  }

  async scrollNewMXA901CeilingArrayIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.newMXA901CeilingArray));
  }

  async doubleClickMXA710MXA710LinearArray(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.mXA710MXA710LinearArray));
  }

  async longPressMXA710MXA710LinearArray(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.mXA710MXA710LinearArray));
  }

  async expectMXA710MXA710LinearArrayHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.mXA710MXA710LinearArray), timeoutMs);
  }

  async expectMXA710MXA710LinearArrayText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.mXA710MXA710LinearArray), expected, timeoutMs);
  }

  async expectMXA710MXA710LinearArrayContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.mXA710MXA710LinearArray), substring, timeoutMs);
  }

  async expectMXA710MXA710LinearArrayValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.mXA710MXA710LinearArray), value, timeoutMs);
  }

  async expectMXA710MXA710LinearArrayEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.mXA710MXA710LinearArray), timeoutMs);
  }

  async expectMXA710MXA710LinearArrayDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.mXA710MXA710LinearArray), timeoutMs);
  }

  async expectMXA710MXA710LinearArrayChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.mXA710MXA710LinearArray), timeoutMs);
  }

  async expectMXA710MXA710LinearArrayUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.mXA710MXA710LinearArray), timeoutMs);
  }

  async expectMXA710MXA710LinearArrayFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.mXA710MXA710LinearArray), timeoutMs);
  }

  async expectMXA710MXA710LinearArrayCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.mXA710MXA710LinearArray), count, timeoutMs);
  }

  async scrollMXA710MXA710LinearArrayIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.mXA710MXA710LinearArray));
  }

  async clickManagementSupport(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.managementSupport));
  }

  async doubleClickManagementSupport(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.managementSupport));
  }

  async longPressManagementSupport(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.managementSupport));
  }

  async expectManagementSupportHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.managementSupport), timeoutMs);
  }

  async expectManagementSupportText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.managementSupport), expected, timeoutMs);
  }

  async expectManagementSupportContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.managementSupport), substring, timeoutMs);
  }

  async expectManagementSupportValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.managementSupport), value, timeoutMs);
  }

  async expectManagementSupportEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.managementSupport), timeoutMs);
  }

  async expectManagementSupportDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.managementSupport), timeoutMs);
  }

  async expectManagementSupportChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.managementSupport), timeoutMs);
  }

  async expectManagementSupportUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.managementSupport), timeoutMs);
  }

  async expectManagementSupportFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.managementSupport), timeoutMs);
  }

  async expectManagementSupportCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.managementSupport), count, timeoutMs);
  }

  async scrollManagementSupportIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.managementSupport));
  }

  async doubleClickLinkToEnInSupportShurecloud(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportShurecloud));
  }

  async longPressLinkToEnInSupportShurecloud(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportShurecloud));
  }

  async expectLinkToEnInSupportShurecloudHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportShurecloud), timeoutMs);
  }

  async expectLinkToEnInSupportShurecloudText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportShurecloud), expected, timeoutMs);
  }

  async expectLinkToEnInSupportShurecloudContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportShurecloud), substring, timeoutMs);
  }

  async expectLinkToEnInSupportShurecloudValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportShurecloud), value, timeoutMs);
  }

  async expectLinkToEnInSupportShurecloudEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportShurecloud), timeoutMs);
  }

  async expectLinkToEnInSupportShurecloudDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportShurecloud), timeoutMs);
  }

  async expectLinkToEnInSupportShurecloudChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportShurecloud), timeoutMs);
  }

  async expectLinkToEnInSupportShurecloudUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportShurecloud), timeoutMs);
  }

  async expectLinkToEnInSupportShurecloudFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportShurecloud), timeoutMs);
  }

  async expectLinkToEnInSupportShurecloudCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportShurecloud), count, timeoutMs);
  }

  async scrollLinkToEnInSupportShurecloudIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportShurecloud));
  }

  async doubleClickLinkToEnInSupportWarrantyExtendedWarranty(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportWarrantyExtendedWarranty));
  }

  async longPressLinkToEnInSupportWarrantyExtendedWarranty(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportWarrantyExtendedWarranty));
  }

  async expectLinkToEnInSupportWarrantyExtendedWarrantyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportWarrantyExtendedWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyExtendedWarrantyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportWarrantyExtendedWarranty), expected, timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyExtendedWarrantyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportWarrantyExtendedWarranty), substring, timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyExtendedWarrantyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportWarrantyExtendedWarranty), value, timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyExtendedWarrantyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportWarrantyExtendedWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyExtendedWarrantyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportWarrantyExtendedWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyExtendedWarrantyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportWarrantyExtendedWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyExtendedWarrantyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportWarrantyExtendedWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyExtendedWarrantyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportWarrantyExtendedWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyExtendedWarrantyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportWarrantyExtendedWarranty), count, timeoutMs);
  }

  async scrollLinkToEnInSupportWarrantyExtendedWarrantyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportWarrantyExtendedWarranty));
  }

  async clickExploreShureSCollaborationAnd(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.exploreShureSCollaborationAnd));
  }

  async doubleClickExploreShureSCollaborationAnd(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.exploreShureSCollaborationAnd));
  }

  async longPressExploreShureSCollaborationAnd(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.exploreShureSCollaborationAnd));
  }

  async expectExploreShureSCollaborationAndHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.exploreShureSCollaborationAnd), timeoutMs);
  }

  async expectExploreShureSCollaborationAndText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.exploreShureSCollaborationAnd), expected, timeoutMs);
  }

  async expectExploreShureSCollaborationAndContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.exploreShureSCollaborationAnd), substring, timeoutMs);
  }

  async expectExploreShureSCollaborationAndValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.exploreShureSCollaborationAnd), value, timeoutMs);
  }

  async expectExploreShureSCollaborationAndEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.exploreShureSCollaborationAnd), timeoutMs);
  }

  async expectExploreShureSCollaborationAndDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.exploreShureSCollaborationAnd), timeoutMs);
  }

  async expectExploreShureSCollaborationAndChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.exploreShureSCollaborationAnd), timeoutMs);
  }

  async expectExploreShureSCollaborationAndUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.exploreShureSCollaborationAnd), timeoutMs);
  }

  async expectExploreShureSCollaborationAndFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.exploreShureSCollaborationAnd), timeoutMs);
  }

  async expectExploreShureSCollaborationAndCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.exploreShureSCollaborationAnd), count, timeoutMs);
  }

  async scrollExploreShureSCollaborationAndIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.exploreShureSCollaborationAnd));
  }

  async doubleClickLinkToEnInSolutionsIntellimixIntelliMixVideoConferencing(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsIntellimixIntelliMixVideoConferencing));
  }

  async longPressLinkToEnInSolutionsIntellimixIntelliMixVideoConferencing(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsIntellimixIntelliMixVideoConferencing));
  }

  async expectLinkToEnInSolutionsIntellimixIntelliMixVideoConferencingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsIntellimixIntelliMixVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInSolutionsIntellimixIntelliMixVideoConferencingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsIntellimixIntelliMixVideoConferencing), expected, timeoutMs);
  }

  async expectLinkToEnInSolutionsIntellimixIntelliMixVideoConferencingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsIntellimixIntelliMixVideoConferencing), substring, timeoutMs);
  }

  async expectLinkToEnInSolutionsIntellimixIntelliMixVideoConferencingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsIntellimixIntelliMixVideoConferencing), value, timeoutMs);
  }

  async expectLinkToEnInSolutionsIntellimixIntelliMixVideoConferencingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsIntellimixIntelliMixVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInSolutionsIntellimixIntelliMixVideoConferencingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsIntellimixIntelliMixVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInSolutionsIntellimixIntelliMixVideoConferencingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsIntellimixIntelliMixVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInSolutionsIntellimixIntelliMixVideoConferencingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsIntellimixIntelliMixVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInSolutionsIntellimixIntelliMixVideoConferencingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsIntellimixIntelliMixVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInSolutionsIntellimixIntelliMixVideoConferencingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsIntellimixIntelliMixVideoConferencing), count, timeoutMs);
  }

  async scrollLinkToEnInSolutionsIntellimixIntelliMixVideoConferencingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsIntellimixIntelliMixVideoConferencing));
  }

  async doubleClickImxbpkIMXRK50GreenWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.imxbpkIMXRK50GreenWebp));
  }

  async longPressImxbpkIMXRK50GreenWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.imxbpkIMXRK50GreenWebp));
  }

  async expectImxbpkIMXRK50GreenWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.imxbpkIMXRK50GreenWebp), timeoutMs);
  }

  async expectImxbpkIMXRK50GreenWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.imxbpkIMXRK50GreenWebp), expected, timeoutMs);
  }

  async expectImxbpkIMXRK50GreenWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.imxbpkIMXRK50GreenWebp), substring, timeoutMs);
  }

  async expectImxbpkIMXRK50GreenWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.imxbpkIMXRK50GreenWebp), value, timeoutMs);
  }

  async expectImxbpkIMXRK50GreenWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.imxbpkIMXRK50GreenWebp), timeoutMs);
  }

  async expectImxbpkIMXRK50GreenWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.imxbpkIMXRK50GreenWebp), timeoutMs);
  }

  async expectImxbpkIMXRK50GreenWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.imxbpkIMXRK50GreenWebp), timeoutMs);
  }

  async expectImxbpkIMXRK50GreenWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.imxbpkIMXRK50GreenWebp), timeoutMs);
  }

  async expectImxbpkIMXRK50GreenWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.imxbpkIMXRK50GreenWebp), timeoutMs);
  }

  async expectImxbpkIMXRK50GreenWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.imxbpkIMXRK50GreenWebp), count, timeoutMs);
  }

  async scrollImxbpkIMXRK50GreenWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.imxbpkIMXRK50GreenWebp));
  }

  async clickIntelliMixVideoConferencingSystems(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.intelliMixVideoConferencingSystems));
  }

  async doubleClickIntelliMixVideoConferencingSystems(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.intelliMixVideoConferencingSystems));
  }

  async longPressIntelliMixVideoConferencingSystems(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.intelliMixVideoConferencingSystems));
  }

  async expectIntelliMixVideoConferencingSystemsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.intelliMixVideoConferencingSystems), timeoutMs);
  }

  async expectIntelliMixVideoConferencingSystemsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.intelliMixVideoConferencingSystems), expected, timeoutMs);
  }

  async expectIntelliMixVideoConferencingSystemsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.intelliMixVideoConferencingSystems), substring, timeoutMs);
  }

  async expectIntelliMixVideoConferencingSystemsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.intelliMixVideoConferencingSystems), value, timeoutMs);
  }

  async expectIntelliMixVideoConferencingSystemsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.intelliMixVideoConferencingSystems), timeoutMs);
  }

  async expectIntelliMixVideoConferencingSystemsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.intelliMixVideoConferencingSystems), timeoutMs);
  }

  async expectIntelliMixVideoConferencingSystemsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.intelliMixVideoConferencingSystems), timeoutMs);
  }

  async expectIntelliMixVideoConferencingSystemsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.intelliMixVideoConferencingSystems), timeoutMs);
  }

  async expectIntelliMixVideoConferencingSystemsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.intelliMixVideoConferencingSystems), timeoutMs);
  }

  async expectIntelliMixVideoConferencingSystemsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.intelliMixVideoConferencingSystems), count, timeoutMs);
  }

  async scrollIntelliMixVideoConferencingSystemsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.intelliMixVideoConferencingSystems));
  }

  async doubleClickLinkToEnInSolutionsMicroflexEcosystemMicroflexAudioEcosystem(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsMicroflexEcosystemMicroflexAudioEcosystem));
  }

  async longPressLinkToEnInSolutionsMicroflexEcosystemMicroflexAudioEcosystem(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsMicroflexEcosystemMicroflexAudioEcosystem));
  }

  async expectLinkToEnInSolutionsMicroflexEcosystemMicroflexAudioEcosystemHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsMicroflexEcosystemMicroflexAudioEcosystem), timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexEcosystemMicroflexAudioEcosystemText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsMicroflexEcosystemMicroflexAudioEcosystem), expected, timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexEcosystemMicroflexAudioEcosystemContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsMicroflexEcosystemMicroflexAudioEcosystem), substring, timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexEcosystemMicroflexAudioEcosystemValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsMicroflexEcosystemMicroflexAudioEcosystem), value, timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexEcosystemMicroflexAudioEcosystemEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsMicroflexEcosystemMicroflexAudioEcosystem), timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexEcosystemMicroflexAudioEcosystemDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsMicroflexEcosystemMicroflexAudioEcosystem), timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexEcosystemMicroflexAudioEcosystemChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsMicroflexEcosystemMicroflexAudioEcosystem), timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexEcosystemMicroflexAudioEcosystemUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsMicroflexEcosystemMicroflexAudioEcosystem), timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexEcosystemMicroflexAudioEcosystemFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsMicroflexEcosystemMicroflexAudioEcosystem), timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexEcosystemMicroflexAudioEcosystemCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsMicroflexEcosystemMicroflexAudioEcosystem), count, timeoutMs);
  }

  async scrollLinkToEnInSolutionsMicroflexEcosystemMicroflexAudioEcosystemIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsMicroflexEcosystemMicroflexAudioEcosystem));
  }

  async doubleClickIMXF5MxaMxwNeXtMxpStill04BgWhiteWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.iMXF5MxaMxwNeXtMxpStill04BgWhiteWebp));
  }

  async longPressIMXF5MxaMxwNeXtMxpStill04BgWhiteWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.iMXF5MxaMxwNeXtMxpStill04BgWhiteWebp));
  }

  async expectIMXF5MxaMxwNeXtMxpStill04BgWhiteWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.iMXF5MxaMxwNeXtMxpStill04BgWhiteWebp), timeoutMs);
  }

  async expectIMXF5MxaMxwNeXtMxpStill04BgWhiteWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.iMXF5MxaMxwNeXtMxpStill04BgWhiteWebp), expected, timeoutMs);
  }

  async expectIMXF5MxaMxwNeXtMxpStill04BgWhiteWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.iMXF5MxaMxwNeXtMxpStill04BgWhiteWebp), substring, timeoutMs);
  }

  async expectIMXF5MxaMxwNeXtMxpStill04BgWhiteWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.iMXF5MxaMxwNeXtMxpStill04BgWhiteWebp), value, timeoutMs);
  }

  async expectIMXF5MxaMxwNeXtMxpStill04BgWhiteWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.iMXF5MxaMxwNeXtMxpStill04BgWhiteWebp), timeoutMs);
  }

  async expectIMXF5MxaMxwNeXtMxpStill04BgWhiteWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.iMXF5MxaMxwNeXtMxpStill04BgWhiteWebp), timeoutMs);
  }

  async expectIMXF5MxaMxwNeXtMxpStill04BgWhiteWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.iMXF5MxaMxwNeXtMxpStill04BgWhiteWebp), timeoutMs);
  }

  async expectIMXF5MxaMxwNeXtMxpStill04BgWhiteWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.iMXF5MxaMxwNeXtMxpStill04BgWhiteWebp), timeoutMs);
  }

  async expectIMXF5MxaMxwNeXtMxpStill04BgWhiteWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.iMXF5MxaMxwNeXtMxpStill04BgWhiteWebp), timeoutMs);
  }

  async expectIMXF5MxaMxwNeXtMxpStill04BgWhiteWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.iMXF5MxaMxwNeXtMxpStill04BgWhiteWebp), count, timeoutMs);
  }

  async scrollIMXF5MxaMxwNeXtMxpStill04BgWhiteWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.iMXF5MxaMxwNeXtMxpStill04BgWhiteWebp));
  }

  async clickMicroflexAudioEcosystem(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.microflexAudioEcosystem));
  }

  async doubleClickMicroflexAudioEcosystem(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.microflexAudioEcosystem));
  }

  async longPressMicroflexAudioEcosystem(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.microflexAudioEcosystem));
  }

  async expectMicroflexAudioEcosystemHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.microflexAudioEcosystem), timeoutMs);
  }

  async expectMicroflexAudioEcosystemText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.microflexAudioEcosystem), expected, timeoutMs);
  }

  async expectMicroflexAudioEcosystemContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.microflexAudioEcosystem), substring, timeoutMs);
  }

  async expectMicroflexAudioEcosystemValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.microflexAudioEcosystem), value, timeoutMs);
  }

  async expectMicroflexAudioEcosystemEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.microflexAudioEcosystem), timeoutMs);
  }

  async expectMicroflexAudioEcosystemDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.microflexAudioEcosystem), timeoutMs);
  }

  async expectMicroflexAudioEcosystemChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.microflexAudioEcosystem), timeoutMs);
  }

  async expectMicroflexAudioEcosystemUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.microflexAudioEcosystem), timeoutMs);
  }

  async expectMicroflexAudioEcosystemFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.microflexAudioEcosystem), timeoutMs);
  }

  async expectMicroflexAudioEcosystemCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.microflexAudioEcosystem), count, timeoutMs);
  }

  async scrollMicroflexAudioEcosystemIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.microflexAudioEcosystem));
  }

  async doubleClickLinkToEnInSolutionsMicroflexAdvanceMicroflexAdvanceArrayMicr(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsMicroflexAdvanceMicroflexAdvanceArrayMicr));
  }

  async longPressLinkToEnInSolutionsMicroflexAdvanceMicroflexAdvanceArrayMicr(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsMicroflexAdvanceMicroflexAdvanceArrayMicr));
  }

  async expectLinkToEnInSolutionsMicroflexAdvanceMicroflexAdvanceArrayMicrHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsMicroflexAdvanceMicroflexAdvanceArrayMicr), timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexAdvanceMicroflexAdvanceArrayMicrText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsMicroflexAdvanceMicroflexAdvanceArrayMicr), expected, timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexAdvanceMicroflexAdvanceArrayMicrContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsMicroflexAdvanceMicroflexAdvanceArrayMicr), substring, timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexAdvanceMicroflexAdvanceArrayMicrValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsMicroflexAdvanceMicroflexAdvanceArrayMicr), value, timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexAdvanceMicroflexAdvanceArrayMicrEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsMicroflexAdvanceMicroflexAdvanceArrayMicr), timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexAdvanceMicroflexAdvanceArrayMicrDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsMicroflexAdvanceMicroflexAdvanceArrayMicr), timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexAdvanceMicroflexAdvanceArrayMicrChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsMicroflexAdvanceMicroflexAdvanceArrayMicr), timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexAdvanceMicroflexAdvanceArrayMicrUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsMicroflexAdvanceMicroflexAdvanceArrayMicr), timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexAdvanceMicroflexAdvanceArrayMicrFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsMicroflexAdvanceMicroflexAdvanceArrayMicr), timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexAdvanceMicroflexAdvanceArrayMicrCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsMicroflexAdvanceMicroflexAdvanceArrayMicr), count, timeoutMs);
  }

  async scrollLinkToEnInSolutionsMicroflexAdvanceMicroflexAdvanceArrayMicrIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsMicroflexAdvanceMicroflexAdvanceArrayMicr));
  }

  async doubleClickMxaGroupMXA710MXA310MXA920MXA902MXA901Webp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.mxaGroupMXA710MXA310MXA920MXA902MXA901Webp));
  }

  async longPressMxaGroupMXA710MXA310MXA920MXA902MXA901Webp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.mxaGroupMXA710MXA310MXA920MXA902MXA901Webp));
  }

  async expectMxaGroupMXA710MXA310MXA920MXA902MXA901WebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.mxaGroupMXA710MXA310MXA920MXA902MXA901Webp), timeoutMs);
  }

  async expectMxaGroupMXA710MXA310MXA920MXA902MXA901WebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.mxaGroupMXA710MXA310MXA920MXA902MXA901Webp), expected, timeoutMs);
  }

  async expectMxaGroupMXA710MXA310MXA920MXA902MXA901WebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.mxaGroupMXA710MXA310MXA920MXA902MXA901Webp), substring, timeoutMs);
  }

  async expectMxaGroupMXA710MXA310MXA920MXA902MXA901WebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.mxaGroupMXA710MXA310MXA920MXA902MXA901Webp), value, timeoutMs);
  }

  async expectMxaGroupMXA710MXA310MXA920MXA902MXA901WebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.mxaGroupMXA710MXA310MXA920MXA902MXA901Webp), timeoutMs);
  }

  async expectMxaGroupMXA710MXA310MXA920MXA902MXA901WebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.mxaGroupMXA710MXA310MXA920MXA902MXA901Webp), timeoutMs);
  }

  async expectMxaGroupMXA710MXA310MXA920MXA902MXA901WebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.mxaGroupMXA710MXA310MXA920MXA902MXA901Webp), timeoutMs);
  }

  async expectMxaGroupMXA710MXA310MXA920MXA902MXA901WebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.mxaGroupMXA710MXA310MXA920MXA902MXA901Webp), timeoutMs);
  }

  async expectMxaGroupMXA710MXA310MXA920MXA902MXA901WebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.mxaGroupMXA710MXA310MXA920MXA902MXA901Webp), timeoutMs);
  }

  async expectMxaGroupMXA710MXA310MXA920MXA902MXA901WebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.mxaGroupMXA710MXA310MXA920MXA902MXA901Webp), count, timeoutMs);
  }

  async scrollMxaGroupMXA710MXA310MXA920MXA902MXA901WebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.mxaGroupMXA710MXA310MXA920MXA902MXA901Webp));
  }

  async clickMicroflexAdvanceArrayMicrophones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.microflexAdvanceArrayMicrophones));
  }

  async doubleClickMicroflexAdvanceArrayMicrophones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.microflexAdvanceArrayMicrophones));
  }

  async longPressMicroflexAdvanceArrayMicrophones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.microflexAdvanceArrayMicrophones));
  }

  async expectMicroflexAdvanceArrayMicrophonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.microflexAdvanceArrayMicrophones), timeoutMs);
  }

  async expectMicroflexAdvanceArrayMicrophonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.microflexAdvanceArrayMicrophones), expected, timeoutMs);
  }

  async expectMicroflexAdvanceArrayMicrophonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.microflexAdvanceArrayMicrophones), substring, timeoutMs);
  }

  async expectMicroflexAdvanceArrayMicrophonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.microflexAdvanceArrayMicrophones), value, timeoutMs);
  }

  async expectMicroflexAdvanceArrayMicrophonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.microflexAdvanceArrayMicrophones), timeoutMs);
  }

  async expectMicroflexAdvanceArrayMicrophonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.microflexAdvanceArrayMicrophones), timeoutMs);
  }

  async expectMicroflexAdvanceArrayMicrophonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.microflexAdvanceArrayMicrophones), timeoutMs);
  }

  async expectMicroflexAdvanceArrayMicrophonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.microflexAdvanceArrayMicrophones), timeoutMs);
  }

  async expectMicroflexAdvanceArrayMicrophonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.microflexAdvanceArrayMicrophones), timeoutMs);
  }

  async expectMicroflexAdvanceArrayMicrophonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.microflexAdvanceArrayMicrophones), count, timeoutMs);
  }

  async scrollMicroflexAdvanceArrayMicrophonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.microflexAdvanceArrayMicrophones));
  }

  async doubleClickLinkToEnInSolutionsCeilingArraysCeilingArrayMicrophones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsCeilingArraysCeilingArrayMicrophones));
  }

  async longPressLinkToEnInSolutionsCeilingArraysCeilingArrayMicrophones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsCeilingArraysCeilingArrayMicrophones));
  }

  async expectLinkToEnInSolutionsCeilingArraysCeilingArrayMicrophonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsCeilingArraysCeilingArrayMicrophones), timeoutMs);
  }

  async expectLinkToEnInSolutionsCeilingArraysCeilingArrayMicrophonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsCeilingArraysCeilingArrayMicrophones), expected, timeoutMs);
  }

  async expectLinkToEnInSolutionsCeilingArraysCeilingArrayMicrophonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsCeilingArraysCeilingArrayMicrophones), substring, timeoutMs);
  }

  async expectLinkToEnInSolutionsCeilingArraysCeilingArrayMicrophonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsCeilingArraysCeilingArrayMicrophones), value, timeoutMs);
  }

  async expectLinkToEnInSolutionsCeilingArraysCeilingArrayMicrophonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsCeilingArraysCeilingArrayMicrophones), timeoutMs);
  }

  async expectLinkToEnInSolutionsCeilingArraysCeilingArrayMicrophonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsCeilingArraysCeilingArrayMicrophones), timeoutMs);
  }

  async expectLinkToEnInSolutionsCeilingArraysCeilingArrayMicrophonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsCeilingArraysCeilingArrayMicrophones), timeoutMs);
  }

  async expectLinkToEnInSolutionsCeilingArraysCeilingArrayMicrophonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsCeilingArraysCeilingArrayMicrophones), timeoutMs);
  }

  async expectLinkToEnInSolutionsCeilingArraysCeilingArrayMicrophonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsCeilingArraysCeilingArrayMicrophones), timeoutMs);
  }

  async expectLinkToEnInSolutionsCeilingArraysCeilingArrayMicrophonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsCeilingArraysCeilingArrayMicrophones), count, timeoutMs);
  }

  async scrollLinkToEnInSolutionsCeilingArraysCeilingArrayMicrophonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsCeilingArraysCeilingArrayMicrophones));
  }

  async doubleClickMXA901WSuspensionMountWebWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.mXA901WSuspensionMountWebWebp));
  }

  async longPressMXA901WSuspensionMountWebWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.mXA901WSuspensionMountWebWebp));
  }

  async expectMXA901WSuspensionMountWebWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.mXA901WSuspensionMountWebWebp), timeoutMs);
  }

  async expectMXA901WSuspensionMountWebWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.mXA901WSuspensionMountWebWebp), expected, timeoutMs);
  }

  async expectMXA901WSuspensionMountWebWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.mXA901WSuspensionMountWebWebp), substring, timeoutMs);
  }

  async expectMXA901WSuspensionMountWebWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.mXA901WSuspensionMountWebWebp), value, timeoutMs);
  }

  async expectMXA901WSuspensionMountWebWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.mXA901WSuspensionMountWebWebp), timeoutMs);
  }

  async expectMXA901WSuspensionMountWebWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.mXA901WSuspensionMountWebWebp), timeoutMs);
  }

  async expectMXA901WSuspensionMountWebWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.mXA901WSuspensionMountWebWebp), timeoutMs);
  }

  async expectMXA901WSuspensionMountWebWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.mXA901WSuspensionMountWebWebp), timeoutMs);
  }

  async expectMXA901WSuspensionMountWebWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.mXA901WSuspensionMountWebWebp), timeoutMs);
  }

  async expectMXA901WSuspensionMountWebWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.mXA901WSuspensionMountWebWebp), count, timeoutMs);
  }

  async scrollMXA901WSuspensionMountWebWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.mXA901WSuspensionMountWebWebp));
  }

  async clickCeilingArrayMicrophones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.ceilingArrayMicrophones));
  }

  async doubleClickCeilingArrayMicrophones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.ceilingArrayMicrophones));
  }

  async longPressCeilingArrayMicrophones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.ceilingArrayMicrophones));
  }

  async expectCeilingArrayMicrophonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.ceilingArrayMicrophones), timeoutMs);
  }

  async expectCeilingArrayMicrophonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.ceilingArrayMicrophones), expected, timeoutMs);
  }

  async expectCeilingArrayMicrophonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.ceilingArrayMicrophones), substring, timeoutMs);
  }

  async expectCeilingArrayMicrophonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.ceilingArrayMicrophones), value, timeoutMs);
  }

  async expectCeilingArrayMicrophonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.ceilingArrayMicrophones), timeoutMs);
  }

  async expectCeilingArrayMicrophonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.ceilingArrayMicrophones), timeoutMs);
  }

  async expectCeilingArrayMicrophonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.ceilingArrayMicrophones), timeoutMs);
  }

  async expectCeilingArrayMicrophonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.ceilingArrayMicrophones), timeoutMs);
  }

  async expectCeilingArrayMicrophonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.ceilingArrayMicrophones), timeoutMs);
  }

  async expectCeilingArrayMicrophonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.ceilingArrayMicrophones), count, timeoutMs);
  }

  async scrollCeilingArrayMicrophonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.ceilingArrayMicrophones));
  }

  async doubleClickLinkToEnInSolutionsMicroflexWiredMicroflexMicrophones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsMicroflexWiredMicroflexMicrophones));
  }

  async longPressLinkToEnInSolutionsMicroflexWiredMicroflexMicrophones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsMicroflexWiredMicroflexMicrophones));
  }

  async expectLinkToEnInSolutionsMicroflexWiredMicroflexMicrophonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsMicroflexWiredMicroflexMicrophones), timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexWiredMicroflexMicrophonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsMicroflexWiredMicroflexMicrophones), expected, timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexWiredMicroflexMicrophonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsMicroflexWiredMicroflexMicrophones), substring, timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexWiredMicroflexMicrophonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsMicroflexWiredMicroflexMicrophones), value, timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexWiredMicroflexMicrophonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsMicroflexWiredMicroflexMicrophones), timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexWiredMicroflexMicrophonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsMicroflexWiredMicroflexMicrophones), timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexWiredMicroflexMicrophonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsMicroflexWiredMicroflexMicrophones), timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexWiredMicroflexMicrophonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsMicroflexWiredMicroflexMicrophones), timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexWiredMicroflexMicrophonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsMicroflexWiredMicroflexMicrophones), timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexWiredMicroflexMicrophonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsMicroflexWiredMicroflexMicrophones), count, timeoutMs);
  }

  async scrollLinkToEnInSolutionsMicroflexWiredMicroflexMicrophonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSolutionsMicroflexWiredMicroflexMicrophones));
  }

  async doubleClickULXD8VideoConferenceAttendeesLifestyleHrWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.uLXD8VideoConferenceAttendeesLifestyleHrWebp));
  }

  async longPressULXD8VideoConferenceAttendeesLifestyleHrWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.uLXD8VideoConferenceAttendeesLifestyleHrWebp));
  }

  async expectULXD8VideoConferenceAttendeesLifestyleHrWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.uLXD8VideoConferenceAttendeesLifestyleHrWebp), timeoutMs);
  }

  async expectULXD8VideoConferenceAttendeesLifestyleHrWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.uLXD8VideoConferenceAttendeesLifestyleHrWebp), expected, timeoutMs);
  }

  async expectULXD8VideoConferenceAttendeesLifestyleHrWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.uLXD8VideoConferenceAttendeesLifestyleHrWebp), substring, timeoutMs);
  }

  async expectULXD8VideoConferenceAttendeesLifestyleHrWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.uLXD8VideoConferenceAttendeesLifestyleHrWebp), value, timeoutMs);
  }

  async expectULXD8VideoConferenceAttendeesLifestyleHrWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.uLXD8VideoConferenceAttendeesLifestyleHrWebp), timeoutMs);
  }

  async expectULXD8VideoConferenceAttendeesLifestyleHrWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.uLXD8VideoConferenceAttendeesLifestyleHrWebp), timeoutMs);
  }

  async expectULXD8VideoConferenceAttendeesLifestyleHrWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.uLXD8VideoConferenceAttendeesLifestyleHrWebp), timeoutMs);
  }

  async expectULXD8VideoConferenceAttendeesLifestyleHrWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.uLXD8VideoConferenceAttendeesLifestyleHrWebp), timeoutMs);
  }

  async expectULXD8VideoConferenceAttendeesLifestyleHrWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.uLXD8VideoConferenceAttendeesLifestyleHrWebp), timeoutMs);
  }

  async expectULXD8VideoConferenceAttendeesLifestyleHrWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.uLXD8VideoConferenceAttendeesLifestyleHrWebp), count, timeoutMs);
  }

  async scrollULXD8VideoConferenceAttendeesLifestyleHrWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.uLXD8VideoConferenceAttendeesLifestyleHrWebp));
  }

  async clickMicroflexMicrophones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.microflexMicrophones));
  }

  async doubleClickMicroflexMicrophones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.microflexMicrophones));
  }

  async longPressMicroflexMicrophones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.microflexMicrophones));
  }

  async expectMicroflexMicrophonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.microflexMicrophones), timeoutMs);
  }

  async expectMicroflexMicrophonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.microflexMicrophones), expected, timeoutMs);
  }

  async expectMicroflexMicrophonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.microflexMicrophones), substring, timeoutMs);
  }

  async expectMicroflexMicrophonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.microflexMicrophones), value, timeoutMs);
  }

  async expectMicroflexMicrophonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.microflexMicrophones), timeoutMs);
  }

  async expectMicroflexMicrophonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.microflexMicrophones), timeoutMs);
  }

  async expectMicroflexMicrophonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.microflexMicrophones), timeoutMs);
  }

  async expectMicroflexMicrophonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.microflexMicrophones), timeoutMs);
  }

  async expectMicroflexMicrophonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.microflexMicrophones), timeoutMs);
  }

  async expectMicroflexMicrophonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.microflexMicrophones), count, timeoutMs);
  }

  async scrollMicroflexMicrophonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.microflexMicrophones));
  }

  async longPressPreviousSlide(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.previousSlide));
  }

  async expectPreviousSlideHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.previousSlide), expected, timeoutMs);
  }

  async expectPreviousSlideContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.previousSlide), substring, timeoutMs);
  }

  async expectPreviousSlideValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.previousSlide), value, timeoutMs);
  }

  async expectPreviousSlideEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.previousSlide), count, timeoutMs);
  }

  async scrollPreviousSlideIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.previousSlide));
  }

  async longPressNextSlide(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.nextSlide));
  }

  async expectNextSlideHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.nextSlide), expected, timeoutMs);
  }

  async expectNextSlideContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.nextSlide), substring, timeoutMs);
  }

  async expectNextSlideValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.nextSlide), value, timeoutMs);
  }

  async expectNextSlideEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.nextSlide), count, timeoutMs);
  }

  async scrollNextSlideIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.nextSlide));
  }

  async doubleClickLinkToEnInLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInLink));
  }

  async longPressLinkToEnInLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInLink));
  }

  async expectLinkToEnInLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInLink), expected, timeoutMs);
  }

  async expectLinkToEnInLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInLink), substring, timeoutMs);
  }

  async expectLinkToEnInLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInLink), value, timeoutMs);
  }

  async expectLinkToEnInLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInLink), count, timeoutMs);
  }

  async scrollLinkToEnInLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInLink));
  }

  async clickStayConnected(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, VideoConferencingPage.L.stayConnected));
  }

  async doubleClickStayConnected(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.stayConnected));
  }

  async longPressStayConnected(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.stayConnected));
  }

  async expectStayConnectedHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.stayConnected), expected, timeoutMs);
  }

  async expectStayConnectedContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.stayConnected), substring, timeoutMs);
  }

  async expectStayConnectedValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.stayConnected), value, timeoutMs);
  }

  async expectStayConnectedEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.stayConnected), count, timeoutMs);
  }

  async scrollStayConnectedIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.stayConnected));
  }

  async doubleClickLinkToEnInNewsletter(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInNewsletter));
  }

  async longPressLinkToEnInNewsletter(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInNewsletter));
  }

  async expectLinkToEnInNewsletterHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInNewsletter), expected, timeoutMs);
  }

  async expectLinkToEnInNewsletterContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInNewsletter), substring, timeoutMs);
  }

  async expectLinkToEnInNewsletterValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInNewsletter), value, timeoutMs);
  }

  async expectLinkToEnInNewsletterEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInNewsletter), count, timeoutMs);
  }

  async scrollLinkToEnInNewsletterIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInNewsletter));
  }

  async longPressProductsButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.productsButton));
  }

  async expectProductsButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.productsButton), expected, timeoutMs);
  }

  async expectProductsButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.productsButton), substring, timeoutMs);
  }

  async expectProductsButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.productsButton), value, timeoutMs);
  }

  async expectProductsButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.productsButton), count, timeoutMs);
  }

  async scrollProductsButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.productsButton));
  }

  async doubleClickLinkToEnInProductsMicrophones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsMicrophones));
  }

  async longPressLinkToEnInProductsMicrophones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsMicrophones));
  }

  async expectLinkToEnInProductsMicrophonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsMicrophones), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsMicrophones), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsMicrophones), value, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsMicrophones), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMicrophonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsMicrophones));
  }

  async doubleClickLinkToEnInProductsWirelessSystems(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsWirelessSystems));
  }

  async longPressLinkToEnInProductsWirelessSystems(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsWirelessSystems));
  }

  async expectLinkToEnInProductsWirelessSystemsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsWirelessSystems), expected, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsWirelessSystems), substring, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsWirelessSystems), value, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsWirelessSystems), count, timeoutMs);
  }

  async scrollLinkToEnInProductsWirelessSystemsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsWirelessSystems));
  }

  async doubleClickLinkToEnInProductsVideoConferencing(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsVideoConferencing));
  }

  async longPressLinkToEnInProductsVideoConferencing(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsVideoConferencing));
  }

  async expectLinkToEnInProductsVideoConferencingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsVideoConferencing), expected, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsVideoConferencing), substring, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsVideoConferencing), value, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsVideoConferencing), count, timeoutMs);
  }

  async scrollLinkToEnInProductsVideoConferencingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsVideoConferencing));
  }

  async doubleClickLinkToEnInProductsHeadphones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsHeadphones));
  }

  async longPressLinkToEnInProductsHeadphones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsHeadphones));
  }

  async expectLinkToEnInProductsHeadphonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsHeadphones), expected, timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsHeadphones), substring, timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsHeadphones), value, timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsHeadphones), count, timeoutMs);
  }

  async scrollLinkToEnInProductsHeadphonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsHeadphones));
  }

  async doubleClickLinkToEnInProductsEarphones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsEarphones));
  }

  async longPressLinkToEnInProductsEarphones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsEarphones));
  }

  async expectLinkToEnInProductsEarphonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsEarphones), expected, timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsEarphones), substring, timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsEarphones), value, timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsEarphones), count, timeoutMs);
  }

  async scrollLinkToEnInProductsEarphonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsEarphones));
  }

  async doubleClickLinkToEnInProductsInEarMonitoring(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsInEarMonitoring));
  }

  async longPressLinkToEnInProductsInEarMonitoring(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsInEarMonitoring));
  }

  async expectLinkToEnInProductsInEarMonitoringHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsInEarMonitoring), expected, timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsInEarMonitoring), substring, timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsInEarMonitoring), value, timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsInEarMonitoring), count, timeoutMs);
  }

  async scrollLinkToEnInProductsInEarMonitoringIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsInEarMonitoring));
  }

  async doubleClickLinkToEnInProductsMixers(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsMixers));
  }

  async longPressLinkToEnInProductsMixers(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsMixers));
  }

  async expectLinkToEnInProductsMixersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsMixers), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMixersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsMixers), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMixersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsMixers), value, timeoutMs);
  }

  async expectLinkToEnInProductsMixersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsMixers), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMixersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsMixers));
  }

  async doubleClickLinkToEnInProductsAccessories(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsAccessories));
  }

  async longPressLinkToEnInProductsAccessories(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsAccessories));
  }

  async expectLinkToEnInProductsAccessoriesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsAccessories), expected, timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsAccessories), substring, timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsAccessories), value, timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsAccessories), count, timeoutMs);
  }

  async scrollLinkToEnInProductsAccessoriesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsAccessories));
  }

  async doubleClickLinkToEnInProductsSoftware(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsSoftware));
  }

  async longPressLinkToEnInProductsSoftware(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsSoftware));
  }

  async expectLinkToEnInProductsSoftwareHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsSoftware), expected, timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsSoftware), substring, timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsSoftware), value, timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsSoftware), count, timeoutMs);
  }

  async scrollLinkToEnInProductsSoftwareIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsSoftware));
  }

  async doubleClickLinkToEnInProductsLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsLink));
  }

  async longPressLinkToEnInProductsLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsLink));
  }

  async expectLinkToEnInProductsLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsLink), timeoutMs);
  }

  async expectLinkToEnInProductsLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsLink), expected, timeoutMs);
  }

  async expectLinkToEnInProductsLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsLink), substring, timeoutMs);
  }

  async expectLinkToEnInProductsLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsLink), value, timeoutMs);
  }

  async expectLinkToEnInProductsLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsLink), timeoutMs);
  }

  async expectLinkToEnInProductsLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsLink), timeoutMs);
  }

  async expectLinkToEnInProductsLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsLink), timeoutMs);
  }

  async expectLinkToEnInProductsLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsLink), timeoutMs);
  }

  async expectLinkToEnInProductsLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsLink), timeoutMs);
  }

  async expectLinkToEnInProductsLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsLink), count, timeoutMs);
  }

  async scrollLinkToEnInProductsLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInProductsLink));
  }

  async longPressAboutShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.aboutShure));
  }

  async expectAboutShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.aboutShure), expected, timeoutMs);
  }

  async expectAboutShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.aboutShure), substring, timeoutMs);
  }

  async expectAboutShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.aboutShure), value, timeoutMs);
  }

  async expectAboutShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.aboutShure), count, timeoutMs);
  }

  async scrollAboutShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.aboutShure));
  }

  async doubleClickLinkToEnInAboutUs(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUs));
  }

  async longPressLinkToEnInAboutUs(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUs));
  }

  async expectLinkToEnInAboutUsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUs), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUs), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUs), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUs), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUs));
  }

  async doubleClickLinkToEnInAboutUsHistory(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsHistory));
  }

  async longPressLinkToEnInAboutUsHistory(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsHistory));
  }

  async expectLinkToEnInAboutUsHistoryHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsHistory), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsHistory), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsHistory), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsHistory), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsHistoryIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsHistory));
  }

  async doubleClickLinkToEnInCareers(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInCareers));
  }

  async longPressLinkToEnInCareers(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInCareers));
  }

  async expectLinkToEnInCareersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInCareers), expected, timeoutMs);
  }

  async expectLinkToEnInCareersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInCareers), substring, timeoutMs);
  }

  async expectLinkToEnInCareersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInCareers), value, timeoutMs);
  }

  async expectLinkToEnInCareersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInCareers), count, timeoutMs);
  }

  async scrollLinkToEnInCareersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInCareers));
  }

  async doubleClickLinkToEnInAboutUsTheMixMatters(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async longPressLinkToEnInAboutUsTheMixMatters(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async expectLinkToEnInAboutUsTheMixMattersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsTheMixMatters), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsTheMixMatters), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsTheMixMatters), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsTheMixMatters), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsTheMixMattersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async doubleClickLinkToEnInAboutUsSustainability(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSustainability));
  }

  async longPressLinkToEnInAboutUsSustainability(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSustainability));
  }

  async expectLinkToEnInAboutUsSustainabilityHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSustainability), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSustainability), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSustainability), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSustainability), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsSustainabilityIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSustainability));
  }

  async doubleClickLinkToEnInPartners(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInPartners));
  }

  async longPressLinkToEnInPartners(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInPartners));
  }

  async expectLinkToEnInPartnersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInPartners), expected, timeoutMs);
  }

  async expectLinkToEnInPartnersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInPartners), substring, timeoutMs);
  }

  async expectLinkToEnInPartnersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInPartners), value, timeoutMs);
  }

  async expectLinkToEnInPartnersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInPartners), count, timeoutMs);
  }

  async scrollLinkToEnInPartnersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInPartners));
  }

  async doubleClickChangeCookiePreferences(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.changeCookiePreferences));
  }

  async longPressChangeCookiePreferences(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.changeCookiePreferences));
  }

  async expectChangeCookiePreferencesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.changeCookiePreferences), expected, timeoutMs);
  }

  async expectChangeCookiePreferencesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.changeCookiePreferences), substring, timeoutMs);
  }

  async expectChangeCookiePreferencesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.changeCookiePreferences), value, timeoutMs);
  }

  async expectChangeCookiePreferencesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.changeCookiePreferences), count, timeoutMs);
  }

  async scrollChangeCookiePreferencesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.changeCookiePreferences));
  }

  async doubleClickLinkToEnInLegalCandidatePrivacyPolicy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async longPressLinkToEnInLegalCandidatePrivacyPolicy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalCandidatePrivacyPolicy), expected, timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalCandidatePrivacyPolicy), substring, timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalCandidatePrivacyPolicy), value, timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalCandidatePrivacyPolicy), count, timeoutMs);
  }

  async scrollLinkToEnInLegalCandidatePrivacyPolicyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async longPressInsightsEvents(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.insightsEvents));
  }

  async expectInsightsEventsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.insightsEvents), expected, timeoutMs);
  }

  async expectInsightsEventsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.insightsEvents), substring, timeoutMs);
  }

  async expectInsightsEventsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.insightsEvents), value, timeoutMs);
  }

  async expectInsightsEventsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.insightsEvents), count, timeoutMs);
  }

  async scrollInsightsEventsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.insightsEvents));
  }

  async doubleClickLinkToEnInInsights(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInInsights));
  }

  async longPressLinkToEnInInsights(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInInsights));
  }

  async expectLinkToEnInInsightsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInInsights), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInInsights), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInInsights), value, timeoutMs);
  }

  async expectLinkToEnInInsightsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInInsights), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInInsights));
  }

  async doubleClickLinkToEnInNewsroom(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInNewsroom));
  }

  async longPressLinkToEnInNewsroom(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInNewsroom));
  }

  async expectLinkToEnInNewsroomHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInNewsroom), expected, timeoutMs);
  }

  async expectLinkToEnInNewsroomContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInNewsroom), substring, timeoutMs);
  }

  async expectLinkToEnInNewsroomValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInNewsroom), value, timeoutMs);
  }

  async expectLinkToEnInNewsroomEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInNewsroom), count, timeoutMs);
  }

  async scrollLinkToEnInNewsroomIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInNewsroom));
  }

  async doubleClickLinkToEnInEvents(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInEvents));
  }

  async longPressLinkToEnInEvents(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInEvents));
  }

  async expectLinkToEnInEventsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInEvents), expected, timeoutMs);
  }

  async expectLinkToEnInEventsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInEvents), substring, timeoutMs);
  }

  async expectLinkToEnInEventsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInEvents), value, timeoutMs);
  }

  async expectLinkToEnInEventsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInEvents), count, timeoutMs);
  }

  async scrollLinkToEnInEventsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInEvents));
  }

  async doubleClickLinkToEnInLivestream(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInLivestream));
  }

  async longPressLinkToEnInLivestream(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInLivestream));
  }

  async expectLinkToEnInLivestreamHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInLivestream), expected, timeoutMs);
  }

  async expectLinkToEnInLivestreamContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInLivestream), substring, timeoutMs);
  }

  async expectLinkToEnInLivestreamValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInLivestream), value, timeoutMs);
  }

  async expectLinkToEnInLivestreamEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInLivestream), count, timeoutMs);
  }

  async scrollLinkToEnInLivestreamIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInLivestream));
  }

  async doubleClickLinkToEnInAboutUsSpectrum(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSpectrum));
  }

  async longPressLinkToEnInAboutUsSpectrum(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSpectrum));
  }

  async expectLinkToEnInAboutUsSpectrumHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSpectrum), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSpectrum), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSpectrum), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSpectrum), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsSpectrumIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSpectrum));
  }

  async longPressSupportButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.supportButton));
  }

  async expectSupportButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.supportButton), expected, timeoutMs);
  }

  async expectSupportButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.supportButton), substring, timeoutMs);
  }

  async expectSupportButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.supportButton), value, timeoutMs);
  }

  async expectSupportButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.supportButton), count, timeoutMs);
  }

  async scrollSupportButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.supportButton));
  }

  async doubleClickLinkToEnInSupportServiceRepair(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportServiceRepair));
  }

  async longPressLinkToEnInSupportServiceRepair(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportServiceRepair));
  }

  async expectLinkToEnInSupportServiceRepairHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportServiceRepair), expected, timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportServiceRepair), substring, timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportServiceRepair), value, timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportServiceRepair), count, timeoutMs);
  }

  async scrollLinkToEnInSupportServiceRepairIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportServiceRepair));
  }

  async doubleClickLinkToEnInSearch(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSearch));
  }

  async longPressLinkToEnInSearch(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSearch));
  }

  async expectLinkToEnInSearchHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInSearch), expected, timeoutMs);
  }

  async expectLinkToEnInSearchContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInSearch), substring, timeoutMs);
  }

  async expectLinkToEnInSearchValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInSearch), value, timeoutMs);
  }

  async expectLinkToEnInSearchEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInSearch), count, timeoutMs);
  }

  async scrollLinkToEnInSearchIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSearch));
  }

  async doubleClickLinkToEnInSupportTools(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportTools));
  }

  async longPressLinkToEnInSupportTools(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportTools));
  }

  async expectLinkToEnInSupportToolsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportTools), expected, timeoutMs);
  }

  async expectLinkToEnInSupportToolsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportTools), substring, timeoutMs);
  }

  async expectLinkToEnInSupportToolsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportTools), value, timeoutMs);
  }

  async expectLinkToEnInSupportToolsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportTools), count, timeoutMs);
  }

  async scrollLinkToEnInSupportToolsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportTools));
  }

  async doubleClickLinkToEnInShureAcademy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInShureAcademy));
  }

  async longPressLinkToEnInShureAcademy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInShureAcademy));
  }

  async expectLinkToEnInShureAcademyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInShureAcademy), expected, timeoutMs);
  }

  async expectLinkToEnInShureAcademyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInShureAcademy), substring, timeoutMs);
  }

  async expectLinkToEnInShureAcademyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInShureAcademy), value, timeoutMs);
  }

  async expectLinkToEnInShureAcademyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInShureAcademy), count, timeoutMs);
  }

  async scrollLinkToEnInShureAcademyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInShureAcademy));
  }

  async doubleClickLinkToEnInSupportDownloadsSoftwareFirmwareArchive(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async longPressLinkToEnInSupportDownloadsSoftwareFirmwareArchive(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), expected, timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), substring, timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), value, timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), count, timeoutMs);
  }

  async scrollLinkToEnInSupportDownloadsSoftwareFirmwareArchiveIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async doubleClickLinkToEnInSupportWarranty(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportWarranty));
  }

  async longPressLinkToEnInSupportWarranty(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportWarranty));
  }

  async expectLinkToEnInSupportWarrantyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportWarranty), expected, timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportWarranty), substring, timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportWarranty), value, timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportWarranty), count, timeoutMs);
  }

  async scrollLinkToEnInSupportWarrantyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupportWarranty));
  }

  async doubleClickLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async longPressLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), expected, timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), substring, timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), value, timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), count, timeoutMs);
  }

  async scrollLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async doubleClickLinkToEnInAboutUsSecurity(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSecurity));
  }

  async longPressLinkToEnInAboutUsSecurity(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSecurity));
  }

  async expectLinkToEnInAboutUsSecurityHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSecurity), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSecurity), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSecurity), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSecurity), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsSecurityIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInAboutUsSecurity));
  }

  async doubleClickLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async longPressLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), expected, timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), substring, timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), value, timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), count, timeoutMs);
  }

  async scrollLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async doubleClickLinkToEnInSupport(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupport));
  }

  async longPressLinkToEnInSupport(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupport));
  }

  async expectLinkToEnInSupportHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupport), expected, timeoutMs);
  }

  async expectLinkToEnInSupportContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupport), substring, timeoutMs);
  }

  async expectLinkToEnInSupportValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupport), value, timeoutMs);
  }

  async expectLinkToEnInSupportEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupport), count, timeoutMs);
  }

  async scrollLinkToEnInSupportIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInSupport));
  }

  async doubleClickLinkToHttpsWwwFacebookComShureinc(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async longPressLinkToHttpsWwwFacebookComShureinc(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async expectLinkToHttpsWwwFacebookComShureincHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwFacebookComShureinc), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwFacebookComShureinc), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwFacebookComShureinc), value, timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwFacebookComShureinc), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwFacebookComShureincIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async doubleClickLinkToHttpsTwitterComShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsTwitterComShure));
  }

  async longPressLinkToHttpsTwitterComShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsTwitterComShure));
  }

  async expectLinkToHttpsTwitterComShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToHttpsTwitterComShure), expected, timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToHttpsTwitterComShure), substring, timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToHttpsTwitterComShure), value, timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToHttpsTwitterComShure), count, timeoutMs);
  }

  async scrollLinkToHttpsTwitterComShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsTwitterComShure));
  }

  async doubleClickLinkToHttpsWwwInstagramComShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwInstagramComShure));
  }

  async longPressLinkToHttpsWwwInstagramComShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwInstagramComShure));
  }

  async expectLinkToHttpsWwwInstagramComShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwInstagramComShure), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwInstagramComShure), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwInstagramComShure), value, timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwInstagramComShure), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwInstagramComShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwInstagramComShure));
  }

  async doubleClickLinkToHttpsWwwLinkedinComCompanyShureIncorporated(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async longPressLinkToHttpsWwwLinkedinComCompanyShureIncorporated(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), value, timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwLinkedinComCompanyShureIncorporatedIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async doubleClickLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async longPressLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), expected, timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), substring, timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), value, timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), count, timeoutMs);
  }

  async scrollLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async doubleClickLinkToHttpsWwwYoutubeComUserShureinc(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async longPressLinkToHttpsWwwYoutubeComUserShureinc(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwYoutubeComUserShureinc), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwYoutubeComUserShureinc), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwYoutubeComUserShureinc), value, timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwYoutubeComUserShureinc), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwYoutubeComUserShureincIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async doubleClickLinkToHttpsWwwTiktokComShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwTiktokComShure));
  }

  async longPressLinkToHttpsWwwTiktokComShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwTiktokComShure));
  }

  async expectLinkToHttpsWwwTiktokComShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwTiktokComShure), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwTiktokComShure), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwTiktokComShure), value, timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwTiktokComShure), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwTiktokComShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToHttpsWwwTiktokComShure));
  }

  async doubleClickLinkToEnInLegalPrivacy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalPrivacy));
  }

  async longPressLinkToEnInLegalPrivacy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalPrivacy));
  }

  async expectLinkToEnInLegalPrivacyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalPrivacy), expected, timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalPrivacy), substring, timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalPrivacy), value, timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalPrivacy), count, timeoutMs);
  }

  async scrollLinkToEnInLegalPrivacyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalPrivacy));
  }

  async doubleClickLinkToEnInLegalTermsAndConditionsOfWebsiteUse(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async longPressLinkToEnInLegalTermsAndConditionsOfWebsiteUse(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), expected, timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), substring, timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), value, timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), count, timeoutMs);
  }

  async scrollLinkToEnInLegalTermsAndConditionsOfWebsiteUseIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async doubleClickLinkToEnInLegal(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegal));
  }

  async longPressLinkToEnInLegal(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegal));
  }

  async expectLinkToEnInLegalHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegal), expected, timeoutMs);
  }

  async expectLinkToEnInLegalContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegal), substring, timeoutMs);
  }

  async expectLinkToEnInLegalValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegal), value, timeoutMs);
  }

  async expectLinkToEnInLegalEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegal), count, timeoutMs);
  }

  async scrollLinkToEnInLegalIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegal));
  }

  async doubleClickLinkToEnInLegalImprint(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalImprint));
  }

  async longPressLinkToEnInLegalImprint(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalImprint));
  }

  async expectLinkToEnInLegalImprintHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalImprint), expected, timeoutMs);
  }

  async expectLinkToEnInLegalImprintContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalImprint), substring, timeoutMs);
  }

  async expectLinkToEnInLegalImprintValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalImprint), value, timeoutMs);
  }

  async expectLinkToEnInLegalImprintEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalImprint), count, timeoutMs);
  }

  async scrollLinkToEnInLegalImprintIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, VideoConferencingPage.L.linkToEnInLegalImprint));
  }

}
