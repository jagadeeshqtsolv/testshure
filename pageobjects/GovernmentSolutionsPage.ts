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

export class GovernmentSolutionsPage {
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
    linkToEnInSolutions: { strategy: 'role' as const, value: 'Link to /en-IN/solutions', role: 'link', actionKind: 'link' as const },
    zhejiangUniversityCaseStudyMXCW6402CnJpeg: { strategy: 'altText' as const, value: 'Zhejiang University _Case-Study_MXCW640-2_CN.jpeg', role: 'img', actionKind: 'generic' as const },
    governmentCollaborationSolutions: { strategy: 'role' as const, value: 'Government Collaboration Solutions', role: 'heading', level: 1, actionKind: 'text' as const },
    linkToEnInSolutionsGovernmentSolutions: { strategy: 'role' as const, value: 'Link to /en-IN/solutions/government#solutions', role: 'link', actionKind: 'link' as const },
    linkToEnInSolutionsGovernmentHeardemo: { strategy: 'role' as const, value: 'Link to /en-IN/solutions/government#heardemo', role: 'link', actionKind: 'link' as const },
    governmentCollaborationSolutions2: { strategy: 'role' as const, value: 'Government Collaboration Solutions', role: 'heading', level: 2, actionKind: 'text' as const },
    linkToEnInProductsVideoConferencingImxrk: { strategy: 'role' as const, value: 'Link to /en-IN/products/video-conferencing/imxrk', role: 'link', actionKind: 'link' as const },
    webCardZoomTeamsCertIMXRK70BlackScreenWebp: { strategy: 'altText' as const, value: 'web_card_zoom-teams_cert-IMXRK70_Black-Screen.webp', role: 'img', actionKind: 'generic' as const },
    completeRoomKits: { strategy: 'role' as const, value: 'Complete Room Kits', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInProductsVideoConferencingImxrkLink: { strategy: 'role' as const, value: 'Link to /en-IN/products/video-conferencing/imxrk', role: 'link', actionKind: 'link' as const },
    linkToEnInProductsVideoConferencingImxf5: { strategy: 'role' as const, value: 'Link to /en-IN/products/video-conferencing/imxf5', role: 'link', actionKind: 'link' as const },
    webCardZoomTeamsCertImxFoundationComputeTouchPanelBlackWebp: { strategy: 'altText' as const, value: 'web_card_zoom-teams_cert-IMX-Foundation_Compute Touch-Panel_Black.webp', role: 'img', actionKind: 'generic' as const },
    scalableFoundationSystem: { strategy: 'role' as const, value: 'Scalable Foundation System', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInProductsVideoConferencingImxf5Link: { strategy: 'role' as const, value: 'Link to /en-IN/products/video-conferencing/imxf5', role: 'link', actionKind: 'link' as const },
    linkToEnInProductsWirelessSystemsMxcw: { strategy: 'role' as const, value: 'Link to /en-IN/products/wireless-systems/mxcw', role: 'link', actionKind: 'link' as const },
    mxcwncsMXCW640MXC4163QTRGroupAdvancedWirelessExpansionWebp: { strategy: 'altText' as const, value: 'MXCWNCS_MXCW640_MXC416_3QTR_GROUP advanced wireless expansion.webp', role: 'img', actionKind: 'generic' as const },
    advancedWirelessExpansion: { strategy: 'role' as const, value: 'Advanced Wireless Expansion', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInProductsWirelessSystemsMxcwLink: { strategy: 'role' as const, value: 'Link to /en-IN/products/wireless-systems/mxcw', role: 'link', actionKind: 'link' as const },
    experienceTheBenefitsOf: { strategy: 'role' as const, value: 'Experience the Benefits of Video Conferencing for', role: 'heading', level: 2, actionKind: 'text' as const },
    accordionTitlePanel: { strategy: 'css' as const, value: '#accordion_button_6acb73c7-581c-4a11-8f73-120170e3b669', role: 'button', actionKind: 'button' as const },
    accordionTitlePanelButton: { strategy: 'css' as const, value: '#accordion_button_226807a3-c49e-41b3-9a7a-3621d9ac5edb', role: 'button', actionKind: 'button' as const },
    accordionTitlePanelAccordionTitlePanel: { strategy: 'css' as const, value: '#accordion_button_ffb5914e-e9e1-4b91-a04a-510deca05ae2', role: 'button', actionKind: 'button' as const },
    trainingClassroomIMXRK8003Webp: { strategy: 'altText' as const, value: 'Training-Classroom_IMXRK80_03.webp', role: 'img', actionKind: 'generic' as const },
    optimizedGovernmentSolutions: { strategy: 'role' as const, value: 'Optimized Government Solutions', role: 'heading', level: 2, actionKind: 'text' as const },
    linkToEnInPartnersZoom: { strategy: 'role' as const, value: 'Link to /en-IN/partners/zoom', role: 'link', actionKind: 'link' as const },
    linkToEnInPartnersMicrosoft: { strategy: 'role' as const, value: 'Link to /en-IN/partners/microsoft', role: 'link', actionKind: 'link' as const },
    googleMeetIcon2020Svg: { strategy: 'altText' as const, value: 'Google_Meet_icon_(2020).svg', role: 'img', actionKind: 'generic' as const },
    linkToEnInPartnersCisco: { strategy: 'role' as const, value: 'Link to /en-IN/partners/cisco', role: 'link', actionKind: 'link' as const },
    areYourCollaborationInvestments: { strategy: 'role' as const, value: 'ARE YOUR COLLABORATION INVESTMENTS DELIVERING REAL', role: 'heading', level: 1, actionKind: 'text' as const },
    downloadIdcSFreeWhite: { strategy: 'role' as const, value: 'Download IDC’s Free White Paper Now', role: 'link', actionKind: 'link' as const },
    solutionsByRoomSize: { strategy: 'role' as const, value: 'Solutions by room size', role: 'heading', level: 2, actionKind: 'text' as const },
    small: { strategy: 'role' as const, value: 'Small', role: 'tab', actionKind: 'button' as const },
    medium: { strategy: 'role' as const, value: 'Medium', role: 'tab', actionKind: 'button' as const },
    large: { strategy: 'role' as const, value: 'Large', role: 'tab', actionKind: 'button' as const },
    training: { strategy: 'role' as const, value: 'Training', role: 'tab', actionKind: 'button' as const },
    multiPurpose: { strategy: 'role' as const, value: 'Multi-Purpose', role: 'tab', actionKind: 'button' as const },
    smallMeetingRooms: { strategy: 'role' as const, value: 'Small Meeting Rooms - 2-6 people', role: 'heading', level: 2, actionKind: 'text' as const },
    imxRoomKit30: { strategy: 'role' as const, value: 'IMX ROOM KIT 30', role: 'link', actionKind: 'link' as const },
    intelliMixFoundationSystemCollaboration: { strategy: 'text' as const, value: 'IntelliMix™ Foundation System Collaboration Room Base Kit Learn More', role: 'link', actionKind: 'link' as const },
    mXA902CeilingArrayMicrophone: { strategy: 'role' as const, value: 'MXA902 Ceiling Array Microphone + Loudspeaker', role: 'link', actionKind: 'link' as const },
    enhanceTheExperienceWith: { strategy: 'role' as const, value: 'Enhance the experience with AV ecosystem', role: 'heading', level: 2, actionKind: 'text' as const },
    ulxDDigitalWirelessSystems: { strategy: 'role' as const, value: 'ULX-D Digital Wireless Systems Learn More', role: 'link', actionKind: 'link' as const },
    mXA902CeilingArrayMicrophoneLink: { strategy: 'role' as const, value: 'MXA902 Ceiling Array Microphone + Loudspeaker', role: 'link', actionKind: 'link' as const },
    newMXA901CeilingArray: { strategy: 'role' as const, value: 'NEW MXA901 Ceiling Array Microphone Learn More', role: 'link', actionKind: 'link' as const },
    mXA710MXA710LinearArray: { strategy: 'role' as const, value: 'MXA710 MXA710 Linear Array Microphone Learn More', role: 'link', actionKind: 'link' as const },
    intelliMixP300AudioConferencing: { strategy: 'role' as const, value: 'IntelliMix P300 Audio Conferencing Processor Learn', role: 'link', actionKind: 'link' as const },
    mxaMuteMuteButton: { strategy: 'role' as const, value: 'MXA MUTE Mute Button Learn More', role: 'link', actionKind: 'link' as const },
    previousSlide: { strategy: 'role' as const, value: 'Previous slide', role: 'button', actionKind: 'button' as const },
    nextSlide: { strategy: 'role' as const, value: 'Next slide', role: 'button', actionKind: 'button' as const },
    contactUs: { strategy: 'role' as const, value: 'Contact us', role: 'heading', level: 2, actionKind: 'text' as const },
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
    pi428102431203: { strategy: 'css' as const, value: '[name="428102_431203pi_428102_431203"][placeholder="First Name *"]', role: 'textbox', frame: 'iframe[title="Shure Iframe"]', actionKind: 'textbox' as const },
    pi428102431206: { strategy: 'css' as const, value: '[name="428102_431206pi_428102_431206"][placeholder="Last Name *"]', role: 'textbox', frame: 'iframe[title="Shure Iframe"]', actionKind: 'textbox' as const },
    pi428102431209: { strategy: 'css' as const, value: '[name="428102_431209pi_428102_431209"][placeholder="Work Email *"]', role: 'textbox', frame: 'iframe[title="Shure Iframe"]', actionKind: 'textbox' as const },
    pi428102431212: { strategy: 'css' as const, value: '[name="428102_431212pi_428102_431212"]', role: 'combobox', frame: 'iframe[title="Shure Iframe"]', actionKind: 'combobox' as const },
    yes: { strategy: 'role' as const, value: 'Yes', role: 'radio', frame: 'iframe[title="Shure Iframe"]', actionKind: 'radio' as const },
    no: { strategy: 'role' as const, value: 'No', role: 'radio', frame: 'iframe[title="Shure Iframe"]', actionKind: 'radio' as const },
    privacyPolicy: { strategy: 'role' as const, value: 'Privacy Policy', role: 'link', frame: 'iframe[title="Shure Iframe"]', actionKind: 'link' as const },
    toggleTheBugherdSidebar: { strategy: 'css' as const, value: '#bugherd_toggle', role: 'button', frame: 'iframe#bugherd_embed_communication_frame', actionKind: 'button' as const },
    productColorButton: { strategy: 'role' as const, value: 'product color button', role: 'button', scope: 'ul.splide__list > li', actionKind: 'button' as const },
  } as const;

  constructor(private readonly page: Page) {}

  async clickSkipToContent(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.skipToContent));
  }

