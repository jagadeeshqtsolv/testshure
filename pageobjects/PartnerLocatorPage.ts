import type { Locator, Page } from "@playwright/test";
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

export class PartnerLocatorPage {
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
    searchByCityState: { strategy: 'css' as const, value: '#search[name="search"]', role: 'textbox', actionKind: 'textbox' as const },
    partnerLocatorBuyQuick: { strategy: 'role' as const, value: 'Partner Locator Buy Quick Filter Button', role: 'button', actionKind: 'button' as const },
    partnerLocatorRentQuick: { strategy: 'role' as const, value: 'Partner Locator Rent Quick Filter Button', role: 'button', actionKind: 'button' as const },
    partnerLocatorInstall: { strategy: 'role' as const, value: 'Partner Locator Install & Manage Quick Filter Button', role: 'button', actionKind: 'button' as const },
    partnerLocatorServiceQuick: { strategy: 'role' as const, value: 'Partner Locator Service Quick Filter Button', role: 'button', actionKind: 'button' as const },
    distributorSunInfonetPvt: { strategy: 'css' as const, value: '#store-a0DUy000006LqKIMA0', role: 'button', actionKind: 'button' as const },
    a: { strategy: 'role' as const, value: '9111-49808905', role: 'link', actionKind: 'link' as const },
    website: { strategy: 'role' as const, value: 'Website', role: 'link', actionKind: 'link' as const },
    linkToHttpsMapsGoogleComQ28410797724884: { strategy: 'role' as const, value: 'Link to https://maps.google.com?q=28.41079,77.24884', role: 'link', actionKind: 'link' as const },
    mapCameraControls: { strategy: 'role' as const, value: 'Map camera controls', role: 'button', actionKind: 'button' as const },
    openThisAreaIn: { strategy: 'role' as const, value: 'Open this area in Google Maps (opens a new window)', role: 'link', actionKind: 'link' as const },
    termsOpensInNew: { strategy: 'role' as const, value: 'Terms (opens in new tab)', role: 'link', actionKind: 'link' as const },
    resources: { strategy: 'role' as const, value: 'Resources', role: 'heading', level: 2, actionKind: 'text' as const },
    linkToEnInPartners: { strategy: 'role' as const, value: 'Link to /en-IN/partners', role: 'link', actionKind: 'link' as const },
    shureAudioPartners: { strategy: 'role' as const, value: 'Shure Audio Partners', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInPartnersLink: { strategy: 'role' as const, value: 'Link to /en-IN/partners', role: 'link', actionKind: 'link' as const },
    linkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirst: { strategy: 'role' as const, value: 'Link to /en-IN/insights/shure-authorized-resellers-putting-quality-and-service-first', role: 'link', actionKind: 'link' as const },
    antiCounterfeit: { strategy: 'role' as const, value: 'Anti Counterfeit', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstLink: { strategy: 'role' as const, value: 'Link to /en-IN/insights/shure-authorized-resellers-putting-quality-and-service-first', role: 'link', actionKind: 'link' as const },
    linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs: { strategy: 'role' as const, value: 'Link to https://service.shure.com/s/contact-us?language=en_US&region=en-US', role: 'link', actionKind: 'link' as const },
    contactShure: { strategy: 'role' as const, value: 'Contact Shure', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLink: { strategy: 'role' as const, value: 'Link to https://service.shure.com/s/contact-us?language=en_US&region=en-US', role: 'link', actionKind: 'link' as const },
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
    linkToEnInPartnersLinkToEnInPartners: { strategy: 'role' as const, value: 'Link to /en-IN/partners', role: 'link', actionKind: 'link' as const },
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
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.skipToContent));
  }

