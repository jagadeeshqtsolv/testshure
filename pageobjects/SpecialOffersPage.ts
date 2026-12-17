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

export class SpecialOffersPage {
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
    euBlackFridayHolidayDesktopWebp: { strategy: 'altText' as const, value: 'EU Black Friday_Holiday_Desktop.webp', role: 'img', actionKind: 'generic' as const },
    theSoundOfSavings: { strategy: 'role' as const, value: 'The Sound of Savings.', role: 'heading', level: 1, actionKind: 'text' as const },
    giftBetterSound: { strategy: 'role' as const, value: 'Gift Better Sound', role: 'heading', level: 2, actionKind: 'text' as const },
    newMV6Gen2: { strategy: 'role' as const, value: 'NEW MV6 Gen 2 USB Gaming Microphone Learn More', role: 'link', actionKind: 'link' as const },
    mV7PodcastMicrophoneLearn: { strategy: 'role' as const, value: 'MV7+ Podcast Microphone Learn More', role: 'link', actionKind: 'link' as const },
    newMV88UsbCStereo: { strategy: 'role' as const, value: 'NEW MV88 USB-C Stereo Microphone Learn More', role: 'link', actionKind: 'link' as const },
    sRH840AProfessionalStudioHeadphones: { strategy: 'role' as const, value: 'SRH840A Professional Studio Headphones Learn More', role: 'link', actionKind: 'link' as const },
    sRH440AProfessionalStudioHeadphones: { strategy: 'role' as const, value: 'SRH440A Professional Studio Headphones Learn More', role: 'link', actionKind: 'link' as const },
    previousSlide: { strategy: 'role' as const, value: 'Previous slide', role: 'button', actionKind: 'button' as const },
    nextSlide: { strategy: 'role' as const, value: 'Next slide', role: 'button', actionKind: 'button' as const },
    holidayBundles: { strategy: 'role' as const, value: 'Holiday Bundles', role: 'heading', level: 2, actionKind: 'text' as const },
    sM4HomeRecordingMicrophone: { strategy: 'role' as const, value: 'SM4 Home Recording Microphone Learn More', role: 'link', actionKind: 'link' as const },
    forContentCreators: { strategy: 'role' as const, value: 'For Content Creators & Streamers', role: 'heading', level: 2, actionKind: 'text' as const },
    newMVX2UGen2: { strategy: 'role' as const, value: 'NEW MVX2U Gen 2 Digital Audio Interface Learn More', role: 'link', actionKind: 'link' as const },
    mV7XXlrPodcastMicrophone: { strategy: 'role' as const, value: 'MV7X XLR Podcast Microphone Learn More', role: 'link', actionKind: 'link' as const },
    bestSellersSM7BVocal: { strategy: 'role' as const, value: 'BEST SELLERS SM7B Vocal Microphone Learn More', role: 'link', actionKind: 'link' as const },
    whileStocksLast: { strategy: 'role' as const, value: 'While Stocks Last', role: 'heading', level: 2, actionKind: 'text' as const },
    sRH240AProfessionalQualityHeadphones: { strategy: 'role' as const, value: 'SRH240A Professional Quality Headphones Learn More', role: 'link', actionKind: 'link' as const },
    moveMicOneSingleChannelWireless: { strategy: 'text' as const, value: 'MoveMic One Single-Channel Wireless Lavalier Microphone Learn More', role: 'link', actionKind: 'link' as const },
    moveMicTwoTwoChannelWireless: { strategy: 'text' as const, value: 'MoveMic Two Two-Channel Wireless Lavalier Microphones Learn More', role: 'link', actionKind: 'link' as const },
    moveMicReceiverWirelessReceiver: { strategy: 'role' as const, value: 'MoveMic Receiver Wireless Receiver For MoveMic', role: 'link', actionKind: 'link' as const },
    aonic3SoundIsolating: { strategy: 'role' as const, value: 'AONIC 3 Sound Isolating™ Earphones Learn More', role: 'link', actionKind: 'link' as const },
    aonic4SoundIsolating: { strategy: 'role' as const, value: 'AONIC 4 Sound Isolating™ Earphones Learn More', role: 'link', actionKind: 'link' as const },
    pGA58CardioidDynamicVocal: { strategy: 'role' as const, value: 'PGA58 Cardioid Dynamic Vocal Microphone Learn More', role: 'link', actionKind: 'link' as const },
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
    productColorButton: { strategy: 'role' as const, value: 'product color button', role: 'button', scope: 'ul.splide__list > li', actionKind: 'button' as const },
  } as const;

  constructor(private readonly page: Page) {}

  async clickSkipToContent(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.skipToContent));
  }

  async doubleClickSkipToContent(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.skipToContent));
  }

  async expectSkipToContentVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.skipToContent), timeoutMs, soft);
  }

  async clickIndia(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.india));
  }

  async doubleClickIndia(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.india));
  }

  async expectIndiaVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.india), timeoutMs, soft);
  }

  async clickLinkToEnInPartnerLocator(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInPartnerLocator));
  }

  async expectLinkToEnInPartnerLocatorVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInPartnerLocator), timeoutMs, soft);
  }

  async clickLinkToHttpsCloudShureCom(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsCloudShureCom));
  }

  async expectLinkToHttpsCloudShureComVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsCloudShureCom), timeoutMs, soft);
  }

  async clickLinkToEnIn(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnIn));
  }

  async expectLinkToEnInVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnIn), timeoutMs, soft);
  }

  async clickProducts(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.products));
  }

  async doubleClickProducts(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.products));
  }

  async expectProductsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.products), timeoutMs, soft);
  }

  async clickDiscover(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.discover));
  }

  async doubleClickDiscover(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.discover));
  }

  async expectDiscoverVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.discover), timeoutMs, soft);
  }

  async clickSupport(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.support));
  }

  async doubleClickSupport(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.support));
  }

  async expectSupportVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.support), timeoutMs, soft);
  }

  async fillSearch(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, SpecialOffersPage.L.search), value);
  }

  async clearSearch(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, SpecialOffersPage.L.search));
  }

  async getSearchValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, SpecialOffersPage.L.search));
  }

  async expectSearchVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.search), timeoutMs, soft);
  }

  async clickSearchIcon(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.searchIcon));
  }

  async expectSearchIconVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.searchIcon), timeoutMs, soft);
  }

  async clickEuBlackFridayHolidayDesktopWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.euBlackFridayHolidayDesktopWebp));
  }

  async expectEuBlackFridayHolidayDesktopWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.euBlackFridayHolidayDesktopWebp), timeoutMs, soft);
  }

  async getInnerTextTheSoundOfSavings(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, SpecialOffersPage.L.theSoundOfSavings));
  }

  async expectTheSoundOfSavingsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.theSoundOfSavings), timeoutMs, soft);
  }

  async getInnerTextGiftBetterSound(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, SpecialOffersPage.L.giftBetterSound));
  }

  async expectGiftBetterSoundVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.giftBetterSound), timeoutMs, soft);
  }

  async clickNewMV6Gen2(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.newMV6Gen2));
  }

  async expectNewMV6Gen2Visible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.newMV6Gen2), timeoutMs, soft);
  }

  async clickMV7PodcastMicrophoneLearn(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.mV7PodcastMicrophoneLearn));
  }

  async expectMV7PodcastMicrophoneLearnVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.mV7PodcastMicrophoneLearn), timeoutMs, soft);
  }

  async clickNewMV88UsbCStereo(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.newMV88UsbCStereo));
  }

  async expectNewMV88UsbCStereoVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.newMV88UsbCStereo), timeoutMs, soft);
  }

  async clickSRH840AProfessionalStudioHeadphones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.sRH840AProfessionalStudioHeadphones));
  }

  async expectSRH840AProfessionalStudioHeadphonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.sRH840AProfessionalStudioHeadphones), timeoutMs, soft);
  }

  async clickSRH440AProfessionalStudioHeadphones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.sRH440AProfessionalStudioHeadphones));
  }

  async expectSRH440AProfessionalStudioHeadphonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.sRH440AProfessionalStudioHeadphones), timeoutMs, soft);
  }

  async clickPreviousSlide(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.previousSlide));
  }

  async doubleClickPreviousSlide(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.previousSlide));
  }

  async expectPreviousSlideVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.previousSlide), timeoutMs, soft);
  }

  async clickNextSlide(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.nextSlide));
  }

  async doubleClickNextSlide(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.nextSlide));
  }

  async expectNextSlideVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.nextSlide), timeoutMs, soft);
  }

  async getInnerTextHolidayBundles(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, SpecialOffersPage.L.holidayBundles));
  }

  async expectHolidayBundlesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.holidayBundles), timeoutMs, soft);
  }

  async clickSM4HomeRecordingMicrophone(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.sM4HomeRecordingMicrophone));
  }

  async expectSM4HomeRecordingMicrophoneVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.sM4HomeRecordingMicrophone), timeoutMs, soft);
  }

  async getInnerTextForContentCreators(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, SpecialOffersPage.L.forContentCreators));
  }

  async expectForContentCreatorsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.forContentCreators), timeoutMs, soft);
  }

  async clickNewMVX2UGen2(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.newMVX2UGen2));
  }

  async expectNewMVX2UGen2Visible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.newMVX2UGen2), timeoutMs, soft);
  }

  async clickMV7XXlrPodcastMicrophone(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.mV7XXlrPodcastMicrophone));
  }

  async expectMV7XXlrPodcastMicrophoneVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.mV7XXlrPodcastMicrophone), timeoutMs, soft);
  }

  async clickBestSellersSM7BVocal(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.bestSellersSM7BVocal));
  }

  async expectBestSellersSM7BVocalVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.bestSellersSM7BVocal), timeoutMs, soft);
  }

  async getInnerTextWhileStocksLast(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, SpecialOffersPage.L.whileStocksLast));
  }

  async expectWhileStocksLastVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.whileStocksLast), timeoutMs, soft);
  }

  async clickSRH240AProfessionalQualityHeadphones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.sRH240AProfessionalQualityHeadphones));
  }

  async expectSRH240AProfessionalQualityHeadphonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.sRH240AProfessionalQualityHeadphones), timeoutMs, soft);
  }

  async clickMoveMicOneSingleChannelWireless(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.moveMicOneSingleChannelWireless));
  }

  async expectMoveMicOneSingleChannelWirelessVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.moveMicOneSingleChannelWireless), timeoutMs, soft);
  }

  async clickMoveMicTwoTwoChannelWireless(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.moveMicTwoTwoChannelWireless));
  }

  async expectMoveMicTwoTwoChannelWirelessVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.moveMicTwoTwoChannelWireless), timeoutMs, soft);
  }

  async clickMoveMicReceiverWirelessReceiver(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.moveMicReceiverWirelessReceiver));
  }

  async expectMoveMicReceiverWirelessReceiverVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.moveMicReceiverWirelessReceiver), timeoutMs, soft);
  }

  async clickAonic3SoundIsolating(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.aonic3SoundIsolating));
  }

  async expectAonic3SoundIsolatingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.aonic3SoundIsolating), timeoutMs, soft);
  }

  async clickAonic4SoundIsolating(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.aonic4SoundIsolating));
  }

  async expectAonic4SoundIsolatingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.aonic4SoundIsolating), timeoutMs, soft);
  }

  async clickPGA58CardioidDynamicVocal(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.pGA58CardioidDynamicVocal));
  }

  async expectPGA58CardioidDynamicVocalVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.pGA58CardioidDynamicVocal), timeoutMs, soft);
  }

  async clickPreviousSlideButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.previousSlideButton));
  }

  async doubleClickPreviousSlideButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.previousSlideButton));
  }

  async expectPreviousSlideButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.previousSlideButton), timeoutMs, soft);
  }

  async clickNextSlideButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.nextSlideButton));
  }

  async doubleClickNextSlideButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.nextSlideButton));
  }

  async expectNextSlideButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.nextSlideButton), timeoutMs, soft);
  }

  async clickLinkToEnInLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInLink));
  }

  async expectLinkToEnInLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInLink), timeoutMs, soft);
  }

  async getInnerTextStayConnected(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, SpecialOffersPage.L.stayConnected));
  }

  async expectStayConnectedVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.stayConnected), timeoutMs, soft);
  }

  async clickLinkToEnInNewsletter(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInNewsletter));
  }

  async expectLinkToEnInNewsletterVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInNewsletter), timeoutMs, soft);
  }

  async clickProductsButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.productsButton));
  }

  async doubleClickProductsButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.productsButton));
  }

  async expectProductsButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.productsButton), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMicrophones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsMicrophones));
  }

  async expectLinkToEnInProductsMicrophonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsMicrophones), timeoutMs, soft);
  }

  async clickLinkToEnInProductsWirelessSystems(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsWirelessSystems));
  }

  async expectLinkToEnInProductsWirelessSystemsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsWirelessSystems), timeoutMs, soft);
  }

  async clickLinkToEnInProductsVideoConferencing(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsVideoConferencing));
  }

  async expectLinkToEnInProductsVideoConferencingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsVideoConferencing), timeoutMs, soft);
  }

  async clickLinkToEnInProductsHeadphones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsHeadphones));
  }

  async expectLinkToEnInProductsHeadphonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsHeadphones), timeoutMs, soft);
  }

  async clickLinkToEnInProductsEarphones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsEarphones));
  }

  async expectLinkToEnInProductsEarphonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsEarphones), timeoutMs, soft);
  }

  async clickLinkToEnInProductsInEarMonitoring(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsInEarMonitoring));
  }

  async expectLinkToEnInProductsInEarMonitoringVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsInEarMonitoring), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMixers(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsMixers));
  }

  async expectLinkToEnInProductsMixersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsMixers), timeoutMs, soft);
  }

  async clickLinkToEnInProductsAccessories(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsAccessories));
  }

  async expectLinkToEnInProductsAccessoriesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsAccessories), timeoutMs, soft);
  }

  async clickLinkToEnInProductsSoftware(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsSoftware));
  }

  async expectLinkToEnInProductsSoftwareVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsSoftware), timeoutMs, soft);
  }

  async clickLinkToEnInProducts(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProducts));
  }

  async expectLinkToEnInProductsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProducts), timeoutMs, soft);
  }

  async clickAboutShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.aboutShure));
  }

  async doubleClickAboutShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.aboutShure));
  }

  async expectAboutShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.aboutShure), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUs(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUs));
  }

  async expectLinkToEnInAboutUsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUs), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsHistory(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsHistory));
  }

  async expectLinkToEnInAboutUsHistoryVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsHistory), timeoutMs, soft);
  }

  async clickLinkToEnInCareers(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInCareers));
  }

  async expectLinkToEnInCareersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInCareers), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsTheMixMatters(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async expectLinkToEnInAboutUsTheMixMattersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsSustainability(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSustainability));
  }

  async expectLinkToEnInAboutUsSustainabilityVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSustainability), timeoutMs, soft);
  }

  async clickLinkToEnInPartners(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInPartners));
  }

  async expectLinkToEnInPartnersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInPartners), timeoutMs, soft);
  }

  async clickChangeCookiePreferences(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.changeCookiePreferences));
  }

  async expectChangeCookiePreferencesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.changeCookiePreferences), timeoutMs, soft);
  }

  async clickLinkToEnInLegalCandidatePrivacyPolicy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs, soft);
  }

  async clickInsightsEvents(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.insightsEvents));
  }

  async doubleClickInsightsEvents(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.insightsEvents));
  }

  async expectInsightsEventsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.insightsEvents), timeoutMs, soft);
  }

  async clickLinkToEnInInsights(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInInsights));
  }

  async expectLinkToEnInInsightsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInInsights), timeoutMs, soft);
  }

  async clickLinkToEnInNewsroom(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInNewsroom));
  }

  async expectLinkToEnInNewsroomVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInNewsroom), timeoutMs, soft);
  }

  async clickLinkToEnInEvents(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInEvents));
  }

  async expectLinkToEnInEventsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInEvents), timeoutMs, soft);
  }

  async clickLinkToEnInLivestream(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInLivestream));
  }

  async expectLinkToEnInLivestreamVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInLivestream), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsSpectrum(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSpectrum));
  }

  async expectLinkToEnInAboutUsSpectrumVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSpectrum), timeoutMs, soft);
  }

  async clickSupportButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.supportButton));
  }

  async doubleClickSupportButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.supportButton));
  }

  async expectSupportButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.supportButton), timeoutMs, soft);
  }

  async clickLinkToEnInSupportServiceRepair(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportServiceRepair));
  }

  async expectLinkToEnInSupportServiceRepairVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportServiceRepair), timeoutMs, soft);
  }

  async clickLinkToEnInSearch(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInSearch));
  }

  async expectLinkToEnInSearchVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInSearch), timeoutMs, soft);
  }

  async clickLinkToEnInSupportTools(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportTools));
  }

  async expectLinkToEnInSupportToolsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportTools), timeoutMs, soft);
  }

  async clickLinkToEnInShureAcademy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInShureAcademy));
  }

  async expectLinkToEnInShureAcademyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInShureAcademy), timeoutMs, soft);
  }

  async clickLinkToEnInSupportDownloadsSoftwareFirmwareArchive(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs, soft);
  }

  async clickLinkToEnInSupportWarranty(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportWarranty));
  }

  async expectLinkToEnInSupportWarrantyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportWarranty), timeoutMs, soft);
  }

  async clickLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsSecurity(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSecurity));
  }

  async expectLinkToEnInAboutUsSecurityVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSecurity), timeoutMs, soft);
  }

  async clickLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs, soft);
  }

  async clickLinkToEnInSupport(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupport));
  }

  async expectLinkToEnInSupportVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupport), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwFacebookComShureinc(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async expectLinkToHttpsWwwFacebookComShureincVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs, soft);
  }

  async clickLinkToHttpsTwitterComShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsTwitterComShure));
  }

  async expectLinkToHttpsTwitterComShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsTwitterComShure), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwInstagramComShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwInstagramComShure));
  }

  async expectLinkToHttpsWwwInstagramComShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwInstagramComShure), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwLinkedinComCompanyShureIncorporated(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs, soft);
  }

  async clickLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwYoutubeComUserShureinc(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwTiktokComShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwTiktokComShure));
  }

  async expectLinkToHttpsWwwTiktokComShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwTiktokComShure), timeoutMs, soft);
  }

  async clickLinkToEnInLegalPrivacy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalPrivacy));
  }

  async expectLinkToEnInLegalPrivacyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalPrivacy), timeoutMs, soft);
  }

  async clickLinkToEnInLegalTermsAndConditionsOfWebsiteUse(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs, soft);
  }

  async clickLinkToEnInLegal(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegal));
  }

  async expectLinkToEnInLegalVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegal), timeoutMs, soft);
  }

  async clickLinkToEnInLegalImprint(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalImprint));
  }

  async expectLinkToEnInLegalImprintVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalImprint), timeoutMs, soft);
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
    await expectPageTitle(this.page, 'Special Offers - Shure India', timeoutMs);
  }

  /** Repeats once per item in a repeating list/feed (3 occurrences captured) — pass itemText (any distinguishing text from the specific item/row/post) to target the right one. Example item text seen while recording: "USB Gaming Microphone", "Podcast Microphone", "Sound Isolating™ Earphones". */
  async clickProductColorButton(itemText: string): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...SpecialOffersPage.L.productColorButton, scopeText: itemText }));
  }

  async doubleClickProductColorButton(itemText: string): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, { ...SpecialOffersPage.L.productColorButton, scopeText: itemText }));
  }

  async expectProductColorButtonVisible(itemText: string, timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, { ...SpecialOffersPage.L.productColorButton, scopeText: itemText }), timeoutMs, soft);
  }


  async longPressSkipToContent(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.skipToContent));
  }

  async expectSkipToContentHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.skipToContent), expected, timeoutMs);
  }

  async expectSkipToContentContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.skipToContent), substring, timeoutMs);
  }

  async expectSkipToContentValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.skipToContent), value, timeoutMs);
  }

  async expectSkipToContentEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.skipToContent), count, timeoutMs);
  }

  async scrollSkipToContentIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.skipToContent));
  }

  async longPressIndia(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.india));
  }

  async expectIndiaHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.india), timeoutMs);
  }

  async expectIndiaText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.india), expected, timeoutMs);
  }

  async expectIndiaContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.india), substring, timeoutMs);
  }

  async expectIndiaValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.india), value, timeoutMs);
  }

  async expectIndiaEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.india), timeoutMs);
  }

  async expectIndiaDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.india), timeoutMs);
  }

  async expectIndiaChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.india), timeoutMs);
  }

  async expectIndiaUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.india), timeoutMs);
  }

  async expectIndiaFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.india), timeoutMs);
  }

  async expectIndiaCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.india), count, timeoutMs);
  }

  async scrollIndiaIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.india));
  }

  async doubleClickLinkToEnInPartnerLocator(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInPartnerLocator));
  }

  async longPressLinkToEnInPartnerLocator(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInPartnerLocator));
  }

  async expectLinkToEnInPartnerLocatorHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToEnInPartnerLocator), expected, timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToEnInPartnerLocator), substring, timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToEnInPartnerLocator), value, timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToEnInPartnerLocator), count, timeoutMs);
  }

  async scrollLinkToEnInPartnerLocatorIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInPartnerLocator));
  }

  async doubleClickLinkToHttpsCloudShureCom(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsCloudShureCom));
  }

  async longPressLinkToHttpsCloudShureCom(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsCloudShureCom));
  }

  async expectLinkToHttpsCloudShureComHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToHttpsCloudShureCom), expected, timeoutMs);
  }

  async expectLinkToHttpsCloudShureComContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToHttpsCloudShureCom), substring, timeoutMs);
  }

  async expectLinkToHttpsCloudShureComValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToHttpsCloudShureCom), value, timeoutMs);
  }

  async expectLinkToHttpsCloudShureComEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToHttpsCloudShureCom), count, timeoutMs);
  }

  async scrollLinkToHttpsCloudShureComIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsCloudShureCom));
  }

  async doubleClickLinkToEnIn(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnIn));
  }

  async longPressLinkToEnIn(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnIn));
  }

  async expectLinkToEnInHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToEnIn), expected, timeoutMs);
  }

  async expectLinkToEnInContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToEnIn), substring, timeoutMs);
  }

  async expectLinkToEnInValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToEnIn), value, timeoutMs);
  }

  async expectLinkToEnInEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToEnIn), count, timeoutMs);
  }

  async scrollLinkToEnInIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnIn));
  }

  async longPressProducts(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.products));
  }

  async expectProductsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.products), timeoutMs);
  }

  async expectProductsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.products), expected, timeoutMs);
  }

  async expectProductsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.products), substring, timeoutMs);
  }

  async expectProductsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.products), value, timeoutMs);
  }

  async expectProductsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.products), timeoutMs);
  }

  async expectProductsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.products), timeoutMs);
  }

  async expectProductsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.products), timeoutMs);
  }

  async expectProductsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.products), timeoutMs);
  }

  async expectProductsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.products), timeoutMs);
  }

  async expectProductsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.products), count, timeoutMs);
  }

  async scrollProductsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.products));
  }

  async longPressDiscover(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.discover));
  }

  async expectDiscoverHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.discover), timeoutMs);
  }

  async expectDiscoverText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.discover), expected, timeoutMs);
  }

  async expectDiscoverContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.discover), substring, timeoutMs);
  }

  async expectDiscoverValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.discover), value, timeoutMs);
  }

  async expectDiscoverEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.discover), timeoutMs);
  }

  async expectDiscoverDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.discover), timeoutMs);
  }

  async expectDiscoverChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.discover), timeoutMs);
  }

  async expectDiscoverUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.discover), timeoutMs);
  }

  async expectDiscoverFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.discover), timeoutMs);
  }

  async expectDiscoverCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.discover), count, timeoutMs);
  }

  async scrollDiscoverIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.discover));
  }

  async longPressSupport(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.support));
  }

  async expectSupportHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.support), timeoutMs);
  }

  async expectSupportText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.support), expected, timeoutMs);
  }

  async expectSupportContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.support), substring, timeoutMs);
  }

  async expectSupportValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.support), value, timeoutMs);
  }

  async expectSupportEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.support), timeoutMs);
  }

  async expectSupportDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.support), timeoutMs);
  }

  async expectSupportChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.support), timeoutMs);
  }

  async expectSupportUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.support), timeoutMs);
  }

  async expectSupportFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.support), timeoutMs);
  }

  async expectSupportCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.support), count, timeoutMs);
  }

  async scrollSupportIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.support));
  }

  async typeTextSearch(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, SpecialOffersPage.L.search), value);
  }

  async expectSearchHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.search), timeoutMs);
  }

  async expectSearchText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.search), expected, timeoutMs);
  }

  async expectSearchContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.search), substring, timeoutMs);
  }

  async expectSearchValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.search), value, timeoutMs);
  }

  async expectSearchEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.search), timeoutMs);
  }

  async expectSearchDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.search), timeoutMs);
  }

  async expectSearchChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.search), timeoutMs);
  }

  async expectSearchUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.search), timeoutMs);
  }

  async expectSearchFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.search), timeoutMs);
  }

  async expectSearchCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.search), count, timeoutMs);
  }

  async scrollSearchIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.search));
  }

  async doubleClickSearchIcon(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.searchIcon));
  }

  async longPressSearchIcon(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.searchIcon));
  }

  async expectSearchIconHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.searchIcon), expected, timeoutMs);
  }

  async expectSearchIconContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.searchIcon), substring, timeoutMs);
  }

  async expectSearchIconValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.searchIcon), value, timeoutMs);
  }

  async expectSearchIconEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.searchIcon), count, timeoutMs);
  }

  async scrollSearchIconIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.searchIcon));
  }

  async doubleClickEuBlackFridayHolidayDesktopWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.euBlackFridayHolidayDesktopWebp));
  }

  async longPressEuBlackFridayHolidayDesktopWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.euBlackFridayHolidayDesktopWebp));
  }

  async expectEuBlackFridayHolidayDesktopWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.euBlackFridayHolidayDesktopWebp), timeoutMs);
  }

  async expectEuBlackFridayHolidayDesktopWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.euBlackFridayHolidayDesktopWebp), expected, timeoutMs);
  }

  async expectEuBlackFridayHolidayDesktopWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.euBlackFridayHolidayDesktopWebp), substring, timeoutMs);
  }

  async expectEuBlackFridayHolidayDesktopWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.euBlackFridayHolidayDesktopWebp), value, timeoutMs);
  }

  async expectEuBlackFridayHolidayDesktopWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.euBlackFridayHolidayDesktopWebp), timeoutMs);
  }

  async expectEuBlackFridayHolidayDesktopWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.euBlackFridayHolidayDesktopWebp), timeoutMs);
  }

  async expectEuBlackFridayHolidayDesktopWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.euBlackFridayHolidayDesktopWebp), timeoutMs);
  }

  async expectEuBlackFridayHolidayDesktopWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.euBlackFridayHolidayDesktopWebp), timeoutMs);
  }

  async expectEuBlackFridayHolidayDesktopWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.euBlackFridayHolidayDesktopWebp), timeoutMs);
  }

  async expectEuBlackFridayHolidayDesktopWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.euBlackFridayHolidayDesktopWebp), count, timeoutMs);
  }

  async scrollEuBlackFridayHolidayDesktopWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.euBlackFridayHolidayDesktopWebp));
  }

  async clickTheSoundOfSavings(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.theSoundOfSavings));
  }

  async doubleClickTheSoundOfSavings(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.theSoundOfSavings));
  }

  async longPressTheSoundOfSavings(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.theSoundOfSavings));
  }

  async expectTheSoundOfSavingsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.theSoundOfSavings), timeoutMs);
  }

  async expectTheSoundOfSavingsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.theSoundOfSavings), expected, timeoutMs);
  }

  async expectTheSoundOfSavingsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.theSoundOfSavings), substring, timeoutMs);
  }

  async expectTheSoundOfSavingsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.theSoundOfSavings), value, timeoutMs);
  }

  async expectTheSoundOfSavingsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.theSoundOfSavings), timeoutMs);
  }

  async expectTheSoundOfSavingsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.theSoundOfSavings), timeoutMs);
  }

  async expectTheSoundOfSavingsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.theSoundOfSavings), timeoutMs);
  }

  async expectTheSoundOfSavingsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.theSoundOfSavings), timeoutMs);
  }

  async expectTheSoundOfSavingsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.theSoundOfSavings), timeoutMs);
  }

  async expectTheSoundOfSavingsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.theSoundOfSavings), count, timeoutMs);
  }

  async scrollTheSoundOfSavingsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.theSoundOfSavings));
  }

  async clickGiftBetterSound(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.giftBetterSound));
  }

  async doubleClickGiftBetterSound(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.giftBetterSound));
  }

  async longPressGiftBetterSound(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.giftBetterSound));
  }

  async expectGiftBetterSoundHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.giftBetterSound), timeoutMs);
  }

  async expectGiftBetterSoundText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.giftBetterSound), expected, timeoutMs);
  }

  async expectGiftBetterSoundContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.giftBetterSound), substring, timeoutMs);
  }

  async expectGiftBetterSoundValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.giftBetterSound), value, timeoutMs);
  }

  async expectGiftBetterSoundEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.giftBetterSound), timeoutMs);
  }

  async expectGiftBetterSoundDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.giftBetterSound), timeoutMs);
  }

  async expectGiftBetterSoundChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.giftBetterSound), timeoutMs);
  }

  async expectGiftBetterSoundUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.giftBetterSound), timeoutMs);
  }

  async expectGiftBetterSoundFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.giftBetterSound), timeoutMs);
  }

  async expectGiftBetterSoundCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.giftBetterSound), count, timeoutMs);
  }

  async scrollGiftBetterSoundIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.giftBetterSound));
  }

  async doubleClickNewMV6Gen2(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.newMV6Gen2));
  }

  async longPressNewMV6Gen2(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.newMV6Gen2));
  }

  async expectNewMV6Gen2Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.newMV6Gen2), timeoutMs);
  }

  async expectNewMV6Gen2Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.newMV6Gen2), expected, timeoutMs);
  }

  async expectNewMV6Gen2ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.newMV6Gen2), substring, timeoutMs);
  }

  async expectNewMV6Gen2Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.newMV6Gen2), value, timeoutMs);
  }

  async expectNewMV6Gen2Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.newMV6Gen2), timeoutMs);
  }

  async expectNewMV6Gen2Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.newMV6Gen2), timeoutMs);
  }

  async expectNewMV6Gen2Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.newMV6Gen2), timeoutMs);
  }

  async expectNewMV6Gen2Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.newMV6Gen2), timeoutMs);
  }

  async expectNewMV6Gen2Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.newMV6Gen2), timeoutMs);
  }

  async expectNewMV6Gen2Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.newMV6Gen2), count, timeoutMs);
  }

  async scrollNewMV6Gen2IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.newMV6Gen2));
  }

  async doubleClickMV7PodcastMicrophoneLearn(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.mV7PodcastMicrophoneLearn));
  }

  async longPressMV7PodcastMicrophoneLearn(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.mV7PodcastMicrophoneLearn));
  }

  async expectMV7PodcastMicrophoneLearnHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.mV7PodcastMicrophoneLearn), timeoutMs);
  }

  async expectMV7PodcastMicrophoneLearnText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.mV7PodcastMicrophoneLearn), expected, timeoutMs);
  }

  async expectMV7PodcastMicrophoneLearnContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.mV7PodcastMicrophoneLearn), substring, timeoutMs);
  }

  async expectMV7PodcastMicrophoneLearnValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.mV7PodcastMicrophoneLearn), value, timeoutMs);
  }

  async expectMV7PodcastMicrophoneLearnEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.mV7PodcastMicrophoneLearn), timeoutMs);
  }

  async expectMV7PodcastMicrophoneLearnDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.mV7PodcastMicrophoneLearn), timeoutMs);
  }

  async expectMV7PodcastMicrophoneLearnChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.mV7PodcastMicrophoneLearn), timeoutMs);
  }

  async expectMV7PodcastMicrophoneLearnUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.mV7PodcastMicrophoneLearn), timeoutMs);
  }

  async expectMV7PodcastMicrophoneLearnFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.mV7PodcastMicrophoneLearn), timeoutMs);
  }

  async expectMV7PodcastMicrophoneLearnCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.mV7PodcastMicrophoneLearn), count, timeoutMs);
  }

  async scrollMV7PodcastMicrophoneLearnIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.mV7PodcastMicrophoneLearn));
  }

  async doubleClickNewMV88UsbCStereo(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.newMV88UsbCStereo));
  }

  async longPressNewMV88UsbCStereo(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.newMV88UsbCStereo));
  }

  async expectNewMV88UsbCStereoHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.newMV88UsbCStereo), timeoutMs);
  }

  async expectNewMV88UsbCStereoText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.newMV88UsbCStereo), expected, timeoutMs);
  }

  async expectNewMV88UsbCStereoContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.newMV88UsbCStereo), substring, timeoutMs);
  }

  async expectNewMV88UsbCStereoValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.newMV88UsbCStereo), value, timeoutMs);
  }

  async expectNewMV88UsbCStereoEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.newMV88UsbCStereo), timeoutMs);
  }

  async expectNewMV88UsbCStereoDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.newMV88UsbCStereo), timeoutMs);
  }

  async expectNewMV88UsbCStereoChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.newMV88UsbCStereo), timeoutMs);
  }

  async expectNewMV88UsbCStereoUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.newMV88UsbCStereo), timeoutMs);
  }

  async expectNewMV88UsbCStereoFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.newMV88UsbCStereo), timeoutMs);
  }

  async expectNewMV88UsbCStereoCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.newMV88UsbCStereo), count, timeoutMs);
  }

  async scrollNewMV88UsbCStereoIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.newMV88UsbCStereo));
  }

  async doubleClickSRH840AProfessionalStudioHeadphones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.sRH840AProfessionalStudioHeadphones));
  }

  async longPressSRH840AProfessionalStudioHeadphones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.sRH840AProfessionalStudioHeadphones));
  }

  async expectSRH840AProfessionalStudioHeadphonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.sRH840AProfessionalStudioHeadphones), timeoutMs);
  }

  async expectSRH840AProfessionalStudioHeadphonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.sRH840AProfessionalStudioHeadphones), expected, timeoutMs);
  }

  async expectSRH840AProfessionalStudioHeadphonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.sRH840AProfessionalStudioHeadphones), substring, timeoutMs);
  }

  async expectSRH840AProfessionalStudioHeadphonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.sRH840AProfessionalStudioHeadphones), value, timeoutMs);
  }

  async expectSRH840AProfessionalStudioHeadphonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.sRH840AProfessionalStudioHeadphones), timeoutMs);
  }

  async expectSRH840AProfessionalStudioHeadphonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.sRH840AProfessionalStudioHeadphones), timeoutMs);
  }

  async expectSRH840AProfessionalStudioHeadphonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.sRH840AProfessionalStudioHeadphones), timeoutMs);
  }

  async expectSRH840AProfessionalStudioHeadphonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.sRH840AProfessionalStudioHeadphones), timeoutMs);
  }

  async expectSRH840AProfessionalStudioHeadphonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.sRH840AProfessionalStudioHeadphones), timeoutMs);
  }

  async expectSRH840AProfessionalStudioHeadphonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.sRH840AProfessionalStudioHeadphones), count, timeoutMs);
  }

  async scrollSRH840AProfessionalStudioHeadphonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.sRH840AProfessionalStudioHeadphones));
  }

  async doubleClickSRH440AProfessionalStudioHeadphones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.sRH440AProfessionalStudioHeadphones));
  }

  async longPressSRH440AProfessionalStudioHeadphones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.sRH440AProfessionalStudioHeadphones));
  }

  async expectSRH440AProfessionalStudioHeadphonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.sRH440AProfessionalStudioHeadphones), timeoutMs);
  }

  async expectSRH440AProfessionalStudioHeadphonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.sRH440AProfessionalStudioHeadphones), expected, timeoutMs);
  }

  async expectSRH440AProfessionalStudioHeadphonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.sRH440AProfessionalStudioHeadphones), substring, timeoutMs);
  }

  async expectSRH440AProfessionalStudioHeadphonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.sRH440AProfessionalStudioHeadphones), value, timeoutMs);
  }

  async expectSRH440AProfessionalStudioHeadphonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.sRH440AProfessionalStudioHeadphones), timeoutMs);
  }

  async expectSRH440AProfessionalStudioHeadphonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.sRH440AProfessionalStudioHeadphones), timeoutMs);
  }

  async expectSRH440AProfessionalStudioHeadphonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.sRH440AProfessionalStudioHeadphones), timeoutMs);
  }

  async expectSRH440AProfessionalStudioHeadphonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.sRH440AProfessionalStudioHeadphones), timeoutMs);
  }

  async expectSRH440AProfessionalStudioHeadphonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.sRH440AProfessionalStudioHeadphones), timeoutMs);
  }

  async expectSRH440AProfessionalStudioHeadphonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.sRH440AProfessionalStudioHeadphones), count, timeoutMs);
  }

  async scrollSRH440AProfessionalStudioHeadphonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.sRH440AProfessionalStudioHeadphones));
  }

  async longPressPreviousSlide(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.previousSlide));
  }

  async expectPreviousSlideHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.previousSlide), expected, timeoutMs);
  }

  async expectPreviousSlideContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.previousSlide), substring, timeoutMs);
  }

  async expectPreviousSlideValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.previousSlide), value, timeoutMs);
  }

  async expectPreviousSlideEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.previousSlide), count, timeoutMs);
  }

  async scrollPreviousSlideIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.previousSlide));
  }

  async longPressNextSlide(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.nextSlide));
  }

  async expectNextSlideHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.nextSlide), expected, timeoutMs);
  }

  async expectNextSlideContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.nextSlide), substring, timeoutMs);
  }

  async expectNextSlideValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.nextSlide), value, timeoutMs);
  }

  async expectNextSlideEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.nextSlide), count, timeoutMs);
  }

  async scrollNextSlideIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.nextSlide));
  }

  async clickHolidayBundles(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.holidayBundles));
  }

  async doubleClickHolidayBundles(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.holidayBundles));
  }

  async longPressHolidayBundles(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.holidayBundles));
  }

  async expectHolidayBundlesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.holidayBundles), timeoutMs);
  }

  async expectHolidayBundlesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.holidayBundles), expected, timeoutMs);
  }

  async expectHolidayBundlesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.holidayBundles), substring, timeoutMs);
  }

  async expectHolidayBundlesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.holidayBundles), value, timeoutMs);
  }

  async expectHolidayBundlesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.holidayBundles), timeoutMs);
  }

  async expectHolidayBundlesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.holidayBundles), timeoutMs);
  }

  async expectHolidayBundlesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.holidayBundles), timeoutMs);
  }

  async expectHolidayBundlesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.holidayBundles), timeoutMs);
  }

  async expectHolidayBundlesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.holidayBundles), timeoutMs);
  }

  async expectHolidayBundlesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.holidayBundles), count, timeoutMs);
  }

  async scrollHolidayBundlesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.holidayBundles));
  }

  async doubleClickSM4HomeRecordingMicrophone(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.sM4HomeRecordingMicrophone));
  }

  async longPressSM4HomeRecordingMicrophone(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.sM4HomeRecordingMicrophone));
  }

  async expectSM4HomeRecordingMicrophoneHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.sM4HomeRecordingMicrophone), timeoutMs);
  }

  async expectSM4HomeRecordingMicrophoneText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.sM4HomeRecordingMicrophone), expected, timeoutMs);
  }

  async expectSM4HomeRecordingMicrophoneContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.sM4HomeRecordingMicrophone), substring, timeoutMs);
  }

  async expectSM4HomeRecordingMicrophoneValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.sM4HomeRecordingMicrophone), value, timeoutMs);
  }

  async expectSM4HomeRecordingMicrophoneEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.sM4HomeRecordingMicrophone), timeoutMs);
  }

  async expectSM4HomeRecordingMicrophoneDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.sM4HomeRecordingMicrophone), timeoutMs);
  }

  async expectSM4HomeRecordingMicrophoneChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.sM4HomeRecordingMicrophone), timeoutMs);
  }

  async expectSM4HomeRecordingMicrophoneUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.sM4HomeRecordingMicrophone), timeoutMs);
  }

  async expectSM4HomeRecordingMicrophoneFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.sM4HomeRecordingMicrophone), timeoutMs);
  }

  async expectSM4HomeRecordingMicrophoneCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.sM4HomeRecordingMicrophone), count, timeoutMs);
  }

  async scrollSM4HomeRecordingMicrophoneIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.sM4HomeRecordingMicrophone));
  }

  async clickForContentCreators(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.forContentCreators));
  }

  async doubleClickForContentCreators(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.forContentCreators));
  }

  async longPressForContentCreators(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.forContentCreators));
  }

  async expectForContentCreatorsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.forContentCreators), timeoutMs);
  }

  async expectForContentCreatorsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.forContentCreators), expected, timeoutMs);
  }

  async expectForContentCreatorsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.forContentCreators), substring, timeoutMs);
  }

  async expectForContentCreatorsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.forContentCreators), value, timeoutMs);
  }

  async expectForContentCreatorsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.forContentCreators), timeoutMs);
  }

  async expectForContentCreatorsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.forContentCreators), timeoutMs);
  }

  async expectForContentCreatorsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.forContentCreators), timeoutMs);
  }

  async expectForContentCreatorsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.forContentCreators), timeoutMs);
  }

  async expectForContentCreatorsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.forContentCreators), timeoutMs);
  }

  async expectForContentCreatorsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.forContentCreators), count, timeoutMs);
  }

  async scrollForContentCreatorsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.forContentCreators));
  }

  async doubleClickNewMVX2UGen2(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.newMVX2UGen2));
  }

  async longPressNewMVX2UGen2(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.newMVX2UGen2));
  }

  async expectNewMVX2UGen2Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.newMVX2UGen2), timeoutMs);
  }

  async expectNewMVX2UGen2Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.newMVX2UGen2), expected, timeoutMs);
  }

  async expectNewMVX2UGen2ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.newMVX2UGen2), substring, timeoutMs);
  }

  async expectNewMVX2UGen2Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.newMVX2UGen2), value, timeoutMs);
  }

  async expectNewMVX2UGen2Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.newMVX2UGen2), timeoutMs);
  }

  async expectNewMVX2UGen2Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.newMVX2UGen2), timeoutMs);
  }

  async expectNewMVX2UGen2Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.newMVX2UGen2), timeoutMs);
  }

  async expectNewMVX2UGen2Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.newMVX2UGen2), timeoutMs);
  }

  async expectNewMVX2UGen2Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.newMVX2UGen2), timeoutMs);
  }

  async expectNewMVX2UGen2Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.newMVX2UGen2), count, timeoutMs);
  }

  async scrollNewMVX2UGen2IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.newMVX2UGen2));
  }

  async doubleClickMV7XXlrPodcastMicrophone(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.mV7XXlrPodcastMicrophone));
  }

  async longPressMV7XXlrPodcastMicrophone(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.mV7XXlrPodcastMicrophone));
  }

  async expectMV7XXlrPodcastMicrophoneHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.mV7XXlrPodcastMicrophone), timeoutMs);
  }

  async expectMV7XXlrPodcastMicrophoneText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.mV7XXlrPodcastMicrophone), expected, timeoutMs);
  }

  async expectMV7XXlrPodcastMicrophoneContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.mV7XXlrPodcastMicrophone), substring, timeoutMs);
  }

  async expectMV7XXlrPodcastMicrophoneValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.mV7XXlrPodcastMicrophone), value, timeoutMs);
  }

  async expectMV7XXlrPodcastMicrophoneEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.mV7XXlrPodcastMicrophone), timeoutMs);
  }

  async expectMV7XXlrPodcastMicrophoneDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.mV7XXlrPodcastMicrophone), timeoutMs);
  }

  async expectMV7XXlrPodcastMicrophoneChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.mV7XXlrPodcastMicrophone), timeoutMs);
  }

  async expectMV7XXlrPodcastMicrophoneUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.mV7XXlrPodcastMicrophone), timeoutMs);
  }

  async expectMV7XXlrPodcastMicrophoneFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.mV7XXlrPodcastMicrophone), timeoutMs);
  }

  async expectMV7XXlrPodcastMicrophoneCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.mV7XXlrPodcastMicrophone), count, timeoutMs);
  }

  async scrollMV7XXlrPodcastMicrophoneIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.mV7XXlrPodcastMicrophone));
  }

  async doubleClickBestSellersSM7BVocal(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.bestSellersSM7BVocal));
  }

  async longPressBestSellersSM7BVocal(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.bestSellersSM7BVocal));
  }

  async expectBestSellersSM7BVocalHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.bestSellersSM7BVocal), timeoutMs);
  }

  async expectBestSellersSM7BVocalText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.bestSellersSM7BVocal), expected, timeoutMs);
  }

  async expectBestSellersSM7BVocalContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.bestSellersSM7BVocal), substring, timeoutMs);
  }

  async expectBestSellersSM7BVocalValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.bestSellersSM7BVocal), value, timeoutMs);
  }

  async expectBestSellersSM7BVocalEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.bestSellersSM7BVocal), timeoutMs);
  }

  async expectBestSellersSM7BVocalDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.bestSellersSM7BVocal), timeoutMs);
  }

  async expectBestSellersSM7BVocalChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.bestSellersSM7BVocal), timeoutMs);
  }

  async expectBestSellersSM7BVocalUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.bestSellersSM7BVocal), timeoutMs);
  }

  async expectBestSellersSM7BVocalFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.bestSellersSM7BVocal), timeoutMs);
  }

  async expectBestSellersSM7BVocalCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.bestSellersSM7BVocal), count, timeoutMs);
  }

  async scrollBestSellersSM7BVocalIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.bestSellersSM7BVocal));
  }

  async clickWhileStocksLast(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.whileStocksLast));
  }

  async doubleClickWhileStocksLast(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.whileStocksLast));
  }

  async longPressWhileStocksLast(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.whileStocksLast));
  }

  async expectWhileStocksLastHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.whileStocksLast), timeoutMs);
  }

  async expectWhileStocksLastText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.whileStocksLast), expected, timeoutMs);
  }

  async expectWhileStocksLastContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.whileStocksLast), substring, timeoutMs);
  }

  async expectWhileStocksLastValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.whileStocksLast), value, timeoutMs);
  }

  async expectWhileStocksLastEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.whileStocksLast), timeoutMs);
  }

  async expectWhileStocksLastDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.whileStocksLast), timeoutMs);
  }

  async expectWhileStocksLastChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.whileStocksLast), timeoutMs);
  }

  async expectWhileStocksLastUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.whileStocksLast), timeoutMs);
  }

  async expectWhileStocksLastFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.whileStocksLast), timeoutMs);
  }

  async expectWhileStocksLastCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.whileStocksLast), count, timeoutMs);
  }

  async scrollWhileStocksLastIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.whileStocksLast));
  }

  async doubleClickSRH240AProfessionalQualityHeadphones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.sRH240AProfessionalQualityHeadphones));
  }

  async longPressSRH240AProfessionalQualityHeadphones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.sRH240AProfessionalQualityHeadphones));
  }

  async expectSRH240AProfessionalQualityHeadphonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.sRH240AProfessionalQualityHeadphones), timeoutMs);
  }

  async expectSRH240AProfessionalQualityHeadphonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.sRH240AProfessionalQualityHeadphones), expected, timeoutMs);
  }

  async expectSRH240AProfessionalQualityHeadphonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.sRH240AProfessionalQualityHeadphones), substring, timeoutMs);
  }

  async expectSRH240AProfessionalQualityHeadphonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.sRH240AProfessionalQualityHeadphones), value, timeoutMs);
  }

  async expectSRH240AProfessionalQualityHeadphonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.sRH240AProfessionalQualityHeadphones), timeoutMs);
  }

  async expectSRH240AProfessionalQualityHeadphonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.sRH240AProfessionalQualityHeadphones), timeoutMs);
  }

  async expectSRH240AProfessionalQualityHeadphonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.sRH240AProfessionalQualityHeadphones), timeoutMs);
  }

  async expectSRH240AProfessionalQualityHeadphonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.sRH240AProfessionalQualityHeadphones), timeoutMs);
  }

  async expectSRH240AProfessionalQualityHeadphonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.sRH240AProfessionalQualityHeadphones), timeoutMs);
  }

  async expectSRH240AProfessionalQualityHeadphonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.sRH240AProfessionalQualityHeadphones), count, timeoutMs);
  }

  async scrollSRH240AProfessionalQualityHeadphonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.sRH240AProfessionalQualityHeadphones));
  }

  async doubleClickMoveMicOneSingleChannelWireless(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.moveMicOneSingleChannelWireless));
  }

  async longPressMoveMicOneSingleChannelWireless(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.moveMicOneSingleChannelWireless));
  }

  async expectMoveMicOneSingleChannelWirelessHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.moveMicOneSingleChannelWireless), timeoutMs);
  }

  async expectMoveMicOneSingleChannelWirelessText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.moveMicOneSingleChannelWireless), expected, timeoutMs);
  }

  async expectMoveMicOneSingleChannelWirelessContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.moveMicOneSingleChannelWireless), substring, timeoutMs);
  }

  async expectMoveMicOneSingleChannelWirelessValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.moveMicOneSingleChannelWireless), value, timeoutMs);
  }

  async expectMoveMicOneSingleChannelWirelessEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.moveMicOneSingleChannelWireless), timeoutMs);
  }

  async expectMoveMicOneSingleChannelWirelessDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.moveMicOneSingleChannelWireless), timeoutMs);
  }

  async expectMoveMicOneSingleChannelWirelessChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.moveMicOneSingleChannelWireless), timeoutMs);
  }

  async expectMoveMicOneSingleChannelWirelessUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.moveMicOneSingleChannelWireless), timeoutMs);
  }

  async expectMoveMicOneSingleChannelWirelessFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.moveMicOneSingleChannelWireless), timeoutMs);
  }

  async expectMoveMicOneSingleChannelWirelessCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.moveMicOneSingleChannelWireless), count, timeoutMs);
  }

  async scrollMoveMicOneSingleChannelWirelessIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.moveMicOneSingleChannelWireless));
  }

  async doubleClickMoveMicTwoTwoChannelWireless(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.moveMicTwoTwoChannelWireless));
  }

  async longPressMoveMicTwoTwoChannelWireless(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.moveMicTwoTwoChannelWireless));
  }

  async expectMoveMicTwoTwoChannelWirelessHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.moveMicTwoTwoChannelWireless), timeoutMs);
  }

  async expectMoveMicTwoTwoChannelWirelessText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.moveMicTwoTwoChannelWireless), expected, timeoutMs);
  }

  async expectMoveMicTwoTwoChannelWirelessContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.moveMicTwoTwoChannelWireless), substring, timeoutMs);
  }

  async expectMoveMicTwoTwoChannelWirelessValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.moveMicTwoTwoChannelWireless), value, timeoutMs);
  }

  async expectMoveMicTwoTwoChannelWirelessEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.moveMicTwoTwoChannelWireless), timeoutMs);
  }

  async expectMoveMicTwoTwoChannelWirelessDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.moveMicTwoTwoChannelWireless), timeoutMs);
  }

  async expectMoveMicTwoTwoChannelWirelessChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.moveMicTwoTwoChannelWireless), timeoutMs);
  }

  async expectMoveMicTwoTwoChannelWirelessUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.moveMicTwoTwoChannelWireless), timeoutMs);
  }

  async expectMoveMicTwoTwoChannelWirelessFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.moveMicTwoTwoChannelWireless), timeoutMs);
  }

  async expectMoveMicTwoTwoChannelWirelessCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.moveMicTwoTwoChannelWireless), count, timeoutMs);
  }

  async scrollMoveMicTwoTwoChannelWirelessIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.moveMicTwoTwoChannelWireless));
  }

  async doubleClickMoveMicReceiverWirelessReceiver(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.moveMicReceiverWirelessReceiver));
  }

  async longPressMoveMicReceiverWirelessReceiver(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.moveMicReceiverWirelessReceiver));
  }

  async expectMoveMicReceiverWirelessReceiverHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.moveMicReceiverWirelessReceiver), timeoutMs);
  }

  async expectMoveMicReceiverWirelessReceiverText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.moveMicReceiverWirelessReceiver), expected, timeoutMs);
  }

  async expectMoveMicReceiverWirelessReceiverContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.moveMicReceiverWirelessReceiver), substring, timeoutMs);
  }

  async expectMoveMicReceiverWirelessReceiverValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.moveMicReceiverWirelessReceiver), value, timeoutMs);
  }

  async expectMoveMicReceiverWirelessReceiverEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.moveMicReceiverWirelessReceiver), timeoutMs);
  }

  async expectMoveMicReceiverWirelessReceiverDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.moveMicReceiverWirelessReceiver), timeoutMs);
  }

  async expectMoveMicReceiverWirelessReceiverChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.moveMicReceiverWirelessReceiver), timeoutMs);
  }

  async expectMoveMicReceiverWirelessReceiverUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.moveMicReceiverWirelessReceiver), timeoutMs);
  }

  async expectMoveMicReceiverWirelessReceiverFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.moveMicReceiverWirelessReceiver), timeoutMs);
  }

  async expectMoveMicReceiverWirelessReceiverCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.moveMicReceiverWirelessReceiver), count, timeoutMs);
  }

  async scrollMoveMicReceiverWirelessReceiverIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.moveMicReceiverWirelessReceiver));
  }

  async doubleClickAonic3SoundIsolating(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.aonic3SoundIsolating));
  }

  async longPressAonic3SoundIsolating(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.aonic3SoundIsolating));
  }

  async expectAonic3SoundIsolatingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.aonic3SoundIsolating), timeoutMs);
  }

  async expectAonic3SoundIsolatingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.aonic3SoundIsolating), expected, timeoutMs);
  }

  async expectAonic3SoundIsolatingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.aonic3SoundIsolating), substring, timeoutMs);
  }

  async expectAonic3SoundIsolatingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.aonic3SoundIsolating), value, timeoutMs);
  }

  async expectAonic3SoundIsolatingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.aonic3SoundIsolating), timeoutMs);
  }

  async expectAonic3SoundIsolatingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.aonic3SoundIsolating), timeoutMs);
  }

  async expectAonic3SoundIsolatingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.aonic3SoundIsolating), timeoutMs);
  }

  async expectAonic3SoundIsolatingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.aonic3SoundIsolating), timeoutMs);
  }

  async expectAonic3SoundIsolatingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.aonic3SoundIsolating), timeoutMs);
  }

  async expectAonic3SoundIsolatingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.aonic3SoundIsolating), count, timeoutMs);
  }

  async scrollAonic3SoundIsolatingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.aonic3SoundIsolating));
  }

  async doubleClickAonic4SoundIsolating(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.aonic4SoundIsolating));
  }

  async longPressAonic4SoundIsolating(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.aonic4SoundIsolating));
  }

  async expectAonic4SoundIsolatingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.aonic4SoundIsolating), timeoutMs);
  }

  async expectAonic4SoundIsolatingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.aonic4SoundIsolating), expected, timeoutMs);
  }

  async expectAonic4SoundIsolatingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.aonic4SoundIsolating), substring, timeoutMs);
  }

  async expectAonic4SoundIsolatingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.aonic4SoundIsolating), value, timeoutMs);
  }

  async expectAonic4SoundIsolatingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.aonic4SoundIsolating), timeoutMs);
  }

  async expectAonic4SoundIsolatingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.aonic4SoundIsolating), timeoutMs);
  }

  async expectAonic4SoundIsolatingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.aonic4SoundIsolating), timeoutMs);
  }

  async expectAonic4SoundIsolatingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.aonic4SoundIsolating), timeoutMs);
  }

  async expectAonic4SoundIsolatingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.aonic4SoundIsolating), timeoutMs);
  }

  async expectAonic4SoundIsolatingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.aonic4SoundIsolating), count, timeoutMs);
  }

  async scrollAonic4SoundIsolatingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.aonic4SoundIsolating));
  }

  async doubleClickPGA58CardioidDynamicVocal(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.pGA58CardioidDynamicVocal));
  }

  async longPressPGA58CardioidDynamicVocal(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.pGA58CardioidDynamicVocal));
  }

  async expectPGA58CardioidDynamicVocalHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.pGA58CardioidDynamicVocal), timeoutMs);
  }

  async expectPGA58CardioidDynamicVocalText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.pGA58CardioidDynamicVocal), expected, timeoutMs);
  }

  async expectPGA58CardioidDynamicVocalContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.pGA58CardioidDynamicVocal), substring, timeoutMs);
  }

  async expectPGA58CardioidDynamicVocalValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.pGA58CardioidDynamicVocal), value, timeoutMs);
  }

  async expectPGA58CardioidDynamicVocalEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.pGA58CardioidDynamicVocal), timeoutMs);
  }

  async expectPGA58CardioidDynamicVocalDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.pGA58CardioidDynamicVocal), timeoutMs);
  }

  async expectPGA58CardioidDynamicVocalChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.pGA58CardioidDynamicVocal), timeoutMs);
  }

  async expectPGA58CardioidDynamicVocalUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.pGA58CardioidDynamicVocal), timeoutMs);
  }

  async expectPGA58CardioidDynamicVocalFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.pGA58CardioidDynamicVocal), timeoutMs);
  }

  async expectPGA58CardioidDynamicVocalCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.pGA58CardioidDynamicVocal), count, timeoutMs);
  }

  async scrollPGA58CardioidDynamicVocalIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.pGA58CardioidDynamicVocal));
  }

  async longPressPreviousSlideButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.previousSlideButton));
  }

  async expectPreviousSlideButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.previousSlideButton), timeoutMs);
  }

  async expectPreviousSlideButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.previousSlideButton), expected, timeoutMs);
  }

  async expectPreviousSlideButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.previousSlideButton), substring, timeoutMs);
  }

  async expectPreviousSlideButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.previousSlideButton), value, timeoutMs);
  }

  async expectPreviousSlideButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.previousSlideButton), timeoutMs);
  }

  async expectPreviousSlideButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.previousSlideButton), timeoutMs);
  }

  async expectPreviousSlideButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.previousSlideButton), timeoutMs);
  }

  async expectPreviousSlideButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.previousSlideButton), timeoutMs);
  }

  async expectPreviousSlideButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.previousSlideButton), timeoutMs);
  }

  async expectPreviousSlideButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.previousSlideButton), count, timeoutMs);
  }

  async scrollPreviousSlideButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.previousSlideButton));
  }

  async longPressNextSlideButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.nextSlideButton));
  }

  async expectNextSlideButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.nextSlideButton), timeoutMs);
  }

  async expectNextSlideButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.nextSlideButton), expected, timeoutMs);
  }

  async expectNextSlideButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.nextSlideButton), substring, timeoutMs);
  }

  async expectNextSlideButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.nextSlideButton), value, timeoutMs);
  }

  async expectNextSlideButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.nextSlideButton), timeoutMs);
  }

  async expectNextSlideButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.nextSlideButton), timeoutMs);
  }

  async expectNextSlideButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.nextSlideButton), timeoutMs);
  }

  async expectNextSlideButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.nextSlideButton), timeoutMs);
  }

  async expectNextSlideButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.nextSlideButton), timeoutMs);
  }

  async expectNextSlideButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.nextSlideButton), count, timeoutMs);
  }

  async scrollNextSlideButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.nextSlideButton));
  }

  async doubleClickLinkToEnInLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInLink));
  }

  async longPressLinkToEnInLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInLink));
  }

  async expectLinkToEnInLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToEnInLink), expected, timeoutMs);
  }

  async expectLinkToEnInLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToEnInLink), substring, timeoutMs);
  }

  async expectLinkToEnInLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToEnInLink), value, timeoutMs);
  }

  async expectLinkToEnInLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToEnInLink), count, timeoutMs);
  }

  async scrollLinkToEnInLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInLink));
  }

  async clickStayConnected(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SpecialOffersPage.L.stayConnected));
  }

  async doubleClickStayConnected(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.stayConnected));
  }

  async longPressStayConnected(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.stayConnected));
  }

  async expectStayConnectedHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.stayConnected), expected, timeoutMs);
  }

  async expectStayConnectedContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.stayConnected), substring, timeoutMs);
  }

  async expectStayConnectedValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.stayConnected), value, timeoutMs);
  }

  async expectStayConnectedEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.stayConnected), count, timeoutMs);
  }

  async scrollStayConnectedIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.stayConnected));
  }

  async doubleClickLinkToEnInNewsletter(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInNewsletter));
  }

  async longPressLinkToEnInNewsletter(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInNewsletter));
  }

  async expectLinkToEnInNewsletterHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToEnInNewsletter), expected, timeoutMs);
  }

  async expectLinkToEnInNewsletterContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToEnInNewsletter), substring, timeoutMs);
  }

  async expectLinkToEnInNewsletterValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToEnInNewsletter), value, timeoutMs);
  }

  async expectLinkToEnInNewsletterEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToEnInNewsletter), count, timeoutMs);
  }

  async scrollLinkToEnInNewsletterIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInNewsletter));
  }

  async longPressProductsButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.productsButton));
  }

  async expectProductsButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.productsButton), expected, timeoutMs);
  }

  async expectProductsButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.productsButton), substring, timeoutMs);
  }

  async expectProductsButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.productsButton), value, timeoutMs);
  }

  async expectProductsButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.productsButton), count, timeoutMs);
  }

  async scrollProductsButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.productsButton));
  }

  async doubleClickLinkToEnInProductsMicrophones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsMicrophones));
  }

  async longPressLinkToEnInProductsMicrophones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsMicrophones));
  }

  async expectLinkToEnInProductsMicrophonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsMicrophones), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsMicrophones), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsMicrophones), value, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsMicrophones), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMicrophonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsMicrophones));
  }

  async doubleClickLinkToEnInProductsWirelessSystems(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsWirelessSystems));
  }

  async longPressLinkToEnInProductsWirelessSystems(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsWirelessSystems));
  }

  async expectLinkToEnInProductsWirelessSystemsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsWirelessSystems), expected, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsWirelessSystems), substring, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsWirelessSystems), value, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsWirelessSystems), count, timeoutMs);
  }

  async scrollLinkToEnInProductsWirelessSystemsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsWirelessSystems));
  }

  async doubleClickLinkToEnInProductsVideoConferencing(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsVideoConferencing));
  }

  async longPressLinkToEnInProductsVideoConferencing(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsVideoConferencing));
  }

  async expectLinkToEnInProductsVideoConferencingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsVideoConferencing), expected, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsVideoConferencing), substring, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsVideoConferencing), value, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsVideoConferencing), count, timeoutMs);
  }

  async scrollLinkToEnInProductsVideoConferencingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsVideoConferencing));
  }

  async doubleClickLinkToEnInProductsHeadphones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsHeadphones));
  }

  async longPressLinkToEnInProductsHeadphones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsHeadphones));
  }

  async expectLinkToEnInProductsHeadphonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsHeadphones), expected, timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsHeadphones), substring, timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsHeadphones), value, timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsHeadphones), count, timeoutMs);
  }

  async scrollLinkToEnInProductsHeadphonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsHeadphones));
  }

  async doubleClickLinkToEnInProductsEarphones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsEarphones));
  }

  async longPressLinkToEnInProductsEarphones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsEarphones));
  }

  async expectLinkToEnInProductsEarphonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsEarphones), expected, timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsEarphones), substring, timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsEarphones), value, timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsEarphones), count, timeoutMs);
  }

  async scrollLinkToEnInProductsEarphonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsEarphones));
  }

  async doubleClickLinkToEnInProductsInEarMonitoring(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsInEarMonitoring));
  }

  async longPressLinkToEnInProductsInEarMonitoring(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsInEarMonitoring));
  }

  async expectLinkToEnInProductsInEarMonitoringHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsInEarMonitoring), expected, timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsInEarMonitoring), substring, timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsInEarMonitoring), value, timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsInEarMonitoring), count, timeoutMs);
  }

  async scrollLinkToEnInProductsInEarMonitoringIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsInEarMonitoring));
  }

  async doubleClickLinkToEnInProductsMixers(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsMixers));
  }

  async longPressLinkToEnInProductsMixers(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsMixers));
  }

  async expectLinkToEnInProductsMixersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsMixers), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMixersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsMixers), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMixersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsMixers), value, timeoutMs);
  }

  async expectLinkToEnInProductsMixersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsMixers), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMixersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsMixers));
  }

  async doubleClickLinkToEnInProductsAccessories(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsAccessories));
  }

  async longPressLinkToEnInProductsAccessories(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsAccessories));
  }

  async expectLinkToEnInProductsAccessoriesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsAccessories), expected, timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsAccessories), substring, timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsAccessories), value, timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsAccessories), count, timeoutMs);
  }

  async scrollLinkToEnInProductsAccessoriesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsAccessories));
  }

  async doubleClickLinkToEnInProductsSoftware(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsSoftware));
  }

  async longPressLinkToEnInProductsSoftware(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsSoftware));
  }

  async expectLinkToEnInProductsSoftwareHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsSoftware), expected, timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsSoftware), substring, timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsSoftware), value, timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsSoftware), count, timeoutMs);
  }

  async scrollLinkToEnInProductsSoftwareIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProductsSoftware));
  }

  async doubleClickLinkToEnInProducts(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProducts));
  }

  async longPressLinkToEnInProducts(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProducts));
  }

  async expectLinkToEnInProductsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToEnInProducts), expected, timeoutMs);
  }

  async expectLinkToEnInProductsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToEnInProducts), substring, timeoutMs);
  }

  async expectLinkToEnInProductsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToEnInProducts), value, timeoutMs);
  }

  async expectLinkToEnInProductsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToEnInProducts), count, timeoutMs);
  }

  async scrollLinkToEnInProductsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInProducts));
  }

  async longPressAboutShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.aboutShure));
  }

  async expectAboutShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.aboutShure), expected, timeoutMs);
  }

  async expectAboutShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.aboutShure), substring, timeoutMs);
  }

  async expectAboutShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.aboutShure), value, timeoutMs);
  }

  async expectAboutShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.aboutShure), count, timeoutMs);
  }

  async scrollAboutShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.aboutShure));
  }

  async doubleClickLinkToEnInAboutUs(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUs));
  }

  async longPressLinkToEnInAboutUs(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUs));
  }

  async expectLinkToEnInAboutUsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUs), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUs), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUs), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUs), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUs));
  }

  async doubleClickLinkToEnInAboutUsHistory(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsHistory));
  }

  async longPressLinkToEnInAboutUsHistory(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsHistory));
  }

  async expectLinkToEnInAboutUsHistoryHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsHistory), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsHistory), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsHistory), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsHistory), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsHistoryIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsHistory));
  }

  async doubleClickLinkToEnInCareers(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInCareers));
  }

  async longPressLinkToEnInCareers(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInCareers));
  }

  async expectLinkToEnInCareersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToEnInCareers), expected, timeoutMs);
  }

  async expectLinkToEnInCareersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToEnInCareers), substring, timeoutMs);
  }

  async expectLinkToEnInCareersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToEnInCareers), value, timeoutMs);
  }

  async expectLinkToEnInCareersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToEnInCareers), count, timeoutMs);
  }

  async scrollLinkToEnInCareersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInCareers));
  }

  async doubleClickLinkToEnInAboutUsTheMixMatters(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async longPressLinkToEnInAboutUsTheMixMatters(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async expectLinkToEnInAboutUsTheMixMattersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsTheMixMatters), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsTheMixMatters), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsTheMixMatters), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsTheMixMatters), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsTheMixMattersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async doubleClickLinkToEnInAboutUsSustainability(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSustainability));
  }

  async longPressLinkToEnInAboutUsSustainability(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSustainability));
  }

  async expectLinkToEnInAboutUsSustainabilityHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSustainability), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSustainability), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSustainability), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSustainability), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsSustainabilityIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSustainability));
  }

  async doubleClickLinkToEnInPartners(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInPartners));
  }

  async longPressLinkToEnInPartners(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInPartners));
  }

  async expectLinkToEnInPartnersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToEnInPartners), expected, timeoutMs);
  }

  async expectLinkToEnInPartnersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToEnInPartners), substring, timeoutMs);
  }

  async expectLinkToEnInPartnersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToEnInPartners), value, timeoutMs);
  }

  async expectLinkToEnInPartnersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToEnInPartners), count, timeoutMs);
  }

  async scrollLinkToEnInPartnersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInPartners));
  }

  async doubleClickChangeCookiePreferences(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.changeCookiePreferences));
  }

  async longPressChangeCookiePreferences(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.changeCookiePreferences));
  }

  async expectChangeCookiePreferencesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.changeCookiePreferences), expected, timeoutMs);
  }

  async expectChangeCookiePreferencesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.changeCookiePreferences), substring, timeoutMs);
  }

  async expectChangeCookiePreferencesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.changeCookiePreferences), value, timeoutMs);
  }

  async expectChangeCookiePreferencesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.changeCookiePreferences), count, timeoutMs);
  }

  async scrollChangeCookiePreferencesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.changeCookiePreferences));
  }

  async doubleClickLinkToEnInLegalCandidatePrivacyPolicy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async longPressLinkToEnInLegalCandidatePrivacyPolicy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalCandidatePrivacyPolicy), expected, timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalCandidatePrivacyPolicy), substring, timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalCandidatePrivacyPolicy), value, timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalCandidatePrivacyPolicy), count, timeoutMs);
  }

  async scrollLinkToEnInLegalCandidatePrivacyPolicyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async longPressInsightsEvents(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.insightsEvents));
  }

  async expectInsightsEventsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.insightsEvents), expected, timeoutMs);
  }

  async expectInsightsEventsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.insightsEvents), substring, timeoutMs);
  }

  async expectInsightsEventsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.insightsEvents), value, timeoutMs);
  }

  async expectInsightsEventsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.insightsEvents), count, timeoutMs);
  }

  async scrollInsightsEventsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.insightsEvents));
  }

  async doubleClickLinkToEnInInsights(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInInsights));
  }

  async longPressLinkToEnInInsights(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInInsights));
  }

  async expectLinkToEnInInsightsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToEnInInsights), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToEnInInsights), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToEnInInsights), value, timeoutMs);
  }

  async expectLinkToEnInInsightsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToEnInInsights), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInInsights));
  }

  async doubleClickLinkToEnInNewsroom(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInNewsroom));
  }

  async longPressLinkToEnInNewsroom(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInNewsroom));
  }

  async expectLinkToEnInNewsroomHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToEnInNewsroom), expected, timeoutMs);
  }

  async expectLinkToEnInNewsroomContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToEnInNewsroom), substring, timeoutMs);
  }

  async expectLinkToEnInNewsroomValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToEnInNewsroom), value, timeoutMs);
  }

  async expectLinkToEnInNewsroomEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToEnInNewsroom), count, timeoutMs);
  }

  async scrollLinkToEnInNewsroomIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInNewsroom));
  }

  async doubleClickLinkToEnInEvents(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInEvents));
  }

  async longPressLinkToEnInEvents(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInEvents));
  }

  async expectLinkToEnInEventsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToEnInEvents), expected, timeoutMs);
  }

  async expectLinkToEnInEventsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToEnInEvents), substring, timeoutMs);
  }

  async expectLinkToEnInEventsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToEnInEvents), value, timeoutMs);
  }

  async expectLinkToEnInEventsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToEnInEvents), count, timeoutMs);
  }

  async scrollLinkToEnInEventsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInEvents));
  }

  async doubleClickLinkToEnInLivestream(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInLivestream));
  }

  async longPressLinkToEnInLivestream(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInLivestream));
  }

  async expectLinkToEnInLivestreamHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToEnInLivestream), expected, timeoutMs);
  }

  async expectLinkToEnInLivestreamContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToEnInLivestream), substring, timeoutMs);
  }

  async expectLinkToEnInLivestreamValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToEnInLivestream), value, timeoutMs);
  }

  async expectLinkToEnInLivestreamEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToEnInLivestream), count, timeoutMs);
  }

  async scrollLinkToEnInLivestreamIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInLivestream));
  }

  async doubleClickLinkToEnInAboutUsSpectrum(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSpectrum));
  }

  async longPressLinkToEnInAboutUsSpectrum(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSpectrum));
  }

  async expectLinkToEnInAboutUsSpectrumHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSpectrum), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSpectrum), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSpectrum), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSpectrum), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsSpectrumIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSpectrum));
  }

  async longPressSupportButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.supportButton));
  }

  async expectSupportButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.supportButton), expected, timeoutMs);
  }

  async expectSupportButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.supportButton), substring, timeoutMs);
  }

  async expectSupportButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.supportButton), value, timeoutMs);
  }

  async expectSupportButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.supportButton), count, timeoutMs);
  }

  async scrollSupportButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.supportButton));
  }

  async doubleClickLinkToEnInSupportServiceRepair(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportServiceRepair));
  }

  async longPressLinkToEnInSupportServiceRepair(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportServiceRepair));
  }

  async expectLinkToEnInSupportServiceRepairHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportServiceRepair), expected, timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportServiceRepair), substring, timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportServiceRepair), value, timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportServiceRepair), count, timeoutMs);
  }

  async scrollLinkToEnInSupportServiceRepairIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportServiceRepair));
  }

  async doubleClickLinkToEnInSearch(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInSearch));
  }

  async longPressLinkToEnInSearch(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInSearch));
  }

  async expectLinkToEnInSearchHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToEnInSearch), expected, timeoutMs);
  }

  async expectLinkToEnInSearchContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToEnInSearch), substring, timeoutMs);
  }

  async expectLinkToEnInSearchValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToEnInSearch), value, timeoutMs);
  }

  async expectLinkToEnInSearchEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToEnInSearch), count, timeoutMs);
  }

  async scrollLinkToEnInSearchIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInSearch));
  }

  async doubleClickLinkToEnInSupportTools(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportTools));
  }

  async longPressLinkToEnInSupportTools(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportTools));
  }

  async expectLinkToEnInSupportToolsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportTools), expected, timeoutMs);
  }

  async expectLinkToEnInSupportToolsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportTools), substring, timeoutMs);
  }

  async expectLinkToEnInSupportToolsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportTools), value, timeoutMs);
  }

  async expectLinkToEnInSupportToolsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportTools), count, timeoutMs);
  }

  async scrollLinkToEnInSupportToolsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportTools));
  }

  async doubleClickLinkToEnInShureAcademy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInShureAcademy));
  }

  async longPressLinkToEnInShureAcademy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInShureAcademy));
  }

  async expectLinkToEnInShureAcademyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToEnInShureAcademy), expected, timeoutMs);
  }

  async expectLinkToEnInShureAcademyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToEnInShureAcademy), substring, timeoutMs);
  }

  async expectLinkToEnInShureAcademyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToEnInShureAcademy), value, timeoutMs);
  }

  async expectLinkToEnInShureAcademyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToEnInShureAcademy), count, timeoutMs);
  }

  async scrollLinkToEnInShureAcademyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInShureAcademy));
  }

  async doubleClickLinkToEnInSupportDownloadsSoftwareFirmwareArchive(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async longPressLinkToEnInSupportDownloadsSoftwareFirmwareArchive(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), expected, timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), substring, timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), value, timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), count, timeoutMs);
  }

  async scrollLinkToEnInSupportDownloadsSoftwareFirmwareArchiveIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async doubleClickLinkToEnInSupportWarranty(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportWarranty));
  }

  async longPressLinkToEnInSupportWarranty(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportWarranty));
  }

  async expectLinkToEnInSupportWarrantyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportWarranty), expected, timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportWarranty), substring, timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportWarranty), value, timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportWarranty), count, timeoutMs);
  }

  async scrollLinkToEnInSupportWarrantyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupportWarranty));
  }

  async doubleClickLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async longPressLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), expected, timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), substring, timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), value, timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), count, timeoutMs);
  }

  async scrollLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async doubleClickLinkToEnInAboutUsSecurity(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSecurity));
  }

  async longPressLinkToEnInAboutUsSecurity(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSecurity));
  }

  async expectLinkToEnInAboutUsSecurityHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSecurity), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSecurity), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSecurity), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSecurity), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsSecurityIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInAboutUsSecurity));
  }

  async doubleClickLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async longPressLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), expected, timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), substring, timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), value, timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), count, timeoutMs);
  }

  async scrollLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async doubleClickLinkToEnInSupport(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupport));
  }

  async longPressLinkToEnInSupport(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupport));
  }

  async expectLinkToEnInSupportHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupport), expected, timeoutMs);
  }

  async expectLinkToEnInSupportContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupport), substring, timeoutMs);
  }

  async expectLinkToEnInSupportValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupport), value, timeoutMs);
  }

  async expectLinkToEnInSupportEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupport), count, timeoutMs);
  }

  async scrollLinkToEnInSupportIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInSupport));
  }

  async doubleClickLinkToHttpsWwwFacebookComShureinc(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async longPressLinkToHttpsWwwFacebookComShureinc(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async expectLinkToHttpsWwwFacebookComShureincHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwFacebookComShureinc), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwFacebookComShureinc), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwFacebookComShureinc), value, timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwFacebookComShureinc), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwFacebookComShureincIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async doubleClickLinkToHttpsTwitterComShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsTwitterComShure));
  }

  async longPressLinkToHttpsTwitterComShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsTwitterComShure));
  }

  async expectLinkToHttpsTwitterComShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToHttpsTwitterComShure), expected, timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToHttpsTwitterComShure), substring, timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToHttpsTwitterComShure), value, timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToHttpsTwitterComShure), count, timeoutMs);
  }

  async scrollLinkToHttpsTwitterComShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsTwitterComShure));
  }

  async doubleClickLinkToHttpsWwwInstagramComShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwInstagramComShure));
  }

  async longPressLinkToHttpsWwwInstagramComShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwInstagramComShure));
  }

  async expectLinkToHttpsWwwInstagramComShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwInstagramComShure), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwInstagramComShure), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwInstagramComShure), value, timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwInstagramComShure), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwInstagramComShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwInstagramComShure));
  }

  async doubleClickLinkToHttpsWwwLinkedinComCompanyShureIncorporated(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async longPressLinkToHttpsWwwLinkedinComCompanyShureIncorporated(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), value, timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwLinkedinComCompanyShureIncorporatedIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async doubleClickLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async longPressLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), expected, timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), substring, timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), value, timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), count, timeoutMs);
  }

  async scrollLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async doubleClickLinkToHttpsWwwYoutubeComUserShureinc(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async longPressLinkToHttpsWwwYoutubeComUserShureinc(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwYoutubeComUserShureinc), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwYoutubeComUserShureinc), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwYoutubeComUserShureinc), value, timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwYoutubeComUserShureinc), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwYoutubeComUserShureincIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async doubleClickLinkToHttpsWwwTiktokComShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwTiktokComShure));
  }

  async longPressLinkToHttpsWwwTiktokComShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwTiktokComShure));
  }

  async expectLinkToHttpsWwwTiktokComShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwTiktokComShure), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwTiktokComShure), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwTiktokComShure), value, timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwTiktokComShure), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwTiktokComShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToHttpsWwwTiktokComShure));
  }

  async doubleClickLinkToEnInLegalPrivacy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalPrivacy));
  }

  async longPressLinkToEnInLegalPrivacy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalPrivacy));
  }

  async expectLinkToEnInLegalPrivacyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalPrivacy), expected, timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalPrivacy), substring, timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalPrivacy), value, timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalPrivacy), count, timeoutMs);
  }

  async scrollLinkToEnInLegalPrivacyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalPrivacy));
  }

  async doubleClickLinkToEnInLegalTermsAndConditionsOfWebsiteUse(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async longPressLinkToEnInLegalTermsAndConditionsOfWebsiteUse(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), expected, timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), substring, timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), value, timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), count, timeoutMs);
  }

  async scrollLinkToEnInLegalTermsAndConditionsOfWebsiteUseIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async doubleClickLinkToEnInLegal(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegal));
  }

  async longPressLinkToEnInLegal(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegal));
  }

  async expectLinkToEnInLegalHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegal), expected, timeoutMs);
  }

  async expectLinkToEnInLegalContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegal), substring, timeoutMs);
  }

  async expectLinkToEnInLegalValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegal), value, timeoutMs);
  }

  async expectLinkToEnInLegalEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegal), count, timeoutMs);
  }

  async scrollLinkToEnInLegalIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegal));
  }

  async doubleClickLinkToEnInLegalImprint(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalImprint));
  }

  async longPressLinkToEnInLegalImprint(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalImprint));
  }

  async expectLinkToEnInLegalImprintHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalImprint), expected, timeoutMs);
  }

  async expectLinkToEnInLegalImprintContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalImprint), substring, timeoutMs);
  }

  async expectLinkToEnInLegalImprintValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalImprint), value, timeoutMs);
  }

  async expectLinkToEnInLegalImprintEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalImprint), count, timeoutMs);
  }

  async scrollLinkToEnInLegalImprintIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.linkToEnInLegalImprint));
  }

  async longPressProductColorButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SpecialOffersPage.L.productColorButton));
  }

  async expectProductColorButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SpecialOffersPage.L.productColorButton), timeoutMs);
  }

  async expectProductColorButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SpecialOffersPage.L.productColorButton), expected, timeoutMs);
  }

  async expectProductColorButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SpecialOffersPage.L.productColorButton), substring, timeoutMs);
  }

  async expectProductColorButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SpecialOffersPage.L.productColorButton), value, timeoutMs);
  }

  async expectProductColorButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SpecialOffersPage.L.productColorButton), timeoutMs);
  }

  async expectProductColorButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SpecialOffersPage.L.productColorButton), timeoutMs);
  }

  async expectProductColorButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SpecialOffersPage.L.productColorButton), timeoutMs);
  }

  async expectProductColorButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SpecialOffersPage.L.productColorButton), timeoutMs);
  }

  async expectProductColorButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SpecialOffersPage.L.productColorButton), timeoutMs);
  }

  async expectProductColorButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SpecialOffersPage.L.productColorButton), count, timeoutMs);
  }

  async scrollProductColorButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SpecialOffersPage.L.productColorButton));
  }

}