  async doubleClickSkipToContent(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.skipToContent));
  }

  async expectSkipToContentVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.skipToContent), timeoutMs, soft);
  }

  async clickIndia(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.india));
  }

  async doubleClickIndia(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.india));
  }

  async expectIndiaVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.india), timeoutMs, soft);
  }

  async clickLinkToEnInPartnerLocator(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnerLocator));
  }

  async expectLinkToEnInPartnerLocatorVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnerLocator), timeoutMs, soft);
  }

  async clickLinkToHttpsCloudShureCom(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsCloudShureCom));
  }

  async expectLinkToHttpsCloudShureComVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsCloudShureCom), timeoutMs, soft);
  }

  async clickLinkToEnIn(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnIn));
  }

  async expectLinkToEnInVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnIn), timeoutMs, soft);
  }

  async clickProducts(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.products));
  }

  async doubleClickProducts(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.products));
  }

  async expectProductsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.products), timeoutMs, soft);
  }

  async clickDiscover(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.discover));
  }

  async doubleClickDiscover(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.discover));
  }

  async expectDiscoverVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.discover), timeoutMs, soft);
  }

  async clickSupport(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.support));
  }

  async doubleClickSupport(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.support));
  }

  async expectSupportVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.support), timeoutMs, soft);
  }

  async fillSearch(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.search), value);
  }

  async clearSearch(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.search));
  }

  async getSearchValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.search));
  }

  async expectSearchVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.search), timeoutMs, soft);
  }

  async clickSearchIcon(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.searchIcon));
  }

  async expectSearchIconVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.searchIcon), timeoutMs, soft);
  }

  async clickLinkToEnInSolutions(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutions));
  }

  async expectLinkToEnInSolutionsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutions), timeoutMs, soft);
  }

  async clickZhejiangUniversityCaseStudyMXCW6402CnJpeg(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.zhejiangUniversityCaseStudyMXCW6402CnJpeg));
  }

  async expectZhejiangUniversityCaseStudyMXCW6402CnJpegVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.zhejiangUniversityCaseStudyMXCW6402CnJpeg), timeoutMs, soft);
  }

  async getInnerTextGovernmentCollaborationSolutions(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.governmentCollaborationSolutions));
  }

  async expectGovernmentCollaborationSolutionsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.governmentCollaborationSolutions), timeoutMs, soft);
  }

  async clickLinkToEnInSolutionsGovernmentSolutions(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutionsGovernmentSolutions));
  }

  async expectLinkToEnInSolutionsGovernmentSolutionsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutionsGovernmentSolutions), timeoutMs, soft);
  }

  async clickLinkToEnInSolutionsGovernmentHeardemo(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutionsGovernmentHeardemo));
  }

  async expectLinkToEnInSolutionsGovernmentHeardemoVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutionsGovernmentHeardemo), timeoutMs, soft);
  }

  async getInnerTextGovernmentCollaborationSolutions2(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.governmentCollaborationSolutions2));
  }

  async expectGovernmentCollaborationSolutions2Visible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.governmentCollaborationSolutions2), timeoutMs, soft);
  }

  async clickLinkToEnInProductsVideoConferencingImxrk(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxrk));
  }

  async expectLinkToEnInProductsVideoConferencingImxrkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxrk), timeoutMs, soft);
  }

  async clickWebCardZoomTeamsCertIMXRK70BlackScreenWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.webCardZoomTeamsCertIMXRK70BlackScreenWebp));
  }

  async expectWebCardZoomTeamsCertIMXRK70BlackScreenWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.webCardZoomTeamsCertIMXRK70BlackScreenWebp), timeoutMs, soft);
  }

  async getInnerTextCompleteRoomKits(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.completeRoomKits));
  }

  async expectCompleteRoomKitsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.completeRoomKits), timeoutMs, soft);
  }

  async clickLinkToEnInProductsVideoConferencingImxrkLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxrkLink));
  }

  async expectLinkToEnInProductsVideoConferencingImxrkLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxrkLink), timeoutMs, soft);
  }

  async clickLinkToEnInProductsVideoConferencingImxf5(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxf5));
  }

  async expectLinkToEnInProductsVideoConferencingImxf5Visible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxf5), timeoutMs, soft);
  }

  async clickWebCardZoomTeamsCertImxFoundationComputeTouchPanelBlackWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.webCardZoomTeamsCertImxFoundationComputeTouchPanelBlackWebp));
  }

  async expectWebCardZoomTeamsCertImxFoundationComputeTouchPanelBlackWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.webCardZoomTeamsCertImxFoundationComputeTouchPanelBlackWebp), timeoutMs, soft);
  }

  async getInnerTextScalableFoundationSystem(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.scalableFoundationSystem));
  }

  async expectScalableFoundationSystemVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.scalableFoundationSystem), timeoutMs, soft);
  }

  async clickLinkToEnInProductsVideoConferencingImxf5Link(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxf5Link));
  }

  async expectLinkToEnInProductsVideoConferencingImxf5LinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxf5Link), timeoutMs, soft);
  }

  async clickLinkToEnInProductsWirelessSystemsMxcw(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystemsMxcw));
  }

  async expectLinkToEnInProductsWirelessSystemsMxcwVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystemsMxcw), timeoutMs, soft);
  }

  async clickMxcwncsMXCW640MXC4163QTRGroupAdvancedWirelessExpansionWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.mxcwncsMXCW640MXC4163QTRGroupAdvancedWirelessExpansionWebp));
  }

  async expectMxcwncsMXCW640MXC4163QTRGroupAdvancedWirelessExpansionWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.mxcwncsMXCW640MXC4163QTRGroupAdvancedWirelessExpansionWebp), timeoutMs, soft);
  }

  async getInnerTextAdvancedWirelessExpansion(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.advancedWirelessExpansion));
  }

  async expectAdvancedWirelessExpansionVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.advancedWirelessExpansion), timeoutMs, soft);
  }

  async clickLinkToEnInProductsWirelessSystemsMxcwLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystemsMxcwLink));
  }

  async expectLinkToEnInProductsWirelessSystemsMxcwLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystemsMxcwLink), timeoutMs, soft);
  }

  async getInnerTextExperienceTheBenefitsOf(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.experienceTheBenefitsOf));
  }

  async expectExperienceTheBenefitsOfVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.experienceTheBenefitsOf), timeoutMs, soft);
  }

  async clickAccordionTitlePanel(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanel));
  }

  async doubleClickAccordionTitlePanel(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanel));
  }

  async expectAccordionTitlePanelVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanel), timeoutMs, soft);
  }

  async clickAccordionTitlePanelButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanelButton));
  }

  async doubleClickAccordionTitlePanelButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanelButton));
  }

  async expectAccordionTitlePanelButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanelButton), timeoutMs, soft);
  }

  async clickAccordionTitlePanelAccordionTitlePanel(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanelAccordionTitlePanel));
  }

  async doubleClickAccordionTitlePanelAccordionTitlePanel(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanelAccordionTitlePanel));
  }

  async expectAccordionTitlePanelAccordionTitlePanelVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanelAccordionTitlePanel), timeoutMs, soft);
  }

  async clickTrainingClassroomIMXRK8003Webp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.trainingClassroomIMXRK8003Webp));
  }

  async expectTrainingClassroomIMXRK8003WebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.trainingClassroomIMXRK8003Webp), timeoutMs, soft);
  }

  async getInnerTextOptimizedGovernmentSolutions(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.optimizedGovernmentSolutions));
  }

  async expectOptimizedGovernmentSolutionsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.optimizedGovernmentSolutions), timeoutMs, soft);
  }

  async clickLinkToEnInPartnersZoom(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersZoom));
  }

  async expectLinkToEnInPartnersZoomVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersZoom), timeoutMs, soft);
  }

  async clickLinkToEnInPartnersMicrosoft(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersMicrosoft));
  }

  async expectLinkToEnInPartnersMicrosoftVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersMicrosoft), timeoutMs, soft);
  }

  async clickGoogleMeetIcon2020Svg(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.googleMeetIcon2020Svg));
  }

  async expectGoogleMeetIcon2020SvgVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.googleMeetIcon2020Svg), timeoutMs, soft);
  }

  async clickLinkToEnInPartnersCisco(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersCisco));
  }

  async expectLinkToEnInPartnersCiscoVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersCisco), timeoutMs, soft);
  }

  async getInnerTextAreYourCollaborationInvestments(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.areYourCollaborationInvestments));
  }

  async expectAreYourCollaborationInvestmentsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.areYourCollaborationInvestments), timeoutMs, soft);
  }

  async clickDownloadIdcSFreeWhite(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.downloadIdcSFreeWhite));
  }

  async expectDownloadIdcSFreeWhiteVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.downloadIdcSFreeWhite), timeoutMs, soft);
  }

  async getInnerTextSolutionsByRoomSize(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.solutionsByRoomSize));
  }

  async expectSolutionsByRoomSizeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.solutionsByRoomSize), timeoutMs, soft);
  }

  async clickSmall(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.small));
  }

  async doubleClickSmall(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.small));
  }

  async expectSmallVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.small), timeoutMs, soft);
  }

  async clickMedium(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.medium));
  }

  async doubleClickMedium(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.medium));
  }

  async expectMediumVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.medium), timeoutMs, soft);
  }

  async clickLarge(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.large));
  }

  async doubleClickLarge(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.large));
  }

  async expectLargeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.large), timeoutMs, soft);
  }

  async clickTraining(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.training));
  }

  async doubleClickTraining(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.training));
  }

  async expectTrainingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.training), timeoutMs, soft);
  }

  async clickMultiPurpose(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.multiPurpose));
  }

  async doubleClickMultiPurpose(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.multiPurpose));
  }

  async expectMultiPurposeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.multiPurpose), timeoutMs, soft);
  }

  async getInnerTextSmallMeetingRooms(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.smallMeetingRooms));
  }

  async expectSmallMeetingRoomsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.smallMeetingRooms), timeoutMs, soft);
  }

  async clickImxRoomKit30(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.imxRoomKit30));
  }

  async expectImxRoomKit30Visible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.imxRoomKit30), timeoutMs, soft);
  }

  async clickIntelliMixFoundationSystemCollaboration(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.intelliMixFoundationSystemCollaboration));
  }

  async expectIntelliMixFoundationSystemCollaborationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.intelliMixFoundationSystemCollaboration), timeoutMs, soft);
  }

  async clickMXA902CeilingArrayMicrophone(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.mXA902CeilingArrayMicrophone));
  }

  async expectMXA902CeilingArrayMicrophoneVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.mXA902CeilingArrayMicrophone), timeoutMs, soft);
  }

  async getInnerTextEnhanceTheExperienceWith(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.enhanceTheExperienceWith));
  }

  async expectEnhanceTheExperienceWithVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.enhanceTheExperienceWith), timeoutMs, soft);
  }

  async clickUlxDDigitalWirelessSystems(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.ulxDDigitalWirelessSystems));
  }

  async expectUlxDDigitalWirelessSystemsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.ulxDDigitalWirelessSystems), timeoutMs, soft);
  }

  async clickMXA902CeilingArrayMicrophoneLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.mXA902CeilingArrayMicrophoneLink));
  }

  async expectMXA902CeilingArrayMicrophoneLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.mXA902CeilingArrayMicrophoneLink), timeoutMs, soft);
  }

  async clickNewMXA901CeilingArray(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.newMXA901CeilingArray));
  }

  async expectNewMXA901CeilingArrayVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.newMXA901CeilingArray), timeoutMs, soft);
  }

  async clickMXA710MXA710LinearArray(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.mXA710MXA710LinearArray));
  }

  async expectMXA710MXA710LinearArrayVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.mXA710MXA710LinearArray), timeoutMs, soft);
  }

  async clickIntelliMixP300AudioConferencing(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.intelliMixP300AudioConferencing));
  }

  async expectIntelliMixP300AudioConferencingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.intelliMixP300AudioConferencing), timeoutMs, soft);
  }

  async clickMxaMuteMuteButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.mxaMuteMuteButton));
  }

  async expectMxaMuteMuteButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.mxaMuteMuteButton), timeoutMs, soft);
  }

  async clickPreviousSlide(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.previousSlide));
  }

  async doubleClickPreviousSlide(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.previousSlide));
  }

  async expectPreviousSlideVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.previousSlide), timeoutMs, soft);
  }

  async clickNextSlide(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.nextSlide));
  }

  async doubleClickNextSlide(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.nextSlide));
  }

  async expectNextSlideVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.nextSlide), timeoutMs, soft);
  }

  async getInnerTextContactUs(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.contactUs));
  }

  async expectContactUsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.contactUs), timeoutMs, soft);
  }

  async clickLinkToEnInLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLink));
  }

  async expectLinkToEnInLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLink), timeoutMs, soft);
  }

  async getInnerTextStayConnected(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.stayConnected));
  }

  async expectStayConnectedVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.stayConnected), timeoutMs, soft);
  }

  async clickLinkToEnInNewsletter(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInNewsletter));
  }

  async expectLinkToEnInNewsletterVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInNewsletter), timeoutMs, soft);
  }

  async clickProductsButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.productsButton));
  }

  async doubleClickProductsButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.productsButton));
  }

  async expectProductsButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.productsButton), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMicrophones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsMicrophones));
  }

  async expectLinkToEnInProductsMicrophonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsMicrophones), timeoutMs, soft);
  }

  async clickLinkToEnInProductsWirelessSystems(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystems));
  }

  async expectLinkToEnInProductsWirelessSystemsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystems), timeoutMs, soft);
  }

  async clickLinkToEnInProductsVideoConferencing(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencing));
  }

  async expectLinkToEnInProductsVideoConferencingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencing), timeoutMs, soft);
  }

  async clickLinkToEnInProductsHeadphones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsHeadphones));
  }

  async expectLinkToEnInProductsHeadphonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsHeadphones), timeoutMs, soft);
  }

  async clickLinkToEnInProductsEarphones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsEarphones));
  }

  async expectLinkToEnInProductsEarphonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsEarphones), timeoutMs, soft);
  }

  async clickLinkToEnInProductsInEarMonitoring(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsInEarMonitoring));
  }

  async expectLinkToEnInProductsInEarMonitoringVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsInEarMonitoring), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMixers(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsMixers));
  }

  async expectLinkToEnInProductsMixersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsMixers), timeoutMs, soft);
  }

  async clickLinkToEnInProductsAccessories(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsAccessories));
  }

  async expectLinkToEnInProductsAccessoriesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsAccessories), timeoutMs, soft);
  }

  async clickLinkToEnInProductsSoftware(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsSoftware));
  }

  async expectLinkToEnInProductsSoftwareVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsSoftware), timeoutMs, soft);
  }

  async clickLinkToEnInProducts(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProducts));
  }

  async expectLinkToEnInProductsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProducts), timeoutMs, soft);
  }

  async clickAboutShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.aboutShure));
  }

  async doubleClickAboutShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.aboutShure));
  }

  async expectAboutShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.aboutShure), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUs(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUs));
  }

  async expectLinkToEnInAboutUsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUs), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsHistory(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsHistory));
  }

  async expectLinkToEnInAboutUsHistoryVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsHistory), timeoutMs, soft);
  }

  async clickLinkToEnInCareers(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInCareers));
  }

  async expectLinkToEnInCareersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInCareers), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsTheMixMatters(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async expectLinkToEnInAboutUsTheMixMattersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsSustainability(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSustainability));
  }

  async expectLinkToEnInAboutUsSustainabilityVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSustainability), timeoutMs, soft);
  }

  async clickLinkToEnInPartners(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartners));
  }

  async expectLinkToEnInPartnersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartners), timeoutMs, soft);
  }

  async clickChangeCookiePreferences(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.changeCookiePreferences));
  }

  async expectChangeCookiePreferencesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.changeCookiePreferences), timeoutMs, soft);
  }

  async clickLinkToEnInLegalCandidatePrivacyPolicy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs, soft);
  }

  async clickInsightsEvents(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.insightsEvents));
  }

  async doubleClickInsightsEvents(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.insightsEvents));
  }

  async expectInsightsEventsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.insightsEvents), timeoutMs, soft);
  }

  async clickLinkToEnInInsights(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInInsights));
  }

  async expectLinkToEnInInsightsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInInsights), timeoutMs, soft);
  }

  async clickLinkToEnInNewsroom(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInNewsroom));
  }

  async expectLinkToEnInNewsroomVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInNewsroom), timeoutMs, soft);
  }

  async clickLinkToEnInEvents(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInEvents));
  }

  async expectLinkToEnInEventsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInEvents), timeoutMs, soft);
  }

  async clickLinkToEnInLivestream(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLivestream));
  }

  async expectLinkToEnInLivestreamVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLivestream), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsSpectrum(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSpectrum));
  }

  async expectLinkToEnInAboutUsSpectrumVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSpectrum), timeoutMs, soft);
  }

  async clickSupportButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.supportButton));
  }

  async doubleClickSupportButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.supportButton));
  }

  async expectSupportButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.supportButton), timeoutMs, soft);
  }

  async clickLinkToEnInSupportServiceRepair(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportServiceRepair));
  }

  async expectLinkToEnInSupportServiceRepairVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportServiceRepair), timeoutMs, soft);
  }

  async clickLinkToEnInSearch(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSearch));
  }

  async expectLinkToEnInSearchVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSearch), timeoutMs, soft);
  }

  async clickLinkToEnInSupportTools(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportTools));
  }

  async expectLinkToEnInSupportToolsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportTools), timeoutMs, soft);
  }

  async clickLinkToEnInShureAcademy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInShureAcademy));
  }

  async expectLinkToEnInShureAcademyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInShureAcademy), timeoutMs, soft);
  }

  async clickLinkToEnInSupportDownloadsSoftwareFirmwareArchive(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs, soft);
  }

  async clickLinkToEnInSupportWarranty(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportWarranty));
  }

  async expectLinkToEnInSupportWarrantyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportWarranty), timeoutMs, soft);
  }

  async clickLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsSecurity(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSecurity));
  }

  async expectLinkToEnInAboutUsSecurityVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSecurity), timeoutMs, soft);
  }

  async clickLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs, soft);
  }

  async clickLinkToEnInSupport(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupport));
  }

  async expectLinkToEnInSupportVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupport), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwFacebookComShureinc(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async expectLinkToHttpsWwwFacebookComShureincVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs, soft);
  }

  async clickLinkToHttpsTwitterComShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsTwitterComShure));
  }

  async expectLinkToHttpsTwitterComShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsTwitterComShure), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwInstagramComShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwInstagramComShure));
  }

  async expectLinkToHttpsWwwInstagramComShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwInstagramComShure), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwLinkedinComCompanyShureIncorporated(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs, soft);
  }

  async clickLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwYoutubeComUserShureinc(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwTiktokComShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwTiktokComShure));
  }

  async expectLinkToHttpsWwwTiktokComShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwTiktokComShure), timeoutMs, soft);
  }

  async clickLinkToEnInLegalPrivacy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalPrivacy));
  }

  async expectLinkToEnInLegalPrivacyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalPrivacy), timeoutMs, soft);
  }

  async clickLinkToEnInLegalTermsAndConditionsOfWebsiteUse(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs, soft);
  }

  async clickLinkToEnInLegal(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegal));
  }

  async expectLinkToEnInLegalVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegal), timeoutMs, soft);
  }

  async clickLinkToEnInLegalImprint(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalImprint));
  }

  async expectLinkToEnInLegalImprintVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalImprint), timeoutMs, soft);
  }

  async fillPi428102431203(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431203), value);
  }

  async clearPi428102431203(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431203));
  }

  async getPi428102431203Value(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431203));
  }

  async expectPi428102431203Visible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431203), timeoutMs, soft);
  }

  async fillPi428102431206(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431206), value);
  }

  async clearPi428102431206(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431206));
  }

  async getPi428102431206Value(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431206));
  }

  async expectPi428102431206Visible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431206), timeoutMs, soft);
  }

  async fillPi428102431209(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431209), value);
  }

  async clearPi428102431209(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431209));
  }

  async getPi428102431209Value(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431209));
  }

  async expectPi428102431209Visible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431209), timeoutMs, soft);
  }

  async selectPi428102431212(value: string): Promise<void> {
    await selectOptionWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431212), value);
  }

  async expectPi428102431212Visible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431212), timeoutMs, soft);
  }

  async checkYes(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.yes));
  }

  async isYesChecked(): Promise<boolean> {
    return webLocator(this.page, GovernmentSolutionsPage.L.yes).isChecked();
  }

  async expectYesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.yes), timeoutMs, soft);
  }

  async expectYesChecked(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.yes), timeoutMs, soft);
  }

  async checkNo(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.no));
  }

  async isNoChecked(): Promise<boolean> {
    return webLocator(this.page, GovernmentSolutionsPage.L.no).isChecked();
  }

  async expectNoVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.no), timeoutMs, soft);
  }

  async expectNoChecked(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.no), timeoutMs, soft);
  }

  async clickPrivacyPolicy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.privacyPolicy));
  }

  async expectPrivacyPolicyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.privacyPolicy), timeoutMs, soft);
  }

  async clickToggleTheBugherdSidebar(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.toggleTheBugherdSidebar));
  }

  async doubleClickToggleTheBugherdSidebar(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.toggleTheBugherdSidebar));
  }

  async expectToggleTheBugherdSidebarVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, GovernmentSolutionsPage.L.toggleTheBugherdSidebar), timeoutMs, soft);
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
    await expectPageTitle(this.page, 'Government Microphone Systems - Shure India', timeoutMs);
  }

  /** Repeats once per item in a repeating list/feed (2 occurrences captured) — pass itemText (any distinguishing text from the specific item/row/post) to target the right one. Example item text seen while recording: "Ceiling Array Microphone", "MXA710 Linear Array Microphone". */
  async clickProductColorButton(itemText: string): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...GovernmentSolutionsPage.L.productColorButton, scopeText: itemText }));
  }

  async doubleClickProductColorButton(itemText: string): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, { ...GovernmentSolutionsPage.L.productColorButton, scopeText: itemText }));
  }

  async expectProductColorButtonVisible(itemText: string, timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, { ...GovernmentSolutionsPage.L.productColorButton, scopeText: itemText }), timeoutMs, soft);
  }


  async longPressSkipToContent(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.skipToContent));
  }

  async expectSkipToContentHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.skipToContent), expected, timeoutMs);
  }

  async expectSkipToContentContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.skipToContent), substring, timeoutMs);
  }

  async expectSkipToContentValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.skipToContent), value, timeoutMs);
  }

  async expectSkipToContentEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.skipToContent), count, timeoutMs);
  }

  async scrollSkipToContentIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.skipToContent));
  }

  async longPressIndia(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.india));
  }

  async expectIndiaHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.india), timeoutMs);
  }

  async expectIndiaText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.india), expected, timeoutMs);
  }

  async expectIndiaContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.india), substring, timeoutMs);
  }

  async expectIndiaValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.india), value, timeoutMs);
  }

  async expectIndiaEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.india), timeoutMs);
  }

  async expectIndiaDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.india), timeoutMs);
  }

  async expectIndiaChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.india), timeoutMs);
  }

  async expectIndiaUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.india), timeoutMs);
  }

  async expectIndiaFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.india), timeoutMs);
  }

  async expectIndiaCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.india), count, timeoutMs);
  }

  async scrollIndiaIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.india));
  }

  async doubleClickLinkToEnInPartnerLocator(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnerLocator));
  }

  async longPressLinkToEnInPartnerLocator(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnerLocator));
  }

  async expectLinkToEnInPartnerLocatorHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnerLocator), expected, timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnerLocator), substring, timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnerLocator), value, timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnerLocator), count, timeoutMs);
  }

  async scrollLinkToEnInPartnerLocatorIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnerLocator));
  }

  async doubleClickLinkToHttpsCloudShureCom(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsCloudShureCom));
  }

  async longPressLinkToHttpsCloudShureCom(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsCloudShureCom));
  }

  async expectLinkToHttpsCloudShureComHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsCloudShureCom), expected, timeoutMs);
  }

  async expectLinkToHttpsCloudShureComContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsCloudShureCom), substring, timeoutMs);
  }

  async expectLinkToHttpsCloudShureComValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsCloudShureCom), value, timeoutMs);
  }

  async expectLinkToHttpsCloudShureComEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsCloudShureCom), count, timeoutMs);
  }

  async scrollLinkToHttpsCloudShureComIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsCloudShureCom));
  }

  async doubleClickLinkToEnIn(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnIn));
  }

  async longPressLinkToEnIn(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnIn));
  }

  async expectLinkToEnInHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnIn), expected, timeoutMs);
  }

  async expectLinkToEnInContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnIn), substring, timeoutMs);
  }

  async expectLinkToEnInValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnIn), value, timeoutMs);
  }

  async expectLinkToEnInEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnIn), count, timeoutMs);
  }

  async scrollLinkToEnInIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnIn));
  }

  async longPressProducts(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.products));
  }

  async expectProductsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.products), timeoutMs);
  }

  async expectProductsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.products), expected, timeoutMs);
  }

  async expectProductsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.products), substring, timeoutMs);
  }

  async expectProductsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.products), value, timeoutMs);
  }

  async expectProductsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.products), timeoutMs);
  }

  async expectProductsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.products), timeoutMs);
  }

  async expectProductsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.products), timeoutMs);
  }

  async expectProductsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.products), timeoutMs);
  }

  async expectProductsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.products), timeoutMs);
  }

  async expectProductsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.products), count, timeoutMs);
  }

  async scrollProductsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.products));
  }

  async longPressDiscover(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.discover));
  }

  async expectDiscoverHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.discover), timeoutMs);
  }

  async expectDiscoverText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.discover), expected, timeoutMs);
  }

  async expectDiscoverContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.discover), substring, timeoutMs);
  }

  async expectDiscoverValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.discover), value, timeoutMs);
  }

  async expectDiscoverEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.discover), timeoutMs);
  }

  async expectDiscoverDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.discover), timeoutMs);
  }

  async expectDiscoverChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.discover), timeoutMs);
  }

  async expectDiscoverUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.discover), timeoutMs);
  }

  async expectDiscoverFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.discover), timeoutMs);
  }

  async expectDiscoverCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.discover), count, timeoutMs);
  }

  async scrollDiscoverIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.discover));
  }

  async longPressSupport(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.support));
  }

  async expectSupportHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.support), timeoutMs);
  }

  async expectSupportText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.support), expected, timeoutMs);
  }

  async expectSupportContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.support), substring, timeoutMs);
  }

  async expectSupportValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.support), value, timeoutMs);
  }

  async expectSupportEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.support), timeoutMs);
  }

  async expectSupportDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.support), timeoutMs);
  }

  async expectSupportChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.support), timeoutMs);
  }

  async expectSupportUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.support), timeoutMs);
  }

  async expectSupportFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.support), timeoutMs);
  }

  async expectSupportCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.support), count, timeoutMs);
  }

  async scrollSupportIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.support));
  }

  async typeTextSearch(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.search), value);
  }

  async expectSearchHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.search), timeoutMs);
  }

  async expectSearchText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.search), expected, timeoutMs);
  }

  async expectSearchContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.search), substring, timeoutMs);
  }

  async expectSearchValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.search), value, timeoutMs);
  }

  async expectSearchEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.search), timeoutMs);
  }

  async expectSearchDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.search), timeoutMs);
  }

  async expectSearchChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.search), timeoutMs);
  }

  async expectSearchUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.search), timeoutMs);
  }

  async expectSearchFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.search), timeoutMs);
  }

  async expectSearchCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.search), count, timeoutMs);
  }

  async scrollSearchIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.search));
  }

  async doubleClickSearchIcon(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.searchIcon));
  }

  async longPressSearchIcon(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.searchIcon));
  }

  async expectSearchIconHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.searchIcon), expected, timeoutMs);
  }

  async expectSearchIconContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.searchIcon), substring, timeoutMs);
  }

  async expectSearchIconValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.searchIcon), value, timeoutMs);
  }

  async expectSearchIconEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.searchIcon), count, timeoutMs);
  }

  async scrollSearchIconIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.searchIcon));
  }

  async doubleClickLinkToEnInSolutions(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutions));
  }

  async longPressLinkToEnInSolutions(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutions));
  }

  async expectLinkToEnInSolutionsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutions), timeoutMs);
  }

  async expectLinkToEnInSolutionsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutions), expected, timeoutMs);
  }

  async expectLinkToEnInSolutionsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutions), substring, timeoutMs);
  }

  async expectLinkToEnInSolutionsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutions), value, timeoutMs);
  }

  async expectLinkToEnInSolutionsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutions), timeoutMs);
  }

  async expectLinkToEnInSolutionsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutions), timeoutMs);
  }

  async expectLinkToEnInSolutionsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutions), timeoutMs);
  }

  async expectLinkToEnInSolutionsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutions), timeoutMs);
  }

  async expectLinkToEnInSolutionsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutions), timeoutMs);
  }

  async expectLinkToEnInSolutionsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutions), count, timeoutMs);
  }

  async scrollLinkToEnInSolutionsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutions));
  }

  async doubleClickZhejiangUniversityCaseStudyMXCW6402CnJpeg(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.zhejiangUniversityCaseStudyMXCW6402CnJpeg));
  }

  async longPressZhejiangUniversityCaseStudyMXCW6402CnJpeg(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.zhejiangUniversityCaseStudyMXCW6402CnJpeg));
  }

  async expectZhejiangUniversityCaseStudyMXCW6402CnJpegHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.zhejiangUniversityCaseStudyMXCW6402CnJpeg), timeoutMs);
  }

  async expectZhejiangUniversityCaseStudyMXCW6402CnJpegText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.zhejiangUniversityCaseStudyMXCW6402CnJpeg), expected, timeoutMs);
  }

  async expectZhejiangUniversityCaseStudyMXCW6402CnJpegContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.zhejiangUniversityCaseStudyMXCW6402CnJpeg), substring, timeoutMs);
  }

  async expectZhejiangUniversityCaseStudyMXCW6402CnJpegValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.zhejiangUniversityCaseStudyMXCW6402CnJpeg), value, timeoutMs);
  }

  async expectZhejiangUniversityCaseStudyMXCW6402CnJpegEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.zhejiangUniversityCaseStudyMXCW6402CnJpeg), timeoutMs);
  }

  async expectZhejiangUniversityCaseStudyMXCW6402CnJpegDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.zhejiangUniversityCaseStudyMXCW6402CnJpeg), timeoutMs);
  }

  async expectZhejiangUniversityCaseStudyMXCW6402CnJpegChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.zhejiangUniversityCaseStudyMXCW6402CnJpeg), timeoutMs);
  }

  async expectZhejiangUniversityCaseStudyMXCW6402CnJpegUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.zhejiangUniversityCaseStudyMXCW6402CnJpeg), timeoutMs);
  }

  async expectZhejiangUniversityCaseStudyMXCW6402CnJpegFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.zhejiangUniversityCaseStudyMXCW6402CnJpeg), timeoutMs);
  }

  async expectZhejiangUniversityCaseStudyMXCW6402CnJpegCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.zhejiangUniversityCaseStudyMXCW6402CnJpeg), count, timeoutMs);
  }

  async scrollZhejiangUniversityCaseStudyMXCW6402CnJpegIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.zhejiangUniversityCaseStudyMXCW6402CnJpeg));
  }

  async clickGovernmentCollaborationSolutions(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.governmentCollaborationSolutions));
  }

  async doubleClickGovernmentCollaborationSolutions(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.governmentCollaborationSolutions));
  }

  async longPressGovernmentCollaborationSolutions(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.governmentCollaborationSolutions));
  }

  async expectGovernmentCollaborationSolutionsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.governmentCollaborationSolutions), timeoutMs);
  }

  async expectGovernmentCollaborationSolutionsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.governmentCollaborationSolutions), expected, timeoutMs);
  }

  async expectGovernmentCollaborationSolutionsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.governmentCollaborationSolutions), substring, timeoutMs);
  }

  async expectGovernmentCollaborationSolutionsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.governmentCollaborationSolutions), value, timeoutMs);
  }

  async expectGovernmentCollaborationSolutionsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.governmentCollaborationSolutions), timeoutMs);
  }

  async expectGovernmentCollaborationSolutionsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.governmentCollaborationSolutions), timeoutMs);
  }

  async expectGovernmentCollaborationSolutionsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.governmentCollaborationSolutions), timeoutMs);
  }

  async expectGovernmentCollaborationSolutionsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.governmentCollaborationSolutions), timeoutMs);
  }

  async expectGovernmentCollaborationSolutionsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.governmentCollaborationSolutions), timeoutMs);
  }

  async expectGovernmentCollaborationSolutionsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.governmentCollaborationSolutions), count, timeoutMs);
  }

  async scrollGovernmentCollaborationSolutionsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.governmentCollaborationSolutions));
  }

  async doubleClickLinkToEnInSolutionsGovernmentSolutions(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutionsGovernmentSolutions));
  }

  async longPressLinkToEnInSolutionsGovernmentSolutions(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutionsGovernmentSolutions));
  }

  async expectLinkToEnInSolutionsGovernmentSolutionsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutionsGovernmentSolutions), timeoutMs);
  }

  async expectLinkToEnInSolutionsGovernmentSolutionsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutionsGovernmentSolutions), expected, timeoutMs);
  }

  async expectLinkToEnInSolutionsGovernmentSolutionsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutionsGovernmentSolutions), substring, timeoutMs);
  }

  async expectLinkToEnInSolutionsGovernmentSolutionsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutionsGovernmentSolutions), value, timeoutMs);
  }

  async expectLinkToEnInSolutionsGovernmentSolutionsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutionsGovernmentSolutions), timeoutMs);
  }

  async expectLinkToEnInSolutionsGovernmentSolutionsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutionsGovernmentSolutions), timeoutMs);
  }

  async expectLinkToEnInSolutionsGovernmentSolutionsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutionsGovernmentSolutions), timeoutMs);
  }

  async expectLinkToEnInSolutionsGovernmentSolutionsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutionsGovernmentSolutions), timeoutMs);
  }

  async expectLinkToEnInSolutionsGovernmentSolutionsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutionsGovernmentSolutions), timeoutMs);
  }

  async expectLinkToEnInSolutionsGovernmentSolutionsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutionsGovernmentSolutions), count, timeoutMs);
  }

  async scrollLinkToEnInSolutionsGovernmentSolutionsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutionsGovernmentSolutions));
  }

  async doubleClickLinkToEnInSolutionsGovernmentHeardemo(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutionsGovernmentHeardemo));
  }

  async longPressLinkToEnInSolutionsGovernmentHeardemo(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutionsGovernmentHeardemo));
  }

  async expectLinkToEnInSolutionsGovernmentHeardemoHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutionsGovernmentHeardemo), timeoutMs);
  }

  async expectLinkToEnInSolutionsGovernmentHeardemoText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutionsGovernmentHeardemo), expected, timeoutMs);
  }

  async expectLinkToEnInSolutionsGovernmentHeardemoContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutionsGovernmentHeardemo), substring, timeoutMs);
  }

  async expectLinkToEnInSolutionsGovernmentHeardemoValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutionsGovernmentHeardemo), value, timeoutMs);
  }

  async expectLinkToEnInSolutionsGovernmentHeardemoEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutionsGovernmentHeardemo), timeoutMs);
  }

  async expectLinkToEnInSolutionsGovernmentHeardemoDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutionsGovernmentHeardemo), timeoutMs);
  }

  async expectLinkToEnInSolutionsGovernmentHeardemoChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutionsGovernmentHeardemo), timeoutMs);
  }

  async expectLinkToEnInSolutionsGovernmentHeardemoUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutionsGovernmentHeardemo), timeoutMs);
  }

  async expectLinkToEnInSolutionsGovernmentHeardemoFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutionsGovernmentHeardemo), timeoutMs);
  }

  async expectLinkToEnInSolutionsGovernmentHeardemoCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutionsGovernmentHeardemo), count, timeoutMs);
  }

  async scrollLinkToEnInSolutionsGovernmentHeardemoIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSolutionsGovernmentHeardemo));
  }

  async clickGovernmentCollaborationSolutions2(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.governmentCollaborationSolutions2));
  }

  async doubleClickGovernmentCollaborationSolutions2(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.governmentCollaborationSolutions2));
  }

  async longPressGovernmentCollaborationSolutions2(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.governmentCollaborationSolutions2));
  }

  async expectGovernmentCollaborationSolutions2Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.governmentCollaborationSolutions2), timeoutMs);
  }

  async expectGovernmentCollaborationSolutions2Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.governmentCollaborationSolutions2), expected, timeoutMs);
  }

  async expectGovernmentCollaborationSolutions2ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.governmentCollaborationSolutions2), substring, timeoutMs);
  }

  async expectGovernmentCollaborationSolutions2Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.governmentCollaborationSolutions2), value, timeoutMs);
  }

  async expectGovernmentCollaborationSolutions2Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.governmentCollaborationSolutions2), timeoutMs);
  }

  async expectGovernmentCollaborationSolutions2Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.governmentCollaborationSolutions2), timeoutMs);
  }

  async expectGovernmentCollaborationSolutions2Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.governmentCollaborationSolutions2), timeoutMs);
  }

  async expectGovernmentCollaborationSolutions2Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.governmentCollaborationSolutions2), timeoutMs);
  }

  async expectGovernmentCollaborationSolutions2Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.governmentCollaborationSolutions2), timeoutMs);
  }

  async expectGovernmentCollaborationSolutions2Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.governmentCollaborationSolutions2), count, timeoutMs);
  }

  async scrollGovernmentCollaborationSolutions2IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.governmentCollaborationSolutions2));
  }

  async doubleClickLinkToEnInProductsVideoConferencingImxrk(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxrk));
  }

  async longPressLinkToEnInProductsVideoConferencingImxrk(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxrk));
  }

  async expectLinkToEnInProductsVideoConferencingImxrkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxrk), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxrkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxrk), expected, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxrkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxrk), substring, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxrkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxrk), value, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxrkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxrk), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxrkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxrk), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxrkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxrk), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxrkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxrk), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxrkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxrk), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxrkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxrk), count, timeoutMs);
  }

  async scrollLinkToEnInProductsVideoConferencingImxrkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxrk));
  }

  async doubleClickWebCardZoomTeamsCertIMXRK70BlackScreenWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.webCardZoomTeamsCertIMXRK70BlackScreenWebp));
  }

  async longPressWebCardZoomTeamsCertIMXRK70BlackScreenWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.webCardZoomTeamsCertIMXRK70BlackScreenWebp));
  }

  async expectWebCardZoomTeamsCertIMXRK70BlackScreenWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.webCardZoomTeamsCertIMXRK70BlackScreenWebp), timeoutMs);
  }

  async expectWebCardZoomTeamsCertIMXRK70BlackScreenWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.webCardZoomTeamsCertIMXRK70BlackScreenWebp), expected, timeoutMs);
  }

  async expectWebCardZoomTeamsCertIMXRK70BlackScreenWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.webCardZoomTeamsCertIMXRK70BlackScreenWebp), substring, timeoutMs);
  }

  async expectWebCardZoomTeamsCertIMXRK70BlackScreenWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.webCardZoomTeamsCertIMXRK70BlackScreenWebp), value, timeoutMs);
  }

  async expectWebCardZoomTeamsCertIMXRK70BlackScreenWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.webCardZoomTeamsCertIMXRK70BlackScreenWebp), timeoutMs);
  }

  async expectWebCardZoomTeamsCertIMXRK70BlackScreenWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.webCardZoomTeamsCertIMXRK70BlackScreenWebp), timeoutMs);
  }

  async expectWebCardZoomTeamsCertIMXRK70BlackScreenWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.webCardZoomTeamsCertIMXRK70BlackScreenWebp), timeoutMs);
  }

  async expectWebCardZoomTeamsCertIMXRK70BlackScreenWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.webCardZoomTeamsCertIMXRK70BlackScreenWebp), timeoutMs);
  }

  async expectWebCardZoomTeamsCertIMXRK70BlackScreenWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.webCardZoomTeamsCertIMXRK70BlackScreenWebp), timeoutMs);
  }

  async expectWebCardZoomTeamsCertIMXRK70BlackScreenWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.webCardZoomTeamsCertIMXRK70BlackScreenWebp), count, timeoutMs);
  }

  async scrollWebCardZoomTeamsCertIMXRK70BlackScreenWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.webCardZoomTeamsCertIMXRK70BlackScreenWebp));
  }

  async clickCompleteRoomKits(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.completeRoomKits));
  }

  async doubleClickCompleteRoomKits(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.completeRoomKits));
  }

  async longPressCompleteRoomKits(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.completeRoomKits));
  }

  async expectCompleteRoomKitsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.completeRoomKits), timeoutMs);
  }

  async expectCompleteRoomKitsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.completeRoomKits), expected, timeoutMs);
  }

  async expectCompleteRoomKitsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.completeRoomKits), substring, timeoutMs);
  }

  async expectCompleteRoomKitsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.completeRoomKits), value, timeoutMs);
  }

  async expectCompleteRoomKitsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.completeRoomKits), timeoutMs);
  }

  async expectCompleteRoomKitsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.completeRoomKits), timeoutMs);
  }

  async expectCompleteRoomKitsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.completeRoomKits), timeoutMs);
  }

  async expectCompleteRoomKitsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.completeRoomKits), timeoutMs);
  }

  async expectCompleteRoomKitsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.completeRoomKits), timeoutMs);
  }

  async expectCompleteRoomKitsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.completeRoomKits), count, timeoutMs);
  }

  async scrollCompleteRoomKitsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.completeRoomKits));
  }

  async doubleClickLinkToEnInProductsVideoConferencingImxrkLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxrkLink));
  }

  async longPressLinkToEnInProductsVideoConferencingImxrkLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxrkLink));
  }

  async expectLinkToEnInProductsVideoConferencingImxrkLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxrkLink), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxrkLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxrkLink), expected, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxrkLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxrkLink), substring, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxrkLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxrkLink), value, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxrkLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxrkLink), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxrkLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxrkLink), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxrkLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxrkLink), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxrkLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxrkLink), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxrkLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxrkLink), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxrkLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxrkLink), count, timeoutMs);
  }

  async scrollLinkToEnInProductsVideoConferencingImxrkLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxrkLink));
  }

  async doubleClickLinkToEnInProductsVideoConferencingImxf5(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxf5));
  }

  async longPressLinkToEnInProductsVideoConferencingImxf5(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxf5));
  }

  async expectLinkToEnInProductsVideoConferencingImxf5Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxf5), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxf5Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxf5), expected, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxf5ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxf5), substring, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxf5Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxf5), value, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxf5Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxf5), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxf5Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxf5), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxf5Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxf5), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxf5Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxf5), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxf5Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxf5), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxf5Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxf5), count, timeoutMs);
  }

  async scrollLinkToEnInProductsVideoConferencingImxf5IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxf5));
  }

  async doubleClickWebCardZoomTeamsCertImxFoundationComputeTouchPanelBlackWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.webCardZoomTeamsCertImxFoundationComputeTouchPanelBlackWebp));
  }

  async longPressWebCardZoomTeamsCertImxFoundationComputeTouchPanelBlackWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.webCardZoomTeamsCertImxFoundationComputeTouchPanelBlackWebp));
  }

  async expectWebCardZoomTeamsCertImxFoundationComputeTouchPanelBlackWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.webCardZoomTeamsCertImxFoundationComputeTouchPanelBlackWebp), timeoutMs);
  }

  async expectWebCardZoomTeamsCertImxFoundationComputeTouchPanelBlackWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.webCardZoomTeamsCertImxFoundationComputeTouchPanelBlackWebp), expected, timeoutMs);
  }

  async expectWebCardZoomTeamsCertImxFoundationComputeTouchPanelBlackWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.webCardZoomTeamsCertImxFoundationComputeTouchPanelBlackWebp), substring, timeoutMs);
  }

  async expectWebCardZoomTeamsCertImxFoundationComputeTouchPanelBlackWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.webCardZoomTeamsCertImxFoundationComputeTouchPanelBlackWebp), value, timeoutMs);
  }

  async expectWebCardZoomTeamsCertImxFoundationComputeTouchPanelBlackWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.webCardZoomTeamsCertImxFoundationComputeTouchPanelBlackWebp), timeoutMs);
  }

  async expectWebCardZoomTeamsCertImxFoundationComputeTouchPanelBlackWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.webCardZoomTeamsCertImxFoundationComputeTouchPanelBlackWebp), timeoutMs);
  }

  async expectWebCardZoomTeamsCertImxFoundationComputeTouchPanelBlackWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.webCardZoomTeamsCertImxFoundationComputeTouchPanelBlackWebp), timeoutMs);
  }

  async expectWebCardZoomTeamsCertImxFoundationComputeTouchPanelBlackWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.webCardZoomTeamsCertImxFoundationComputeTouchPanelBlackWebp), timeoutMs);
  }

  async expectWebCardZoomTeamsCertImxFoundationComputeTouchPanelBlackWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.webCardZoomTeamsCertImxFoundationComputeTouchPanelBlackWebp), timeoutMs);
  }

  async expectWebCardZoomTeamsCertImxFoundationComputeTouchPanelBlackWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.webCardZoomTeamsCertImxFoundationComputeTouchPanelBlackWebp), count, timeoutMs);
  }

  async scrollWebCardZoomTeamsCertImxFoundationComputeTouchPanelBlackWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.webCardZoomTeamsCertImxFoundationComputeTouchPanelBlackWebp));
  }

  async clickScalableFoundationSystem(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.scalableFoundationSystem));
  }

  async doubleClickScalableFoundationSystem(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.scalableFoundationSystem));
  }

  async longPressScalableFoundationSystem(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.scalableFoundationSystem));
  }

  async expectScalableFoundationSystemHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.scalableFoundationSystem), timeoutMs);
  }

  async expectScalableFoundationSystemText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.scalableFoundationSystem), expected, timeoutMs);
  }

  async expectScalableFoundationSystemContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.scalableFoundationSystem), substring, timeoutMs);
  }

  async expectScalableFoundationSystemValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.scalableFoundationSystem), value, timeoutMs);
  }

  async expectScalableFoundationSystemEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.scalableFoundationSystem), timeoutMs);
  }

  async expectScalableFoundationSystemDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.scalableFoundationSystem), timeoutMs);
  }

  async expectScalableFoundationSystemChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.scalableFoundationSystem), timeoutMs);
  }

  async expectScalableFoundationSystemUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.scalableFoundationSystem), timeoutMs);
  }

  async expectScalableFoundationSystemFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.scalableFoundationSystem), timeoutMs);
  }

  async expectScalableFoundationSystemCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.scalableFoundationSystem), count, timeoutMs);
  }

  async scrollScalableFoundationSystemIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.scalableFoundationSystem));
  }

  async doubleClickLinkToEnInProductsVideoConferencingImxf5Link(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxf5Link));
  }

  async longPressLinkToEnInProductsVideoConferencingImxf5Link(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxf5Link));
  }

  async expectLinkToEnInProductsVideoConferencingImxf5LinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxf5Link), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxf5LinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxf5Link), expected, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxf5LinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxf5Link), substring, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxf5LinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxf5Link), value, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxf5LinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxf5Link), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxf5LinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxf5Link), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxf5LinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxf5Link), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxf5LinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxf5Link), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxf5LinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxf5Link), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxf5LinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxf5Link), count, timeoutMs);
  }

  async scrollLinkToEnInProductsVideoConferencingImxf5LinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencingImxf5Link));
  }

  async doubleClickLinkToEnInProductsWirelessSystemsMxcw(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystemsMxcw));
  }

  async longPressLinkToEnInProductsWirelessSystemsMxcw(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystemsMxcw));
  }

  async expectLinkToEnInProductsWirelessSystemsMxcwHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystemsMxcw), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsMxcwText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystemsMxcw), expected, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsMxcwContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystemsMxcw), substring, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsMxcwValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystemsMxcw), value, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsMxcwEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystemsMxcw), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsMxcwDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystemsMxcw), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsMxcwChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystemsMxcw), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsMxcwUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystemsMxcw), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsMxcwFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystemsMxcw), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsMxcwCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystemsMxcw), count, timeoutMs);
  }

  async scrollLinkToEnInProductsWirelessSystemsMxcwIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystemsMxcw));
  }

  async doubleClickMxcwncsMXCW640MXC4163QTRGroupAdvancedWirelessExpansionWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.mxcwncsMXCW640MXC4163QTRGroupAdvancedWirelessExpansionWebp));
  }

  async longPressMxcwncsMXCW640MXC4163QTRGroupAdvancedWirelessExpansionWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.mxcwncsMXCW640MXC4163QTRGroupAdvancedWirelessExpansionWebp));
  }

  async expectMxcwncsMXCW640MXC4163QTRGroupAdvancedWirelessExpansionWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.mxcwncsMXCW640MXC4163QTRGroupAdvancedWirelessExpansionWebp), timeoutMs);
  }

  async expectMxcwncsMXCW640MXC4163QTRGroupAdvancedWirelessExpansionWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.mxcwncsMXCW640MXC4163QTRGroupAdvancedWirelessExpansionWebp), expected, timeoutMs);
  }

  async expectMxcwncsMXCW640MXC4163QTRGroupAdvancedWirelessExpansionWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.mxcwncsMXCW640MXC4163QTRGroupAdvancedWirelessExpansionWebp), substring, timeoutMs);
  }

  async expectMxcwncsMXCW640MXC4163QTRGroupAdvancedWirelessExpansionWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.mxcwncsMXCW640MXC4163QTRGroupAdvancedWirelessExpansionWebp), value, timeoutMs);
  }

  async expectMxcwncsMXCW640MXC4163QTRGroupAdvancedWirelessExpansionWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.mxcwncsMXCW640MXC4163QTRGroupAdvancedWirelessExpansionWebp), timeoutMs);
  }

  async expectMxcwncsMXCW640MXC4163QTRGroupAdvancedWirelessExpansionWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.mxcwncsMXCW640MXC4163QTRGroupAdvancedWirelessExpansionWebp), timeoutMs);
  }

  async expectMxcwncsMXCW640MXC4163QTRGroupAdvancedWirelessExpansionWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.mxcwncsMXCW640MXC4163QTRGroupAdvancedWirelessExpansionWebp), timeoutMs);
  }

  async expectMxcwncsMXCW640MXC4163QTRGroupAdvancedWirelessExpansionWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.mxcwncsMXCW640MXC4163QTRGroupAdvancedWirelessExpansionWebp), timeoutMs);
  }

  async expectMxcwncsMXCW640MXC4163QTRGroupAdvancedWirelessExpansionWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.mxcwncsMXCW640MXC4163QTRGroupAdvancedWirelessExpansionWebp), timeoutMs);
  }

  async expectMxcwncsMXCW640MXC4163QTRGroupAdvancedWirelessExpansionWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.mxcwncsMXCW640MXC4163QTRGroupAdvancedWirelessExpansionWebp), count, timeoutMs);
  }

  async scrollMxcwncsMXCW640MXC4163QTRGroupAdvancedWirelessExpansionWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.mxcwncsMXCW640MXC4163QTRGroupAdvancedWirelessExpansionWebp));
  }

  async clickAdvancedWirelessExpansion(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.advancedWirelessExpansion));
  }

  async doubleClickAdvancedWirelessExpansion(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.advancedWirelessExpansion));
  }

  async longPressAdvancedWirelessExpansion(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.advancedWirelessExpansion));
  }

  async expectAdvancedWirelessExpansionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.advancedWirelessExpansion), timeoutMs);
  }

  async expectAdvancedWirelessExpansionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.advancedWirelessExpansion), expected, timeoutMs);
  }

  async expectAdvancedWirelessExpansionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.advancedWirelessExpansion), substring, timeoutMs);
  }

  async expectAdvancedWirelessExpansionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.advancedWirelessExpansion), value, timeoutMs);
  }

  async expectAdvancedWirelessExpansionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.advancedWirelessExpansion), timeoutMs);
  }

  async expectAdvancedWirelessExpansionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.advancedWirelessExpansion), timeoutMs);
  }

  async expectAdvancedWirelessExpansionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.advancedWirelessExpansion), timeoutMs);
  }

  async expectAdvancedWirelessExpansionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.advancedWirelessExpansion), timeoutMs);
  }

  async expectAdvancedWirelessExpansionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.advancedWirelessExpansion), timeoutMs);
  }

  async expectAdvancedWirelessExpansionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.advancedWirelessExpansion), count, timeoutMs);
  }

  async scrollAdvancedWirelessExpansionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.advancedWirelessExpansion));
  }

  async doubleClickLinkToEnInProductsWirelessSystemsMxcwLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystemsMxcwLink));
  }

  async longPressLinkToEnInProductsWirelessSystemsMxcwLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystemsMxcwLink));
  }

  async expectLinkToEnInProductsWirelessSystemsMxcwLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystemsMxcwLink), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsMxcwLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystemsMxcwLink), expected, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsMxcwLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystemsMxcwLink), substring, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsMxcwLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystemsMxcwLink), value, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsMxcwLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystemsMxcwLink), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsMxcwLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystemsMxcwLink), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsMxcwLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystemsMxcwLink), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsMxcwLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystemsMxcwLink), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsMxcwLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystemsMxcwLink), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsMxcwLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystemsMxcwLink), count, timeoutMs);
  }

  async scrollLinkToEnInProductsWirelessSystemsMxcwLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystemsMxcwLink));
  }

  async clickExperienceTheBenefitsOf(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.experienceTheBenefitsOf));
  }

  async doubleClickExperienceTheBenefitsOf(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.experienceTheBenefitsOf));
  }

  async longPressExperienceTheBenefitsOf(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.experienceTheBenefitsOf));
  }

  async expectExperienceTheBenefitsOfHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.experienceTheBenefitsOf), timeoutMs);
  }

  async expectExperienceTheBenefitsOfText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.experienceTheBenefitsOf), expected, timeoutMs);
  }

  async expectExperienceTheBenefitsOfContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.experienceTheBenefitsOf), substring, timeoutMs);
  }

  async expectExperienceTheBenefitsOfValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.experienceTheBenefitsOf), value, timeoutMs);
  }

  async expectExperienceTheBenefitsOfEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.experienceTheBenefitsOf), timeoutMs);
  }

  async expectExperienceTheBenefitsOfDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.experienceTheBenefitsOf), timeoutMs);
  }

  async expectExperienceTheBenefitsOfChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.experienceTheBenefitsOf), timeoutMs);
  }

  async expectExperienceTheBenefitsOfUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.experienceTheBenefitsOf), timeoutMs);
  }

  async expectExperienceTheBenefitsOfFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.experienceTheBenefitsOf), timeoutMs);
  }

  async expectExperienceTheBenefitsOfCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.experienceTheBenefitsOf), count, timeoutMs);
  }

  async scrollExperienceTheBenefitsOfIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.experienceTheBenefitsOf));
  }

  async longPressAccordionTitlePanel(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanel));
  }

  async expectAccordionTitlePanelHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanel), timeoutMs);
  }

  async expectAccordionTitlePanelText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanel), expected, timeoutMs);
  }

  async expectAccordionTitlePanelContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanel), substring, timeoutMs);
  }

  async expectAccordionTitlePanelValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanel), value, timeoutMs);
  }

  async expectAccordionTitlePanelEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanel), timeoutMs);
  }

  async expectAccordionTitlePanelDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanel), timeoutMs);
  }

  async expectAccordionTitlePanelChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanel), timeoutMs);
  }

  async expectAccordionTitlePanelUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanel), timeoutMs);
  }

  async expectAccordionTitlePanelFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanel), timeoutMs);
  }

  async expectAccordionTitlePanelCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanel), count, timeoutMs);
  }

  async scrollAccordionTitlePanelIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanel));
  }

  async longPressAccordionTitlePanelButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanelButton));
  }

  async expectAccordionTitlePanelButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanelButton), timeoutMs);
  }

  async expectAccordionTitlePanelButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanelButton), expected, timeoutMs);
  }

  async expectAccordionTitlePanelButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanelButton), substring, timeoutMs);
  }

  async expectAccordionTitlePanelButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanelButton), value, timeoutMs);
  }

  async expectAccordionTitlePanelButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanelButton), timeoutMs);
  }

  async expectAccordionTitlePanelButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanelButton), timeoutMs);
  }

  async expectAccordionTitlePanelButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanelButton), timeoutMs);
  }

  async expectAccordionTitlePanelButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanelButton), timeoutMs);
  }

  async expectAccordionTitlePanelButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanelButton), timeoutMs);
  }

  async expectAccordionTitlePanelButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanelButton), count, timeoutMs);
  }

  async scrollAccordionTitlePanelButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanelButton));
  }

  async longPressAccordionTitlePanelAccordionTitlePanel(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanelAccordionTitlePanel));
  }

  async expectAccordionTitlePanelAccordionTitlePanelHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanelAccordionTitlePanel), timeoutMs);
  }

  async expectAccordionTitlePanelAccordionTitlePanelText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanelAccordionTitlePanel), expected, timeoutMs);
  }

  async expectAccordionTitlePanelAccordionTitlePanelContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanelAccordionTitlePanel), substring, timeoutMs);
  }

  async expectAccordionTitlePanelAccordionTitlePanelValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanelAccordionTitlePanel), value, timeoutMs);
  }

  async expectAccordionTitlePanelAccordionTitlePanelEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanelAccordionTitlePanel), timeoutMs);
  }

  async expectAccordionTitlePanelAccordionTitlePanelDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanelAccordionTitlePanel), timeoutMs);
  }

  async expectAccordionTitlePanelAccordionTitlePanelChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanelAccordionTitlePanel), timeoutMs);
  }

  async expectAccordionTitlePanelAccordionTitlePanelUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanelAccordionTitlePanel), timeoutMs);
  }

  async expectAccordionTitlePanelAccordionTitlePanelFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanelAccordionTitlePanel), timeoutMs);
  }

  async expectAccordionTitlePanelAccordionTitlePanelCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanelAccordionTitlePanel), count, timeoutMs);
  }

  async scrollAccordionTitlePanelAccordionTitlePanelIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.accordionTitlePanelAccordionTitlePanel));
  }

  async doubleClickTrainingClassroomIMXRK8003Webp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.trainingClassroomIMXRK8003Webp));
  }

  async longPressTrainingClassroomIMXRK8003Webp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.trainingClassroomIMXRK8003Webp));
  }

  async expectTrainingClassroomIMXRK8003WebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.trainingClassroomIMXRK8003Webp), timeoutMs);
  }

  async expectTrainingClassroomIMXRK8003WebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.trainingClassroomIMXRK8003Webp), expected, timeoutMs);
  }

  async expectTrainingClassroomIMXRK8003WebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.trainingClassroomIMXRK8003Webp), substring, timeoutMs);
  }

  async expectTrainingClassroomIMXRK8003WebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.trainingClassroomIMXRK8003Webp), value, timeoutMs);
  }

  async expectTrainingClassroomIMXRK8003WebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.trainingClassroomIMXRK8003Webp), timeoutMs);
  }

  async expectTrainingClassroomIMXRK8003WebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.trainingClassroomIMXRK8003Webp), timeoutMs);
  }

  async expectTrainingClassroomIMXRK8003WebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.trainingClassroomIMXRK8003Webp), timeoutMs);
  }

  async expectTrainingClassroomIMXRK8003WebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.trainingClassroomIMXRK8003Webp), timeoutMs);
  }

  async expectTrainingClassroomIMXRK8003WebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.trainingClassroomIMXRK8003Webp), timeoutMs);
  }

  async expectTrainingClassroomIMXRK8003WebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.trainingClassroomIMXRK8003Webp), count, timeoutMs);
  }

  async scrollTrainingClassroomIMXRK8003WebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.trainingClassroomIMXRK8003Webp));
  }

  async clickOptimizedGovernmentSolutions(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.optimizedGovernmentSolutions));
  }

  async doubleClickOptimizedGovernmentSolutions(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.optimizedGovernmentSolutions));
  }

  async longPressOptimizedGovernmentSolutions(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.optimizedGovernmentSolutions));
  }

  async expectOptimizedGovernmentSolutionsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.optimizedGovernmentSolutions), timeoutMs);
  }

  async expectOptimizedGovernmentSolutionsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.optimizedGovernmentSolutions), expected, timeoutMs);
  }

  async expectOptimizedGovernmentSolutionsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.optimizedGovernmentSolutions), substring, timeoutMs);
  }

  async expectOptimizedGovernmentSolutionsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.optimizedGovernmentSolutions), value, timeoutMs);
  }

  async expectOptimizedGovernmentSolutionsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.optimizedGovernmentSolutions), timeoutMs);
  }

  async expectOptimizedGovernmentSolutionsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.optimizedGovernmentSolutions), timeoutMs);
  }

  async expectOptimizedGovernmentSolutionsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.optimizedGovernmentSolutions), timeoutMs);
  }

  async expectOptimizedGovernmentSolutionsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.optimizedGovernmentSolutions), timeoutMs);
  }

  async expectOptimizedGovernmentSolutionsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.optimizedGovernmentSolutions), timeoutMs);
  }

  async expectOptimizedGovernmentSolutionsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.optimizedGovernmentSolutions), count, timeoutMs);
  }

  async scrollOptimizedGovernmentSolutionsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.optimizedGovernmentSolutions));
  }

  async doubleClickLinkToEnInPartnersZoom(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersZoom));
  }

  async longPressLinkToEnInPartnersZoom(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersZoom));
  }

  async expectLinkToEnInPartnersZoomHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersZoom), timeoutMs);
  }

  async expectLinkToEnInPartnersZoomText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersZoom), expected, timeoutMs);
  }

  async expectLinkToEnInPartnersZoomContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersZoom), substring, timeoutMs);
  }

  async expectLinkToEnInPartnersZoomValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersZoom), value, timeoutMs);
  }

  async expectLinkToEnInPartnersZoomEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersZoom), timeoutMs);
  }

  async expectLinkToEnInPartnersZoomDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersZoom), timeoutMs);
  }

  async expectLinkToEnInPartnersZoomChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersZoom), timeoutMs);
  }

  async expectLinkToEnInPartnersZoomUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersZoom), timeoutMs);
  }

  async expectLinkToEnInPartnersZoomFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersZoom), timeoutMs);
  }

  async expectLinkToEnInPartnersZoomCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersZoom), count, timeoutMs);
  }

  async scrollLinkToEnInPartnersZoomIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersZoom));
  }

  async doubleClickLinkToEnInPartnersMicrosoft(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersMicrosoft));
  }

  async longPressLinkToEnInPartnersMicrosoft(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersMicrosoft));
  }

  async expectLinkToEnInPartnersMicrosoftHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersMicrosoft), timeoutMs);
  }

  async expectLinkToEnInPartnersMicrosoftText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersMicrosoft), expected, timeoutMs);
  }

  async expectLinkToEnInPartnersMicrosoftContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersMicrosoft), substring, timeoutMs);
  }

  async expectLinkToEnInPartnersMicrosoftValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersMicrosoft), value, timeoutMs);
  }

  async expectLinkToEnInPartnersMicrosoftEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersMicrosoft), timeoutMs);
  }

  async expectLinkToEnInPartnersMicrosoftDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersMicrosoft), timeoutMs);
  }

  async expectLinkToEnInPartnersMicrosoftChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersMicrosoft), timeoutMs);
  }

  async expectLinkToEnInPartnersMicrosoftUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersMicrosoft), timeoutMs);
  }

  async expectLinkToEnInPartnersMicrosoftFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersMicrosoft), timeoutMs);
  }

  async expectLinkToEnInPartnersMicrosoftCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersMicrosoft), count, timeoutMs);
  }

  async scrollLinkToEnInPartnersMicrosoftIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersMicrosoft));
  }

  async doubleClickGoogleMeetIcon2020Svg(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.googleMeetIcon2020Svg));
  }

  async longPressGoogleMeetIcon2020Svg(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.googleMeetIcon2020Svg));
  }

  async expectGoogleMeetIcon2020SvgHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.googleMeetIcon2020Svg), timeoutMs);
  }

  async expectGoogleMeetIcon2020SvgText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.googleMeetIcon2020Svg), expected, timeoutMs);
  }

  async expectGoogleMeetIcon2020SvgContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.googleMeetIcon2020Svg), substring, timeoutMs);
  }

  async expectGoogleMeetIcon2020SvgValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.googleMeetIcon2020Svg), value, timeoutMs);
  }

  async expectGoogleMeetIcon2020SvgEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.googleMeetIcon2020Svg), timeoutMs);
  }

  async expectGoogleMeetIcon2020SvgDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.googleMeetIcon2020Svg), timeoutMs);
  }

  async expectGoogleMeetIcon2020SvgChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.googleMeetIcon2020Svg), timeoutMs);
  }

  async expectGoogleMeetIcon2020SvgUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.googleMeetIcon2020Svg), timeoutMs);
  }

  async expectGoogleMeetIcon2020SvgFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.googleMeetIcon2020Svg), timeoutMs);
  }

  async expectGoogleMeetIcon2020SvgCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.googleMeetIcon2020Svg), count, timeoutMs);
  }

  async scrollGoogleMeetIcon2020SvgIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.googleMeetIcon2020Svg));
  }

  async doubleClickLinkToEnInPartnersCisco(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersCisco));
  }

  async longPressLinkToEnInPartnersCisco(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersCisco));
  }

  async expectLinkToEnInPartnersCiscoHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersCisco), timeoutMs);
  }

  async expectLinkToEnInPartnersCiscoText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersCisco), expected, timeoutMs);
  }

  async expectLinkToEnInPartnersCiscoContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersCisco), substring, timeoutMs);
  }

  async expectLinkToEnInPartnersCiscoValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersCisco), value, timeoutMs);
  }

  async expectLinkToEnInPartnersCiscoEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersCisco), timeoutMs);
  }

  async expectLinkToEnInPartnersCiscoDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersCisco), timeoutMs);
  }

  async expectLinkToEnInPartnersCiscoChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersCisco), timeoutMs);
  }

  async expectLinkToEnInPartnersCiscoUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersCisco), timeoutMs);
  }

  async expectLinkToEnInPartnersCiscoFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersCisco), timeoutMs);
  }

  async expectLinkToEnInPartnersCiscoCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersCisco), count, timeoutMs);
  }

  async scrollLinkToEnInPartnersCiscoIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartnersCisco));
  }

  async clickAreYourCollaborationInvestments(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.areYourCollaborationInvestments));
  }

  async doubleClickAreYourCollaborationInvestments(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.areYourCollaborationInvestments));
  }

  async longPressAreYourCollaborationInvestments(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.areYourCollaborationInvestments));
  }

  async expectAreYourCollaborationInvestmentsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.areYourCollaborationInvestments), timeoutMs);
  }

  async expectAreYourCollaborationInvestmentsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.areYourCollaborationInvestments), expected, timeoutMs);
  }

  async expectAreYourCollaborationInvestmentsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.areYourCollaborationInvestments), substring, timeoutMs);
  }

  async expectAreYourCollaborationInvestmentsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.areYourCollaborationInvestments), value, timeoutMs);
  }

  async expectAreYourCollaborationInvestmentsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.areYourCollaborationInvestments), timeoutMs);
  }

  async expectAreYourCollaborationInvestmentsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.areYourCollaborationInvestments), timeoutMs);
  }

  async expectAreYourCollaborationInvestmentsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.areYourCollaborationInvestments), timeoutMs);
  }

  async expectAreYourCollaborationInvestmentsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.areYourCollaborationInvestments), timeoutMs);
  }

  async expectAreYourCollaborationInvestmentsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.areYourCollaborationInvestments), timeoutMs);
  }

  async expectAreYourCollaborationInvestmentsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.areYourCollaborationInvestments), count, timeoutMs);
  }

  async scrollAreYourCollaborationInvestmentsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.areYourCollaborationInvestments));
  }

  async doubleClickDownloadIdcSFreeWhite(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.downloadIdcSFreeWhite));
  }

  async longPressDownloadIdcSFreeWhite(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.downloadIdcSFreeWhite));
  }

  async expectDownloadIdcSFreeWhiteHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.downloadIdcSFreeWhite), timeoutMs);
  }

  async expectDownloadIdcSFreeWhiteText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.downloadIdcSFreeWhite), expected, timeoutMs);
  }

  async expectDownloadIdcSFreeWhiteContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.downloadIdcSFreeWhite), substring, timeoutMs);
  }

  async expectDownloadIdcSFreeWhiteValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.downloadIdcSFreeWhite), value, timeoutMs);
  }

  async expectDownloadIdcSFreeWhiteEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.downloadIdcSFreeWhite), timeoutMs);
  }

  async expectDownloadIdcSFreeWhiteDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.downloadIdcSFreeWhite), timeoutMs);
  }

  async expectDownloadIdcSFreeWhiteChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.downloadIdcSFreeWhite), timeoutMs);
  }

  async expectDownloadIdcSFreeWhiteUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.downloadIdcSFreeWhite), timeoutMs);
  }

  async expectDownloadIdcSFreeWhiteFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.downloadIdcSFreeWhite), timeoutMs);
  }

  async expectDownloadIdcSFreeWhiteCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.downloadIdcSFreeWhite), count, timeoutMs);
  }

  async scrollDownloadIdcSFreeWhiteIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.downloadIdcSFreeWhite));
  }

  async clickSolutionsByRoomSize(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.solutionsByRoomSize));
  }

  async doubleClickSolutionsByRoomSize(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.solutionsByRoomSize));
  }

  async longPressSolutionsByRoomSize(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.solutionsByRoomSize));
  }

  async expectSolutionsByRoomSizeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.solutionsByRoomSize), timeoutMs);
  }

  async expectSolutionsByRoomSizeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.solutionsByRoomSize), expected, timeoutMs);
  }

  async expectSolutionsByRoomSizeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.solutionsByRoomSize), substring, timeoutMs);
  }

  async expectSolutionsByRoomSizeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.solutionsByRoomSize), value, timeoutMs);
  }

  async expectSolutionsByRoomSizeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.solutionsByRoomSize), timeoutMs);
  }

  async expectSolutionsByRoomSizeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.solutionsByRoomSize), timeoutMs);
  }

  async expectSolutionsByRoomSizeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.solutionsByRoomSize), timeoutMs);
  }

  async expectSolutionsByRoomSizeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.solutionsByRoomSize), timeoutMs);
  }

  async expectSolutionsByRoomSizeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.solutionsByRoomSize), timeoutMs);
  }

  async expectSolutionsByRoomSizeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.solutionsByRoomSize), count, timeoutMs);
  }

  async scrollSolutionsByRoomSizeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.solutionsByRoomSize));
  }

  async longPressSmall(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.small));
  }

  async expectSmallHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.small), timeoutMs);
  }

  async expectSmallText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.small), expected, timeoutMs);
  }

  async expectSmallContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.small), substring, timeoutMs);
  }

  async expectSmallValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.small), value, timeoutMs);
  }

  async expectSmallEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.small), timeoutMs);
  }

  async expectSmallDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.small), timeoutMs);
  }

  async expectSmallChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.small), timeoutMs);
  }

  async expectSmallUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.small), timeoutMs);
  }

  async expectSmallFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.small), timeoutMs);
  }

  async expectSmallCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.small), count, timeoutMs);
  }

  async scrollSmallIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.small));
  }

  async longPressMedium(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.medium));
  }

  async expectMediumHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.medium), timeoutMs);
  }

  async expectMediumText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.medium), expected, timeoutMs);
  }

  async expectMediumContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.medium), substring, timeoutMs);
  }

  async expectMediumValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.medium), value, timeoutMs);
  }

  async expectMediumEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.medium), timeoutMs);
  }

  async expectMediumDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.medium), timeoutMs);
  }

  async expectMediumChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.medium), timeoutMs);
  }

  async expectMediumUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.medium), timeoutMs);
  }

  async expectMediumFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.medium), timeoutMs);
  }

  async expectMediumCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.medium), count, timeoutMs);
  }

  async scrollMediumIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.medium));
  }

  async longPressLarge(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.large));
  }

  async expectLargeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.large), timeoutMs);
  }

  async expectLargeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.large), expected, timeoutMs);
  }

  async expectLargeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.large), substring, timeoutMs);
  }

  async expectLargeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.large), value, timeoutMs);
  }

  async expectLargeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.large), timeoutMs);
  }

  async expectLargeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.large), timeoutMs);
  }

  async expectLargeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.large), timeoutMs);
  }

  async expectLargeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.large), timeoutMs);
  }

  async expectLargeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.large), timeoutMs);
  }

  async expectLargeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.large), count, timeoutMs);
  }

  async scrollLargeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.large));
  }

  async longPressTraining(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.training));
  }

  async expectTrainingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.training), timeoutMs);
  }

  async expectTrainingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.training), expected, timeoutMs);
  }

  async expectTrainingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.training), substring, timeoutMs);
  }

  async expectTrainingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.training), value, timeoutMs);
  }

  async expectTrainingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.training), timeoutMs);
  }

  async expectTrainingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.training), timeoutMs);
  }

  async expectTrainingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.training), timeoutMs);
  }

  async expectTrainingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.training), timeoutMs);
  }

  async expectTrainingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.training), timeoutMs);
  }

  async expectTrainingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.training), count, timeoutMs);
  }

  async scrollTrainingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.training));
  }

  async longPressMultiPurpose(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.multiPurpose));
  }

  async expectMultiPurposeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.multiPurpose), timeoutMs);
  }

  async expectMultiPurposeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.multiPurpose), expected, timeoutMs);
  }

  async expectMultiPurposeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.multiPurpose), substring, timeoutMs);
  }

  async expectMultiPurposeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.multiPurpose), value, timeoutMs);
  }

  async expectMultiPurposeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.multiPurpose), timeoutMs);
  }

  async expectMultiPurposeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.multiPurpose), timeoutMs);
  }

  async expectMultiPurposeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.multiPurpose), timeoutMs);
  }

  async expectMultiPurposeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.multiPurpose), timeoutMs);
  }

  async expectMultiPurposeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.multiPurpose), timeoutMs);
  }

  async expectMultiPurposeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.multiPurpose), count, timeoutMs);
  }

  async scrollMultiPurposeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.multiPurpose));
  }

  async clickSmallMeetingRooms(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.smallMeetingRooms));
  }

  async doubleClickSmallMeetingRooms(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.smallMeetingRooms));
  }

  async longPressSmallMeetingRooms(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.smallMeetingRooms));
  }

  async expectSmallMeetingRoomsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.smallMeetingRooms), timeoutMs);
  }

  async expectSmallMeetingRoomsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.smallMeetingRooms), expected, timeoutMs);
  }

  async expectSmallMeetingRoomsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.smallMeetingRooms), substring, timeoutMs);
  }

  async expectSmallMeetingRoomsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.smallMeetingRooms), value, timeoutMs);
  }

  async expectSmallMeetingRoomsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.smallMeetingRooms), timeoutMs);
  }

  async expectSmallMeetingRoomsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.smallMeetingRooms), timeoutMs);
  }

  async expectSmallMeetingRoomsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.smallMeetingRooms), timeoutMs);
  }

  async expectSmallMeetingRoomsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.smallMeetingRooms), timeoutMs);
  }

  async expectSmallMeetingRoomsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.smallMeetingRooms), timeoutMs);
  }

  async expectSmallMeetingRoomsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.smallMeetingRooms), count, timeoutMs);
  }

  async scrollSmallMeetingRoomsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.smallMeetingRooms));
  }

  async doubleClickImxRoomKit30(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.imxRoomKit30));
  }

  async longPressImxRoomKit30(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.imxRoomKit30));
  }

  async expectImxRoomKit30Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.imxRoomKit30), timeoutMs);
  }

  async expectImxRoomKit30Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.imxRoomKit30), expected, timeoutMs);
  }

  async expectImxRoomKit30ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.imxRoomKit30), substring, timeoutMs);
  }

  async expectImxRoomKit30Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.imxRoomKit30), value, timeoutMs);
  }

  async expectImxRoomKit30Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.imxRoomKit30), timeoutMs);
  }

  async expectImxRoomKit30Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.imxRoomKit30), timeoutMs);
  }

  async expectImxRoomKit30Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.imxRoomKit30), timeoutMs);
  }

  async expectImxRoomKit30Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.imxRoomKit30), timeoutMs);
  }

  async expectImxRoomKit30Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.imxRoomKit30), timeoutMs);
  }

  async expectImxRoomKit30Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.imxRoomKit30), count, timeoutMs);
  }

  async scrollImxRoomKit30IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.imxRoomKit30));
  }

  async doubleClickIntelliMixFoundationSystemCollaboration(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.intelliMixFoundationSystemCollaboration));
  }

  async longPressIntelliMixFoundationSystemCollaboration(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.intelliMixFoundationSystemCollaboration));
  }

  async expectIntelliMixFoundationSystemCollaborationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.intelliMixFoundationSystemCollaboration), timeoutMs);
  }

  async expectIntelliMixFoundationSystemCollaborationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.intelliMixFoundationSystemCollaboration), expected, timeoutMs);
  }

  async expectIntelliMixFoundationSystemCollaborationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.intelliMixFoundationSystemCollaboration), substring, timeoutMs);
  }

  async expectIntelliMixFoundationSystemCollaborationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.intelliMixFoundationSystemCollaboration), value, timeoutMs);
  }

  async expectIntelliMixFoundationSystemCollaborationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.intelliMixFoundationSystemCollaboration), timeoutMs);
  }

  async expectIntelliMixFoundationSystemCollaborationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.intelliMixFoundationSystemCollaboration), timeoutMs);
  }

  async expectIntelliMixFoundationSystemCollaborationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.intelliMixFoundationSystemCollaboration), timeoutMs);
  }

  async expectIntelliMixFoundationSystemCollaborationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.intelliMixFoundationSystemCollaboration), timeoutMs);
  }

  async expectIntelliMixFoundationSystemCollaborationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.intelliMixFoundationSystemCollaboration), timeoutMs);
  }

  async expectIntelliMixFoundationSystemCollaborationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.intelliMixFoundationSystemCollaboration), count, timeoutMs);
  }

  async scrollIntelliMixFoundationSystemCollaborationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.intelliMixFoundationSystemCollaboration));
  }

  async doubleClickMXA902CeilingArrayMicrophone(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.mXA902CeilingArrayMicrophone));
  }

  async longPressMXA902CeilingArrayMicrophone(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.mXA902CeilingArrayMicrophone));
  }

  async expectMXA902CeilingArrayMicrophoneHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.mXA902CeilingArrayMicrophone), timeoutMs);
  }

  async expectMXA902CeilingArrayMicrophoneText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.mXA902CeilingArrayMicrophone), expected, timeoutMs);
  }

  async expectMXA902CeilingArrayMicrophoneContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.mXA902CeilingArrayMicrophone), substring, timeoutMs);
  }

  async expectMXA902CeilingArrayMicrophoneValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.mXA902CeilingArrayMicrophone), value, timeoutMs);
  }

  async expectMXA902CeilingArrayMicrophoneEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.mXA902CeilingArrayMicrophone), timeoutMs);
  }

  async expectMXA902CeilingArrayMicrophoneDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.mXA902CeilingArrayMicrophone), timeoutMs);
  }

  async expectMXA902CeilingArrayMicrophoneChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.mXA902CeilingArrayMicrophone), timeoutMs);
  }

  async expectMXA902CeilingArrayMicrophoneUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.mXA902CeilingArrayMicrophone), timeoutMs);
  }

  async expectMXA902CeilingArrayMicrophoneFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.mXA902CeilingArrayMicrophone), timeoutMs);
  }

  async expectMXA902CeilingArrayMicrophoneCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.mXA902CeilingArrayMicrophone), count, timeoutMs);
  }

  async scrollMXA902CeilingArrayMicrophoneIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.mXA902CeilingArrayMicrophone));
  }

  async clickEnhanceTheExperienceWith(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.enhanceTheExperienceWith));
  }

  async doubleClickEnhanceTheExperienceWith(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.enhanceTheExperienceWith));
  }

  async longPressEnhanceTheExperienceWith(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.enhanceTheExperienceWith));
  }

  async expectEnhanceTheExperienceWithHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.enhanceTheExperienceWith), timeoutMs);
  }

  async expectEnhanceTheExperienceWithText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.enhanceTheExperienceWith), expected, timeoutMs);
  }

  async expectEnhanceTheExperienceWithContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.enhanceTheExperienceWith), substring, timeoutMs);
  }

  async expectEnhanceTheExperienceWithValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.enhanceTheExperienceWith), value, timeoutMs);
  }

  async expectEnhanceTheExperienceWithEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.enhanceTheExperienceWith), timeoutMs);
  }

  async expectEnhanceTheExperienceWithDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.enhanceTheExperienceWith), timeoutMs);
  }

  async expectEnhanceTheExperienceWithChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.enhanceTheExperienceWith), timeoutMs);
  }

  async expectEnhanceTheExperienceWithUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.enhanceTheExperienceWith), timeoutMs);
  }

  async expectEnhanceTheExperienceWithFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.enhanceTheExperienceWith), timeoutMs);
  }

  async expectEnhanceTheExperienceWithCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.enhanceTheExperienceWith), count, timeoutMs);
  }

  async scrollEnhanceTheExperienceWithIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.enhanceTheExperienceWith));
  }

  async doubleClickUlxDDigitalWirelessSystems(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.ulxDDigitalWirelessSystems));
  }

  async longPressUlxDDigitalWirelessSystems(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.ulxDDigitalWirelessSystems));
  }

  async expectUlxDDigitalWirelessSystemsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.ulxDDigitalWirelessSystems), timeoutMs);
  }

  async expectUlxDDigitalWirelessSystemsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.ulxDDigitalWirelessSystems), expected, timeoutMs);
  }

  async expectUlxDDigitalWirelessSystemsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.ulxDDigitalWirelessSystems), substring, timeoutMs);
  }

  async expectUlxDDigitalWirelessSystemsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.ulxDDigitalWirelessSystems), value, timeoutMs);
  }

  async expectUlxDDigitalWirelessSystemsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.ulxDDigitalWirelessSystems), timeoutMs);
  }

  async expectUlxDDigitalWirelessSystemsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.ulxDDigitalWirelessSystems), timeoutMs);
  }

  async expectUlxDDigitalWirelessSystemsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.ulxDDigitalWirelessSystems), timeoutMs);
  }

  async expectUlxDDigitalWirelessSystemsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.ulxDDigitalWirelessSystems), timeoutMs);
  }

  async expectUlxDDigitalWirelessSystemsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.ulxDDigitalWirelessSystems), timeoutMs);
  }

  async expectUlxDDigitalWirelessSystemsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.ulxDDigitalWirelessSystems), count, timeoutMs);
  }

  async scrollUlxDDigitalWirelessSystemsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.ulxDDigitalWirelessSystems));
  }

  async doubleClickMXA902CeilingArrayMicrophoneLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.mXA902CeilingArrayMicrophoneLink));
  }

  async longPressMXA902CeilingArrayMicrophoneLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.mXA902CeilingArrayMicrophoneLink));
  }

  async expectMXA902CeilingArrayMicrophoneLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.mXA902CeilingArrayMicrophoneLink), timeoutMs);
  }

  async expectMXA902CeilingArrayMicrophoneLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.mXA902CeilingArrayMicrophoneLink), expected, timeoutMs);
  }

  async expectMXA902CeilingArrayMicrophoneLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.mXA902CeilingArrayMicrophoneLink), substring, timeoutMs);
  }

  async expectMXA902CeilingArrayMicrophoneLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.mXA902CeilingArrayMicrophoneLink), value, timeoutMs);
  }

  async expectMXA902CeilingArrayMicrophoneLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.mXA902CeilingArrayMicrophoneLink), timeoutMs);
  }

  async expectMXA902CeilingArrayMicrophoneLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.mXA902CeilingArrayMicrophoneLink), timeoutMs);
  }

  async expectMXA902CeilingArrayMicrophoneLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.mXA902CeilingArrayMicrophoneLink), timeoutMs);
  }

  async expectMXA902CeilingArrayMicrophoneLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.mXA902CeilingArrayMicrophoneLink), timeoutMs);
  }

  async expectMXA902CeilingArrayMicrophoneLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.mXA902CeilingArrayMicrophoneLink), timeoutMs);
  }

  async expectMXA902CeilingArrayMicrophoneLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.mXA902CeilingArrayMicrophoneLink), count, timeoutMs);
  }

  async scrollMXA902CeilingArrayMicrophoneLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.mXA902CeilingArrayMicrophoneLink));
  }

  async doubleClickNewMXA901CeilingArray(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.newMXA901CeilingArray));
  }

  async longPressNewMXA901CeilingArray(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.newMXA901CeilingArray));
  }

  async expectNewMXA901CeilingArrayHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.newMXA901CeilingArray), timeoutMs);
  }

  async expectNewMXA901CeilingArrayText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.newMXA901CeilingArray), expected, timeoutMs);
  }

  async expectNewMXA901CeilingArrayContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.newMXA901CeilingArray), substring, timeoutMs);
  }

  async expectNewMXA901CeilingArrayValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.newMXA901CeilingArray), value, timeoutMs);
  }

  async expectNewMXA901CeilingArrayEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.newMXA901CeilingArray), timeoutMs);
  }

  async expectNewMXA901CeilingArrayDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.newMXA901CeilingArray), timeoutMs);
  }

  async expectNewMXA901CeilingArrayChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.newMXA901CeilingArray), timeoutMs);
  }

  async expectNewMXA901CeilingArrayUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.newMXA901CeilingArray), timeoutMs);
  }

  async expectNewMXA901CeilingArrayFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.newMXA901CeilingArray), timeoutMs);
  }

  async expectNewMXA901CeilingArrayCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.newMXA901CeilingArray), count, timeoutMs);
  }

  async scrollNewMXA901CeilingArrayIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.newMXA901CeilingArray));
  }

  async doubleClickMXA710MXA710LinearArray(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.mXA710MXA710LinearArray));
  }

  async longPressMXA710MXA710LinearArray(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.mXA710MXA710LinearArray));
  }

  async expectMXA710MXA710LinearArrayHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.mXA710MXA710LinearArray), timeoutMs);
  }

  async expectMXA710MXA710LinearArrayText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.mXA710MXA710LinearArray), expected, timeoutMs);
  }

  async expectMXA710MXA710LinearArrayContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.mXA710MXA710LinearArray), substring, timeoutMs);
  }

  async expectMXA710MXA710LinearArrayValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.mXA710MXA710LinearArray), value, timeoutMs);
  }

  async expectMXA710MXA710LinearArrayEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.mXA710MXA710LinearArray), timeoutMs);
  }

  async expectMXA710MXA710LinearArrayDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.mXA710MXA710LinearArray), timeoutMs);
  }

  async expectMXA710MXA710LinearArrayChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.mXA710MXA710LinearArray), timeoutMs);
  }

  async expectMXA710MXA710LinearArrayUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.mXA710MXA710LinearArray), timeoutMs);
  }

  async expectMXA710MXA710LinearArrayFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.mXA710MXA710LinearArray), timeoutMs);
  }

  async expectMXA710MXA710LinearArrayCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.mXA710MXA710LinearArray), count, timeoutMs);
  }

  async scrollMXA710MXA710LinearArrayIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.mXA710MXA710LinearArray));
  }

  async doubleClickIntelliMixP300AudioConferencing(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.intelliMixP300AudioConferencing));
  }

  async longPressIntelliMixP300AudioConferencing(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.intelliMixP300AudioConferencing));
  }

  async expectIntelliMixP300AudioConferencingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.intelliMixP300AudioConferencing), timeoutMs);
  }

  async expectIntelliMixP300AudioConferencingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.intelliMixP300AudioConferencing), expected, timeoutMs);
  }

  async expectIntelliMixP300AudioConferencingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.intelliMixP300AudioConferencing), substring, timeoutMs);
  }

  async expectIntelliMixP300AudioConferencingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.intelliMixP300AudioConferencing), value, timeoutMs);
  }

  async expectIntelliMixP300AudioConferencingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.intelliMixP300AudioConferencing), timeoutMs);
  }

  async expectIntelliMixP300AudioConferencingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.intelliMixP300AudioConferencing), timeoutMs);
  }

  async expectIntelliMixP300AudioConferencingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.intelliMixP300AudioConferencing), timeoutMs);
  }

  async expectIntelliMixP300AudioConferencingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.intelliMixP300AudioConferencing), timeoutMs);
  }

  async expectIntelliMixP300AudioConferencingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.intelliMixP300AudioConferencing), timeoutMs);
  }

  async expectIntelliMixP300AudioConferencingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.intelliMixP300AudioConferencing), count, timeoutMs);
  }

  async scrollIntelliMixP300AudioConferencingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.intelliMixP300AudioConferencing));
  }

  async doubleClickMxaMuteMuteButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.mxaMuteMuteButton));
  }

  async longPressMxaMuteMuteButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.mxaMuteMuteButton));
  }

  async expectMxaMuteMuteButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.mxaMuteMuteButton), timeoutMs);
  }

  async expectMxaMuteMuteButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.mxaMuteMuteButton), expected, timeoutMs);
  }

  async expectMxaMuteMuteButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.mxaMuteMuteButton), substring, timeoutMs);
  }

  async expectMxaMuteMuteButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.mxaMuteMuteButton), value, timeoutMs);
  }

  async expectMxaMuteMuteButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.mxaMuteMuteButton), timeoutMs);
  }

  async expectMxaMuteMuteButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.mxaMuteMuteButton), timeoutMs);
  }

  async expectMxaMuteMuteButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.mxaMuteMuteButton), timeoutMs);
  }

  async expectMxaMuteMuteButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.mxaMuteMuteButton), timeoutMs);
  }

  async expectMxaMuteMuteButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.mxaMuteMuteButton), timeoutMs);
  }

  async expectMxaMuteMuteButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.mxaMuteMuteButton), count, timeoutMs);
  }

  async scrollMxaMuteMuteButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.mxaMuteMuteButton));
  }

  async longPressPreviousSlide(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.previousSlide));
  }

  async expectPreviousSlideHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.previousSlide), expected, timeoutMs);
  }

  async expectPreviousSlideContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.previousSlide), substring, timeoutMs);
  }

  async expectPreviousSlideValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.previousSlide), value, timeoutMs);
  }

  async expectPreviousSlideEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.previousSlide), count, timeoutMs);
  }

  async scrollPreviousSlideIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.previousSlide));
  }

  async longPressNextSlide(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.nextSlide));
  }

  async expectNextSlideHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.nextSlide), expected, timeoutMs);
  }

  async expectNextSlideContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.nextSlide), substring, timeoutMs);
  }

  async expectNextSlideValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.nextSlide), value, timeoutMs);
  }

  async expectNextSlideEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.nextSlide), count, timeoutMs);
  }

  async scrollNextSlideIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.nextSlide));
  }

  async clickContactUs(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.contactUs));
  }

  async doubleClickContactUs(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.contactUs));
  }

  async longPressContactUs(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.contactUs));
  }

  async expectContactUsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.contactUs), timeoutMs);
  }

  async expectContactUsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.contactUs), expected, timeoutMs);
  }

  async expectContactUsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.contactUs), substring, timeoutMs);
  }

  async expectContactUsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.contactUs), value, timeoutMs);
  }

  async expectContactUsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.contactUs), timeoutMs);
  }

  async expectContactUsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.contactUs), timeoutMs);
  }

  async expectContactUsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.contactUs), timeoutMs);
  }

  async expectContactUsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.contactUs), timeoutMs);
  }

  async expectContactUsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.contactUs), timeoutMs);
  }

  async expectContactUsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.contactUs), count, timeoutMs);
  }

  async scrollContactUsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.contactUs));
  }

  async doubleClickLinkToEnInLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLink));
  }

  async longPressLinkToEnInLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLink));
  }

  async expectLinkToEnInLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLink), expected, timeoutMs);
  }

  async expectLinkToEnInLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLink), substring, timeoutMs);
  }

  async expectLinkToEnInLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLink), value, timeoutMs);
  }

  async expectLinkToEnInLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLink), count, timeoutMs);
  }

  async scrollLinkToEnInLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLink));
  }

  async clickStayConnected(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.stayConnected));
  }

  async doubleClickStayConnected(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.stayConnected));
  }

  async longPressStayConnected(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.stayConnected));
  }

  async expectStayConnectedHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.stayConnected), expected, timeoutMs);
  }

  async expectStayConnectedContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.stayConnected), substring, timeoutMs);
  }

  async expectStayConnectedValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.stayConnected), value, timeoutMs);
  }

  async expectStayConnectedEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.stayConnected), count, timeoutMs);
  }

  async scrollStayConnectedIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.stayConnected));
  }

  async doubleClickLinkToEnInNewsletter(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInNewsletter));
  }

  async longPressLinkToEnInNewsletter(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInNewsletter));
  }

  async expectLinkToEnInNewsletterHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInNewsletter), expected, timeoutMs);
  }

  async expectLinkToEnInNewsletterContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInNewsletter), substring, timeoutMs);
  }

  async expectLinkToEnInNewsletterValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInNewsletter), value, timeoutMs);
  }

  async expectLinkToEnInNewsletterEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInNewsletter), count, timeoutMs);
  }

  async scrollLinkToEnInNewsletterIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInNewsletter));
  }

  async longPressProductsButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.productsButton));
  }

  async expectProductsButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.productsButton), expected, timeoutMs);
  }

  async expectProductsButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.productsButton), substring, timeoutMs);
  }

  async expectProductsButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.productsButton), value, timeoutMs);
  }

  async expectProductsButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.productsButton), count, timeoutMs);
  }

  async scrollProductsButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.productsButton));
  }

  async doubleClickLinkToEnInProductsMicrophones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsMicrophones));
  }

  async longPressLinkToEnInProductsMicrophones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsMicrophones));
  }

  async expectLinkToEnInProductsMicrophonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsMicrophones), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsMicrophones), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsMicrophones), value, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsMicrophones), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMicrophonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsMicrophones));
  }

  async doubleClickLinkToEnInProductsWirelessSystems(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystems));
  }

  async longPressLinkToEnInProductsWirelessSystems(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystems));
  }

  async expectLinkToEnInProductsWirelessSystemsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystems), expected, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystems), substring, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystems), value, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystems), count, timeoutMs);
  }

  async scrollLinkToEnInProductsWirelessSystemsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsWirelessSystems));
  }

  async doubleClickLinkToEnInProductsVideoConferencing(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencing));
  }

  async longPressLinkToEnInProductsVideoConferencing(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencing));
  }

  async expectLinkToEnInProductsVideoConferencingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencing), expected, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencing), substring, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencing), value, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencing), count, timeoutMs);
  }

  async scrollLinkToEnInProductsVideoConferencingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsVideoConferencing));
  }

  async doubleClickLinkToEnInProductsHeadphones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsHeadphones));
  }

  async longPressLinkToEnInProductsHeadphones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsHeadphones));
  }

  async expectLinkToEnInProductsHeadphonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsHeadphones), expected, timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsHeadphones), substring, timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsHeadphones), value, timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsHeadphones), count, timeoutMs);
  }

  async scrollLinkToEnInProductsHeadphonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsHeadphones));
  }

  async doubleClickLinkToEnInProductsEarphones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsEarphones));
  }

  async longPressLinkToEnInProductsEarphones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsEarphones));
  }

  async expectLinkToEnInProductsEarphonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsEarphones), expected, timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsEarphones), substring, timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsEarphones), value, timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsEarphones), count, timeoutMs);
  }

  async scrollLinkToEnInProductsEarphonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsEarphones));
  }

  async doubleClickLinkToEnInProductsInEarMonitoring(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsInEarMonitoring));
  }

  async longPressLinkToEnInProductsInEarMonitoring(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsInEarMonitoring));
  }

  async expectLinkToEnInProductsInEarMonitoringHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsInEarMonitoring), expected, timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsInEarMonitoring), substring, timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsInEarMonitoring), value, timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsInEarMonitoring), count, timeoutMs);
  }

  async scrollLinkToEnInProductsInEarMonitoringIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsInEarMonitoring));
  }

  async doubleClickLinkToEnInProductsMixers(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsMixers));
  }

  async longPressLinkToEnInProductsMixers(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsMixers));
  }

  async expectLinkToEnInProductsMixersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsMixers), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMixersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsMixers), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMixersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsMixers), value, timeoutMs);
  }

  async expectLinkToEnInProductsMixersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsMixers), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMixersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsMixers));
  }

  async doubleClickLinkToEnInProductsAccessories(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsAccessories));
  }

  async longPressLinkToEnInProductsAccessories(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsAccessories));
  }

  async expectLinkToEnInProductsAccessoriesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsAccessories), expected, timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsAccessories), substring, timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsAccessories), value, timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsAccessories), count, timeoutMs);
  }

  async scrollLinkToEnInProductsAccessoriesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsAccessories));
  }

  async doubleClickLinkToEnInProductsSoftware(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsSoftware));
  }

  async longPressLinkToEnInProductsSoftware(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsSoftware));
  }

  async expectLinkToEnInProductsSoftwareHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsSoftware), expected, timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsSoftware), substring, timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsSoftware), value, timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsSoftware), count, timeoutMs);
  }

  async scrollLinkToEnInProductsSoftwareIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProductsSoftware));
  }

  async doubleClickLinkToEnInProducts(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProducts));
  }

  async longPressLinkToEnInProducts(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProducts));
  }

  async expectLinkToEnInProductsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProducts), expected, timeoutMs);
  }

  async expectLinkToEnInProductsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProducts), substring, timeoutMs);
  }

  async expectLinkToEnInProductsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProducts), value, timeoutMs);
  }

  async expectLinkToEnInProductsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProducts), count, timeoutMs);
  }

  async scrollLinkToEnInProductsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInProducts));
  }

  async longPressAboutShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.aboutShure));
  }

  async expectAboutShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.aboutShure), expected, timeoutMs);
  }

  async expectAboutShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.aboutShure), substring, timeoutMs);
  }

  async expectAboutShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.aboutShure), value, timeoutMs);
  }

  async expectAboutShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.aboutShure), count, timeoutMs);
  }

  async scrollAboutShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.aboutShure));
  }

  async doubleClickLinkToEnInAboutUs(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUs));
  }

  async longPressLinkToEnInAboutUs(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUs));
  }

  async expectLinkToEnInAboutUsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUs), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUs), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUs), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUs), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUs));
  }

  async doubleClickLinkToEnInAboutUsHistory(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsHistory));
  }

  async longPressLinkToEnInAboutUsHistory(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsHistory));
  }

  async expectLinkToEnInAboutUsHistoryHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsHistory), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsHistory), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsHistory), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsHistory), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsHistoryIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsHistory));
  }

  async doubleClickLinkToEnInCareers(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInCareers));
  }

  async longPressLinkToEnInCareers(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInCareers));
  }

  async expectLinkToEnInCareersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInCareers), expected, timeoutMs);
  }

  async expectLinkToEnInCareersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInCareers), substring, timeoutMs);
  }

  async expectLinkToEnInCareersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInCareers), value, timeoutMs);
  }

  async expectLinkToEnInCareersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInCareers), count, timeoutMs);
  }

  async scrollLinkToEnInCareersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInCareers));
  }

  async doubleClickLinkToEnInAboutUsTheMixMatters(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async longPressLinkToEnInAboutUsTheMixMatters(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async expectLinkToEnInAboutUsTheMixMattersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsTheMixMatters), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsTheMixMatters), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsTheMixMatters), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsTheMixMatters), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsTheMixMattersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async doubleClickLinkToEnInAboutUsSustainability(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSustainability));
  }

  async longPressLinkToEnInAboutUsSustainability(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSustainability));
  }

  async expectLinkToEnInAboutUsSustainabilityHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSustainability), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSustainability), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSustainability), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSustainability), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsSustainabilityIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSustainability));
  }

  async doubleClickLinkToEnInPartners(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartners));
  }

  async longPressLinkToEnInPartners(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartners));
  }

  async expectLinkToEnInPartnersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartners), expected, timeoutMs);
  }

  async expectLinkToEnInPartnersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartners), substring, timeoutMs);
  }

  async expectLinkToEnInPartnersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartners), value, timeoutMs);
  }

  async expectLinkToEnInPartnersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartners), count, timeoutMs);
  }

  async scrollLinkToEnInPartnersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInPartners));
  }

  async doubleClickChangeCookiePreferences(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.changeCookiePreferences));
  }

  async longPressChangeCookiePreferences(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.changeCookiePreferences));
  }

  async expectChangeCookiePreferencesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.changeCookiePreferences), expected, timeoutMs);
  }

  async expectChangeCookiePreferencesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.changeCookiePreferences), substring, timeoutMs);
  }

  async expectChangeCookiePreferencesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.changeCookiePreferences), value, timeoutMs);
  }

  async expectChangeCookiePreferencesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.changeCookiePreferences), count, timeoutMs);
  }

  async scrollChangeCookiePreferencesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.changeCookiePreferences));
  }

  async doubleClickLinkToEnInLegalCandidatePrivacyPolicy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async longPressLinkToEnInLegalCandidatePrivacyPolicy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalCandidatePrivacyPolicy), expected, timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalCandidatePrivacyPolicy), substring, timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalCandidatePrivacyPolicy), value, timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalCandidatePrivacyPolicy), count, timeoutMs);
  }

  async scrollLinkToEnInLegalCandidatePrivacyPolicyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async longPressInsightsEvents(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.insightsEvents));
  }

  async expectInsightsEventsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.insightsEvents), expected, timeoutMs);
  }

  async expectInsightsEventsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.insightsEvents), substring, timeoutMs);
  }

  async expectInsightsEventsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.insightsEvents), value, timeoutMs);
  }

  async expectInsightsEventsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.insightsEvents), count, timeoutMs);
  }

  async scrollInsightsEventsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.insightsEvents));
  }

  async doubleClickLinkToEnInInsights(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInInsights));
  }

  async longPressLinkToEnInInsights(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInInsights));
  }

  async expectLinkToEnInInsightsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInInsights), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInInsights), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInInsights), value, timeoutMs);
  }

  async expectLinkToEnInInsightsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInInsights), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInInsights));
  }

  async doubleClickLinkToEnInNewsroom(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInNewsroom));
  }

  async longPressLinkToEnInNewsroom(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInNewsroom));
  }

  async expectLinkToEnInNewsroomHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInNewsroom), expected, timeoutMs);
  }

  async expectLinkToEnInNewsroomContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInNewsroom), substring, timeoutMs);
  }

  async expectLinkToEnInNewsroomValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInNewsroom), value, timeoutMs);
  }

  async expectLinkToEnInNewsroomEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInNewsroom), count, timeoutMs);
  }

  async scrollLinkToEnInNewsroomIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInNewsroom));
  }

  async doubleClickLinkToEnInEvents(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInEvents));
  }

  async longPressLinkToEnInEvents(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInEvents));
  }

  async expectLinkToEnInEventsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInEvents), expected, timeoutMs);
  }

  async expectLinkToEnInEventsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInEvents), substring, timeoutMs);
  }

  async expectLinkToEnInEventsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInEvents), value, timeoutMs);
  }

  async expectLinkToEnInEventsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInEvents), count, timeoutMs);
  }

  async scrollLinkToEnInEventsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInEvents));
  }

  async doubleClickLinkToEnInLivestream(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLivestream));
  }

  async longPressLinkToEnInLivestream(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLivestream));
  }

  async expectLinkToEnInLivestreamHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLivestream), expected, timeoutMs);
  }

  async expectLinkToEnInLivestreamContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLivestream), substring, timeoutMs);
  }

  async expectLinkToEnInLivestreamValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLivestream), value, timeoutMs);
  }

  async expectLinkToEnInLivestreamEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLivestream), count, timeoutMs);
  }

  async scrollLinkToEnInLivestreamIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLivestream));
  }

  async doubleClickLinkToEnInAboutUsSpectrum(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSpectrum));
  }

  async longPressLinkToEnInAboutUsSpectrum(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSpectrum));
  }

  async expectLinkToEnInAboutUsSpectrumHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSpectrum), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSpectrum), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSpectrum), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSpectrum), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsSpectrumIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSpectrum));
  }

  async longPressSupportButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.supportButton));
  }

  async expectSupportButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.supportButton), expected, timeoutMs);
  }

  async expectSupportButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.supportButton), substring, timeoutMs);
  }

  async expectSupportButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.supportButton), value, timeoutMs);
  }

  async expectSupportButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.supportButton), count, timeoutMs);
  }

  async scrollSupportButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.supportButton));
  }

  async doubleClickLinkToEnInSupportServiceRepair(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportServiceRepair));
  }

  async longPressLinkToEnInSupportServiceRepair(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportServiceRepair));
  }

  async expectLinkToEnInSupportServiceRepairHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportServiceRepair), expected, timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportServiceRepair), substring, timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportServiceRepair), value, timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportServiceRepair), count, timeoutMs);
  }

  async scrollLinkToEnInSupportServiceRepairIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportServiceRepair));
  }

  async doubleClickLinkToEnInSearch(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSearch));
  }

  async longPressLinkToEnInSearch(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSearch));
  }

  async expectLinkToEnInSearchHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSearch), expected, timeoutMs);
  }

  async expectLinkToEnInSearchContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSearch), substring, timeoutMs);
  }

  async expectLinkToEnInSearchValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSearch), value, timeoutMs);
  }

  async expectLinkToEnInSearchEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSearch), count, timeoutMs);
  }

  async scrollLinkToEnInSearchIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSearch));
  }

  async doubleClickLinkToEnInSupportTools(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportTools));
  }

  async longPressLinkToEnInSupportTools(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportTools));
  }

  async expectLinkToEnInSupportToolsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportTools), expected, timeoutMs);
  }

  async expectLinkToEnInSupportToolsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportTools), substring, timeoutMs);
  }

  async expectLinkToEnInSupportToolsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportTools), value, timeoutMs);
  }

  async expectLinkToEnInSupportToolsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportTools), count, timeoutMs);
  }

  async scrollLinkToEnInSupportToolsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportTools));
  }

  async doubleClickLinkToEnInShureAcademy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInShureAcademy));
  }

  async longPressLinkToEnInShureAcademy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInShureAcademy));
  }

  async expectLinkToEnInShureAcademyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInShureAcademy), expected, timeoutMs);
  }

  async expectLinkToEnInShureAcademyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInShureAcademy), substring, timeoutMs);
  }

  async expectLinkToEnInShureAcademyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInShureAcademy), value, timeoutMs);
  }

  async expectLinkToEnInShureAcademyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInShureAcademy), count, timeoutMs);
  }

  async scrollLinkToEnInShureAcademyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInShureAcademy));
  }

  async doubleClickLinkToEnInSupportDownloadsSoftwareFirmwareArchive(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async longPressLinkToEnInSupportDownloadsSoftwareFirmwareArchive(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), expected, timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), substring, timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), value, timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), count, timeoutMs);
  }

  async scrollLinkToEnInSupportDownloadsSoftwareFirmwareArchiveIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async doubleClickLinkToEnInSupportWarranty(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportWarranty));
  }

  async longPressLinkToEnInSupportWarranty(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportWarranty));
  }

  async expectLinkToEnInSupportWarrantyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportWarranty), expected, timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportWarranty), substring, timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportWarranty), value, timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportWarranty), count, timeoutMs);
  }

  async scrollLinkToEnInSupportWarrantyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupportWarranty));
  }

  async doubleClickLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async longPressLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), expected, timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), substring, timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), value, timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), count, timeoutMs);
  }

  async scrollLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async doubleClickLinkToEnInAboutUsSecurity(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSecurity));
  }

  async longPressLinkToEnInAboutUsSecurity(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSecurity));
  }

  async expectLinkToEnInAboutUsSecurityHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSecurity), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSecurity), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSecurity), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSecurity), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsSecurityIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInAboutUsSecurity));
  }

  async doubleClickLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async longPressLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), expected, timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), substring, timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), value, timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), count, timeoutMs);
  }

  async scrollLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async doubleClickLinkToEnInSupport(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupport));
  }

  async longPressLinkToEnInSupport(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupport));
  }

  async expectLinkToEnInSupportHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupport), expected, timeoutMs);
  }

  async expectLinkToEnInSupportContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupport), substring, timeoutMs);
  }

  async expectLinkToEnInSupportValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupport), value, timeoutMs);
  }

  async expectLinkToEnInSupportEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupport), count, timeoutMs);
  }

  async scrollLinkToEnInSupportIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInSupport));
  }

  async doubleClickLinkToHttpsWwwFacebookComShureinc(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async longPressLinkToHttpsWwwFacebookComShureinc(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async expectLinkToHttpsWwwFacebookComShureincHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwFacebookComShureinc), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwFacebookComShureinc), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwFacebookComShureinc), value, timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwFacebookComShureinc), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwFacebookComShureincIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async doubleClickLinkToHttpsTwitterComShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsTwitterComShure));
  }

  async longPressLinkToHttpsTwitterComShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsTwitterComShure));
  }

  async expectLinkToHttpsTwitterComShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsTwitterComShure), expected, timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsTwitterComShure), substring, timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsTwitterComShure), value, timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsTwitterComShure), count, timeoutMs);
  }

  async scrollLinkToHttpsTwitterComShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsTwitterComShure));
  }

  async doubleClickLinkToHttpsWwwInstagramComShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwInstagramComShure));
  }

  async longPressLinkToHttpsWwwInstagramComShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwInstagramComShure));
  }

  async expectLinkToHttpsWwwInstagramComShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwInstagramComShure), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwInstagramComShure), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwInstagramComShure), value, timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwInstagramComShure), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwInstagramComShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwInstagramComShure));
  }

  async doubleClickLinkToHttpsWwwLinkedinComCompanyShureIncorporated(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async longPressLinkToHttpsWwwLinkedinComCompanyShureIncorporated(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), value, timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwLinkedinComCompanyShureIncorporatedIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async doubleClickLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async longPressLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), expected, timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), substring, timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), value, timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), count, timeoutMs);
  }

  async scrollLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async doubleClickLinkToHttpsWwwYoutubeComUserShureinc(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async longPressLinkToHttpsWwwYoutubeComUserShureinc(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwYoutubeComUserShureinc), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwYoutubeComUserShureinc), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwYoutubeComUserShureinc), value, timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwYoutubeComUserShureinc), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwYoutubeComUserShureincIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async doubleClickLinkToHttpsWwwTiktokComShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwTiktokComShure));
  }

  async longPressLinkToHttpsWwwTiktokComShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwTiktokComShure));
  }

  async expectLinkToHttpsWwwTiktokComShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwTiktokComShure), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwTiktokComShure), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwTiktokComShure), value, timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwTiktokComShure), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwTiktokComShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToHttpsWwwTiktokComShure));
  }

  async doubleClickLinkToEnInLegalPrivacy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalPrivacy));
  }

  async longPressLinkToEnInLegalPrivacy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalPrivacy));
  }

  async expectLinkToEnInLegalPrivacyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalPrivacy), expected, timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalPrivacy), substring, timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalPrivacy), value, timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalPrivacy), count, timeoutMs);
  }

  async scrollLinkToEnInLegalPrivacyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalPrivacy));
  }

  async doubleClickLinkToEnInLegalTermsAndConditionsOfWebsiteUse(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async longPressLinkToEnInLegalTermsAndConditionsOfWebsiteUse(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), expected, timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), substring, timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), value, timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), count, timeoutMs);
  }

  async scrollLinkToEnInLegalTermsAndConditionsOfWebsiteUseIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async doubleClickLinkToEnInLegal(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegal));
  }

  async longPressLinkToEnInLegal(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegal));
  }

  async expectLinkToEnInLegalHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegal), expected, timeoutMs);
  }

  async expectLinkToEnInLegalContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegal), substring, timeoutMs);
  }

  async expectLinkToEnInLegalValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegal), value, timeoutMs);
  }

  async expectLinkToEnInLegalEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegal), count, timeoutMs);
  }

  async scrollLinkToEnInLegalIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegal));
  }

  async doubleClickLinkToEnInLegalImprint(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalImprint));
  }

  async longPressLinkToEnInLegalImprint(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalImprint));
  }

  async expectLinkToEnInLegalImprintHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalImprint), expected, timeoutMs);
  }

  async expectLinkToEnInLegalImprintContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalImprint), substring, timeoutMs);
  }

  async expectLinkToEnInLegalImprintValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalImprint), value, timeoutMs);
  }

  async expectLinkToEnInLegalImprintEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalImprint), count, timeoutMs);
  }

  async scrollLinkToEnInLegalImprintIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.linkToEnInLegalImprint));
  }

  async typeTextPi428102431203(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431203), value);
  }

  async expectPi428102431203Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431203), timeoutMs);
  }

  async expectPi428102431203Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431203), expected, timeoutMs);
  }

  async expectPi428102431203ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431203), substring, timeoutMs);
  }

  async expectPi428102431203Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431203), value, timeoutMs);
  }

  async expectPi428102431203Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431203), timeoutMs);
  }

  async expectPi428102431203Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431203), timeoutMs);
  }

  async expectPi428102431203Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431203), timeoutMs);
  }

  async expectPi428102431203Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431203), timeoutMs);
  }

  async expectPi428102431203Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431203), timeoutMs);
  }

  async expectPi428102431203Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431203), count, timeoutMs);
  }

  async scrollPi428102431203IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431203));
  }

  async typeTextPi428102431206(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431206), value);
  }

  async expectPi428102431206Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431206), timeoutMs);
  }

  async expectPi428102431206Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431206), expected, timeoutMs);
  }

  async expectPi428102431206ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431206), substring, timeoutMs);
  }

  async expectPi428102431206Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431206), value, timeoutMs);
  }

  async expectPi428102431206Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431206), timeoutMs);
  }

  async expectPi428102431206Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431206), timeoutMs);
  }

  async expectPi428102431206Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431206), timeoutMs);
  }

  async expectPi428102431206Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431206), timeoutMs);
  }

  async expectPi428102431206Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431206), timeoutMs);
  }

  async expectPi428102431206Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431206), count, timeoutMs);
  }

  async scrollPi428102431206IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431206));
  }

  async typeTextPi428102431209(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431209), value);
  }

  async expectPi428102431209Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431209), timeoutMs);
  }

  async expectPi428102431209Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431209), expected, timeoutMs);
  }

  async expectPi428102431209ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431209), substring, timeoutMs);
  }

  async expectPi428102431209Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431209), value, timeoutMs);
  }

  async expectPi428102431209Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431209), timeoutMs);
  }

  async expectPi428102431209Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431209), timeoutMs);
  }

  async expectPi428102431209Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431209), timeoutMs);
  }

  async expectPi428102431209Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431209), timeoutMs);
  }

  async expectPi428102431209Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431209), timeoutMs);
  }

  async expectPi428102431209Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431209), count, timeoutMs);
  }

  async scrollPi428102431209IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431209));
  }

  async expectPi428102431212Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431212), timeoutMs);
  }

  async expectPi428102431212Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431212), expected, timeoutMs);
  }

  async expectPi428102431212ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431212), substring, timeoutMs);
  }

  async expectPi428102431212Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431212), value, timeoutMs);
  }

  async expectPi428102431212Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431212), timeoutMs);
  }

  async expectPi428102431212Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431212), timeoutMs);
  }

  async expectPi428102431212Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431212), timeoutMs);
  }

  async expectPi428102431212Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431212), timeoutMs);
  }

  async expectPi428102431212Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431212), timeoutMs);
  }

  async expectPi428102431212Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431212), count, timeoutMs);
  }

  async scrollPi428102431212IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.pi428102431212));
  }

  async clickYes(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.yes));
  }

  async doubleClickYes(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.yes));
  }

  async longPressYes(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.yes));
  }

  async expectYesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.yes), timeoutMs);
  }

  async expectYesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.yes), expected, timeoutMs);
  }

  async expectYesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.yes), substring, timeoutMs);
  }

  async expectYesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.yes), value, timeoutMs);
  }

  async expectYesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.yes), timeoutMs);
  }

  async expectYesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.yes), timeoutMs);
  }

  async expectYesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.yes), timeoutMs);
  }

  async expectYesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.yes), timeoutMs);
  }

  async expectYesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.yes), count, timeoutMs);
  }

  async scrollYesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.yes));
  }

  async clickNo(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.no));
  }

  async doubleClickNo(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.no));
  }

  async longPressNo(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.no));
  }

  async expectNoHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.no), timeoutMs);
  }

  async expectNoText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.no), expected, timeoutMs);
  }

  async expectNoContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.no), substring, timeoutMs);
  }

  async expectNoValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.no), value, timeoutMs);
  }

  async expectNoEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.no), timeoutMs);
  }

  async expectNoDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.no), timeoutMs);
  }

  async expectNoUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.no), timeoutMs);
  }

  async expectNoFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.no), timeoutMs);
  }

  async expectNoCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.no), count, timeoutMs);
  }

  async scrollNoIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.no));
  }

  async doubleClickPrivacyPolicy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.privacyPolicy));
  }

  async longPressPrivacyPolicy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.privacyPolicy));
  }

  async expectPrivacyPolicyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.privacyPolicy), timeoutMs);
  }

  async expectPrivacyPolicyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.privacyPolicy), expected, timeoutMs);
  }

  async expectPrivacyPolicyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.privacyPolicy), substring, timeoutMs);
  }

  async expectPrivacyPolicyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.privacyPolicy), value, timeoutMs);
  }

  async expectPrivacyPolicyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.privacyPolicy), timeoutMs);
  }

  async expectPrivacyPolicyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.privacyPolicy), timeoutMs);
  }

  async expectPrivacyPolicyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.privacyPolicy), timeoutMs);
  }

  async expectPrivacyPolicyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.privacyPolicy), timeoutMs);
  }

  async expectPrivacyPolicyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.privacyPolicy), timeoutMs);
  }

  async expectPrivacyPolicyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.privacyPolicy), count, timeoutMs);
  }

  async scrollPrivacyPolicyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.privacyPolicy));
  }

  async longPressToggleTheBugherdSidebar(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.toggleTheBugherdSidebar));
  }

  async expectToggleTheBugherdSidebarHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.toggleTheBugherdSidebar), timeoutMs);
  }

  async expectToggleTheBugherdSidebarText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.toggleTheBugherdSidebar), expected, timeoutMs);
  }

  async expectToggleTheBugherdSidebarContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.toggleTheBugherdSidebar), substring, timeoutMs);
  }

  async expectToggleTheBugherdSidebarValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.toggleTheBugherdSidebar), value, timeoutMs);
  }

  async expectToggleTheBugherdSidebarEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.toggleTheBugherdSidebar), timeoutMs);
  }

  async expectToggleTheBugherdSidebarDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.toggleTheBugherdSidebar), timeoutMs);
  }

  async expectToggleTheBugherdSidebarChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.toggleTheBugherdSidebar), timeoutMs);
  }

  async expectToggleTheBugherdSidebarUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.toggleTheBugherdSidebar), timeoutMs);
  }

  async expectToggleTheBugherdSidebarFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.toggleTheBugherdSidebar), timeoutMs);
  }

  async expectToggleTheBugherdSidebarCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.toggleTheBugherdSidebar), count, timeoutMs);
  }

  async scrollToggleTheBugherdSidebarIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.toggleTheBugherdSidebar));
  }

  async longPressProductColorButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.productColorButton));
  }

  async expectProductColorButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, GovernmentSolutionsPage.L.productColorButton), timeoutMs);
  }

  async expectProductColorButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, GovernmentSolutionsPage.L.productColorButton), expected, timeoutMs);
  }

  async expectProductColorButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, GovernmentSolutionsPage.L.productColorButton), substring, timeoutMs);
  }

  async expectProductColorButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, GovernmentSolutionsPage.L.productColorButton), value, timeoutMs);
  }

  async expectProductColorButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, GovernmentSolutionsPage.L.productColorButton), timeoutMs);
  }

  async expectProductColorButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, GovernmentSolutionsPage.L.productColorButton), timeoutMs);
  }

  async expectProductColorButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, GovernmentSolutionsPage.L.productColorButton), timeoutMs);
  }

  async expectProductColorButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, GovernmentSolutionsPage.L.productColorButton), timeoutMs);
  }

  async expectProductColorButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, GovernmentSolutionsPage.L.productColorButton), timeoutMs);
  }

  async expectProductColorButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, GovernmentSolutionsPage.L.productColorButton), count, timeoutMs);
  }

  async scrollProductColorButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, GovernmentSolutionsPage.L.productColorButton));
  }

}