  async doubleClickSkipToContent(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.skipToContent));
  }

  async expectSkipToContentVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.skipToContent), timeoutMs, soft);
  }

  async clickIndia(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.india));
  }

  async doubleClickIndia(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.india));
  }

  async expectIndiaVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.india), timeoutMs, soft);
  }

  async clickLinkToEnInPartnerLocator(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnerLocator));
  }

  async expectLinkToEnInPartnerLocatorVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnerLocator), timeoutMs, soft);
  }

  async clickLinkToHttpsCloudShureCom(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsCloudShureCom));
  }

  async expectLinkToHttpsCloudShureComVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsCloudShureCom), timeoutMs, soft);
  }

  async clickLinkToEnIn(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnIn));
  }

  async expectLinkToEnInVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnIn), timeoutMs, soft);
  }

  async clickProducts(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.products));
  }

  async doubleClickProducts(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.products));
  }

  async expectProductsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.products), timeoutMs, soft);
  }

  async clickDiscover(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.discover));
  }

  async doubleClickDiscover(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.discover));
  }

  async expectDiscoverVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.discover), timeoutMs, soft);
  }

  async clickSupport(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.support));
  }

  async doubleClickSupport(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.support));
  }

  async expectSupportVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.support), timeoutMs, soft);
  }

  async fillSearch(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, PartnerLocatorPage.L.search), value);
  }

  async clearSearch(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, PartnerLocatorPage.L.search));
  }

  async getSearchValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, PartnerLocatorPage.L.search));
  }

  async expectSearchVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.search), timeoutMs, soft);
  }

  async clickSearchIcon(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.searchIcon));
  }

  async expectSearchIconVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.searchIcon), timeoutMs, soft);
  }

  async fillSearchByCityState(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, PartnerLocatorPage.L.searchByCityState), value);
  }

  async clearSearchByCityState(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, PartnerLocatorPage.L.searchByCityState));
  }

  async getSearchByCityStateValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, PartnerLocatorPage.L.searchByCityState));
  }

  async expectSearchByCityStateVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.searchByCityState), timeoutMs, soft);
  }

  async clickPartnerLocatorBuyQuick(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorBuyQuick));
  }

  async doubleClickPartnerLocatorBuyQuick(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorBuyQuick));
  }

  async expectPartnerLocatorBuyQuickVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorBuyQuick), timeoutMs, soft);
  }

  async clickPartnerLocatorRentQuick(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorRentQuick));
  }

  async doubleClickPartnerLocatorRentQuick(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorRentQuick));
  }

  async expectPartnerLocatorRentQuickVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorRentQuick), timeoutMs, soft);
  }

  async clickPartnerLocatorInstall(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorInstall));
  }

  async doubleClickPartnerLocatorInstall(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorInstall));
  }

  async expectPartnerLocatorInstallVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorInstall), timeoutMs, soft);
  }

  async clickPartnerLocatorServiceQuick(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorServiceQuick));
  }

  async doubleClickPartnerLocatorServiceQuick(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorServiceQuick));
  }

  async expectPartnerLocatorServiceQuickVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorServiceQuick), timeoutMs, soft);
  }

  async clickDistributorSunInfonetPvt(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.distributorSunInfonetPvt));
  }

  async doubleClickDistributorSunInfonetPvt(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.distributorSunInfonetPvt));
  }

  async expectDistributorSunInfonetPvtVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.distributorSunInfonetPvt), timeoutMs, soft);
  }

  async clickA(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.a));
  }

  async expectAVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.a), timeoutMs, soft);
  }

  async clickWebsite(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.website));
  }

  async expectWebsiteVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.website), timeoutMs, soft);
  }

  async clickLinkToHttpsMapsGoogleComQ28410797724884(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsMapsGoogleComQ28410797724884));
  }

  async expectLinkToHttpsMapsGoogleComQ28410797724884Visible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsMapsGoogleComQ28410797724884), timeoutMs, soft);
  }

  async clickMapCameraControls(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.mapCameraControls));
  }

  async doubleClickMapCameraControls(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.mapCameraControls));
  }

  async expectMapCameraControlsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.mapCameraControls), timeoutMs, soft);
  }

  async clickOpenThisAreaIn(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.openThisAreaIn));
  }

  async expectOpenThisAreaInVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.openThisAreaIn), timeoutMs, soft);
  }

  async clickTermsOpensInNew(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.termsOpensInNew));
  }

  async expectTermsOpensInNewVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.termsOpensInNew), timeoutMs, soft);
  }

  async getInnerTextResources(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, PartnerLocatorPage.L.resources));
  }

  async expectResourcesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.resources), timeoutMs, soft);
  }

  async clickLinkToEnInPartners(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartners));
  }

  async expectLinkToEnInPartnersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartners), timeoutMs, soft);
  }

  async getInnerTextShureAudioPartners(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, PartnerLocatorPage.L.shureAudioPartners));
  }

  async expectShureAudioPartnersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.shureAudioPartners), timeoutMs, soft);
  }

  async clickLinkToEnInPartnersLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnersLink));
  }

  async expectLinkToEnInPartnersLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnersLink), timeoutMs, soft);
  }

  async clickLinkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirst(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirst));
  }

  async expectLinkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirst), timeoutMs, soft);
  }

  async getInnerTextAntiCounterfeit(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, PartnerLocatorPage.L.antiCounterfeit));
  }

  async expectAntiCounterfeitVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.antiCounterfeit), timeoutMs, soft);
  }

  async clickLinkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstLink));
  }

  async expectLinkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstLink), timeoutMs, soft);
  }

  /** "Link to https://service.shure.com/s/contact-us?language=en_US&region=en-US" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). No distinguishing context was found between occurrences — check the page manually to know which is which. */
  async clickLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...PartnerLocatorPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs, index }), undefined, index !== undefined);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...PartnerLocatorPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs, index }), timeoutMs, soft, index !== undefined);
  }

  async getInnerTextContactShure(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, PartnerLocatorPage.L.contactShure));
  }

  async expectContactShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.contactShure), timeoutMs, soft);
  }

  async clickLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLink));
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLink), timeoutMs, soft);
  }

  async clickLinkToEnInLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLink));
  }

  async expectLinkToEnInLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLink), timeoutMs, soft);
  }

  async getInnerTextStayConnected(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, PartnerLocatorPage.L.stayConnected));
  }

  async expectStayConnectedVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.stayConnected), timeoutMs, soft);
  }

  async clickLinkToEnInNewsletter(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInNewsletter));
  }

  async expectLinkToEnInNewsletterVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInNewsletter), timeoutMs, soft);
  }

  async clickProductsButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.productsButton));
  }

  async doubleClickProductsButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.productsButton));
  }

  async expectProductsButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.productsButton), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMicrophones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsMicrophones));
  }

  async expectLinkToEnInProductsMicrophonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsMicrophones), timeoutMs, soft);
  }

  async clickLinkToEnInProductsWirelessSystems(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsWirelessSystems));
  }

  async expectLinkToEnInProductsWirelessSystemsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsWirelessSystems), timeoutMs, soft);
  }

  async clickLinkToEnInProductsVideoConferencing(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsVideoConferencing));
  }

  async expectLinkToEnInProductsVideoConferencingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsVideoConferencing), timeoutMs, soft);
  }

  async clickLinkToEnInProductsHeadphones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsHeadphones));
  }

  async expectLinkToEnInProductsHeadphonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsHeadphones), timeoutMs, soft);
  }

  async clickLinkToEnInProductsEarphones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsEarphones));
  }

  async expectLinkToEnInProductsEarphonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsEarphones), timeoutMs, soft);
  }

  async clickLinkToEnInProductsInEarMonitoring(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsInEarMonitoring));
  }

  async expectLinkToEnInProductsInEarMonitoringVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsInEarMonitoring), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMixers(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsMixers));
  }

  async expectLinkToEnInProductsMixersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsMixers), timeoutMs, soft);
  }

  async clickLinkToEnInProductsAccessories(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsAccessories));
  }

  async expectLinkToEnInProductsAccessoriesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsAccessories), timeoutMs, soft);
  }

  async clickLinkToEnInProductsSoftware(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsSoftware));
  }

  async expectLinkToEnInProductsSoftwareVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsSoftware), timeoutMs, soft);
  }

  async clickLinkToEnInProducts(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProducts));
  }

  async expectLinkToEnInProductsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProducts), timeoutMs, soft);
  }

  async clickAboutShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.aboutShure));
  }

  async doubleClickAboutShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.aboutShure));
  }

  async expectAboutShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.aboutShure), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUs(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUs));
  }

  async expectLinkToEnInAboutUsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUs), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsHistory(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsHistory));
  }

  async expectLinkToEnInAboutUsHistoryVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsHistory), timeoutMs, soft);
  }

  async clickLinkToEnInCareers(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInCareers));
  }

  async expectLinkToEnInCareersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInCareers), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsTheMixMatters(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async expectLinkToEnInAboutUsTheMixMattersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsSustainability(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSustainability));
  }

  async expectLinkToEnInAboutUsSustainabilityVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSustainability), timeoutMs, soft);
  }

  async clickLinkToEnInPartnersLinkToEnInPartners(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnersLinkToEnInPartners));
  }

  async expectLinkToEnInPartnersLinkToEnInPartnersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnersLinkToEnInPartners), timeoutMs, soft);
  }

  async clickChangeCookiePreferences(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.changeCookiePreferences));
  }

  async expectChangeCookiePreferencesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.changeCookiePreferences), timeoutMs, soft);
  }

  async clickLinkToEnInLegalCandidatePrivacyPolicy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs, soft);
  }

  async clickInsightsEvents(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.insightsEvents));
  }

  async doubleClickInsightsEvents(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.insightsEvents));
  }

  async expectInsightsEventsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.insightsEvents), timeoutMs, soft);
  }

  async clickLinkToEnInInsights(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsights));
  }

  async expectLinkToEnInInsightsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsights), timeoutMs, soft);
  }

  async clickLinkToEnInNewsroom(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInNewsroom));
  }

  async expectLinkToEnInNewsroomVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInNewsroom), timeoutMs, soft);
  }

  async clickLinkToEnInEvents(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInEvents));
  }

  async expectLinkToEnInEventsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInEvents), timeoutMs, soft);
  }

  async clickLinkToEnInLivestream(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLivestream));
  }

  async expectLinkToEnInLivestreamVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLivestream), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsSpectrum(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSpectrum));
  }

  async expectLinkToEnInAboutUsSpectrumVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSpectrum), timeoutMs, soft);
  }

  async clickSupportButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.supportButton));
  }

  async doubleClickSupportButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.supportButton));
  }

  async expectSupportButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.supportButton), timeoutMs, soft);
  }

  async clickLinkToEnInSupportServiceRepair(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportServiceRepair));
  }

  async expectLinkToEnInSupportServiceRepairVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportServiceRepair), timeoutMs, soft);
  }

  async clickLinkToEnInSearch(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSearch));
  }

  async expectLinkToEnInSearchVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSearch), timeoutMs, soft);
  }

  async clickLinkToEnInSupportTools(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportTools));
  }

  async expectLinkToEnInSupportToolsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportTools), timeoutMs, soft);
  }

  async clickLinkToEnInShureAcademy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInShureAcademy));
  }

  async expectLinkToEnInShureAcademyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInShureAcademy), timeoutMs, soft);
  }

  async clickLinkToEnInSupportDownloadsSoftwareFirmwareArchive(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs, soft);
  }

  async clickLinkToEnInSupportWarranty(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportWarranty));
  }

  async expectLinkToEnInSupportWarrantyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportWarranty), timeoutMs, soft);
  }

  async clickLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsSecurity(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSecurity));
  }

  async expectLinkToEnInAboutUsSecurityVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSecurity), timeoutMs, soft);
  }

  async clickLinkToEnInSupport(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupport));
  }

  async expectLinkToEnInSupportVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupport), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwFacebookComShureinc(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async expectLinkToHttpsWwwFacebookComShureincVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs, soft);
  }

  async clickLinkToHttpsTwitterComShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsTwitterComShure));
  }

  async expectLinkToHttpsTwitterComShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsTwitterComShure), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwInstagramComShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwInstagramComShure));
  }

  async expectLinkToHttpsWwwInstagramComShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwInstagramComShure), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwLinkedinComCompanyShureIncorporated(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs, soft);
  }

  async clickLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwYoutubeComUserShureinc(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwTiktokComShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwTiktokComShure));
  }

  async expectLinkToHttpsWwwTiktokComShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwTiktokComShure), timeoutMs, soft);
  }

  async clickLinkToEnInLegalPrivacy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalPrivacy));
  }

  async expectLinkToEnInLegalPrivacyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalPrivacy), timeoutMs, soft);
  }

  async clickLinkToEnInLegalTermsAndConditionsOfWebsiteUse(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs, soft);
  }

  async clickLinkToEnInLegal(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegal));
  }

  async expectLinkToEnInLegalVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegal), timeoutMs, soft);
  }

  async clickLinkToEnInLegalImprint(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalImprint));
  }

  async expectLinkToEnInLegalImprintVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalImprint), timeoutMs, soft);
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
    await expectPageTitle(this.page, 'Find a Partner Near You - Shure India', timeoutMs);
  }


  async longPressSkipToContent(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.skipToContent));
  }

  async expectSkipToContentHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.skipToContent), expected, timeoutMs);
  }

  async expectSkipToContentContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.skipToContent), substring, timeoutMs);
  }

  async expectSkipToContentValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.skipToContent), value, timeoutMs);
  }

  async expectSkipToContentEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.skipToContent), count, timeoutMs);
  }

  async scrollSkipToContentIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.skipToContent));
  }

  async longPressIndia(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.india));
  }

  async expectIndiaHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.india), timeoutMs);
  }

  async expectIndiaText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.india), expected, timeoutMs);
  }

  async expectIndiaContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.india), substring, timeoutMs);
  }

  async expectIndiaValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.india), value, timeoutMs);
  }

  async expectIndiaEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.india), timeoutMs);
  }

  async expectIndiaDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.india), timeoutMs);
  }

  async expectIndiaChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.india), timeoutMs);
  }

  async expectIndiaUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.india), timeoutMs);
  }

  async expectIndiaFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.india), timeoutMs);
  }

  async expectIndiaCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.india), count, timeoutMs);
  }

  async scrollIndiaIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.india));
  }

  async doubleClickLinkToEnInPartnerLocator(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnerLocator));
  }

  async longPressLinkToEnInPartnerLocator(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnerLocator));
  }

  async expectLinkToEnInPartnerLocatorHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnerLocator), expected, timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnerLocator), substring, timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnerLocator), value, timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnerLocator), count, timeoutMs);
  }

  async scrollLinkToEnInPartnerLocatorIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnerLocator));
  }

  async doubleClickLinkToHttpsCloudShureCom(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsCloudShureCom));
  }

  async longPressLinkToHttpsCloudShureCom(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsCloudShureCom));
  }

  async expectLinkToHttpsCloudShureComHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsCloudShureCom), expected, timeoutMs);
  }

  async expectLinkToHttpsCloudShureComContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsCloudShureCom), substring, timeoutMs);
  }

  async expectLinkToHttpsCloudShureComValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsCloudShureCom), value, timeoutMs);
  }

  async expectLinkToHttpsCloudShureComEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsCloudShureCom), count, timeoutMs);
  }

  async scrollLinkToHttpsCloudShureComIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsCloudShureCom));
  }

  async doubleClickLinkToEnIn(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnIn));
  }

  async longPressLinkToEnIn(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnIn));
  }

  async expectLinkToEnInHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnIn), expected, timeoutMs);
  }

  async expectLinkToEnInContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnIn), substring, timeoutMs);
  }

  async expectLinkToEnInValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnIn), value, timeoutMs);
  }

  async expectLinkToEnInEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnIn), count, timeoutMs);
  }

  async scrollLinkToEnInIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnIn));
  }

  async longPressProducts(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.products));
  }

  async expectProductsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.products), timeoutMs);
  }

  async expectProductsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.products), expected, timeoutMs);
  }

  async expectProductsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.products), substring, timeoutMs);
  }

  async expectProductsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.products), value, timeoutMs);
  }

  async expectProductsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.products), timeoutMs);
  }

  async expectProductsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.products), timeoutMs);
  }

  async expectProductsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.products), timeoutMs);
  }

  async expectProductsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.products), timeoutMs);
  }

  async expectProductsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.products), timeoutMs);
  }

  async expectProductsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.products), count, timeoutMs);
  }

  async scrollProductsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.products));
  }

  async longPressDiscover(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.discover));
  }

  async expectDiscoverHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.discover), timeoutMs);
  }

  async expectDiscoverText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.discover), expected, timeoutMs);
  }

  async expectDiscoverContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.discover), substring, timeoutMs);
  }

  async expectDiscoverValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.discover), value, timeoutMs);
  }

  async expectDiscoverEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.discover), timeoutMs);
  }

  async expectDiscoverDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.discover), timeoutMs);
  }

  async expectDiscoverChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.discover), timeoutMs);
  }

  async expectDiscoverUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.discover), timeoutMs);
  }

  async expectDiscoverFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.discover), timeoutMs);
  }

  async expectDiscoverCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.discover), count, timeoutMs);
  }

  async scrollDiscoverIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.discover));
  }

  async longPressSupport(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.support));
  }

  async expectSupportHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.support), timeoutMs);
  }

  async expectSupportText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.support), expected, timeoutMs);
  }

  async expectSupportContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.support), substring, timeoutMs);
  }

  async expectSupportValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.support), value, timeoutMs);
  }

  async expectSupportEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.support), timeoutMs);
  }

  async expectSupportDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.support), timeoutMs);
  }

  async expectSupportChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.support), timeoutMs);
  }

  async expectSupportUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.support), timeoutMs);
  }

  async expectSupportFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.support), timeoutMs);
  }

  async expectSupportCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.support), count, timeoutMs);
  }

  async scrollSupportIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.support));
  }

  async typeTextSearch(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, PartnerLocatorPage.L.search), value);
  }

  async expectSearchHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.search), timeoutMs);
  }

  async expectSearchText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.search), expected, timeoutMs);
  }

  async expectSearchContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.search), substring, timeoutMs);
  }

  async expectSearchValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.search), value, timeoutMs);
  }

  async expectSearchEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.search), timeoutMs);
  }

  async expectSearchDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.search), timeoutMs);
  }

  async expectSearchChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.search), timeoutMs);
  }

  async expectSearchUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.search), timeoutMs);
  }

  async expectSearchFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.search), timeoutMs);
  }

  async expectSearchCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.search), count, timeoutMs);
  }

  async scrollSearchIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.search));
  }

  async doubleClickSearchIcon(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.searchIcon));
  }

  async longPressSearchIcon(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.searchIcon));
  }

  async expectSearchIconHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.searchIcon), expected, timeoutMs);
  }

  async expectSearchIconContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.searchIcon), substring, timeoutMs);
  }

  async expectSearchIconValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.searchIcon), value, timeoutMs);
  }

  async expectSearchIconEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.searchIcon), count, timeoutMs);
  }

  async scrollSearchIconIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.searchIcon));
  }

  async typeTextSearchByCityState(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, PartnerLocatorPage.L.searchByCityState), value);
  }

  async expectSearchByCityStateHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.searchByCityState), timeoutMs);
  }

  async expectSearchByCityStateText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.searchByCityState), expected, timeoutMs);
  }

  async expectSearchByCityStateContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.searchByCityState), substring, timeoutMs);
  }

  async expectSearchByCityStateValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.searchByCityState), value, timeoutMs);
  }

  async expectSearchByCityStateEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.searchByCityState), timeoutMs);
  }

  async expectSearchByCityStateDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.searchByCityState), timeoutMs);
  }

  async expectSearchByCityStateChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.searchByCityState), timeoutMs);
  }

  async expectSearchByCityStateUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.searchByCityState), timeoutMs);
  }

  async expectSearchByCityStateFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.searchByCityState), timeoutMs);
  }

  async expectSearchByCityStateCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.searchByCityState), count, timeoutMs);
  }

  async scrollSearchByCityStateIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.searchByCityState));
  }

  async longPressPartnerLocatorBuyQuick(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorBuyQuick));
  }

  async expectPartnerLocatorBuyQuickHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorBuyQuick), timeoutMs);
  }

  async expectPartnerLocatorBuyQuickText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorBuyQuick), expected, timeoutMs);
  }

  async expectPartnerLocatorBuyQuickContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorBuyQuick), substring, timeoutMs);
  }

  async expectPartnerLocatorBuyQuickValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorBuyQuick), value, timeoutMs);
  }

  async expectPartnerLocatorBuyQuickEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorBuyQuick), timeoutMs);
  }

  async expectPartnerLocatorBuyQuickDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorBuyQuick), timeoutMs);
  }

  async expectPartnerLocatorBuyQuickChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorBuyQuick), timeoutMs);
  }

  async expectPartnerLocatorBuyQuickUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorBuyQuick), timeoutMs);
  }

  async expectPartnerLocatorBuyQuickFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorBuyQuick), timeoutMs);
  }

  async expectPartnerLocatorBuyQuickCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorBuyQuick), count, timeoutMs);
  }

  async scrollPartnerLocatorBuyQuickIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorBuyQuick));
  }

  async longPressPartnerLocatorRentQuick(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorRentQuick));
  }

  async expectPartnerLocatorRentQuickHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorRentQuick), timeoutMs);
  }

  async expectPartnerLocatorRentQuickText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorRentQuick), expected, timeoutMs);
  }

  async expectPartnerLocatorRentQuickContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorRentQuick), substring, timeoutMs);
  }

  async expectPartnerLocatorRentQuickValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorRentQuick), value, timeoutMs);
  }

  async expectPartnerLocatorRentQuickEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorRentQuick), timeoutMs);
  }

  async expectPartnerLocatorRentQuickDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorRentQuick), timeoutMs);
  }

  async expectPartnerLocatorRentQuickChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorRentQuick), timeoutMs);
  }

  async expectPartnerLocatorRentQuickUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorRentQuick), timeoutMs);
  }

  async expectPartnerLocatorRentQuickFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorRentQuick), timeoutMs);
  }

  async expectPartnerLocatorRentQuickCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorRentQuick), count, timeoutMs);
  }

  async scrollPartnerLocatorRentQuickIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorRentQuick));
  }

  async longPressPartnerLocatorInstall(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorInstall));
  }

  async expectPartnerLocatorInstallHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorInstall), timeoutMs);
  }

  async expectPartnerLocatorInstallText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorInstall), expected, timeoutMs);
  }

  async expectPartnerLocatorInstallContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorInstall), substring, timeoutMs);
  }

  async expectPartnerLocatorInstallValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorInstall), value, timeoutMs);
  }

  async expectPartnerLocatorInstallEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorInstall), timeoutMs);
  }

  async expectPartnerLocatorInstallDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorInstall), timeoutMs);
  }

  async expectPartnerLocatorInstallChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorInstall), timeoutMs);
  }

  async expectPartnerLocatorInstallUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorInstall), timeoutMs);
  }

  async expectPartnerLocatorInstallFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorInstall), timeoutMs);
  }

  async expectPartnerLocatorInstallCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorInstall), count, timeoutMs);
  }

  async scrollPartnerLocatorInstallIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorInstall));
  }

  async longPressPartnerLocatorServiceQuick(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorServiceQuick));
  }

  async expectPartnerLocatorServiceQuickHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorServiceQuick), timeoutMs);
  }

  async expectPartnerLocatorServiceQuickText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorServiceQuick), expected, timeoutMs);
  }

  async expectPartnerLocatorServiceQuickContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorServiceQuick), substring, timeoutMs);
  }

  async expectPartnerLocatorServiceQuickValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorServiceQuick), value, timeoutMs);
  }

  async expectPartnerLocatorServiceQuickEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorServiceQuick), timeoutMs);
  }

  async expectPartnerLocatorServiceQuickDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorServiceQuick), timeoutMs);
  }

  async expectPartnerLocatorServiceQuickChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorServiceQuick), timeoutMs);
  }

  async expectPartnerLocatorServiceQuickUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorServiceQuick), timeoutMs);
  }

  async expectPartnerLocatorServiceQuickFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorServiceQuick), timeoutMs);
  }

  async expectPartnerLocatorServiceQuickCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorServiceQuick), count, timeoutMs);
  }

  async scrollPartnerLocatorServiceQuickIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.partnerLocatorServiceQuick));
  }

  async longPressDistributorSunInfonetPvt(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.distributorSunInfonetPvt));
  }

  async expectDistributorSunInfonetPvtHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.distributorSunInfonetPvt), timeoutMs);
  }

  async expectDistributorSunInfonetPvtText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.distributorSunInfonetPvt), expected, timeoutMs);
  }

  async expectDistributorSunInfonetPvtContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.distributorSunInfonetPvt), substring, timeoutMs);
  }

  async expectDistributorSunInfonetPvtValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.distributorSunInfonetPvt), value, timeoutMs);
  }

  async expectDistributorSunInfonetPvtEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.distributorSunInfonetPvt), timeoutMs);
  }

  async expectDistributorSunInfonetPvtDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.distributorSunInfonetPvt), timeoutMs);
  }

  async expectDistributorSunInfonetPvtChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.distributorSunInfonetPvt), timeoutMs);
  }

  async expectDistributorSunInfonetPvtUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.distributorSunInfonetPvt), timeoutMs);
  }

  async expectDistributorSunInfonetPvtFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.distributorSunInfonetPvt), timeoutMs);
  }

  async expectDistributorSunInfonetPvtCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.distributorSunInfonetPvt), count, timeoutMs);
  }

  async scrollDistributorSunInfonetPvtIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.distributorSunInfonetPvt));
  }

  async doubleClickA(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.a));
  }

  async longPressA(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.a));
  }

  async expectAHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.a), timeoutMs);
  }

  async expectAText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.a), expected, timeoutMs);
  }

  async expectAContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.a), substring, timeoutMs);
  }

  async expectAValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.a), value, timeoutMs);
  }

  async expectAEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.a), timeoutMs);
  }

  async expectADisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.a), timeoutMs);
  }

  async expectAChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.a), timeoutMs);
  }

  async expectAUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.a), timeoutMs);
  }

  async expectAFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.a), timeoutMs);
  }

  async expectACount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.a), count, timeoutMs);
  }

  async scrollAIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.a));
  }

  async doubleClickWebsite(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.website));
  }

  async longPressWebsite(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.website));
  }

  async expectWebsiteHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.website), timeoutMs);
  }

  async expectWebsiteText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.website), expected, timeoutMs);
  }

  async expectWebsiteContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.website), substring, timeoutMs);
  }

  async expectWebsiteValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.website), value, timeoutMs);
  }

  async expectWebsiteEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.website), timeoutMs);
  }

  async expectWebsiteDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.website), timeoutMs);
  }

  async expectWebsiteChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.website), timeoutMs);
  }

  async expectWebsiteUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.website), timeoutMs);
  }

  async expectWebsiteFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.website), timeoutMs);
  }

  async expectWebsiteCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.website), count, timeoutMs);
  }

  async scrollWebsiteIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.website));
  }

  async doubleClickLinkToHttpsMapsGoogleComQ28410797724884(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsMapsGoogleComQ28410797724884));
  }

  async longPressLinkToHttpsMapsGoogleComQ28410797724884(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsMapsGoogleComQ28410797724884));
  }

  async expectLinkToHttpsMapsGoogleComQ28410797724884Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsMapsGoogleComQ28410797724884), timeoutMs);
  }

  async expectLinkToHttpsMapsGoogleComQ28410797724884Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsMapsGoogleComQ28410797724884), expected, timeoutMs);
  }

  async expectLinkToHttpsMapsGoogleComQ28410797724884ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsMapsGoogleComQ28410797724884), substring, timeoutMs);
  }

  async expectLinkToHttpsMapsGoogleComQ28410797724884Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsMapsGoogleComQ28410797724884), value, timeoutMs);
  }

  async expectLinkToHttpsMapsGoogleComQ28410797724884Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsMapsGoogleComQ28410797724884), timeoutMs);
  }

  async expectLinkToHttpsMapsGoogleComQ28410797724884Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsMapsGoogleComQ28410797724884), timeoutMs);
  }

  async expectLinkToHttpsMapsGoogleComQ28410797724884Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsMapsGoogleComQ28410797724884), timeoutMs);
  }

  async expectLinkToHttpsMapsGoogleComQ28410797724884Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsMapsGoogleComQ28410797724884), timeoutMs);
  }

  async expectLinkToHttpsMapsGoogleComQ28410797724884Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsMapsGoogleComQ28410797724884), timeoutMs);
  }

  async expectLinkToHttpsMapsGoogleComQ28410797724884Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsMapsGoogleComQ28410797724884), count, timeoutMs);
  }

  async scrollLinkToHttpsMapsGoogleComQ28410797724884IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsMapsGoogleComQ28410797724884));
  }

  async longPressMapCameraControls(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.mapCameraControls));
  }

  async expectMapCameraControlsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.mapCameraControls), timeoutMs);
  }

  async expectMapCameraControlsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.mapCameraControls), expected, timeoutMs);
  }

  async expectMapCameraControlsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.mapCameraControls), substring, timeoutMs);
  }

  async expectMapCameraControlsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.mapCameraControls), value, timeoutMs);
  }

  async expectMapCameraControlsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.mapCameraControls), timeoutMs);
  }

  async expectMapCameraControlsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.mapCameraControls), timeoutMs);
  }

  async expectMapCameraControlsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.mapCameraControls), timeoutMs);
  }

  async expectMapCameraControlsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.mapCameraControls), timeoutMs);
  }

  async expectMapCameraControlsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.mapCameraControls), timeoutMs);
  }

  async expectMapCameraControlsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.mapCameraControls), count, timeoutMs);
  }

  async scrollMapCameraControlsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.mapCameraControls));
  }

  async doubleClickOpenThisAreaIn(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.openThisAreaIn));
  }

  async longPressOpenThisAreaIn(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.openThisAreaIn));
  }

  async expectOpenThisAreaInHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.openThisAreaIn), timeoutMs);
  }

  async expectOpenThisAreaInText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.openThisAreaIn), expected, timeoutMs);
  }

  async expectOpenThisAreaInContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.openThisAreaIn), substring, timeoutMs);
  }

  async expectOpenThisAreaInValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.openThisAreaIn), value, timeoutMs);
  }

  async expectOpenThisAreaInEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.openThisAreaIn), timeoutMs);
  }

  async expectOpenThisAreaInDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.openThisAreaIn), timeoutMs);
  }

  async expectOpenThisAreaInChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.openThisAreaIn), timeoutMs);
  }

  async expectOpenThisAreaInUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.openThisAreaIn), timeoutMs);
  }

  async expectOpenThisAreaInFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.openThisAreaIn), timeoutMs);
  }

  async expectOpenThisAreaInCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.openThisAreaIn), count, timeoutMs);
  }

  async scrollOpenThisAreaInIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.openThisAreaIn));
  }

  async doubleClickTermsOpensInNew(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.termsOpensInNew));
  }

  async longPressTermsOpensInNew(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.termsOpensInNew));
  }

  async expectTermsOpensInNewHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.termsOpensInNew), timeoutMs);
  }

  async expectTermsOpensInNewText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.termsOpensInNew), expected, timeoutMs);
  }

  async expectTermsOpensInNewContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.termsOpensInNew), substring, timeoutMs);
  }

  async expectTermsOpensInNewValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.termsOpensInNew), value, timeoutMs);
  }

  async expectTermsOpensInNewEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.termsOpensInNew), timeoutMs);
  }

  async expectTermsOpensInNewDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.termsOpensInNew), timeoutMs);
  }

  async expectTermsOpensInNewChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.termsOpensInNew), timeoutMs);
  }

  async expectTermsOpensInNewUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.termsOpensInNew), timeoutMs);
  }

  async expectTermsOpensInNewFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.termsOpensInNew), timeoutMs);
  }

  async expectTermsOpensInNewCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.termsOpensInNew), count, timeoutMs);
  }

  async scrollTermsOpensInNewIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.termsOpensInNew));
  }

  async clickResources(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.resources));
  }

  async doubleClickResources(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.resources));
  }

  async longPressResources(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.resources));
  }

  async expectResourcesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.resources), timeoutMs);
  }

  async expectResourcesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.resources), expected, timeoutMs);
  }

  async expectResourcesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.resources), substring, timeoutMs);
  }

  async expectResourcesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.resources), value, timeoutMs);
  }

  async expectResourcesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.resources), timeoutMs);
  }

  async expectResourcesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.resources), timeoutMs);
  }

  async expectResourcesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.resources), timeoutMs);
  }

  async expectResourcesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.resources), timeoutMs);
  }

  async expectResourcesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.resources), timeoutMs);
  }

  async expectResourcesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.resources), count, timeoutMs);
  }

  async scrollResourcesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.resources));
  }

  async doubleClickLinkToEnInPartners(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartners));
  }

  async longPressLinkToEnInPartners(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartners));
  }

  async expectLinkToEnInPartnersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartners), expected, timeoutMs);
  }

  async expectLinkToEnInPartnersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartners), substring, timeoutMs);
  }

  async expectLinkToEnInPartnersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartners), value, timeoutMs);
  }

  async expectLinkToEnInPartnersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartners), count, timeoutMs);
  }

  async scrollLinkToEnInPartnersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartners));
  }

  async clickShureAudioPartners(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.shureAudioPartners));
  }

  async doubleClickShureAudioPartners(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.shureAudioPartners));
  }

  async longPressShureAudioPartners(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.shureAudioPartners));
  }

  async expectShureAudioPartnersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.shureAudioPartners), timeoutMs);
  }

  async expectShureAudioPartnersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.shureAudioPartners), expected, timeoutMs);
  }

  async expectShureAudioPartnersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.shureAudioPartners), substring, timeoutMs);
  }

  async expectShureAudioPartnersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.shureAudioPartners), value, timeoutMs);
  }

  async expectShureAudioPartnersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.shureAudioPartners), timeoutMs);
  }

  async expectShureAudioPartnersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.shureAudioPartners), timeoutMs);
  }

  async expectShureAudioPartnersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.shureAudioPartners), timeoutMs);
  }

  async expectShureAudioPartnersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.shureAudioPartners), timeoutMs);
  }

  async expectShureAudioPartnersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.shureAudioPartners), timeoutMs);
  }

  async expectShureAudioPartnersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.shureAudioPartners), count, timeoutMs);
  }

  async scrollShureAudioPartnersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.shureAudioPartners));
  }

  async doubleClickLinkToEnInPartnersLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnersLink));
  }

  async longPressLinkToEnInPartnersLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnersLink));
  }

  async expectLinkToEnInPartnersLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnersLink), timeoutMs);
  }

  async expectLinkToEnInPartnersLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnersLink), expected, timeoutMs);
  }

  async expectLinkToEnInPartnersLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnersLink), substring, timeoutMs);
  }

  async expectLinkToEnInPartnersLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnersLink), value, timeoutMs);
  }

  async expectLinkToEnInPartnersLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnersLink), timeoutMs);
  }

  async expectLinkToEnInPartnersLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnersLink), timeoutMs);
  }

  async expectLinkToEnInPartnersLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnersLink), timeoutMs);
  }

  async expectLinkToEnInPartnersLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnersLink), timeoutMs);
  }

  async expectLinkToEnInPartnersLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnersLink), timeoutMs);
  }

  async expectLinkToEnInPartnersLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnersLink), count, timeoutMs);
  }

  async scrollLinkToEnInPartnersLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnersLink));
  }

  async doubleClickLinkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirst(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirst));
  }

  async longPressLinkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirst(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirst));
  }

  async expectLinkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirst), timeoutMs);
  }

  async expectLinkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirst), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirst), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirst), value, timeoutMs);
  }

  async expectLinkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirst), timeoutMs);
  }

  async expectLinkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirst), timeoutMs);
  }

  async expectLinkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirst), timeoutMs);
  }

  async expectLinkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirst), timeoutMs);
  }

  async expectLinkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirst), timeoutMs);
  }

  async expectLinkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirst), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirst));
  }

  async clickAntiCounterfeit(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.antiCounterfeit));
  }

  async doubleClickAntiCounterfeit(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.antiCounterfeit));
  }

  async longPressAntiCounterfeit(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.antiCounterfeit));
  }

  async expectAntiCounterfeitHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.antiCounterfeit), timeoutMs);
  }

  async expectAntiCounterfeitText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.antiCounterfeit), expected, timeoutMs);
  }

  async expectAntiCounterfeitContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.antiCounterfeit), substring, timeoutMs);
  }

  async expectAntiCounterfeitValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.antiCounterfeit), value, timeoutMs);
  }

  async expectAntiCounterfeitEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.antiCounterfeit), timeoutMs);
  }

  async expectAntiCounterfeitDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.antiCounterfeit), timeoutMs);
  }

  async expectAntiCounterfeitChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.antiCounterfeit), timeoutMs);
  }

  async expectAntiCounterfeitUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.antiCounterfeit), timeoutMs);
  }

  async expectAntiCounterfeitFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.antiCounterfeit), timeoutMs);
  }

  async expectAntiCounterfeitCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.antiCounterfeit), count, timeoutMs);
  }

  async scrollAntiCounterfeitIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.antiCounterfeit));
  }

  async doubleClickLinkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstLink));
  }

  async longPressLinkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstLink));
  }

  async expectLinkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstLink), timeoutMs);
  }

  async expectLinkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstLink), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstLink), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstLink), value, timeoutMs);
  }

  async expectLinkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstLink), timeoutMs);
  }

  async expectLinkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstLink), timeoutMs);
  }

  async expectLinkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstLink), timeoutMs);
  }

  async expectLinkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstLink), timeoutMs);
  }

  async expectLinkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstLink), timeoutMs);
  }

  async expectLinkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstLink), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsightsShureAuthorizedResellersPuttingQualityAndServiceFirstLink));
  }

  async doubleClickLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async longPressLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), expected, timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), substring, timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), value, timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), count, timeoutMs);
  }

  async scrollLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async clickContactShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.contactShure));
  }

  async doubleClickContactShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.contactShure));
  }

  async longPressContactShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.contactShure));
  }

  async expectContactShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.contactShure), timeoutMs);
  }

  async expectContactShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.contactShure), expected, timeoutMs);
  }

  async expectContactShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.contactShure), substring, timeoutMs);
  }

  async expectContactShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.contactShure), value, timeoutMs);
  }

  async expectContactShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.contactShure), timeoutMs);
  }

  async expectContactShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.contactShure), timeoutMs);
  }

  async expectContactShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.contactShure), timeoutMs);
  }

  async expectContactShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.contactShure), timeoutMs);
  }

  async expectContactShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.contactShure), timeoutMs);
  }

  async expectContactShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.contactShure), count, timeoutMs);
  }

  async scrollContactShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.contactShure));
  }

  async doubleClickLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLink));
  }

  async longPressLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLink));
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLink), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLink), expected, timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLink), substring, timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLink), value, timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLink), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLink), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLink), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLink), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLink), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLink), count, timeoutMs);
  }

  async scrollLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLink));
  }

  async doubleClickLinkToEnInLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLink));
  }

  async longPressLinkToEnInLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLink));
  }

  async expectLinkToEnInLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLink), expected, timeoutMs);
  }

  async expectLinkToEnInLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLink), substring, timeoutMs);
  }

  async expectLinkToEnInLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLink), value, timeoutMs);
  }

  async expectLinkToEnInLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLink), count, timeoutMs);
  }

  async scrollLinkToEnInLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLink));
  }

  async clickStayConnected(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.stayConnected));
  }

  async doubleClickStayConnected(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.stayConnected));
  }

  async longPressStayConnected(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.stayConnected));
  }

  async expectStayConnectedHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.stayConnected), expected, timeoutMs);
  }

  async expectStayConnectedContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.stayConnected), substring, timeoutMs);
  }

  async expectStayConnectedValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.stayConnected), value, timeoutMs);
  }

  async expectStayConnectedEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.stayConnected), count, timeoutMs);
  }

  async scrollStayConnectedIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.stayConnected));
  }

  async doubleClickLinkToEnInNewsletter(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInNewsletter));
  }

  async longPressLinkToEnInNewsletter(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInNewsletter));
  }

  async expectLinkToEnInNewsletterHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInNewsletter), expected, timeoutMs);
  }

  async expectLinkToEnInNewsletterContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInNewsletter), substring, timeoutMs);
  }

  async expectLinkToEnInNewsletterValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInNewsletter), value, timeoutMs);
  }

  async expectLinkToEnInNewsletterEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInNewsletter), count, timeoutMs);
  }

  async scrollLinkToEnInNewsletterIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInNewsletter));
  }

  async longPressProductsButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.productsButton));
  }

  async expectProductsButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.productsButton), expected, timeoutMs);
  }

  async expectProductsButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.productsButton), substring, timeoutMs);
  }

  async expectProductsButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.productsButton), value, timeoutMs);
  }

  async expectProductsButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.productsButton), count, timeoutMs);
  }

  async scrollProductsButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.productsButton));
  }

  async doubleClickLinkToEnInProductsMicrophones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsMicrophones));
  }

  async longPressLinkToEnInProductsMicrophones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsMicrophones));
  }

  async expectLinkToEnInProductsMicrophonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsMicrophones), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsMicrophones), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsMicrophones), value, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsMicrophones), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMicrophonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsMicrophones));
  }

  async doubleClickLinkToEnInProductsWirelessSystems(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsWirelessSystems));
  }

  async longPressLinkToEnInProductsWirelessSystems(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsWirelessSystems));
  }

  async expectLinkToEnInProductsWirelessSystemsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsWirelessSystems), expected, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsWirelessSystems), substring, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsWirelessSystems), value, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsWirelessSystems), count, timeoutMs);
  }

  async scrollLinkToEnInProductsWirelessSystemsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsWirelessSystems));
  }

  async doubleClickLinkToEnInProductsVideoConferencing(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsVideoConferencing));
  }

  async longPressLinkToEnInProductsVideoConferencing(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsVideoConferencing));
  }

  async expectLinkToEnInProductsVideoConferencingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsVideoConferencing), expected, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsVideoConferencing), substring, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsVideoConferencing), value, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsVideoConferencing), count, timeoutMs);
  }

  async scrollLinkToEnInProductsVideoConferencingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsVideoConferencing));
  }

  async doubleClickLinkToEnInProductsHeadphones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsHeadphones));
  }

  async longPressLinkToEnInProductsHeadphones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsHeadphones));
  }

  async expectLinkToEnInProductsHeadphonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsHeadphones), expected, timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsHeadphones), substring, timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsHeadphones), value, timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsHeadphones), count, timeoutMs);
  }

  async scrollLinkToEnInProductsHeadphonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsHeadphones));
  }

  async doubleClickLinkToEnInProductsEarphones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsEarphones));
  }

  async longPressLinkToEnInProductsEarphones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsEarphones));
  }

  async expectLinkToEnInProductsEarphonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsEarphones), expected, timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsEarphones), substring, timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsEarphones), value, timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsEarphones), count, timeoutMs);
  }

  async scrollLinkToEnInProductsEarphonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsEarphones));
  }

  async doubleClickLinkToEnInProductsInEarMonitoring(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsInEarMonitoring));
  }

  async longPressLinkToEnInProductsInEarMonitoring(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsInEarMonitoring));
  }

  async expectLinkToEnInProductsInEarMonitoringHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsInEarMonitoring), expected, timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsInEarMonitoring), substring, timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsInEarMonitoring), value, timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsInEarMonitoring), count, timeoutMs);
  }

  async scrollLinkToEnInProductsInEarMonitoringIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsInEarMonitoring));
  }

  async doubleClickLinkToEnInProductsMixers(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsMixers));
  }

  async longPressLinkToEnInProductsMixers(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsMixers));
  }

  async expectLinkToEnInProductsMixersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsMixers), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMixersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsMixers), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMixersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsMixers), value, timeoutMs);
  }

  async expectLinkToEnInProductsMixersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsMixers), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMixersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsMixers));
  }

  async doubleClickLinkToEnInProductsAccessories(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsAccessories));
  }

  async longPressLinkToEnInProductsAccessories(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsAccessories));
  }

  async expectLinkToEnInProductsAccessoriesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsAccessories), expected, timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsAccessories), substring, timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsAccessories), value, timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsAccessories), count, timeoutMs);
  }

  async scrollLinkToEnInProductsAccessoriesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsAccessories));
  }

  async doubleClickLinkToEnInProductsSoftware(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsSoftware));
  }

  async longPressLinkToEnInProductsSoftware(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsSoftware));
  }

  async expectLinkToEnInProductsSoftwareHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsSoftware), expected, timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsSoftware), substring, timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsSoftware), value, timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsSoftware), count, timeoutMs);
  }

  async scrollLinkToEnInProductsSoftwareIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProductsSoftware));
  }

  async doubleClickLinkToEnInProducts(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProducts));
  }

  async longPressLinkToEnInProducts(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProducts));
  }

  async expectLinkToEnInProductsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProducts), expected, timeoutMs);
  }

  async expectLinkToEnInProductsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProducts), substring, timeoutMs);
  }

  async expectLinkToEnInProductsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProducts), value, timeoutMs);
  }

  async expectLinkToEnInProductsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProducts), count, timeoutMs);
  }

  async scrollLinkToEnInProductsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInProducts));
  }

  async longPressAboutShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.aboutShure));
  }

  async expectAboutShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.aboutShure), expected, timeoutMs);
  }

  async expectAboutShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.aboutShure), substring, timeoutMs);
  }

  async expectAboutShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.aboutShure), value, timeoutMs);
  }

  async expectAboutShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.aboutShure), count, timeoutMs);
  }

  async scrollAboutShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.aboutShure));
  }

  async doubleClickLinkToEnInAboutUs(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUs));
  }

  async longPressLinkToEnInAboutUs(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUs));
  }

  async expectLinkToEnInAboutUsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUs), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUs), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUs), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUs), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUs));
  }

  async doubleClickLinkToEnInAboutUsHistory(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsHistory));
  }

  async longPressLinkToEnInAboutUsHistory(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsHistory));
  }

  async expectLinkToEnInAboutUsHistoryHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsHistory), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsHistory), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsHistory), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsHistory), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsHistoryIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsHistory));
  }

  async doubleClickLinkToEnInCareers(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInCareers));
  }

  async longPressLinkToEnInCareers(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInCareers));
  }

  async expectLinkToEnInCareersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInCareers), expected, timeoutMs);
  }

  async expectLinkToEnInCareersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInCareers), substring, timeoutMs);
  }

  async expectLinkToEnInCareersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInCareers), value, timeoutMs);
  }

  async expectLinkToEnInCareersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInCareers), count, timeoutMs);
  }

  async scrollLinkToEnInCareersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInCareers));
  }

  async doubleClickLinkToEnInAboutUsTheMixMatters(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async longPressLinkToEnInAboutUsTheMixMatters(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async expectLinkToEnInAboutUsTheMixMattersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsTheMixMatters), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsTheMixMatters), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsTheMixMatters), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsTheMixMatters), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsTheMixMattersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async doubleClickLinkToEnInAboutUsSustainability(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSustainability));
  }

  async longPressLinkToEnInAboutUsSustainability(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSustainability));
  }

  async expectLinkToEnInAboutUsSustainabilityHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSustainability), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSustainability), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSustainability), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSustainability), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsSustainabilityIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSustainability));
  }

  async doubleClickLinkToEnInPartnersLinkToEnInPartners(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnersLinkToEnInPartners));
  }

  async longPressLinkToEnInPartnersLinkToEnInPartners(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnersLinkToEnInPartners));
  }

  async expectLinkToEnInPartnersLinkToEnInPartnersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnersLinkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersLinkToEnInPartnersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnersLinkToEnInPartners), expected, timeoutMs);
  }

  async expectLinkToEnInPartnersLinkToEnInPartnersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnersLinkToEnInPartners), substring, timeoutMs);
  }

  async expectLinkToEnInPartnersLinkToEnInPartnersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnersLinkToEnInPartners), value, timeoutMs);
  }

  async expectLinkToEnInPartnersLinkToEnInPartnersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnersLinkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersLinkToEnInPartnersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnersLinkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersLinkToEnInPartnersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnersLinkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersLinkToEnInPartnersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnersLinkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersLinkToEnInPartnersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnersLinkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersLinkToEnInPartnersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnersLinkToEnInPartners), count, timeoutMs);
  }

  async scrollLinkToEnInPartnersLinkToEnInPartnersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInPartnersLinkToEnInPartners));
  }

  async doubleClickChangeCookiePreferences(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.changeCookiePreferences));
  }

  async longPressChangeCookiePreferences(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.changeCookiePreferences));
  }

  async expectChangeCookiePreferencesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.changeCookiePreferences), expected, timeoutMs);
  }

  async expectChangeCookiePreferencesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.changeCookiePreferences), substring, timeoutMs);
  }

  async expectChangeCookiePreferencesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.changeCookiePreferences), value, timeoutMs);
  }

  async expectChangeCookiePreferencesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.changeCookiePreferences), count, timeoutMs);
  }

  async scrollChangeCookiePreferencesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.changeCookiePreferences));
  }

  async doubleClickLinkToEnInLegalCandidatePrivacyPolicy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async longPressLinkToEnInLegalCandidatePrivacyPolicy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalCandidatePrivacyPolicy), expected, timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalCandidatePrivacyPolicy), substring, timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalCandidatePrivacyPolicy), value, timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalCandidatePrivacyPolicy), count, timeoutMs);
  }

  async scrollLinkToEnInLegalCandidatePrivacyPolicyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async longPressInsightsEvents(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.insightsEvents));
  }

  async expectInsightsEventsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.insightsEvents), expected, timeoutMs);
  }

  async expectInsightsEventsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.insightsEvents), substring, timeoutMs);
  }

  async expectInsightsEventsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.insightsEvents), value, timeoutMs);
  }

  async expectInsightsEventsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.insightsEvents), count, timeoutMs);
  }

  async scrollInsightsEventsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.insightsEvents));
  }

  async doubleClickLinkToEnInInsights(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsights));
  }

  async longPressLinkToEnInInsights(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsights));
  }

  async expectLinkToEnInInsightsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsights), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsights), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsights), value, timeoutMs);
  }

  async expectLinkToEnInInsightsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsights), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInInsights));
  }

  async doubleClickLinkToEnInNewsroom(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInNewsroom));
  }

  async longPressLinkToEnInNewsroom(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInNewsroom));
  }

  async expectLinkToEnInNewsroomHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInNewsroom), expected, timeoutMs);
  }

  async expectLinkToEnInNewsroomContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInNewsroom), substring, timeoutMs);
  }

  async expectLinkToEnInNewsroomValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInNewsroom), value, timeoutMs);
  }

  async expectLinkToEnInNewsroomEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInNewsroom), count, timeoutMs);
  }

  async scrollLinkToEnInNewsroomIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInNewsroom));
  }

  async doubleClickLinkToEnInEvents(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInEvents));
  }

  async longPressLinkToEnInEvents(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInEvents));
  }

  async expectLinkToEnInEventsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInEvents), expected, timeoutMs);
  }

  async expectLinkToEnInEventsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInEvents), substring, timeoutMs);
  }

  async expectLinkToEnInEventsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInEvents), value, timeoutMs);
  }

  async expectLinkToEnInEventsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInEvents), count, timeoutMs);
  }

  async scrollLinkToEnInEventsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInEvents));
  }

  async doubleClickLinkToEnInLivestream(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLivestream));
  }

  async longPressLinkToEnInLivestream(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLivestream));
  }

  async expectLinkToEnInLivestreamHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLivestream), expected, timeoutMs);
  }

  async expectLinkToEnInLivestreamContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLivestream), substring, timeoutMs);
  }

  async expectLinkToEnInLivestreamValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLivestream), value, timeoutMs);
  }

  async expectLinkToEnInLivestreamEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLivestream), count, timeoutMs);
  }

  async scrollLinkToEnInLivestreamIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLivestream));
  }

  async doubleClickLinkToEnInAboutUsSpectrum(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSpectrum));
  }

  async longPressLinkToEnInAboutUsSpectrum(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSpectrum));
  }

  async expectLinkToEnInAboutUsSpectrumHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSpectrum), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSpectrum), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSpectrum), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSpectrum), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsSpectrumIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSpectrum));
  }

  async longPressSupportButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.supportButton));
  }

  async expectSupportButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.supportButton), expected, timeoutMs);
  }

  async expectSupportButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.supportButton), substring, timeoutMs);
  }

  async expectSupportButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.supportButton), value, timeoutMs);
  }

  async expectSupportButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.supportButton), count, timeoutMs);
  }

  async scrollSupportButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.supportButton));
  }

  async doubleClickLinkToEnInSupportServiceRepair(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportServiceRepair));
  }

  async longPressLinkToEnInSupportServiceRepair(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportServiceRepair));
  }

  async expectLinkToEnInSupportServiceRepairHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportServiceRepair), expected, timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportServiceRepair), substring, timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportServiceRepair), value, timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportServiceRepair), count, timeoutMs);
  }

  async scrollLinkToEnInSupportServiceRepairIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportServiceRepair));
  }

  async doubleClickLinkToEnInSearch(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSearch));
  }

  async longPressLinkToEnInSearch(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSearch));
  }

  async expectLinkToEnInSearchHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSearch), expected, timeoutMs);
  }

  async expectLinkToEnInSearchContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSearch), substring, timeoutMs);
  }

  async expectLinkToEnInSearchValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSearch), value, timeoutMs);
  }

  async expectLinkToEnInSearchEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSearch), count, timeoutMs);
  }

  async scrollLinkToEnInSearchIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSearch));
  }

  async doubleClickLinkToEnInSupportTools(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportTools));
  }

  async longPressLinkToEnInSupportTools(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportTools));
  }

  async expectLinkToEnInSupportToolsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportTools), expected, timeoutMs);
  }

  async expectLinkToEnInSupportToolsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportTools), substring, timeoutMs);
  }

  async expectLinkToEnInSupportToolsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportTools), value, timeoutMs);
  }

  async expectLinkToEnInSupportToolsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportTools), count, timeoutMs);
  }

  async scrollLinkToEnInSupportToolsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportTools));
  }

  async doubleClickLinkToEnInShureAcademy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInShureAcademy));
  }

  async longPressLinkToEnInShureAcademy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInShureAcademy));
  }

  async expectLinkToEnInShureAcademyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInShureAcademy), expected, timeoutMs);
  }

  async expectLinkToEnInShureAcademyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInShureAcademy), substring, timeoutMs);
  }

  async expectLinkToEnInShureAcademyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInShureAcademy), value, timeoutMs);
  }

  async expectLinkToEnInShureAcademyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInShureAcademy), count, timeoutMs);
  }

  async scrollLinkToEnInShureAcademyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInShureAcademy));
  }

  async doubleClickLinkToEnInSupportDownloadsSoftwareFirmwareArchive(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async longPressLinkToEnInSupportDownloadsSoftwareFirmwareArchive(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), expected, timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), substring, timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), value, timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), count, timeoutMs);
  }

  async scrollLinkToEnInSupportDownloadsSoftwareFirmwareArchiveIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async doubleClickLinkToEnInSupportWarranty(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportWarranty));
  }

  async longPressLinkToEnInSupportWarranty(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportWarranty));
  }

  async expectLinkToEnInSupportWarrantyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportWarranty), expected, timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportWarranty), substring, timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportWarranty), value, timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportWarranty), count, timeoutMs);
  }

  async scrollLinkToEnInSupportWarrantyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupportWarranty));
  }

  async doubleClickLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async longPressLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), expected, timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), substring, timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), value, timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), count, timeoutMs);
  }

  async scrollLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async doubleClickLinkToEnInAboutUsSecurity(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSecurity));
  }

  async longPressLinkToEnInAboutUsSecurity(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSecurity));
  }

  async expectLinkToEnInAboutUsSecurityHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSecurity), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSecurity), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSecurity), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSecurity), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsSecurityIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInAboutUsSecurity));
  }

  async doubleClickLinkToEnInSupport(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupport));
  }

  async longPressLinkToEnInSupport(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupport));
  }

  async expectLinkToEnInSupportHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupport), expected, timeoutMs);
  }

  async expectLinkToEnInSupportContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupport), substring, timeoutMs);
  }

  async expectLinkToEnInSupportValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupport), value, timeoutMs);
  }

  async expectLinkToEnInSupportEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupport), count, timeoutMs);
  }

  async scrollLinkToEnInSupportIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInSupport));
  }

  async doubleClickLinkToHttpsWwwFacebookComShureinc(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async longPressLinkToHttpsWwwFacebookComShureinc(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async expectLinkToHttpsWwwFacebookComShureincHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwFacebookComShureinc), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwFacebookComShureinc), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwFacebookComShureinc), value, timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwFacebookComShureinc), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwFacebookComShureincIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async doubleClickLinkToHttpsTwitterComShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsTwitterComShure));
  }

  async longPressLinkToHttpsTwitterComShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsTwitterComShure));
  }

  async expectLinkToHttpsTwitterComShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsTwitterComShure), expected, timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsTwitterComShure), substring, timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsTwitterComShure), value, timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsTwitterComShure), count, timeoutMs);
  }

  async scrollLinkToHttpsTwitterComShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsTwitterComShure));
  }

  async doubleClickLinkToHttpsWwwInstagramComShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwInstagramComShure));
  }

  async longPressLinkToHttpsWwwInstagramComShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwInstagramComShure));
  }

  async expectLinkToHttpsWwwInstagramComShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwInstagramComShure), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwInstagramComShure), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwInstagramComShure), value, timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwInstagramComShure), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwInstagramComShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwInstagramComShure));
  }

  async doubleClickLinkToHttpsWwwLinkedinComCompanyShureIncorporated(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async longPressLinkToHttpsWwwLinkedinComCompanyShureIncorporated(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), value, timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwLinkedinComCompanyShureIncorporatedIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async doubleClickLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async longPressLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), expected, timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), substring, timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), value, timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), count, timeoutMs);
  }

  async scrollLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async doubleClickLinkToHttpsWwwYoutubeComUserShureinc(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async longPressLinkToHttpsWwwYoutubeComUserShureinc(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwYoutubeComUserShureinc), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwYoutubeComUserShureinc), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwYoutubeComUserShureinc), value, timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwYoutubeComUserShureinc), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwYoutubeComUserShureincIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async doubleClickLinkToHttpsWwwTiktokComShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwTiktokComShure));
  }

  async longPressLinkToHttpsWwwTiktokComShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwTiktokComShure));
  }

  async expectLinkToHttpsWwwTiktokComShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwTiktokComShure), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwTiktokComShure), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwTiktokComShure), value, timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwTiktokComShure), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwTiktokComShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToHttpsWwwTiktokComShure));
  }

  async doubleClickLinkToEnInLegalPrivacy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalPrivacy));
  }

  async longPressLinkToEnInLegalPrivacy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalPrivacy));
  }

  async expectLinkToEnInLegalPrivacyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalPrivacy), expected, timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalPrivacy), substring, timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalPrivacy), value, timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalPrivacy), count, timeoutMs);
  }

  async scrollLinkToEnInLegalPrivacyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalPrivacy));
  }

  async doubleClickLinkToEnInLegalTermsAndConditionsOfWebsiteUse(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async longPressLinkToEnInLegalTermsAndConditionsOfWebsiteUse(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), expected, timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), substring, timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), value, timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), count, timeoutMs);
  }

  async scrollLinkToEnInLegalTermsAndConditionsOfWebsiteUseIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async doubleClickLinkToEnInLegal(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegal));
  }

  async longPressLinkToEnInLegal(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegal));
  }

  async expectLinkToEnInLegalHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegal), expected, timeoutMs);
  }

  async expectLinkToEnInLegalContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegal), substring, timeoutMs);
  }

  async expectLinkToEnInLegalValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegal), value, timeoutMs);
  }

  async expectLinkToEnInLegalEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegal), count, timeoutMs);
  }

  async scrollLinkToEnInLegalIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegal));
  }

  async doubleClickLinkToEnInLegalImprint(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalImprint));
  }

  async longPressLinkToEnInLegalImprint(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalImprint));
  }

  async expectLinkToEnInLegalImprintHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalImprint), expected, timeoutMs);
  }

  async expectLinkToEnInLegalImprintContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalImprint), substring, timeoutMs);
  }

  async expectLinkToEnInLegalImprintValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalImprint), value, timeoutMs);
  }

  async expectLinkToEnInLegalImprintEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalImprint), count, timeoutMs);
  }

  async scrollLinkToEnInLegalImprintIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PartnerLocatorPage.L.linkToEnInLegalImprint));
  }

}
