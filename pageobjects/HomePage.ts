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

export class HomePage {
  private static readonly L = {
    logo: { strategy: 'css' as const, value: '#CybotCookiebotDialogPoweredbyImage', role: 'img', actionKind: 'generic' as const },
    cookiebotByUsercentrics: { strategy: 'css' as const, value: '#CybotCookiebotDialogPoweredbyCybot', role: 'link', actionKind: 'link' as const },
    consent: { strategy: 'css' as const, value: '#CybotCookiebotDialogNavDeclaration', role: 'tab', actionKind: 'link' as const },
    details: { strategy: 'css' as const, value: '#CybotCookiebotDialogNavDetails', role: 'tab', actionKind: 'link' as const },
    about: { strategy: 'css' as const, value: '#CybotCookiebotDialogNavAbout', role: 'tab', actionKind: 'link' as const },
    cybotCookiebotDialogBodyContentTitle: { strategy: 'css' as const, value: '#CybotCookiebotDialogBodyContentTitle', actionKind: 'text' as const },
    privacyPolicy: { strategy: 'role' as const, value: 'Privacy Policy', role: 'link', actionKind: 'link' as const },
    continueWithoutAccepting: { strategy: 'css' as const, value: '#CybotCookiebotDialogBodyButtonDecline', role: 'button', actionKind: 'button' as const },
    cookieSettings: { strategy: 'css' as const, value: '#CybotCookiebotDialogBodyLevelButtonCustomize', role: 'button', actionKind: 'button' as const },
    accept: { strategy: 'css' as const, value: '#CybotCookiebotDialogBodyLevelButtonLevelOptinAllowAll', role: 'button', actionKind: 'button' as const },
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
    mXA320WebHeroWebp: { strategy: 'altText' as const, value: 'MXA320-web_hero.webp', role: 'img', actionKind: 'generic' as const },
    turnTheTable: { strategy: 'role' as const, value: 'Turn the Table', role: 'heading', level: 1, actionKind: 'text' as const },
    linkToEnInProductsMicrophonesMxa320: { strategy: 'role' as const, value: 'Link to /en-IN/products/microphones/mxa320', role: 'link', actionKind: 'link' as const },
    webHeroImxRoomKitsZoomWebp: { strategy: 'altText' as const, value: 'web_hero_imx_room_kits_zoom.webp', role: 'img', actionKind: 'generic' as const },
    readyToGoMeeting: { strategy: 'role' as const, value: 'READY TO GO MEETING ROOM KITS', role: 'heading', level: 1, actionKind: 'text' as const },
    linkToEnInProductsVideoConferencingImxrk: { strategy: 'role' as const, value: 'Link to /en-IN/products/video-conferencing/imxrk', role: 'link', actionKind: 'link' as const },
    webHeroImxbpkJpeg: { strategy: 'altText' as const, value: 'web_hero_imxbpk.jpeg', role: 'img', actionKind: 'generic' as const },
    theBarThatRemoves: { strategy: 'role' as const, value: 'The Bar That Removes Barriers', role: 'heading', level: 1, actionKind: 'text' as const },
    linkToEnInProductsVideoConferencingImxbpk: { strategy: 'role' as const, value: 'Link to /en-IN/products/video-conferencing/imxbpk', role: 'link', actionKind: 'link' as const },
    mV360GoBeyondStereo: { strategy: 'role' as const, value: 'MV360', role: 'heading', level: 1, scope: 'ul.splide__list > li', scopeText: 'GO BEYOND STEREO', actionKind: 'text' as const },
    linkToEnInProductsMicrophonesMv360GoBeyondStereo: { strategy: 'role' as const, value: 'Link to /en-IN/products/microphones/mv360', role: 'link', scope: 'ul.splide__list > li', scopeText: 'GO BEYOND STEREO', actionKind: 'link' as const },
    aiEnabledAudioCapture: { strategy: 'role' as const, value: 'AI-ENABLED AUDIO CAPTURE.', role: 'heading', level: 1, actionKind: 'text' as const },
    linkToEnInProductsMicrophonesMxa925: { strategy: 'role' as const, value: 'Link to /en-IN/products/microphones/mxa925', role: 'link', actionKind: 'link' as const },
    nexadyneFamilyWebp: { strategy: 'altText' as const, value: '100-nexadyne-family.webp', role: 'img', actionKind: 'generic' as const },
    giveGuitarsAndDrums: { strategy: 'role' as const, value: 'Give Guitars And Drums Their Voice', role: 'heading', level: 1, actionKind: 'text' as const },
    linkToEnInAudioProfessionalsNexadyne: { strategy: 'role' as const, value: 'Link to /en-IN/audio-professionals/nexadyne', role: 'link', actionKind: 'link' as const },
    turnTheTable2: { strategy: 'role' as const, value: 'Turn the Table', role: 'heading', level: 1, actionKind: 'text' as const },
    linkToEnInProductsMicrophonesMxa320Link: { strategy: 'role' as const, value: 'Link to /en-IN/products/microphones/mxa320', role: 'link', actionKind: 'link' as const },
    readyToGoMeeting2: { strategy: 'role' as const, value: 'READY TO GO MEETING ROOM KITS', role: 'heading', level: 1, actionKind: 'text' as const },
    linkToEnInProductsVideoConferencingImxrkLink: { strategy: 'role' as const, value: 'Link to /en-IN/products/video-conferencing/imxrk', role: 'link', actionKind: 'link' as const },
    theBarThatRemoves2: { strategy: 'role' as const, value: 'The Bar That Removes Barriers', role: 'heading', level: 1, actionKind: 'text' as const },
    linkToEnInProductsVideoConferencingImxbpkLink: { strategy: 'role' as const, value: 'Link to /en-IN/products/video-conferencing/imxbpk', role: 'link', actionKind: 'link' as const },
    mV360: { strategy: 'role' as const, value: 'MV360', role: 'heading', level: 1, actionKind: 'text' as const },
    linkToEnInProductsMicrophonesMv360: { strategy: 'role' as const, value: 'Link to /en-IN/products/microphones/mv360', role: 'link', actionKind: 'link' as const },
    pauseAutoplay: { strategy: 'role' as const, value: 'Pause autoplay', role: 'button', actionKind: 'button' as const },
    previousSlide: { strategy: 'role' as const, value: 'Previous slide', role: 'button', actionKind: 'button' as const },
    nextSlide: { strategy: 'role' as const, value: 'Next slide', role: 'button', actionKind: 'button' as const },
    linkToEnInProductsVideoConferencing: { strategy: 'role' as const, value: 'Link to /en-IN/products/video-conferencing', role: 'link', actionKind: 'link' as const },
    linkToEnInProductsMicrophones: { strategy: 'role' as const, value: 'Link to /en-IN/products/microphones', role: 'link', actionKind: 'link' as const },
    linkToEnInProductsWirelessSystems: { strategy: 'role' as const, value: 'Link to /en-IN/products/wireless-systems', role: 'link', actionKind: 'link' as const },
    linkToEnInProductsEarphones: { strategy: 'role' as const, value: 'Link to /en-IN/products/earphones', role: 'link', actionKind: 'link' as const },
    linkToEnInProductsHeadphones: { strategy: 'role' as const, value: 'Link to /en-IN/products/headphones', role: 'link', actionKind: 'link' as const },
    linkToEnInProductsInEarMonitoring: { strategy: 'role' as const, value: 'Link to /en-IN/products/in-ear-monitoring', role: 'link', actionKind: 'link' as const },
    linkToEnInProductsSoftware: { strategy: 'role' as const, value: 'Link to /en-IN/products/software', role: 'link', actionKind: 'link' as const },
    linkToEnInProductsMixers: { strategy: 'role' as const, value: 'Link to /en-IN/products/mixers', role: 'link', actionKind: 'link' as const },
    linkToEnInProductsBundles: { strategy: 'role' as const, value: 'Link to /en-IN/products/bundles', role: 'link', actionKind: 'link' as const },
    linkToEnInProductsLoudspeakers: { strategy: 'role' as const, value: 'Link to /en-IN/products/loudspeakers', role: 'link', actionKind: 'link' as const },
    linkToEnInProductsAccessories: { strategy: 'role' as const, value: 'Link to /en-IN/products/accessories', role: 'link', actionKind: 'link' as const },
    featuredProducts: { strategy: 'role' as const, value: 'Featured Products', role: 'heading', level: 2, actionKind: 'text' as const },
    newProducts: { strategy: 'role' as const, value: 'New Products', role: 'tab', actionKind: 'button' as const },
    bestSellers: { strategy: 'role' as const, value: 'Best Sellers', role: 'tab', actionKind: 'button' as const },
    intelliMixBarProKit: { strategy: 'text' as const, value: 'IntelliMix™ Bar Pro Kit All-in-one Video Conference Bar Learn More', role: 'link', actionKind: 'link' as const },
    newMV6Gen2: { strategy: 'role' as const, value: 'NEW MV6 Gen 2 USB Gaming Microphone Learn More', role: 'link', actionKind: 'link' as const },
    newMV360SpatialAudio: { strategy: 'role' as const, value: 'NEW MV360 Spatial Audio Microphone Kit Learn More', role: 'link', actionKind: 'link' as const },
    newMV88UsbCStereo: { strategy: 'role' as const, value: 'NEW MV88 USB-C Stereo Microphone Learn More', role: 'link', actionKind: 'link' as const },
    newDCA901BroadcastMicrophone: { strategy: 'role' as const, value: 'NEW DCA901 Broadcast Microphone Array Learn More', role: 'link', actionKind: 'link' as const },
    newSlxDWirelessMicrophone: { strategy: 'role' as const, value: 'NEW SLX-D+ Wireless Microphone Systems Learn More', role: 'link', actionKind: 'link' as const },
    newKSM32CCardioidCondenser: { strategy: 'role' as const, value: 'NEW KSM32C Cardioid Condenser Microphone Learn', role: 'link', actionKind: 'link' as const },
    newKSM40CLargeDiaphragm: { strategy: 'text' as const, value: 'NEW KSM40C Large Diaphragm Cardioid Condenser Microphone Learn More', role: 'link', actionKind: 'link' as const },
    previousSlideButton: { strategy: 'role' as const, value: 'Previous slide', role: 'button', actionKind: 'button' as const },
    nextSlideButton: { strategy: 'role' as const, value: 'Next slide', role: 'button', actionKind: 'button' as const },
    shureInsights: { strategy: 'role' as const, value: 'Shure Insights', role: 'heading', level: 2, actionKind: 'text' as const },
    proAudio: { strategy: 'role' as const, value: 'Pro Audio', role: 'tab', actionKind: 'button' as const },
    conferencingMeetings: { strategy: 'role' as const, value: 'Conferencing & Meetings', role: 'tab', actionKind: 'button' as const },
    contentCreators: { strategy: 'role' as const, value: 'Content Creators', role: 'tab', actionKind: 'button' as const },
    linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillaz: { strategy: 'role' as const, value: 'Link to /en-IN/insights/shure-axient-digital-psm-eliminates-wireless-in-ear-interference-for-gorillaz', role: 'link', actionKind: 'link' as const },
    gorillazTheMountainTour: { strategy: 'altText' as const, value: 'Gorillaz The Mountain Tour - HERO IMAGE.webp', role: 'img', actionKind: 'generic' as const },
    shureAxientDigitalPsm: { strategy: 'role' as const, value: 'Shure Axient® Digital PSM Eliminates Wireless', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLink: { strategy: 'role' as const, value: 'Link to /en-IN/insights/shure-axient-digital-psm-eliminates-wireless-in-ear-interference-for-gorillaz', role: 'link', actionKind: 'link' as const },
    linkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvix: { strategy: 'role' as const, value: 'Link to /en-IN/insights/behind-the-broadcast-how-avixa-tv-scaled-wireless-audio', role: 'link', scope: 'ul.splide__list > li', scopeText: 'Behind The Broadcast: How AVIXA TV Scaled Wireless Audio', actionKind: 'link' as const },
    image4Webp: { strategy: 'altText' as const, value: 'image (4).webp', role: 'img', actionKind: 'generic' as const },
    behindTheBroadcastHow: { strategy: 'role' as const, value: 'Behind The Broadcast: How AVIXA TV Scaled Wireless', role: 'heading', level: 3, actionKind: 'text' as const },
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
    linkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplication: { strategy: 'role' as const, value: 'Link to /en-IN/insights/axient-digital-psm-transmission-modes-versatile-solutions-for-every-application', role: 'link', actionKind: 'link' as const },
    adpsmFirmwareMay2026Social1920x10802Jpeg: { strategy: 'altText' as const, value: 'ADPSM_Firmware-May2026_Social_1920x1080_2.jpeg', role: 'img', actionKind: 'generic' as const },
    axientDigitalPsmTransmission: { strategy: 'role' as const, value: 'Axient® Digital PSM Transmission Modes: Versatile', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationLink: { strategy: 'role' as const, value: 'Link to /en-IN/insights/axient-digital-psm-transmission-modes-versatile-solutions-for-every-application', role: 'link', actionKind: 'link' as const },
    linkToEnInInsightsBroadcastBuyingGuideChoosingTheBestBroadcastAu: { strategy: 'role' as const, value: 'Link to /en-IN/insights/broadcast-buying-guide', role: 'link', scope: 'ul.splide__list > li', scopeText: 'Choosing the Best Broadcast Audio Solutions: A Comprehensive Guide', actionKind: 'link' as const },
    tvStudio18242DesatRgbHrJpeg: { strategy: 'altText' as const, value: 'TV_STUDIO_18242_Desat_RGB_HR.jpeg', role: 'img', actionKind: 'generic' as const },
    choosingTheBestBroadcast: { strategy: 'role' as const, value: 'Choosing the Best Broadcast Audio Solutions: A', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreams: { strategy: 'role' as const, value: 'Link to /en-IN/insights/how-leading-churches-are-improving-congregation-sound-capture-in-their-livestreams', role: 'link', actionKind: 'link' as const },
    dCA901HoWBlog1920x10801Jpeg: { strategy: 'altText' as const, value: 'DCA901_HoW_Blog_1920x1080_1.jpeg', role: 'img', actionKind: 'generic' as const },
    howLeadingChurchesAre: { strategy: 'role' as const, value: 'How Leading Churches Are Improving Congregation', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsLink: { strategy: 'role' as const, value: 'Link to /en-IN/insights/how-leading-churches-are-improving-congregation-sound-capture-in-their-livestreams', role: 'link', actionKind: 'link' as const },
    previousSlidePreviousSlide: { strategy: 'role' as const, value: 'Previous slide', role: 'button', actionKind: 'button' as const },
    nextSlideNextSlide: { strategy: 'role' as const, value: 'Next slide', role: 'button', actionKind: 'button' as const },
    checkOutTheLatest: { strategy: 'role' as const, value: 'Check Out the Latest From Shure', role: 'heading', level: 2, actionKind: 'text' as const },
    linkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwards: { strategy: 'role' as const, value: 'Link to /en-IN/newsroom/shure-axient-digital-psm-powers-in-ear-monitoring-at-the-latin-grammy-awards', role: 'link', actionKind: 'link' as const },
    gettyImages2304863318Webp: { strategy: 'altText' as const, value: 'GettyImages-2304863318.webp', role: 'img', actionKind: 'generic' as const },
    shureAxientDigitalPsm2: { strategy: 'role' as const, value: 'Shure Axient® Digital PSM Powers In-Ear Monitoring', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsLink: { strategy: 'role' as const, value: 'Link to /en-IN/newsroom/shure-axient-digital-psm-powers-in-ear-monitoring-at-the-latin-grammy-awards', role: 'link', actionKind: 'link' as const },
    linkToEnInNewsroomShureAxientDigitalPowersEveryLeadVocalistAtThe60thCmaAwardsShureAxientDigitalPowersE: { strategy: 'role' as const, value: 'Link to /en-IN/newsroom/shure-axient-digital-powers-every-lead-vocalist-at-the-60th-cma-awards', role: 'link', scope: 'ul.splide__list > li', scopeText: 'Shure Axient® Digital Powers Every Lead Vocalist at the 60th CMA Awards', actionKind: 'link' as const },
    gettyImages2305798594Webp: { strategy: 'altText' as const, value: 'GettyImages-2305798594.webp', role: 'img', actionKind: 'generic' as const },
    shureAxientDigitalPowers: { strategy: 'role' as const, value: 'Shure Axient® Digital Powers Every Lead Vocalist', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophones: { strategy: 'role' as const, value: 'Link to /en-IN/newsroom/shure-launches-mv360-and-previews-mv360-plus-spatial-audio-microphones', role: 'link', actionKind: 'link' as const },
    mV360MV360FamilyHeroForestWebp: { strategy: 'altText' as const, value: 'MV360_MV360+_Family_Hero_Forest.webp', role: 'img', actionKind: 'generic' as const },
    immersiveSoundForEveryone: { strategy: 'role' as const, value: 'Immersive Sound for Everyone: Shure Launches MV360', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesLink: { strategy: 'role' as const, value: 'Link to /en-IN/newsroom/shure-launches-mv360-and-previews-mv360-plus-spatial-audio-microphones', role: 'link', actionKind: 'link' as const },
    linkToEnInNewsroomShure2026HolidayGiftGuideShureS2026HolidayGiftGuid: { strategy: 'role' as const, value: 'Link to /en-IN/newsroom/shure-2026-holiday-gift-guide', role: 'link', scope: 'ul.splide__list > li', scopeText: 'SHURE\'S 2026 HOLIDAY GIFT GUIDE: AUDIO GIFTS FOR EVERYONE ON YOUR LIST', actionKind: 'link' as const },
    shureS2026HolidayGift: { strategy: 'role' as const, value: 'SHURE\'S 2026 HOLIDAY GIFT GUIDE: AUDIO GIFTS FOR', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInNewsroomShureWirelessTechnologyDeliversTheSoundOfThe2026MtvVideoMusicAwardsShureWirelessTechnologyDeli: { strategy: 'role' as const, value: 'Link to /en-IN/newsroom/shure-wireless-technology-delivers-the-sound-of-the-2026-mtv-video-music-awards', role: 'link', scope: 'ul.splide__list > li', scopeText: 'Shure Wireless Technology Delivers the Sound of the 2026 MTV Video Music Awards', actionKind: 'link' as const },
    gettyImages2296961024Webp: { strategy: 'altText' as const, value: 'GettyImages-2296961024.webp', role: 'img', actionKind: 'generic' as const },
    shureWirelessTechnologyDelivers: { strategy: 'role' as const, value: 'Shure Wireless Technology Delivers the Sound of', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionals: { strategy: 'role' as const, value: 'Link to /en-IN/newsroom/shure-hosts-panel-of-top-female-studio-recording-professionals', role: 'link', actionKind: 'link' as const },
    celebratingWomenInTechnology: { strategy: 'role' as const, value: 'Celebrating Women in Technology Series: Shure', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsLink: { strategy: 'role' as const, value: 'Link to /en-IN/newsroom/shure-hosts-panel-of-top-female-studio-recording-professionals', role: 'link', actionKind: 'link' as const },
    linkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscape: { strategy: 'role' as const, value: 'Link to /en-IN/newsroom/shure-named-a-leader-in-the-2026-idc-marketscape', role: 'link', actionKind: 'link' as const },
    imxbpkBLargeRoom5Jpeg: { strategy: 'altText' as const, value: 'IMXBPK-B_Large_Room_5.jpeg', role: 'img', actionKind: 'generic' as const },
    shureNamedALeader: { strategy: 'role' as const, value: 'Shure Named a Leader in the 2026 IDC MarketScape', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeLink: { strategy: 'role' as const, value: 'Link to /en-IN/newsroom/shure-named-a-leader-in-the-2026-idc-marketscape', role: 'link', actionKind: 'link' as const },
    linkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdate: { strategy: 'role' as const, value: 'Link to /en-IN/newsroom/shure-simplifies-large-scale-wireless-audio-deployments-with-new-axient-digital-software-update', role: 'link', actionKind: 'link' as const },
    axientDigitalBlogHeader1Webp: { strategy: 'altText' as const, value: 'Axient-Digital_Blog_header_1.webp', role: 'img', actionKind: 'generic' as const },
    shureSimplifiesLargeScaleWireless: { strategy: 'role' as const, value: 'Shure Simplifies Large-Scale Wireless Audio', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateLink: { strategy: 'role' as const, value: 'Link to /en-IN/newsroom/shure-simplifies-large-scale-wireless-audio-deployments-with-new-axient-digital-software-update', role: 'link', actionKind: 'link' as const },
    linkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophone: { strategy: 'role' as const, value: 'Link to /en-IN/newsroom/shure-introduces-next-generation-of-the-mv6-usb-gaming-microphone', role: 'link', actionKind: 'link' as const },
    mV6Gen2WhitePcControllerCloseOnProductJpeg: { strategy: 'altText' as const, value: 'MV6_Gen2_White_PC_Controller_Close_on_product_.jpeg', role: 'img', actionKind: 'generic' as const },
    shureIntroducesNextGeneration: { strategy: 'role' as const, value: 'Shure Introduces Next Generation of the MV6 USB', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneLink: { strategy: 'role' as const, value: 'Link to /en-IN/newsroom/shure-introduces-next-generation-of-the-mv6-usb-gaming-microphone', role: 'link', actionKind: 'link' as const },
    needAdditionalAssistance: { strategy: 'role' as const, value: 'Need Additional Assistance?', role: 'heading', level: 2, actionKind: 'text' as const },
    linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs: { strategy: 'role' as const, value: 'Link to https://service.shure.com/s/contact-us?language=en_US&region=en-US', role: 'link', actionKind: 'link' as const },
    getSupportForProducts: { strategy: 'role' as const, value: 'Get Support for Products & Solutions', role: 'heading', level: 2, actionKind: 'text' as const },
    linkToEnInSupport: { strategy: 'role' as const, value: 'Link to /en-IN/support', role: 'link', actionKind: 'link' as const },
    whyBuyShure: { strategy: 'role' as const, value: 'Why Buy Shure?', role: 'heading', level: 2, actionKind: 'text' as const },
    linkToHttpsStoreShureComInfoShipping: { strategy: 'role' as const, value: 'Link to https://store.shure.com/info/shipping', role: 'link', actionKind: 'link' as const },
    freeShipping: { strategy: 'role' as const, value: 'Free Shipping', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToHttpsStoreShureComInfoShippingLink: { strategy: 'role' as const, value: 'Link to https://store.shure.com/info/shipping', role: 'link', actionKind: 'link' as const },
    linkToHttpsStoreShureComInfoReturns: { strategy: 'role' as const, value: 'Link to https://store.shure.com/info/returns', role: 'link', actionKind: 'link' as const },
    dayReturnPolicy: { strategy: 'role' as const, value: '30 Day Return Policy', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToHttpsStoreShureComInfoReturnsLink: { strategy: 'role' as const, value: 'Link to https://store.shure.com/info/returns', role: 'link', actionKind: 'link' as const },
    linkToEnInSupportLink: { strategy: 'role' as const, value: 'Link to /en-IN/support', role: 'link', actionKind: 'link' as const },
    expertTechSupport: { strategy: 'role' as const, value: 'Expert Tech Support', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInSupportLinkToEnInSupport: { strategy: 'role' as const, value: 'Link to /en-IN/support', role: 'link', actionKind: 'link' as const },
    linkToEnInLink: { strategy: 'role' as const, value: 'Link to /en-IN', role: 'link', actionKind: 'link' as const },
    stayConnected: { strategy: 'role' as const, value: 'Stay Connected!', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInNewsletter: { strategy: 'role' as const, value: 'Link to /en-IN/newsletter', role: 'link', actionKind: 'link' as const },
    productsButton: { strategy: 'role' as const, value: 'Products', role: 'button', actionKind: 'button' as const },
    linkToEnInProductsMicrophonesLink: { strategy: 'role' as const, value: 'Link to /en-IN/products/microphones', role: 'link', actionKind: 'link' as const },
    linkToEnInProductsWirelessSystemsLink: { strategy: 'role' as const, value: 'Link to /en-IN/products/wireless-systems', role: 'link', actionKind: 'link' as const },
    linkToEnInProductsVideoConferencingLink: { strategy: 'role' as const, value: 'Link to /en-IN/products/video-conferencing', role: 'link', actionKind: 'link' as const },
    linkToEnInProductsHeadphonesLink: { strategy: 'role' as const, value: 'Link to /en-IN/products/headphones', role: 'link', actionKind: 'link' as const },
    linkToEnInProductsEarphonesLink: { strategy: 'role' as const, value: 'Link to /en-IN/products/earphones', role: 'link', actionKind: 'link' as const },
    linkToEnInProductsInEarMonitoringLink: { strategy: 'role' as const, value: 'Link to /en-IN/products/in-ear-monitoring', role: 'link', actionKind: 'link' as const },
    linkToEnInProductsMixersLink: { strategy: 'role' as const, value: 'Link to /en-IN/products/mixers', role: 'link', actionKind: 'link' as const },
    linkToEnInProductsAccessoriesLink: { strategy: 'role' as const, value: 'Link to /en-IN/products/accessories', role: 'link', actionKind: 'link' as const },
    linkToEnInProductsSoftwareLink: { strategy: 'role' as const, value: 'Link to /en-IN/products/software', role: 'link', actionKind: 'link' as const },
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
    linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLink: { strategy: 'role' as const, value: 'Link to https://service.shure.com/s/contact-us?language=en_US&region=en-US', role: 'link', actionKind: 'link' as const },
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

  async clickLogo(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.logo));
  }

  async expectLogoVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.logo), timeoutMs, soft);
  }

  async clickCookiebotByUsercentrics(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.cookiebotByUsercentrics));
  }

  async expectCookiebotByUsercentricsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.cookiebotByUsercentrics), timeoutMs, soft);
  }

  async clickConsent(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.consent));
  }

  async expectConsentVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.consent), timeoutMs, soft);
  }

  async clickDetails(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.details));
  }

  async expectDetailsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.details), timeoutMs, soft);
  }

  async clickAbout(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.about));
  }

  async expectAboutVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.about), timeoutMs, soft);
  }

  async getInnerTextCybotCookiebotDialogBodyContentTitle(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.cybotCookiebotDialogBodyContentTitle));
  }

  async expectCybotCookiebotDialogBodyContentTitleVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.cybotCookiebotDialogBodyContentTitle), timeoutMs, soft);
  }

  async clickPrivacyPolicy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.privacyPolicy));
  }

  async expectPrivacyPolicyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.privacyPolicy), timeoutMs, soft);
  }

  async clickContinueWithoutAccepting(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.continueWithoutAccepting));
  }

  async doubleClickContinueWithoutAccepting(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.continueWithoutAccepting));
  }

  async expectContinueWithoutAcceptingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.continueWithoutAccepting), timeoutMs, soft);
  }

  async clickCookieSettings(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.cookieSettings));
  }

  async doubleClickCookieSettings(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.cookieSettings));
  }

  async expectCookieSettingsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.cookieSettings), timeoutMs, soft);
  }

  async clickAccept(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.accept));
  }

  async doubleClickAccept(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.accept));
  }

  async expectAcceptVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.accept), timeoutMs, soft);
  }

  async clickSkipToContent(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.skipToContent));
  }

  async doubleClickSkipToContent(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.skipToContent));
  }

  async expectSkipToContentVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.skipToContent), timeoutMs, soft);
  }

  async clickIndia(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.india));
  }

  async doubleClickIndia(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.india));
  }

  async expectIndiaVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.india), timeoutMs, soft);
  }

  async clickLinkToEnInPartnerLocator(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInPartnerLocator));
  }

  async expectLinkToEnInPartnerLocatorVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInPartnerLocator), timeoutMs, soft);
  }

  async clickLinkToHttpsCloudShureCom(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsCloudShureCom));
  }

  async expectLinkToHttpsCloudShureComVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToHttpsCloudShureCom), timeoutMs, soft);
  }

  async clickLinkToEnIn(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnIn));
  }

  async expectLinkToEnInVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnIn), timeoutMs, soft);
  }

  async clickProducts(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.products));
  }

  async doubleClickProducts(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.products));
  }

  async expectProductsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.products), timeoutMs, soft);
  }

  async clickDiscover(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.discover));
  }

  async doubleClickDiscover(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.discover));
  }

  async expectDiscoverVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.discover), timeoutMs, soft);
  }

  async clickSupport(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.support));
  }

  async doubleClickSupport(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.support));
  }

  async expectSupportVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.support), timeoutMs, soft);
  }

  async fillSearch(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, HomePage.L.search), value);
  }

  async clearSearch(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, HomePage.L.search));
  }

  async getSearchValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.search));
  }

  async expectSearchVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.search), timeoutMs, soft);
  }

  async clickSearchIcon(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.searchIcon));
  }

  async expectSearchIconVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.searchIcon), timeoutMs, soft);
  }

  /** "MXA320-web_hero.webp" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). No distinguishing context was found between occurrences — check the page manually to know which is which. */
  async clickMXA320WebHeroWebp(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...HomePage.L.mXA320WebHeroWebp, index }), undefined, index !== undefined);
  }

  async expectMXA320WebHeroWebpVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...HomePage.L.mXA320WebHeroWebp, index }), timeoutMs, soft, index !== undefined);
  }

  async getInnerTextTurnTheTable(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.turnTheTable));
  }

  async expectTurnTheTableVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.turnTheTable), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMicrophonesMxa320(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa320));
  }

  async expectLinkToEnInProductsMicrophonesMxa320Visible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa320), timeoutMs, soft);
  }

  /** "web_hero_imx_room_kits_zoom.webp" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). No distinguishing context was found between occurrences — check the page manually to know which is which. */
  async clickWebHeroImxRoomKitsZoomWebp(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...HomePage.L.webHeroImxRoomKitsZoomWebp, index }), undefined, index !== undefined);
  }

  async expectWebHeroImxRoomKitsZoomWebpVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...HomePage.L.webHeroImxRoomKitsZoomWebp, index }), timeoutMs, soft, index !== undefined);
  }

  async getInnerTextReadyToGoMeeting(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.readyToGoMeeting));
  }

  async expectReadyToGoMeetingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.readyToGoMeeting), timeoutMs, soft);
  }

  async clickLinkToEnInProductsVideoConferencingImxrk(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxrk));
  }

  async expectLinkToEnInProductsVideoConferencingImxrkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxrk), timeoutMs, soft);
  }

  /** "web_hero_imxbpk.jpeg" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). No distinguishing context was found between occurrences — check the page manually to know which is which. */
  async clickWebHeroImxbpkJpeg(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...HomePage.L.webHeroImxbpkJpeg, index }), undefined, index !== undefined);
  }

  async expectWebHeroImxbpkJpegVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...HomePage.L.webHeroImxbpkJpeg, index }), timeoutMs, soft, index !== undefined);
  }

  async getInnerTextTheBarThatRemoves(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.theBarThatRemoves));
  }

  async expectTheBarThatRemovesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.theBarThatRemoves), timeoutMs, soft);
  }

  async clickLinkToEnInProductsVideoConferencingImxbpk(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxbpk));
  }

  async expectLinkToEnInProductsVideoConferencingImxbpkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxbpk), timeoutMs, soft);
  }

  async getInnerTextMV360GoBeyondStereo(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.mV360GoBeyondStereo));
  }

  async expectMV360GoBeyondStereoVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.mV360GoBeyondStereo), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMicrophonesMv360GoBeyondStereo(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMv360GoBeyondStereo));
  }

  async expectLinkToEnInProductsMicrophonesMv360GoBeyondStereoVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMv360GoBeyondStereo), timeoutMs, soft);
  }

  async getInnerTextAiEnabledAudioCapture(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.aiEnabledAudioCapture));
  }

  async expectAiEnabledAudioCaptureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.aiEnabledAudioCapture), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMicrophonesMxa925(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa925));
  }

  async expectLinkToEnInProductsMicrophonesMxa925Visible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa925), timeoutMs, soft);
  }

  async clickNexadyneFamilyWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.nexadyneFamilyWebp));
  }

  async expectNexadyneFamilyWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.nexadyneFamilyWebp), timeoutMs, soft);
  }

  async getInnerTextGiveGuitarsAndDrums(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.giveGuitarsAndDrums));
  }

  async expectGiveGuitarsAndDrumsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.giveGuitarsAndDrums), timeoutMs, soft);
  }

  async clickLinkToEnInAudioProfessionalsNexadyne(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInAudioProfessionalsNexadyne));
  }

  async expectLinkToEnInAudioProfessionalsNexadyneVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInAudioProfessionalsNexadyne), timeoutMs, soft);
  }

  async getInnerTextTurnTheTable2(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.turnTheTable2));
  }

  async expectTurnTheTable2Visible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.turnTheTable2), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMicrophonesMxa320Link(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa320Link));
  }

  async expectLinkToEnInProductsMicrophonesMxa320LinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa320Link), timeoutMs, soft);
  }

  async getInnerTextReadyToGoMeeting2(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.readyToGoMeeting2));
  }

  async expectReadyToGoMeeting2Visible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.readyToGoMeeting2), timeoutMs, soft);
  }

  async clickLinkToEnInProductsVideoConferencingImxrkLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxrkLink));
  }

  async expectLinkToEnInProductsVideoConferencingImxrkLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxrkLink), timeoutMs, soft);
  }

  async getInnerTextTheBarThatRemoves2(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.theBarThatRemoves2));
  }

  async expectTheBarThatRemoves2Visible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.theBarThatRemoves2), timeoutMs, soft);
  }

  async clickLinkToEnInProductsVideoConferencingImxbpkLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxbpkLink));
  }

  async expectLinkToEnInProductsVideoConferencingImxbpkLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxbpkLink), timeoutMs, soft);
  }

  async getInnerTextMV360(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.mV360));
  }

  async expectMV360Visible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.mV360), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMicrophonesMv360(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMv360));
  }

  async expectLinkToEnInProductsMicrophonesMv360Visible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMv360), timeoutMs, soft);
  }

  async clickPauseAutoplay(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.pauseAutoplay));
  }

  async doubleClickPauseAutoplay(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.pauseAutoplay));
  }

  async expectPauseAutoplayVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.pauseAutoplay), timeoutMs, soft);
  }

  /** "Previous slide" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). No distinguishing context was found between occurrences — check the page manually to know which is which. */
  async clickPreviousSlide(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...HomePage.L.previousSlide, index }), undefined, index !== undefined);
  }

  async doubleClickPreviousSlide(index?: number): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, { ...HomePage.L.previousSlide, index }));
  }

  async expectPreviousSlideVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...HomePage.L.previousSlide, index }), timeoutMs, soft, index !== undefined);
  }

  /** "Next slide" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). No distinguishing context was found between occurrences — check the page manually to know which is which. */
  async clickNextSlide(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...HomePage.L.nextSlide, index }), undefined, index !== undefined);
  }

  async doubleClickNextSlide(index?: number): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, { ...HomePage.L.nextSlide, index }));
  }

  async expectNextSlideVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...HomePage.L.nextSlide, index }), timeoutMs, soft, index !== undefined);
  }

  async clickLinkToEnInProductsVideoConferencing(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencing));
  }

  async expectLinkToEnInProductsVideoConferencingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencing), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMicrophones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophones));
  }

  async expectLinkToEnInProductsMicrophonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophones), timeoutMs, soft);
  }

  async clickLinkToEnInProductsWirelessSystems(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsWirelessSystems));
  }

  async expectLinkToEnInProductsWirelessSystemsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInProductsWirelessSystems), timeoutMs, soft);
  }

  async clickLinkToEnInProductsEarphones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsEarphones));
  }

  async expectLinkToEnInProductsEarphonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInProductsEarphones), timeoutMs, soft);
  }

  async clickLinkToEnInProductsHeadphones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsHeadphones));
  }

  async expectLinkToEnInProductsHeadphonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInProductsHeadphones), timeoutMs, soft);
  }

  async clickLinkToEnInProductsInEarMonitoring(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsInEarMonitoring));
  }

  async expectLinkToEnInProductsInEarMonitoringVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInProductsInEarMonitoring), timeoutMs, soft);
  }

  async clickLinkToEnInProductsSoftware(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsSoftware));
  }

  async expectLinkToEnInProductsSoftwareVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInProductsSoftware), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMixers(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMixers));
  }

  async expectLinkToEnInProductsMixersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMixers), timeoutMs, soft);
  }

  async clickLinkToEnInProductsBundles(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsBundles));
  }

  async expectLinkToEnInProductsBundlesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInProductsBundles), timeoutMs, soft);
  }

  async clickLinkToEnInProductsLoudspeakers(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsLoudspeakers));
  }

  async expectLinkToEnInProductsLoudspeakersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInProductsLoudspeakers), timeoutMs, soft);
  }

  async clickLinkToEnInProductsAccessories(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsAccessories));
  }

  async expectLinkToEnInProductsAccessoriesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInProductsAccessories), timeoutMs, soft);
  }

  async getInnerTextFeaturedProducts(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.featuredProducts));
  }

  async expectFeaturedProductsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.featuredProducts), timeoutMs, soft);
  }

  async clickNewProducts(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.newProducts));
  }

  async doubleClickNewProducts(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.newProducts));
  }

  async expectNewProductsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.newProducts), timeoutMs, soft);
  }

  async clickBestSellers(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.bestSellers));
  }

  async doubleClickBestSellers(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.bestSellers));
  }

  async expectBestSellersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.bestSellers), timeoutMs, soft);
  }

  async clickIntelliMixBarProKit(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.intelliMixBarProKit));
  }

  async expectIntelliMixBarProKitVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.intelliMixBarProKit), timeoutMs, soft);
  }

  async clickNewMV6Gen2(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.newMV6Gen2));
  }

  async expectNewMV6Gen2Visible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.newMV6Gen2), timeoutMs, soft);
  }

  async clickNewMV360SpatialAudio(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.newMV360SpatialAudio));
  }

  async expectNewMV360SpatialAudioVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.newMV360SpatialAudio), timeoutMs, soft);
  }

  async clickNewMV88UsbCStereo(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.newMV88UsbCStereo));
  }

  async expectNewMV88UsbCStereoVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.newMV88UsbCStereo), timeoutMs, soft);
  }

  async clickNewDCA901BroadcastMicrophone(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.newDCA901BroadcastMicrophone));
  }

  async expectNewDCA901BroadcastMicrophoneVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.newDCA901BroadcastMicrophone), timeoutMs, soft);
  }

  async clickNewSlxDWirelessMicrophone(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.newSlxDWirelessMicrophone));
  }

  async expectNewSlxDWirelessMicrophoneVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.newSlxDWirelessMicrophone), timeoutMs, soft);
  }

  async clickNewKSM32CCardioidCondenser(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.newKSM32CCardioidCondenser));
  }

  async expectNewKSM32CCardioidCondenserVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.newKSM32CCardioidCondenser), timeoutMs, soft);
  }

  async clickNewKSM40CLargeDiaphragm(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.newKSM40CLargeDiaphragm));
  }

  async expectNewKSM40CLargeDiaphragmVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.newKSM40CLargeDiaphragm), timeoutMs, soft);
  }

  async clickPreviousSlideButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.previousSlideButton));
  }

  async doubleClickPreviousSlideButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.previousSlideButton));
  }

  async expectPreviousSlideButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.previousSlideButton), timeoutMs, soft);
  }

  async clickNextSlideButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.nextSlideButton));
  }

  async doubleClickNextSlideButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.nextSlideButton));
  }

  async expectNextSlideButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.nextSlideButton), timeoutMs, soft);
  }

  async getInnerTextShureInsights(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.shureInsights));
  }

  async expectShureInsightsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.shureInsights), timeoutMs, soft);
  }

  async clickProAudio(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.proAudio));
  }

  async doubleClickProAudio(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.proAudio));
  }

  async expectProAudioVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.proAudio), timeoutMs, soft);
  }

  async clickConferencingMeetings(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.conferencingMeetings));
  }

  async doubleClickConferencingMeetings(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.conferencingMeetings));
  }

  async expectConferencingMeetingsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.conferencingMeetings), timeoutMs, soft);
  }

  async clickContentCreators(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.contentCreators));
  }

  async doubleClickContentCreators(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.contentCreators));
  }

  async expectContentCreatorsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.contentCreators), timeoutMs, soft);
  }

  async clickLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillaz(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillaz));
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillaz), timeoutMs, soft);
  }

  async clickGorillazTheMountainTour(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.gorillazTheMountainTour));
  }

  async expectGorillazTheMountainTourVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.gorillazTheMountainTour), timeoutMs, soft);
  }

  async getInnerTextShureAxientDigitalPsm(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.shureAxientDigitalPsm));
  }

  async expectShureAxientDigitalPsmVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.shureAxientDigitalPsm), timeoutMs, soft);
  }

  async clickLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLink));
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLink), timeoutMs, soft);
  }

  /** "Link to /en-IN/insights/behind-the-broadcast-how-avixa-tv-scaled-wireless-audio" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: Behind The Broadcast: How AVIXA TV Scaled Wireless Audio | Behind The Broadcast: How AVIXA TV Scaled Wireless Audio. */
  async clickLinkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvix(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...HomePage.L.linkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvix, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvixVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...HomePage.L.linkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvix, index }), timeoutMs, soft, index !== undefined);
  }

  async clickImage4Webp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.image4Webp));
  }

  async expectImage4WebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.image4Webp), timeoutMs, soft);
  }

  async getInnerTextBehindTheBroadcastHow(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.behindTheBroadcastHow));
  }

  async expectBehindTheBroadcastHowVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.behindTheBroadcastHow), timeoutMs, soft);
  }

  /** "Link to /en-IN/insights/axient-digital-ad-vs-adx-series" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: Axient Digital AD vs. ADX Series: What’s the Difference? | Axient Digital AD vs. ADX Series: What’s the Difference?. */
  async clickLinkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeri(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...HomePage.L.linkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeri, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeriVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...HomePage.L.linkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeri, index }), timeoutMs, soft, index !== undefined);
  }

  async clickAxientDigitalBlogHeaderJpeg(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.axientDigitalBlogHeaderJpeg));
  }

  async expectAxientDigitalBlogHeaderJpegVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.axientDigitalBlogHeaderJpeg), timeoutMs, soft);
  }

  async getInnerTextAxientDigitalAdVs(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.axientDigitalAdVs));
  }

  async expectAxientDigitalAdVsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.axientDigitalAdVs), timeoutMs, soft);
  }

  /** "Link to /en-IN/insights/hear-what-the-meters-cant-tell-you-with-wavetool" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: Hear What the Meters Can’t Tell You with WAVETOOL | Hear What the Meters Can’t Tell You with WAVETOOL. */
  async clickLinkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTel(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...HomePage.L.linkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTel, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTelVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...HomePage.L.linkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTel, index }), timeoutMs, soft, index !== undefined);
  }

  async clickWavetool4TheaterA2IPadStageHorizontalJpeg(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.wavetool4TheaterA2IPadStageHorizontalJpeg));
  }

  async expectWavetool4TheaterA2IPadStageHorizontalJpegVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.wavetool4TheaterA2IPadStageHorizontalJpeg), timeoutMs, soft);
  }

  async getInnerTextHearWhatTheMeters(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.hearWhatTheMeters));
  }

  async expectHearWhatTheMetersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.hearWhatTheMeters), timeoutMs, soft);
  }

  /** "Link to /en-IN/insights/wavetool3-vs-wavetool4-whats-new-and-why-it-matters" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: WAVETOOL 3 vs. WAVETOOL 4: What’s New and Why It Matters | WAVETOOL 3 vs. WAVETOOL 4: What’s New and Why It Matters. */
  async clickLinkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4Wha(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...HomePage.L.linkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4Wha, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4WhaVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...HomePage.L.linkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4Wha, index }), timeoutMs, soft, index !== undefined);
  }

  async clickWavetool4TheaterA2DesktopOvershoulder01Jpeg(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.wavetool4TheaterA2DesktopOvershoulder01Jpeg));
  }

  async expectWavetool4TheaterA2DesktopOvershoulder01JpegVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.wavetool4TheaterA2DesktopOvershoulder01Jpeg), timeoutMs, soft);
  }

  async getInnerTextWavetool3VsWavetool(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.wavetool3VsWavetool));
  }

  async expectWavetool3VsWavetoolVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.wavetool3VsWavetool), timeoutMs, soft);
  }

  /** "Link to /en-IN/insights/action-isolator-is-changing-what-live-sports-broadcasts-sound-like" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: Action Isolator Is Changing What Live Sports Broadcasts Sound Like | Action Isolator Is Changing What Live Sports Broadcasts Sound Like. */
  async clickLinkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWh(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...HomePage.L.linkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWh, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWhVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...HomePage.L.linkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWh, index }), timeoutMs, soft, index !== undefined);
  }

  async clickActionIsolatorHockeyImageJpeg(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.actionIsolatorHockeyImageJpeg));
  }

  async expectActionIsolatorHockeyImageJpegVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.actionIsolatorHockeyImageJpeg), timeoutMs, soft);
  }

  async getInnerTextActionIsolatorIsChanging(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.actionIsolatorIsChanging));
  }

  async expectActionIsolatorIsChangingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.actionIsolatorIsChanging), timeoutMs, soft);
  }

  async clickLinkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplication(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplication));
  }

  async expectLinkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplication), timeoutMs, soft);
  }

  async clickAdpsmFirmwareMay2026Social1920x10802Jpeg(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.adpsmFirmwareMay2026Social1920x10802Jpeg));
  }

  async expectAdpsmFirmwareMay2026Social1920x10802JpegVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.adpsmFirmwareMay2026Social1920x10802Jpeg), timeoutMs, soft);
  }

  async getInnerTextAxientDigitalPsmTransmission(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.axientDigitalPsmTransmission));
  }

  async expectAxientDigitalPsmTransmissionVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.axientDigitalPsmTransmission), timeoutMs, soft);
  }

  async clickLinkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationLink));
  }

  async expectLinkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationLink), timeoutMs, soft);
  }

  /** "Link to /en-IN/insights/broadcast-buying-guide" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: Choosing the Best Broadcast Audio Solutions: A Comprehensive Guide | Choosing the Best Broadcast Audio Solutions: A Comprehensive Guide. */
  async clickLinkToEnInInsightsBroadcastBuyingGuideChoosingTheBestBroadcastAu(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...HomePage.L.linkToEnInInsightsBroadcastBuyingGuideChoosingTheBestBroadcastAu, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInInsightsBroadcastBuyingGuideChoosingTheBestBroadcastAuVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...HomePage.L.linkToEnInInsightsBroadcastBuyingGuideChoosingTheBestBroadcastAu, index }), timeoutMs, soft, index !== undefined);
  }

  async clickTvStudio18242DesatRgbHrJpeg(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.tvStudio18242DesatRgbHrJpeg));
  }

  async expectTvStudio18242DesatRgbHrJpegVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.tvStudio18242DesatRgbHrJpeg), timeoutMs, soft);
  }

  async getInnerTextChoosingTheBestBroadcast(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.choosingTheBestBroadcast));
  }

  async expectChoosingTheBestBroadcastVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.choosingTheBestBroadcast), timeoutMs, soft);
  }

  async clickLinkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreams(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreams));
  }

  async expectLinkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreams), timeoutMs, soft);
  }

  async clickDCA901HoWBlog1920x10801Jpeg(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.dCA901HoWBlog1920x10801Jpeg));
  }

  async expectDCA901HoWBlog1920x10801JpegVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.dCA901HoWBlog1920x10801Jpeg), timeoutMs, soft);
  }

  async getInnerTextHowLeadingChurchesAre(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.howLeadingChurchesAre));
  }

  async expectHowLeadingChurchesAreVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.howLeadingChurchesAre), timeoutMs, soft);
  }

  async clickLinkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsLink));
  }

  async expectLinkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsLink), timeoutMs, soft);
  }

  async clickPreviousSlidePreviousSlide(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.previousSlidePreviousSlide));
  }

  async doubleClickPreviousSlidePreviousSlide(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.previousSlidePreviousSlide));
  }

  async expectPreviousSlidePreviousSlideVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.previousSlidePreviousSlide), timeoutMs, soft);
  }

  async clickNextSlideNextSlide(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.nextSlideNextSlide));
  }

  async doubleClickNextSlideNextSlide(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.nextSlideNextSlide));
  }

  async expectNextSlideNextSlideVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.nextSlideNextSlide), timeoutMs, soft);
  }

  async getInnerTextCheckOutTheLatest(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.checkOutTheLatest));
  }

  async expectCheckOutTheLatestVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.checkOutTheLatest), timeoutMs, soft);
  }

  async clickLinkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwards(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwards));
  }

  async expectLinkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwards), timeoutMs, soft);
  }

  async clickGettyImages2304863318Webp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.gettyImages2304863318Webp));
  }

  async expectGettyImages2304863318WebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.gettyImages2304863318Webp), timeoutMs, soft);
  }

  async getInnerTextShureAxientDigitalPsm2(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.shureAxientDigitalPsm2));
  }

  async expectShureAxientDigitalPsm2Visible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.shureAxientDigitalPsm2), timeoutMs, soft);
  }

  async clickLinkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsLink));
  }

  async expectLinkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsLink), timeoutMs, soft);
  }

  /** "Link to /en-IN/newsroom/shure-axient-digital-powers-every-lead-vocalist-at-the-60th-cma-awards" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: Shure Axient® Digital Powers Every Lead Vocalist at the 60th CMA Awards | Shure Axient® Digital Powers Every Lead Vocalist at the 60th CMA Awards. */
  async clickLinkToEnInNewsroomShureAxientDigitalPowersEveryLeadVocalistAtThe60thCmaAwardsShureAxientDigitalPowersE(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...HomePage.L.linkToEnInNewsroomShureAxientDigitalPowersEveryLeadVocalistAtThe60thCmaAwardsShureAxientDigitalPowersE, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInNewsroomShureAxientDigitalPowersEveryLeadVocalistAtThe60thCmaAwardsShureAxientDigitalPowersEVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...HomePage.L.linkToEnInNewsroomShureAxientDigitalPowersEveryLeadVocalistAtThe60thCmaAwardsShureAxientDigitalPowersE, index }), timeoutMs, soft, index !== undefined);
  }

  async clickGettyImages2305798594Webp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.gettyImages2305798594Webp));
  }

  async expectGettyImages2305798594WebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.gettyImages2305798594Webp), timeoutMs, soft);
  }

  async getInnerTextShureAxientDigitalPowers(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.shureAxientDigitalPowers));
  }

  async expectShureAxientDigitalPowersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.shureAxientDigitalPowers), timeoutMs, soft);
  }

  async clickLinkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophones));
  }

  async expectLinkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophones), timeoutMs, soft);
  }

  async clickMV360MV360FamilyHeroForestWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.mV360MV360FamilyHeroForestWebp));
  }

  async expectMV360MV360FamilyHeroForestWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.mV360MV360FamilyHeroForestWebp), timeoutMs, soft);
  }

  async getInnerTextImmersiveSoundForEveryone(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.immersiveSoundForEveryone));
  }

  async expectImmersiveSoundForEveryoneVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.immersiveSoundForEveryone), timeoutMs, soft);
  }

  async clickLinkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesLink));
  }

  async expectLinkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesLink), timeoutMs, soft);
  }

  /** "Link to /en-IN/newsroom/shure-2026-holiday-gift-guide" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: SHURE'S 2026 HOLIDAY GIFT GUIDE: AUDIO GIFTS FOR EVERYONE ON YOUR LIST | SHURE'S 2026 HOLIDAY GIFT GUIDE: AUDIO GIFTS FOR EVERYONE ON YOUR LIST. */
  async clickLinkToEnInNewsroomShure2026HolidayGiftGuideShureS2026HolidayGiftGuid(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...HomePage.L.linkToEnInNewsroomShure2026HolidayGiftGuideShureS2026HolidayGiftGuid, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInNewsroomShure2026HolidayGiftGuideShureS2026HolidayGiftGuidVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...HomePage.L.linkToEnInNewsroomShure2026HolidayGiftGuideShureS2026HolidayGiftGuid, index }), timeoutMs, soft, index !== undefined);
  }

  async getInnerTextShureS2026HolidayGift(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.shureS2026HolidayGift));
  }

  async expectShureS2026HolidayGiftVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.shureS2026HolidayGift), timeoutMs, soft);
  }

  /** "Link to /en-IN/newsroom/shure-wireless-technology-delivers-the-sound-of-the-2026-mtv-video-music-awards" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: Shure Wireless Technology Delivers the Sound of the 2026 MTV Video Music Awards | Shure Wireless Technology Delivers the Sound of the 2026 MTV Video Music Awards. */
  async clickLinkToEnInNewsroomShureWirelessTechnologyDeliversTheSoundOfThe2026MtvVideoMusicAwardsShureWirelessTechnologyDeli(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...HomePage.L.linkToEnInNewsroomShureWirelessTechnologyDeliversTheSoundOfThe2026MtvVideoMusicAwardsShureWirelessTechnologyDeli, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInNewsroomShureWirelessTechnologyDeliversTheSoundOfThe2026MtvVideoMusicAwardsShureWirelessTechnologyDeliVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...HomePage.L.linkToEnInNewsroomShureWirelessTechnologyDeliversTheSoundOfThe2026MtvVideoMusicAwardsShureWirelessTechnologyDeli, index }), timeoutMs, soft, index !== undefined);
  }

  async clickGettyImages2296961024Webp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.gettyImages2296961024Webp));
  }

  async expectGettyImages2296961024WebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.gettyImages2296961024Webp), timeoutMs, soft);
  }

  async getInnerTextShureWirelessTechnologyDelivers(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.shureWirelessTechnologyDelivers));
  }

  async expectShureWirelessTechnologyDeliversVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.shureWirelessTechnologyDelivers), timeoutMs, soft);
  }

  async clickLinkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionals(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionals));
  }

  async expectLinkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionals), timeoutMs, soft);
  }

  async getInnerTextCelebratingWomenInTechnology(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.celebratingWomenInTechnology));
  }

  async expectCelebratingWomenInTechnologyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.celebratingWomenInTechnology), timeoutMs, soft);
  }

  async clickLinkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsLink));
  }

  async expectLinkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsLink), timeoutMs, soft);
  }

  async clickLinkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscape(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscape));
  }

  async expectLinkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscape), timeoutMs, soft);
  }

  async clickImxbpkBLargeRoom5Jpeg(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.imxbpkBLargeRoom5Jpeg));
  }

  async expectImxbpkBLargeRoom5JpegVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.imxbpkBLargeRoom5Jpeg), timeoutMs, soft);
  }

  async getInnerTextShureNamedALeader(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.shureNamedALeader));
  }

  async expectShureNamedALeaderVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.shureNamedALeader), timeoutMs, soft);
  }

  async clickLinkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeLink));
  }

  async expectLinkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeLink), timeoutMs, soft);
  }

  async clickLinkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdate(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdate));
  }

  async expectLinkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdate), timeoutMs, soft);
  }

  async clickAxientDigitalBlogHeader1Webp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.axientDigitalBlogHeader1Webp));
  }

  async expectAxientDigitalBlogHeader1WebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.axientDigitalBlogHeader1Webp), timeoutMs, soft);
  }

  async getInnerTextShureSimplifiesLargeScaleWireless(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.shureSimplifiesLargeScaleWireless));
  }

  async expectShureSimplifiesLargeScaleWirelessVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.shureSimplifiesLargeScaleWireless), timeoutMs, soft);
  }

  async clickLinkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateLink));
  }

  async expectLinkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateLink), timeoutMs, soft);
  }

  async clickLinkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophone(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophone));
  }

  async expectLinkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophone), timeoutMs, soft);
  }

  async clickMV6Gen2WhitePcControllerCloseOnProductJpeg(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.mV6Gen2WhitePcControllerCloseOnProductJpeg));
  }

  async expectMV6Gen2WhitePcControllerCloseOnProductJpegVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.mV6Gen2WhitePcControllerCloseOnProductJpeg), timeoutMs, soft);
  }

  async getInnerTextShureIntroducesNextGeneration(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.shureIntroducesNextGeneration));
  }

  async expectShureIntroducesNextGenerationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.shureIntroducesNextGeneration), timeoutMs, soft);
  }

  async clickLinkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneLink));
  }

  async expectLinkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneLink), timeoutMs, soft);
  }

  async getInnerTextNeedAdditionalAssistance(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.needAdditionalAssistance));
  }

  async expectNeedAdditionalAssistanceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.needAdditionalAssistance), timeoutMs, soft);
  }

  async clickLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs, soft);
  }

  async getInnerTextGetSupportForProducts(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.getSupportForProducts));
  }

  async expectGetSupportForProductsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.getSupportForProducts), timeoutMs, soft);
  }

  /** "Link to /en-IN/support" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). No distinguishing context was found between occurrences — check the page manually to know which is which. */
  async clickLinkToEnInSupport(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...HomePage.L.linkToEnInSupport, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInSupportVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...HomePage.L.linkToEnInSupport, index }), timeoutMs, soft, index !== undefined);
  }

  async getInnerTextWhyBuyShure(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.whyBuyShure));
  }

  async expectWhyBuyShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.whyBuyShure), timeoutMs, soft);
  }

  async clickLinkToHttpsStoreShureComInfoShipping(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoShipping));
  }

  async expectLinkToHttpsStoreShureComInfoShippingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoShipping), timeoutMs, soft);
  }

  async getInnerTextFreeShipping(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.freeShipping));
  }

  async expectFreeShippingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.freeShipping), timeoutMs, soft);
  }

  async clickLinkToHttpsStoreShureComInfoShippingLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoShippingLink));
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoShippingLink), timeoutMs, soft);
  }

  async clickLinkToHttpsStoreShureComInfoReturns(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoReturns));
  }

  async expectLinkToHttpsStoreShureComInfoReturnsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoReturns), timeoutMs, soft);
  }

  async getInnerTextDayReturnPolicy(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.dayReturnPolicy));
  }

  async expectDayReturnPolicyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.dayReturnPolicy), timeoutMs, soft);
  }

  async clickLinkToHttpsStoreShureComInfoReturnsLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoReturnsLink));
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoReturnsLink), timeoutMs, soft);
  }

  async clickLinkToEnInSupportLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInSupportLink));
  }

  async expectLinkToEnInSupportLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInSupportLink), timeoutMs, soft);
  }

  async getInnerTextExpertTechSupport(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.expertTechSupport));
  }

  async expectExpertTechSupportVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.expertTechSupport), timeoutMs, soft);
  }

  async clickLinkToEnInSupportLinkToEnInSupport(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInSupportLinkToEnInSupport));
  }

  async expectLinkToEnInSupportLinkToEnInSupportVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs, soft);
  }

  async clickLinkToEnInLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInLink));
  }

  async expectLinkToEnInLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInLink), timeoutMs, soft);
  }

  async getInnerTextStayConnected(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.stayConnected));
  }

  async expectStayConnectedVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.stayConnected), timeoutMs, soft);
  }

  async clickLinkToEnInNewsletter(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsletter));
  }

  async expectLinkToEnInNewsletterVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInNewsletter), timeoutMs, soft);
  }

  async clickProductsButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.productsButton));
  }

  async doubleClickProductsButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.productsButton));
  }

  async expectProductsButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.productsButton), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMicrophonesLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesLink));
  }

  async expectLinkToEnInProductsMicrophonesLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesLink), timeoutMs, soft);
  }

  async clickLinkToEnInProductsWirelessSystemsLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsWirelessSystemsLink));
  }

  async expectLinkToEnInProductsWirelessSystemsLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInProductsWirelessSystemsLink), timeoutMs, soft);
  }

  async clickLinkToEnInProductsVideoConferencingLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingLink));
  }

  async expectLinkToEnInProductsVideoConferencingLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingLink), timeoutMs, soft);
  }

  async clickLinkToEnInProductsHeadphonesLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsHeadphonesLink));
  }

  async expectLinkToEnInProductsHeadphonesLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInProductsHeadphonesLink), timeoutMs, soft);
  }

  async clickLinkToEnInProductsEarphonesLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsEarphonesLink));
  }

  async expectLinkToEnInProductsEarphonesLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInProductsEarphonesLink), timeoutMs, soft);
  }

  async clickLinkToEnInProductsInEarMonitoringLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsInEarMonitoringLink));
  }

  async expectLinkToEnInProductsInEarMonitoringLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInProductsInEarMonitoringLink), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMixersLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMixersLink));
  }

  async expectLinkToEnInProductsMixersLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMixersLink), timeoutMs, soft);
  }

  async clickLinkToEnInProductsAccessoriesLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsAccessoriesLink));
  }

  async expectLinkToEnInProductsAccessoriesLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInProductsAccessoriesLink), timeoutMs, soft);
  }

  async clickLinkToEnInProductsSoftwareLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsSoftwareLink));
  }

  async expectLinkToEnInProductsSoftwareLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInProductsSoftwareLink), timeoutMs, soft);
  }

  async clickLinkToEnInProducts(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProducts));
  }

  async expectLinkToEnInProductsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInProducts), timeoutMs, soft);
  }

  async clickAboutShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.aboutShure));
  }

  async doubleClickAboutShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.aboutShure));
  }

  async expectAboutShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.aboutShure), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUs(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInAboutUs));
  }

  async expectLinkToEnInAboutUsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInAboutUs), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsHistory(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInAboutUsHistory));
  }

  async expectLinkToEnInAboutUsHistoryVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInAboutUsHistory), timeoutMs, soft);
  }

  async clickLinkToEnInCareers(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInCareers));
  }

  async expectLinkToEnInCareersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInCareers), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsTheMixMatters(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInAboutUsTheMixMatters));
  }

  async expectLinkToEnInAboutUsTheMixMattersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInAboutUsTheMixMatters), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsSustainability(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInAboutUsSustainability));
  }

  async expectLinkToEnInAboutUsSustainabilityVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInAboutUsSustainability), timeoutMs, soft);
  }

  async clickLinkToEnInPartners(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInPartners));
  }

  async expectLinkToEnInPartnersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInPartners), timeoutMs, soft);
  }

  async clickChangeCookiePreferences(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.changeCookiePreferences));
  }

  async expectChangeCookiePreferencesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.changeCookiePreferences), timeoutMs, soft);
  }

  async clickLinkToEnInLegalCandidatePrivacyPolicy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs, soft);
  }

  async clickInsightsEvents(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.insightsEvents));
  }

  async doubleClickInsightsEvents(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.insightsEvents));
  }

  async expectInsightsEventsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.insightsEvents), timeoutMs, soft);
  }

  async clickLinkToEnInInsights(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsights));
  }

  async expectLinkToEnInInsightsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInInsights), timeoutMs, soft);
  }

  async clickLinkToEnInNewsroom(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroom));
  }

  async expectLinkToEnInNewsroomVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroom), timeoutMs, soft);
  }

  async clickLinkToEnInEvents(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInEvents));
  }

  async expectLinkToEnInEventsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInEvents), timeoutMs, soft);
  }

  async clickLinkToEnInLivestream(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInLivestream));
  }

  async expectLinkToEnInLivestreamVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInLivestream), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsSpectrum(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInAboutUsSpectrum));
  }

  async expectLinkToEnInAboutUsSpectrumVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInAboutUsSpectrum), timeoutMs, soft);
  }

  async clickSupportButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.supportButton));
  }

  async doubleClickSupportButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.supportButton));
  }

  async expectSupportButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.supportButton), timeoutMs, soft);
  }

  async clickLinkToEnInSupportServiceRepair(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInSupportServiceRepair));
  }

  async expectLinkToEnInSupportServiceRepairVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInSupportServiceRepair), timeoutMs, soft);
  }

  async clickLinkToEnInSearch(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInSearch));
  }

  async expectLinkToEnInSearchVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInSearch), timeoutMs, soft);
  }

  async clickLinkToEnInSupportTools(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInSupportTools));
  }

  async expectLinkToEnInSupportToolsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInSupportTools), timeoutMs, soft);
  }

  async clickLinkToEnInShureAcademy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInShureAcademy));
  }

  async expectLinkToEnInShureAcademyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInShureAcademy), timeoutMs, soft);
  }

  async clickLinkToEnInSupportDownloadsSoftwareFirmwareArchive(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs, soft);
  }

  async clickLinkToEnInSupportWarranty(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInSupportWarranty));
  }

  async expectLinkToEnInSupportWarrantyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInSupportWarranty), timeoutMs, soft);
  }

  async clickLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsSecurity(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInAboutUsSecurity));
  }

  async expectLinkToEnInAboutUsSecurityVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInAboutUsSecurity), timeoutMs, soft);
  }

  async clickLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLink));
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLink), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwFacebookComShureinc(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async expectLinkToHttpsWwwFacebookComShureincVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs, soft);
  }

  async clickLinkToHttpsTwitterComShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsTwitterComShure));
  }

  async expectLinkToHttpsTwitterComShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToHttpsTwitterComShure), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwInstagramComShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsWwwInstagramComShure));
  }

  async expectLinkToHttpsWwwInstagramComShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToHttpsWwwInstagramComShure), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwLinkedinComCompanyShureIncorporated(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs, soft);
  }

  async clickLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwYoutubeComUserShureinc(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwTiktokComShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsWwwTiktokComShure));
  }

  async expectLinkToHttpsWwwTiktokComShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToHttpsWwwTiktokComShure), timeoutMs, soft);
  }

  async clickLinkToEnInLegalPrivacy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInLegalPrivacy));
  }

  async expectLinkToEnInLegalPrivacyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInLegalPrivacy), timeoutMs, soft);
  }

  async clickLinkToEnInLegalTermsAndConditionsOfWebsiteUse(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs, soft);
  }

  async clickLinkToEnInLegal(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInLegal));
  }

  async expectLinkToEnInLegalVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInLegal), timeoutMs, soft);
  }

  async clickLinkToEnInLegalImprint(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInLegalImprint));
  }

  async expectLinkToEnInLegalImprintVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.linkToEnInLegalImprint), timeoutMs, soft);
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
    await expectPageTitle(this.page, 'Shure: Microphones, Wireless microphones, in ear monitoring, earphones, headphones - Shure India', timeoutMs);
  }

  /** Repeats once per item in a repeating list/feed (2 occurrences captured) — pass itemText (any distinguishing text from the specific item/row/post) to target the right one. Example item text seen while recording: "IntelliMix™ Bar Pro Kit All-in-one Video Conference Bar Learn More", "NEW MV6 Gen 2 USB Gaming Microphone Learn More". */
  async clickProductColorButton(itemText: string): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...HomePage.L.productColorButton, scopeText: itemText }));
  }

  async doubleClickProductColorButton(itemText: string): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, { ...HomePage.L.productColorButton, scopeText: itemText }));
  }

  async expectProductColorButtonVisible(itemText: string, timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, { ...HomePage.L.productColorButton, scopeText: itemText }), timeoutMs, soft);
  }


  async doubleClickLogo(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.logo));
  }

  async longPressLogo(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.logo));
  }

  async expectLogoHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.logo), timeoutMs);
  }

  async expectLogoText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.logo), expected, timeoutMs);
  }

  async expectLogoContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.logo), substring, timeoutMs);
  }

  async expectLogoValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.logo), value, timeoutMs);
  }

  async expectLogoEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.logo), timeoutMs);
  }

  async expectLogoDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.logo), timeoutMs);
  }

  async expectLogoChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.logo), timeoutMs);
  }

  async expectLogoUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.logo), timeoutMs);
  }

  async expectLogoFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.logo), timeoutMs);
  }

  async expectLogoCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.logo), count, timeoutMs);
  }

  async scrollLogoIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.logo));
  }

  async doubleClickCookiebotByUsercentrics(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.cookiebotByUsercentrics));
  }

  async longPressCookiebotByUsercentrics(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.cookiebotByUsercentrics));
  }

  async expectCookiebotByUsercentricsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.cookiebotByUsercentrics), timeoutMs);
  }

  async expectCookiebotByUsercentricsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.cookiebotByUsercentrics), expected, timeoutMs);
  }

  async expectCookiebotByUsercentricsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.cookiebotByUsercentrics), substring, timeoutMs);
  }

  async expectCookiebotByUsercentricsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.cookiebotByUsercentrics), value, timeoutMs);
  }

  async expectCookiebotByUsercentricsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.cookiebotByUsercentrics), timeoutMs);
  }

  async expectCookiebotByUsercentricsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.cookiebotByUsercentrics), timeoutMs);
  }

  async expectCookiebotByUsercentricsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.cookiebotByUsercentrics), timeoutMs);
  }

  async expectCookiebotByUsercentricsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.cookiebotByUsercentrics), timeoutMs);
  }

  async expectCookiebotByUsercentricsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.cookiebotByUsercentrics), timeoutMs);
  }

  async expectCookiebotByUsercentricsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.cookiebotByUsercentrics), count, timeoutMs);
  }

  async scrollCookiebotByUsercentricsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.cookiebotByUsercentrics));
  }

  async doubleClickConsent(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.consent));
  }

  async longPressConsent(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.consent));
  }

  async expectConsentHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.consent), timeoutMs);
  }

  async expectConsentText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.consent), expected, timeoutMs);
  }

  async expectConsentContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.consent), substring, timeoutMs);
  }

  async expectConsentValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.consent), value, timeoutMs);
  }

  async expectConsentEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.consent), timeoutMs);
  }

  async expectConsentDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.consent), timeoutMs);
  }

  async expectConsentChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.consent), timeoutMs);
  }

  async expectConsentUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.consent), timeoutMs);
  }

  async expectConsentFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.consent), timeoutMs);
  }

  async expectConsentCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.consent), count, timeoutMs);
  }

  async scrollConsentIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.consent));
  }

  async doubleClickDetails(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.details));
  }

  async longPressDetails(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.details));
  }

  async expectDetailsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.details), timeoutMs);
  }

  async expectDetailsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.details), expected, timeoutMs);
  }

  async expectDetailsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.details), substring, timeoutMs);
  }

  async expectDetailsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.details), value, timeoutMs);
  }

  async expectDetailsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.details), timeoutMs);
  }

  async expectDetailsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.details), timeoutMs);
  }

  async expectDetailsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.details), timeoutMs);
  }

  async expectDetailsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.details), timeoutMs);
  }

  async expectDetailsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.details), timeoutMs);
  }

  async expectDetailsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.details), count, timeoutMs);
  }

  async scrollDetailsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.details));
  }

  async doubleClickAbout(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.about));
  }

  async longPressAbout(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.about));
  }

  async expectAboutHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.about), timeoutMs);
  }

  async expectAboutText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.about), expected, timeoutMs);
  }

  async expectAboutContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.about), substring, timeoutMs);
  }

  async expectAboutValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.about), value, timeoutMs);
  }

  async expectAboutEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.about), timeoutMs);
  }

  async expectAboutDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.about), timeoutMs);
  }

  async expectAboutChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.about), timeoutMs);
  }

  async expectAboutUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.about), timeoutMs);
  }

  async expectAboutFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.about), timeoutMs);
  }

  async expectAboutCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.about), count, timeoutMs);
  }

  async scrollAboutIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.about));
  }

  async clickCybotCookiebotDialogBodyContentTitle(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.cybotCookiebotDialogBodyContentTitle));
  }

  async doubleClickCybotCookiebotDialogBodyContentTitle(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.cybotCookiebotDialogBodyContentTitle));
  }

  async longPressCybotCookiebotDialogBodyContentTitle(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.cybotCookiebotDialogBodyContentTitle));
  }

  async expectCybotCookiebotDialogBodyContentTitleHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.cybotCookiebotDialogBodyContentTitle), timeoutMs);
  }

  async expectCybotCookiebotDialogBodyContentTitleText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.cybotCookiebotDialogBodyContentTitle), expected, timeoutMs);
  }

  async expectCybotCookiebotDialogBodyContentTitleContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.cybotCookiebotDialogBodyContentTitle), substring, timeoutMs);
  }

  async expectCybotCookiebotDialogBodyContentTitleValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.cybotCookiebotDialogBodyContentTitle), value, timeoutMs);
  }

  async expectCybotCookiebotDialogBodyContentTitleEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.cybotCookiebotDialogBodyContentTitle), timeoutMs);
  }

  async expectCybotCookiebotDialogBodyContentTitleDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.cybotCookiebotDialogBodyContentTitle), timeoutMs);
  }

  async expectCybotCookiebotDialogBodyContentTitleChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.cybotCookiebotDialogBodyContentTitle), timeoutMs);
  }

  async expectCybotCookiebotDialogBodyContentTitleUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.cybotCookiebotDialogBodyContentTitle), timeoutMs);
  }

  async expectCybotCookiebotDialogBodyContentTitleFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.cybotCookiebotDialogBodyContentTitle), timeoutMs);
  }

  async expectCybotCookiebotDialogBodyContentTitleCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.cybotCookiebotDialogBodyContentTitle), count, timeoutMs);
  }

  async scrollCybotCookiebotDialogBodyContentTitleIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.cybotCookiebotDialogBodyContentTitle));
  }

  async doubleClickPrivacyPolicy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.privacyPolicy));
  }

  async longPressPrivacyPolicy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.privacyPolicy));
  }

  async expectPrivacyPolicyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.privacyPolicy), timeoutMs);
  }

  async expectPrivacyPolicyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.privacyPolicy), expected, timeoutMs);
  }

  async expectPrivacyPolicyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.privacyPolicy), substring, timeoutMs);
  }

  async expectPrivacyPolicyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.privacyPolicy), value, timeoutMs);
  }

  async expectPrivacyPolicyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.privacyPolicy), timeoutMs);
  }

  async expectPrivacyPolicyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.privacyPolicy), timeoutMs);
  }

  async expectPrivacyPolicyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.privacyPolicy), timeoutMs);
  }

  async expectPrivacyPolicyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.privacyPolicy), timeoutMs);
  }

  async expectPrivacyPolicyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.privacyPolicy), timeoutMs);
  }

  async expectPrivacyPolicyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.privacyPolicy), count, timeoutMs);
  }

  async scrollPrivacyPolicyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.privacyPolicy));
  }

  async longPressContinueWithoutAccepting(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.continueWithoutAccepting));
  }

  async expectContinueWithoutAcceptingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.continueWithoutAccepting), timeoutMs);
  }

  async expectContinueWithoutAcceptingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.continueWithoutAccepting), expected, timeoutMs);
  }

  async expectContinueWithoutAcceptingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.continueWithoutAccepting), substring, timeoutMs);
  }

  async expectContinueWithoutAcceptingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.continueWithoutAccepting), value, timeoutMs);
  }

  async expectContinueWithoutAcceptingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.continueWithoutAccepting), timeoutMs);
  }

  async expectContinueWithoutAcceptingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.continueWithoutAccepting), timeoutMs);
  }

  async expectContinueWithoutAcceptingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.continueWithoutAccepting), timeoutMs);
  }

  async expectContinueWithoutAcceptingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.continueWithoutAccepting), timeoutMs);
  }

  async expectContinueWithoutAcceptingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.continueWithoutAccepting), timeoutMs);
  }

  async expectContinueWithoutAcceptingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.continueWithoutAccepting), count, timeoutMs);
  }

  async scrollContinueWithoutAcceptingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.continueWithoutAccepting));
  }

  async longPressCookieSettings(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.cookieSettings));
  }

  async expectCookieSettingsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.cookieSettings), timeoutMs);
  }

  async expectCookieSettingsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.cookieSettings), expected, timeoutMs);
  }

  async expectCookieSettingsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.cookieSettings), substring, timeoutMs);
  }

  async expectCookieSettingsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.cookieSettings), value, timeoutMs);
  }

  async expectCookieSettingsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.cookieSettings), timeoutMs);
  }

  async expectCookieSettingsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.cookieSettings), timeoutMs);
  }

  async expectCookieSettingsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.cookieSettings), timeoutMs);
  }

  async expectCookieSettingsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.cookieSettings), timeoutMs);
  }

  async expectCookieSettingsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.cookieSettings), timeoutMs);
  }

  async expectCookieSettingsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.cookieSettings), count, timeoutMs);
  }

  async scrollCookieSettingsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.cookieSettings));
  }

  async longPressAccept(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.accept));
  }

  async expectAcceptHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.accept), timeoutMs);
  }

  async expectAcceptText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.accept), expected, timeoutMs);
  }

  async expectAcceptContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.accept), substring, timeoutMs);
  }

  async expectAcceptValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.accept), value, timeoutMs);
  }

  async expectAcceptEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.accept), timeoutMs);
  }

  async expectAcceptDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.accept), timeoutMs);
  }

  async expectAcceptChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.accept), timeoutMs);
  }

  async expectAcceptUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.accept), timeoutMs);
  }

  async expectAcceptFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.accept), timeoutMs);
  }

  async expectAcceptCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.accept), count, timeoutMs);
  }

  async scrollAcceptIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.accept));
  }

  async longPressSkipToContent(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.skipToContent));
  }

  async expectSkipToContentHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.skipToContent), expected, timeoutMs);
  }

  async expectSkipToContentContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.skipToContent), substring, timeoutMs);
  }

  async expectSkipToContentValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.skipToContent), value, timeoutMs);
  }

  async expectSkipToContentEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.skipToContent), count, timeoutMs);
  }

  async scrollSkipToContentIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.skipToContent));
  }

  async longPressIndia(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.india));
  }

  async expectIndiaHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.india), timeoutMs);
  }

  async expectIndiaText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.india), expected, timeoutMs);
  }

  async expectIndiaContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.india), substring, timeoutMs);
  }

  async expectIndiaValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.india), value, timeoutMs);
  }

  async expectIndiaEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.india), timeoutMs);
  }

  async expectIndiaDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.india), timeoutMs);
  }

  async expectIndiaChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.india), timeoutMs);
  }

  async expectIndiaUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.india), timeoutMs);
  }

  async expectIndiaFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.india), timeoutMs);
  }

  async expectIndiaCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.india), count, timeoutMs);
  }

  async scrollIndiaIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.india));
  }

  async doubleClickLinkToEnInPartnerLocator(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInPartnerLocator));
  }

  async longPressLinkToEnInPartnerLocator(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInPartnerLocator));
  }

  async expectLinkToEnInPartnerLocatorHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInPartnerLocator), expected, timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInPartnerLocator), substring, timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInPartnerLocator), value, timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInPartnerLocator), count, timeoutMs);
  }

  async scrollLinkToEnInPartnerLocatorIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInPartnerLocator));
  }

  async doubleClickLinkToHttpsCloudShureCom(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsCloudShureCom));
  }

  async longPressLinkToHttpsCloudShureCom(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsCloudShureCom));
  }

  async expectLinkToHttpsCloudShureComHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToHttpsCloudShureCom), expected, timeoutMs);
  }

  async expectLinkToHttpsCloudShureComContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToHttpsCloudShureCom), substring, timeoutMs);
  }

  async expectLinkToHttpsCloudShureComValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToHttpsCloudShureCom), value, timeoutMs);
  }

  async expectLinkToHttpsCloudShureComEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToHttpsCloudShureCom), count, timeoutMs);
  }

  async scrollLinkToHttpsCloudShureComIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsCloudShureCom));
  }

  async doubleClickLinkToEnIn(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnIn));
  }

  async longPressLinkToEnIn(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnIn));
  }

  async expectLinkToEnInHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnIn), expected, timeoutMs);
  }

  async expectLinkToEnInContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnIn), substring, timeoutMs);
  }

  async expectLinkToEnInValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnIn), value, timeoutMs);
  }

  async expectLinkToEnInEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnIn), count, timeoutMs);
  }

  async scrollLinkToEnInIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnIn));
  }

  async longPressProducts(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.products));
  }

  async expectProductsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.products), timeoutMs);
  }

  async expectProductsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.products), expected, timeoutMs);
  }

  async expectProductsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.products), substring, timeoutMs);
  }

  async expectProductsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.products), value, timeoutMs);
  }

  async expectProductsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.products), timeoutMs);
  }

  async expectProductsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.products), timeoutMs);
  }

  async expectProductsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.products), timeoutMs);
  }

  async expectProductsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.products), timeoutMs);
  }

  async expectProductsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.products), timeoutMs);
  }

  async expectProductsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.products), count, timeoutMs);
  }

  async scrollProductsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.products));
  }

  async longPressDiscover(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.discover));
  }

  async expectDiscoverHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.discover), timeoutMs);
  }

  async expectDiscoverText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.discover), expected, timeoutMs);
  }

  async expectDiscoverContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.discover), substring, timeoutMs);
  }

  async expectDiscoverValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.discover), value, timeoutMs);
  }

  async expectDiscoverEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.discover), timeoutMs);
  }

  async expectDiscoverDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.discover), timeoutMs);
  }

  async expectDiscoverChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.discover), timeoutMs);
  }

  async expectDiscoverUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.discover), timeoutMs);
  }

  async expectDiscoverFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.discover), timeoutMs);
  }

  async expectDiscoverCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.discover), count, timeoutMs);
  }

  async scrollDiscoverIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.discover));
  }

  async longPressSupport(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.support));
  }

  async expectSupportHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.support), timeoutMs);
  }

  async expectSupportText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.support), expected, timeoutMs);
  }

  async expectSupportContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.support), substring, timeoutMs);
  }

  async expectSupportValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.support), value, timeoutMs);
  }

  async expectSupportEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.support), timeoutMs);
  }

  async expectSupportDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.support), timeoutMs);
  }

  async expectSupportChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.support), timeoutMs);
  }

  async expectSupportUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.support), timeoutMs);
  }

  async expectSupportFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.support), timeoutMs);
  }

  async expectSupportCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.support), count, timeoutMs);
  }

  async scrollSupportIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.support));
  }

  async typeTextSearch(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, HomePage.L.search), value);
  }

  async expectSearchHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.search), timeoutMs);
  }

  async expectSearchText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.search), expected, timeoutMs);
  }

  async expectSearchContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.search), substring, timeoutMs);
  }

  async expectSearchValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.search), value, timeoutMs);
  }

  async expectSearchEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.search), timeoutMs);
  }

  async expectSearchDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.search), timeoutMs);
  }

  async expectSearchChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.search), timeoutMs);
  }

  async expectSearchUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.search), timeoutMs);
  }

  async expectSearchFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.search), timeoutMs);
  }

  async expectSearchCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.search), count, timeoutMs);
  }

  async scrollSearchIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.search));
  }

  async doubleClickSearchIcon(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.searchIcon));
  }

  async longPressSearchIcon(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.searchIcon));
  }

  async expectSearchIconHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.searchIcon), expected, timeoutMs);
  }

  async expectSearchIconContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.searchIcon), substring, timeoutMs);
  }

  async expectSearchIconValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.searchIcon), value, timeoutMs);
  }

  async expectSearchIconEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.searchIcon), count, timeoutMs);
  }

  async scrollSearchIconIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.searchIcon));
  }

  async doubleClickMXA320WebHeroWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.mXA320WebHeroWebp));
  }

  async longPressMXA320WebHeroWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.mXA320WebHeroWebp));
  }

  async expectMXA320WebHeroWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.mXA320WebHeroWebp), timeoutMs);
  }

  async expectMXA320WebHeroWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.mXA320WebHeroWebp), expected, timeoutMs);
  }

  async expectMXA320WebHeroWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.mXA320WebHeroWebp), substring, timeoutMs);
  }

  async expectMXA320WebHeroWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.mXA320WebHeroWebp), value, timeoutMs);
  }

  async expectMXA320WebHeroWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.mXA320WebHeroWebp), timeoutMs);
  }

  async expectMXA320WebHeroWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.mXA320WebHeroWebp), timeoutMs);
  }

  async expectMXA320WebHeroWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.mXA320WebHeroWebp), timeoutMs);
  }

  async expectMXA320WebHeroWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.mXA320WebHeroWebp), timeoutMs);
  }

  async expectMXA320WebHeroWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.mXA320WebHeroWebp), timeoutMs);
  }

  async expectMXA320WebHeroWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.mXA320WebHeroWebp), count, timeoutMs);
  }

  async scrollMXA320WebHeroWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.mXA320WebHeroWebp));
  }

  async clickTurnTheTable(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.turnTheTable));
  }

  async doubleClickTurnTheTable(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.turnTheTable));
  }

  async longPressTurnTheTable(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.turnTheTable));
  }

  async expectTurnTheTableHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.turnTheTable), timeoutMs);
  }

  async expectTurnTheTableText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.turnTheTable), expected, timeoutMs);
  }

  async expectTurnTheTableContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.turnTheTable), substring, timeoutMs);
  }

  async expectTurnTheTableValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.turnTheTable), value, timeoutMs);
  }

  async expectTurnTheTableEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.turnTheTable), timeoutMs);
  }

  async expectTurnTheTableDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.turnTheTable), timeoutMs);
  }

  async expectTurnTheTableChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.turnTheTable), timeoutMs);
  }

  async expectTurnTheTableUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.turnTheTable), timeoutMs);
  }

  async expectTurnTheTableFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.turnTheTable), timeoutMs);
  }

  async expectTurnTheTableCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.turnTheTable), count, timeoutMs);
  }

  async scrollTurnTheTableIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.turnTheTable));
  }

  async doubleClickLinkToEnInProductsMicrophonesMxa320(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa320));
  }

  async longPressLinkToEnInProductsMicrophonesMxa320(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa320));
  }

  async expectLinkToEnInProductsMicrophonesMxa320Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa320), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMxa320Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa320), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMxa320ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa320), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMxa320Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa320), value, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMxa320Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa320), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMxa320Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa320), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMxa320Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa320), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMxa320Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa320), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMxa320Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa320), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMxa320Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa320), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMicrophonesMxa320IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa320));
  }

  async doubleClickWebHeroImxRoomKitsZoomWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.webHeroImxRoomKitsZoomWebp));
  }

  async longPressWebHeroImxRoomKitsZoomWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.webHeroImxRoomKitsZoomWebp));
  }

  async expectWebHeroImxRoomKitsZoomWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.webHeroImxRoomKitsZoomWebp), timeoutMs);
  }

  async expectWebHeroImxRoomKitsZoomWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.webHeroImxRoomKitsZoomWebp), expected, timeoutMs);
  }

  async expectWebHeroImxRoomKitsZoomWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.webHeroImxRoomKitsZoomWebp), substring, timeoutMs);
  }

  async expectWebHeroImxRoomKitsZoomWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.webHeroImxRoomKitsZoomWebp), value, timeoutMs);
  }

  async expectWebHeroImxRoomKitsZoomWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.webHeroImxRoomKitsZoomWebp), timeoutMs);
  }

  async expectWebHeroImxRoomKitsZoomWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.webHeroImxRoomKitsZoomWebp), timeoutMs);
  }

  async expectWebHeroImxRoomKitsZoomWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.webHeroImxRoomKitsZoomWebp), timeoutMs);
  }

  async expectWebHeroImxRoomKitsZoomWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.webHeroImxRoomKitsZoomWebp), timeoutMs);
  }

  async expectWebHeroImxRoomKitsZoomWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.webHeroImxRoomKitsZoomWebp), timeoutMs);
  }

  async expectWebHeroImxRoomKitsZoomWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.webHeroImxRoomKitsZoomWebp), count, timeoutMs);
  }

  async scrollWebHeroImxRoomKitsZoomWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.webHeroImxRoomKitsZoomWebp));
  }

  async clickReadyToGoMeeting(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.readyToGoMeeting));
  }

  async doubleClickReadyToGoMeeting(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.readyToGoMeeting));
  }

  async longPressReadyToGoMeeting(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.readyToGoMeeting));
  }

  async expectReadyToGoMeetingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.readyToGoMeeting), timeoutMs);
  }

  async expectReadyToGoMeetingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.readyToGoMeeting), expected, timeoutMs);
  }

  async expectReadyToGoMeetingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.readyToGoMeeting), substring, timeoutMs);
  }

  async expectReadyToGoMeetingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.readyToGoMeeting), value, timeoutMs);
  }

  async expectReadyToGoMeetingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.readyToGoMeeting), timeoutMs);
  }

  async expectReadyToGoMeetingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.readyToGoMeeting), timeoutMs);
  }

  async expectReadyToGoMeetingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.readyToGoMeeting), timeoutMs);
  }

  async expectReadyToGoMeetingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.readyToGoMeeting), timeoutMs);
  }

  async expectReadyToGoMeetingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.readyToGoMeeting), timeoutMs);
  }

  async expectReadyToGoMeetingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.readyToGoMeeting), count, timeoutMs);
  }

  async scrollReadyToGoMeetingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.readyToGoMeeting));
  }

  async doubleClickLinkToEnInProductsVideoConferencingImxrk(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxrk));
  }

  async longPressLinkToEnInProductsVideoConferencingImxrk(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxrk));
  }

  async expectLinkToEnInProductsVideoConferencingImxrkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxrk), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxrkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxrk), expected, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxrkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxrk), substring, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxrkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxrk), value, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxrkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxrk), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxrkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxrk), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxrkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxrk), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxrkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxrk), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxrkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxrk), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxrkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxrk), count, timeoutMs);
  }

  async scrollLinkToEnInProductsVideoConferencingImxrkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxrk));
  }

  async doubleClickWebHeroImxbpkJpeg(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.webHeroImxbpkJpeg));
  }

  async longPressWebHeroImxbpkJpeg(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.webHeroImxbpkJpeg));
  }

  async expectWebHeroImxbpkJpegHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.webHeroImxbpkJpeg), timeoutMs);
  }

  async expectWebHeroImxbpkJpegText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.webHeroImxbpkJpeg), expected, timeoutMs);
  }

  async expectWebHeroImxbpkJpegContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.webHeroImxbpkJpeg), substring, timeoutMs);
  }

  async expectWebHeroImxbpkJpegValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.webHeroImxbpkJpeg), value, timeoutMs);
  }

  async expectWebHeroImxbpkJpegEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.webHeroImxbpkJpeg), timeoutMs);
  }

  async expectWebHeroImxbpkJpegDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.webHeroImxbpkJpeg), timeoutMs);
  }

  async expectWebHeroImxbpkJpegChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.webHeroImxbpkJpeg), timeoutMs);
  }

  async expectWebHeroImxbpkJpegUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.webHeroImxbpkJpeg), timeoutMs);
  }

  async expectWebHeroImxbpkJpegFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.webHeroImxbpkJpeg), timeoutMs);
  }

  async expectWebHeroImxbpkJpegCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.webHeroImxbpkJpeg), count, timeoutMs);
  }

  async scrollWebHeroImxbpkJpegIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.webHeroImxbpkJpeg));
  }

  async clickTheBarThatRemoves(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.theBarThatRemoves));
  }

  async doubleClickTheBarThatRemoves(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.theBarThatRemoves));
  }

  async longPressTheBarThatRemoves(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.theBarThatRemoves));
  }

  async expectTheBarThatRemovesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.theBarThatRemoves), timeoutMs);
  }

  async expectTheBarThatRemovesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.theBarThatRemoves), expected, timeoutMs);
  }

  async expectTheBarThatRemovesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.theBarThatRemoves), substring, timeoutMs);
  }

  async expectTheBarThatRemovesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.theBarThatRemoves), value, timeoutMs);
  }

  async expectTheBarThatRemovesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.theBarThatRemoves), timeoutMs);
  }

  async expectTheBarThatRemovesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.theBarThatRemoves), timeoutMs);
  }

  async expectTheBarThatRemovesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.theBarThatRemoves), timeoutMs);
  }

  async expectTheBarThatRemovesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.theBarThatRemoves), timeoutMs);
  }

  async expectTheBarThatRemovesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.theBarThatRemoves), timeoutMs);
  }

  async expectTheBarThatRemovesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.theBarThatRemoves), count, timeoutMs);
  }

  async scrollTheBarThatRemovesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.theBarThatRemoves));
  }

  async doubleClickLinkToEnInProductsVideoConferencingImxbpk(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxbpk));
  }

  async longPressLinkToEnInProductsVideoConferencingImxbpk(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxbpk));
  }

  async expectLinkToEnInProductsVideoConferencingImxbpkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxbpk), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxbpkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxbpk), expected, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxbpkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxbpk), substring, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxbpkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxbpk), value, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxbpkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxbpk), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxbpkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxbpk), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxbpkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxbpk), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxbpkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxbpk), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxbpkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxbpk), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxbpkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxbpk), count, timeoutMs);
  }

  async scrollLinkToEnInProductsVideoConferencingImxbpkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxbpk));
  }

  async clickMV360GoBeyondStereo(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.mV360GoBeyondStereo));
  }

  async doubleClickMV360GoBeyondStereo(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.mV360GoBeyondStereo));
  }

  async longPressMV360GoBeyondStereo(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.mV360GoBeyondStereo));
  }

  async expectMV360GoBeyondStereoHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.mV360GoBeyondStereo), timeoutMs);
  }

  async expectMV360GoBeyondStereoText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.mV360GoBeyondStereo), expected, timeoutMs);
  }

  async expectMV360GoBeyondStereoContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.mV360GoBeyondStereo), substring, timeoutMs);
  }

  async expectMV360GoBeyondStereoValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.mV360GoBeyondStereo), value, timeoutMs);
  }

  async expectMV360GoBeyondStereoEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.mV360GoBeyondStereo), timeoutMs);
  }

  async expectMV360GoBeyondStereoDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.mV360GoBeyondStereo), timeoutMs);
  }

  async expectMV360GoBeyondStereoChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.mV360GoBeyondStereo), timeoutMs);
  }

  async expectMV360GoBeyondStereoUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.mV360GoBeyondStereo), timeoutMs);
  }

  async expectMV360GoBeyondStereoFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.mV360GoBeyondStereo), timeoutMs);
  }

  async expectMV360GoBeyondStereoCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.mV360GoBeyondStereo), count, timeoutMs);
  }

  async scrollMV360GoBeyondStereoIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.mV360GoBeyondStereo));
  }

  async doubleClickLinkToEnInProductsMicrophonesMv360GoBeyondStereo(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMv360GoBeyondStereo));
  }

  async longPressLinkToEnInProductsMicrophonesMv360GoBeyondStereo(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMv360GoBeyondStereo));
  }

  async expectLinkToEnInProductsMicrophonesMv360GoBeyondStereoHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMv360GoBeyondStereo), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv360GoBeyondStereoText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMv360GoBeyondStereo), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv360GoBeyondStereoContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMv360GoBeyondStereo), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv360GoBeyondStereoValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMv360GoBeyondStereo), value, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv360GoBeyondStereoEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMv360GoBeyondStereo), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv360GoBeyondStereoDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMv360GoBeyondStereo), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv360GoBeyondStereoChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMv360GoBeyondStereo), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv360GoBeyondStereoUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMv360GoBeyondStereo), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv360GoBeyondStereoFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMv360GoBeyondStereo), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv360GoBeyondStereoCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMv360GoBeyondStereo), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMicrophonesMv360GoBeyondStereoIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMv360GoBeyondStereo));
  }

  async clickAiEnabledAudioCapture(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.aiEnabledAudioCapture));
  }

  async doubleClickAiEnabledAudioCapture(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.aiEnabledAudioCapture));
  }

  async longPressAiEnabledAudioCapture(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.aiEnabledAudioCapture));
  }

  async expectAiEnabledAudioCaptureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.aiEnabledAudioCapture), timeoutMs);
  }

  async expectAiEnabledAudioCaptureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.aiEnabledAudioCapture), expected, timeoutMs);
  }

  async expectAiEnabledAudioCaptureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.aiEnabledAudioCapture), substring, timeoutMs);
  }

  async expectAiEnabledAudioCaptureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.aiEnabledAudioCapture), value, timeoutMs);
  }

  async expectAiEnabledAudioCaptureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.aiEnabledAudioCapture), timeoutMs);
  }

  async expectAiEnabledAudioCaptureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.aiEnabledAudioCapture), timeoutMs);
  }

  async expectAiEnabledAudioCaptureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.aiEnabledAudioCapture), timeoutMs);
  }

  async expectAiEnabledAudioCaptureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.aiEnabledAudioCapture), timeoutMs);
  }

  async expectAiEnabledAudioCaptureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.aiEnabledAudioCapture), timeoutMs);
  }

  async expectAiEnabledAudioCaptureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.aiEnabledAudioCapture), count, timeoutMs);
  }

  async scrollAiEnabledAudioCaptureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.aiEnabledAudioCapture));
  }

  async doubleClickLinkToEnInProductsMicrophonesMxa925(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa925));
  }

  async longPressLinkToEnInProductsMicrophonesMxa925(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa925));
  }

  async expectLinkToEnInProductsMicrophonesMxa925Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa925), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMxa925Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa925), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMxa925ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa925), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMxa925Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa925), value, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMxa925Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa925), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMxa925Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa925), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMxa925Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa925), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMxa925Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa925), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMxa925Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa925), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMxa925Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa925), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMicrophonesMxa925IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa925));
  }

  async doubleClickNexadyneFamilyWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.nexadyneFamilyWebp));
  }

  async longPressNexadyneFamilyWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.nexadyneFamilyWebp));
  }

  async expectNexadyneFamilyWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.nexadyneFamilyWebp), timeoutMs);
  }

  async expectNexadyneFamilyWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.nexadyneFamilyWebp), expected, timeoutMs);
  }

  async expectNexadyneFamilyWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.nexadyneFamilyWebp), substring, timeoutMs);
  }

  async expectNexadyneFamilyWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.nexadyneFamilyWebp), value, timeoutMs);
  }

  async expectNexadyneFamilyWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.nexadyneFamilyWebp), timeoutMs);
  }

  async expectNexadyneFamilyWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.nexadyneFamilyWebp), timeoutMs);
  }

  async expectNexadyneFamilyWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.nexadyneFamilyWebp), timeoutMs);
  }

  async expectNexadyneFamilyWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.nexadyneFamilyWebp), timeoutMs);
  }

  async expectNexadyneFamilyWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.nexadyneFamilyWebp), timeoutMs);
  }

  async expectNexadyneFamilyWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.nexadyneFamilyWebp), count, timeoutMs);
  }

  async scrollNexadyneFamilyWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.nexadyneFamilyWebp));
  }

  async clickGiveGuitarsAndDrums(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.giveGuitarsAndDrums));
  }

  async doubleClickGiveGuitarsAndDrums(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.giveGuitarsAndDrums));
  }

  async longPressGiveGuitarsAndDrums(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.giveGuitarsAndDrums));
  }

  async expectGiveGuitarsAndDrumsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.giveGuitarsAndDrums), timeoutMs);
  }

  async expectGiveGuitarsAndDrumsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.giveGuitarsAndDrums), expected, timeoutMs);
  }

  async expectGiveGuitarsAndDrumsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.giveGuitarsAndDrums), substring, timeoutMs);
  }

  async expectGiveGuitarsAndDrumsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.giveGuitarsAndDrums), value, timeoutMs);
  }

  async expectGiveGuitarsAndDrumsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.giveGuitarsAndDrums), timeoutMs);
  }

  async expectGiveGuitarsAndDrumsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.giveGuitarsAndDrums), timeoutMs);
  }

  async expectGiveGuitarsAndDrumsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.giveGuitarsAndDrums), timeoutMs);
  }

  async expectGiveGuitarsAndDrumsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.giveGuitarsAndDrums), timeoutMs);
  }

  async expectGiveGuitarsAndDrumsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.giveGuitarsAndDrums), timeoutMs);
  }

  async expectGiveGuitarsAndDrumsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.giveGuitarsAndDrums), count, timeoutMs);
  }

  async scrollGiveGuitarsAndDrumsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.giveGuitarsAndDrums));
  }

  async doubleClickLinkToEnInAudioProfessionalsNexadyne(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInAudioProfessionalsNexadyne));
  }

  async longPressLinkToEnInAudioProfessionalsNexadyne(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInAudioProfessionalsNexadyne));
  }

  async expectLinkToEnInAudioProfessionalsNexadyneHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInAudioProfessionalsNexadyne), timeoutMs);
  }

  async expectLinkToEnInAudioProfessionalsNexadyneText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInAudioProfessionalsNexadyne), expected, timeoutMs);
  }

  async expectLinkToEnInAudioProfessionalsNexadyneContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInAudioProfessionalsNexadyne), substring, timeoutMs);
  }

  async expectLinkToEnInAudioProfessionalsNexadyneValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInAudioProfessionalsNexadyne), value, timeoutMs);
  }

  async expectLinkToEnInAudioProfessionalsNexadyneEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInAudioProfessionalsNexadyne), timeoutMs);
  }

  async expectLinkToEnInAudioProfessionalsNexadyneDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInAudioProfessionalsNexadyne), timeoutMs);
  }

  async expectLinkToEnInAudioProfessionalsNexadyneChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInAudioProfessionalsNexadyne), timeoutMs);
  }

  async expectLinkToEnInAudioProfessionalsNexadyneUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInAudioProfessionalsNexadyne), timeoutMs);
  }

  async expectLinkToEnInAudioProfessionalsNexadyneFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInAudioProfessionalsNexadyne), timeoutMs);
  }

  async expectLinkToEnInAudioProfessionalsNexadyneCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInAudioProfessionalsNexadyne), count, timeoutMs);
  }

  async scrollLinkToEnInAudioProfessionalsNexadyneIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInAudioProfessionalsNexadyne));
  }

  async clickTurnTheTable2(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.turnTheTable2));
  }

  async doubleClickTurnTheTable2(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.turnTheTable2));
  }

  async longPressTurnTheTable2(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.turnTheTable2));
  }

  async expectTurnTheTable2Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.turnTheTable2), timeoutMs);
  }

  async expectTurnTheTable2Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.turnTheTable2), expected, timeoutMs);
  }

  async expectTurnTheTable2ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.turnTheTable2), substring, timeoutMs);
  }

  async expectTurnTheTable2Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.turnTheTable2), value, timeoutMs);
  }

  async expectTurnTheTable2Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.turnTheTable2), timeoutMs);
  }

  async expectTurnTheTable2Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.turnTheTable2), timeoutMs);
  }

  async expectTurnTheTable2Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.turnTheTable2), timeoutMs);
  }

  async expectTurnTheTable2Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.turnTheTable2), timeoutMs);
  }

  async expectTurnTheTable2Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.turnTheTable2), timeoutMs);
  }

  async expectTurnTheTable2Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.turnTheTable2), count, timeoutMs);
  }

  async scrollTurnTheTable2IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.turnTheTable2));
  }

  async doubleClickLinkToEnInProductsMicrophonesMxa320Link(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa320Link));
  }

  async longPressLinkToEnInProductsMicrophonesMxa320Link(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa320Link));
  }

  async expectLinkToEnInProductsMicrophonesMxa320LinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa320Link), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMxa320LinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa320Link), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMxa320LinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa320Link), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMxa320LinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa320Link), value, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMxa320LinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa320Link), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMxa320LinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa320Link), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMxa320LinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa320Link), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMxa320LinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa320Link), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMxa320LinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa320Link), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMxa320LinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa320Link), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMicrophonesMxa320LinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMxa320Link));
  }

  async clickReadyToGoMeeting2(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.readyToGoMeeting2));
  }

  async doubleClickReadyToGoMeeting2(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.readyToGoMeeting2));
  }

  async longPressReadyToGoMeeting2(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.readyToGoMeeting2));
  }

  async expectReadyToGoMeeting2Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.readyToGoMeeting2), timeoutMs);
  }

  async expectReadyToGoMeeting2Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.readyToGoMeeting2), expected, timeoutMs);
  }

  async expectReadyToGoMeeting2ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.readyToGoMeeting2), substring, timeoutMs);
  }

  async expectReadyToGoMeeting2Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.readyToGoMeeting2), value, timeoutMs);
  }

  async expectReadyToGoMeeting2Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.readyToGoMeeting2), timeoutMs);
  }

  async expectReadyToGoMeeting2Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.readyToGoMeeting2), timeoutMs);
  }

  async expectReadyToGoMeeting2Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.readyToGoMeeting2), timeoutMs);
  }

  async expectReadyToGoMeeting2Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.readyToGoMeeting2), timeoutMs);
  }

  async expectReadyToGoMeeting2Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.readyToGoMeeting2), timeoutMs);
  }

  async expectReadyToGoMeeting2Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.readyToGoMeeting2), count, timeoutMs);
  }

  async scrollReadyToGoMeeting2IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.readyToGoMeeting2));
  }

  async doubleClickLinkToEnInProductsVideoConferencingImxrkLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxrkLink));
  }

  async longPressLinkToEnInProductsVideoConferencingImxrkLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxrkLink));
  }

  async expectLinkToEnInProductsVideoConferencingImxrkLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxrkLink), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxrkLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxrkLink), expected, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxrkLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxrkLink), substring, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxrkLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxrkLink), value, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxrkLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxrkLink), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxrkLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxrkLink), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxrkLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxrkLink), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxrkLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxrkLink), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxrkLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxrkLink), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxrkLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxrkLink), count, timeoutMs);
  }

  async scrollLinkToEnInProductsVideoConferencingImxrkLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxrkLink));
  }

  async clickTheBarThatRemoves2(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.theBarThatRemoves2));
  }

  async doubleClickTheBarThatRemoves2(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.theBarThatRemoves2));
  }

  async longPressTheBarThatRemoves2(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.theBarThatRemoves2));
  }

  async expectTheBarThatRemoves2Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.theBarThatRemoves2), timeoutMs);
  }

  async expectTheBarThatRemoves2Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.theBarThatRemoves2), expected, timeoutMs);
  }

  async expectTheBarThatRemoves2ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.theBarThatRemoves2), substring, timeoutMs);
  }

  async expectTheBarThatRemoves2Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.theBarThatRemoves2), value, timeoutMs);
  }

  async expectTheBarThatRemoves2Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.theBarThatRemoves2), timeoutMs);
  }

  async expectTheBarThatRemoves2Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.theBarThatRemoves2), timeoutMs);
  }

  async expectTheBarThatRemoves2Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.theBarThatRemoves2), timeoutMs);
  }

  async expectTheBarThatRemoves2Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.theBarThatRemoves2), timeoutMs);
  }

  async expectTheBarThatRemoves2Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.theBarThatRemoves2), timeoutMs);
  }

  async expectTheBarThatRemoves2Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.theBarThatRemoves2), count, timeoutMs);
  }

  async scrollTheBarThatRemoves2IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.theBarThatRemoves2));
  }

  async doubleClickLinkToEnInProductsVideoConferencingImxbpkLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxbpkLink));
  }

  async longPressLinkToEnInProductsVideoConferencingImxbpkLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxbpkLink));
  }

  async expectLinkToEnInProductsVideoConferencingImxbpkLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxbpkLink), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxbpkLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxbpkLink), expected, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxbpkLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxbpkLink), substring, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxbpkLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxbpkLink), value, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxbpkLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxbpkLink), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxbpkLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxbpkLink), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxbpkLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxbpkLink), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxbpkLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxbpkLink), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxbpkLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxbpkLink), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingImxbpkLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxbpkLink), count, timeoutMs);
  }

  async scrollLinkToEnInProductsVideoConferencingImxbpkLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingImxbpkLink));
  }

  async clickMV360(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.mV360));
  }

  async doubleClickMV360(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.mV360));
  }

  async longPressMV360(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.mV360));
  }

  async expectMV360Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.mV360), timeoutMs);
  }

  async expectMV360Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.mV360), expected, timeoutMs);
  }

  async expectMV360ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.mV360), substring, timeoutMs);
  }

  async expectMV360Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.mV360), value, timeoutMs);
  }

  async expectMV360Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.mV360), timeoutMs);
  }

  async expectMV360Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.mV360), timeoutMs);
  }

  async expectMV360Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.mV360), timeoutMs);
  }

  async expectMV360Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.mV360), timeoutMs);
  }

  async expectMV360Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.mV360), timeoutMs);
  }

  async expectMV360Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.mV360), count, timeoutMs);
  }

  async scrollMV360IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.mV360));
  }

  async doubleClickLinkToEnInProductsMicrophonesMv360(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMv360));
  }

  async longPressLinkToEnInProductsMicrophonesMv360(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMv360));
  }

  async expectLinkToEnInProductsMicrophonesMv360Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMv360), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv360Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMv360), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv360ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMv360), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv360Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMv360), value, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv360Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMv360), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv360Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMv360), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv360Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMv360), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv360Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMv360), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv360Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMv360), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesMv360Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMv360), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMicrophonesMv360IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesMv360));
  }

  async longPressPauseAutoplay(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.pauseAutoplay));
  }

  async expectPauseAutoplayHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.pauseAutoplay), timeoutMs);
  }

  async expectPauseAutoplayText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.pauseAutoplay), expected, timeoutMs);
  }

  async expectPauseAutoplayContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.pauseAutoplay), substring, timeoutMs);
  }

  async expectPauseAutoplayValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.pauseAutoplay), value, timeoutMs);
  }

  async expectPauseAutoplayEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.pauseAutoplay), timeoutMs);
  }

  async expectPauseAutoplayDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.pauseAutoplay), timeoutMs);
  }

  async expectPauseAutoplayChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.pauseAutoplay), timeoutMs);
  }

  async expectPauseAutoplayUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.pauseAutoplay), timeoutMs);
  }

  async expectPauseAutoplayFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.pauseAutoplay), timeoutMs);
  }

  async expectPauseAutoplayCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.pauseAutoplay), count, timeoutMs);
  }

  async scrollPauseAutoplayIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.pauseAutoplay));
  }

  async longPressPreviousSlide(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.previousSlide));
  }

  async expectPreviousSlideHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.previousSlide), expected, timeoutMs);
  }

  async expectPreviousSlideContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.previousSlide), substring, timeoutMs);
  }

  async expectPreviousSlideValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.previousSlide), value, timeoutMs);
  }

  async expectPreviousSlideEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.previousSlide), count, timeoutMs);
  }

  async scrollPreviousSlideIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.previousSlide));
  }

  async longPressNextSlide(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.nextSlide));
  }

  async expectNextSlideHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.nextSlide), expected, timeoutMs);
  }

  async expectNextSlideContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.nextSlide), substring, timeoutMs);
  }

  async expectNextSlideValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.nextSlide), value, timeoutMs);
  }

  async expectNextSlideEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.nextSlide), count, timeoutMs);
  }

  async scrollNextSlideIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.nextSlide));
  }

  async doubleClickLinkToEnInProductsVideoConferencing(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencing));
  }

  async longPressLinkToEnInProductsVideoConferencing(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencing));
  }

  async expectLinkToEnInProductsVideoConferencingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencing), expected, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencing), substring, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencing), value, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencing), count, timeoutMs);
  }

  async scrollLinkToEnInProductsVideoConferencingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencing));
  }

  async doubleClickLinkToEnInProductsMicrophones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophones));
  }

  async longPressLinkToEnInProductsMicrophones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophones));
  }

  async expectLinkToEnInProductsMicrophonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophones), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophones), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophones), value, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophones), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMicrophonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophones));
  }

  async doubleClickLinkToEnInProductsWirelessSystems(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsWirelessSystems));
  }

  async longPressLinkToEnInProductsWirelessSystems(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsWirelessSystems));
  }

  async expectLinkToEnInProductsWirelessSystemsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInProductsWirelessSystems), expected, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInProductsWirelessSystems), substring, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInProductsWirelessSystems), value, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInProductsWirelessSystems), count, timeoutMs);
  }

  async scrollLinkToEnInProductsWirelessSystemsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsWirelessSystems));
  }

  async doubleClickLinkToEnInProductsEarphones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsEarphones));
  }

  async longPressLinkToEnInProductsEarphones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsEarphones));
  }

  async expectLinkToEnInProductsEarphonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInProductsEarphones), expected, timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInProductsEarphones), substring, timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInProductsEarphones), value, timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInProductsEarphones), count, timeoutMs);
  }

  async scrollLinkToEnInProductsEarphonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsEarphones));
  }

  async doubleClickLinkToEnInProductsHeadphones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsHeadphones));
  }

  async longPressLinkToEnInProductsHeadphones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsHeadphones));
  }

  async expectLinkToEnInProductsHeadphonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInProductsHeadphones), expected, timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInProductsHeadphones), substring, timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInProductsHeadphones), value, timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInProductsHeadphones), count, timeoutMs);
  }

  async scrollLinkToEnInProductsHeadphonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsHeadphones));
  }

  async doubleClickLinkToEnInProductsInEarMonitoring(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsInEarMonitoring));
  }

  async longPressLinkToEnInProductsInEarMonitoring(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsInEarMonitoring));
  }

  async expectLinkToEnInProductsInEarMonitoringHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInProductsInEarMonitoring), expected, timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInProductsInEarMonitoring), substring, timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInProductsInEarMonitoring), value, timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInProductsInEarMonitoring), count, timeoutMs);
  }

  async scrollLinkToEnInProductsInEarMonitoringIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsInEarMonitoring));
  }

  async doubleClickLinkToEnInProductsSoftware(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsSoftware));
  }

  async longPressLinkToEnInProductsSoftware(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsSoftware));
  }

  async expectLinkToEnInProductsSoftwareHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInProductsSoftware), expected, timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInProductsSoftware), substring, timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInProductsSoftware), value, timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInProductsSoftware), count, timeoutMs);
  }

  async scrollLinkToEnInProductsSoftwareIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsSoftware));
  }

  async doubleClickLinkToEnInProductsMixers(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMixers));
  }

  async longPressLinkToEnInProductsMixers(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMixers));
  }

  async expectLinkToEnInProductsMixersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInProductsMixers), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMixersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInProductsMixers), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMixersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInProductsMixers), value, timeoutMs);
  }

  async expectLinkToEnInProductsMixersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInProductsMixers), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMixersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMixers));
  }

  async doubleClickLinkToEnInProductsBundles(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsBundles));
  }

  async longPressLinkToEnInProductsBundles(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsBundles));
  }

  async expectLinkToEnInProductsBundlesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInProductsBundles), timeoutMs);
  }

  async expectLinkToEnInProductsBundlesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInProductsBundles), expected, timeoutMs);
  }

  async expectLinkToEnInProductsBundlesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInProductsBundles), substring, timeoutMs);
  }

  async expectLinkToEnInProductsBundlesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInProductsBundles), value, timeoutMs);
  }

  async expectLinkToEnInProductsBundlesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInProductsBundles), timeoutMs);
  }

  async expectLinkToEnInProductsBundlesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInProductsBundles), timeoutMs);
  }

  async expectLinkToEnInProductsBundlesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInProductsBundles), timeoutMs);
  }

  async expectLinkToEnInProductsBundlesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInProductsBundles), timeoutMs);
  }

  async expectLinkToEnInProductsBundlesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInProductsBundles), timeoutMs);
  }

  async expectLinkToEnInProductsBundlesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInProductsBundles), count, timeoutMs);
  }

  async scrollLinkToEnInProductsBundlesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsBundles));
  }

  async doubleClickLinkToEnInProductsLoudspeakers(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsLoudspeakers));
  }

  async longPressLinkToEnInProductsLoudspeakers(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsLoudspeakers));
  }

  async expectLinkToEnInProductsLoudspeakersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInProductsLoudspeakers), timeoutMs);
  }

  async expectLinkToEnInProductsLoudspeakersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInProductsLoudspeakers), expected, timeoutMs);
  }

  async expectLinkToEnInProductsLoudspeakersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInProductsLoudspeakers), substring, timeoutMs);
  }

  async expectLinkToEnInProductsLoudspeakersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInProductsLoudspeakers), value, timeoutMs);
  }

  async expectLinkToEnInProductsLoudspeakersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInProductsLoudspeakers), timeoutMs);
  }

  async expectLinkToEnInProductsLoudspeakersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInProductsLoudspeakers), timeoutMs);
  }

  async expectLinkToEnInProductsLoudspeakersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInProductsLoudspeakers), timeoutMs);
  }

  async expectLinkToEnInProductsLoudspeakersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInProductsLoudspeakers), timeoutMs);
  }

  async expectLinkToEnInProductsLoudspeakersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInProductsLoudspeakers), timeoutMs);
  }

  async expectLinkToEnInProductsLoudspeakersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInProductsLoudspeakers), count, timeoutMs);
  }

  async scrollLinkToEnInProductsLoudspeakersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsLoudspeakers));
  }

  async doubleClickLinkToEnInProductsAccessories(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsAccessories));
  }

  async longPressLinkToEnInProductsAccessories(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsAccessories));
  }

  async expectLinkToEnInProductsAccessoriesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInProductsAccessories), expected, timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInProductsAccessories), substring, timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInProductsAccessories), value, timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInProductsAccessories), count, timeoutMs);
  }

  async scrollLinkToEnInProductsAccessoriesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsAccessories));
  }

  async clickFeaturedProducts(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.featuredProducts));
  }

  async doubleClickFeaturedProducts(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.featuredProducts));
  }

  async longPressFeaturedProducts(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.featuredProducts));
  }

  async expectFeaturedProductsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.featuredProducts), timeoutMs);
  }

  async expectFeaturedProductsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.featuredProducts), expected, timeoutMs);
  }

  async expectFeaturedProductsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.featuredProducts), substring, timeoutMs);
  }

  async expectFeaturedProductsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.featuredProducts), value, timeoutMs);
  }

  async expectFeaturedProductsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.featuredProducts), timeoutMs);
  }

  async expectFeaturedProductsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.featuredProducts), timeoutMs);
  }

  async expectFeaturedProductsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.featuredProducts), timeoutMs);
  }

  async expectFeaturedProductsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.featuredProducts), timeoutMs);
  }

  async expectFeaturedProductsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.featuredProducts), timeoutMs);
  }

  async expectFeaturedProductsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.featuredProducts), count, timeoutMs);
  }

  async scrollFeaturedProductsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.featuredProducts));
  }

  async longPressNewProducts(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.newProducts));
  }

  async expectNewProductsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.newProducts), timeoutMs);
  }

  async expectNewProductsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.newProducts), expected, timeoutMs);
  }

  async expectNewProductsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.newProducts), substring, timeoutMs);
  }

  async expectNewProductsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.newProducts), value, timeoutMs);
  }

  async expectNewProductsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.newProducts), timeoutMs);
  }

  async expectNewProductsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.newProducts), timeoutMs);
  }

  async expectNewProductsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.newProducts), timeoutMs);
  }

  async expectNewProductsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.newProducts), timeoutMs);
  }

  async expectNewProductsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.newProducts), timeoutMs);
  }

  async expectNewProductsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.newProducts), count, timeoutMs);
  }

  async scrollNewProductsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.newProducts));
  }

  async longPressBestSellers(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.bestSellers));
  }

  async expectBestSellersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.bestSellers), timeoutMs);
  }

  async expectBestSellersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.bestSellers), expected, timeoutMs);
  }

  async expectBestSellersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.bestSellers), substring, timeoutMs);
  }

  async expectBestSellersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.bestSellers), value, timeoutMs);
  }

  async expectBestSellersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.bestSellers), timeoutMs);
  }

  async expectBestSellersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.bestSellers), timeoutMs);
  }

  async expectBestSellersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.bestSellers), timeoutMs);
  }

  async expectBestSellersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.bestSellers), timeoutMs);
  }

  async expectBestSellersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.bestSellers), timeoutMs);
  }

  async expectBestSellersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.bestSellers), count, timeoutMs);
  }

  async scrollBestSellersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.bestSellers));
  }

  async doubleClickIntelliMixBarProKit(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.intelliMixBarProKit));
  }

  async longPressIntelliMixBarProKit(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.intelliMixBarProKit));
  }

  async expectIntelliMixBarProKitHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.intelliMixBarProKit), timeoutMs);
  }

  async expectIntelliMixBarProKitText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.intelliMixBarProKit), expected, timeoutMs);
  }

  async expectIntelliMixBarProKitContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.intelliMixBarProKit), substring, timeoutMs);
  }

  async expectIntelliMixBarProKitValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.intelliMixBarProKit), value, timeoutMs);
  }

  async expectIntelliMixBarProKitEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.intelliMixBarProKit), timeoutMs);
  }

  async expectIntelliMixBarProKitDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.intelliMixBarProKit), timeoutMs);
  }

  async expectIntelliMixBarProKitChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.intelliMixBarProKit), timeoutMs);
  }

  async expectIntelliMixBarProKitUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.intelliMixBarProKit), timeoutMs);
  }

  async expectIntelliMixBarProKitFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.intelliMixBarProKit), timeoutMs);
  }

  async expectIntelliMixBarProKitCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.intelliMixBarProKit), count, timeoutMs);
  }

  async scrollIntelliMixBarProKitIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.intelliMixBarProKit));
  }

  async doubleClickNewMV6Gen2(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.newMV6Gen2));
  }

  async longPressNewMV6Gen2(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.newMV6Gen2));
  }

  async expectNewMV6Gen2Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.newMV6Gen2), timeoutMs);
  }

  async expectNewMV6Gen2Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.newMV6Gen2), expected, timeoutMs);
  }

  async expectNewMV6Gen2ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.newMV6Gen2), substring, timeoutMs);
  }

  async expectNewMV6Gen2Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.newMV6Gen2), value, timeoutMs);
  }

  async expectNewMV6Gen2Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.newMV6Gen2), timeoutMs);
  }

  async expectNewMV6Gen2Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.newMV6Gen2), timeoutMs);
  }

  async expectNewMV6Gen2Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.newMV6Gen2), timeoutMs);
  }

  async expectNewMV6Gen2Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.newMV6Gen2), timeoutMs);
  }

  async expectNewMV6Gen2Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.newMV6Gen2), timeoutMs);
  }

  async expectNewMV6Gen2Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.newMV6Gen2), count, timeoutMs);
  }

  async scrollNewMV6Gen2IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.newMV6Gen2));
  }

  async doubleClickNewMV360SpatialAudio(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.newMV360SpatialAudio));
  }

  async longPressNewMV360SpatialAudio(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.newMV360SpatialAudio));
  }

  async expectNewMV360SpatialAudioHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.newMV360SpatialAudio), timeoutMs);
  }

  async expectNewMV360SpatialAudioText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.newMV360SpatialAudio), expected, timeoutMs);
  }

  async expectNewMV360SpatialAudioContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.newMV360SpatialAudio), substring, timeoutMs);
  }

  async expectNewMV360SpatialAudioValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.newMV360SpatialAudio), value, timeoutMs);
  }

  async expectNewMV360SpatialAudioEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.newMV360SpatialAudio), timeoutMs);
  }

  async expectNewMV360SpatialAudioDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.newMV360SpatialAudio), timeoutMs);
  }

  async expectNewMV360SpatialAudioChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.newMV360SpatialAudio), timeoutMs);
  }

  async expectNewMV360SpatialAudioUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.newMV360SpatialAudio), timeoutMs);
  }

  async expectNewMV360SpatialAudioFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.newMV360SpatialAudio), timeoutMs);
  }

  async expectNewMV360SpatialAudioCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.newMV360SpatialAudio), count, timeoutMs);
  }

  async scrollNewMV360SpatialAudioIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.newMV360SpatialAudio));
  }

  async doubleClickNewMV88UsbCStereo(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.newMV88UsbCStereo));
  }

  async longPressNewMV88UsbCStereo(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.newMV88UsbCStereo));
  }

  async expectNewMV88UsbCStereoHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.newMV88UsbCStereo), timeoutMs);
  }

  async expectNewMV88UsbCStereoText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.newMV88UsbCStereo), expected, timeoutMs);
  }

  async expectNewMV88UsbCStereoContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.newMV88UsbCStereo), substring, timeoutMs);
  }

  async expectNewMV88UsbCStereoValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.newMV88UsbCStereo), value, timeoutMs);
  }

  async expectNewMV88UsbCStereoEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.newMV88UsbCStereo), timeoutMs);
  }

  async expectNewMV88UsbCStereoDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.newMV88UsbCStereo), timeoutMs);
  }

  async expectNewMV88UsbCStereoChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.newMV88UsbCStereo), timeoutMs);
  }

  async expectNewMV88UsbCStereoUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.newMV88UsbCStereo), timeoutMs);
  }

  async expectNewMV88UsbCStereoFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.newMV88UsbCStereo), timeoutMs);
  }

  async expectNewMV88UsbCStereoCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.newMV88UsbCStereo), count, timeoutMs);
  }

  async scrollNewMV88UsbCStereoIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.newMV88UsbCStereo));
  }

  async doubleClickNewDCA901BroadcastMicrophone(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.newDCA901BroadcastMicrophone));
  }

  async longPressNewDCA901BroadcastMicrophone(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.newDCA901BroadcastMicrophone));
  }

  async expectNewDCA901BroadcastMicrophoneHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.newDCA901BroadcastMicrophone), timeoutMs);
  }

  async expectNewDCA901BroadcastMicrophoneText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.newDCA901BroadcastMicrophone), expected, timeoutMs);
  }

  async expectNewDCA901BroadcastMicrophoneContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.newDCA901BroadcastMicrophone), substring, timeoutMs);
  }

  async expectNewDCA901BroadcastMicrophoneValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.newDCA901BroadcastMicrophone), value, timeoutMs);
  }

  async expectNewDCA901BroadcastMicrophoneEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.newDCA901BroadcastMicrophone), timeoutMs);
  }

  async expectNewDCA901BroadcastMicrophoneDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.newDCA901BroadcastMicrophone), timeoutMs);
  }

  async expectNewDCA901BroadcastMicrophoneChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.newDCA901BroadcastMicrophone), timeoutMs);
  }

  async expectNewDCA901BroadcastMicrophoneUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.newDCA901BroadcastMicrophone), timeoutMs);
  }

  async expectNewDCA901BroadcastMicrophoneFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.newDCA901BroadcastMicrophone), timeoutMs);
  }

  async expectNewDCA901BroadcastMicrophoneCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.newDCA901BroadcastMicrophone), count, timeoutMs);
  }

  async scrollNewDCA901BroadcastMicrophoneIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.newDCA901BroadcastMicrophone));
  }

  async doubleClickNewSlxDWirelessMicrophone(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.newSlxDWirelessMicrophone));
  }

  async longPressNewSlxDWirelessMicrophone(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.newSlxDWirelessMicrophone));
  }

  async expectNewSlxDWirelessMicrophoneHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.newSlxDWirelessMicrophone), timeoutMs);
  }

  async expectNewSlxDWirelessMicrophoneText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.newSlxDWirelessMicrophone), expected, timeoutMs);
  }

  async expectNewSlxDWirelessMicrophoneContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.newSlxDWirelessMicrophone), substring, timeoutMs);
  }

  async expectNewSlxDWirelessMicrophoneValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.newSlxDWirelessMicrophone), value, timeoutMs);
  }

  async expectNewSlxDWirelessMicrophoneEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.newSlxDWirelessMicrophone), timeoutMs);
  }

  async expectNewSlxDWirelessMicrophoneDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.newSlxDWirelessMicrophone), timeoutMs);
  }

  async expectNewSlxDWirelessMicrophoneChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.newSlxDWirelessMicrophone), timeoutMs);
  }

  async expectNewSlxDWirelessMicrophoneUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.newSlxDWirelessMicrophone), timeoutMs);
  }

  async expectNewSlxDWirelessMicrophoneFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.newSlxDWirelessMicrophone), timeoutMs);
  }

  async expectNewSlxDWirelessMicrophoneCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.newSlxDWirelessMicrophone), count, timeoutMs);
  }

  async scrollNewSlxDWirelessMicrophoneIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.newSlxDWirelessMicrophone));
  }

  async doubleClickNewKSM32CCardioidCondenser(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.newKSM32CCardioidCondenser));
  }

  async longPressNewKSM32CCardioidCondenser(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.newKSM32CCardioidCondenser));
  }

  async expectNewKSM32CCardioidCondenserHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.newKSM32CCardioidCondenser), timeoutMs);
  }

  async expectNewKSM32CCardioidCondenserText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.newKSM32CCardioidCondenser), expected, timeoutMs);
  }

  async expectNewKSM32CCardioidCondenserContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.newKSM32CCardioidCondenser), substring, timeoutMs);
  }

  async expectNewKSM32CCardioidCondenserValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.newKSM32CCardioidCondenser), value, timeoutMs);
  }

  async expectNewKSM32CCardioidCondenserEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.newKSM32CCardioidCondenser), timeoutMs);
  }

  async expectNewKSM32CCardioidCondenserDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.newKSM32CCardioidCondenser), timeoutMs);
  }

  async expectNewKSM32CCardioidCondenserChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.newKSM32CCardioidCondenser), timeoutMs);
  }

  async expectNewKSM32CCardioidCondenserUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.newKSM32CCardioidCondenser), timeoutMs);
  }

  async expectNewKSM32CCardioidCondenserFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.newKSM32CCardioidCondenser), timeoutMs);
  }

  async expectNewKSM32CCardioidCondenserCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.newKSM32CCardioidCondenser), count, timeoutMs);
  }

  async scrollNewKSM32CCardioidCondenserIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.newKSM32CCardioidCondenser));
  }

  async doubleClickNewKSM40CLargeDiaphragm(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.newKSM40CLargeDiaphragm));
  }

  async longPressNewKSM40CLargeDiaphragm(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.newKSM40CLargeDiaphragm));
  }

  async expectNewKSM40CLargeDiaphragmHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.newKSM40CLargeDiaphragm), timeoutMs);
  }

  async expectNewKSM40CLargeDiaphragmText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.newKSM40CLargeDiaphragm), expected, timeoutMs);
  }

  async expectNewKSM40CLargeDiaphragmContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.newKSM40CLargeDiaphragm), substring, timeoutMs);
  }

  async expectNewKSM40CLargeDiaphragmValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.newKSM40CLargeDiaphragm), value, timeoutMs);
  }

  async expectNewKSM40CLargeDiaphragmEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.newKSM40CLargeDiaphragm), timeoutMs);
  }

  async expectNewKSM40CLargeDiaphragmDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.newKSM40CLargeDiaphragm), timeoutMs);
  }

  async expectNewKSM40CLargeDiaphragmChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.newKSM40CLargeDiaphragm), timeoutMs);
  }

  async expectNewKSM40CLargeDiaphragmUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.newKSM40CLargeDiaphragm), timeoutMs);
  }

  async expectNewKSM40CLargeDiaphragmFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.newKSM40CLargeDiaphragm), timeoutMs);
  }

  async expectNewKSM40CLargeDiaphragmCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.newKSM40CLargeDiaphragm), count, timeoutMs);
  }

  async scrollNewKSM40CLargeDiaphragmIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.newKSM40CLargeDiaphragm));
  }

  async longPressPreviousSlideButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.previousSlideButton));
  }

  async expectPreviousSlideButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.previousSlideButton), timeoutMs);
  }

  async expectPreviousSlideButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.previousSlideButton), expected, timeoutMs);
  }

  async expectPreviousSlideButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.previousSlideButton), substring, timeoutMs);
  }

  async expectPreviousSlideButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.previousSlideButton), value, timeoutMs);
  }

  async expectPreviousSlideButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.previousSlideButton), timeoutMs);
  }

  async expectPreviousSlideButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.previousSlideButton), timeoutMs);
  }

  async expectPreviousSlideButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.previousSlideButton), timeoutMs);
  }

  async expectPreviousSlideButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.previousSlideButton), timeoutMs);
  }

  async expectPreviousSlideButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.previousSlideButton), timeoutMs);
  }

  async expectPreviousSlideButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.previousSlideButton), count, timeoutMs);
  }

  async scrollPreviousSlideButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.previousSlideButton));
  }

  async longPressNextSlideButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.nextSlideButton));
  }

  async expectNextSlideButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.nextSlideButton), timeoutMs);
  }

  async expectNextSlideButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.nextSlideButton), expected, timeoutMs);
  }

  async expectNextSlideButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.nextSlideButton), substring, timeoutMs);
  }

  async expectNextSlideButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.nextSlideButton), value, timeoutMs);
  }

  async expectNextSlideButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.nextSlideButton), timeoutMs);
  }

  async expectNextSlideButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.nextSlideButton), timeoutMs);
  }

  async expectNextSlideButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.nextSlideButton), timeoutMs);
  }

  async expectNextSlideButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.nextSlideButton), timeoutMs);
  }

  async expectNextSlideButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.nextSlideButton), timeoutMs);
  }

  async expectNextSlideButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.nextSlideButton), count, timeoutMs);
  }

  async scrollNextSlideButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.nextSlideButton));
  }

  async clickShureInsights(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.shureInsights));
  }

  async doubleClickShureInsights(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.shureInsights));
  }

  async longPressShureInsights(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.shureInsights));
  }

  async expectShureInsightsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.shureInsights), timeoutMs);
  }

  async expectShureInsightsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.shureInsights), expected, timeoutMs);
  }

  async expectShureInsightsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.shureInsights), substring, timeoutMs);
  }

  async expectShureInsightsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.shureInsights), value, timeoutMs);
  }

  async expectShureInsightsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.shureInsights), timeoutMs);
  }

  async expectShureInsightsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.shureInsights), timeoutMs);
  }

  async expectShureInsightsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.shureInsights), timeoutMs);
  }

  async expectShureInsightsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.shureInsights), timeoutMs);
  }

  async expectShureInsightsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.shureInsights), timeoutMs);
  }

  async expectShureInsightsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.shureInsights), count, timeoutMs);
  }

  async scrollShureInsightsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.shureInsights));
  }

  async longPressProAudio(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.proAudio));
  }

  async expectProAudioHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.proAudio), timeoutMs);
  }

  async expectProAudioText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.proAudio), expected, timeoutMs);
  }

  async expectProAudioContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.proAudio), substring, timeoutMs);
  }

  async expectProAudioValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.proAudio), value, timeoutMs);
  }

  async expectProAudioEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.proAudio), timeoutMs);
  }

  async expectProAudioDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.proAudio), timeoutMs);
  }

  async expectProAudioChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.proAudio), timeoutMs);
  }

  async expectProAudioUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.proAudio), timeoutMs);
  }

  async expectProAudioFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.proAudio), timeoutMs);
  }

  async expectProAudioCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.proAudio), count, timeoutMs);
  }

  async scrollProAudioIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.proAudio));
  }

  async longPressConferencingMeetings(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.conferencingMeetings));
  }

  async expectConferencingMeetingsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.conferencingMeetings), timeoutMs);
  }

  async expectConferencingMeetingsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.conferencingMeetings), expected, timeoutMs);
  }

  async expectConferencingMeetingsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.conferencingMeetings), substring, timeoutMs);
  }

  async expectConferencingMeetingsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.conferencingMeetings), value, timeoutMs);
  }

  async expectConferencingMeetingsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.conferencingMeetings), timeoutMs);
  }

  async expectConferencingMeetingsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.conferencingMeetings), timeoutMs);
  }

  async expectConferencingMeetingsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.conferencingMeetings), timeoutMs);
  }

  async expectConferencingMeetingsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.conferencingMeetings), timeoutMs);
  }

  async expectConferencingMeetingsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.conferencingMeetings), timeoutMs);
  }

  async expectConferencingMeetingsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.conferencingMeetings), count, timeoutMs);
  }

  async scrollConferencingMeetingsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.conferencingMeetings));
  }

  async longPressContentCreators(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.contentCreators));
  }

  async expectContentCreatorsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.contentCreators), timeoutMs);
  }

  async expectContentCreatorsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.contentCreators), expected, timeoutMs);
  }

  async expectContentCreatorsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.contentCreators), substring, timeoutMs);
  }

  async expectContentCreatorsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.contentCreators), value, timeoutMs);
  }

  async expectContentCreatorsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.contentCreators), timeoutMs);
  }

  async expectContentCreatorsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.contentCreators), timeoutMs);
  }

  async expectContentCreatorsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.contentCreators), timeoutMs);
  }

  async expectContentCreatorsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.contentCreators), timeoutMs);
  }

  async expectContentCreatorsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.contentCreators), timeoutMs);
  }

  async expectContentCreatorsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.contentCreators), count, timeoutMs);
  }

  async scrollContentCreatorsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.contentCreators));
  }

  async doubleClickLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillaz(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillaz));
  }

  async longPressLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillaz(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillaz));
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillaz), timeoutMs);
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillaz), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillaz), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillaz), value, timeoutMs);
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillaz), timeoutMs);
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillaz), timeoutMs);
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillaz), timeoutMs);
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillaz), timeoutMs);
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillaz), timeoutMs);
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillaz), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillaz));
  }

  async doubleClickGorillazTheMountainTour(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.gorillazTheMountainTour));
  }

  async longPressGorillazTheMountainTour(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.gorillazTheMountainTour));
  }

  async expectGorillazTheMountainTourHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.gorillazTheMountainTour), timeoutMs);
  }

  async expectGorillazTheMountainTourText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.gorillazTheMountainTour), expected, timeoutMs);
  }

  async expectGorillazTheMountainTourContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.gorillazTheMountainTour), substring, timeoutMs);
  }

  async expectGorillazTheMountainTourValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.gorillazTheMountainTour), value, timeoutMs);
  }

  async expectGorillazTheMountainTourEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.gorillazTheMountainTour), timeoutMs);
  }

  async expectGorillazTheMountainTourDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.gorillazTheMountainTour), timeoutMs);
  }

  async expectGorillazTheMountainTourChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.gorillazTheMountainTour), timeoutMs);
  }

  async expectGorillazTheMountainTourUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.gorillazTheMountainTour), timeoutMs);
  }

  async expectGorillazTheMountainTourFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.gorillazTheMountainTour), timeoutMs);
  }

  async expectGorillazTheMountainTourCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.gorillazTheMountainTour), count, timeoutMs);
  }

  async scrollGorillazTheMountainTourIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.gorillazTheMountainTour));
  }

  async clickShureAxientDigitalPsm(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.shureAxientDigitalPsm));
  }

  async doubleClickShureAxientDigitalPsm(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.shureAxientDigitalPsm));
  }

  async longPressShureAxientDigitalPsm(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.shureAxientDigitalPsm));
  }

  async expectShureAxientDigitalPsmHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.shureAxientDigitalPsm), timeoutMs);
  }

  async expectShureAxientDigitalPsmText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.shureAxientDigitalPsm), expected, timeoutMs);
  }

  async expectShureAxientDigitalPsmContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.shureAxientDigitalPsm), substring, timeoutMs);
  }

  async expectShureAxientDigitalPsmValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.shureAxientDigitalPsm), value, timeoutMs);
  }

  async expectShureAxientDigitalPsmEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.shureAxientDigitalPsm), timeoutMs);
  }

  async expectShureAxientDigitalPsmDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.shureAxientDigitalPsm), timeoutMs);
  }

  async expectShureAxientDigitalPsmChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.shureAxientDigitalPsm), timeoutMs);
  }

  async expectShureAxientDigitalPsmUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.shureAxientDigitalPsm), timeoutMs);
  }

  async expectShureAxientDigitalPsmFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.shureAxientDigitalPsm), timeoutMs);
  }

  async expectShureAxientDigitalPsmCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.shureAxientDigitalPsm), count, timeoutMs);
  }

  async scrollShureAxientDigitalPsmIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.shureAxientDigitalPsm));
  }

  async doubleClickLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLink));
  }

  async longPressLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLink));
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLink), timeoutMs);
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLink), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLink), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLink), value, timeoutMs);
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLink), timeoutMs);
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLink), timeoutMs);
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLink), timeoutMs);
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLink), timeoutMs);
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLink), timeoutMs);
  }

  async expectLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLink), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsShureAxientDigitalPsmEliminatesWirelessInEarInterferenceForGorillazLink));
  }

  async doubleClickLinkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvix(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvix));
  }

  async longPressLinkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvix(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvix));
  }

  async expectLinkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvixHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvix), timeoutMs);
  }

  async expectLinkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvixText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvix), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvixContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvix), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvixValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvix), value, timeoutMs);
  }

  async expectLinkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvixEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvix), timeoutMs);
  }

  async expectLinkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvixDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvix), timeoutMs);
  }

  async expectLinkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvixChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvix), timeoutMs);
  }

  async expectLinkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvixUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvix), timeoutMs);
  }

  async expectLinkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvixFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvix), timeoutMs);
  }

  async expectLinkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvixCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvix), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvixIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsBehindTheBroadcastHowAvixaTvScaledWirelessAudioBehindTheBroadcastHowAvix));
  }

  async doubleClickImage4Webp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.image4Webp));
  }

  async longPressImage4Webp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.image4Webp));
  }

  async expectImage4WebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.image4Webp), timeoutMs);
  }

  async expectImage4WebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.image4Webp), expected, timeoutMs);
  }

  async expectImage4WebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.image4Webp), substring, timeoutMs);
  }

  async expectImage4WebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.image4Webp), value, timeoutMs);
  }

  async expectImage4WebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.image4Webp), timeoutMs);
  }

  async expectImage4WebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.image4Webp), timeoutMs);
  }

  async expectImage4WebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.image4Webp), timeoutMs);
  }

  async expectImage4WebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.image4Webp), timeoutMs);
  }

  async expectImage4WebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.image4Webp), timeoutMs);
  }

  async expectImage4WebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.image4Webp), count, timeoutMs);
  }

  async scrollImage4WebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.image4Webp));
  }

  async clickBehindTheBroadcastHow(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.behindTheBroadcastHow));
  }

  async doubleClickBehindTheBroadcastHow(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.behindTheBroadcastHow));
  }

  async longPressBehindTheBroadcastHow(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.behindTheBroadcastHow));
  }

  async expectBehindTheBroadcastHowHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.behindTheBroadcastHow), timeoutMs);
  }

  async expectBehindTheBroadcastHowText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.behindTheBroadcastHow), expected, timeoutMs);
  }

  async expectBehindTheBroadcastHowContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.behindTheBroadcastHow), substring, timeoutMs);
  }

  async expectBehindTheBroadcastHowValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.behindTheBroadcastHow), value, timeoutMs);
  }

  async expectBehindTheBroadcastHowEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.behindTheBroadcastHow), timeoutMs);
  }

  async expectBehindTheBroadcastHowDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.behindTheBroadcastHow), timeoutMs);
  }

  async expectBehindTheBroadcastHowChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.behindTheBroadcastHow), timeoutMs);
  }

  async expectBehindTheBroadcastHowUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.behindTheBroadcastHow), timeoutMs);
  }

  async expectBehindTheBroadcastHowFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.behindTheBroadcastHow), timeoutMs);
  }

  async expectBehindTheBroadcastHowCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.behindTheBroadcastHow), count, timeoutMs);
  }

  async scrollBehindTheBroadcastHowIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.behindTheBroadcastHow));
  }

  async doubleClickLinkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeri(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeri));
  }

  async longPressLinkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeri(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeri));
  }

  async expectLinkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeriHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeri), timeoutMs);
  }

  async expectLinkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeriText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeri), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeriContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeri), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeriValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeri), value, timeoutMs);
  }

  async expectLinkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeriEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeri), timeoutMs);
  }

  async expectLinkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeriDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeri), timeoutMs);
  }

  async expectLinkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeriChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeri), timeoutMs);
  }

  async expectLinkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeriUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeri), timeoutMs);
  }

  async expectLinkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeriFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeri), timeoutMs);
  }

  async expectLinkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeriCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeri), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeriIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalAdVsAdxSeriesAxientDigitalAdVsAdxSeri));
  }

  async doubleClickAxientDigitalBlogHeaderJpeg(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.axientDigitalBlogHeaderJpeg));
  }

  async longPressAxientDigitalBlogHeaderJpeg(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.axientDigitalBlogHeaderJpeg));
  }

  async expectAxientDigitalBlogHeaderJpegHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.axientDigitalBlogHeaderJpeg), timeoutMs);
  }

  async expectAxientDigitalBlogHeaderJpegText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.axientDigitalBlogHeaderJpeg), expected, timeoutMs);
  }

  async expectAxientDigitalBlogHeaderJpegContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.axientDigitalBlogHeaderJpeg), substring, timeoutMs);
  }

  async expectAxientDigitalBlogHeaderJpegValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.axientDigitalBlogHeaderJpeg), value, timeoutMs);
  }

  async expectAxientDigitalBlogHeaderJpegEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.axientDigitalBlogHeaderJpeg), timeoutMs);
  }

  async expectAxientDigitalBlogHeaderJpegDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.axientDigitalBlogHeaderJpeg), timeoutMs);
  }

  async expectAxientDigitalBlogHeaderJpegChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.axientDigitalBlogHeaderJpeg), timeoutMs);
  }

  async expectAxientDigitalBlogHeaderJpegUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.axientDigitalBlogHeaderJpeg), timeoutMs);
  }

  async expectAxientDigitalBlogHeaderJpegFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.axientDigitalBlogHeaderJpeg), timeoutMs);
  }

  async expectAxientDigitalBlogHeaderJpegCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.axientDigitalBlogHeaderJpeg), count, timeoutMs);
  }

  async scrollAxientDigitalBlogHeaderJpegIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.axientDigitalBlogHeaderJpeg));
  }

  async clickAxientDigitalAdVs(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.axientDigitalAdVs));
  }

  async doubleClickAxientDigitalAdVs(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.axientDigitalAdVs));
  }

  async longPressAxientDigitalAdVs(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.axientDigitalAdVs));
  }

  async expectAxientDigitalAdVsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.axientDigitalAdVs), timeoutMs);
  }

  async expectAxientDigitalAdVsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.axientDigitalAdVs), expected, timeoutMs);
  }

  async expectAxientDigitalAdVsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.axientDigitalAdVs), substring, timeoutMs);
  }

  async expectAxientDigitalAdVsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.axientDigitalAdVs), value, timeoutMs);
  }

  async expectAxientDigitalAdVsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.axientDigitalAdVs), timeoutMs);
  }

  async expectAxientDigitalAdVsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.axientDigitalAdVs), timeoutMs);
  }

  async expectAxientDigitalAdVsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.axientDigitalAdVs), timeoutMs);
  }

  async expectAxientDigitalAdVsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.axientDigitalAdVs), timeoutMs);
  }

  async expectAxientDigitalAdVsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.axientDigitalAdVs), timeoutMs);
  }

  async expectAxientDigitalAdVsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.axientDigitalAdVs), count, timeoutMs);
  }

  async scrollAxientDigitalAdVsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.axientDigitalAdVs));
  }

  async doubleClickLinkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTel(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTel));
  }

  async longPressLinkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTel(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTel));
  }

  async expectLinkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTelHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTel), timeoutMs);
  }

  async expectLinkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTelText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTel), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTelContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTel), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTelValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTel), value, timeoutMs);
  }

  async expectLinkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTelEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTel), timeoutMs);
  }

  async expectLinkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTelDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTel), timeoutMs);
  }

  async expectLinkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTelChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTel), timeoutMs);
  }

  async expectLinkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTelUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTel), timeoutMs);
  }

  async expectLinkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTelFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTel), timeoutMs);
  }

  async expectLinkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTelCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTel), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTelIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsHearWhatTheMetersCantTellYouWithWavetoolHearWhatTheMetersCanTTel));
  }

  async doubleClickWavetool4TheaterA2IPadStageHorizontalJpeg(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.wavetool4TheaterA2IPadStageHorizontalJpeg));
  }

  async longPressWavetool4TheaterA2IPadStageHorizontalJpeg(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.wavetool4TheaterA2IPadStageHorizontalJpeg));
  }

  async expectWavetool4TheaterA2IPadStageHorizontalJpegHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.wavetool4TheaterA2IPadStageHorizontalJpeg), timeoutMs);
  }

  async expectWavetool4TheaterA2IPadStageHorizontalJpegText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.wavetool4TheaterA2IPadStageHorizontalJpeg), expected, timeoutMs);
  }

  async expectWavetool4TheaterA2IPadStageHorizontalJpegContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.wavetool4TheaterA2IPadStageHorizontalJpeg), substring, timeoutMs);
  }

  async expectWavetool4TheaterA2IPadStageHorizontalJpegValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.wavetool4TheaterA2IPadStageHorizontalJpeg), value, timeoutMs);
  }

  async expectWavetool4TheaterA2IPadStageHorizontalJpegEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.wavetool4TheaterA2IPadStageHorizontalJpeg), timeoutMs);
  }

  async expectWavetool4TheaterA2IPadStageHorizontalJpegDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.wavetool4TheaterA2IPadStageHorizontalJpeg), timeoutMs);
  }

  async expectWavetool4TheaterA2IPadStageHorizontalJpegChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.wavetool4TheaterA2IPadStageHorizontalJpeg), timeoutMs);
  }

  async expectWavetool4TheaterA2IPadStageHorizontalJpegUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.wavetool4TheaterA2IPadStageHorizontalJpeg), timeoutMs);
  }

  async expectWavetool4TheaterA2IPadStageHorizontalJpegFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.wavetool4TheaterA2IPadStageHorizontalJpeg), timeoutMs);
  }

  async expectWavetool4TheaterA2IPadStageHorizontalJpegCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.wavetool4TheaterA2IPadStageHorizontalJpeg), count, timeoutMs);
  }

  async scrollWavetool4TheaterA2IPadStageHorizontalJpegIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.wavetool4TheaterA2IPadStageHorizontalJpeg));
  }

  async clickHearWhatTheMeters(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.hearWhatTheMeters));
  }

  async doubleClickHearWhatTheMeters(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.hearWhatTheMeters));
  }

  async longPressHearWhatTheMeters(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.hearWhatTheMeters));
  }

  async expectHearWhatTheMetersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.hearWhatTheMeters), timeoutMs);
  }

  async expectHearWhatTheMetersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.hearWhatTheMeters), expected, timeoutMs);
  }

  async expectHearWhatTheMetersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.hearWhatTheMeters), substring, timeoutMs);
  }

  async expectHearWhatTheMetersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.hearWhatTheMeters), value, timeoutMs);
  }

  async expectHearWhatTheMetersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.hearWhatTheMeters), timeoutMs);
  }

  async expectHearWhatTheMetersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.hearWhatTheMeters), timeoutMs);
  }

  async expectHearWhatTheMetersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.hearWhatTheMeters), timeoutMs);
  }

  async expectHearWhatTheMetersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.hearWhatTheMeters), timeoutMs);
  }

  async expectHearWhatTheMetersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.hearWhatTheMeters), timeoutMs);
  }

  async expectHearWhatTheMetersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.hearWhatTheMeters), count, timeoutMs);
  }

  async scrollHearWhatTheMetersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.hearWhatTheMeters));
  }

  async doubleClickLinkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4Wha(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4Wha));
  }

  async longPressLinkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4Wha(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4Wha));
  }

  async expectLinkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4WhaHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4Wha), timeoutMs);
  }

  async expectLinkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4WhaText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4Wha), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4WhaContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4Wha), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4WhaValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4Wha), value, timeoutMs);
  }

  async expectLinkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4WhaEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4Wha), timeoutMs);
  }

  async expectLinkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4WhaDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4Wha), timeoutMs);
  }

  async expectLinkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4WhaChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4Wha), timeoutMs);
  }

  async expectLinkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4WhaUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4Wha), timeoutMs);
  }

  async expectLinkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4WhaFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4Wha), timeoutMs);
  }

  async expectLinkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4WhaCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4Wha), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4WhaIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsWavetool3VsWavetool4WhatsNewAndWhyItMattersWavetool3VsWavetool4Wha));
  }

  async doubleClickWavetool4TheaterA2DesktopOvershoulder01Jpeg(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.wavetool4TheaterA2DesktopOvershoulder01Jpeg));
  }

  async longPressWavetool4TheaterA2DesktopOvershoulder01Jpeg(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.wavetool4TheaterA2DesktopOvershoulder01Jpeg));
  }

  async expectWavetool4TheaterA2DesktopOvershoulder01JpegHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.wavetool4TheaterA2DesktopOvershoulder01Jpeg), timeoutMs);
  }

  async expectWavetool4TheaterA2DesktopOvershoulder01JpegText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.wavetool4TheaterA2DesktopOvershoulder01Jpeg), expected, timeoutMs);
  }

  async expectWavetool4TheaterA2DesktopOvershoulder01JpegContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.wavetool4TheaterA2DesktopOvershoulder01Jpeg), substring, timeoutMs);
  }

  async expectWavetool4TheaterA2DesktopOvershoulder01JpegValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.wavetool4TheaterA2DesktopOvershoulder01Jpeg), value, timeoutMs);
  }

  async expectWavetool4TheaterA2DesktopOvershoulder01JpegEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.wavetool4TheaterA2DesktopOvershoulder01Jpeg), timeoutMs);
  }

  async expectWavetool4TheaterA2DesktopOvershoulder01JpegDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.wavetool4TheaterA2DesktopOvershoulder01Jpeg), timeoutMs);
  }

  async expectWavetool4TheaterA2DesktopOvershoulder01JpegChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.wavetool4TheaterA2DesktopOvershoulder01Jpeg), timeoutMs);
  }

  async expectWavetool4TheaterA2DesktopOvershoulder01JpegUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.wavetool4TheaterA2DesktopOvershoulder01Jpeg), timeoutMs);
  }

  async expectWavetool4TheaterA2DesktopOvershoulder01JpegFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.wavetool4TheaterA2DesktopOvershoulder01Jpeg), timeoutMs);
  }

  async expectWavetool4TheaterA2DesktopOvershoulder01JpegCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.wavetool4TheaterA2DesktopOvershoulder01Jpeg), count, timeoutMs);
  }

  async scrollWavetool4TheaterA2DesktopOvershoulder01JpegIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.wavetool4TheaterA2DesktopOvershoulder01Jpeg));
  }

  async clickWavetool3VsWavetool(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.wavetool3VsWavetool));
  }

  async doubleClickWavetool3VsWavetool(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.wavetool3VsWavetool));
  }

  async longPressWavetool3VsWavetool(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.wavetool3VsWavetool));
  }

  async expectWavetool3VsWavetoolHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.wavetool3VsWavetool), timeoutMs);
  }

  async expectWavetool3VsWavetoolText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.wavetool3VsWavetool), expected, timeoutMs);
  }

  async expectWavetool3VsWavetoolContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.wavetool3VsWavetool), substring, timeoutMs);
  }

  async expectWavetool3VsWavetoolValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.wavetool3VsWavetool), value, timeoutMs);
  }

  async expectWavetool3VsWavetoolEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.wavetool3VsWavetool), timeoutMs);
  }

  async expectWavetool3VsWavetoolDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.wavetool3VsWavetool), timeoutMs);
  }

  async expectWavetool3VsWavetoolChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.wavetool3VsWavetool), timeoutMs);
  }

  async expectWavetool3VsWavetoolUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.wavetool3VsWavetool), timeoutMs);
  }

  async expectWavetool3VsWavetoolFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.wavetool3VsWavetool), timeoutMs);
  }

  async expectWavetool3VsWavetoolCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.wavetool3VsWavetool), count, timeoutMs);
  }

  async scrollWavetool3VsWavetoolIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.wavetool3VsWavetool));
  }

  async doubleClickLinkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWh(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWh));
  }

  async longPressLinkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWh(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWh));
  }

  async expectLinkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWhHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWh), timeoutMs);
  }

  async expectLinkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWhText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWh), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWhContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWh), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWhValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWh), value, timeoutMs);
  }

  async expectLinkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWhEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWh), timeoutMs);
  }

  async expectLinkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWhDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWh), timeoutMs);
  }

  async expectLinkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWhChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWh), timeoutMs);
  }

  async expectLinkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWhUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWh), timeoutMs);
  }

  async expectLinkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWhFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWh), timeoutMs);
  }

  async expectLinkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWhCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWh), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWhIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsActionIsolatorIsChangingWhatLiveSportsBroadcastsSoundLikeActionIsolatorIsChangingWh));
  }

  async doubleClickActionIsolatorHockeyImageJpeg(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.actionIsolatorHockeyImageJpeg));
  }

  async longPressActionIsolatorHockeyImageJpeg(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.actionIsolatorHockeyImageJpeg));
  }

  async expectActionIsolatorHockeyImageJpegHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.actionIsolatorHockeyImageJpeg), timeoutMs);
  }

  async expectActionIsolatorHockeyImageJpegText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.actionIsolatorHockeyImageJpeg), expected, timeoutMs);
  }

  async expectActionIsolatorHockeyImageJpegContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.actionIsolatorHockeyImageJpeg), substring, timeoutMs);
  }

  async expectActionIsolatorHockeyImageJpegValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.actionIsolatorHockeyImageJpeg), value, timeoutMs);
  }

  async expectActionIsolatorHockeyImageJpegEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.actionIsolatorHockeyImageJpeg), timeoutMs);
  }

  async expectActionIsolatorHockeyImageJpegDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.actionIsolatorHockeyImageJpeg), timeoutMs);
  }

  async expectActionIsolatorHockeyImageJpegChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.actionIsolatorHockeyImageJpeg), timeoutMs);
  }

  async expectActionIsolatorHockeyImageJpegUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.actionIsolatorHockeyImageJpeg), timeoutMs);
  }

  async expectActionIsolatorHockeyImageJpegFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.actionIsolatorHockeyImageJpeg), timeoutMs);
  }

  async expectActionIsolatorHockeyImageJpegCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.actionIsolatorHockeyImageJpeg), count, timeoutMs);
  }

  async scrollActionIsolatorHockeyImageJpegIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.actionIsolatorHockeyImageJpeg));
  }

  async clickActionIsolatorIsChanging(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.actionIsolatorIsChanging));
  }

  async doubleClickActionIsolatorIsChanging(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.actionIsolatorIsChanging));
  }

  async longPressActionIsolatorIsChanging(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.actionIsolatorIsChanging));
  }

  async expectActionIsolatorIsChangingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.actionIsolatorIsChanging), timeoutMs);
  }

  async expectActionIsolatorIsChangingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.actionIsolatorIsChanging), expected, timeoutMs);
  }

  async expectActionIsolatorIsChangingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.actionIsolatorIsChanging), substring, timeoutMs);
  }

  async expectActionIsolatorIsChangingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.actionIsolatorIsChanging), value, timeoutMs);
  }

  async expectActionIsolatorIsChangingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.actionIsolatorIsChanging), timeoutMs);
  }

  async expectActionIsolatorIsChangingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.actionIsolatorIsChanging), timeoutMs);
  }

  async expectActionIsolatorIsChangingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.actionIsolatorIsChanging), timeoutMs);
  }

  async expectActionIsolatorIsChangingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.actionIsolatorIsChanging), timeoutMs);
  }

  async expectActionIsolatorIsChangingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.actionIsolatorIsChanging), timeoutMs);
  }

  async expectActionIsolatorIsChangingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.actionIsolatorIsChanging), count, timeoutMs);
  }

  async scrollActionIsolatorIsChangingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.actionIsolatorIsChanging));
  }

  async doubleClickLinkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplication(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplication));
  }

  async longPressLinkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplication(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplication));
  }

  async expectLinkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplication), timeoutMs);
  }

  async expectLinkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplication), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplication), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplication), value, timeoutMs);
  }

  async expectLinkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplication), timeoutMs);
  }

  async expectLinkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplication), timeoutMs);
  }

  async expectLinkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplication), timeoutMs);
  }

  async expectLinkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplication), timeoutMs);
  }

  async expectLinkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplication), timeoutMs);
  }

  async expectLinkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplication), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplication));
  }

  async doubleClickAdpsmFirmwareMay2026Social1920x10802Jpeg(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.adpsmFirmwareMay2026Social1920x10802Jpeg));
  }

  async longPressAdpsmFirmwareMay2026Social1920x10802Jpeg(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.adpsmFirmwareMay2026Social1920x10802Jpeg));
  }

  async expectAdpsmFirmwareMay2026Social1920x10802JpegHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.adpsmFirmwareMay2026Social1920x10802Jpeg), timeoutMs);
  }

  async expectAdpsmFirmwareMay2026Social1920x10802JpegText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.adpsmFirmwareMay2026Social1920x10802Jpeg), expected, timeoutMs);
  }

  async expectAdpsmFirmwareMay2026Social1920x10802JpegContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.adpsmFirmwareMay2026Social1920x10802Jpeg), substring, timeoutMs);
  }

  async expectAdpsmFirmwareMay2026Social1920x10802JpegValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.adpsmFirmwareMay2026Social1920x10802Jpeg), value, timeoutMs);
  }

  async expectAdpsmFirmwareMay2026Social1920x10802JpegEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.adpsmFirmwareMay2026Social1920x10802Jpeg), timeoutMs);
  }

  async expectAdpsmFirmwareMay2026Social1920x10802JpegDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.adpsmFirmwareMay2026Social1920x10802Jpeg), timeoutMs);
  }

  async expectAdpsmFirmwareMay2026Social1920x10802JpegChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.adpsmFirmwareMay2026Social1920x10802Jpeg), timeoutMs);
  }

  async expectAdpsmFirmwareMay2026Social1920x10802JpegUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.adpsmFirmwareMay2026Social1920x10802Jpeg), timeoutMs);
  }

  async expectAdpsmFirmwareMay2026Social1920x10802JpegFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.adpsmFirmwareMay2026Social1920x10802Jpeg), timeoutMs);
  }

  async expectAdpsmFirmwareMay2026Social1920x10802JpegCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.adpsmFirmwareMay2026Social1920x10802Jpeg), count, timeoutMs);
  }

  async scrollAdpsmFirmwareMay2026Social1920x10802JpegIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.adpsmFirmwareMay2026Social1920x10802Jpeg));
  }

  async clickAxientDigitalPsmTransmission(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.axientDigitalPsmTransmission));
  }

  async doubleClickAxientDigitalPsmTransmission(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.axientDigitalPsmTransmission));
  }

  async longPressAxientDigitalPsmTransmission(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.axientDigitalPsmTransmission));
  }

  async expectAxientDigitalPsmTransmissionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.axientDigitalPsmTransmission), timeoutMs);
  }

  async expectAxientDigitalPsmTransmissionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.axientDigitalPsmTransmission), expected, timeoutMs);
  }

  async expectAxientDigitalPsmTransmissionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.axientDigitalPsmTransmission), substring, timeoutMs);
  }

  async expectAxientDigitalPsmTransmissionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.axientDigitalPsmTransmission), value, timeoutMs);
  }

  async expectAxientDigitalPsmTransmissionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.axientDigitalPsmTransmission), timeoutMs);
  }

  async expectAxientDigitalPsmTransmissionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.axientDigitalPsmTransmission), timeoutMs);
  }

  async expectAxientDigitalPsmTransmissionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.axientDigitalPsmTransmission), timeoutMs);
  }

  async expectAxientDigitalPsmTransmissionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.axientDigitalPsmTransmission), timeoutMs);
  }

  async expectAxientDigitalPsmTransmissionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.axientDigitalPsmTransmission), timeoutMs);
  }

  async expectAxientDigitalPsmTransmissionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.axientDigitalPsmTransmission), count, timeoutMs);
  }

  async scrollAxientDigitalPsmTransmissionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.axientDigitalPsmTransmission));
  }

  async doubleClickLinkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationLink));
  }

  async longPressLinkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationLink));
  }

  async expectLinkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationLink), timeoutMs);
  }

  async expectLinkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationLink), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationLink), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationLink), value, timeoutMs);
  }

  async expectLinkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationLink), timeoutMs);
  }

  async expectLinkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationLink), timeoutMs);
  }

  async expectLinkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationLink), timeoutMs);
  }

  async expectLinkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationLink), timeoutMs);
  }

  async expectLinkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationLink), timeoutMs);
  }

  async expectLinkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationLink), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsAxientDigitalPsmTransmissionModesVersatileSolutionsForEveryApplicationLink));
  }

  async doubleClickLinkToEnInInsightsBroadcastBuyingGuideChoosingTheBestBroadcastAu(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsBroadcastBuyingGuideChoosingTheBestBroadcastAu));
  }

  async longPressLinkToEnInInsightsBroadcastBuyingGuideChoosingTheBestBroadcastAu(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsBroadcastBuyingGuideChoosingTheBestBroadcastAu));
  }

  async expectLinkToEnInInsightsBroadcastBuyingGuideChoosingTheBestBroadcastAuHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInInsightsBroadcastBuyingGuideChoosingTheBestBroadcastAu), timeoutMs);
  }

  async expectLinkToEnInInsightsBroadcastBuyingGuideChoosingTheBestBroadcastAuText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInInsightsBroadcastBuyingGuideChoosingTheBestBroadcastAu), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsBroadcastBuyingGuideChoosingTheBestBroadcastAuContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInInsightsBroadcastBuyingGuideChoosingTheBestBroadcastAu), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsBroadcastBuyingGuideChoosingTheBestBroadcastAuValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInInsightsBroadcastBuyingGuideChoosingTheBestBroadcastAu), value, timeoutMs);
  }

  async expectLinkToEnInInsightsBroadcastBuyingGuideChoosingTheBestBroadcastAuEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInInsightsBroadcastBuyingGuideChoosingTheBestBroadcastAu), timeoutMs);
  }

  async expectLinkToEnInInsightsBroadcastBuyingGuideChoosingTheBestBroadcastAuDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInInsightsBroadcastBuyingGuideChoosingTheBestBroadcastAu), timeoutMs);
  }

  async expectLinkToEnInInsightsBroadcastBuyingGuideChoosingTheBestBroadcastAuChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInInsightsBroadcastBuyingGuideChoosingTheBestBroadcastAu), timeoutMs);
  }

  async expectLinkToEnInInsightsBroadcastBuyingGuideChoosingTheBestBroadcastAuUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInInsightsBroadcastBuyingGuideChoosingTheBestBroadcastAu), timeoutMs);
  }

  async expectLinkToEnInInsightsBroadcastBuyingGuideChoosingTheBestBroadcastAuFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInInsightsBroadcastBuyingGuideChoosingTheBestBroadcastAu), timeoutMs);
  }

  async expectLinkToEnInInsightsBroadcastBuyingGuideChoosingTheBestBroadcastAuCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInInsightsBroadcastBuyingGuideChoosingTheBestBroadcastAu), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsBroadcastBuyingGuideChoosingTheBestBroadcastAuIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsBroadcastBuyingGuideChoosingTheBestBroadcastAu));
  }

  async doubleClickTvStudio18242DesatRgbHrJpeg(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.tvStudio18242DesatRgbHrJpeg));
  }

  async longPressTvStudio18242DesatRgbHrJpeg(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.tvStudio18242DesatRgbHrJpeg));
  }

  async expectTvStudio18242DesatRgbHrJpegHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.tvStudio18242DesatRgbHrJpeg), timeoutMs);
  }

  async expectTvStudio18242DesatRgbHrJpegText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.tvStudio18242DesatRgbHrJpeg), expected, timeoutMs);
  }

  async expectTvStudio18242DesatRgbHrJpegContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.tvStudio18242DesatRgbHrJpeg), substring, timeoutMs);
  }

  async expectTvStudio18242DesatRgbHrJpegValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.tvStudio18242DesatRgbHrJpeg), value, timeoutMs);
  }

  async expectTvStudio18242DesatRgbHrJpegEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.tvStudio18242DesatRgbHrJpeg), timeoutMs);
  }

  async expectTvStudio18242DesatRgbHrJpegDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.tvStudio18242DesatRgbHrJpeg), timeoutMs);
  }

  async expectTvStudio18242DesatRgbHrJpegChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.tvStudio18242DesatRgbHrJpeg), timeoutMs);
  }

  async expectTvStudio18242DesatRgbHrJpegUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.tvStudio18242DesatRgbHrJpeg), timeoutMs);
  }

  async expectTvStudio18242DesatRgbHrJpegFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.tvStudio18242DesatRgbHrJpeg), timeoutMs);
  }

  async expectTvStudio18242DesatRgbHrJpegCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.tvStudio18242DesatRgbHrJpeg), count, timeoutMs);
  }

  async scrollTvStudio18242DesatRgbHrJpegIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.tvStudio18242DesatRgbHrJpeg));
  }

  async clickChoosingTheBestBroadcast(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.choosingTheBestBroadcast));
  }

  async doubleClickChoosingTheBestBroadcast(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.choosingTheBestBroadcast));
  }

  async longPressChoosingTheBestBroadcast(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.choosingTheBestBroadcast));
  }

  async expectChoosingTheBestBroadcastHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.choosingTheBestBroadcast), timeoutMs);
  }

  async expectChoosingTheBestBroadcastText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.choosingTheBestBroadcast), expected, timeoutMs);
  }

  async expectChoosingTheBestBroadcastContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.choosingTheBestBroadcast), substring, timeoutMs);
  }

  async expectChoosingTheBestBroadcastValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.choosingTheBestBroadcast), value, timeoutMs);
  }

  async expectChoosingTheBestBroadcastEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.choosingTheBestBroadcast), timeoutMs);
  }

  async expectChoosingTheBestBroadcastDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.choosingTheBestBroadcast), timeoutMs);
  }

  async expectChoosingTheBestBroadcastChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.choosingTheBestBroadcast), timeoutMs);
  }

  async expectChoosingTheBestBroadcastUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.choosingTheBestBroadcast), timeoutMs);
  }

  async expectChoosingTheBestBroadcastFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.choosingTheBestBroadcast), timeoutMs);
  }

  async expectChoosingTheBestBroadcastCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.choosingTheBestBroadcast), count, timeoutMs);
  }

  async scrollChoosingTheBestBroadcastIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.choosingTheBestBroadcast));
  }

  async doubleClickLinkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreams(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreams));
  }

  async longPressLinkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreams(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreams));
  }

  async expectLinkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreams), timeoutMs);
  }

  async expectLinkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreams), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreams), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreams), value, timeoutMs);
  }

  async expectLinkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreams), timeoutMs);
  }

  async expectLinkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreams), timeoutMs);
  }

  async expectLinkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreams), timeoutMs);
  }

  async expectLinkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreams), timeoutMs);
  }

  async expectLinkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreams), timeoutMs);
  }

  async expectLinkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreams), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreams));
  }

  async doubleClickDCA901HoWBlog1920x10801Jpeg(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.dCA901HoWBlog1920x10801Jpeg));
  }

  async longPressDCA901HoWBlog1920x10801Jpeg(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.dCA901HoWBlog1920x10801Jpeg));
  }

  async expectDCA901HoWBlog1920x10801JpegHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.dCA901HoWBlog1920x10801Jpeg), timeoutMs);
  }

  async expectDCA901HoWBlog1920x10801JpegText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.dCA901HoWBlog1920x10801Jpeg), expected, timeoutMs);
  }

  async expectDCA901HoWBlog1920x10801JpegContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.dCA901HoWBlog1920x10801Jpeg), substring, timeoutMs);
  }

  async expectDCA901HoWBlog1920x10801JpegValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.dCA901HoWBlog1920x10801Jpeg), value, timeoutMs);
  }

  async expectDCA901HoWBlog1920x10801JpegEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.dCA901HoWBlog1920x10801Jpeg), timeoutMs);
  }

  async expectDCA901HoWBlog1920x10801JpegDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.dCA901HoWBlog1920x10801Jpeg), timeoutMs);
  }

  async expectDCA901HoWBlog1920x10801JpegChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.dCA901HoWBlog1920x10801Jpeg), timeoutMs);
  }

  async expectDCA901HoWBlog1920x10801JpegUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.dCA901HoWBlog1920x10801Jpeg), timeoutMs);
  }

  async expectDCA901HoWBlog1920x10801JpegFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.dCA901HoWBlog1920x10801Jpeg), timeoutMs);
  }

  async expectDCA901HoWBlog1920x10801JpegCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.dCA901HoWBlog1920x10801Jpeg), count, timeoutMs);
  }

  async scrollDCA901HoWBlog1920x10801JpegIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.dCA901HoWBlog1920x10801Jpeg));
  }

  async clickHowLeadingChurchesAre(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.howLeadingChurchesAre));
  }

  async doubleClickHowLeadingChurchesAre(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.howLeadingChurchesAre));
  }

  async longPressHowLeadingChurchesAre(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.howLeadingChurchesAre));
  }

  async expectHowLeadingChurchesAreHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.howLeadingChurchesAre), timeoutMs);
  }

  async expectHowLeadingChurchesAreText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.howLeadingChurchesAre), expected, timeoutMs);
  }

  async expectHowLeadingChurchesAreContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.howLeadingChurchesAre), substring, timeoutMs);
  }

  async expectHowLeadingChurchesAreValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.howLeadingChurchesAre), value, timeoutMs);
  }

  async expectHowLeadingChurchesAreEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.howLeadingChurchesAre), timeoutMs);
  }

  async expectHowLeadingChurchesAreDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.howLeadingChurchesAre), timeoutMs);
  }

  async expectHowLeadingChurchesAreChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.howLeadingChurchesAre), timeoutMs);
  }

  async expectHowLeadingChurchesAreUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.howLeadingChurchesAre), timeoutMs);
  }

  async expectHowLeadingChurchesAreFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.howLeadingChurchesAre), timeoutMs);
  }

  async expectHowLeadingChurchesAreCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.howLeadingChurchesAre), count, timeoutMs);
  }

  async scrollHowLeadingChurchesAreIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.howLeadingChurchesAre));
  }

  async doubleClickLinkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsLink));
  }

  async longPressLinkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsLink));
  }

  async expectLinkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsLink), timeoutMs);
  }

  async expectLinkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsLink), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsLink), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsLink), value, timeoutMs);
  }

  async expectLinkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsLink), timeoutMs);
  }

  async expectLinkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsLink), timeoutMs);
  }

  async expectLinkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsLink), timeoutMs);
  }

  async expectLinkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsLink), timeoutMs);
  }

  async expectLinkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsLink), timeoutMs);
  }

  async expectLinkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsLink), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsightsHowLeadingChurchesAreImprovingCongregationSoundCaptureInTheirLivestreamsLink));
  }

  async longPressPreviousSlidePreviousSlide(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.previousSlidePreviousSlide));
  }

  async expectPreviousSlidePreviousSlideHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.previousSlidePreviousSlide), timeoutMs);
  }

  async expectPreviousSlidePreviousSlideText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.previousSlidePreviousSlide), expected, timeoutMs);
  }

  async expectPreviousSlidePreviousSlideContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.previousSlidePreviousSlide), substring, timeoutMs);
  }

  async expectPreviousSlidePreviousSlideValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.previousSlidePreviousSlide), value, timeoutMs);
  }

  async expectPreviousSlidePreviousSlideEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.previousSlidePreviousSlide), timeoutMs);
  }

  async expectPreviousSlidePreviousSlideDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.previousSlidePreviousSlide), timeoutMs);
  }

  async expectPreviousSlidePreviousSlideChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.previousSlidePreviousSlide), timeoutMs);
  }

  async expectPreviousSlidePreviousSlideUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.previousSlidePreviousSlide), timeoutMs);
  }

  async expectPreviousSlidePreviousSlideFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.previousSlidePreviousSlide), timeoutMs);
  }

  async expectPreviousSlidePreviousSlideCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.previousSlidePreviousSlide), count, timeoutMs);
  }

  async scrollPreviousSlidePreviousSlideIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.previousSlidePreviousSlide));
  }

  async longPressNextSlideNextSlide(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.nextSlideNextSlide));
  }

  async expectNextSlideNextSlideHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.nextSlideNextSlide), timeoutMs);
  }

  async expectNextSlideNextSlideText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.nextSlideNextSlide), expected, timeoutMs);
  }

  async expectNextSlideNextSlideContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.nextSlideNextSlide), substring, timeoutMs);
  }

  async expectNextSlideNextSlideValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.nextSlideNextSlide), value, timeoutMs);
  }

  async expectNextSlideNextSlideEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.nextSlideNextSlide), timeoutMs);
  }

  async expectNextSlideNextSlideDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.nextSlideNextSlide), timeoutMs);
  }

  async expectNextSlideNextSlideChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.nextSlideNextSlide), timeoutMs);
  }

  async expectNextSlideNextSlideUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.nextSlideNextSlide), timeoutMs);
  }

  async expectNextSlideNextSlideFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.nextSlideNextSlide), timeoutMs);
  }

  async expectNextSlideNextSlideCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.nextSlideNextSlide), count, timeoutMs);
  }

  async scrollNextSlideNextSlideIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.nextSlideNextSlide));
  }

  async clickCheckOutTheLatest(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.checkOutTheLatest));
  }

  async doubleClickCheckOutTheLatest(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.checkOutTheLatest));
  }

  async longPressCheckOutTheLatest(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.checkOutTheLatest));
  }

  async expectCheckOutTheLatestHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.checkOutTheLatest), timeoutMs);
  }

  async expectCheckOutTheLatestText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.checkOutTheLatest), expected, timeoutMs);
  }

  async expectCheckOutTheLatestContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.checkOutTheLatest), substring, timeoutMs);
  }

  async expectCheckOutTheLatestValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.checkOutTheLatest), value, timeoutMs);
  }

  async expectCheckOutTheLatestEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.checkOutTheLatest), timeoutMs);
  }

  async expectCheckOutTheLatestDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.checkOutTheLatest), timeoutMs);
  }

  async expectCheckOutTheLatestChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.checkOutTheLatest), timeoutMs);
  }

  async expectCheckOutTheLatestUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.checkOutTheLatest), timeoutMs);
  }

  async expectCheckOutTheLatestFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.checkOutTheLatest), timeoutMs);
  }

  async expectCheckOutTheLatestCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.checkOutTheLatest), count, timeoutMs);
  }

  async scrollCheckOutTheLatestIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.checkOutTheLatest));
  }

  async doubleClickLinkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwards(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwards));
  }

  async longPressLinkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwards(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwards));
  }

  async expectLinkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwards), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwards), expected, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwards), substring, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwards), value, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwards), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwards), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwards), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwards), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwards), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwards), count, timeoutMs);
  }

  async scrollLinkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwards));
  }

  async doubleClickGettyImages2304863318Webp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.gettyImages2304863318Webp));
  }

  async longPressGettyImages2304863318Webp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.gettyImages2304863318Webp));
  }

  async expectGettyImages2304863318WebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.gettyImages2304863318Webp), timeoutMs);
  }

  async expectGettyImages2304863318WebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.gettyImages2304863318Webp), expected, timeoutMs);
  }

  async expectGettyImages2304863318WebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.gettyImages2304863318Webp), substring, timeoutMs);
  }

  async expectGettyImages2304863318WebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.gettyImages2304863318Webp), value, timeoutMs);
  }

  async expectGettyImages2304863318WebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.gettyImages2304863318Webp), timeoutMs);
  }

  async expectGettyImages2304863318WebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.gettyImages2304863318Webp), timeoutMs);
  }

  async expectGettyImages2304863318WebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.gettyImages2304863318Webp), timeoutMs);
  }

  async expectGettyImages2304863318WebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.gettyImages2304863318Webp), timeoutMs);
  }

  async expectGettyImages2304863318WebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.gettyImages2304863318Webp), timeoutMs);
  }

  async expectGettyImages2304863318WebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.gettyImages2304863318Webp), count, timeoutMs);
  }

  async scrollGettyImages2304863318WebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.gettyImages2304863318Webp));
  }

  async clickShureAxientDigitalPsm2(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.shureAxientDigitalPsm2));
  }

  async doubleClickShureAxientDigitalPsm2(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.shureAxientDigitalPsm2));
  }

  async longPressShureAxientDigitalPsm2(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.shureAxientDigitalPsm2));
  }

  async expectShureAxientDigitalPsm2Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.shureAxientDigitalPsm2), timeoutMs);
  }

  async expectShureAxientDigitalPsm2Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.shureAxientDigitalPsm2), expected, timeoutMs);
  }

  async expectShureAxientDigitalPsm2ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.shureAxientDigitalPsm2), substring, timeoutMs);
  }

  async expectShureAxientDigitalPsm2Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.shureAxientDigitalPsm2), value, timeoutMs);
  }

  async expectShureAxientDigitalPsm2Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.shureAxientDigitalPsm2), timeoutMs);
  }

  async expectShureAxientDigitalPsm2Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.shureAxientDigitalPsm2), timeoutMs);
  }

  async expectShureAxientDigitalPsm2Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.shureAxientDigitalPsm2), timeoutMs);
  }

  async expectShureAxientDigitalPsm2Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.shureAxientDigitalPsm2), timeoutMs);
  }

  async expectShureAxientDigitalPsm2Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.shureAxientDigitalPsm2), timeoutMs);
  }

  async expectShureAxientDigitalPsm2Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.shureAxientDigitalPsm2), count, timeoutMs);
  }

  async scrollShureAxientDigitalPsm2IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.shureAxientDigitalPsm2));
  }

  async doubleClickLinkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsLink));
  }

  async longPressLinkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsLink));
  }

  async expectLinkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsLink), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsLink), expected, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsLink), substring, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsLink), value, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsLink), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsLink), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsLink), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsLink), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsLink), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsLink), count, timeoutMs);
  }

  async scrollLinkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPsmPowersInEarMonitoringAtTheLatinGrammyAwardsLink));
  }

  async doubleClickLinkToEnInNewsroomShureAxientDigitalPowersEveryLeadVocalistAtThe60thCmaAwardsShureAxientDigitalPowersE(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPowersEveryLeadVocalistAtThe60thCmaAwardsShureAxientDigitalPowersE));
  }

  async longPressLinkToEnInNewsroomShureAxientDigitalPowersEveryLeadVocalistAtThe60thCmaAwardsShureAxientDigitalPowersE(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPowersEveryLeadVocalistAtThe60thCmaAwardsShureAxientDigitalPowersE));
  }

  async expectLinkToEnInNewsroomShureAxientDigitalPowersEveryLeadVocalistAtThe60thCmaAwardsShureAxientDigitalPowersEHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPowersEveryLeadVocalistAtThe60thCmaAwardsShureAxientDigitalPowersE), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureAxientDigitalPowersEveryLeadVocalistAtThe60thCmaAwardsShureAxientDigitalPowersEText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPowersEveryLeadVocalistAtThe60thCmaAwardsShureAxientDigitalPowersE), expected, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureAxientDigitalPowersEveryLeadVocalistAtThe60thCmaAwardsShureAxientDigitalPowersEContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPowersEveryLeadVocalistAtThe60thCmaAwardsShureAxientDigitalPowersE), substring, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureAxientDigitalPowersEveryLeadVocalistAtThe60thCmaAwardsShureAxientDigitalPowersEValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPowersEveryLeadVocalistAtThe60thCmaAwardsShureAxientDigitalPowersE), value, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureAxientDigitalPowersEveryLeadVocalistAtThe60thCmaAwardsShureAxientDigitalPowersEEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPowersEveryLeadVocalistAtThe60thCmaAwardsShureAxientDigitalPowersE), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureAxientDigitalPowersEveryLeadVocalistAtThe60thCmaAwardsShureAxientDigitalPowersEDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPowersEveryLeadVocalistAtThe60thCmaAwardsShureAxientDigitalPowersE), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureAxientDigitalPowersEveryLeadVocalistAtThe60thCmaAwardsShureAxientDigitalPowersEChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPowersEveryLeadVocalistAtThe60thCmaAwardsShureAxientDigitalPowersE), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureAxientDigitalPowersEveryLeadVocalistAtThe60thCmaAwardsShureAxientDigitalPowersEUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPowersEveryLeadVocalistAtThe60thCmaAwardsShureAxientDigitalPowersE), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureAxientDigitalPowersEveryLeadVocalistAtThe60thCmaAwardsShureAxientDigitalPowersEFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPowersEveryLeadVocalistAtThe60thCmaAwardsShureAxientDigitalPowersE), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureAxientDigitalPowersEveryLeadVocalistAtThe60thCmaAwardsShureAxientDigitalPowersECount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPowersEveryLeadVocalistAtThe60thCmaAwardsShureAxientDigitalPowersE), count, timeoutMs);
  }

  async scrollLinkToEnInNewsroomShureAxientDigitalPowersEveryLeadVocalistAtThe60thCmaAwardsShureAxientDigitalPowersEIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureAxientDigitalPowersEveryLeadVocalistAtThe60thCmaAwardsShureAxientDigitalPowersE));
  }

  async doubleClickGettyImages2305798594Webp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.gettyImages2305798594Webp));
  }

  async longPressGettyImages2305798594Webp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.gettyImages2305798594Webp));
  }

  async expectGettyImages2305798594WebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.gettyImages2305798594Webp), timeoutMs);
  }

  async expectGettyImages2305798594WebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.gettyImages2305798594Webp), expected, timeoutMs);
  }

  async expectGettyImages2305798594WebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.gettyImages2305798594Webp), substring, timeoutMs);
  }

  async expectGettyImages2305798594WebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.gettyImages2305798594Webp), value, timeoutMs);
  }

  async expectGettyImages2305798594WebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.gettyImages2305798594Webp), timeoutMs);
  }

  async expectGettyImages2305798594WebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.gettyImages2305798594Webp), timeoutMs);
  }

  async expectGettyImages2305798594WebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.gettyImages2305798594Webp), timeoutMs);
  }

  async expectGettyImages2305798594WebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.gettyImages2305798594Webp), timeoutMs);
  }

  async expectGettyImages2305798594WebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.gettyImages2305798594Webp), timeoutMs);
  }

  async expectGettyImages2305798594WebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.gettyImages2305798594Webp), count, timeoutMs);
  }

  async scrollGettyImages2305798594WebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.gettyImages2305798594Webp));
  }

  async clickShureAxientDigitalPowers(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.shureAxientDigitalPowers));
  }

  async doubleClickShureAxientDigitalPowers(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.shureAxientDigitalPowers));
  }

  async longPressShureAxientDigitalPowers(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.shureAxientDigitalPowers));
  }

  async expectShureAxientDigitalPowersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.shureAxientDigitalPowers), timeoutMs);
  }

  async expectShureAxientDigitalPowersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.shureAxientDigitalPowers), expected, timeoutMs);
  }

  async expectShureAxientDigitalPowersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.shureAxientDigitalPowers), substring, timeoutMs);
  }

  async expectShureAxientDigitalPowersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.shureAxientDigitalPowers), value, timeoutMs);
  }

  async expectShureAxientDigitalPowersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.shureAxientDigitalPowers), timeoutMs);
  }

  async expectShureAxientDigitalPowersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.shureAxientDigitalPowers), timeoutMs);
  }

  async expectShureAxientDigitalPowersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.shureAxientDigitalPowers), timeoutMs);
  }

  async expectShureAxientDigitalPowersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.shureAxientDigitalPowers), timeoutMs);
  }

  async expectShureAxientDigitalPowersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.shureAxientDigitalPowers), timeoutMs);
  }

  async expectShureAxientDigitalPowersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.shureAxientDigitalPowers), count, timeoutMs);
  }

  async scrollShureAxientDigitalPowersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.shureAxientDigitalPowers));
  }

  async doubleClickLinkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophones));
  }

  async longPressLinkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophones));
  }

  async expectLinkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophones), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophones), expected, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophones), substring, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophones), value, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophones), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophones), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophones), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophones), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophones), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophones), count, timeoutMs);
  }

  async scrollLinkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophones));
  }

  async doubleClickMV360MV360FamilyHeroForestWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.mV360MV360FamilyHeroForestWebp));
  }

  async longPressMV360MV360FamilyHeroForestWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.mV360MV360FamilyHeroForestWebp));
  }

  async expectMV360MV360FamilyHeroForestWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.mV360MV360FamilyHeroForestWebp), timeoutMs);
  }

  async expectMV360MV360FamilyHeroForestWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.mV360MV360FamilyHeroForestWebp), expected, timeoutMs);
  }

  async expectMV360MV360FamilyHeroForestWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.mV360MV360FamilyHeroForestWebp), substring, timeoutMs);
  }

  async expectMV360MV360FamilyHeroForestWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.mV360MV360FamilyHeroForestWebp), value, timeoutMs);
  }

  async expectMV360MV360FamilyHeroForestWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.mV360MV360FamilyHeroForestWebp), timeoutMs);
  }

  async expectMV360MV360FamilyHeroForestWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.mV360MV360FamilyHeroForestWebp), timeoutMs);
  }

  async expectMV360MV360FamilyHeroForestWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.mV360MV360FamilyHeroForestWebp), timeoutMs);
  }

  async expectMV360MV360FamilyHeroForestWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.mV360MV360FamilyHeroForestWebp), timeoutMs);
  }

  async expectMV360MV360FamilyHeroForestWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.mV360MV360FamilyHeroForestWebp), timeoutMs);
  }

  async expectMV360MV360FamilyHeroForestWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.mV360MV360FamilyHeroForestWebp), count, timeoutMs);
  }

  async scrollMV360MV360FamilyHeroForestWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.mV360MV360FamilyHeroForestWebp));
  }

  async clickImmersiveSoundForEveryone(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.immersiveSoundForEveryone));
  }

  async doubleClickImmersiveSoundForEveryone(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.immersiveSoundForEveryone));
  }

  async longPressImmersiveSoundForEveryone(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.immersiveSoundForEveryone));
  }

  async expectImmersiveSoundForEveryoneHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.immersiveSoundForEveryone), timeoutMs);
  }

  async expectImmersiveSoundForEveryoneText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.immersiveSoundForEveryone), expected, timeoutMs);
  }

  async expectImmersiveSoundForEveryoneContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.immersiveSoundForEveryone), substring, timeoutMs);
  }

  async expectImmersiveSoundForEveryoneValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.immersiveSoundForEveryone), value, timeoutMs);
  }

  async expectImmersiveSoundForEveryoneEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.immersiveSoundForEveryone), timeoutMs);
  }

  async expectImmersiveSoundForEveryoneDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.immersiveSoundForEveryone), timeoutMs);
  }

  async expectImmersiveSoundForEveryoneChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.immersiveSoundForEveryone), timeoutMs);
  }

  async expectImmersiveSoundForEveryoneUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.immersiveSoundForEveryone), timeoutMs);
  }

  async expectImmersiveSoundForEveryoneFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.immersiveSoundForEveryone), timeoutMs);
  }

  async expectImmersiveSoundForEveryoneCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.immersiveSoundForEveryone), count, timeoutMs);
  }

  async scrollImmersiveSoundForEveryoneIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.immersiveSoundForEveryone));
  }

  async doubleClickLinkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesLink));
  }

  async longPressLinkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesLink));
  }

  async expectLinkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesLink), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesLink), expected, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesLink), substring, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesLink), value, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesLink), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesLink), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesLink), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesLink), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesLink), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesLink), count, timeoutMs);
  }

  async scrollLinkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureLaunchesMv360AndPreviewsMv360PlusSpatialAudioMicrophonesLink));
  }

  async doubleClickLinkToEnInNewsroomShure2026HolidayGiftGuideShureS2026HolidayGiftGuid(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShure2026HolidayGiftGuideShureS2026HolidayGiftGuid));
  }

  async longPressLinkToEnInNewsroomShure2026HolidayGiftGuideShureS2026HolidayGiftGuid(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShure2026HolidayGiftGuideShureS2026HolidayGiftGuid));
  }

  async expectLinkToEnInNewsroomShure2026HolidayGiftGuideShureS2026HolidayGiftGuidHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInNewsroomShure2026HolidayGiftGuideShureS2026HolidayGiftGuid), timeoutMs);
  }

  async expectLinkToEnInNewsroomShure2026HolidayGiftGuideShureS2026HolidayGiftGuidText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInNewsroomShure2026HolidayGiftGuideShureS2026HolidayGiftGuid), expected, timeoutMs);
  }

  async expectLinkToEnInNewsroomShure2026HolidayGiftGuideShureS2026HolidayGiftGuidContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInNewsroomShure2026HolidayGiftGuideShureS2026HolidayGiftGuid), substring, timeoutMs);
  }

  async expectLinkToEnInNewsroomShure2026HolidayGiftGuideShureS2026HolidayGiftGuidValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInNewsroomShure2026HolidayGiftGuideShureS2026HolidayGiftGuid), value, timeoutMs);
  }

  async expectLinkToEnInNewsroomShure2026HolidayGiftGuideShureS2026HolidayGiftGuidEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInNewsroomShure2026HolidayGiftGuideShureS2026HolidayGiftGuid), timeoutMs);
  }

  async expectLinkToEnInNewsroomShure2026HolidayGiftGuideShureS2026HolidayGiftGuidDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInNewsroomShure2026HolidayGiftGuideShureS2026HolidayGiftGuid), timeoutMs);
  }

  async expectLinkToEnInNewsroomShure2026HolidayGiftGuideShureS2026HolidayGiftGuidChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInNewsroomShure2026HolidayGiftGuideShureS2026HolidayGiftGuid), timeoutMs);
  }

  async expectLinkToEnInNewsroomShure2026HolidayGiftGuideShureS2026HolidayGiftGuidUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInNewsroomShure2026HolidayGiftGuideShureS2026HolidayGiftGuid), timeoutMs);
  }

  async expectLinkToEnInNewsroomShure2026HolidayGiftGuideShureS2026HolidayGiftGuidFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInNewsroomShure2026HolidayGiftGuideShureS2026HolidayGiftGuid), timeoutMs);
  }

  async expectLinkToEnInNewsroomShure2026HolidayGiftGuideShureS2026HolidayGiftGuidCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInNewsroomShure2026HolidayGiftGuideShureS2026HolidayGiftGuid), count, timeoutMs);
  }

  async scrollLinkToEnInNewsroomShure2026HolidayGiftGuideShureS2026HolidayGiftGuidIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShure2026HolidayGiftGuideShureS2026HolidayGiftGuid));
  }

  async clickShureS2026HolidayGift(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.shureS2026HolidayGift));
  }

  async doubleClickShureS2026HolidayGift(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.shureS2026HolidayGift));
  }

  async longPressShureS2026HolidayGift(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.shureS2026HolidayGift));
  }

  async expectShureS2026HolidayGiftHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.shureS2026HolidayGift), timeoutMs);
  }

  async expectShureS2026HolidayGiftText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.shureS2026HolidayGift), expected, timeoutMs);
  }

  async expectShureS2026HolidayGiftContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.shureS2026HolidayGift), substring, timeoutMs);
  }

  async expectShureS2026HolidayGiftValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.shureS2026HolidayGift), value, timeoutMs);
  }

  async expectShureS2026HolidayGiftEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.shureS2026HolidayGift), timeoutMs);
  }

  async expectShureS2026HolidayGiftDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.shureS2026HolidayGift), timeoutMs);
  }

  async expectShureS2026HolidayGiftChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.shureS2026HolidayGift), timeoutMs);
  }

  async expectShureS2026HolidayGiftUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.shureS2026HolidayGift), timeoutMs);
  }

  async expectShureS2026HolidayGiftFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.shureS2026HolidayGift), timeoutMs);
  }

  async expectShureS2026HolidayGiftCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.shureS2026HolidayGift), count, timeoutMs);
  }

  async scrollShureS2026HolidayGiftIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.shureS2026HolidayGift));
  }

  async doubleClickLinkToEnInNewsroomShureWirelessTechnologyDeliversTheSoundOfThe2026MtvVideoMusicAwardsShureWirelessTechnologyDeli(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureWirelessTechnologyDeliversTheSoundOfThe2026MtvVideoMusicAwardsShureWirelessTechnologyDeli));
  }

  async longPressLinkToEnInNewsroomShureWirelessTechnologyDeliversTheSoundOfThe2026MtvVideoMusicAwardsShureWirelessTechnologyDeli(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureWirelessTechnologyDeliversTheSoundOfThe2026MtvVideoMusicAwardsShureWirelessTechnologyDeli));
  }

  async expectLinkToEnInNewsroomShureWirelessTechnologyDeliversTheSoundOfThe2026MtvVideoMusicAwardsShureWirelessTechnologyDeliHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureWirelessTechnologyDeliversTheSoundOfThe2026MtvVideoMusicAwardsShureWirelessTechnologyDeli), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureWirelessTechnologyDeliversTheSoundOfThe2026MtvVideoMusicAwardsShureWirelessTechnologyDeliText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureWirelessTechnologyDeliversTheSoundOfThe2026MtvVideoMusicAwardsShureWirelessTechnologyDeli), expected, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureWirelessTechnologyDeliversTheSoundOfThe2026MtvVideoMusicAwardsShureWirelessTechnologyDeliContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureWirelessTechnologyDeliversTheSoundOfThe2026MtvVideoMusicAwardsShureWirelessTechnologyDeli), substring, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureWirelessTechnologyDeliversTheSoundOfThe2026MtvVideoMusicAwardsShureWirelessTechnologyDeliValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureWirelessTechnologyDeliversTheSoundOfThe2026MtvVideoMusicAwardsShureWirelessTechnologyDeli), value, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureWirelessTechnologyDeliversTheSoundOfThe2026MtvVideoMusicAwardsShureWirelessTechnologyDeliEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureWirelessTechnologyDeliversTheSoundOfThe2026MtvVideoMusicAwardsShureWirelessTechnologyDeli), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureWirelessTechnologyDeliversTheSoundOfThe2026MtvVideoMusicAwardsShureWirelessTechnologyDeliDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureWirelessTechnologyDeliversTheSoundOfThe2026MtvVideoMusicAwardsShureWirelessTechnologyDeli), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureWirelessTechnologyDeliversTheSoundOfThe2026MtvVideoMusicAwardsShureWirelessTechnologyDeliChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureWirelessTechnologyDeliversTheSoundOfThe2026MtvVideoMusicAwardsShureWirelessTechnologyDeli), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureWirelessTechnologyDeliversTheSoundOfThe2026MtvVideoMusicAwardsShureWirelessTechnologyDeliUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureWirelessTechnologyDeliversTheSoundOfThe2026MtvVideoMusicAwardsShureWirelessTechnologyDeli), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureWirelessTechnologyDeliversTheSoundOfThe2026MtvVideoMusicAwardsShureWirelessTechnologyDeliFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureWirelessTechnologyDeliversTheSoundOfThe2026MtvVideoMusicAwardsShureWirelessTechnologyDeli), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureWirelessTechnologyDeliversTheSoundOfThe2026MtvVideoMusicAwardsShureWirelessTechnologyDeliCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureWirelessTechnologyDeliversTheSoundOfThe2026MtvVideoMusicAwardsShureWirelessTechnologyDeli), count, timeoutMs);
  }

  async scrollLinkToEnInNewsroomShureWirelessTechnologyDeliversTheSoundOfThe2026MtvVideoMusicAwardsShureWirelessTechnologyDeliIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureWirelessTechnologyDeliversTheSoundOfThe2026MtvVideoMusicAwardsShureWirelessTechnologyDeli));
  }

  async doubleClickGettyImages2296961024Webp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.gettyImages2296961024Webp));
  }

  async longPressGettyImages2296961024Webp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.gettyImages2296961024Webp));
  }

  async expectGettyImages2296961024WebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.gettyImages2296961024Webp), timeoutMs);
  }

  async expectGettyImages2296961024WebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.gettyImages2296961024Webp), expected, timeoutMs);
  }

  async expectGettyImages2296961024WebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.gettyImages2296961024Webp), substring, timeoutMs);
  }

  async expectGettyImages2296961024WebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.gettyImages2296961024Webp), value, timeoutMs);
  }

  async expectGettyImages2296961024WebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.gettyImages2296961024Webp), timeoutMs);
  }

  async expectGettyImages2296961024WebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.gettyImages2296961024Webp), timeoutMs);
  }

  async expectGettyImages2296961024WebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.gettyImages2296961024Webp), timeoutMs);
  }

  async expectGettyImages2296961024WebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.gettyImages2296961024Webp), timeoutMs);
  }

  async expectGettyImages2296961024WebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.gettyImages2296961024Webp), timeoutMs);
  }

  async expectGettyImages2296961024WebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.gettyImages2296961024Webp), count, timeoutMs);
  }

  async scrollGettyImages2296961024WebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.gettyImages2296961024Webp));
  }

  async clickShureWirelessTechnologyDelivers(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.shureWirelessTechnologyDelivers));
  }

  async doubleClickShureWirelessTechnologyDelivers(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.shureWirelessTechnologyDelivers));
  }

  async longPressShureWirelessTechnologyDelivers(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.shureWirelessTechnologyDelivers));
  }

  async expectShureWirelessTechnologyDeliversHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.shureWirelessTechnologyDelivers), timeoutMs);
  }

  async expectShureWirelessTechnologyDeliversText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.shureWirelessTechnologyDelivers), expected, timeoutMs);
  }

  async expectShureWirelessTechnologyDeliversContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.shureWirelessTechnologyDelivers), substring, timeoutMs);
  }

  async expectShureWirelessTechnologyDeliversValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.shureWirelessTechnologyDelivers), value, timeoutMs);
  }

  async expectShureWirelessTechnologyDeliversEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.shureWirelessTechnologyDelivers), timeoutMs);
  }

  async expectShureWirelessTechnologyDeliversDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.shureWirelessTechnologyDelivers), timeoutMs);
  }

  async expectShureWirelessTechnologyDeliversChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.shureWirelessTechnologyDelivers), timeoutMs);
  }

  async expectShureWirelessTechnologyDeliversUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.shureWirelessTechnologyDelivers), timeoutMs);
  }

  async expectShureWirelessTechnologyDeliversFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.shureWirelessTechnologyDelivers), timeoutMs);
  }

  async expectShureWirelessTechnologyDeliversCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.shureWirelessTechnologyDelivers), count, timeoutMs);
  }

  async scrollShureWirelessTechnologyDeliversIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.shureWirelessTechnologyDelivers));
  }

  async doubleClickLinkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionals(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionals));
  }

  async longPressLinkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionals(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionals));
  }

  async expectLinkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionals), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionals), expected, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionals), substring, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionals), value, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionals), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionals), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionals), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionals), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionals), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionals), count, timeoutMs);
  }

  async scrollLinkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionals));
  }

  async clickCelebratingWomenInTechnology(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.celebratingWomenInTechnology));
  }

  async doubleClickCelebratingWomenInTechnology(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.celebratingWomenInTechnology));
  }

  async longPressCelebratingWomenInTechnology(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.celebratingWomenInTechnology));
  }

  async expectCelebratingWomenInTechnologyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.celebratingWomenInTechnology), timeoutMs);
  }

  async expectCelebratingWomenInTechnologyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.celebratingWomenInTechnology), expected, timeoutMs);
  }

  async expectCelebratingWomenInTechnologyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.celebratingWomenInTechnology), substring, timeoutMs);
  }

  async expectCelebratingWomenInTechnologyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.celebratingWomenInTechnology), value, timeoutMs);
  }

  async expectCelebratingWomenInTechnologyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.celebratingWomenInTechnology), timeoutMs);
  }

  async expectCelebratingWomenInTechnologyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.celebratingWomenInTechnology), timeoutMs);
  }

  async expectCelebratingWomenInTechnologyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.celebratingWomenInTechnology), timeoutMs);
  }

  async expectCelebratingWomenInTechnologyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.celebratingWomenInTechnology), timeoutMs);
  }

  async expectCelebratingWomenInTechnologyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.celebratingWomenInTechnology), timeoutMs);
  }

  async expectCelebratingWomenInTechnologyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.celebratingWomenInTechnology), count, timeoutMs);
  }

  async scrollCelebratingWomenInTechnologyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.celebratingWomenInTechnology));
  }

  async doubleClickLinkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsLink));
  }

  async longPressLinkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsLink));
  }

  async expectLinkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsLink), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsLink), expected, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsLink), substring, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsLink), value, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsLink), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsLink), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsLink), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsLink), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsLink), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsLink), count, timeoutMs);
  }

  async scrollLinkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureHostsPanelOfTopFemaleStudioRecordingProfessionalsLink));
  }

  async doubleClickLinkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscape(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscape));
  }

  async longPressLinkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscape(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscape));
  }

  async expectLinkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscape), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscape), expected, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscape), substring, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscape), value, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscape), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscape), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscape), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscape), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscape), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscape), count, timeoutMs);
  }

  async scrollLinkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscape));
  }

  async doubleClickImxbpkBLargeRoom5Jpeg(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.imxbpkBLargeRoom5Jpeg));
  }

  async longPressImxbpkBLargeRoom5Jpeg(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.imxbpkBLargeRoom5Jpeg));
  }

  async expectImxbpkBLargeRoom5JpegHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.imxbpkBLargeRoom5Jpeg), timeoutMs);
  }

  async expectImxbpkBLargeRoom5JpegText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.imxbpkBLargeRoom5Jpeg), expected, timeoutMs);
  }

  async expectImxbpkBLargeRoom5JpegContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.imxbpkBLargeRoom5Jpeg), substring, timeoutMs);
  }

  async expectImxbpkBLargeRoom5JpegValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.imxbpkBLargeRoom5Jpeg), value, timeoutMs);
  }

  async expectImxbpkBLargeRoom5JpegEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.imxbpkBLargeRoom5Jpeg), timeoutMs);
  }

  async expectImxbpkBLargeRoom5JpegDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.imxbpkBLargeRoom5Jpeg), timeoutMs);
  }

  async expectImxbpkBLargeRoom5JpegChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.imxbpkBLargeRoom5Jpeg), timeoutMs);
  }

  async expectImxbpkBLargeRoom5JpegUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.imxbpkBLargeRoom5Jpeg), timeoutMs);
  }

  async expectImxbpkBLargeRoom5JpegFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.imxbpkBLargeRoom5Jpeg), timeoutMs);
  }

  async expectImxbpkBLargeRoom5JpegCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.imxbpkBLargeRoom5Jpeg), count, timeoutMs);
  }

  async scrollImxbpkBLargeRoom5JpegIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.imxbpkBLargeRoom5Jpeg));
  }

  async clickShureNamedALeader(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.shureNamedALeader));
  }

  async doubleClickShureNamedALeader(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.shureNamedALeader));
  }

  async longPressShureNamedALeader(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.shureNamedALeader));
  }

  async expectShureNamedALeaderHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.shureNamedALeader), timeoutMs);
  }

  async expectShureNamedALeaderText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.shureNamedALeader), expected, timeoutMs);
  }

  async expectShureNamedALeaderContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.shureNamedALeader), substring, timeoutMs);
  }

  async expectShureNamedALeaderValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.shureNamedALeader), value, timeoutMs);
  }

  async expectShureNamedALeaderEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.shureNamedALeader), timeoutMs);
  }

  async expectShureNamedALeaderDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.shureNamedALeader), timeoutMs);
  }

  async expectShureNamedALeaderChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.shureNamedALeader), timeoutMs);
  }

  async expectShureNamedALeaderUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.shureNamedALeader), timeoutMs);
  }

  async expectShureNamedALeaderFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.shureNamedALeader), timeoutMs);
  }

  async expectShureNamedALeaderCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.shureNamedALeader), count, timeoutMs);
  }

  async scrollShureNamedALeaderIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.shureNamedALeader));
  }

  async doubleClickLinkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeLink));
  }

  async longPressLinkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeLink));
  }

  async expectLinkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeLink), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeLink), expected, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeLink), substring, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeLink), value, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeLink), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeLink), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeLink), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeLink), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeLink), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeLink), count, timeoutMs);
  }

  async scrollLinkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureNamedALeaderInThe2026IdcMarketscapeLink));
  }

  async doubleClickLinkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdate(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdate));
  }

  async longPressLinkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdate(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdate));
  }

  async expectLinkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdate), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdate), expected, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdate), substring, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdate), value, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdate), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdate), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdate), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdate), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdate), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdate), count, timeoutMs);
  }

  async scrollLinkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdate));
  }

  async doubleClickAxientDigitalBlogHeader1Webp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.axientDigitalBlogHeader1Webp));
  }

  async longPressAxientDigitalBlogHeader1Webp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.axientDigitalBlogHeader1Webp));
  }

  async expectAxientDigitalBlogHeader1WebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.axientDigitalBlogHeader1Webp), timeoutMs);
  }

  async expectAxientDigitalBlogHeader1WebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.axientDigitalBlogHeader1Webp), expected, timeoutMs);
  }

  async expectAxientDigitalBlogHeader1WebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.axientDigitalBlogHeader1Webp), substring, timeoutMs);
  }

  async expectAxientDigitalBlogHeader1WebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.axientDigitalBlogHeader1Webp), value, timeoutMs);
  }

  async expectAxientDigitalBlogHeader1WebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.axientDigitalBlogHeader1Webp), timeoutMs);
  }

  async expectAxientDigitalBlogHeader1WebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.axientDigitalBlogHeader1Webp), timeoutMs);
  }

  async expectAxientDigitalBlogHeader1WebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.axientDigitalBlogHeader1Webp), timeoutMs);
  }

  async expectAxientDigitalBlogHeader1WebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.axientDigitalBlogHeader1Webp), timeoutMs);
  }

  async expectAxientDigitalBlogHeader1WebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.axientDigitalBlogHeader1Webp), timeoutMs);
  }

  async expectAxientDigitalBlogHeader1WebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.axientDigitalBlogHeader1Webp), count, timeoutMs);
  }

  async scrollAxientDigitalBlogHeader1WebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.axientDigitalBlogHeader1Webp));
  }

  async clickShureSimplifiesLargeScaleWireless(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.shureSimplifiesLargeScaleWireless));
  }

  async doubleClickShureSimplifiesLargeScaleWireless(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.shureSimplifiesLargeScaleWireless));
  }

  async longPressShureSimplifiesLargeScaleWireless(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.shureSimplifiesLargeScaleWireless));
  }

  async expectShureSimplifiesLargeScaleWirelessHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.shureSimplifiesLargeScaleWireless), timeoutMs);
  }

  async expectShureSimplifiesLargeScaleWirelessText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.shureSimplifiesLargeScaleWireless), expected, timeoutMs);
  }

  async expectShureSimplifiesLargeScaleWirelessContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.shureSimplifiesLargeScaleWireless), substring, timeoutMs);
  }

  async expectShureSimplifiesLargeScaleWirelessValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.shureSimplifiesLargeScaleWireless), value, timeoutMs);
  }

  async expectShureSimplifiesLargeScaleWirelessEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.shureSimplifiesLargeScaleWireless), timeoutMs);
  }

  async expectShureSimplifiesLargeScaleWirelessDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.shureSimplifiesLargeScaleWireless), timeoutMs);
  }

  async expectShureSimplifiesLargeScaleWirelessChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.shureSimplifiesLargeScaleWireless), timeoutMs);
  }

  async expectShureSimplifiesLargeScaleWirelessUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.shureSimplifiesLargeScaleWireless), timeoutMs);
  }

  async expectShureSimplifiesLargeScaleWirelessFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.shureSimplifiesLargeScaleWireless), timeoutMs);
  }

  async expectShureSimplifiesLargeScaleWirelessCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.shureSimplifiesLargeScaleWireless), count, timeoutMs);
  }

  async scrollShureSimplifiesLargeScaleWirelessIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.shureSimplifiesLargeScaleWireless));
  }

  async doubleClickLinkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateLink));
  }

  async longPressLinkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateLink));
  }

  async expectLinkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateLink), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateLink), expected, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateLink), substring, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateLink), value, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateLink), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateLink), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateLink), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateLink), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateLink), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateLink), count, timeoutMs);
  }

  async scrollLinkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureSimplifiesLargeScaleWirelessAudioDeploymentsWithNewAxientDigitalSoftwareUpdateLink));
  }

  async doubleClickLinkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophone(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophone));
  }

  async longPressLinkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophone(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophone));
  }

  async expectLinkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophone), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophone), expected, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophone), substring, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophone), value, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophone), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophone), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophone), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophone), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophone), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophone), count, timeoutMs);
  }

  async scrollLinkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophone));
  }

  async doubleClickMV6Gen2WhitePcControllerCloseOnProductJpeg(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.mV6Gen2WhitePcControllerCloseOnProductJpeg));
  }

  async longPressMV6Gen2WhitePcControllerCloseOnProductJpeg(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.mV6Gen2WhitePcControllerCloseOnProductJpeg));
  }

  async expectMV6Gen2WhitePcControllerCloseOnProductJpegHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.mV6Gen2WhitePcControllerCloseOnProductJpeg), timeoutMs);
  }

  async expectMV6Gen2WhitePcControllerCloseOnProductJpegText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.mV6Gen2WhitePcControllerCloseOnProductJpeg), expected, timeoutMs);
  }

  async expectMV6Gen2WhitePcControllerCloseOnProductJpegContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.mV6Gen2WhitePcControllerCloseOnProductJpeg), substring, timeoutMs);
  }

  async expectMV6Gen2WhitePcControllerCloseOnProductJpegValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.mV6Gen2WhitePcControllerCloseOnProductJpeg), value, timeoutMs);
  }

  async expectMV6Gen2WhitePcControllerCloseOnProductJpegEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.mV6Gen2WhitePcControllerCloseOnProductJpeg), timeoutMs);
  }

  async expectMV6Gen2WhitePcControllerCloseOnProductJpegDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.mV6Gen2WhitePcControllerCloseOnProductJpeg), timeoutMs);
  }

  async expectMV6Gen2WhitePcControllerCloseOnProductJpegChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.mV6Gen2WhitePcControllerCloseOnProductJpeg), timeoutMs);
  }

  async expectMV6Gen2WhitePcControllerCloseOnProductJpegUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.mV6Gen2WhitePcControllerCloseOnProductJpeg), timeoutMs);
  }

  async expectMV6Gen2WhitePcControllerCloseOnProductJpegFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.mV6Gen2WhitePcControllerCloseOnProductJpeg), timeoutMs);
  }

  async expectMV6Gen2WhitePcControllerCloseOnProductJpegCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.mV6Gen2WhitePcControllerCloseOnProductJpeg), count, timeoutMs);
  }

  async scrollMV6Gen2WhitePcControllerCloseOnProductJpegIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.mV6Gen2WhitePcControllerCloseOnProductJpeg));
  }

  async clickShureIntroducesNextGeneration(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.shureIntroducesNextGeneration));
  }

  async doubleClickShureIntroducesNextGeneration(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.shureIntroducesNextGeneration));
  }

  async longPressShureIntroducesNextGeneration(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.shureIntroducesNextGeneration));
  }

  async expectShureIntroducesNextGenerationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.shureIntroducesNextGeneration), timeoutMs);
  }

  async expectShureIntroducesNextGenerationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.shureIntroducesNextGeneration), expected, timeoutMs);
  }

  async expectShureIntroducesNextGenerationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.shureIntroducesNextGeneration), substring, timeoutMs);
  }

  async expectShureIntroducesNextGenerationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.shureIntroducesNextGeneration), value, timeoutMs);
  }

  async expectShureIntroducesNextGenerationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.shureIntroducesNextGeneration), timeoutMs);
  }

  async expectShureIntroducesNextGenerationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.shureIntroducesNextGeneration), timeoutMs);
  }

  async expectShureIntroducesNextGenerationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.shureIntroducesNextGeneration), timeoutMs);
  }

  async expectShureIntroducesNextGenerationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.shureIntroducesNextGeneration), timeoutMs);
  }

  async expectShureIntroducesNextGenerationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.shureIntroducesNextGeneration), timeoutMs);
  }

  async expectShureIntroducesNextGenerationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.shureIntroducesNextGeneration), count, timeoutMs);
  }

  async scrollShureIntroducesNextGenerationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.shureIntroducesNextGeneration));
  }

  async doubleClickLinkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneLink));
  }

  async longPressLinkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneLink));
  }

  async expectLinkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneLink), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneLink), expected, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneLink), substring, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneLink), value, timeoutMs);
  }

  async expectLinkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneLink), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneLink), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneLink), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneLink), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneLink), timeoutMs);
  }

  async expectLinkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneLink), count, timeoutMs);
  }

  async scrollLinkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroomShureIntroducesNextGenerationOfTheMv6UsbGamingMicrophoneLink));
  }

  async clickNeedAdditionalAssistance(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.needAdditionalAssistance));
  }

  async doubleClickNeedAdditionalAssistance(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.needAdditionalAssistance));
  }

  async longPressNeedAdditionalAssistance(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.needAdditionalAssistance));
  }

  async expectNeedAdditionalAssistanceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.needAdditionalAssistance), timeoutMs);
  }

  async expectNeedAdditionalAssistanceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.needAdditionalAssistance), expected, timeoutMs);
  }

  async expectNeedAdditionalAssistanceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.needAdditionalAssistance), substring, timeoutMs);
  }

  async expectNeedAdditionalAssistanceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.needAdditionalAssistance), value, timeoutMs);
  }

  async expectNeedAdditionalAssistanceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.needAdditionalAssistance), timeoutMs);
  }

  async expectNeedAdditionalAssistanceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.needAdditionalAssistance), timeoutMs);
  }

  async expectNeedAdditionalAssistanceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.needAdditionalAssistance), timeoutMs);
  }

  async expectNeedAdditionalAssistanceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.needAdditionalAssistance), timeoutMs);
  }

  async expectNeedAdditionalAssistanceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.needAdditionalAssistance), timeoutMs);
  }

  async expectNeedAdditionalAssistanceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.needAdditionalAssistance), count, timeoutMs);
  }

  async scrollNeedAdditionalAssistanceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.needAdditionalAssistance));
  }

  async doubleClickLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async longPressLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), expected, timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), substring, timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), value, timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), count, timeoutMs);
  }

  async scrollLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async clickGetSupportForProducts(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.getSupportForProducts));
  }

  async doubleClickGetSupportForProducts(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.getSupportForProducts));
  }

  async longPressGetSupportForProducts(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.getSupportForProducts));
  }

  async expectGetSupportForProductsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.getSupportForProducts), timeoutMs);
  }

  async expectGetSupportForProductsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.getSupportForProducts), expected, timeoutMs);
  }

  async expectGetSupportForProductsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.getSupportForProducts), substring, timeoutMs);
  }

  async expectGetSupportForProductsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.getSupportForProducts), value, timeoutMs);
  }

  async expectGetSupportForProductsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.getSupportForProducts), timeoutMs);
  }

  async expectGetSupportForProductsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.getSupportForProducts), timeoutMs);
  }

  async expectGetSupportForProductsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.getSupportForProducts), timeoutMs);
  }

  async expectGetSupportForProductsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.getSupportForProducts), timeoutMs);
  }

  async expectGetSupportForProductsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.getSupportForProducts), timeoutMs);
  }

  async expectGetSupportForProductsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.getSupportForProducts), count, timeoutMs);
  }

  async scrollGetSupportForProductsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.getSupportForProducts));
  }

  async doubleClickLinkToEnInSupport(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInSupport));
  }

  async longPressLinkToEnInSupport(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInSupport));
  }

  async expectLinkToEnInSupportHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInSupport), expected, timeoutMs);
  }

  async expectLinkToEnInSupportContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInSupport), substring, timeoutMs);
  }

  async expectLinkToEnInSupportValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInSupport), value, timeoutMs);
  }

  async expectLinkToEnInSupportEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInSupport), count, timeoutMs);
  }

  async scrollLinkToEnInSupportIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInSupport));
  }

  async clickWhyBuyShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.whyBuyShure));
  }

  async doubleClickWhyBuyShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.whyBuyShure));
  }

  async longPressWhyBuyShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.whyBuyShure));
  }

  async expectWhyBuyShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.whyBuyShure), timeoutMs);
  }

  async expectWhyBuyShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.whyBuyShure), expected, timeoutMs);
  }

  async expectWhyBuyShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.whyBuyShure), substring, timeoutMs);
  }

  async expectWhyBuyShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.whyBuyShure), value, timeoutMs);
  }

  async expectWhyBuyShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.whyBuyShure), timeoutMs);
  }

  async expectWhyBuyShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.whyBuyShure), timeoutMs);
  }

  async expectWhyBuyShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.whyBuyShure), timeoutMs);
  }

  async expectWhyBuyShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.whyBuyShure), timeoutMs);
  }

  async expectWhyBuyShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.whyBuyShure), timeoutMs);
  }

  async expectWhyBuyShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.whyBuyShure), count, timeoutMs);
  }

  async scrollWhyBuyShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.whyBuyShure));
  }

  async doubleClickLinkToHttpsStoreShureComInfoShipping(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoShipping));
  }

  async longPressLinkToHttpsStoreShureComInfoShipping(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoShipping));
  }

  async expectLinkToHttpsStoreShureComInfoShippingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoShipping), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoShipping), expected, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoShipping), substring, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoShipping), value, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoShipping), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoShipping), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoShipping), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoShipping), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoShipping), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoShipping), count, timeoutMs);
  }

  async scrollLinkToHttpsStoreShureComInfoShippingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoShipping));
  }

  async clickFreeShipping(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.freeShipping));
  }

  async doubleClickFreeShipping(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.freeShipping));
  }

  async longPressFreeShipping(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.freeShipping));
  }

  async expectFreeShippingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.freeShipping), timeoutMs);
  }

  async expectFreeShippingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.freeShipping), expected, timeoutMs);
  }

  async expectFreeShippingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.freeShipping), substring, timeoutMs);
  }

  async expectFreeShippingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.freeShipping), value, timeoutMs);
  }

  async expectFreeShippingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.freeShipping), timeoutMs);
  }

  async expectFreeShippingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.freeShipping), timeoutMs);
  }

  async expectFreeShippingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.freeShipping), timeoutMs);
  }

  async expectFreeShippingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.freeShipping), timeoutMs);
  }

  async expectFreeShippingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.freeShipping), timeoutMs);
  }

  async expectFreeShippingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.freeShipping), count, timeoutMs);
  }

  async scrollFreeShippingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.freeShipping));
  }

  async doubleClickLinkToHttpsStoreShureComInfoShippingLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoShippingLink));
  }

  async longPressLinkToHttpsStoreShureComInfoShippingLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoShippingLink));
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoShippingLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoShippingLink), expected, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoShippingLink), substring, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoShippingLink), value, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoShippingLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoShippingLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoShippingLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoShippingLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoShippingLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoShippingLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoShippingLink), count, timeoutMs);
  }

  async scrollLinkToHttpsStoreShureComInfoShippingLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoShippingLink));
  }

  async doubleClickLinkToHttpsStoreShureComInfoReturns(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoReturns));
  }

  async longPressLinkToHttpsStoreShureComInfoReturns(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoReturns));
  }

  async expectLinkToHttpsStoreShureComInfoReturnsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoReturns), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoReturns), expected, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoReturns), substring, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoReturns), value, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoReturns), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoReturns), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoReturns), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoReturns), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoReturns), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoReturns), count, timeoutMs);
  }

  async scrollLinkToHttpsStoreShureComInfoReturnsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoReturns));
  }

  async clickDayReturnPolicy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.dayReturnPolicy));
  }

  async doubleClickDayReturnPolicy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.dayReturnPolicy));
  }

  async longPressDayReturnPolicy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.dayReturnPolicy));
  }

  async expectDayReturnPolicyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.dayReturnPolicy), timeoutMs);
  }

  async expectDayReturnPolicyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.dayReturnPolicy), expected, timeoutMs);
  }

  async expectDayReturnPolicyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.dayReturnPolicy), substring, timeoutMs);
  }

  async expectDayReturnPolicyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.dayReturnPolicy), value, timeoutMs);
  }

  async expectDayReturnPolicyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.dayReturnPolicy), timeoutMs);
  }

  async expectDayReturnPolicyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.dayReturnPolicy), timeoutMs);
  }

  async expectDayReturnPolicyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.dayReturnPolicy), timeoutMs);
  }

  async expectDayReturnPolicyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.dayReturnPolicy), timeoutMs);
  }

  async expectDayReturnPolicyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.dayReturnPolicy), timeoutMs);
  }

  async expectDayReturnPolicyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.dayReturnPolicy), count, timeoutMs);
  }

  async scrollDayReturnPolicyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.dayReturnPolicy));
  }

  async doubleClickLinkToHttpsStoreShureComInfoReturnsLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoReturnsLink));
  }

  async longPressLinkToHttpsStoreShureComInfoReturnsLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoReturnsLink));
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoReturnsLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoReturnsLink), expected, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoReturnsLink), substring, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoReturnsLink), value, timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoReturnsLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoReturnsLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoReturnsLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoReturnsLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoReturnsLink), timeoutMs);
  }

  async expectLinkToHttpsStoreShureComInfoReturnsLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoReturnsLink), count, timeoutMs);
  }

  async scrollLinkToHttpsStoreShureComInfoReturnsLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsStoreShureComInfoReturnsLink));
  }

  async doubleClickLinkToEnInSupportLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInSupportLink));
  }

  async longPressLinkToEnInSupportLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInSupportLink));
  }

  async expectLinkToEnInSupportLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInSupportLink), timeoutMs);
  }

  async expectLinkToEnInSupportLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInSupportLink), expected, timeoutMs);
  }

  async expectLinkToEnInSupportLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInSupportLink), substring, timeoutMs);
  }

  async expectLinkToEnInSupportLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInSupportLink), value, timeoutMs);
  }

  async expectLinkToEnInSupportLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInSupportLink), timeoutMs);
  }

  async expectLinkToEnInSupportLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInSupportLink), timeoutMs);
  }

  async expectLinkToEnInSupportLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInSupportLink), timeoutMs);
  }

  async expectLinkToEnInSupportLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInSupportLink), timeoutMs);
  }

  async expectLinkToEnInSupportLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInSupportLink), timeoutMs);
  }

  async expectLinkToEnInSupportLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInSupportLink), count, timeoutMs);
  }

  async scrollLinkToEnInSupportLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInSupportLink));
  }

  async clickExpertTechSupport(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.expertTechSupport));
  }

  async doubleClickExpertTechSupport(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.expertTechSupport));
  }

  async longPressExpertTechSupport(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.expertTechSupport));
  }

  async expectExpertTechSupportHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.expertTechSupport), timeoutMs);
  }

  async expectExpertTechSupportText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.expertTechSupport), expected, timeoutMs);
  }

  async expectExpertTechSupportContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.expertTechSupport), substring, timeoutMs);
  }

  async expectExpertTechSupportValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.expertTechSupport), value, timeoutMs);
  }

  async expectExpertTechSupportEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.expertTechSupport), timeoutMs);
  }

  async expectExpertTechSupportDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.expertTechSupport), timeoutMs);
  }

  async expectExpertTechSupportChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.expertTechSupport), timeoutMs);
  }

  async expectExpertTechSupportUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.expertTechSupport), timeoutMs);
  }

  async expectExpertTechSupportFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.expertTechSupport), timeoutMs);
  }

  async expectExpertTechSupportCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.expertTechSupport), count, timeoutMs);
  }

  async scrollExpertTechSupportIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.expertTechSupport));
  }

  async doubleClickLinkToEnInSupportLinkToEnInSupport(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInSupportLinkToEnInSupport));
  }

  async longPressLinkToEnInSupportLinkToEnInSupport(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInSupportLinkToEnInSupport));
  }

  async expectLinkToEnInSupportLinkToEnInSupportHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInSupportLinkToEnInSupport), expected, timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInSupportLinkToEnInSupport), substring, timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInSupportLinkToEnInSupport), value, timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInSupportLinkToEnInSupport), count, timeoutMs);
  }

  async scrollLinkToEnInSupportLinkToEnInSupportIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInSupportLinkToEnInSupport));
  }

  async doubleClickLinkToEnInLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInLink));
  }

  async longPressLinkToEnInLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInLink));
  }

  async expectLinkToEnInLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInLink), expected, timeoutMs);
  }

  async expectLinkToEnInLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInLink), substring, timeoutMs);
  }

  async expectLinkToEnInLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInLink), value, timeoutMs);
  }

  async expectLinkToEnInLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInLink), count, timeoutMs);
  }

  async scrollLinkToEnInLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInLink));
  }

  async clickStayConnected(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.stayConnected));
  }

  async doubleClickStayConnected(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.stayConnected));
  }

  async longPressStayConnected(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.stayConnected));
  }

  async expectStayConnectedHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.stayConnected), expected, timeoutMs);
  }

  async expectStayConnectedContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.stayConnected), substring, timeoutMs);
  }

  async expectStayConnectedValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.stayConnected), value, timeoutMs);
  }

  async expectStayConnectedEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.stayConnected), count, timeoutMs);
  }

  async scrollStayConnectedIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.stayConnected));
  }

  async doubleClickLinkToEnInNewsletter(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsletter));
  }

  async longPressLinkToEnInNewsletter(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsletter));
  }

  async expectLinkToEnInNewsletterHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInNewsletter), expected, timeoutMs);
  }

  async expectLinkToEnInNewsletterContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInNewsletter), substring, timeoutMs);
  }

  async expectLinkToEnInNewsletterValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInNewsletter), value, timeoutMs);
  }

  async expectLinkToEnInNewsletterEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInNewsletter), count, timeoutMs);
  }

  async scrollLinkToEnInNewsletterIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsletter));
  }

  async longPressProductsButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.productsButton));
  }

  async expectProductsButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.productsButton), expected, timeoutMs);
  }

  async expectProductsButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.productsButton), substring, timeoutMs);
  }

  async expectProductsButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.productsButton), value, timeoutMs);
  }

  async expectProductsButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.productsButton), count, timeoutMs);
  }

  async scrollProductsButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.productsButton));
  }

  async doubleClickLinkToEnInProductsMicrophonesLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesLink));
  }

  async longPressLinkToEnInProductsMicrophonesLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesLink));
  }

  async expectLinkToEnInProductsMicrophonesLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesLink), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesLink), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesLink), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesLink), value, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesLink), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesLink), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesLink), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesLink), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesLink), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesLink), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMicrophonesLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMicrophonesLink));
  }

  async doubleClickLinkToEnInProductsWirelessSystemsLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsWirelessSystemsLink));
  }

  async longPressLinkToEnInProductsWirelessSystemsLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsWirelessSystemsLink));
  }

  async expectLinkToEnInProductsWirelessSystemsLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInProductsWirelessSystemsLink), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInProductsWirelessSystemsLink), expected, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInProductsWirelessSystemsLink), substring, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInProductsWirelessSystemsLink), value, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInProductsWirelessSystemsLink), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInProductsWirelessSystemsLink), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInProductsWirelessSystemsLink), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInProductsWirelessSystemsLink), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInProductsWirelessSystemsLink), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInProductsWirelessSystemsLink), count, timeoutMs);
  }

  async scrollLinkToEnInProductsWirelessSystemsLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsWirelessSystemsLink));
  }

  async doubleClickLinkToEnInProductsVideoConferencingLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingLink));
  }

  async longPressLinkToEnInProductsVideoConferencingLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingLink));
  }

  async expectLinkToEnInProductsVideoConferencingLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingLink), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingLink), expected, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingLink), substring, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingLink), value, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingLink), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingLink), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingLink), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingLink), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingLink), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingLink), count, timeoutMs);
  }

  async scrollLinkToEnInProductsVideoConferencingLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsVideoConferencingLink));
  }

  async doubleClickLinkToEnInProductsHeadphonesLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsHeadphonesLink));
  }

  async longPressLinkToEnInProductsHeadphonesLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsHeadphonesLink));
  }

  async expectLinkToEnInProductsHeadphonesLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInProductsHeadphonesLink), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInProductsHeadphonesLink), expected, timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInProductsHeadphonesLink), substring, timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInProductsHeadphonesLink), value, timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInProductsHeadphonesLink), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInProductsHeadphonesLink), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInProductsHeadphonesLink), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInProductsHeadphonesLink), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInProductsHeadphonesLink), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInProductsHeadphonesLink), count, timeoutMs);
  }

  async scrollLinkToEnInProductsHeadphonesLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsHeadphonesLink));
  }

  async doubleClickLinkToEnInProductsEarphonesLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsEarphonesLink));
  }

  async longPressLinkToEnInProductsEarphonesLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsEarphonesLink));
  }

  async expectLinkToEnInProductsEarphonesLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInProductsEarphonesLink), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInProductsEarphonesLink), expected, timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInProductsEarphonesLink), substring, timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInProductsEarphonesLink), value, timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInProductsEarphonesLink), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInProductsEarphonesLink), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInProductsEarphonesLink), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInProductsEarphonesLink), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInProductsEarphonesLink), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInProductsEarphonesLink), count, timeoutMs);
  }

  async scrollLinkToEnInProductsEarphonesLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsEarphonesLink));
  }

  async doubleClickLinkToEnInProductsInEarMonitoringLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsInEarMonitoringLink));
  }

  async longPressLinkToEnInProductsInEarMonitoringLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsInEarMonitoringLink));
  }

  async expectLinkToEnInProductsInEarMonitoringLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInProductsInEarMonitoringLink), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInProductsInEarMonitoringLink), expected, timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInProductsInEarMonitoringLink), substring, timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInProductsInEarMonitoringLink), value, timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInProductsInEarMonitoringLink), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInProductsInEarMonitoringLink), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInProductsInEarMonitoringLink), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInProductsInEarMonitoringLink), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInProductsInEarMonitoringLink), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInProductsInEarMonitoringLink), count, timeoutMs);
  }

  async scrollLinkToEnInProductsInEarMonitoringLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsInEarMonitoringLink));
  }

  async doubleClickLinkToEnInProductsMixersLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMixersLink));
  }

  async longPressLinkToEnInProductsMixersLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMixersLink));
  }

  async expectLinkToEnInProductsMixersLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInProductsMixersLink), timeoutMs);
  }

  async expectLinkToEnInProductsMixersLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInProductsMixersLink), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMixersLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInProductsMixersLink), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMixersLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInProductsMixersLink), value, timeoutMs);
  }

  async expectLinkToEnInProductsMixersLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInProductsMixersLink), timeoutMs);
  }

  async expectLinkToEnInProductsMixersLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInProductsMixersLink), timeoutMs);
  }

  async expectLinkToEnInProductsMixersLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInProductsMixersLink), timeoutMs);
  }

  async expectLinkToEnInProductsMixersLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInProductsMixersLink), timeoutMs);
  }

  async expectLinkToEnInProductsMixersLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInProductsMixersLink), timeoutMs);
  }

  async expectLinkToEnInProductsMixersLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInProductsMixersLink), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMixersLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsMixersLink));
  }

  async doubleClickLinkToEnInProductsAccessoriesLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsAccessoriesLink));
  }

  async longPressLinkToEnInProductsAccessoriesLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsAccessoriesLink));
  }

  async expectLinkToEnInProductsAccessoriesLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInProductsAccessoriesLink), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInProductsAccessoriesLink), expected, timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInProductsAccessoriesLink), substring, timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInProductsAccessoriesLink), value, timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInProductsAccessoriesLink), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInProductsAccessoriesLink), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInProductsAccessoriesLink), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInProductsAccessoriesLink), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInProductsAccessoriesLink), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInProductsAccessoriesLink), count, timeoutMs);
  }

  async scrollLinkToEnInProductsAccessoriesLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsAccessoriesLink));
  }

  async doubleClickLinkToEnInProductsSoftwareLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsSoftwareLink));
  }

  async longPressLinkToEnInProductsSoftwareLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsSoftwareLink));
  }

  async expectLinkToEnInProductsSoftwareLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInProductsSoftwareLink), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInProductsSoftwareLink), expected, timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInProductsSoftwareLink), substring, timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInProductsSoftwareLink), value, timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInProductsSoftwareLink), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInProductsSoftwareLink), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInProductsSoftwareLink), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInProductsSoftwareLink), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInProductsSoftwareLink), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInProductsSoftwareLink), count, timeoutMs);
  }

  async scrollLinkToEnInProductsSoftwareLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProductsSoftwareLink));
  }

  async doubleClickLinkToEnInProducts(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProducts));
  }

  async longPressLinkToEnInProducts(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProducts));
  }

  async expectLinkToEnInProductsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInProducts), expected, timeoutMs);
  }

  async expectLinkToEnInProductsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInProducts), substring, timeoutMs);
  }

  async expectLinkToEnInProductsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInProducts), value, timeoutMs);
  }

  async expectLinkToEnInProductsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInProducts), count, timeoutMs);
  }

  async scrollLinkToEnInProductsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInProducts));
  }

  async longPressAboutShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.aboutShure));
  }

  async expectAboutShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.aboutShure), expected, timeoutMs);
  }

  async expectAboutShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.aboutShure), substring, timeoutMs);
  }

  async expectAboutShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.aboutShure), value, timeoutMs);
  }

  async expectAboutShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.aboutShure), count, timeoutMs);
  }

  async scrollAboutShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.aboutShure));
  }

  async doubleClickLinkToEnInAboutUs(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInAboutUs));
  }

  async longPressLinkToEnInAboutUs(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInAboutUs));
  }

  async expectLinkToEnInAboutUsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInAboutUs), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInAboutUs), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInAboutUs), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInAboutUs), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInAboutUs));
  }

  async doubleClickLinkToEnInAboutUsHistory(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInAboutUsHistory));
  }

  async longPressLinkToEnInAboutUsHistory(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInAboutUsHistory));
  }

  async expectLinkToEnInAboutUsHistoryHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInAboutUsHistory), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInAboutUsHistory), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInAboutUsHistory), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInAboutUsHistory), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsHistoryIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInAboutUsHistory));
  }

  async doubleClickLinkToEnInCareers(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInCareers));
  }

  async longPressLinkToEnInCareers(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInCareers));
  }

  async expectLinkToEnInCareersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInCareers), expected, timeoutMs);
  }

  async expectLinkToEnInCareersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInCareers), substring, timeoutMs);
  }

  async expectLinkToEnInCareersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInCareers), value, timeoutMs);
  }

  async expectLinkToEnInCareersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInCareers), count, timeoutMs);
  }

  async scrollLinkToEnInCareersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInCareers));
  }

  async doubleClickLinkToEnInAboutUsTheMixMatters(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInAboutUsTheMixMatters));
  }

  async longPressLinkToEnInAboutUsTheMixMatters(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInAboutUsTheMixMatters));
  }

  async expectLinkToEnInAboutUsTheMixMattersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInAboutUsTheMixMatters), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInAboutUsTheMixMatters), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInAboutUsTheMixMatters), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInAboutUsTheMixMatters), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsTheMixMattersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInAboutUsTheMixMatters));
  }

  async doubleClickLinkToEnInAboutUsSustainability(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInAboutUsSustainability));
  }

  async longPressLinkToEnInAboutUsSustainability(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInAboutUsSustainability));
  }

  async expectLinkToEnInAboutUsSustainabilityHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInAboutUsSustainability), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInAboutUsSustainability), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInAboutUsSustainability), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInAboutUsSustainability), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsSustainabilityIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInAboutUsSustainability));
  }

  async doubleClickLinkToEnInPartners(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInPartners));
  }

  async longPressLinkToEnInPartners(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInPartners));
  }

  async expectLinkToEnInPartnersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInPartners), expected, timeoutMs);
  }

  async expectLinkToEnInPartnersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInPartners), substring, timeoutMs);
  }

  async expectLinkToEnInPartnersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInPartners), value, timeoutMs);
  }

  async expectLinkToEnInPartnersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInPartners), count, timeoutMs);
  }

  async scrollLinkToEnInPartnersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInPartners));
  }

  async doubleClickChangeCookiePreferences(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.changeCookiePreferences));
  }

  async longPressChangeCookiePreferences(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.changeCookiePreferences));
  }

  async expectChangeCookiePreferencesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.changeCookiePreferences), expected, timeoutMs);
  }

  async expectChangeCookiePreferencesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.changeCookiePreferences), substring, timeoutMs);
  }

  async expectChangeCookiePreferencesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.changeCookiePreferences), value, timeoutMs);
  }

  async expectChangeCookiePreferencesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.changeCookiePreferences), count, timeoutMs);
  }

  async scrollChangeCookiePreferencesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.changeCookiePreferences));
  }

  async doubleClickLinkToEnInLegalCandidatePrivacyPolicy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async longPressLinkToEnInLegalCandidatePrivacyPolicy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInLegalCandidatePrivacyPolicy), expected, timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInLegalCandidatePrivacyPolicy), substring, timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInLegalCandidatePrivacyPolicy), value, timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInLegalCandidatePrivacyPolicy), count, timeoutMs);
  }

  async scrollLinkToEnInLegalCandidatePrivacyPolicyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async longPressInsightsEvents(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.insightsEvents));
  }

  async expectInsightsEventsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.insightsEvents), expected, timeoutMs);
  }

  async expectInsightsEventsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.insightsEvents), substring, timeoutMs);
  }

  async expectInsightsEventsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.insightsEvents), value, timeoutMs);
  }

  async expectInsightsEventsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.insightsEvents), count, timeoutMs);
  }

  async scrollInsightsEventsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.insightsEvents));
  }

  async doubleClickLinkToEnInInsights(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsights));
  }

  async longPressLinkToEnInInsights(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsights));
  }

  async expectLinkToEnInInsightsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInInsights), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInInsights), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInInsights), value, timeoutMs);
  }

  async expectLinkToEnInInsightsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInInsights), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInInsights));
  }

  async doubleClickLinkToEnInNewsroom(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroom));
  }

  async longPressLinkToEnInNewsroom(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroom));
  }

  async expectLinkToEnInNewsroomHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInNewsroom), expected, timeoutMs);
  }

  async expectLinkToEnInNewsroomContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInNewsroom), substring, timeoutMs);
  }

  async expectLinkToEnInNewsroomValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInNewsroom), value, timeoutMs);
  }

  async expectLinkToEnInNewsroomEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInNewsroom), count, timeoutMs);
  }

  async scrollLinkToEnInNewsroomIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInNewsroom));
  }

  async doubleClickLinkToEnInEvents(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInEvents));
  }

  async longPressLinkToEnInEvents(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInEvents));
  }

  async expectLinkToEnInEventsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInEvents), expected, timeoutMs);
  }

  async expectLinkToEnInEventsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInEvents), substring, timeoutMs);
  }

  async expectLinkToEnInEventsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInEvents), value, timeoutMs);
  }

  async expectLinkToEnInEventsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInEvents), count, timeoutMs);
  }

  async scrollLinkToEnInEventsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInEvents));
  }

  async doubleClickLinkToEnInLivestream(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInLivestream));
  }

  async longPressLinkToEnInLivestream(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInLivestream));
  }

  async expectLinkToEnInLivestreamHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInLivestream), expected, timeoutMs);
  }

  async expectLinkToEnInLivestreamContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInLivestream), substring, timeoutMs);
  }

  async expectLinkToEnInLivestreamValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInLivestream), value, timeoutMs);
  }

  async expectLinkToEnInLivestreamEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInLivestream), count, timeoutMs);
  }

  async scrollLinkToEnInLivestreamIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInLivestream));
  }

  async doubleClickLinkToEnInAboutUsSpectrum(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInAboutUsSpectrum));
  }

  async longPressLinkToEnInAboutUsSpectrum(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInAboutUsSpectrum));
  }

  async expectLinkToEnInAboutUsSpectrumHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInAboutUsSpectrum), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInAboutUsSpectrum), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInAboutUsSpectrum), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInAboutUsSpectrum), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsSpectrumIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInAboutUsSpectrum));
  }

  async longPressSupportButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.supportButton));
  }

  async expectSupportButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.supportButton), expected, timeoutMs);
  }

  async expectSupportButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.supportButton), substring, timeoutMs);
  }

  async expectSupportButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.supportButton), value, timeoutMs);
  }

  async expectSupportButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.supportButton), count, timeoutMs);
  }

  async scrollSupportButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.supportButton));
  }

  async doubleClickLinkToEnInSupportServiceRepair(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInSupportServiceRepair));
  }

  async longPressLinkToEnInSupportServiceRepair(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInSupportServiceRepair));
  }

  async expectLinkToEnInSupportServiceRepairHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInSupportServiceRepair), expected, timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInSupportServiceRepair), substring, timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInSupportServiceRepair), value, timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInSupportServiceRepair), count, timeoutMs);
  }

  async scrollLinkToEnInSupportServiceRepairIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInSupportServiceRepair));
  }

  async doubleClickLinkToEnInSearch(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInSearch));
  }

  async longPressLinkToEnInSearch(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInSearch));
  }

  async expectLinkToEnInSearchHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInSearch), expected, timeoutMs);
  }

  async expectLinkToEnInSearchContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInSearch), substring, timeoutMs);
  }

  async expectLinkToEnInSearchValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInSearch), value, timeoutMs);
  }

  async expectLinkToEnInSearchEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInSearch), count, timeoutMs);
  }

  async scrollLinkToEnInSearchIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInSearch));
  }

  async doubleClickLinkToEnInSupportTools(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInSupportTools));
  }

  async longPressLinkToEnInSupportTools(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInSupportTools));
  }

  async expectLinkToEnInSupportToolsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInSupportTools), expected, timeoutMs);
  }

  async expectLinkToEnInSupportToolsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInSupportTools), substring, timeoutMs);
  }

  async expectLinkToEnInSupportToolsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInSupportTools), value, timeoutMs);
  }

  async expectLinkToEnInSupportToolsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInSupportTools), count, timeoutMs);
  }

  async scrollLinkToEnInSupportToolsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInSupportTools));
  }

  async doubleClickLinkToEnInShureAcademy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInShureAcademy));
  }

  async longPressLinkToEnInShureAcademy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInShureAcademy));
  }

  async expectLinkToEnInShureAcademyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInShureAcademy), expected, timeoutMs);
  }

  async expectLinkToEnInShureAcademyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInShureAcademy), substring, timeoutMs);
  }

  async expectLinkToEnInShureAcademyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInShureAcademy), value, timeoutMs);
  }

  async expectLinkToEnInShureAcademyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInShureAcademy), count, timeoutMs);
  }

  async scrollLinkToEnInShureAcademyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInShureAcademy));
  }

  async doubleClickLinkToEnInSupportDownloadsSoftwareFirmwareArchive(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async longPressLinkToEnInSupportDownloadsSoftwareFirmwareArchive(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), expected, timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), substring, timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), value, timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), count, timeoutMs);
  }

  async scrollLinkToEnInSupportDownloadsSoftwareFirmwareArchiveIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async doubleClickLinkToEnInSupportWarranty(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInSupportWarranty));
  }

  async longPressLinkToEnInSupportWarranty(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInSupportWarranty));
  }

  async expectLinkToEnInSupportWarrantyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInSupportWarranty), expected, timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInSupportWarranty), substring, timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInSupportWarranty), value, timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInSupportWarranty), count, timeoutMs);
  }

  async scrollLinkToEnInSupportWarrantyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInSupportWarranty));
  }

  async doubleClickLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async longPressLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), expected, timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), substring, timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), value, timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), count, timeoutMs);
  }

  async scrollLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async doubleClickLinkToEnInAboutUsSecurity(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInAboutUsSecurity));
  }

  async longPressLinkToEnInAboutUsSecurity(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInAboutUsSecurity));
  }

  async expectLinkToEnInAboutUsSecurityHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInAboutUsSecurity), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInAboutUsSecurity), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInAboutUsSecurity), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInAboutUsSecurity), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsSecurityIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInAboutUsSecurity));
  }

  async doubleClickLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLink));
  }

  async longPressLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLink));
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLink), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLink), expected, timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLink), substring, timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLink), value, timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLink), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLink), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLink), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLink), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLink), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLink), count, timeoutMs);
  }

  async scrollLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsLink));
  }

  async doubleClickLinkToHttpsWwwFacebookComShureinc(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async longPressLinkToHttpsWwwFacebookComShureinc(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async expectLinkToHttpsWwwFacebookComShureincHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToHttpsWwwFacebookComShureinc), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToHttpsWwwFacebookComShureinc), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToHttpsWwwFacebookComShureinc), value, timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToHttpsWwwFacebookComShureinc), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwFacebookComShureincIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async doubleClickLinkToHttpsTwitterComShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsTwitterComShure));
  }

  async longPressLinkToHttpsTwitterComShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsTwitterComShure));
  }

  async expectLinkToHttpsTwitterComShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToHttpsTwitterComShure), expected, timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToHttpsTwitterComShure), substring, timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToHttpsTwitterComShure), value, timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToHttpsTwitterComShure), count, timeoutMs);
  }

  async scrollLinkToHttpsTwitterComShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsTwitterComShure));
  }

  async doubleClickLinkToHttpsWwwInstagramComShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsWwwInstagramComShure));
  }

  async longPressLinkToHttpsWwwInstagramComShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsWwwInstagramComShure));
  }

  async expectLinkToHttpsWwwInstagramComShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToHttpsWwwInstagramComShure), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToHttpsWwwInstagramComShure), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToHttpsWwwInstagramComShure), value, timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToHttpsWwwInstagramComShure), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwInstagramComShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsWwwInstagramComShure));
  }

  async doubleClickLinkToHttpsWwwLinkedinComCompanyShureIncorporated(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async longPressLinkToHttpsWwwLinkedinComCompanyShureIncorporated(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), value, timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwLinkedinComCompanyShureIncorporatedIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async doubleClickLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async longPressLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), expected, timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), substring, timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), value, timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), count, timeoutMs);
  }

  async scrollLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async doubleClickLinkToHttpsWwwYoutubeComUserShureinc(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async longPressLinkToHttpsWwwYoutubeComUserShureinc(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToHttpsWwwYoutubeComUserShureinc), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToHttpsWwwYoutubeComUserShureinc), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToHttpsWwwYoutubeComUserShureinc), value, timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToHttpsWwwYoutubeComUserShureinc), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwYoutubeComUserShureincIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async doubleClickLinkToHttpsWwwTiktokComShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsWwwTiktokComShure));
  }

  async longPressLinkToHttpsWwwTiktokComShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsWwwTiktokComShure));
  }

  async expectLinkToHttpsWwwTiktokComShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToHttpsWwwTiktokComShure), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToHttpsWwwTiktokComShure), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToHttpsWwwTiktokComShure), value, timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToHttpsWwwTiktokComShure), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwTiktokComShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToHttpsWwwTiktokComShure));
  }

  async doubleClickLinkToEnInLegalPrivacy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInLegalPrivacy));
  }

  async longPressLinkToEnInLegalPrivacy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInLegalPrivacy));
  }

  async expectLinkToEnInLegalPrivacyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInLegalPrivacy), expected, timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInLegalPrivacy), substring, timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInLegalPrivacy), value, timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInLegalPrivacy), count, timeoutMs);
  }

  async scrollLinkToEnInLegalPrivacyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInLegalPrivacy));
  }

  async doubleClickLinkToEnInLegalTermsAndConditionsOfWebsiteUse(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async longPressLinkToEnInLegalTermsAndConditionsOfWebsiteUse(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), expected, timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), substring, timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), value, timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), count, timeoutMs);
  }

  async scrollLinkToEnInLegalTermsAndConditionsOfWebsiteUseIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async doubleClickLinkToEnInLegal(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInLegal));
  }

  async longPressLinkToEnInLegal(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInLegal));
  }

  async expectLinkToEnInLegalHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInLegal), expected, timeoutMs);
  }

  async expectLinkToEnInLegalContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInLegal), substring, timeoutMs);
  }

  async expectLinkToEnInLegalValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInLegal), value, timeoutMs);
  }

  async expectLinkToEnInLegalEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInLegal), count, timeoutMs);
  }

  async scrollLinkToEnInLegalIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInLegal));
  }

  async doubleClickLinkToEnInLegalImprint(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.linkToEnInLegalImprint));
  }

  async longPressLinkToEnInLegalImprint(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.linkToEnInLegalImprint));
  }

  async expectLinkToEnInLegalImprintHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.linkToEnInLegalImprint), expected, timeoutMs);
  }

  async expectLinkToEnInLegalImprintContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.linkToEnInLegalImprint), substring, timeoutMs);
  }

  async expectLinkToEnInLegalImprintValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.linkToEnInLegalImprint), value, timeoutMs);
  }

  async expectLinkToEnInLegalImprintEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.linkToEnInLegalImprint), count, timeoutMs);
  }

  async scrollLinkToEnInLegalImprintIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.linkToEnInLegalImprint));
  }

  async longPressProductColorButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.productColorButton));
  }

  async expectProductColorButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.productColorButton), timeoutMs);
  }

  async expectProductColorButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.productColorButton), expected, timeoutMs);
  }

  async expectProductColorButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.productColorButton), substring, timeoutMs);
  }

  async expectProductColorButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.productColorButton), value, timeoutMs);
  }

  async expectProductColorButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.productColorButton), timeoutMs);
  }

  async expectProductColorButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.productColorButton), timeoutMs);
  }

  async expectProductColorButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.productColorButton), timeoutMs);
  }

  async expectProductColorButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.productColorButton), timeoutMs);
  }

  async expectProductColorButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.productColorButton), timeoutMs);
  }

  async expectProductColorButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.productColorButton), count, timeoutMs);
  }

  async scrollProductColorButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.productColorButton));
  }

}
