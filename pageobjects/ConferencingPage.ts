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

export class ConferencingPage {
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
    webHeroConferencingPageWebp: { strategy: 'altText' as const, value: 'web_hero_conferencing_page.webp', role: 'img', actionKind: 'generic' as const },
    trueUnderstandingStartsWith: { strategy: 'role' as const, value: 'True Understanding Starts with Extraordinary', role: 'heading', level: 1, actionKind: 'text' as const },
    linkToEnInConferencingWatchvideo: { strategy: 'role' as const, value: 'Link to /en-IN/conferencing#watchvideo', role: 'link', actionKind: 'link' as const },
    whyChooseShure: { strategy: 'role' as const, value: 'Why Choose Shure?', role: 'heading', level: 2, actionKind: 'text' as const },
    play: { strategy: 'role' as const, value: 'play', role: 'button', actionKind: 'button' as const },
    superiorQuality: { strategy: 'role' as const, value: 'Superior Quality', role: 'heading', level: 3, actionKind: 'text' as const },
    aiPoweredAndFlexible: { strategy: 'role' as const, value: 'AI-Powered and Flexible', role: 'heading', level: 3, actionKind: 'text' as const },
    scalableSolutions: { strategy: 'role' as const, value: 'Scalable Solutions', role: 'heading', level: 3, actionKind: 'text' as const },
    enterpriseReady: { strategy: 'role' as const, value: 'Enterprise-Ready', role: 'heading', level: 3, actionKind: 'text' as const },
    chooseYourWorkspace: { strategy: 'role' as const, value: 'Choose your Workspace', role: 'heading', level: 2, actionKind: 'text' as const },
    linkToEnInRoomTypeMeetingRoom: { strategy: 'role' as const, value: 'Link to /en-IN/room-type/meeting-room', role: 'link', actionKind: 'link' as const },
    conferenceRoom4PeopleDesatHrTif: { strategy: 'altText' as const, value: 'Conference Room_4 People_Desat_HR.tif', role: 'img', actionKind: 'generic' as const },
    linkToEnInRoomTypeMeetingRoomLink: { strategy: 'role' as const, value: 'Link to /en-IN/room-type/meeting-room', role: 'link', actionKind: 'link' as const },
    linkToEnInRoomTypeBoardroom: { strategy: 'role' as const, value: 'Link to /en-IN/room-type/boardroom', role: 'link', actionKind: 'link' as const },
    ecosystemLifeStyleImageJpMXA920MXA9102WebWebp: { strategy: 'altText' as const, value: 'ecosystem_life style image_JP_MXA920_MXA910_2_web.webp', role: 'img', actionKind: 'generic' as const },
    linkToEnInRoomTypeBoardroomLink: { strategy: 'role' as const, value: 'Link to /en-IN/room-type/boardroom', role: 'link', actionKind: 'link' as const },
    linkToEnInRoomTypeClassroom: { strategy: 'role' as const, value: 'Link to /en-IN/room-type/classroom', role: 'link', actionKind: 'link' as const },
    trainingClassroomIMXF5MXA920MXW2XMxp6LogitechWebp: { strategy: 'altText' as const, value: 'Training-Classroom_IMXF5_MXA920_MXW2X_MXP-6_Logitech..webp', role: 'img', actionKind: 'generic' as const },
    linkToEnInRoomTypeClassroomLink: { strategy: 'role' as const, value: 'Link to /en-IN/room-type/classroom', role: 'link', actionKind: 'link' as const },
    linkToEnInRoomTypeHomeOffice: { strategy: 'role' as const, value: 'Link to /en-IN/room-type/home-office', role: 'link', actionKind: 'link' as const },
    personalWorkspaceMV7AONIC5006Webp: { strategy: 'altText' as const, value: 'Personal-Workspace_MV7+_AONIC50_06.webp', role: 'img', actionKind: 'generic' as const },
    linkToEnInRoomTypeHomeOfficeLink: { strategy: 'role' as const, value: 'Link to /en-IN/room-type/home-office', role: 'link', actionKind: 'link' as const },
    designedForThePlatforms: { strategy: 'role' as const, value: 'Designed for the Platforms You Trust', role: 'heading', level: 2, actionKind: 'text' as const },
    linkToEnInPartnersMicrosoft: { strategy: 'role' as const, value: 'Link to /en-IN/partners/microsoft', role: 'link', actionKind: 'link' as const },
    linkToEnInPartnersZoom: { strategy: 'role' as const, value: 'Link to /en-IN/partners/zoom', role: 'link', actionKind: 'link' as const },
    areYourCollaborationInvestments: { strategy: 'role' as const, value: 'ARE YOUR COLLABORATION INVESTMENTS DELIVERING REAL', role: 'heading', level: 1, actionKind: 'text' as const },
    downloadIdcSFreeWhite: { strategy: 'role' as const, value: 'Download IDC’s Free White Paper Now', role: 'link', actionKind: 'link' as const },
    exploreTheToolsBehind: { strategy: 'role' as const, value: 'Explore the Tools Behind the Clarity', role: 'heading', level: 2, actionKind: 'text' as const },
    linkToEnInSolutionsIntellimix: { strategy: 'role' as const, value: 'Link to /en-IN/solutions/intellimix', role: 'link', actionKind: 'link' as const },
    iMXRK80LifestyleLargeRoomWideAngleMultiDisplayWebp: { strategy: 'altText' as const, value: 'IMXRK80-Lifestyle-Large Room-WideAngle-MultiDisplay.webp', role: 'img', actionKind: 'generic' as const },
    linkToEnInSolutionsIntellimixLink: { strategy: 'role' as const, value: 'Link to /en-IN/solutions/intellimix', role: 'link', actionKind: 'link' as const },
    linkToEnInSolutionsMicroflexEcosystem: { strategy: 'role' as const, value: 'Link to /en-IN/solutions/microflex-ecosystem', role: 'link', actionKind: 'link' as const },
    mxwNeXtA009Boardroom2Webp: { strategy: 'altText' as const, value: 'MXW_neXt_A009_boardroom_2.webp', role: 'img', actionKind: 'generic' as const },
    linkToEnInSolutionsMicroflexEcosystemLink: { strategy: 'role' as const, value: 'Link to /en-IN/solutions/microflex-ecosystem', role: 'link', actionKind: 'link' as const },
    linkToEnInRoomTypeHomeOfficeLinkToEnInRoomTypeHome: { strategy: 'role' as const, value: 'Link to /en-IN/room-type/home-office', role: 'link', actionKind: 'link' as const },
    shureRoomDesigner: { strategy: 'role' as const, value: 'SHURE ROOM DESIGNER', role: 'heading', level: 1, actionKind: 'text' as const },
    designYourRoom: { strategy: 'role' as const, value: 'Design Your Room', role: 'link', actionKind: 'link' as const },
    hearFromItLeaders: { strategy: 'role' as const, value: 'Hear from IT Leaders Who Switched to Shure', role: 'heading', level: 2, actionKind: 'text' as const },
    microflexEcosystemLogoWebp: { strategy: 'altText' as const, value: 'microflex_ecosystem_logo.webp', role: 'img', actionKind: 'generic' as const },
    mattJohnsonWebp: { strategy: 'altText' as const, value: 'Matt_Johnson.webp', role: 'img', actionKind: 'generic' as const },
    pauseAutoplay: { strategy: 'role' as const, value: 'Pause autoplay', role: 'button', actionKind: 'button' as const },
    previousSlide: { strategy: 'role' as const, value: 'Previous slide', role: 'button', actionKind: 'button' as const },
    nextSlide: { strategy: 'role' as const, value: 'Next slide', role: 'button', actionKind: 'button' as const },
    realWorldResults: { strategy: 'role' as const, value: 'Real-World Results', role: 'heading', level: 2, actionKind: 'text' as const },
    linkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultants: { strategy: 'role' as const, value: 'Link to /en-IN/insights/consistency-matters-solving-everyday-collaboration-challenges-at-axiom-consultants', role: 'link', actionKind: 'link' as const },
    axiomConsultantsCaseStudyIMXRK50MeetingRoomJpeg: { strategy: 'altText' as const, value: 'AxiomConsultants-CaseStudy_IMXRK50_MeetingRoom.jpeg', role: 'img', actionKind: 'generic' as const },
    consistencyMattersSolvingEveryday: { strategy: 'role' as const, value: 'Consistency Matters: Solving Everyday', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsLink: { strategy: 'role' as const, value: 'Link to /en-IN/insights/consistency-matters-solving-everyday-collaboration-challenges-at-axiom-consultants', role: 'link', actionKind: 'link' as const },
    linkToEnInInsightsTsinghuaSemEnhancesSmartEducationWithShureAudioSolutionsTsinghuaSemEnhancesSmartEd: { strategy: 'role' as const, value: 'Link to /en-IN/insights/tsinghua-sem-enhances-smart-education-with-shure-audio-solutions', role: 'link', scope: 'ul.splide__list > li', scopeText: 'Tsinghua SEM Enhances Smart Education with Shure Audio Solutions', actionKind: 'link' as const },
    tsinghuaUniversityCaseStudyMxcwWebp: { strategy: 'altText' as const, value: 'Tsinghua University _Case-Study_MXCW.webp', role: 'img', actionKind: 'generic' as const },
    tsinghuaSemEnhancesSmart: { strategy: 'role' as const, value: 'Tsinghua SEM Enhances Smart Education with Shure', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInInsightsUniversidadAnahuacPueblaCaseStudy: { strategy: 'role' as const, value: 'Link to /en-IN/insights/universidad_anahuac_puebla_case_study', role: 'link', actionKind: 'link' as const },
    caseStudyShureUniversidadAnHuacPuebla5Webp: { strategy: 'altText' as const, value: 'Case Study_Shure_Universidad Anáhuac Puebla_5.webp', role: 'img', actionKind: 'generic' as const },
    universidadAnHuacPueblaTransforms: { strategy: 'role' as const, value: 'Universidad Anáhuac Puebla Transforms Hybrid', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInInsightsUniversidadAnahuacPueblaCaseStudyLink: { strategy: 'role' as const, value: 'Link to /en-IN/insights/universidad_anahuac_puebla_case_study', role: 'link', actionKind: 'link' as const },
    linkToEnInInsightsHowIntellimixRoomKitsModernisedDraytonManorsCollaborationSpaceHowIntellimixRoomKitsMode: { strategy: 'role' as const, value: 'Link to /en-IN/insights/how-intellimix-room-kits-modernised-drayton-manors-collaboration-space', role: 'link', scope: 'ul.splide__list > li', scopeText: 'How Intellimix™ Room Kits Modernised Drayton Manor’s Collaboration Space', actionKind: 'link' as const },
    caseStudyDraytonManorPark4Jpeg: { strategy: 'altText' as const, value: 'CaseStudyDraytonManorPark4.jpeg', role: 'img', actionKind: 'generic' as const },
    howIntellimixRoomKits: { strategy: 'role' as const, value: 'How Intellimix™ Room Kits Modernised Drayton', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInInsightsMxa920InstallationElevatesZurichAgileWorkspaceMXA920InstallationElevatesZ: { strategy: 'role' as const, value: 'Link to /en-IN/insights/mxa920-installation-elevates-zurich-agile-workspace', role: 'link', scope: 'ul.splide__list > li', scopeText: 'MXA920 Installation Elevates Zurich Agile Workspace', actionKind: 'link' as const },
    caseStudyZurichAustraliaCoverImageJpeg: { strategy: 'altText' as const, value: 'Case-study-zurich-australia-cover-image.jpeg', role: 'img', actionKind: 'generic' as const },
    mXA920InstallationElevatesZurich: { strategy: 'role' as const, value: 'MXA920 Installation Elevates Zurich Agile', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaboration: { strategy: 'role' as const, value: 'Link to /en-IN/insights/innovation-in-action-unified-communications-envisioning-room-transforms-collaboration', role: 'link', actionKind: 'link' as const },
    unifiedCommunicationsIMXRK80TechnologyEnvisioningCenterJpeg: { strategy: 'altText' as const, value: 'UnifiedCommunications-IMXRK80-TechnologyEnvisioningCenter.jpeg', role: 'img', actionKind: 'generic' as const },
    innovationInActionUnified: { strategy: 'role' as const, value: 'Innovation in Action: Unified Communications’', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationLink: { strategy: 'role' as const, value: 'Link to /en-IN/insights/innovation-in-action-unified-communications-envisioning-room-transforms-collaboration', role: 'link', actionKind: 'link' as const },
    linkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenix: { strategy: 'role' as const, value: 'Link to /en-IN/insights/enhancing-communication-and-learning-u-of-a-college-of-medicine-phoenix', role: 'link', actionKind: 'link' as const },
    uofACollegeOfMedicine: { strategy: 'altText' as const, value: 'UofA College of Medicine Phoenix - MXA901 Conference Room.webp', role: 'img', actionKind: 'generic' as const },
    enhancingCommunicationAndLearning: { strategy: 'role' as const, value: 'Enhancing Communication and Learning at the', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixLink: { strategy: 'role' as const, value: 'Link to /en-IN/insights/enhancing-communication-and-learning-u-of-a-college-of-medicine-phoenix', role: 'link', actionKind: 'link' as const },
    linkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRooms: { strategy: 'role' as const, value: 'Link to /en-IN/insights/forte-enhances-hybrid-collaboration-in-microsoft-teams-rooms', role: 'link', actionKind: 'link' as const },
    iMXRK30ForteMXA902Webp: { strategy: 'altText' as const, value: 'IMXRK30-FORTE-MXA902.webp', role: 'img', actionKind: 'generic' as const },
    fortEnhancesHybridCollaboration: { strategy: 'role' as const, value: 'FORTÉ Enhances Hybrid Collaboration in Microsoft', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsLink: { strategy: 'role' as const, value: 'Link to /en-IN/insights/forte-enhances-hybrid-collaboration-in-microsoft-teams-rooms', role: 'link', actionKind: 'link' as const },
    linkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoices: { strategy: 'role' as const, value: 'Link to /en-IN/insights/solasto-corporation-achieves-seamless-hybrid-meetings-with-natural-voices', role: 'link', actionKind: 'link' as const },
    mxa920SolastoTopWebp: { strategy: 'altText' as const, value: 'mxa920-solasto-top.webp', role: 'img', actionKind: 'generic' as const },
    solastoCorporationAchievesSeamless: { strategy: 'role' as const, value: 'Solasto Corporation Achieves Seamless Hybrid', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesLink: { strategy: 'role' as const, value: 'Link to /en-IN/insights/solasto-corporation-achieves-seamless-hybrid-meetings-with-natural-voices', role: 'link', actionKind: 'link' as const },
    previousSlideButton: { strategy: 'role' as const, value: 'Previous slide', role: 'button', actionKind: 'button' as const },
    nextSlideButton: { strategy: 'role' as const, value: 'Next slide', role: 'button', actionKind: 'button' as const },
    shureServiceForConference: { strategy: 'role' as const, value: 'Shure Service for Conference Room Optimization', role: 'heading', level: 2, actionKind: 'text' as const },
    linkToEnInSupportShurecloud: { strategy: 'role' as const, value: 'Link to /en-IN/support/shurecloud', role: 'link', actionKind: 'link' as const },
    shureCloud: { strategy: 'role' as const, value: 'Shure Cloud', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInSupportShurecloudLink: { strategy: 'role' as const, value: 'Link to /en-IN/support/shurecloud', role: 'link', actionKind: 'link' as const },
    linkToEnInAboutUsSecurity: { strategy: 'role' as const, value: 'Link to /en-IN/about-us/security', role: 'link', actionKind: 'link' as const },
    security: { strategy: 'role' as const, value: 'Security', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInAboutUsSecurityLink: { strategy: 'role' as const, value: 'Link to /en-IN/about-us/security', role: 'link', actionKind: 'link' as const },
    linkToEnInSupport: { strategy: 'role' as const, value: 'Link to /en-IN/support', role: 'link', actionKind: 'link' as const },
    customerSupport: { strategy: 'role' as const, value: 'Customer Support', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInSupportLink: { strategy: 'role' as const, value: 'Link to /en-IN/support', role: 'link', actionKind: 'link' as const },
    resources: { strategy: 'role' as const, value: 'Resources', role: 'heading', level: 2, actionKind: 'text' as const },
    blogs: { strategy: 'role' as const, value: 'Blogs', role: 'tab', actionKind: 'button' as const },
    whitepapers: { strategy: 'role' as const, value: 'Whitepapers', role: 'tab', actionKind: 'button' as const },
    videos: { strategy: 'role' as const, value: 'Videos', role: 'tab', actionKind: 'button' as const },
    linkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnership: { strategy: 'role' as const, value: 'Link to /en-IN/insights/meeting-room-av-lower-total-cost-of-ownership', role: 'link', actionKind: 'link' as const },
    imxbpkBSplitMediumRoom5Jpeg: { strategy: 'altText' as const, value: 'IMXBPK-B_Split_Medium_Room_5.jpeg', role: 'img', actionKind: 'generic' as const },
    meetingRoomAvDelivering: { strategy: 'role' as const, value: 'Meeting Room AV: Delivering a Great Experience and', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipLink: { strategy: 'role' as const, value: 'Link to /en-IN/insights/meeting-room-av-lower-total-cost-of-ownership', role: 'link', actionKind: 'link' as const },
    linkToEnInInsightsIdcInsightAiOutcomesDataCapturedRoomIdcInsightAiOutcomesAreO: { strategy: 'role' as const, value: 'Link to /en-IN/insights/idc-insight-ai-outcomes-data-captured-room', role: 'link', scope: 'ul.splide__list > li', scopeText: 'IDC Insight: AI Outcomes Are Only as Good as the Data Captured in the Room', actionKind: 'link' as const },
    imxbpkWBlueMediumRoom1Webp: { strategy: 'altText' as const, value: 'IMXBPK-W_Blue_Medium_Room_1.webp', role: 'img', actionKind: 'generic' as const },
    idcInsightAiOutcomes: { strategy: 'role' as const, value: 'IDC Insight: AI Outcomes Are Only as Good as the', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInInsightsNewPassiveVsActiveLoudspeakerPassiveOrActiveChoosingA: { strategy: 'role' as const, value: 'Link to /en-IN/insights/new-passive-vs-active-loudspeaker', role: 'link', scope: 'ul.splide__list > li', scopeText: 'Passive Or Active – Choosing a Conferencing Loudspeaker', actionKind: 'link' as const },
    trainingUShapeIMXF5MXA920MXW2XMxp6LogitechWebp: { strategy: 'altText' as const, value: 'Training-U-Shape_IMXF5_MXA920_MXW2X_MXP-6_Logitech.webp', role: 'img', actionKind: 'generic' as const },
    passiveOrActive: { strategy: 'role' as const, value: 'Passive Or Active – Choosing a Conferencing', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInInsightsEvaluateTotalValueVideoBarDeploymentHowToEvaluateTheTotalValu: { strategy: 'role' as const, value: 'Link to /en-IN/insights/evaluate-total-value-video-bar-deployment', role: 'link', scope: 'ul.splide__list > li', scopeText: 'How to Evaluate the Total Value of a Video Bar Deployment', actionKind: 'link' as const },
    meetingLargeIMXRK70Jpeg: { strategy: 'altText' as const, value: 'Meeting-Large_IMXRK70.jpeg', role: 'img', actionKind: 'generic' as const },
    howToEvaluateThe: { strategy: 'role' as const, value: 'How to Evaluate the Total Value of a Video Bar', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInInsightsFrostSullivanShureIntellimixRoomKitReviewWhatFrostSullivanFoundWh: { strategy: 'role' as const, value: 'Link to /en-IN/insights/frost-sullivan-shure-intellimix-room-kit-review', role: 'link', scope: 'ul.splide__list > li', scopeText: 'What Frost & Sullivan Found When Testing the Shure IntelliMix Room Kit', actionKind: 'link' as const },
    frostAndSullivanRoomkitsNoQuotePurpleRead1280x720Jpeg: { strategy: 'altText' as const, value: 'FrostAndSullivan_roomkits_NoQuote_Purple_Read_1280x720.jpeg', role: 'img', actionKind: 'generic' as const },
    whatFrostSullivan: { strategy: 'role' as const, value: 'What Frost & Sullivan Found When Testing the Shure', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInInsightsVoiceLiftTakesCommunicationToANewLevelFromHardToHearToCrystalC: { strategy: 'role' as const, value: 'Link to /en-IN/insights/voice-lift-takes-communication-to-a-new-level', role: 'link', scope: 'ul.splide__list > li', scopeText: 'From Hard to Hear to Crystal Clear: The Power of Voice Lift in Meeting Rooms', actionKind: 'link' as const },
    hkuMXA910VoiceLift4CaseStudyWebp: { strategy: 'altText' as const, value: 'HKU_MXA910_Voice-Lift-4_Case-Study.webp', role: 'img', actionKind: 'generic' as const },
    fromHardToHear: { strategy: 'role' as const, value: 'From Hard to Hear to Crystal Clear: The Power of', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInInsightsChooseConferencingTechnologyHybridMeetingsHowToChooseConferencingTec: { strategy: 'role' as const, value: 'Link to /en-IN/insights/choose-conferencing-technology-hybrid-meetings', role: 'link', scope: 'ul.splide__list > li', scopeText: 'How to Choose Conferencing Technology for Better Hybrid Meeting Experiences', actionKind: 'link' as const },
    meetingGreenIMXRK50Z03Jpeg: { strategy: 'altText' as const, value: 'Meeting-Green_IMXRK50Z_03.jpeg', role: 'img', actionKind: 'generic' as const },
    howToChooseConferencing: { strategy: 'role' as const, value: 'How to Choose Conferencing Technology for Better', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInInsightsSevenQuestionsItTeamsConferencingSolutionSevenQuestionsItTeamsShoul: { strategy: 'role' as const, value: 'Link to /en-IN/insights/seven-questions-it-teams-conferencing-solution', role: 'link', scope: 'ul.splide__list > li', scopeText: 'Seven Questions IT Teams Should Ask Before Choosing a Conferencing Solution', actionKind: 'link' as const },
    imxrkLifestyleCameraPOVJpeg: { strategy: 'altText' as const, value: 'IMXRK-Lifestyle_CameraPOV.jpeg', role: 'img', actionKind: 'generic' as const },
    sevenQuestionsItTeams: { strategy: 'role' as const, value: 'Seven Questions IT Teams Should Ask Before', role: 'heading', level: 3, actionKind: 'text' as const },
    linkToEnInInsightsMeetingRoomTechnologyHybridMeetingEquityHowMeetingRoomTechnologyCa: { strategy: 'role' as const, value: 'Link to /en-IN/insights/meeting-room-technology-hybrid-meeting-equity', role: 'link', scope: 'ul.splide__list > li', scopeText: 'How Meeting Room Technology Can Improve Equity in Hybrid Meetings', actionKind: 'link' as const },
    imxbpkBLargeRoom5Jpeg: { strategy: 'altText' as const, value: 'IMXBPK-B_Large_Room_5.jpeg', role: 'img', actionKind: 'generic' as const },
    howMeetingRoomTechnology: { strategy: 'role' as const, value: 'How Meeting Room Technology Can Improve Equity in', role: 'heading', level: 3, actionKind: 'text' as const },
    previousSlidePreviousSlide: { strategy: 'role' as const, value: 'Previous slide', role: 'button', actionKind: 'button' as const },
    nextSlideNextSlide: { strategy: 'role' as const, value: 'Next slide', role: 'button', actionKind: 'button' as const },
    frequentlyAskedQuestions: { strategy: 'role' as const, value: 'Frequently Asked Questions', role: 'heading', level: 2, actionKind: 'text' as const },
    accordionTitlePanel: { strategy: 'css' as const, value: '#accordion_button_38de1e22-d699-4ace-b913-94d0965a6b80', role: 'button', actionKind: 'button' as const },
    accordionTitlePanelButton: { strategy: 'css' as const, value: '#accordion_button_79b658e7-7ec5-4dda-998e-bc637e7df490', role: 'button', actionKind: 'button' as const },
    accordionTitlePanelAccordionTitlePanel: { strategy: 'css' as const, value: '#accordion_button_84f9f446-581f-4942-a45c-a98347b62778', role: 'button', actionKind: 'button' as const },
    accordionTitlePanelButton2: { strategy: 'css' as const, value: '#accordion_button_95571e0d-7182-457a-a803-fd3b989ae09e', role: 'button', actionKind: 'button' as const },
    iMXRK5070LifestyleMediumRoomCloseWebp: { strategy: 'altText' as const, value: 'IMXRK50-70-Lifestyle_Medium Room-Close.webp', role: 'img', actionKind: 'generic' as const },
    getStartedWithShure: { strategy: 'role' as const, value: 'Get Started with Shure Collaboration and', role: 'heading', level: 2, actionKind: 'text' as const },
    linkToEnInConferencingContactAnExpert: { strategy: 'role' as const, value: 'Link to /en-IN/conferencing/contact-an-expert', role: 'link', actionKind: 'link' as const },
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
    linkToEnInAboutUsSecurityLinkToEnInAboutUsSecuri: { strategy: 'role' as const, value: 'Link to /en-IN/about-us/security', role: 'link', actionKind: 'link' as const },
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
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.skipToContent));
  }

  async doubleClickSkipToContent(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.skipToContent));
  }

  async expectSkipToContentVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.skipToContent), timeoutMs, soft);
  }

  async clickIndia(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.india));
  }

  async doubleClickIndia(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.india));
  }

  async expectIndiaVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.india), timeoutMs, soft);
  }

  async clickLinkToEnInPartnerLocator(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInPartnerLocator));
  }

  async expectLinkToEnInPartnerLocatorVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInPartnerLocator), timeoutMs, soft);
  }

  async clickLinkToHttpsCloudShureCom(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsCloudShureCom));
  }

  async expectLinkToHttpsCloudShureComVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsCloudShureCom), timeoutMs, soft);
  }

  async clickLinkToEnIn(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnIn));
  }

  async expectLinkToEnInVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnIn), timeoutMs, soft);
  }

  async clickProducts(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.products));
  }

  async doubleClickProducts(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.products));
  }

  async expectProductsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.products), timeoutMs, soft);
  }

  async clickDiscover(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.discover));
  }

  async doubleClickDiscover(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.discover));
  }

  async expectDiscoverVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.discover), timeoutMs, soft);
  }

  async clickSupport(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.support));
  }

  async doubleClickSupport(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.support));
  }

  async expectSupportVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.support), timeoutMs, soft);
  }

  async fillSearch(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, ConferencingPage.L.search), value);
  }

  async clearSearch(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, ConferencingPage.L.search));
  }

  async getSearchValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.search));
  }

  async expectSearchVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.search), timeoutMs, soft);
  }

  async clickSearchIcon(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.searchIcon));
  }

  async expectSearchIconVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.searchIcon), timeoutMs, soft);
  }

  async clickWebHeroConferencingPageWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.webHeroConferencingPageWebp));
  }

  async expectWebHeroConferencingPageWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.webHeroConferencingPageWebp), timeoutMs, soft);
  }

  async getInnerTextTrueUnderstandingStartsWith(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.trueUnderstandingStartsWith));
  }

  async expectTrueUnderstandingStartsWithVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.trueUnderstandingStartsWith), timeoutMs, soft);
  }

  async clickLinkToEnInConferencingWatchvideo(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInConferencingWatchvideo));
  }

  async expectLinkToEnInConferencingWatchvideoVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInConferencingWatchvideo), timeoutMs, soft);
  }

  async getInnerTextWhyChooseShure(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.whyChooseShure));
  }

  async expectWhyChooseShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.whyChooseShure), timeoutMs, soft);
  }

  async clickPlay(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.play));
  }

  async doubleClickPlay(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.play));
  }

  async expectPlayVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.play), timeoutMs, soft);
  }

  async getInnerTextSuperiorQuality(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.superiorQuality));
  }

  async expectSuperiorQualityVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.superiorQuality), timeoutMs, soft);
  }

  async getInnerTextAiPoweredAndFlexible(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.aiPoweredAndFlexible));
  }

  async expectAiPoweredAndFlexibleVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.aiPoweredAndFlexible), timeoutMs, soft);
  }

  async getInnerTextScalableSolutions(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.scalableSolutions));
  }

  async expectScalableSolutionsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.scalableSolutions), timeoutMs, soft);
  }

  async getInnerTextEnterpriseReady(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.enterpriseReady));
  }

  async expectEnterpriseReadyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.enterpriseReady), timeoutMs, soft);
  }

  async getInnerTextChooseYourWorkspace(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.chooseYourWorkspace));
  }

  async expectChooseYourWorkspaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.chooseYourWorkspace), timeoutMs, soft);
  }

  async clickLinkToEnInRoomTypeMeetingRoom(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeMeetingRoom));
  }

  async expectLinkToEnInRoomTypeMeetingRoomVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeMeetingRoom), timeoutMs, soft);
  }

  async clickConferenceRoom4PeopleDesatHrTif(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.conferenceRoom4PeopleDesatHrTif));
  }

  async expectConferenceRoom4PeopleDesatHrTifVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.conferenceRoom4PeopleDesatHrTif), timeoutMs, soft);
  }

  async clickLinkToEnInRoomTypeMeetingRoomLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeMeetingRoomLink));
  }

  async expectLinkToEnInRoomTypeMeetingRoomLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeMeetingRoomLink), timeoutMs, soft);
  }

  async clickLinkToEnInRoomTypeBoardroom(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeBoardroom));
  }

  async expectLinkToEnInRoomTypeBoardroomVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeBoardroom), timeoutMs, soft);
  }

  async clickEcosystemLifeStyleImageJpMXA920MXA9102WebWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.ecosystemLifeStyleImageJpMXA920MXA9102WebWebp));
  }

  async expectEcosystemLifeStyleImageJpMXA920MXA9102WebWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.ecosystemLifeStyleImageJpMXA920MXA9102WebWebp), timeoutMs, soft);
  }

  async clickLinkToEnInRoomTypeBoardroomLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeBoardroomLink));
  }

  async expectLinkToEnInRoomTypeBoardroomLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeBoardroomLink), timeoutMs, soft);
  }

  async clickLinkToEnInRoomTypeClassroom(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeClassroom));
  }

  async expectLinkToEnInRoomTypeClassroomVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeClassroom), timeoutMs, soft);
  }

  async clickTrainingClassroomIMXF5MXA920MXW2XMxp6LogitechWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.trainingClassroomIMXF5MXA920MXW2XMxp6LogitechWebp));
  }

  async expectTrainingClassroomIMXF5MXA920MXW2XMxp6LogitechWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.trainingClassroomIMXF5MXA920MXW2XMxp6LogitechWebp), timeoutMs, soft);
  }

  async clickLinkToEnInRoomTypeClassroomLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeClassroomLink));
  }

  async expectLinkToEnInRoomTypeClassroomLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeClassroomLink), timeoutMs, soft);
  }

  /** "Link to /en-IN/room-type/home-office" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). No distinguishing context was found between occurrences — check the page manually to know which is which. */
  async clickLinkToEnInRoomTypeHomeOffice(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...ConferencingPage.L.linkToEnInRoomTypeHomeOffice, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInRoomTypeHomeOfficeVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...ConferencingPage.L.linkToEnInRoomTypeHomeOffice, index }), timeoutMs, soft, index !== undefined);
  }

  /** "Personal-Workspace_MV7+_AONIC50_06.webp" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). No distinguishing context was found between occurrences — check the page manually to know which is which. */
  async clickPersonalWorkspaceMV7AONIC5006Webp(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...ConferencingPage.L.personalWorkspaceMV7AONIC5006Webp, index }), undefined, index !== undefined);
  }

  async expectPersonalWorkspaceMV7AONIC5006WebpVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...ConferencingPage.L.personalWorkspaceMV7AONIC5006Webp, index }), timeoutMs, soft, index !== undefined);
  }

  async clickLinkToEnInRoomTypeHomeOfficeLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOfficeLink));
  }

  async expectLinkToEnInRoomTypeHomeOfficeLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOfficeLink), timeoutMs, soft);
  }

  async getInnerTextDesignedForThePlatforms(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.designedForThePlatforms));
  }

  async expectDesignedForThePlatformsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.designedForThePlatforms), timeoutMs, soft);
  }

  async clickLinkToEnInPartnersMicrosoft(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInPartnersMicrosoft));
  }

  async expectLinkToEnInPartnersMicrosoftVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInPartnersMicrosoft), timeoutMs, soft);
  }

  async clickLinkToEnInPartnersZoom(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInPartnersZoom));
  }

  async expectLinkToEnInPartnersZoomVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInPartnersZoom), timeoutMs, soft);
  }

  async getInnerTextAreYourCollaborationInvestments(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.areYourCollaborationInvestments));
  }

  async expectAreYourCollaborationInvestmentsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.areYourCollaborationInvestments), timeoutMs, soft);
  }

  async clickDownloadIdcSFreeWhite(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.downloadIdcSFreeWhite));
  }

  async expectDownloadIdcSFreeWhiteVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.downloadIdcSFreeWhite), timeoutMs, soft);
  }

  async getInnerTextExploreTheToolsBehind(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.exploreTheToolsBehind));
  }

  async expectExploreTheToolsBehindVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.exploreTheToolsBehind), timeoutMs, soft);
  }

  async clickLinkToEnInSolutionsIntellimix(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsIntellimix));
  }

  async expectLinkToEnInSolutionsIntellimixVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsIntellimix), timeoutMs, soft);
  }

  async clickIMXRK80LifestyleLargeRoomWideAngleMultiDisplayWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.iMXRK80LifestyleLargeRoomWideAngleMultiDisplayWebp));
  }

  async expectIMXRK80LifestyleLargeRoomWideAngleMultiDisplayWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.iMXRK80LifestyleLargeRoomWideAngleMultiDisplayWebp), timeoutMs, soft);
  }

  async clickLinkToEnInSolutionsIntellimixLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsIntellimixLink));
  }

  async expectLinkToEnInSolutionsIntellimixLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsIntellimixLink), timeoutMs, soft);
  }

  async clickLinkToEnInSolutionsMicroflexEcosystem(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsMicroflexEcosystem));
  }

  async expectLinkToEnInSolutionsMicroflexEcosystemVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsMicroflexEcosystem), timeoutMs, soft);
  }

  async clickMxwNeXtA009Boardroom2Webp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.mxwNeXtA009Boardroom2Webp));
  }

  async expectMxwNeXtA009Boardroom2WebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.mxwNeXtA009Boardroom2Webp), timeoutMs, soft);
  }

  async clickLinkToEnInSolutionsMicroflexEcosystemLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsMicroflexEcosystemLink));
  }

  async expectLinkToEnInSolutionsMicroflexEcosystemLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsMicroflexEcosystemLink), timeoutMs, soft);
  }

  async clickLinkToEnInRoomTypeHomeOfficeLinkToEnInRoomTypeHome(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOfficeLinkToEnInRoomTypeHome));
  }

  async expectLinkToEnInRoomTypeHomeOfficeLinkToEnInRoomTypeHomeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOfficeLinkToEnInRoomTypeHome), timeoutMs, soft);
  }

  async getInnerTextShureRoomDesigner(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.shureRoomDesigner));
  }

  async expectShureRoomDesignerVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.shureRoomDesigner), timeoutMs, soft);
  }

  async clickDesignYourRoom(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.designYourRoom));
  }

  async expectDesignYourRoomVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.designYourRoom), timeoutMs, soft);
  }

  async getInnerTextHearFromItLeaders(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.hearFromItLeaders));
  }

  async expectHearFromItLeadersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.hearFromItLeaders), timeoutMs, soft);
  }

  /** "microflex_ecosystem_logo.webp" matches 3 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). No distinguishing context was found between occurrences — check the page manually to know which is which. */
  async clickMicroflexEcosystemLogoWebp(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...ConferencingPage.L.microflexEcosystemLogoWebp, index }), undefined, index !== undefined);
  }

  async expectMicroflexEcosystemLogoWebpVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...ConferencingPage.L.microflexEcosystemLogoWebp, index }), timeoutMs, soft, index !== undefined);
  }

  /** "Matt_Johnson.webp" matches 3 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). No distinguishing context was found between occurrences — check the page manually to know which is which. */
  async clickMattJohnsonWebp(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...ConferencingPage.L.mattJohnsonWebp, index }), undefined, index !== undefined);
  }

  async expectMattJohnsonWebpVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...ConferencingPage.L.mattJohnsonWebp, index }), timeoutMs, soft, index !== undefined);
  }

  async clickPauseAutoplay(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.pauseAutoplay));
  }

  async doubleClickPauseAutoplay(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.pauseAutoplay));
  }

  async expectPauseAutoplayVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.pauseAutoplay), timeoutMs, soft);
  }

  async clickPreviousSlide(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.previousSlide));
  }

  async doubleClickPreviousSlide(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.previousSlide));
  }

  async expectPreviousSlideVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.previousSlide), timeoutMs, soft);
  }

  async clickNextSlide(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.nextSlide));
  }

  async doubleClickNextSlide(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.nextSlide));
  }

  async expectNextSlideVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.nextSlide), timeoutMs, soft);
  }

  async getInnerTextRealWorldResults(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.realWorldResults));
  }

  async expectRealWorldResultsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.realWorldResults), timeoutMs, soft);
  }

  async clickLinkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultants(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultants));
  }

  async expectLinkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultants), timeoutMs, soft);
  }

  async clickAxiomConsultantsCaseStudyIMXRK50MeetingRoomJpeg(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.axiomConsultantsCaseStudyIMXRK50MeetingRoomJpeg));
  }

  async expectAxiomConsultantsCaseStudyIMXRK50MeetingRoomJpegVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.axiomConsultantsCaseStudyIMXRK50MeetingRoomJpeg), timeoutMs, soft);
  }

  async getInnerTextConsistencyMattersSolvingEveryday(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.consistencyMattersSolvingEveryday));
  }

  async expectConsistencyMattersSolvingEverydayVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.consistencyMattersSolvingEveryday), timeoutMs, soft);
  }

  async clickLinkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsLink));
  }

  async expectLinkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsLink), timeoutMs, soft);
  }

  /** "Link to /en-IN/insights/tsinghua-sem-enhances-smart-education-with-shure-audio-solutions" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: Tsinghua SEM Enhances Smart Education with Shure Audio Solutions | Tsinghua SEM Enhances Smart Education with Shure Audio Solutions. */
  async clickLinkToEnInInsightsTsinghuaSemEnhancesSmartEducationWithShureAudioSolutionsTsinghuaSemEnhancesSmartEd(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...ConferencingPage.L.linkToEnInInsightsTsinghuaSemEnhancesSmartEducationWithShureAudioSolutionsTsinghuaSemEnhancesSmartEd, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInInsightsTsinghuaSemEnhancesSmartEducationWithShureAudioSolutionsTsinghuaSemEnhancesSmartEdVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...ConferencingPage.L.linkToEnInInsightsTsinghuaSemEnhancesSmartEducationWithShureAudioSolutionsTsinghuaSemEnhancesSmartEd, index }), timeoutMs, soft, index !== undefined);
  }

  async clickTsinghuaUniversityCaseStudyMxcwWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.tsinghuaUniversityCaseStudyMxcwWebp));
  }

  async expectTsinghuaUniversityCaseStudyMxcwWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.tsinghuaUniversityCaseStudyMxcwWebp), timeoutMs, soft);
  }

  async getInnerTextTsinghuaSemEnhancesSmart(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.tsinghuaSemEnhancesSmart));
  }

  async expectTsinghuaSemEnhancesSmartVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.tsinghuaSemEnhancesSmart), timeoutMs, soft);
  }

  async clickLinkToEnInInsightsUniversidadAnahuacPueblaCaseStudy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsUniversidadAnahuacPueblaCaseStudy));
  }

  async expectLinkToEnInInsightsUniversidadAnahuacPueblaCaseStudyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsUniversidadAnahuacPueblaCaseStudy), timeoutMs, soft);
  }

  async clickCaseStudyShureUniversidadAnHuacPuebla5Webp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.caseStudyShureUniversidadAnHuacPuebla5Webp));
  }

  async expectCaseStudyShureUniversidadAnHuacPuebla5WebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.caseStudyShureUniversidadAnHuacPuebla5Webp), timeoutMs, soft);
  }

  async getInnerTextUniversidadAnHuacPueblaTransforms(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.universidadAnHuacPueblaTransforms));
  }

  async expectUniversidadAnHuacPueblaTransformsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.universidadAnHuacPueblaTransforms), timeoutMs, soft);
  }

  async clickLinkToEnInInsightsUniversidadAnahuacPueblaCaseStudyLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsUniversidadAnahuacPueblaCaseStudyLink));
  }

  async expectLinkToEnInInsightsUniversidadAnahuacPueblaCaseStudyLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsUniversidadAnahuacPueblaCaseStudyLink), timeoutMs, soft);
  }

  /** "Link to /en-IN/insights/how-intellimix-room-kits-modernised-drayton-manors-collaboration-space" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: How Intellimix™ Room Kits Modernised Drayton Manor’s Collaboration Space | How Intellimix™ Room Kits Modernised Drayton Manor’s Collaboration Space. */
  async clickLinkToEnInInsightsHowIntellimixRoomKitsModernisedDraytonManorsCollaborationSpaceHowIntellimixRoomKitsMode(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...ConferencingPage.L.linkToEnInInsightsHowIntellimixRoomKitsModernisedDraytonManorsCollaborationSpaceHowIntellimixRoomKitsMode, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInInsightsHowIntellimixRoomKitsModernisedDraytonManorsCollaborationSpaceHowIntellimixRoomKitsModeVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...ConferencingPage.L.linkToEnInInsightsHowIntellimixRoomKitsModernisedDraytonManorsCollaborationSpaceHowIntellimixRoomKitsMode, index }), timeoutMs, soft, index !== undefined);
  }

  async clickCaseStudyDraytonManorPark4Jpeg(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.caseStudyDraytonManorPark4Jpeg));
  }

  async expectCaseStudyDraytonManorPark4JpegVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.caseStudyDraytonManorPark4Jpeg), timeoutMs, soft);
  }

  async getInnerTextHowIntellimixRoomKits(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.howIntellimixRoomKits));
  }

  async expectHowIntellimixRoomKitsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.howIntellimixRoomKits), timeoutMs, soft);
  }

  /** "Link to /en-IN/insights/mxa920-installation-elevates-zurich-agile-workspace" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: MXA920 Installation Elevates Zurich Agile Workspace | MXA920 Installation Elevates Zurich Agile Workspace. */
  async clickLinkToEnInInsightsMxa920InstallationElevatesZurichAgileWorkspaceMXA920InstallationElevatesZ(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...ConferencingPage.L.linkToEnInInsightsMxa920InstallationElevatesZurichAgileWorkspaceMXA920InstallationElevatesZ, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInInsightsMxa920InstallationElevatesZurichAgileWorkspaceMXA920InstallationElevatesZVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...ConferencingPage.L.linkToEnInInsightsMxa920InstallationElevatesZurichAgileWorkspaceMXA920InstallationElevatesZ, index }), timeoutMs, soft, index !== undefined);
  }

  async clickCaseStudyZurichAustraliaCoverImageJpeg(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.caseStudyZurichAustraliaCoverImageJpeg));
  }

  async expectCaseStudyZurichAustraliaCoverImageJpegVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.caseStudyZurichAustraliaCoverImageJpeg), timeoutMs, soft);
  }

  async getInnerTextMXA920InstallationElevatesZurich(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.mXA920InstallationElevatesZurich));
  }

  async expectMXA920InstallationElevatesZurichVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.mXA920InstallationElevatesZurich), timeoutMs, soft);
  }

  async clickLinkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaboration(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaboration));
  }

  async expectLinkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaboration), timeoutMs, soft);
  }

  async clickUnifiedCommunicationsIMXRK80TechnologyEnvisioningCenterJpeg(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.unifiedCommunicationsIMXRK80TechnologyEnvisioningCenterJpeg));
  }

  async expectUnifiedCommunicationsIMXRK80TechnologyEnvisioningCenterJpegVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.unifiedCommunicationsIMXRK80TechnologyEnvisioningCenterJpeg), timeoutMs, soft);
  }

  async getInnerTextInnovationInActionUnified(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.innovationInActionUnified));
  }

  async expectInnovationInActionUnifiedVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.innovationInActionUnified), timeoutMs, soft);
  }

  async clickLinkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationLink));
  }

  async expectLinkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationLink), timeoutMs, soft);
  }

  async clickLinkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenix(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenix));
  }

  async expectLinkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenix), timeoutMs, soft);
  }

  async clickUofACollegeOfMedicine(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.uofACollegeOfMedicine));
  }

  async expectUofACollegeOfMedicineVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.uofACollegeOfMedicine), timeoutMs, soft);
  }

  async getInnerTextEnhancingCommunicationAndLearning(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.enhancingCommunicationAndLearning));
  }

  async expectEnhancingCommunicationAndLearningVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.enhancingCommunicationAndLearning), timeoutMs, soft);
  }

  async clickLinkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixLink));
  }

  async expectLinkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixLink), timeoutMs, soft);
  }

  async clickLinkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRooms(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRooms));
  }

  async expectLinkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRooms), timeoutMs, soft);
  }

  async clickIMXRK30ForteMXA902Webp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.iMXRK30ForteMXA902Webp));
  }

  async expectIMXRK30ForteMXA902WebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.iMXRK30ForteMXA902Webp), timeoutMs, soft);
  }

  async getInnerTextFortEnhancesHybridCollaboration(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.fortEnhancesHybridCollaboration));
  }

  async expectFortEnhancesHybridCollaborationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.fortEnhancesHybridCollaboration), timeoutMs, soft);
  }

  async clickLinkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsLink));
  }

  async expectLinkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsLink), timeoutMs, soft);
  }

  async clickLinkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoices(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoices));
  }

  async expectLinkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoices), timeoutMs, soft);
  }

  async clickMxa920SolastoTopWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.mxa920SolastoTopWebp));
  }

  async expectMxa920SolastoTopWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.mxa920SolastoTopWebp), timeoutMs, soft);
  }

  async getInnerTextSolastoCorporationAchievesSeamless(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.solastoCorporationAchievesSeamless));
  }

  async expectSolastoCorporationAchievesSeamlessVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.solastoCorporationAchievesSeamless), timeoutMs, soft);
  }

  async clickLinkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesLink));
  }

  async expectLinkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesLink), timeoutMs, soft);
  }

  async clickPreviousSlideButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.previousSlideButton));
  }

  async doubleClickPreviousSlideButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.previousSlideButton));
  }

  async expectPreviousSlideButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.previousSlideButton), timeoutMs, soft);
  }

  async clickNextSlideButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.nextSlideButton));
  }

  async doubleClickNextSlideButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.nextSlideButton));
  }

  async expectNextSlideButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.nextSlideButton), timeoutMs, soft);
  }

  async getInnerTextShureServiceForConference(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.shureServiceForConference));
  }

  async expectShureServiceForConferenceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.shureServiceForConference), timeoutMs, soft);
  }

  async clickLinkToEnInSupportShurecloud(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportShurecloud));
  }

  async expectLinkToEnInSupportShurecloudVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportShurecloud), timeoutMs, soft);
  }

  async getInnerTextShureCloud(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.shureCloud));
  }

  async expectShureCloudVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.shureCloud), timeoutMs, soft);
  }

  async clickLinkToEnInSupportShurecloudLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportShurecloudLink));
  }

  async expectLinkToEnInSupportShurecloudLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportShurecloudLink), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsSecurity(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurity));
  }

  async expectLinkToEnInAboutUsSecurityVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurity), timeoutMs, soft);
  }

  async getInnerTextSecurity(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.security));
  }

  async expectSecurityVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.security), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsSecurityLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurityLink));
  }

  async expectLinkToEnInAboutUsSecurityLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurityLink), timeoutMs, soft);
  }

  async clickLinkToEnInSupport(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupport));
  }

  async expectLinkToEnInSupportVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupport), timeoutMs, soft);
  }

  async getInnerTextCustomerSupport(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.customerSupport));
  }

  async expectCustomerSupportVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.customerSupport), timeoutMs, soft);
  }

  async clickLinkToEnInSupportLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportLink));
  }

  async expectLinkToEnInSupportLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportLink), timeoutMs, soft);
  }

  async getInnerTextResources(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.resources));
  }

  async expectResourcesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.resources), timeoutMs, soft);
  }

  async clickBlogs(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.blogs));
  }

  async doubleClickBlogs(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.blogs));
  }

  async expectBlogsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.blogs), timeoutMs, soft);
  }

  async clickWhitepapers(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.whitepapers));
  }

  async doubleClickWhitepapers(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.whitepapers));
  }

  async expectWhitepapersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.whitepapers), timeoutMs, soft);
  }

  async clickVideos(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.videos));
  }

  async doubleClickVideos(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.videos));
  }

  async expectVideosVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.videos), timeoutMs, soft);
  }

  async clickLinkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnership(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnership));
  }

  async expectLinkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnership), timeoutMs, soft);
  }

  async clickImxbpkBSplitMediumRoom5Jpeg(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.imxbpkBSplitMediumRoom5Jpeg));
  }

  async expectImxbpkBSplitMediumRoom5JpegVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.imxbpkBSplitMediumRoom5Jpeg), timeoutMs, soft);
  }

  async getInnerTextMeetingRoomAvDelivering(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.meetingRoomAvDelivering));
  }

  async expectMeetingRoomAvDeliveringVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.meetingRoomAvDelivering), timeoutMs, soft);
  }

  async clickLinkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipLink));
  }

  async expectLinkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipLink), timeoutMs, soft);
  }

  /** "Link to /en-IN/insights/idc-insight-ai-outcomes-data-captured-room" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: IDC Insight: AI Outcomes Are Only as Good as the Data Captured in the Room | IDC Insight: AI Outcomes Are Only as Good as the Data Captured in the Room. */
  async clickLinkToEnInInsightsIdcInsightAiOutcomesDataCapturedRoomIdcInsightAiOutcomesAreO(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...ConferencingPage.L.linkToEnInInsightsIdcInsightAiOutcomesDataCapturedRoomIdcInsightAiOutcomesAreO, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInInsightsIdcInsightAiOutcomesDataCapturedRoomIdcInsightAiOutcomesAreOVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...ConferencingPage.L.linkToEnInInsightsIdcInsightAiOutcomesDataCapturedRoomIdcInsightAiOutcomesAreO, index }), timeoutMs, soft, index !== undefined);
  }

  async clickImxbpkWBlueMediumRoom1Webp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.imxbpkWBlueMediumRoom1Webp));
  }

  async expectImxbpkWBlueMediumRoom1WebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.imxbpkWBlueMediumRoom1Webp), timeoutMs, soft);
  }

  async getInnerTextIdcInsightAiOutcomes(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.idcInsightAiOutcomes));
  }

  async expectIdcInsightAiOutcomesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.idcInsightAiOutcomes), timeoutMs, soft);
  }

  /** "Link to /en-IN/insights/new-passive-vs-active-loudspeaker" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: Passive Or Active – Choosing a Conferencing Loudspeaker | Passive Or Active – Choosing a Conferencing Loudspeaker. */
  async clickLinkToEnInInsightsNewPassiveVsActiveLoudspeakerPassiveOrActiveChoosingA(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...ConferencingPage.L.linkToEnInInsightsNewPassiveVsActiveLoudspeakerPassiveOrActiveChoosingA, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInInsightsNewPassiveVsActiveLoudspeakerPassiveOrActiveChoosingAVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...ConferencingPage.L.linkToEnInInsightsNewPassiveVsActiveLoudspeakerPassiveOrActiveChoosingA, index }), timeoutMs, soft, index !== undefined);
  }

  async clickTrainingUShapeIMXF5MXA920MXW2XMxp6LogitechWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.trainingUShapeIMXF5MXA920MXW2XMxp6LogitechWebp));
  }

  async expectTrainingUShapeIMXF5MXA920MXW2XMxp6LogitechWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.trainingUShapeIMXF5MXA920MXW2XMxp6LogitechWebp), timeoutMs, soft);
  }

  async getInnerTextPassiveOrActive(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.passiveOrActive));
  }

  async expectPassiveOrActiveVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.passiveOrActive), timeoutMs, soft);
  }

  /** "Link to /en-IN/insights/evaluate-total-value-video-bar-deployment" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: How to Evaluate the Total Value of a Video Bar Deployment | How to Evaluate the Total Value of a Video Bar Deployment. */
  async clickLinkToEnInInsightsEvaluateTotalValueVideoBarDeploymentHowToEvaluateTheTotalValu(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...ConferencingPage.L.linkToEnInInsightsEvaluateTotalValueVideoBarDeploymentHowToEvaluateTheTotalValu, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInInsightsEvaluateTotalValueVideoBarDeploymentHowToEvaluateTheTotalValuVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...ConferencingPage.L.linkToEnInInsightsEvaluateTotalValueVideoBarDeploymentHowToEvaluateTheTotalValu, index }), timeoutMs, soft, index !== undefined);
  }

  async clickMeetingLargeIMXRK70Jpeg(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.meetingLargeIMXRK70Jpeg));
  }

  async expectMeetingLargeIMXRK70JpegVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.meetingLargeIMXRK70Jpeg), timeoutMs, soft);
  }

  async getInnerTextHowToEvaluateThe(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.howToEvaluateThe));
  }

  async expectHowToEvaluateTheVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.howToEvaluateThe), timeoutMs, soft);
  }

  /** "Link to /en-IN/insights/frost-sullivan-shure-intellimix-room-kit-review" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: What Frost & Sullivan Found When Testing the Shure IntelliMix Room Kit | What Frost & Sullivan Found When Testing the Shure IntelliMix Room Kit. */
  async clickLinkToEnInInsightsFrostSullivanShureIntellimixRoomKitReviewWhatFrostSullivanFoundWh(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...ConferencingPage.L.linkToEnInInsightsFrostSullivanShureIntellimixRoomKitReviewWhatFrostSullivanFoundWh, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInInsightsFrostSullivanShureIntellimixRoomKitReviewWhatFrostSullivanFoundWhVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...ConferencingPage.L.linkToEnInInsightsFrostSullivanShureIntellimixRoomKitReviewWhatFrostSullivanFoundWh, index }), timeoutMs, soft, index !== undefined);
  }

  async clickFrostAndSullivanRoomkitsNoQuotePurpleRead1280x720Jpeg(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.frostAndSullivanRoomkitsNoQuotePurpleRead1280x720Jpeg));
  }

  async expectFrostAndSullivanRoomkitsNoQuotePurpleRead1280x720JpegVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.frostAndSullivanRoomkitsNoQuotePurpleRead1280x720Jpeg), timeoutMs, soft);
  }

  async getInnerTextWhatFrostSullivan(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.whatFrostSullivan));
  }

  async expectWhatFrostSullivanVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.whatFrostSullivan), timeoutMs, soft);
  }

  /** "Link to /en-IN/insights/voice-lift-takes-communication-to-a-new-level" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: From Hard to Hear to Crystal Clear: The Power of Voice Lift in Meeting Rooms | From Hard to Hear to Crystal Clear: The Power of Voice Lift in Meeting Rooms. */
  async clickLinkToEnInInsightsVoiceLiftTakesCommunicationToANewLevelFromHardToHearToCrystalC(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...ConferencingPage.L.linkToEnInInsightsVoiceLiftTakesCommunicationToANewLevelFromHardToHearToCrystalC, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInInsightsVoiceLiftTakesCommunicationToANewLevelFromHardToHearToCrystalCVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...ConferencingPage.L.linkToEnInInsightsVoiceLiftTakesCommunicationToANewLevelFromHardToHearToCrystalC, index }), timeoutMs, soft, index !== undefined);
  }

  async clickHkuMXA910VoiceLift4CaseStudyWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.hkuMXA910VoiceLift4CaseStudyWebp));
  }

  async expectHkuMXA910VoiceLift4CaseStudyWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.hkuMXA910VoiceLift4CaseStudyWebp), timeoutMs, soft);
  }

  async getInnerTextFromHardToHear(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.fromHardToHear));
  }

  async expectFromHardToHearVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.fromHardToHear), timeoutMs, soft);
  }

  /** "Link to /en-IN/insights/choose-conferencing-technology-hybrid-meetings" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: How to Choose Conferencing Technology for Better Hybrid Meeting Experiences | How to Choose Conferencing Technology for Better Hybrid Meeting Experiences. */
  async clickLinkToEnInInsightsChooseConferencingTechnologyHybridMeetingsHowToChooseConferencingTec(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...ConferencingPage.L.linkToEnInInsightsChooseConferencingTechnologyHybridMeetingsHowToChooseConferencingTec, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInInsightsChooseConferencingTechnologyHybridMeetingsHowToChooseConferencingTecVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...ConferencingPage.L.linkToEnInInsightsChooseConferencingTechnologyHybridMeetingsHowToChooseConferencingTec, index }), timeoutMs, soft, index !== undefined);
  }

  async clickMeetingGreenIMXRK50Z03Jpeg(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.meetingGreenIMXRK50Z03Jpeg));
  }

  async expectMeetingGreenIMXRK50Z03JpegVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.meetingGreenIMXRK50Z03Jpeg), timeoutMs, soft);
  }

  async getInnerTextHowToChooseConferencing(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.howToChooseConferencing));
  }

  async expectHowToChooseConferencingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.howToChooseConferencing), timeoutMs, soft);
  }

  /** "Link to /en-IN/insights/seven-questions-it-teams-conferencing-solution" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: Seven Questions IT Teams Should Ask Before Choosing a Conferencing Solution | Seven Questions IT Teams Should Ask Before Choosing a Conferencing Solution. */
  async clickLinkToEnInInsightsSevenQuestionsItTeamsConferencingSolutionSevenQuestionsItTeamsShoul(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...ConferencingPage.L.linkToEnInInsightsSevenQuestionsItTeamsConferencingSolutionSevenQuestionsItTeamsShoul, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInInsightsSevenQuestionsItTeamsConferencingSolutionSevenQuestionsItTeamsShoulVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...ConferencingPage.L.linkToEnInInsightsSevenQuestionsItTeamsConferencingSolutionSevenQuestionsItTeamsShoul, index }), timeoutMs, soft, index !== undefined);
  }

  async clickImxrkLifestyleCameraPOVJpeg(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.imxrkLifestyleCameraPOVJpeg));
  }

  async expectImxrkLifestyleCameraPOVJpegVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.imxrkLifestyleCameraPOVJpeg), timeoutMs, soft);
  }

  async getInnerTextSevenQuestionsItTeams(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.sevenQuestionsItTeams));
  }

  async expectSevenQuestionsItTeamsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.sevenQuestionsItTeams), timeoutMs, soft);
  }

  /** "Link to /en-IN/insights/meeting-room-technology-hybrid-meeting-equity" matches 2 elements with the exact same locator (e.g. a repeated list/feed item) — pass index (0-based) to pick a specific occurrence; omit it to use whichever match is currently visible (click helpers pick the in-viewport one, assertions check the first). Context seen per occurrence: How Meeting Room Technology Can Improve Equity in Hybrid Meetings | How Meeting Room Technology Can Improve Equity in Hybrid Meetings. */
  async clickLinkToEnInInsightsMeetingRoomTechnologyHybridMeetingEquityHowMeetingRoomTechnologyCa(index?: number): Promise<void> {
    await clickWhenVisible(webLocator(this.page, { ...ConferencingPage.L.linkToEnInInsightsMeetingRoomTechnologyHybridMeetingEquityHowMeetingRoomTechnologyCa, index }), undefined, index !== undefined);
  }

  async expectLinkToEnInInsightsMeetingRoomTechnologyHybridMeetingEquityHowMeetingRoomTechnologyCaVisible(timeoutMs = 30_000, soft = true, index?: number): Promise<void> {
    await expectVisible(webLocator(this.page, { ...ConferencingPage.L.linkToEnInInsightsMeetingRoomTechnologyHybridMeetingEquityHowMeetingRoomTechnologyCa, index }), timeoutMs, soft, index !== undefined);
  }

  async clickImxbpkBLargeRoom5Jpeg(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.imxbpkBLargeRoom5Jpeg));
  }

  async expectImxbpkBLargeRoom5JpegVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.imxbpkBLargeRoom5Jpeg), timeoutMs, soft);
  }

  async getInnerTextHowMeetingRoomTechnology(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.howMeetingRoomTechnology));
  }

  async expectHowMeetingRoomTechnologyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.howMeetingRoomTechnology), timeoutMs, soft);
  }

  async clickPreviousSlidePreviousSlide(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.previousSlidePreviousSlide));
  }

  async doubleClickPreviousSlidePreviousSlide(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.previousSlidePreviousSlide));
  }

  async expectPreviousSlidePreviousSlideVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.previousSlidePreviousSlide), timeoutMs, soft);
  }

  async clickNextSlideNextSlide(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.nextSlideNextSlide));
  }

  async doubleClickNextSlideNextSlide(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.nextSlideNextSlide));
  }

  async expectNextSlideNextSlideVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.nextSlideNextSlide), timeoutMs, soft);
  }

  async getInnerTextFrequentlyAskedQuestions(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.frequentlyAskedQuestions));
  }

  async expectFrequentlyAskedQuestionsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.frequentlyAskedQuestions), timeoutMs, soft);
  }

  async clickAccordionTitlePanel(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.accordionTitlePanel));
  }

  async doubleClickAccordionTitlePanel(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.accordionTitlePanel));
  }

  async expectAccordionTitlePanelVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.accordionTitlePanel), timeoutMs, soft);
  }

  async clickAccordionTitlePanelButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.accordionTitlePanelButton));
  }

  async doubleClickAccordionTitlePanelButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.accordionTitlePanelButton));
  }

  async expectAccordionTitlePanelButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.accordionTitlePanelButton), timeoutMs, soft);
  }

  async clickAccordionTitlePanelAccordionTitlePanel(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.accordionTitlePanelAccordionTitlePanel));
  }

  async doubleClickAccordionTitlePanelAccordionTitlePanel(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.accordionTitlePanelAccordionTitlePanel));
  }

  async expectAccordionTitlePanelAccordionTitlePanelVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.accordionTitlePanelAccordionTitlePanel), timeoutMs, soft);
  }

  async clickAccordionTitlePanelButton2(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.accordionTitlePanelButton2));
  }

  async doubleClickAccordionTitlePanelButton2(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.accordionTitlePanelButton2));
  }

  async expectAccordionTitlePanelButton2Visible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.accordionTitlePanelButton2), timeoutMs, soft);
  }

  async clickIMXRK5070LifestyleMediumRoomCloseWebp(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.iMXRK5070LifestyleMediumRoomCloseWebp));
  }

  async expectIMXRK5070LifestyleMediumRoomCloseWebpVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.iMXRK5070LifestyleMediumRoomCloseWebp), timeoutMs, soft);
  }

  async getInnerTextGetStartedWithShure(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.getStartedWithShure));
  }

  async expectGetStartedWithShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.getStartedWithShure), timeoutMs, soft);
  }

  async clickLinkToEnInConferencingContactAnExpert(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInConferencingContactAnExpert));
  }

  async expectLinkToEnInConferencingContactAnExpertVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInConferencingContactAnExpert), timeoutMs, soft);
  }

  async clickLinkToEnInLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInLink));
  }

  async expectLinkToEnInLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInLink), timeoutMs, soft);
  }

  async getInnerTextStayConnected(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ConferencingPage.L.stayConnected));
  }

  async expectStayConnectedVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.stayConnected), timeoutMs, soft);
  }

  async clickLinkToEnInNewsletter(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInNewsletter));
  }

  async expectLinkToEnInNewsletterVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInNewsletter), timeoutMs, soft);
  }

  async clickProductsButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.productsButton));
  }

  async doubleClickProductsButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.productsButton));
  }

  async expectProductsButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.productsButton), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMicrophones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsMicrophones));
  }

  async expectLinkToEnInProductsMicrophonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsMicrophones), timeoutMs, soft);
  }

  async clickLinkToEnInProductsWirelessSystems(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsWirelessSystems));
  }

  async expectLinkToEnInProductsWirelessSystemsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsWirelessSystems), timeoutMs, soft);
  }

  async clickLinkToEnInProductsVideoConferencing(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsVideoConferencing));
  }

  async expectLinkToEnInProductsVideoConferencingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsVideoConferencing), timeoutMs, soft);
  }

  async clickLinkToEnInProductsHeadphones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsHeadphones));
  }

  async expectLinkToEnInProductsHeadphonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsHeadphones), timeoutMs, soft);
  }

  async clickLinkToEnInProductsEarphones(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsEarphones));
  }

  async expectLinkToEnInProductsEarphonesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsEarphones), timeoutMs, soft);
  }

  async clickLinkToEnInProductsInEarMonitoring(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsInEarMonitoring));
  }

  async expectLinkToEnInProductsInEarMonitoringVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsInEarMonitoring), timeoutMs, soft);
  }

  async clickLinkToEnInProductsMixers(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsMixers));
  }

  async expectLinkToEnInProductsMixersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsMixers), timeoutMs, soft);
  }

  async clickLinkToEnInProductsAccessories(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsAccessories));
  }

  async expectLinkToEnInProductsAccessoriesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsAccessories), timeoutMs, soft);
  }

  async clickLinkToEnInProductsSoftware(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsSoftware));
  }

  async expectLinkToEnInProductsSoftwareVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsSoftware), timeoutMs, soft);
  }

  async clickLinkToEnInProducts(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProducts));
  }

  async expectLinkToEnInProductsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProducts), timeoutMs, soft);
  }

  async clickAboutShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.aboutShure));
  }

  async doubleClickAboutShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.aboutShure));
  }

  async expectAboutShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.aboutShure), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUs(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUs));
  }

  async expectLinkToEnInAboutUsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUs), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsHistory(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsHistory));
  }

  async expectLinkToEnInAboutUsHistoryVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsHistory), timeoutMs, soft);
  }

  async clickLinkToEnInCareers(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInCareers));
  }

  async expectLinkToEnInCareersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInCareers), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsTheMixMatters(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async expectLinkToEnInAboutUsTheMixMattersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsSustainability(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSustainability));
  }

  async expectLinkToEnInAboutUsSustainabilityVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSustainability), timeoutMs, soft);
  }

  async clickLinkToEnInPartners(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInPartners));
  }

  async expectLinkToEnInPartnersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInPartners), timeoutMs, soft);
  }

  async clickChangeCookiePreferences(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.changeCookiePreferences));
  }

  async expectChangeCookiePreferencesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.changeCookiePreferences), timeoutMs, soft);
  }

  async clickLinkToEnInLegalCandidatePrivacyPolicy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs, soft);
  }

  async clickInsightsEvents(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.insightsEvents));
  }

  async doubleClickInsightsEvents(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.insightsEvents));
  }

  async expectInsightsEventsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.insightsEvents), timeoutMs, soft);
  }

  async clickLinkToEnInInsights(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsights));
  }

  async expectLinkToEnInInsightsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsights), timeoutMs, soft);
  }

  async clickLinkToEnInNewsroom(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInNewsroom));
  }

  async expectLinkToEnInNewsroomVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInNewsroom), timeoutMs, soft);
  }

  async clickLinkToEnInEvents(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInEvents));
  }

  async expectLinkToEnInEventsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInEvents), timeoutMs, soft);
  }

  async clickLinkToEnInLivestream(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInLivestream));
  }

  async expectLinkToEnInLivestreamVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInLivestream), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsSpectrum(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSpectrum));
  }

  async expectLinkToEnInAboutUsSpectrumVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSpectrum), timeoutMs, soft);
  }

  async clickSupportButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.supportButton));
  }

  async doubleClickSupportButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.supportButton));
  }

  async expectSupportButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.supportButton), timeoutMs, soft);
  }

  async clickLinkToEnInSupportServiceRepair(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportServiceRepair));
  }

  async expectLinkToEnInSupportServiceRepairVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportServiceRepair), timeoutMs, soft);
  }

  async clickLinkToEnInSearch(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSearch));
  }

  async expectLinkToEnInSearchVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSearch), timeoutMs, soft);
  }

  async clickLinkToEnInSupportTools(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportTools));
  }

  async expectLinkToEnInSupportToolsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportTools), timeoutMs, soft);
  }

  async clickLinkToEnInShureAcademy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInShureAcademy));
  }

  async expectLinkToEnInShureAcademyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInShureAcademy), timeoutMs, soft);
  }

  async clickLinkToEnInSupportDownloadsSoftwareFirmwareArchive(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs, soft);
  }

  async clickLinkToEnInSupportWarranty(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportWarranty));
  }

  async expectLinkToEnInSupportWarrantyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportWarranty), timeoutMs, soft);
  }

  async clickLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs, soft);
  }

  async clickLinkToEnInAboutUsSecurityLinkToEnInAboutUsSecuri(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurityLinkToEnInAboutUsSecuri));
  }

  async expectLinkToEnInAboutUsSecurityLinkToEnInAboutUsSecuriVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurityLinkToEnInAboutUsSecuri), timeoutMs, soft);
  }

  async clickLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs, soft);
  }

  async clickLinkToEnInSupportLinkToEnInSupport(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportLinkToEnInSupport));
  }

  async expectLinkToEnInSupportLinkToEnInSupportVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwFacebookComShureinc(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async expectLinkToHttpsWwwFacebookComShureincVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs, soft);
  }

  async clickLinkToHttpsTwitterComShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsTwitterComShure));
  }

  async expectLinkToHttpsTwitterComShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsTwitterComShure), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwInstagramComShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwInstagramComShure));
  }

  async expectLinkToHttpsWwwInstagramComShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwInstagramComShure), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwLinkedinComCompanyShureIncorporated(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs, soft);
  }

  async clickLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwYoutubeComUserShureinc(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs, soft);
  }

  async clickLinkToHttpsWwwTiktokComShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwTiktokComShure));
  }

  async expectLinkToHttpsWwwTiktokComShureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwTiktokComShure), timeoutMs, soft);
  }

  async clickLinkToEnInLegalPrivacy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInLegalPrivacy));
  }

  async expectLinkToEnInLegalPrivacyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInLegalPrivacy), timeoutMs, soft);
  }

  async clickLinkToEnInLegalTermsAndConditionsOfWebsiteUse(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs, soft);
  }

  async clickLinkToEnInLegal(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInLegal));
  }

  async expectLinkToEnInLegalVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInLegal), timeoutMs, soft);
  }

  async clickLinkToEnInLegalImprint(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInLegalImprint));
  }

  async expectLinkToEnInLegalImprintVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ConferencingPage.L.linkToEnInLegalImprint), timeoutMs, soft);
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
    await expectPageTitle(this.page, 'Conferencing & Meeting Microphone Applications - Shure India', timeoutMs);
  }


  async longPressSkipToContent(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.skipToContent));
  }

  async expectSkipToContentHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.skipToContent), expected, timeoutMs);
  }

  async expectSkipToContentContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.skipToContent), substring, timeoutMs);
  }

  async expectSkipToContentValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.skipToContent), value, timeoutMs);
  }

  async expectSkipToContentEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.skipToContent), timeoutMs);
  }

  async expectSkipToContentCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.skipToContent), count, timeoutMs);
  }

  async scrollSkipToContentIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.skipToContent));
  }

  async longPressIndia(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.india));
  }

  async expectIndiaHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.india), timeoutMs);
  }

  async expectIndiaText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.india), expected, timeoutMs);
  }

  async expectIndiaContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.india), substring, timeoutMs);
  }

  async expectIndiaValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.india), value, timeoutMs);
  }

  async expectIndiaEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.india), timeoutMs);
  }

  async expectIndiaDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.india), timeoutMs);
  }

  async expectIndiaChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.india), timeoutMs);
  }

  async expectIndiaUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.india), timeoutMs);
  }

  async expectIndiaFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.india), timeoutMs);
  }

  async expectIndiaCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.india), count, timeoutMs);
  }

  async scrollIndiaIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.india));
  }

  async doubleClickLinkToEnInPartnerLocator(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInPartnerLocator));
  }

  async longPressLinkToEnInPartnerLocator(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInPartnerLocator));
  }

  async expectLinkToEnInPartnerLocatorHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInPartnerLocator), expected, timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInPartnerLocator), substring, timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInPartnerLocator), value, timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInPartnerLocator), timeoutMs);
  }

  async expectLinkToEnInPartnerLocatorCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInPartnerLocator), count, timeoutMs);
  }

  async scrollLinkToEnInPartnerLocatorIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInPartnerLocator));
  }

  async doubleClickLinkToHttpsCloudShureCom(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsCloudShureCom));
  }

  async longPressLinkToHttpsCloudShureCom(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsCloudShureCom));
  }

  async expectLinkToHttpsCloudShureComHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToHttpsCloudShureCom), expected, timeoutMs);
  }

  async expectLinkToHttpsCloudShureComContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToHttpsCloudShureCom), substring, timeoutMs);
  }

  async expectLinkToHttpsCloudShureComValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToHttpsCloudShureCom), value, timeoutMs);
  }

  async expectLinkToHttpsCloudShureComEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToHttpsCloudShureCom), timeoutMs);
  }

  async expectLinkToHttpsCloudShureComCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToHttpsCloudShureCom), count, timeoutMs);
  }

  async scrollLinkToHttpsCloudShureComIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsCloudShureCom));
  }

  async doubleClickLinkToEnIn(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnIn));
  }

  async longPressLinkToEnIn(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnIn));
  }

  async expectLinkToEnInHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnIn), expected, timeoutMs);
  }

  async expectLinkToEnInContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnIn), substring, timeoutMs);
  }

  async expectLinkToEnInValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnIn), value, timeoutMs);
  }

  async expectLinkToEnInEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnIn), timeoutMs);
  }

  async expectLinkToEnInCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnIn), count, timeoutMs);
  }

  async scrollLinkToEnInIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnIn));
  }

  async longPressProducts(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.products));
  }

  async expectProductsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.products), timeoutMs);
  }

  async expectProductsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.products), expected, timeoutMs);
  }

  async expectProductsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.products), substring, timeoutMs);
  }

  async expectProductsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.products), value, timeoutMs);
  }

  async expectProductsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.products), timeoutMs);
  }

  async expectProductsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.products), timeoutMs);
  }

  async expectProductsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.products), timeoutMs);
  }

  async expectProductsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.products), timeoutMs);
  }

  async expectProductsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.products), timeoutMs);
  }

  async expectProductsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.products), count, timeoutMs);
  }

  async scrollProductsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.products));
  }

  async longPressDiscover(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.discover));
  }

  async expectDiscoverHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.discover), timeoutMs);
  }

  async expectDiscoverText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.discover), expected, timeoutMs);
  }

  async expectDiscoverContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.discover), substring, timeoutMs);
  }

  async expectDiscoverValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.discover), value, timeoutMs);
  }

  async expectDiscoverEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.discover), timeoutMs);
  }

  async expectDiscoverDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.discover), timeoutMs);
  }

  async expectDiscoverChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.discover), timeoutMs);
  }

  async expectDiscoverUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.discover), timeoutMs);
  }

  async expectDiscoverFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.discover), timeoutMs);
  }

  async expectDiscoverCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.discover), count, timeoutMs);
  }

  async scrollDiscoverIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.discover));
  }

  async longPressSupport(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.support));
  }

  async expectSupportHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.support), timeoutMs);
  }

  async expectSupportText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.support), expected, timeoutMs);
  }

  async expectSupportContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.support), substring, timeoutMs);
  }

  async expectSupportValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.support), value, timeoutMs);
  }

  async expectSupportEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.support), timeoutMs);
  }

  async expectSupportDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.support), timeoutMs);
  }

  async expectSupportChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.support), timeoutMs);
  }

  async expectSupportUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.support), timeoutMs);
  }

  async expectSupportFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.support), timeoutMs);
  }

  async expectSupportCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.support), count, timeoutMs);
  }

  async scrollSupportIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.support));
  }

  async typeTextSearch(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, ConferencingPage.L.search), value);
  }

  async expectSearchHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.search), timeoutMs);
  }

  async expectSearchText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.search), expected, timeoutMs);
  }

  async expectSearchContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.search), substring, timeoutMs);
  }

  async expectSearchValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.search), value, timeoutMs);
  }

  async expectSearchEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.search), timeoutMs);
  }

  async expectSearchDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.search), timeoutMs);
  }

  async expectSearchChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.search), timeoutMs);
  }

  async expectSearchUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.search), timeoutMs);
  }

  async expectSearchFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.search), timeoutMs);
  }

  async expectSearchCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.search), count, timeoutMs);
  }

  async scrollSearchIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.search));
  }

  async doubleClickSearchIcon(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.searchIcon));
  }

  async longPressSearchIcon(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.searchIcon));
  }

  async expectSearchIconHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.searchIcon), expected, timeoutMs);
  }

  async expectSearchIconContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.searchIcon), substring, timeoutMs);
  }

  async expectSearchIconValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.searchIcon), value, timeoutMs);
  }

  async expectSearchIconEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.searchIcon), timeoutMs);
  }

  async expectSearchIconCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.searchIcon), count, timeoutMs);
  }

  async scrollSearchIconIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.searchIcon));
  }

  async doubleClickWebHeroConferencingPageWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.webHeroConferencingPageWebp));
  }

  async longPressWebHeroConferencingPageWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.webHeroConferencingPageWebp));
  }

  async expectWebHeroConferencingPageWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.webHeroConferencingPageWebp), timeoutMs);
  }

  async expectWebHeroConferencingPageWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.webHeroConferencingPageWebp), expected, timeoutMs);
  }

  async expectWebHeroConferencingPageWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.webHeroConferencingPageWebp), substring, timeoutMs);
  }

  async expectWebHeroConferencingPageWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.webHeroConferencingPageWebp), value, timeoutMs);
  }

  async expectWebHeroConferencingPageWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.webHeroConferencingPageWebp), timeoutMs);
  }

  async expectWebHeroConferencingPageWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.webHeroConferencingPageWebp), timeoutMs);
  }

  async expectWebHeroConferencingPageWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.webHeroConferencingPageWebp), timeoutMs);
  }

  async expectWebHeroConferencingPageWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.webHeroConferencingPageWebp), timeoutMs);
  }

  async expectWebHeroConferencingPageWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.webHeroConferencingPageWebp), timeoutMs);
  }

  async expectWebHeroConferencingPageWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.webHeroConferencingPageWebp), count, timeoutMs);
  }

  async scrollWebHeroConferencingPageWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.webHeroConferencingPageWebp));
  }

  async clickTrueUnderstandingStartsWith(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.trueUnderstandingStartsWith));
  }

  async doubleClickTrueUnderstandingStartsWith(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.trueUnderstandingStartsWith));
  }

  async longPressTrueUnderstandingStartsWith(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.trueUnderstandingStartsWith));
  }

  async expectTrueUnderstandingStartsWithHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.trueUnderstandingStartsWith), timeoutMs);
  }

  async expectTrueUnderstandingStartsWithText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.trueUnderstandingStartsWith), expected, timeoutMs);
  }

  async expectTrueUnderstandingStartsWithContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.trueUnderstandingStartsWith), substring, timeoutMs);
  }

  async expectTrueUnderstandingStartsWithValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.trueUnderstandingStartsWith), value, timeoutMs);
  }

  async expectTrueUnderstandingStartsWithEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.trueUnderstandingStartsWith), timeoutMs);
  }

  async expectTrueUnderstandingStartsWithDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.trueUnderstandingStartsWith), timeoutMs);
  }

  async expectTrueUnderstandingStartsWithChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.trueUnderstandingStartsWith), timeoutMs);
  }

  async expectTrueUnderstandingStartsWithUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.trueUnderstandingStartsWith), timeoutMs);
  }

  async expectTrueUnderstandingStartsWithFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.trueUnderstandingStartsWith), timeoutMs);
  }

  async expectTrueUnderstandingStartsWithCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.trueUnderstandingStartsWith), count, timeoutMs);
  }

  async scrollTrueUnderstandingStartsWithIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.trueUnderstandingStartsWith));
  }

  async doubleClickLinkToEnInConferencingWatchvideo(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInConferencingWatchvideo));
  }

  async longPressLinkToEnInConferencingWatchvideo(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInConferencingWatchvideo));
  }

  async expectLinkToEnInConferencingWatchvideoHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInConferencingWatchvideo), timeoutMs);
  }

  async expectLinkToEnInConferencingWatchvideoText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInConferencingWatchvideo), expected, timeoutMs);
  }

  async expectLinkToEnInConferencingWatchvideoContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInConferencingWatchvideo), substring, timeoutMs);
  }

  async expectLinkToEnInConferencingWatchvideoValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInConferencingWatchvideo), value, timeoutMs);
  }

  async expectLinkToEnInConferencingWatchvideoEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInConferencingWatchvideo), timeoutMs);
  }

  async expectLinkToEnInConferencingWatchvideoDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInConferencingWatchvideo), timeoutMs);
  }

  async expectLinkToEnInConferencingWatchvideoChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInConferencingWatchvideo), timeoutMs);
  }

  async expectLinkToEnInConferencingWatchvideoUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInConferencingWatchvideo), timeoutMs);
  }

  async expectLinkToEnInConferencingWatchvideoFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInConferencingWatchvideo), timeoutMs);
  }

  async expectLinkToEnInConferencingWatchvideoCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInConferencingWatchvideo), count, timeoutMs);
  }

  async scrollLinkToEnInConferencingWatchvideoIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInConferencingWatchvideo));
  }

  async clickWhyChooseShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.whyChooseShure));
  }

  async doubleClickWhyChooseShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.whyChooseShure));
  }

  async longPressWhyChooseShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.whyChooseShure));
  }

  async expectWhyChooseShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.whyChooseShure), timeoutMs);
  }

  async expectWhyChooseShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.whyChooseShure), expected, timeoutMs);
  }

  async expectWhyChooseShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.whyChooseShure), substring, timeoutMs);
  }

  async expectWhyChooseShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.whyChooseShure), value, timeoutMs);
  }

  async expectWhyChooseShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.whyChooseShure), timeoutMs);
  }

  async expectWhyChooseShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.whyChooseShure), timeoutMs);
  }

  async expectWhyChooseShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.whyChooseShure), timeoutMs);
  }

  async expectWhyChooseShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.whyChooseShure), timeoutMs);
  }

  async expectWhyChooseShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.whyChooseShure), timeoutMs);
  }

  async expectWhyChooseShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.whyChooseShure), count, timeoutMs);
  }

  async scrollWhyChooseShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.whyChooseShure));
  }

  async longPressPlay(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.play));
  }

  async expectPlayHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.play), timeoutMs);
  }

  async expectPlayText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.play), expected, timeoutMs);
  }

  async expectPlayContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.play), substring, timeoutMs);
  }

  async expectPlayValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.play), value, timeoutMs);
  }

  async expectPlayEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.play), timeoutMs);
  }

  async expectPlayDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.play), timeoutMs);
  }

  async expectPlayChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.play), timeoutMs);
  }

  async expectPlayUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.play), timeoutMs);
  }

  async expectPlayFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.play), timeoutMs);
  }

  async expectPlayCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.play), count, timeoutMs);
  }

  async scrollPlayIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.play));
  }

  async clickSuperiorQuality(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.superiorQuality));
  }

  async doubleClickSuperiorQuality(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.superiorQuality));
  }

  async longPressSuperiorQuality(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.superiorQuality));
  }

  async expectSuperiorQualityHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.superiorQuality), timeoutMs);
  }

  async expectSuperiorQualityText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.superiorQuality), expected, timeoutMs);
  }

  async expectSuperiorQualityContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.superiorQuality), substring, timeoutMs);
  }

  async expectSuperiorQualityValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.superiorQuality), value, timeoutMs);
  }

  async expectSuperiorQualityEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.superiorQuality), timeoutMs);
  }

  async expectSuperiorQualityDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.superiorQuality), timeoutMs);
  }

  async expectSuperiorQualityChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.superiorQuality), timeoutMs);
  }

  async expectSuperiorQualityUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.superiorQuality), timeoutMs);
  }

  async expectSuperiorQualityFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.superiorQuality), timeoutMs);
  }

  async expectSuperiorQualityCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.superiorQuality), count, timeoutMs);
  }

  async scrollSuperiorQualityIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.superiorQuality));
  }

  async clickAiPoweredAndFlexible(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.aiPoweredAndFlexible));
  }

  async doubleClickAiPoweredAndFlexible(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.aiPoweredAndFlexible));
  }

  async longPressAiPoweredAndFlexible(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.aiPoweredAndFlexible));
  }

  async expectAiPoweredAndFlexibleHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.aiPoweredAndFlexible), timeoutMs);
  }

  async expectAiPoweredAndFlexibleText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.aiPoweredAndFlexible), expected, timeoutMs);
  }

  async expectAiPoweredAndFlexibleContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.aiPoweredAndFlexible), substring, timeoutMs);
  }

  async expectAiPoweredAndFlexibleValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.aiPoweredAndFlexible), value, timeoutMs);
  }

  async expectAiPoweredAndFlexibleEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.aiPoweredAndFlexible), timeoutMs);
  }

  async expectAiPoweredAndFlexibleDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.aiPoweredAndFlexible), timeoutMs);
  }

  async expectAiPoweredAndFlexibleChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.aiPoweredAndFlexible), timeoutMs);
  }

  async expectAiPoweredAndFlexibleUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.aiPoweredAndFlexible), timeoutMs);
  }

  async expectAiPoweredAndFlexibleFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.aiPoweredAndFlexible), timeoutMs);
  }

  async expectAiPoweredAndFlexibleCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.aiPoweredAndFlexible), count, timeoutMs);
  }

  async scrollAiPoweredAndFlexibleIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.aiPoweredAndFlexible));
  }

  async clickScalableSolutions(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.scalableSolutions));
  }

  async doubleClickScalableSolutions(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.scalableSolutions));
  }

  async longPressScalableSolutions(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.scalableSolutions));
  }

  async expectScalableSolutionsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.scalableSolutions), timeoutMs);
  }

  async expectScalableSolutionsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.scalableSolutions), expected, timeoutMs);
  }

  async expectScalableSolutionsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.scalableSolutions), substring, timeoutMs);
  }

  async expectScalableSolutionsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.scalableSolutions), value, timeoutMs);
  }

  async expectScalableSolutionsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.scalableSolutions), timeoutMs);
  }

  async expectScalableSolutionsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.scalableSolutions), timeoutMs);
  }

  async expectScalableSolutionsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.scalableSolutions), timeoutMs);
  }

  async expectScalableSolutionsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.scalableSolutions), timeoutMs);
  }

  async expectScalableSolutionsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.scalableSolutions), timeoutMs);
  }

  async expectScalableSolutionsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.scalableSolutions), count, timeoutMs);
  }

  async scrollScalableSolutionsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.scalableSolutions));
  }

  async clickEnterpriseReady(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.enterpriseReady));
  }

  async doubleClickEnterpriseReady(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.enterpriseReady));
  }

  async longPressEnterpriseReady(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.enterpriseReady));
  }

  async expectEnterpriseReadyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.enterpriseReady), timeoutMs);
  }

  async expectEnterpriseReadyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.enterpriseReady), expected, timeoutMs);
  }

  async expectEnterpriseReadyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.enterpriseReady), substring, timeoutMs);
  }

  async expectEnterpriseReadyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.enterpriseReady), value, timeoutMs);
  }

  async expectEnterpriseReadyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.enterpriseReady), timeoutMs);
  }

  async expectEnterpriseReadyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.enterpriseReady), timeoutMs);
  }

  async expectEnterpriseReadyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.enterpriseReady), timeoutMs);
  }

  async expectEnterpriseReadyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.enterpriseReady), timeoutMs);
  }

  async expectEnterpriseReadyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.enterpriseReady), timeoutMs);
  }

  async expectEnterpriseReadyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.enterpriseReady), count, timeoutMs);
  }

  async scrollEnterpriseReadyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.enterpriseReady));
  }

  async clickChooseYourWorkspace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.chooseYourWorkspace));
  }

  async doubleClickChooseYourWorkspace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.chooseYourWorkspace));
  }

  async longPressChooseYourWorkspace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.chooseYourWorkspace));
  }

  async expectChooseYourWorkspaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.chooseYourWorkspace), timeoutMs);
  }

  async expectChooseYourWorkspaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.chooseYourWorkspace), expected, timeoutMs);
  }

  async expectChooseYourWorkspaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.chooseYourWorkspace), substring, timeoutMs);
  }

  async expectChooseYourWorkspaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.chooseYourWorkspace), value, timeoutMs);
  }

  async expectChooseYourWorkspaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.chooseYourWorkspace), timeoutMs);
  }

  async expectChooseYourWorkspaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.chooseYourWorkspace), timeoutMs);
  }

  async expectChooseYourWorkspaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.chooseYourWorkspace), timeoutMs);
  }

  async expectChooseYourWorkspaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.chooseYourWorkspace), timeoutMs);
  }

  async expectChooseYourWorkspaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.chooseYourWorkspace), timeoutMs);
  }

  async expectChooseYourWorkspaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.chooseYourWorkspace), count, timeoutMs);
  }

  async scrollChooseYourWorkspaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.chooseYourWorkspace));
  }

  async doubleClickLinkToEnInRoomTypeMeetingRoom(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeMeetingRoom));
  }

  async longPressLinkToEnInRoomTypeMeetingRoom(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeMeetingRoom));
  }

  async expectLinkToEnInRoomTypeMeetingRoomHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeMeetingRoom), timeoutMs);
  }

  async expectLinkToEnInRoomTypeMeetingRoomText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeMeetingRoom), expected, timeoutMs);
  }

  async expectLinkToEnInRoomTypeMeetingRoomContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeMeetingRoom), substring, timeoutMs);
  }

  async expectLinkToEnInRoomTypeMeetingRoomValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeMeetingRoom), value, timeoutMs);
  }

  async expectLinkToEnInRoomTypeMeetingRoomEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeMeetingRoom), timeoutMs);
  }

  async expectLinkToEnInRoomTypeMeetingRoomDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeMeetingRoom), timeoutMs);
  }

  async expectLinkToEnInRoomTypeMeetingRoomChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeMeetingRoom), timeoutMs);
  }

  async expectLinkToEnInRoomTypeMeetingRoomUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeMeetingRoom), timeoutMs);
  }

  async expectLinkToEnInRoomTypeMeetingRoomFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeMeetingRoom), timeoutMs);
  }

  async expectLinkToEnInRoomTypeMeetingRoomCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeMeetingRoom), count, timeoutMs);
  }

  async scrollLinkToEnInRoomTypeMeetingRoomIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeMeetingRoom));
  }

  async doubleClickConferenceRoom4PeopleDesatHrTif(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.conferenceRoom4PeopleDesatHrTif));
  }

  async longPressConferenceRoom4PeopleDesatHrTif(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.conferenceRoom4PeopleDesatHrTif));
  }

  async expectConferenceRoom4PeopleDesatHrTifHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.conferenceRoom4PeopleDesatHrTif), timeoutMs);
  }

  async expectConferenceRoom4PeopleDesatHrTifText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.conferenceRoom4PeopleDesatHrTif), expected, timeoutMs);
  }

  async expectConferenceRoom4PeopleDesatHrTifContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.conferenceRoom4PeopleDesatHrTif), substring, timeoutMs);
  }

  async expectConferenceRoom4PeopleDesatHrTifValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.conferenceRoom4PeopleDesatHrTif), value, timeoutMs);
  }

  async expectConferenceRoom4PeopleDesatHrTifEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.conferenceRoom4PeopleDesatHrTif), timeoutMs);
  }

  async expectConferenceRoom4PeopleDesatHrTifDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.conferenceRoom4PeopleDesatHrTif), timeoutMs);
  }

  async expectConferenceRoom4PeopleDesatHrTifChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.conferenceRoom4PeopleDesatHrTif), timeoutMs);
  }

  async expectConferenceRoom4PeopleDesatHrTifUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.conferenceRoom4PeopleDesatHrTif), timeoutMs);
  }

  async expectConferenceRoom4PeopleDesatHrTifFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.conferenceRoom4PeopleDesatHrTif), timeoutMs);
  }

  async expectConferenceRoom4PeopleDesatHrTifCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.conferenceRoom4PeopleDesatHrTif), count, timeoutMs);
  }

  async scrollConferenceRoom4PeopleDesatHrTifIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.conferenceRoom4PeopleDesatHrTif));
  }

  async doubleClickLinkToEnInRoomTypeMeetingRoomLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeMeetingRoomLink));
  }

  async longPressLinkToEnInRoomTypeMeetingRoomLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeMeetingRoomLink));
  }

  async expectLinkToEnInRoomTypeMeetingRoomLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeMeetingRoomLink), timeoutMs);
  }

  async expectLinkToEnInRoomTypeMeetingRoomLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeMeetingRoomLink), expected, timeoutMs);
  }

  async expectLinkToEnInRoomTypeMeetingRoomLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeMeetingRoomLink), substring, timeoutMs);
  }

  async expectLinkToEnInRoomTypeMeetingRoomLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeMeetingRoomLink), value, timeoutMs);
  }

  async expectLinkToEnInRoomTypeMeetingRoomLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeMeetingRoomLink), timeoutMs);
  }

  async expectLinkToEnInRoomTypeMeetingRoomLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeMeetingRoomLink), timeoutMs);
  }

  async expectLinkToEnInRoomTypeMeetingRoomLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeMeetingRoomLink), timeoutMs);
  }

  async expectLinkToEnInRoomTypeMeetingRoomLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeMeetingRoomLink), timeoutMs);
  }

  async expectLinkToEnInRoomTypeMeetingRoomLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeMeetingRoomLink), timeoutMs);
  }

  async expectLinkToEnInRoomTypeMeetingRoomLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeMeetingRoomLink), count, timeoutMs);
  }

  async scrollLinkToEnInRoomTypeMeetingRoomLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeMeetingRoomLink));
  }

  async doubleClickLinkToEnInRoomTypeBoardroom(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeBoardroom));
  }

  async longPressLinkToEnInRoomTypeBoardroom(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeBoardroom));
  }

  async expectLinkToEnInRoomTypeBoardroomHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeBoardroom), timeoutMs);
  }

  async expectLinkToEnInRoomTypeBoardroomText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeBoardroom), expected, timeoutMs);
  }

  async expectLinkToEnInRoomTypeBoardroomContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeBoardroom), substring, timeoutMs);
  }

  async expectLinkToEnInRoomTypeBoardroomValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeBoardroom), value, timeoutMs);
  }

  async expectLinkToEnInRoomTypeBoardroomEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeBoardroom), timeoutMs);
  }

  async expectLinkToEnInRoomTypeBoardroomDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeBoardroom), timeoutMs);
  }

  async expectLinkToEnInRoomTypeBoardroomChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeBoardroom), timeoutMs);
  }

  async expectLinkToEnInRoomTypeBoardroomUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeBoardroom), timeoutMs);
  }

  async expectLinkToEnInRoomTypeBoardroomFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeBoardroom), timeoutMs);
  }

  async expectLinkToEnInRoomTypeBoardroomCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeBoardroom), count, timeoutMs);
  }

  async scrollLinkToEnInRoomTypeBoardroomIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeBoardroom));
  }

  async doubleClickEcosystemLifeStyleImageJpMXA920MXA9102WebWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.ecosystemLifeStyleImageJpMXA920MXA9102WebWebp));
  }

  async longPressEcosystemLifeStyleImageJpMXA920MXA9102WebWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.ecosystemLifeStyleImageJpMXA920MXA9102WebWebp));
  }

  async expectEcosystemLifeStyleImageJpMXA920MXA9102WebWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.ecosystemLifeStyleImageJpMXA920MXA9102WebWebp), timeoutMs);
  }

  async expectEcosystemLifeStyleImageJpMXA920MXA9102WebWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.ecosystemLifeStyleImageJpMXA920MXA9102WebWebp), expected, timeoutMs);
  }

  async expectEcosystemLifeStyleImageJpMXA920MXA9102WebWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.ecosystemLifeStyleImageJpMXA920MXA9102WebWebp), substring, timeoutMs);
  }

  async expectEcosystemLifeStyleImageJpMXA920MXA9102WebWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.ecosystemLifeStyleImageJpMXA920MXA9102WebWebp), value, timeoutMs);
  }

  async expectEcosystemLifeStyleImageJpMXA920MXA9102WebWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.ecosystemLifeStyleImageJpMXA920MXA9102WebWebp), timeoutMs);
  }

  async expectEcosystemLifeStyleImageJpMXA920MXA9102WebWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.ecosystemLifeStyleImageJpMXA920MXA9102WebWebp), timeoutMs);
  }

  async expectEcosystemLifeStyleImageJpMXA920MXA9102WebWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.ecosystemLifeStyleImageJpMXA920MXA9102WebWebp), timeoutMs);
  }

  async expectEcosystemLifeStyleImageJpMXA920MXA9102WebWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.ecosystemLifeStyleImageJpMXA920MXA9102WebWebp), timeoutMs);
  }

  async expectEcosystemLifeStyleImageJpMXA920MXA9102WebWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.ecosystemLifeStyleImageJpMXA920MXA9102WebWebp), timeoutMs);
  }

  async expectEcosystemLifeStyleImageJpMXA920MXA9102WebWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.ecosystemLifeStyleImageJpMXA920MXA9102WebWebp), count, timeoutMs);
  }

  async scrollEcosystemLifeStyleImageJpMXA920MXA9102WebWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.ecosystemLifeStyleImageJpMXA920MXA9102WebWebp));
  }

  async doubleClickLinkToEnInRoomTypeBoardroomLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeBoardroomLink));
  }

  async longPressLinkToEnInRoomTypeBoardroomLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeBoardroomLink));
  }

  async expectLinkToEnInRoomTypeBoardroomLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeBoardroomLink), timeoutMs);
  }

  async expectLinkToEnInRoomTypeBoardroomLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeBoardroomLink), expected, timeoutMs);
  }

  async expectLinkToEnInRoomTypeBoardroomLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeBoardroomLink), substring, timeoutMs);
  }

  async expectLinkToEnInRoomTypeBoardroomLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeBoardroomLink), value, timeoutMs);
  }

  async expectLinkToEnInRoomTypeBoardroomLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeBoardroomLink), timeoutMs);
  }

  async expectLinkToEnInRoomTypeBoardroomLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeBoardroomLink), timeoutMs);
  }

  async expectLinkToEnInRoomTypeBoardroomLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeBoardroomLink), timeoutMs);
  }

  async expectLinkToEnInRoomTypeBoardroomLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeBoardroomLink), timeoutMs);
  }

  async expectLinkToEnInRoomTypeBoardroomLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeBoardroomLink), timeoutMs);
  }

  async expectLinkToEnInRoomTypeBoardroomLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeBoardroomLink), count, timeoutMs);
  }

  async scrollLinkToEnInRoomTypeBoardroomLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeBoardroomLink));
  }

  async doubleClickLinkToEnInRoomTypeClassroom(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeClassroom));
  }

  async longPressLinkToEnInRoomTypeClassroom(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeClassroom));
  }

  async expectLinkToEnInRoomTypeClassroomHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeClassroom), timeoutMs);
  }

  async expectLinkToEnInRoomTypeClassroomText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeClassroom), expected, timeoutMs);
  }

  async expectLinkToEnInRoomTypeClassroomContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeClassroom), substring, timeoutMs);
  }

  async expectLinkToEnInRoomTypeClassroomValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeClassroom), value, timeoutMs);
  }

  async expectLinkToEnInRoomTypeClassroomEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeClassroom), timeoutMs);
  }

  async expectLinkToEnInRoomTypeClassroomDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeClassroom), timeoutMs);
  }

  async expectLinkToEnInRoomTypeClassroomChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeClassroom), timeoutMs);
  }

  async expectLinkToEnInRoomTypeClassroomUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeClassroom), timeoutMs);
  }

  async expectLinkToEnInRoomTypeClassroomFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeClassroom), timeoutMs);
  }

  async expectLinkToEnInRoomTypeClassroomCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeClassroom), count, timeoutMs);
  }

  async scrollLinkToEnInRoomTypeClassroomIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeClassroom));
  }

  async doubleClickTrainingClassroomIMXF5MXA920MXW2XMxp6LogitechWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.trainingClassroomIMXF5MXA920MXW2XMxp6LogitechWebp));
  }

  async longPressTrainingClassroomIMXF5MXA920MXW2XMxp6LogitechWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.trainingClassroomIMXF5MXA920MXW2XMxp6LogitechWebp));
  }

  async expectTrainingClassroomIMXF5MXA920MXW2XMxp6LogitechWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.trainingClassroomIMXF5MXA920MXW2XMxp6LogitechWebp), timeoutMs);
  }

  async expectTrainingClassroomIMXF5MXA920MXW2XMxp6LogitechWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.trainingClassroomIMXF5MXA920MXW2XMxp6LogitechWebp), expected, timeoutMs);
  }

  async expectTrainingClassroomIMXF5MXA920MXW2XMxp6LogitechWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.trainingClassroomIMXF5MXA920MXW2XMxp6LogitechWebp), substring, timeoutMs);
  }

  async expectTrainingClassroomIMXF5MXA920MXW2XMxp6LogitechWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.trainingClassroomIMXF5MXA920MXW2XMxp6LogitechWebp), value, timeoutMs);
  }

  async expectTrainingClassroomIMXF5MXA920MXW2XMxp6LogitechWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.trainingClassroomIMXF5MXA920MXW2XMxp6LogitechWebp), timeoutMs);
  }

  async expectTrainingClassroomIMXF5MXA920MXW2XMxp6LogitechWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.trainingClassroomIMXF5MXA920MXW2XMxp6LogitechWebp), timeoutMs);
  }

  async expectTrainingClassroomIMXF5MXA920MXW2XMxp6LogitechWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.trainingClassroomIMXF5MXA920MXW2XMxp6LogitechWebp), timeoutMs);
  }

  async expectTrainingClassroomIMXF5MXA920MXW2XMxp6LogitechWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.trainingClassroomIMXF5MXA920MXW2XMxp6LogitechWebp), timeoutMs);
  }

  async expectTrainingClassroomIMXF5MXA920MXW2XMxp6LogitechWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.trainingClassroomIMXF5MXA920MXW2XMxp6LogitechWebp), timeoutMs);
  }

  async expectTrainingClassroomIMXF5MXA920MXW2XMxp6LogitechWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.trainingClassroomIMXF5MXA920MXW2XMxp6LogitechWebp), count, timeoutMs);
  }

  async scrollTrainingClassroomIMXF5MXA920MXW2XMxp6LogitechWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.trainingClassroomIMXF5MXA920MXW2XMxp6LogitechWebp));
  }

  async doubleClickLinkToEnInRoomTypeClassroomLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeClassroomLink));
  }

  async longPressLinkToEnInRoomTypeClassroomLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeClassroomLink));
  }

  async expectLinkToEnInRoomTypeClassroomLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeClassroomLink), timeoutMs);
  }

  async expectLinkToEnInRoomTypeClassroomLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeClassroomLink), expected, timeoutMs);
  }

  async expectLinkToEnInRoomTypeClassroomLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeClassroomLink), substring, timeoutMs);
  }

  async expectLinkToEnInRoomTypeClassroomLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeClassroomLink), value, timeoutMs);
  }

  async expectLinkToEnInRoomTypeClassroomLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeClassroomLink), timeoutMs);
  }

  async expectLinkToEnInRoomTypeClassroomLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeClassroomLink), timeoutMs);
  }

  async expectLinkToEnInRoomTypeClassroomLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeClassroomLink), timeoutMs);
  }

  async expectLinkToEnInRoomTypeClassroomLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeClassroomLink), timeoutMs);
  }

  async expectLinkToEnInRoomTypeClassroomLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeClassroomLink), timeoutMs);
  }

  async expectLinkToEnInRoomTypeClassroomLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeClassroomLink), count, timeoutMs);
  }

  async scrollLinkToEnInRoomTypeClassroomLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeClassroomLink));
  }

  async doubleClickLinkToEnInRoomTypeHomeOffice(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOffice));
  }

  async longPressLinkToEnInRoomTypeHomeOffice(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOffice));
  }

  async expectLinkToEnInRoomTypeHomeOfficeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOffice), timeoutMs);
  }

  async expectLinkToEnInRoomTypeHomeOfficeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOffice), expected, timeoutMs);
  }

  async expectLinkToEnInRoomTypeHomeOfficeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOffice), substring, timeoutMs);
  }

  async expectLinkToEnInRoomTypeHomeOfficeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOffice), value, timeoutMs);
  }

  async expectLinkToEnInRoomTypeHomeOfficeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOffice), timeoutMs);
  }

  async expectLinkToEnInRoomTypeHomeOfficeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOffice), timeoutMs);
  }

  async expectLinkToEnInRoomTypeHomeOfficeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOffice), timeoutMs);
  }

  async expectLinkToEnInRoomTypeHomeOfficeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOffice), timeoutMs);
  }

  async expectLinkToEnInRoomTypeHomeOfficeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOffice), timeoutMs);
  }

  async expectLinkToEnInRoomTypeHomeOfficeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOffice), count, timeoutMs);
  }

  async scrollLinkToEnInRoomTypeHomeOfficeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOffice));
  }

  async doubleClickPersonalWorkspaceMV7AONIC5006Webp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.personalWorkspaceMV7AONIC5006Webp));
  }

  async longPressPersonalWorkspaceMV7AONIC5006Webp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.personalWorkspaceMV7AONIC5006Webp));
  }

  async expectPersonalWorkspaceMV7AONIC5006WebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.personalWorkspaceMV7AONIC5006Webp), timeoutMs);
  }

  async expectPersonalWorkspaceMV7AONIC5006WebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.personalWorkspaceMV7AONIC5006Webp), expected, timeoutMs);
  }

  async expectPersonalWorkspaceMV7AONIC5006WebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.personalWorkspaceMV7AONIC5006Webp), substring, timeoutMs);
  }

  async expectPersonalWorkspaceMV7AONIC5006WebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.personalWorkspaceMV7AONIC5006Webp), value, timeoutMs);
  }

  async expectPersonalWorkspaceMV7AONIC5006WebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.personalWorkspaceMV7AONIC5006Webp), timeoutMs);
  }

  async expectPersonalWorkspaceMV7AONIC5006WebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.personalWorkspaceMV7AONIC5006Webp), timeoutMs);
  }

  async expectPersonalWorkspaceMV7AONIC5006WebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.personalWorkspaceMV7AONIC5006Webp), timeoutMs);
  }

  async expectPersonalWorkspaceMV7AONIC5006WebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.personalWorkspaceMV7AONIC5006Webp), timeoutMs);
  }

  async expectPersonalWorkspaceMV7AONIC5006WebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.personalWorkspaceMV7AONIC5006Webp), timeoutMs);
  }

  async expectPersonalWorkspaceMV7AONIC5006WebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.personalWorkspaceMV7AONIC5006Webp), count, timeoutMs);
  }

  async scrollPersonalWorkspaceMV7AONIC5006WebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.personalWorkspaceMV7AONIC5006Webp));
  }

  async doubleClickLinkToEnInRoomTypeHomeOfficeLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOfficeLink));
  }

  async longPressLinkToEnInRoomTypeHomeOfficeLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOfficeLink));
  }

  async expectLinkToEnInRoomTypeHomeOfficeLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOfficeLink), timeoutMs);
  }

  async expectLinkToEnInRoomTypeHomeOfficeLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOfficeLink), expected, timeoutMs);
  }

  async expectLinkToEnInRoomTypeHomeOfficeLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOfficeLink), substring, timeoutMs);
  }

  async expectLinkToEnInRoomTypeHomeOfficeLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOfficeLink), value, timeoutMs);
  }

  async expectLinkToEnInRoomTypeHomeOfficeLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOfficeLink), timeoutMs);
  }

  async expectLinkToEnInRoomTypeHomeOfficeLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOfficeLink), timeoutMs);
  }

  async expectLinkToEnInRoomTypeHomeOfficeLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOfficeLink), timeoutMs);
  }

  async expectLinkToEnInRoomTypeHomeOfficeLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOfficeLink), timeoutMs);
  }

  async expectLinkToEnInRoomTypeHomeOfficeLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOfficeLink), timeoutMs);
  }

  async expectLinkToEnInRoomTypeHomeOfficeLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOfficeLink), count, timeoutMs);
  }

  async scrollLinkToEnInRoomTypeHomeOfficeLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOfficeLink));
  }

  async clickDesignedForThePlatforms(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.designedForThePlatforms));
  }

  async doubleClickDesignedForThePlatforms(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.designedForThePlatforms));
  }

  async longPressDesignedForThePlatforms(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.designedForThePlatforms));
  }

  async expectDesignedForThePlatformsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.designedForThePlatforms), timeoutMs);
  }

  async expectDesignedForThePlatformsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.designedForThePlatforms), expected, timeoutMs);
  }

  async expectDesignedForThePlatformsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.designedForThePlatforms), substring, timeoutMs);
  }

  async expectDesignedForThePlatformsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.designedForThePlatforms), value, timeoutMs);
  }

  async expectDesignedForThePlatformsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.designedForThePlatforms), timeoutMs);
  }

  async expectDesignedForThePlatformsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.designedForThePlatforms), timeoutMs);
  }

  async expectDesignedForThePlatformsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.designedForThePlatforms), timeoutMs);
  }

  async expectDesignedForThePlatformsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.designedForThePlatforms), timeoutMs);
  }

  async expectDesignedForThePlatformsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.designedForThePlatforms), timeoutMs);
  }

  async expectDesignedForThePlatformsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.designedForThePlatforms), count, timeoutMs);
  }

  async scrollDesignedForThePlatformsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.designedForThePlatforms));
  }

  async doubleClickLinkToEnInPartnersMicrosoft(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInPartnersMicrosoft));
  }

  async longPressLinkToEnInPartnersMicrosoft(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInPartnersMicrosoft));
  }

  async expectLinkToEnInPartnersMicrosoftHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInPartnersMicrosoft), timeoutMs);
  }

  async expectLinkToEnInPartnersMicrosoftText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInPartnersMicrosoft), expected, timeoutMs);
  }

  async expectLinkToEnInPartnersMicrosoftContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInPartnersMicrosoft), substring, timeoutMs);
  }

  async expectLinkToEnInPartnersMicrosoftValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInPartnersMicrosoft), value, timeoutMs);
  }

  async expectLinkToEnInPartnersMicrosoftEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInPartnersMicrosoft), timeoutMs);
  }

  async expectLinkToEnInPartnersMicrosoftDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInPartnersMicrosoft), timeoutMs);
  }

  async expectLinkToEnInPartnersMicrosoftChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInPartnersMicrosoft), timeoutMs);
  }

  async expectLinkToEnInPartnersMicrosoftUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInPartnersMicrosoft), timeoutMs);
  }

  async expectLinkToEnInPartnersMicrosoftFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInPartnersMicrosoft), timeoutMs);
  }

  async expectLinkToEnInPartnersMicrosoftCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInPartnersMicrosoft), count, timeoutMs);
  }

  async scrollLinkToEnInPartnersMicrosoftIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInPartnersMicrosoft));
  }

  async doubleClickLinkToEnInPartnersZoom(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInPartnersZoom));
  }

  async longPressLinkToEnInPartnersZoom(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInPartnersZoom));
  }

  async expectLinkToEnInPartnersZoomHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInPartnersZoom), timeoutMs);
  }

  async expectLinkToEnInPartnersZoomText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInPartnersZoom), expected, timeoutMs);
  }

  async expectLinkToEnInPartnersZoomContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInPartnersZoom), substring, timeoutMs);
  }

  async expectLinkToEnInPartnersZoomValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInPartnersZoom), value, timeoutMs);
  }

  async expectLinkToEnInPartnersZoomEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInPartnersZoom), timeoutMs);
  }

  async expectLinkToEnInPartnersZoomDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInPartnersZoom), timeoutMs);
  }

  async expectLinkToEnInPartnersZoomChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInPartnersZoom), timeoutMs);
  }

  async expectLinkToEnInPartnersZoomUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInPartnersZoom), timeoutMs);
  }

  async expectLinkToEnInPartnersZoomFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInPartnersZoom), timeoutMs);
  }

  async expectLinkToEnInPartnersZoomCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInPartnersZoom), count, timeoutMs);
  }

  async scrollLinkToEnInPartnersZoomIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInPartnersZoom));
  }

  async clickAreYourCollaborationInvestments(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.areYourCollaborationInvestments));
  }

  async doubleClickAreYourCollaborationInvestments(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.areYourCollaborationInvestments));
  }

  async longPressAreYourCollaborationInvestments(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.areYourCollaborationInvestments));
  }

  async expectAreYourCollaborationInvestmentsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.areYourCollaborationInvestments), timeoutMs);
  }

  async expectAreYourCollaborationInvestmentsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.areYourCollaborationInvestments), expected, timeoutMs);
  }

  async expectAreYourCollaborationInvestmentsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.areYourCollaborationInvestments), substring, timeoutMs);
  }

  async expectAreYourCollaborationInvestmentsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.areYourCollaborationInvestments), value, timeoutMs);
  }

  async expectAreYourCollaborationInvestmentsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.areYourCollaborationInvestments), timeoutMs);
  }

  async expectAreYourCollaborationInvestmentsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.areYourCollaborationInvestments), timeoutMs);
  }

  async expectAreYourCollaborationInvestmentsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.areYourCollaborationInvestments), timeoutMs);
  }

  async expectAreYourCollaborationInvestmentsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.areYourCollaborationInvestments), timeoutMs);
  }

  async expectAreYourCollaborationInvestmentsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.areYourCollaborationInvestments), timeoutMs);
  }

  async expectAreYourCollaborationInvestmentsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.areYourCollaborationInvestments), count, timeoutMs);
  }

  async scrollAreYourCollaborationInvestmentsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.areYourCollaborationInvestments));
  }

  async doubleClickDownloadIdcSFreeWhite(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.downloadIdcSFreeWhite));
  }

  async longPressDownloadIdcSFreeWhite(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.downloadIdcSFreeWhite));
  }

  async expectDownloadIdcSFreeWhiteHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.downloadIdcSFreeWhite), timeoutMs);
  }

  async expectDownloadIdcSFreeWhiteText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.downloadIdcSFreeWhite), expected, timeoutMs);
  }

  async expectDownloadIdcSFreeWhiteContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.downloadIdcSFreeWhite), substring, timeoutMs);
  }

  async expectDownloadIdcSFreeWhiteValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.downloadIdcSFreeWhite), value, timeoutMs);
  }

  async expectDownloadIdcSFreeWhiteEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.downloadIdcSFreeWhite), timeoutMs);
  }

  async expectDownloadIdcSFreeWhiteDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.downloadIdcSFreeWhite), timeoutMs);
  }

  async expectDownloadIdcSFreeWhiteChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.downloadIdcSFreeWhite), timeoutMs);
  }

  async expectDownloadIdcSFreeWhiteUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.downloadIdcSFreeWhite), timeoutMs);
  }

  async expectDownloadIdcSFreeWhiteFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.downloadIdcSFreeWhite), timeoutMs);
  }

  async expectDownloadIdcSFreeWhiteCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.downloadIdcSFreeWhite), count, timeoutMs);
  }

  async scrollDownloadIdcSFreeWhiteIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.downloadIdcSFreeWhite));
  }

  async clickExploreTheToolsBehind(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.exploreTheToolsBehind));
  }

  async doubleClickExploreTheToolsBehind(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.exploreTheToolsBehind));
  }

  async longPressExploreTheToolsBehind(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.exploreTheToolsBehind));
  }

  async expectExploreTheToolsBehindHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.exploreTheToolsBehind), timeoutMs);
  }

  async expectExploreTheToolsBehindText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.exploreTheToolsBehind), expected, timeoutMs);
  }

  async expectExploreTheToolsBehindContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.exploreTheToolsBehind), substring, timeoutMs);
  }

  async expectExploreTheToolsBehindValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.exploreTheToolsBehind), value, timeoutMs);
  }

  async expectExploreTheToolsBehindEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.exploreTheToolsBehind), timeoutMs);
  }

  async expectExploreTheToolsBehindDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.exploreTheToolsBehind), timeoutMs);
  }

  async expectExploreTheToolsBehindChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.exploreTheToolsBehind), timeoutMs);
  }

  async expectExploreTheToolsBehindUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.exploreTheToolsBehind), timeoutMs);
  }

  async expectExploreTheToolsBehindFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.exploreTheToolsBehind), timeoutMs);
  }

  async expectExploreTheToolsBehindCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.exploreTheToolsBehind), count, timeoutMs);
  }

  async scrollExploreTheToolsBehindIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.exploreTheToolsBehind));
  }

  async doubleClickLinkToEnInSolutionsIntellimix(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsIntellimix));
  }

  async longPressLinkToEnInSolutionsIntellimix(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsIntellimix));
  }

  async expectLinkToEnInSolutionsIntellimixHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsIntellimix), timeoutMs);
  }

  async expectLinkToEnInSolutionsIntellimixText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsIntellimix), expected, timeoutMs);
  }

  async expectLinkToEnInSolutionsIntellimixContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsIntellimix), substring, timeoutMs);
  }

  async expectLinkToEnInSolutionsIntellimixValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsIntellimix), value, timeoutMs);
  }

  async expectLinkToEnInSolutionsIntellimixEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsIntellimix), timeoutMs);
  }

  async expectLinkToEnInSolutionsIntellimixDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsIntellimix), timeoutMs);
  }

  async expectLinkToEnInSolutionsIntellimixChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsIntellimix), timeoutMs);
  }

  async expectLinkToEnInSolutionsIntellimixUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsIntellimix), timeoutMs);
  }

  async expectLinkToEnInSolutionsIntellimixFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsIntellimix), timeoutMs);
  }

  async expectLinkToEnInSolutionsIntellimixCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsIntellimix), count, timeoutMs);
  }

  async scrollLinkToEnInSolutionsIntellimixIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsIntellimix));
  }

  async doubleClickIMXRK80LifestyleLargeRoomWideAngleMultiDisplayWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.iMXRK80LifestyleLargeRoomWideAngleMultiDisplayWebp));
  }

  async longPressIMXRK80LifestyleLargeRoomWideAngleMultiDisplayWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.iMXRK80LifestyleLargeRoomWideAngleMultiDisplayWebp));
  }

  async expectIMXRK80LifestyleLargeRoomWideAngleMultiDisplayWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.iMXRK80LifestyleLargeRoomWideAngleMultiDisplayWebp), timeoutMs);
  }

  async expectIMXRK80LifestyleLargeRoomWideAngleMultiDisplayWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.iMXRK80LifestyleLargeRoomWideAngleMultiDisplayWebp), expected, timeoutMs);
  }

  async expectIMXRK80LifestyleLargeRoomWideAngleMultiDisplayWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.iMXRK80LifestyleLargeRoomWideAngleMultiDisplayWebp), substring, timeoutMs);
  }

  async expectIMXRK80LifestyleLargeRoomWideAngleMultiDisplayWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.iMXRK80LifestyleLargeRoomWideAngleMultiDisplayWebp), value, timeoutMs);
  }

  async expectIMXRK80LifestyleLargeRoomWideAngleMultiDisplayWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.iMXRK80LifestyleLargeRoomWideAngleMultiDisplayWebp), timeoutMs);
  }

  async expectIMXRK80LifestyleLargeRoomWideAngleMultiDisplayWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.iMXRK80LifestyleLargeRoomWideAngleMultiDisplayWebp), timeoutMs);
  }

  async expectIMXRK80LifestyleLargeRoomWideAngleMultiDisplayWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.iMXRK80LifestyleLargeRoomWideAngleMultiDisplayWebp), timeoutMs);
  }

  async expectIMXRK80LifestyleLargeRoomWideAngleMultiDisplayWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.iMXRK80LifestyleLargeRoomWideAngleMultiDisplayWebp), timeoutMs);
  }

  async expectIMXRK80LifestyleLargeRoomWideAngleMultiDisplayWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.iMXRK80LifestyleLargeRoomWideAngleMultiDisplayWebp), timeoutMs);
  }

  async expectIMXRK80LifestyleLargeRoomWideAngleMultiDisplayWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.iMXRK80LifestyleLargeRoomWideAngleMultiDisplayWebp), count, timeoutMs);
  }

  async scrollIMXRK80LifestyleLargeRoomWideAngleMultiDisplayWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.iMXRK80LifestyleLargeRoomWideAngleMultiDisplayWebp));
  }

  async doubleClickLinkToEnInSolutionsIntellimixLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsIntellimixLink));
  }

  async longPressLinkToEnInSolutionsIntellimixLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsIntellimixLink));
  }

  async expectLinkToEnInSolutionsIntellimixLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsIntellimixLink), timeoutMs);
  }

  async expectLinkToEnInSolutionsIntellimixLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsIntellimixLink), expected, timeoutMs);
  }

  async expectLinkToEnInSolutionsIntellimixLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsIntellimixLink), substring, timeoutMs);
  }

  async expectLinkToEnInSolutionsIntellimixLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsIntellimixLink), value, timeoutMs);
  }

  async expectLinkToEnInSolutionsIntellimixLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsIntellimixLink), timeoutMs);
  }

  async expectLinkToEnInSolutionsIntellimixLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsIntellimixLink), timeoutMs);
  }

  async expectLinkToEnInSolutionsIntellimixLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsIntellimixLink), timeoutMs);
  }

  async expectLinkToEnInSolutionsIntellimixLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsIntellimixLink), timeoutMs);
  }

  async expectLinkToEnInSolutionsIntellimixLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsIntellimixLink), timeoutMs);
  }

  async expectLinkToEnInSolutionsIntellimixLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsIntellimixLink), count, timeoutMs);
  }

  async scrollLinkToEnInSolutionsIntellimixLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsIntellimixLink));
  }

  async doubleClickLinkToEnInSolutionsMicroflexEcosystem(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsMicroflexEcosystem));
  }

  async longPressLinkToEnInSolutionsMicroflexEcosystem(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsMicroflexEcosystem));
  }

  async expectLinkToEnInSolutionsMicroflexEcosystemHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsMicroflexEcosystem), timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexEcosystemText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsMicroflexEcosystem), expected, timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexEcosystemContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsMicroflexEcosystem), substring, timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexEcosystemValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsMicroflexEcosystem), value, timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexEcosystemEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsMicroflexEcosystem), timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexEcosystemDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsMicroflexEcosystem), timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexEcosystemChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsMicroflexEcosystem), timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexEcosystemUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsMicroflexEcosystem), timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexEcosystemFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsMicroflexEcosystem), timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexEcosystemCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsMicroflexEcosystem), count, timeoutMs);
  }

  async scrollLinkToEnInSolutionsMicroflexEcosystemIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsMicroflexEcosystem));
  }

  async doubleClickMxwNeXtA009Boardroom2Webp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.mxwNeXtA009Boardroom2Webp));
  }

  async longPressMxwNeXtA009Boardroom2Webp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.mxwNeXtA009Boardroom2Webp));
  }

  async expectMxwNeXtA009Boardroom2WebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.mxwNeXtA009Boardroom2Webp), timeoutMs);
  }

  async expectMxwNeXtA009Boardroom2WebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.mxwNeXtA009Boardroom2Webp), expected, timeoutMs);
  }

  async expectMxwNeXtA009Boardroom2WebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.mxwNeXtA009Boardroom2Webp), substring, timeoutMs);
  }

  async expectMxwNeXtA009Boardroom2WebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.mxwNeXtA009Boardroom2Webp), value, timeoutMs);
  }

  async expectMxwNeXtA009Boardroom2WebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.mxwNeXtA009Boardroom2Webp), timeoutMs);
  }

  async expectMxwNeXtA009Boardroom2WebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.mxwNeXtA009Boardroom2Webp), timeoutMs);
  }

  async expectMxwNeXtA009Boardroom2WebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.mxwNeXtA009Boardroom2Webp), timeoutMs);
  }

  async expectMxwNeXtA009Boardroom2WebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.mxwNeXtA009Boardroom2Webp), timeoutMs);
  }

  async expectMxwNeXtA009Boardroom2WebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.mxwNeXtA009Boardroom2Webp), timeoutMs);
  }

  async expectMxwNeXtA009Boardroom2WebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.mxwNeXtA009Boardroom2Webp), count, timeoutMs);
  }

  async scrollMxwNeXtA009Boardroom2WebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.mxwNeXtA009Boardroom2Webp));
  }

  async doubleClickLinkToEnInSolutionsMicroflexEcosystemLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsMicroflexEcosystemLink));
  }

  async longPressLinkToEnInSolutionsMicroflexEcosystemLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsMicroflexEcosystemLink));
  }

  async expectLinkToEnInSolutionsMicroflexEcosystemLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsMicroflexEcosystemLink), timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexEcosystemLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsMicroflexEcosystemLink), expected, timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexEcosystemLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsMicroflexEcosystemLink), substring, timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexEcosystemLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsMicroflexEcosystemLink), value, timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexEcosystemLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsMicroflexEcosystemLink), timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexEcosystemLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsMicroflexEcosystemLink), timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexEcosystemLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsMicroflexEcosystemLink), timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexEcosystemLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsMicroflexEcosystemLink), timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexEcosystemLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsMicroflexEcosystemLink), timeoutMs);
  }

  async expectLinkToEnInSolutionsMicroflexEcosystemLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsMicroflexEcosystemLink), count, timeoutMs);
  }

  async scrollLinkToEnInSolutionsMicroflexEcosystemLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSolutionsMicroflexEcosystemLink));
  }

  async doubleClickLinkToEnInRoomTypeHomeOfficeLinkToEnInRoomTypeHome(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOfficeLinkToEnInRoomTypeHome));
  }

  async longPressLinkToEnInRoomTypeHomeOfficeLinkToEnInRoomTypeHome(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOfficeLinkToEnInRoomTypeHome));
  }

  async expectLinkToEnInRoomTypeHomeOfficeLinkToEnInRoomTypeHomeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOfficeLinkToEnInRoomTypeHome), timeoutMs);
  }

  async expectLinkToEnInRoomTypeHomeOfficeLinkToEnInRoomTypeHomeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOfficeLinkToEnInRoomTypeHome), expected, timeoutMs);
  }

  async expectLinkToEnInRoomTypeHomeOfficeLinkToEnInRoomTypeHomeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOfficeLinkToEnInRoomTypeHome), substring, timeoutMs);
  }

  async expectLinkToEnInRoomTypeHomeOfficeLinkToEnInRoomTypeHomeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOfficeLinkToEnInRoomTypeHome), value, timeoutMs);
  }

  async expectLinkToEnInRoomTypeHomeOfficeLinkToEnInRoomTypeHomeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOfficeLinkToEnInRoomTypeHome), timeoutMs);
  }

  async expectLinkToEnInRoomTypeHomeOfficeLinkToEnInRoomTypeHomeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOfficeLinkToEnInRoomTypeHome), timeoutMs);
  }

  async expectLinkToEnInRoomTypeHomeOfficeLinkToEnInRoomTypeHomeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOfficeLinkToEnInRoomTypeHome), timeoutMs);
  }

  async expectLinkToEnInRoomTypeHomeOfficeLinkToEnInRoomTypeHomeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOfficeLinkToEnInRoomTypeHome), timeoutMs);
  }

  async expectLinkToEnInRoomTypeHomeOfficeLinkToEnInRoomTypeHomeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOfficeLinkToEnInRoomTypeHome), timeoutMs);
  }

  async expectLinkToEnInRoomTypeHomeOfficeLinkToEnInRoomTypeHomeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOfficeLinkToEnInRoomTypeHome), count, timeoutMs);
  }

  async scrollLinkToEnInRoomTypeHomeOfficeLinkToEnInRoomTypeHomeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInRoomTypeHomeOfficeLinkToEnInRoomTypeHome));
  }

  async clickShureRoomDesigner(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.shureRoomDesigner));
  }

  async doubleClickShureRoomDesigner(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.shureRoomDesigner));
  }

  async longPressShureRoomDesigner(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.shureRoomDesigner));
  }

  async expectShureRoomDesignerHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.shureRoomDesigner), timeoutMs);
  }

  async expectShureRoomDesignerText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.shureRoomDesigner), expected, timeoutMs);
  }

  async expectShureRoomDesignerContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.shureRoomDesigner), substring, timeoutMs);
  }

  async expectShureRoomDesignerValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.shureRoomDesigner), value, timeoutMs);
  }

  async expectShureRoomDesignerEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.shureRoomDesigner), timeoutMs);
  }

  async expectShureRoomDesignerDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.shureRoomDesigner), timeoutMs);
  }

  async expectShureRoomDesignerChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.shureRoomDesigner), timeoutMs);
  }

  async expectShureRoomDesignerUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.shureRoomDesigner), timeoutMs);
  }

  async expectShureRoomDesignerFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.shureRoomDesigner), timeoutMs);
  }

  async expectShureRoomDesignerCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.shureRoomDesigner), count, timeoutMs);
  }

  async scrollShureRoomDesignerIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.shureRoomDesigner));
  }

  async doubleClickDesignYourRoom(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.designYourRoom));
  }

  async longPressDesignYourRoom(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.designYourRoom));
  }

  async expectDesignYourRoomHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.designYourRoom), timeoutMs);
  }

  async expectDesignYourRoomText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.designYourRoom), expected, timeoutMs);
  }

  async expectDesignYourRoomContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.designYourRoom), substring, timeoutMs);
  }

  async expectDesignYourRoomValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.designYourRoom), value, timeoutMs);
  }

  async expectDesignYourRoomEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.designYourRoom), timeoutMs);
  }

  async expectDesignYourRoomDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.designYourRoom), timeoutMs);
  }

  async expectDesignYourRoomChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.designYourRoom), timeoutMs);
  }

  async expectDesignYourRoomUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.designYourRoom), timeoutMs);
  }

  async expectDesignYourRoomFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.designYourRoom), timeoutMs);
  }

  async expectDesignYourRoomCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.designYourRoom), count, timeoutMs);
  }

  async scrollDesignYourRoomIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.designYourRoom));
  }

  async clickHearFromItLeaders(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.hearFromItLeaders));
  }

  async doubleClickHearFromItLeaders(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.hearFromItLeaders));
  }

  async longPressHearFromItLeaders(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.hearFromItLeaders));
  }

  async expectHearFromItLeadersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.hearFromItLeaders), timeoutMs);
  }

  async expectHearFromItLeadersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.hearFromItLeaders), expected, timeoutMs);
  }

  async expectHearFromItLeadersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.hearFromItLeaders), substring, timeoutMs);
  }

  async expectHearFromItLeadersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.hearFromItLeaders), value, timeoutMs);
  }

  async expectHearFromItLeadersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.hearFromItLeaders), timeoutMs);
  }

  async expectHearFromItLeadersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.hearFromItLeaders), timeoutMs);
  }

  async expectHearFromItLeadersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.hearFromItLeaders), timeoutMs);
  }

  async expectHearFromItLeadersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.hearFromItLeaders), timeoutMs);
  }

  async expectHearFromItLeadersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.hearFromItLeaders), timeoutMs);
  }

  async expectHearFromItLeadersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.hearFromItLeaders), count, timeoutMs);
  }

  async scrollHearFromItLeadersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.hearFromItLeaders));
  }

  async doubleClickMicroflexEcosystemLogoWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.microflexEcosystemLogoWebp));
  }

  async longPressMicroflexEcosystemLogoWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.microflexEcosystemLogoWebp));
  }

  async expectMicroflexEcosystemLogoWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.microflexEcosystemLogoWebp), timeoutMs);
  }

  async expectMicroflexEcosystemLogoWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.microflexEcosystemLogoWebp), expected, timeoutMs);
  }

  async expectMicroflexEcosystemLogoWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.microflexEcosystemLogoWebp), substring, timeoutMs);
  }

  async expectMicroflexEcosystemLogoWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.microflexEcosystemLogoWebp), value, timeoutMs);
  }

  async expectMicroflexEcosystemLogoWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.microflexEcosystemLogoWebp), timeoutMs);
  }

  async expectMicroflexEcosystemLogoWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.microflexEcosystemLogoWebp), timeoutMs);
  }

  async expectMicroflexEcosystemLogoWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.microflexEcosystemLogoWebp), timeoutMs);
  }

  async expectMicroflexEcosystemLogoWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.microflexEcosystemLogoWebp), timeoutMs);
  }

  async expectMicroflexEcosystemLogoWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.microflexEcosystemLogoWebp), timeoutMs);
  }

  async expectMicroflexEcosystemLogoWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.microflexEcosystemLogoWebp), count, timeoutMs);
  }

  async scrollMicroflexEcosystemLogoWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.microflexEcosystemLogoWebp));
  }

  async doubleClickMattJohnsonWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.mattJohnsonWebp));
  }

  async longPressMattJohnsonWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.mattJohnsonWebp));
  }

  async expectMattJohnsonWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.mattJohnsonWebp), timeoutMs);
  }

  async expectMattJohnsonWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.mattJohnsonWebp), expected, timeoutMs);
  }

  async expectMattJohnsonWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.mattJohnsonWebp), substring, timeoutMs);
  }

  async expectMattJohnsonWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.mattJohnsonWebp), value, timeoutMs);
  }

  async expectMattJohnsonWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.mattJohnsonWebp), timeoutMs);
  }

  async expectMattJohnsonWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.mattJohnsonWebp), timeoutMs);
  }

  async expectMattJohnsonWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.mattJohnsonWebp), timeoutMs);
  }

  async expectMattJohnsonWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.mattJohnsonWebp), timeoutMs);
  }

  async expectMattJohnsonWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.mattJohnsonWebp), timeoutMs);
  }

  async expectMattJohnsonWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.mattJohnsonWebp), count, timeoutMs);
  }

  async scrollMattJohnsonWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.mattJohnsonWebp));
  }

  async longPressPauseAutoplay(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.pauseAutoplay));
  }

  async expectPauseAutoplayHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.pauseAutoplay), timeoutMs);
  }

  async expectPauseAutoplayText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.pauseAutoplay), expected, timeoutMs);
  }

  async expectPauseAutoplayContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.pauseAutoplay), substring, timeoutMs);
  }

  async expectPauseAutoplayValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.pauseAutoplay), value, timeoutMs);
  }

  async expectPauseAutoplayEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.pauseAutoplay), timeoutMs);
  }

  async expectPauseAutoplayDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.pauseAutoplay), timeoutMs);
  }

  async expectPauseAutoplayChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.pauseAutoplay), timeoutMs);
  }

  async expectPauseAutoplayUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.pauseAutoplay), timeoutMs);
  }

  async expectPauseAutoplayFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.pauseAutoplay), timeoutMs);
  }

  async expectPauseAutoplayCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.pauseAutoplay), count, timeoutMs);
  }

  async scrollPauseAutoplayIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.pauseAutoplay));
  }

  async longPressPreviousSlide(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.previousSlide));
  }

  async expectPreviousSlideHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.previousSlide), expected, timeoutMs);
  }

  async expectPreviousSlideContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.previousSlide), substring, timeoutMs);
  }

  async expectPreviousSlideValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.previousSlide), value, timeoutMs);
  }

  async expectPreviousSlideEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.previousSlide), timeoutMs);
  }

  async expectPreviousSlideCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.previousSlide), count, timeoutMs);
  }

  async scrollPreviousSlideIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.previousSlide));
  }

  async longPressNextSlide(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.nextSlide));
  }

  async expectNextSlideHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.nextSlide), expected, timeoutMs);
  }

  async expectNextSlideContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.nextSlide), substring, timeoutMs);
  }

  async expectNextSlideValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.nextSlide), value, timeoutMs);
  }

  async expectNextSlideEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.nextSlide), timeoutMs);
  }

  async expectNextSlideCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.nextSlide), count, timeoutMs);
  }

  async scrollNextSlideIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.nextSlide));
  }

  async clickRealWorldResults(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.realWorldResults));
  }

  async doubleClickRealWorldResults(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.realWorldResults));
  }

  async longPressRealWorldResults(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.realWorldResults));
  }

  async expectRealWorldResultsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.realWorldResults), timeoutMs);
  }

  async expectRealWorldResultsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.realWorldResults), expected, timeoutMs);
  }

  async expectRealWorldResultsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.realWorldResults), substring, timeoutMs);
  }

  async expectRealWorldResultsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.realWorldResults), value, timeoutMs);
  }

  async expectRealWorldResultsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.realWorldResults), timeoutMs);
  }

  async expectRealWorldResultsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.realWorldResults), timeoutMs);
  }

  async expectRealWorldResultsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.realWorldResults), timeoutMs);
  }

  async expectRealWorldResultsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.realWorldResults), timeoutMs);
  }

  async expectRealWorldResultsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.realWorldResults), timeoutMs);
  }

  async expectRealWorldResultsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.realWorldResults), count, timeoutMs);
  }

  async scrollRealWorldResultsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.realWorldResults));
  }

  async doubleClickLinkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultants(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultants));
  }

  async longPressLinkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultants(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultants));
  }

  async expectLinkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultants), timeoutMs);
  }

  async expectLinkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultants), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultants), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultants), value, timeoutMs);
  }

  async expectLinkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultants), timeoutMs);
  }

  async expectLinkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultants), timeoutMs);
  }

  async expectLinkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultants), timeoutMs);
  }

  async expectLinkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultants), timeoutMs);
  }

  async expectLinkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultants), timeoutMs);
  }

  async expectLinkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultants), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultants));
  }

  async doubleClickAxiomConsultantsCaseStudyIMXRK50MeetingRoomJpeg(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.axiomConsultantsCaseStudyIMXRK50MeetingRoomJpeg));
  }

  async longPressAxiomConsultantsCaseStudyIMXRK50MeetingRoomJpeg(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.axiomConsultantsCaseStudyIMXRK50MeetingRoomJpeg));
  }

  async expectAxiomConsultantsCaseStudyIMXRK50MeetingRoomJpegHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.axiomConsultantsCaseStudyIMXRK50MeetingRoomJpeg), timeoutMs);
  }

  async expectAxiomConsultantsCaseStudyIMXRK50MeetingRoomJpegText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.axiomConsultantsCaseStudyIMXRK50MeetingRoomJpeg), expected, timeoutMs);
  }

  async expectAxiomConsultantsCaseStudyIMXRK50MeetingRoomJpegContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.axiomConsultantsCaseStudyIMXRK50MeetingRoomJpeg), substring, timeoutMs);
  }

  async expectAxiomConsultantsCaseStudyIMXRK50MeetingRoomJpegValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.axiomConsultantsCaseStudyIMXRK50MeetingRoomJpeg), value, timeoutMs);
  }

  async expectAxiomConsultantsCaseStudyIMXRK50MeetingRoomJpegEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.axiomConsultantsCaseStudyIMXRK50MeetingRoomJpeg), timeoutMs);
  }

  async expectAxiomConsultantsCaseStudyIMXRK50MeetingRoomJpegDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.axiomConsultantsCaseStudyIMXRK50MeetingRoomJpeg), timeoutMs);
  }

  async expectAxiomConsultantsCaseStudyIMXRK50MeetingRoomJpegChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.axiomConsultantsCaseStudyIMXRK50MeetingRoomJpeg), timeoutMs);
  }

  async expectAxiomConsultantsCaseStudyIMXRK50MeetingRoomJpegUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.axiomConsultantsCaseStudyIMXRK50MeetingRoomJpeg), timeoutMs);
  }

  async expectAxiomConsultantsCaseStudyIMXRK50MeetingRoomJpegFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.axiomConsultantsCaseStudyIMXRK50MeetingRoomJpeg), timeoutMs);
  }

  async expectAxiomConsultantsCaseStudyIMXRK50MeetingRoomJpegCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.axiomConsultantsCaseStudyIMXRK50MeetingRoomJpeg), count, timeoutMs);
  }

  async scrollAxiomConsultantsCaseStudyIMXRK50MeetingRoomJpegIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.axiomConsultantsCaseStudyIMXRK50MeetingRoomJpeg));
  }

  async clickConsistencyMattersSolvingEveryday(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.consistencyMattersSolvingEveryday));
  }

  async doubleClickConsistencyMattersSolvingEveryday(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.consistencyMattersSolvingEveryday));
  }

  async longPressConsistencyMattersSolvingEveryday(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.consistencyMattersSolvingEveryday));
  }

  async expectConsistencyMattersSolvingEverydayHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.consistencyMattersSolvingEveryday), timeoutMs);
  }

  async expectConsistencyMattersSolvingEverydayText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.consistencyMattersSolvingEveryday), expected, timeoutMs);
  }

  async expectConsistencyMattersSolvingEverydayContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.consistencyMattersSolvingEveryday), substring, timeoutMs);
  }

  async expectConsistencyMattersSolvingEverydayValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.consistencyMattersSolvingEveryday), value, timeoutMs);
  }

  async expectConsistencyMattersSolvingEverydayEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.consistencyMattersSolvingEveryday), timeoutMs);
  }

  async expectConsistencyMattersSolvingEverydayDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.consistencyMattersSolvingEveryday), timeoutMs);
  }

  async expectConsistencyMattersSolvingEverydayChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.consistencyMattersSolvingEveryday), timeoutMs);
  }

  async expectConsistencyMattersSolvingEverydayUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.consistencyMattersSolvingEveryday), timeoutMs);
  }

  async expectConsistencyMattersSolvingEverydayFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.consistencyMattersSolvingEveryday), timeoutMs);
  }

  async expectConsistencyMattersSolvingEverydayCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.consistencyMattersSolvingEveryday), count, timeoutMs);
  }

  async scrollConsistencyMattersSolvingEverydayIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.consistencyMattersSolvingEveryday));
  }

  async doubleClickLinkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsLink));
  }

  async longPressLinkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsLink));
  }

  async expectLinkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsLink), timeoutMs);
  }

  async expectLinkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsLink), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsLink), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsLink), value, timeoutMs);
  }

  async expectLinkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsLink), timeoutMs);
  }

  async expectLinkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsLink), timeoutMs);
  }

  async expectLinkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsLink), timeoutMs);
  }

  async expectLinkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsLink), timeoutMs);
  }

  async expectLinkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsLink), timeoutMs);
  }

  async expectLinkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsLink), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsConsistencyMattersSolvingEverydayCollaborationChallengesAtAxiomConsultantsLink));
  }

  async doubleClickLinkToEnInInsightsTsinghuaSemEnhancesSmartEducationWithShureAudioSolutionsTsinghuaSemEnhancesSmartEd(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsTsinghuaSemEnhancesSmartEducationWithShureAudioSolutionsTsinghuaSemEnhancesSmartEd));
  }

  async longPressLinkToEnInInsightsTsinghuaSemEnhancesSmartEducationWithShureAudioSolutionsTsinghuaSemEnhancesSmartEd(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsTsinghuaSemEnhancesSmartEducationWithShureAudioSolutionsTsinghuaSemEnhancesSmartEd));
  }

  async expectLinkToEnInInsightsTsinghuaSemEnhancesSmartEducationWithShureAudioSolutionsTsinghuaSemEnhancesSmartEdHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsTsinghuaSemEnhancesSmartEducationWithShureAudioSolutionsTsinghuaSemEnhancesSmartEd), timeoutMs);
  }

  async expectLinkToEnInInsightsTsinghuaSemEnhancesSmartEducationWithShureAudioSolutionsTsinghuaSemEnhancesSmartEdText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsTsinghuaSemEnhancesSmartEducationWithShureAudioSolutionsTsinghuaSemEnhancesSmartEd), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsTsinghuaSemEnhancesSmartEducationWithShureAudioSolutionsTsinghuaSemEnhancesSmartEdContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsTsinghuaSemEnhancesSmartEducationWithShureAudioSolutionsTsinghuaSemEnhancesSmartEd), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsTsinghuaSemEnhancesSmartEducationWithShureAudioSolutionsTsinghuaSemEnhancesSmartEdValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsTsinghuaSemEnhancesSmartEducationWithShureAudioSolutionsTsinghuaSemEnhancesSmartEd), value, timeoutMs);
  }

  async expectLinkToEnInInsightsTsinghuaSemEnhancesSmartEducationWithShureAudioSolutionsTsinghuaSemEnhancesSmartEdEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsTsinghuaSemEnhancesSmartEducationWithShureAudioSolutionsTsinghuaSemEnhancesSmartEd), timeoutMs);
  }

  async expectLinkToEnInInsightsTsinghuaSemEnhancesSmartEducationWithShureAudioSolutionsTsinghuaSemEnhancesSmartEdDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsTsinghuaSemEnhancesSmartEducationWithShureAudioSolutionsTsinghuaSemEnhancesSmartEd), timeoutMs);
  }

  async expectLinkToEnInInsightsTsinghuaSemEnhancesSmartEducationWithShureAudioSolutionsTsinghuaSemEnhancesSmartEdChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsTsinghuaSemEnhancesSmartEducationWithShureAudioSolutionsTsinghuaSemEnhancesSmartEd), timeoutMs);
  }

  async expectLinkToEnInInsightsTsinghuaSemEnhancesSmartEducationWithShureAudioSolutionsTsinghuaSemEnhancesSmartEdUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsTsinghuaSemEnhancesSmartEducationWithShureAudioSolutionsTsinghuaSemEnhancesSmartEd), timeoutMs);
  }

  async expectLinkToEnInInsightsTsinghuaSemEnhancesSmartEducationWithShureAudioSolutionsTsinghuaSemEnhancesSmartEdFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsTsinghuaSemEnhancesSmartEducationWithShureAudioSolutionsTsinghuaSemEnhancesSmartEd), timeoutMs);
  }

  async expectLinkToEnInInsightsTsinghuaSemEnhancesSmartEducationWithShureAudioSolutionsTsinghuaSemEnhancesSmartEdCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsTsinghuaSemEnhancesSmartEducationWithShureAudioSolutionsTsinghuaSemEnhancesSmartEd), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsTsinghuaSemEnhancesSmartEducationWithShureAudioSolutionsTsinghuaSemEnhancesSmartEdIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsTsinghuaSemEnhancesSmartEducationWithShureAudioSolutionsTsinghuaSemEnhancesSmartEd));
  }

  async doubleClickTsinghuaUniversityCaseStudyMxcwWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.tsinghuaUniversityCaseStudyMxcwWebp));
  }

  async longPressTsinghuaUniversityCaseStudyMxcwWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.tsinghuaUniversityCaseStudyMxcwWebp));
  }

  async expectTsinghuaUniversityCaseStudyMxcwWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.tsinghuaUniversityCaseStudyMxcwWebp), timeoutMs);
  }

  async expectTsinghuaUniversityCaseStudyMxcwWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.tsinghuaUniversityCaseStudyMxcwWebp), expected, timeoutMs);
  }

  async expectTsinghuaUniversityCaseStudyMxcwWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.tsinghuaUniversityCaseStudyMxcwWebp), substring, timeoutMs);
  }

  async expectTsinghuaUniversityCaseStudyMxcwWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.tsinghuaUniversityCaseStudyMxcwWebp), value, timeoutMs);
  }

  async expectTsinghuaUniversityCaseStudyMxcwWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.tsinghuaUniversityCaseStudyMxcwWebp), timeoutMs);
  }

  async expectTsinghuaUniversityCaseStudyMxcwWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.tsinghuaUniversityCaseStudyMxcwWebp), timeoutMs);
  }

  async expectTsinghuaUniversityCaseStudyMxcwWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.tsinghuaUniversityCaseStudyMxcwWebp), timeoutMs);
  }

  async expectTsinghuaUniversityCaseStudyMxcwWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.tsinghuaUniversityCaseStudyMxcwWebp), timeoutMs);
  }

  async expectTsinghuaUniversityCaseStudyMxcwWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.tsinghuaUniversityCaseStudyMxcwWebp), timeoutMs);
  }

  async expectTsinghuaUniversityCaseStudyMxcwWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.tsinghuaUniversityCaseStudyMxcwWebp), count, timeoutMs);
  }

  async scrollTsinghuaUniversityCaseStudyMxcwWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.tsinghuaUniversityCaseStudyMxcwWebp));
  }

  async clickTsinghuaSemEnhancesSmart(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.tsinghuaSemEnhancesSmart));
  }

  async doubleClickTsinghuaSemEnhancesSmart(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.tsinghuaSemEnhancesSmart));
  }

  async longPressTsinghuaSemEnhancesSmart(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.tsinghuaSemEnhancesSmart));
  }

  async expectTsinghuaSemEnhancesSmartHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.tsinghuaSemEnhancesSmart), timeoutMs);
  }

  async expectTsinghuaSemEnhancesSmartText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.tsinghuaSemEnhancesSmart), expected, timeoutMs);
  }

  async expectTsinghuaSemEnhancesSmartContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.tsinghuaSemEnhancesSmart), substring, timeoutMs);
  }

  async expectTsinghuaSemEnhancesSmartValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.tsinghuaSemEnhancesSmart), value, timeoutMs);
  }

  async expectTsinghuaSemEnhancesSmartEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.tsinghuaSemEnhancesSmart), timeoutMs);
  }

  async expectTsinghuaSemEnhancesSmartDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.tsinghuaSemEnhancesSmart), timeoutMs);
  }

  async expectTsinghuaSemEnhancesSmartChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.tsinghuaSemEnhancesSmart), timeoutMs);
  }

  async expectTsinghuaSemEnhancesSmartUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.tsinghuaSemEnhancesSmart), timeoutMs);
  }

  async expectTsinghuaSemEnhancesSmartFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.tsinghuaSemEnhancesSmart), timeoutMs);
  }

  async expectTsinghuaSemEnhancesSmartCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.tsinghuaSemEnhancesSmart), count, timeoutMs);
  }

  async scrollTsinghuaSemEnhancesSmartIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.tsinghuaSemEnhancesSmart));
  }

  async doubleClickLinkToEnInInsightsUniversidadAnahuacPueblaCaseStudy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsUniversidadAnahuacPueblaCaseStudy));
  }

  async longPressLinkToEnInInsightsUniversidadAnahuacPueblaCaseStudy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsUniversidadAnahuacPueblaCaseStudy));
  }

  async expectLinkToEnInInsightsUniversidadAnahuacPueblaCaseStudyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsUniversidadAnahuacPueblaCaseStudy), timeoutMs);
  }

  async expectLinkToEnInInsightsUniversidadAnahuacPueblaCaseStudyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsUniversidadAnahuacPueblaCaseStudy), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsUniversidadAnahuacPueblaCaseStudyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsUniversidadAnahuacPueblaCaseStudy), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsUniversidadAnahuacPueblaCaseStudyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsUniversidadAnahuacPueblaCaseStudy), value, timeoutMs);
  }

  async expectLinkToEnInInsightsUniversidadAnahuacPueblaCaseStudyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsUniversidadAnahuacPueblaCaseStudy), timeoutMs);
  }

  async expectLinkToEnInInsightsUniversidadAnahuacPueblaCaseStudyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsUniversidadAnahuacPueblaCaseStudy), timeoutMs);
  }

  async expectLinkToEnInInsightsUniversidadAnahuacPueblaCaseStudyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsUniversidadAnahuacPueblaCaseStudy), timeoutMs);
  }

  async expectLinkToEnInInsightsUniversidadAnahuacPueblaCaseStudyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsUniversidadAnahuacPueblaCaseStudy), timeoutMs);
  }

  async expectLinkToEnInInsightsUniversidadAnahuacPueblaCaseStudyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsUniversidadAnahuacPueblaCaseStudy), timeoutMs);
  }

  async expectLinkToEnInInsightsUniversidadAnahuacPueblaCaseStudyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsUniversidadAnahuacPueblaCaseStudy), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsUniversidadAnahuacPueblaCaseStudyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsUniversidadAnahuacPueblaCaseStudy));
  }

  async doubleClickCaseStudyShureUniversidadAnHuacPuebla5Webp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.caseStudyShureUniversidadAnHuacPuebla5Webp));
  }

  async longPressCaseStudyShureUniversidadAnHuacPuebla5Webp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.caseStudyShureUniversidadAnHuacPuebla5Webp));
  }

  async expectCaseStudyShureUniversidadAnHuacPuebla5WebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.caseStudyShureUniversidadAnHuacPuebla5Webp), timeoutMs);
  }

  async expectCaseStudyShureUniversidadAnHuacPuebla5WebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.caseStudyShureUniversidadAnHuacPuebla5Webp), expected, timeoutMs);
  }

  async expectCaseStudyShureUniversidadAnHuacPuebla5WebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.caseStudyShureUniversidadAnHuacPuebla5Webp), substring, timeoutMs);
  }

  async expectCaseStudyShureUniversidadAnHuacPuebla5WebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.caseStudyShureUniversidadAnHuacPuebla5Webp), value, timeoutMs);
  }

  async expectCaseStudyShureUniversidadAnHuacPuebla5WebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.caseStudyShureUniversidadAnHuacPuebla5Webp), timeoutMs);
  }

  async expectCaseStudyShureUniversidadAnHuacPuebla5WebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.caseStudyShureUniversidadAnHuacPuebla5Webp), timeoutMs);
  }

  async expectCaseStudyShureUniversidadAnHuacPuebla5WebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.caseStudyShureUniversidadAnHuacPuebla5Webp), timeoutMs);
  }

  async expectCaseStudyShureUniversidadAnHuacPuebla5WebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.caseStudyShureUniversidadAnHuacPuebla5Webp), timeoutMs);
  }

  async expectCaseStudyShureUniversidadAnHuacPuebla5WebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.caseStudyShureUniversidadAnHuacPuebla5Webp), timeoutMs);
  }

  async expectCaseStudyShureUniversidadAnHuacPuebla5WebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.caseStudyShureUniversidadAnHuacPuebla5Webp), count, timeoutMs);
  }

  async scrollCaseStudyShureUniversidadAnHuacPuebla5WebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.caseStudyShureUniversidadAnHuacPuebla5Webp));
  }

  async clickUniversidadAnHuacPueblaTransforms(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.universidadAnHuacPueblaTransforms));
  }

  async doubleClickUniversidadAnHuacPueblaTransforms(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.universidadAnHuacPueblaTransforms));
  }

  async longPressUniversidadAnHuacPueblaTransforms(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.universidadAnHuacPueblaTransforms));
  }

  async expectUniversidadAnHuacPueblaTransformsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.universidadAnHuacPueblaTransforms), timeoutMs);
  }

  async expectUniversidadAnHuacPueblaTransformsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.universidadAnHuacPueblaTransforms), expected, timeoutMs);
  }

  async expectUniversidadAnHuacPueblaTransformsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.universidadAnHuacPueblaTransforms), substring, timeoutMs);
  }

  async expectUniversidadAnHuacPueblaTransformsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.universidadAnHuacPueblaTransforms), value, timeoutMs);
  }

  async expectUniversidadAnHuacPueblaTransformsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.universidadAnHuacPueblaTransforms), timeoutMs);
  }

  async expectUniversidadAnHuacPueblaTransformsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.universidadAnHuacPueblaTransforms), timeoutMs);
  }

  async expectUniversidadAnHuacPueblaTransformsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.universidadAnHuacPueblaTransforms), timeoutMs);
  }

  async expectUniversidadAnHuacPueblaTransformsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.universidadAnHuacPueblaTransforms), timeoutMs);
  }

  async expectUniversidadAnHuacPueblaTransformsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.universidadAnHuacPueblaTransforms), timeoutMs);
  }

  async expectUniversidadAnHuacPueblaTransformsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.universidadAnHuacPueblaTransforms), count, timeoutMs);
  }

  async scrollUniversidadAnHuacPueblaTransformsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.universidadAnHuacPueblaTransforms));
  }

  async doubleClickLinkToEnInInsightsUniversidadAnahuacPueblaCaseStudyLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsUniversidadAnahuacPueblaCaseStudyLink));
  }

  async longPressLinkToEnInInsightsUniversidadAnahuacPueblaCaseStudyLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsUniversidadAnahuacPueblaCaseStudyLink));
  }

  async expectLinkToEnInInsightsUniversidadAnahuacPueblaCaseStudyLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsUniversidadAnahuacPueblaCaseStudyLink), timeoutMs);
  }

  async expectLinkToEnInInsightsUniversidadAnahuacPueblaCaseStudyLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsUniversidadAnahuacPueblaCaseStudyLink), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsUniversidadAnahuacPueblaCaseStudyLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsUniversidadAnahuacPueblaCaseStudyLink), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsUniversidadAnahuacPueblaCaseStudyLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsUniversidadAnahuacPueblaCaseStudyLink), value, timeoutMs);
  }

  async expectLinkToEnInInsightsUniversidadAnahuacPueblaCaseStudyLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsUniversidadAnahuacPueblaCaseStudyLink), timeoutMs);
  }

  async expectLinkToEnInInsightsUniversidadAnahuacPueblaCaseStudyLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsUniversidadAnahuacPueblaCaseStudyLink), timeoutMs);
  }

  async expectLinkToEnInInsightsUniversidadAnahuacPueblaCaseStudyLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsUniversidadAnahuacPueblaCaseStudyLink), timeoutMs);
  }

  async expectLinkToEnInInsightsUniversidadAnahuacPueblaCaseStudyLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsUniversidadAnahuacPueblaCaseStudyLink), timeoutMs);
  }

  async expectLinkToEnInInsightsUniversidadAnahuacPueblaCaseStudyLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsUniversidadAnahuacPueblaCaseStudyLink), timeoutMs);
  }

  async expectLinkToEnInInsightsUniversidadAnahuacPueblaCaseStudyLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsUniversidadAnahuacPueblaCaseStudyLink), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsUniversidadAnahuacPueblaCaseStudyLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsUniversidadAnahuacPueblaCaseStudyLink));
  }

  async doubleClickLinkToEnInInsightsHowIntellimixRoomKitsModernisedDraytonManorsCollaborationSpaceHowIntellimixRoomKitsMode(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsHowIntellimixRoomKitsModernisedDraytonManorsCollaborationSpaceHowIntellimixRoomKitsMode));
  }

  async longPressLinkToEnInInsightsHowIntellimixRoomKitsModernisedDraytonManorsCollaborationSpaceHowIntellimixRoomKitsMode(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsHowIntellimixRoomKitsModernisedDraytonManorsCollaborationSpaceHowIntellimixRoomKitsMode));
  }

  async expectLinkToEnInInsightsHowIntellimixRoomKitsModernisedDraytonManorsCollaborationSpaceHowIntellimixRoomKitsModeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsHowIntellimixRoomKitsModernisedDraytonManorsCollaborationSpaceHowIntellimixRoomKitsMode), timeoutMs);
  }

  async expectLinkToEnInInsightsHowIntellimixRoomKitsModernisedDraytonManorsCollaborationSpaceHowIntellimixRoomKitsModeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsHowIntellimixRoomKitsModernisedDraytonManorsCollaborationSpaceHowIntellimixRoomKitsMode), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsHowIntellimixRoomKitsModernisedDraytonManorsCollaborationSpaceHowIntellimixRoomKitsModeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsHowIntellimixRoomKitsModernisedDraytonManorsCollaborationSpaceHowIntellimixRoomKitsMode), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsHowIntellimixRoomKitsModernisedDraytonManorsCollaborationSpaceHowIntellimixRoomKitsModeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsHowIntellimixRoomKitsModernisedDraytonManorsCollaborationSpaceHowIntellimixRoomKitsMode), value, timeoutMs);
  }

  async expectLinkToEnInInsightsHowIntellimixRoomKitsModernisedDraytonManorsCollaborationSpaceHowIntellimixRoomKitsModeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsHowIntellimixRoomKitsModernisedDraytonManorsCollaborationSpaceHowIntellimixRoomKitsMode), timeoutMs);
  }

  async expectLinkToEnInInsightsHowIntellimixRoomKitsModernisedDraytonManorsCollaborationSpaceHowIntellimixRoomKitsModeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsHowIntellimixRoomKitsModernisedDraytonManorsCollaborationSpaceHowIntellimixRoomKitsMode), timeoutMs);
  }

  async expectLinkToEnInInsightsHowIntellimixRoomKitsModernisedDraytonManorsCollaborationSpaceHowIntellimixRoomKitsModeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsHowIntellimixRoomKitsModernisedDraytonManorsCollaborationSpaceHowIntellimixRoomKitsMode), timeoutMs);
  }

  async expectLinkToEnInInsightsHowIntellimixRoomKitsModernisedDraytonManorsCollaborationSpaceHowIntellimixRoomKitsModeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsHowIntellimixRoomKitsModernisedDraytonManorsCollaborationSpaceHowIntellimixRoomKitsMode), timeoutMs);
  }

  async expectLinkToEnInInsightsHowIntellimixRoomKitsModernisedDraytonManorsCollaborationSpaceHowIntellimixRoomKitsModeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsHowIntellimixRoomKitsModernisedDraytonManorsCollaborationSpaceHowIntellimixRoomKitsMode), timeoutMs);
  }

  async expectLinkToEnInInsightsHowIntellimixRoomKitsModernisedDraytonManorsCollaborationSpaceHowIntellimixRoomKitsModeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsHowIntellimixRoomKitsModernisedDraytonManorsCollaborationSpaceHowIntellimixRoomKitsMode), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsHowIntellimixRoomKitsModernisedDraytonManorsCollaborationSpaceHowIntellimixRoomKitsModeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsHowIntellimixRoomKitsModernisedDraytonManorsCollaborationSpaceHowIntellimixRoomKitsMode));
  }

  async doubleClickCaseStudyDraytonManorPark4Jpeg(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.caseStudyDraytonManorPark4Jpeg));
  }

  async longPressCaseStudyDraytonManorPark4Jpeg(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.caseStudyDraytonManorPark4Jpeg));
  }

  async expectCaseStudyDraytonManorPark4JpegHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.caseStudyDraytonManorPark4Jpeg), timeoutMs);
  }

  async expectCaseStudyDraytonManorPark4JpegText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.caseStudyDraytonManorPark4Jpeg), expected, timeoutMs);
  }

  async expectCaseStudyDraytonManorPark4JpegContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.caseStudyDraytonManorPark4Jpeg), substring, timeoutMs);
  }

  async expectCaseStudyDraytonManorPark4JpegValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.caseStudyDraytonManorPark4Jpeg), value, timeoutMs);
  }

  async expectCaseStudyDraytonManorPark4JpegEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.caseStudyDraytonManorPark4Jpeg), timeoutMs);
  }

  async expectCaseStudyDraytonManorPark4JpegDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.caseStudyDraytonManorPark4Jpeg), timeoutMs);
  }

  async expectCaseStudyDraytonManorPark4JpegChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.caseStudyDraytonManorPark4Jpeg), timeoutMs);
  }

  async expectCaseStudyDraytonManorPark4JpegUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.caseStudyDraytonManorPark4Jpeg), timeoutMs);
  }

  async expectCaseStudyDraytonManorPark4JpegFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.caseStudyDraytonManorPark4Jpeg), timeoutMs);
  }

  async expectCaseStudyDraytonManorPark4JpegCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.caseStudyDraytonManorPark4Jpeg), count, timeoutMs);
  }

  async scrollCaseStudyDraytonManorPark4JpegIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.caseStudyDraytonManorPark4Jpeg));
  }

  async clickHowIntellimixRoomKits(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.howIntellimixRoomKits));
  }

  async doubleClickHowIntellimixRoomKits(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.howIntellimixRoomKits));
  }

  async longPressHowIntellimixRoomKits(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.howIntellimixRoomKits));
  }

  async expectHowIntellimixRoomKitsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.howIntellimixRoomKits), timeoutMs);
  }

  async expectHowIntellimixRoomKitsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.howIntellimixRoomKits), expected, timeoutMs);
  }

  async expectHowIntellimixRoomKitsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.howIntellimixRoomKits), substring, timeoutMs);
  }

  async expectHowIntellimixRoomKitsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.howIntellimixRoomKits), value, timeoutMs);
  }

  async expectHowIntellimixRoomKitsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.howIntellimixRoomKits), timeoutMs);
  }

  async expectHowIntellimixRoomKitsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.howIntellimixRoomKits), timeoutMs);
  }

  async expectHowIntellimixRoomKitsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.howIntellimixRoomKits), timeoutMs);
  }

  async expectHowIntellimixRoomKitsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.howIntellimixRoomKits), timeoutMs);
  }

  async expectHowIntellimixRoomKitsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.howIntellimixRoomKits), timeoutMs);
  }

  async expectHowIntellimixRoomKitsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.howIntellimixRoomKits), count, timeoutMs);
  }

  async scrollHowIntellimixRoomKitsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.howIntellimixRoomKits));
  }

  async doubleClickLinkToEnInInsightsMxa920InstallationElevatesZurichAgileWorkspaceMXA920InstallationElevatesZ(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMxa920InstallationElevatesZurichAgileWorkspaceMXA920InstallationElevatesZ));
  }

  async longPressLinkToEnInInsightsMxa920InstallationElevatesZurichAgileWorkspaceMXA920InstallationElevatesZ(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMxa920InstallationElevatesZurichAgileWorkspaceMXA920InstallationElevatesZ));
  }

  async expectLinkToEnInInsightsMxa920InstallationElevatesZurichAgileWorkspaceMXA920InstallationElevatesZHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMxa920InstallationElevatesZurichAgileWorkspaceMXA920InstallationElevatesZ), timeoutMs);
  }

  async expectLinkToEnInInsightsMxa920InstallationElevatesZurichAgileWorkspaceMXA920InstallationElevatesZText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMxa920InstallationElevatesZurichAgileWorkspaceMXA920InstallationElevatesZ), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsMxa920InstallationElevatesZurichAgileWorkspaceMXA920InstallationElevatesZContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMxa920InstallationElevatesZurichAgileWorkspaceMXA920InstallationElevatesZ), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsMxa920InstallationElevatesZurichAgileWorkspaceMXA920InstallationElevatesZValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMxa920InstallationElevatesZurichAgileWorkspaceMXA920InstallationElevatesZ), value, timeoutMs);
  }

  async expectLinkToEnInInsightsMxa920InstallationElevatesZurichAgileWorkspaceMXA920InstallationElevatesZEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMxa920InstallationElevatesZurichAgileWorkspaceMXA920InstallationElevatesZ), timeoutMs);
  }

  async expectLinkToEnInInsightsMxa920InstallationElevatesZurichAgileWorkspaceMXA920InstallationElevatesZDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMxa920InstallationElevatesZurichAgileWorkspaceMXA920InstallationElevatesZ), timeoutMs);
  }

  async expectLinkToEnInInsightsMxa920InstallationElevatesZurichAgileWorkspaceMXA920InstallationElevatesZChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMxa920InstallationElevatesZurichAgileWorkspaceMXA920InstallationElevatesZ), timeoutMs);
  }

  async expectLinkToEnInInsightsMxa920InstallationElevatesZurichAgileWorkspaceMXA920InstallationElevatesZUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMxa920InstallationElevatesZurichAgileWorkspaceMXA920InstallationElevatesZ), timeoutMs);
  }

  async expectLinkToEnInInsightsMxa920InstallationElevatesZurichAgileWorkspaceMXA920InstallationElevatesZFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMxa920InstallationElevatesZurichAgileWorkspaceMXA920InstallationElevatesZ), timeoutMs);
  }

  async expectLinkToEnInInsightsMxa920InstallationElevatesZurichAgileWorkspaceMXA920InstallationElevatesZCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMxa920InstallationElevatesZurichAgileWorkspaceMXA920InstallationElevatesZ), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsMxa920InstallationElevatesZurichAgileWorkspaceMXA920InstallationElevatesZIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMxa920InstallationElevatesZurichAgileWorkspaceMXA920InstallationElevatesZ));
  }

  async doubleClickCaseStudyZurichAustraliaCoverImageJpeg(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.caseStudyZurichAustraliaCoverImageJpeg));
  }

  async longPressCaseStudyZurichAustraliaCoverImageJpeg(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.caseStudyZurichAustraliaCoverImageJpeg));
  }

  async expectCaseStudyZurichAustraliaCoverImageJpegHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.caseStudyZurichAustraliaCoverImageJpeg), timeoutMs);
  }

  async expectCaseStudyZurichAustraliaCoverImageJpegText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.caseStudyZurichAustraliaCoverImageJpeg), expected, timeoutMs);
  }

  async expectCaseStudyZurichAustraliaCoverImageJpegContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.caseStudyZurichAustraliaCoverImageJpeg), substring, timeoutMs);
  }

  async expectCaseStudyZurichAustraliaCoverImageJpegValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.caseStudyZurichAustraliaCoverImageJpeg), value, timeoutMs);
  }

  async expectCaseStudyZurichAustraliaCoverImageJpegEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.caseStudyZurichAustraliaCoverImageJpeg), timeoutMs);
  }

  async expectCaseStudyZurichAustraliaCoverImageJpegDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.caseStudyZurichAustraliaCoverImageJpeg), timeoutMs);
  }

  async expectCaseStudyZurichAustraliaCoverImageJpegChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.caseStudyZurichAustraliaCoverImageJpeg), timeoutMs);
  }

  async expectCaseStudyZurichAustraliaCoverImageJpegUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.caseStudyZurichAustraliaCoverImageJpeg), timeoutMs);
  }

  async expectCaseStudyZurichAustraliaCoverImageJpegFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.caseStudyZurichAustraliaCoverImageJpeg), timeoutMs);
  }

  async expectCaseStudyZurichAustraliaCoverImageJpegCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.caseStudyZurichAustraliaCoverImageJpeg), count, timeoutMs);
  }

  async scrollCaseStudyZurichAustraliaCoverImageJpegIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.caseStudyZurichAustraliaCoverImageJpeg));
  }

  async clickMXA920InstallationElevatesZurich(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.mXA920InstallationElevatesZurich));
  }

  async doubleClickMXA920InstallationElevatesZurich(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.mXA920InstallationElevatesZurich));
  }

  async longPressMXA920InstallationElevatesZurich(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.mXA920InstallationElevatesZurich));
  }

  async expectMXA920InstallationElevatesZurichHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.mXA920InstallationElevatesZurich), timeoutMs);
  }

  async expectMXA920InstallationElevatesZurichText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.mXA920InstallationElevatesZurich), expected, timeoutMs);
  }

  async expectMXA920InstallationElevatesZurichContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.mXA920InstallationElevatesZurich), substring, timeoutMs);
  }

  async expectMXA920InstallationElevatesZurichValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.mXA920InstallationElevatesZurich), value, timeoutMs);
  }

  async expectMXA920InstallationElevatesZurichEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.mXA920InstallationElevatesZurich), timeoutMs);
  }

  async expectMXA920InstallationElevatesZurichDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.mXA920InstallationElevatesZurich), timeoutMs);
  }

  async expectMXA920InstallationElevatesZurichChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.mXA920InstallationElevatesZurich), timeoutMs);
  }

  async expectMXA920InstallationElevatesZurichUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.mXA920InstallationElevatesZurich), timeoutMs);
  }

  async expectMXA920InstallationElevatesZurichFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.mXA920InstallationElevatesZurich), timeoutMs);
  }

  async expectMXA920InstallationElevatesZurichCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.mXA920InstallationElevatesZurich), count, timeoutMs);
  }

  async scrollMXA920InstallationElevatesZurichIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.mXA920InstallationElevatesZurich));
  }

  async doubleClickLinkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaboration(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaboration));
  }

  async longPressLinkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaboration(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaboration));
  }

  async expectLinkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaboration), timeoutMs);
  }

  async expectLinkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaboration), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaboration), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaboration), value, timeoutMs);
  }

  async expectLinkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaboration), timeoutMs);
  }

  async expectLinkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaboration), timeoutMs);
  }

  async expectLinkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaboration), timeoutMs);
  }

  async expectLinkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaboration), timeoutMs);
  }

  async expectLinkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaboration), timeoutMs);
  }

  async expectLinkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaboration), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaboration));
  }

  async doubleClickUnifiedCommunicationsIMXRK80TechnologyEnvisioningCenterJpeg(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.unifiedCommunicationsIMXRK80TechnologyEnvisioningCenterJpeg));
  }

  async longPressUnifiedCommunicationsIMXRK80TechnologyEnvisioningCenterJpeg(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.unifiedCommunicationsIMXRK80TechnologyEnvisioningCenterJpeg));
  }

  async expectUnifiedCommunicationsIMXRK80TechnologyEnvisioningCenterJpegHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.unifiedCommunicationsIMXRK80TechnologyEnvisioningCenterJpeg), timeoutMs);
  }

  async expectUnifiedCommunicationsIMXRK80TechnologyEnvisioningCenterJpegText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.unifiedCommunicationsIMXRK80TechnologyEnvisioningCenterJpeg), expected, timeoutMs);
  }

  async expectUnifiedCommunicationsIMXRK80TechnologyEnvisioningCenterJpegContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.unifiedCommunicationsIMXRK80TechnologyEnvisioningCenterJpeg), substring, timeoutMs);
  }

  async expectUnifiedCommunicationsIMXRK80TechnologyEnvisioningCenterJpegValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.unifiedCommunicationsIMXRK80TechnologyEnvisioningCenterJpeg), value, timeoutMs);
  }

  async expectUnifiedCommunicationsIMXRK80TechnologyEnvisioningCenterJpegEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.unifiedCommunicationsIMXRK80TechnologyEnvisioningCenterJpeg), timeoutMs);
  }

  async expectUnifiedCommunicationsIMXRK80TechnologyEnvisioningCenterJpegDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.unifiedCommunicationsIMXRK80TechnologyEnvisioningCenterJpeg), timeoutMs);
  }

  async expectUnifiedCommunicationsIMXRK80TechnologyEnvisioningCenterJpegChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.unifiedCommunicationsIMXRK80TechnologyEnvisioningCenterJpeg), timeoutMs);
  }

  async expectUnifiedCommunicationsIMXRK80TechnologyEnvisioningCenterJpegUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.unifiedCommunicationsIMXRK80TechnologyEnvisioningCenterJpeg), timeoutMs);
  }

  async expectUnifiedCommunicationsIMXRK80TechnologyEnvisioningCenterJpegFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.unifiedCommunicationsIMXRK80TechnologyEnvisioningCenterJpeg), timeoutMs);
  }

  async expectUnifiedCommunicationsIMXRK80TechnologyEnvisioningCenterJpegCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.unifiedCommunicationsIMXRK80TechnologyEnvisioningCenterJpeg), count, timeoutMs);
  }

  async scrollUnifiedCommunicationsIMXRK80TechnologyEnvisioningCenterJpegIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.unifiedCommunicationsIMXRK80TechnologyEnvisioningCenterJpeg));
  }

  async clickInnovationInActionUnified(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.innovationInActionUnified));
  }

  async doubleClickInnovationInActionUnified(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.innovationInActionUnified));
  }

  async longPressInnovationInActionUnified(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.innovationInActionUnified));
  }

  async expectInnovationInActionUnifiedHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.innovationInActionUnified), timeoutMs);
  }

  async expectInnovationInActionUnifiedText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.innovationInActionUnified), expected, timeoutMs);
  }

  async expectInnovationInActionUnifiedContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.innovationInActionUnified), substring, timeoutMs);
  }

  async expectInnovationInActionUnifiedValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.innovationInActionUnified), value, timeoutMs);
  }

  async expectInnovationInActionUnifiedEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.innovationInActionUnified), timeoutMs);
  }

  async expectInnovationInActionUnifiedDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.innovationInActionUnified), timeoutMs);
  }

  async expectInnovationInActionUnifiedChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.innovationInActionUnified), timeoutMs);
  }

  async expectInnovationInActionUnifiedUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.innovationInActionUnified), timeoutMs);
  }

  async expectInnovationInActionUnifiedFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.innovationInActionUnified), timeoutMs);
  }

  async expectInnovationInActionUnifiedCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.innovationInActionUnified), count, timeoutMs);
  }

  async scrollInnovationInActionUnifiedIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.innovationInActionUnified));
  }

  async doubleClickLinkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationLink));
  }

  async longPressLinkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationLink));
  }

  async expectLinkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationLink), timeoutMs);
  }

  async expectLinkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationLink), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationLink), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationLink), value, timeoutMs);
  }

  async expectLinkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationLink), timeoutMs);
  }

  async expectLinkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationLink), timeoutMs);
  }

  async expectLinkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationLink), timeoutMs);
  }

  async expectLinkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationLink), timeoutMs);
  }

  async expectLinkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationLink), timeoutMs);
  }

  async expectLinkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationLink), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsInnovationInActionUnifiedCommunicationsEnvisioningRoomTransformsCollaborationLink));
  }

  async doubleClickLinkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenix(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenix));
  }

  async longPressLinkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenix(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenix));
  }

  async expectLinkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenix), timeoutMs);
  }

  async expectLinkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenix), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenix), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenix), value, timeoutMs);
  }

  async expectLinkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenix), timeoutMs);
  }

  async expectLinkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenix), timeoutMs);
  }

  async expectLinkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenix), timeoutMs);
  }

  async expectLinkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenix), timeoutMs);
  }

  async expectLinkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenix), timeoutMs);
  }

  async expectLinkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenix), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenix));
  }

  async doubleClickUofACollegeOfMedicine(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.uofACollegeOfMedicine));
  }

  async longPressUofACollegeOfMedicine(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.uofACollegeOfMedicine));
  }

  async expectUofACollegeOfMedicineHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.uofACollegeOfMedicine), timeoutMs);
  }

  async expectUofACollegeOfMedicineText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.uofACollegeOfMedicine), expected, timeoutMs);
  }

  async expectUofACollegeOfMedicineContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.uofACollegeOfMedicine), substring, timeoutMs);
  }

  async expectUofACollegeOfMedicineValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.uofACollegeOfMedicine), value, timeoutMs);
  }

  async expectUofACollegeOfMedicineEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.uofACollegeOfMedicine), timeoutMs);
  }

  async expectUofACollegeOfMedicineDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.uofACollegeOfMedicine), timeoutMs);
  }

  async expectUofACollegeOfMedicineChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.uofACollegeOfMedicine), timeoutMs);
  }

  async expectUofACollegeOfMedicineUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.uofACollegeOfMedicine), timeoutMs);
  }

  async expectUofACollegeOfMedicineFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.uofACollegeOfMedicine), timeoutMs);
  }

  async expectUofACollegeOfMedicineCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.uofACollegeOfMedicine), count, timeoutMs);
  }

  async scrollUofACollegeOfMedicineIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.uofACollegeOfMedicine));
  }

  async clickEnhancingCommunicationAndLearning(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.enhancingCommunicationAndLearning));
  }

  async doubleClickEnhancingCommunicationAndLearning(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.enhancingCommunicationAndLearning));
  }

  async longPressEnhancingCommunicationAndLearning(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.enhancingCommunicationAndLearning));
  }

  async expectEnhancingCommunicationAndLearningHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.enhancingCommunicationAndLearning), timeoutMs);
  }

  async expectEnhancingCommunicationAndLearningText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.enhancingCommunicationAndLearning), expected, timeoutMs);
  }

  async expectEnhancingCommunicationAndLearningContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.enhancingCommunicationAndLearning), substring, timeoutMs);
  }

  async expectEnhancingCommunicationAndLearningValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.enhancingCommunicationAndLearning), value, timeoutMs);
  }

  async expectEnhancingCommunicationAndLearningEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.enhancingCommunicationAndLearning), timeoutMs);
  }

  async expectEnhancingCommunicationAndLearningDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.enhancingCommunicationAndLearning), timeoutMs);
  }

  async expectEnhancingCommunicationAndLearningChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.enhancingCommunicationAndLearning), timeoutMs);
  }

  async expectEnhancingCommunicationAndLearningUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.enhancingCommunicationAndLearning), timeoutMs);
  }

  async expectEnhancingCommunicationAndLearningFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.enhancingCommunicationAndLearning), timeoutMs);
  }

  async expectEnhancingCommunicationAndLearningCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.enhancingCommunicationAndLearning), count, timeoutMs);
  }

  async scrollEnhancingCommunicationAndLearningIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.enhancingCommunicationAndLearning));
  }

  async doubleClickLinkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixLink));
  }

  async longPressLinkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixLink));
  }

  async expectLinkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixLink), timeoutMs);
  }

  async expectLinkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixLink), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixLink), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixLink), value, timeoutMs);
  }

  async expectLinkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixLink), timeoutMs);
  }

  async expectLinkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixLink), timeoutMs);
  }

  async expectLinkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixLink), timeoutMs);
  }

  async expectLinkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixLink), timeoutMs);
  }

  async expectLinkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixLink), timeoutMs);
  }

  async expectLinkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixLink), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEnhancingCommunicationAndLearningUOfACollegeOfMedicinePhoenixLink));
  }

  async doubleClickLinkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRooms(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRooms));
  }

  async longPressLinkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRooms(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRooms));
  }

  async expectLinkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRooms), timeoutMs);
  }

  async expectLinkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRooms), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRooms), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRooms), value, timeoutMs);
  }

  async expectLinkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRooms), timeoutMs);
  }

  async expectLinkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRooms), timeoutMs);
  }

  async expectLinkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRooms), timeoutMs);
  }

  async expectLinkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRooms), timeoutMs);
  }

  async expectLinkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRooms), timeoutMs);
  }

  async expectLinkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRooms), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRooms));
  }

  async doubleClickIMXRK30ForteMXA902Webp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.iMXRK30ForteMXA902Webp));
  }

  async longPressIMXRK30ForteMXA902Webp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.iMXRK30ForteMXA902Webp));
  }

  async expectIMXRK30ForteMXA902WebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.iMXRK30ForteMXA902Webp), timeoutMs);
  }

  async expectIMXRK30ForteMXA902WebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.iMXRK30ForteMXA902Webp), expected, timeoutMs);
  }

  async expectIMXRK30ForteMXA902WebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.iMXRK30ForteMXA902Webp), substring, timeoutMs);
  }

  async expectIMXRK30ForteMXA902WebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.iMXRK30ForteMXA902Webp), value, timeoutMs);
  }

  async expectIMXRK30ForteMXA902WebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.iMXRK30ForteMXA902Webp), timeoutMs);
  }

  async expectIMXRK30ForteMXA902WebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.iMXRK30ForteMXA902Webp), timeoutMs);
  }

  async expectIMXRK30ForteMXA902WebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.iMXRK30ForteMXA902Webp), timeoutMs);
  }

  async expectIMXRK30ForteMXA902WebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.iMXRK30ForteMXA902Webp), timeoutMs);
  }

  async expectIMXRK30ForteMXA902WebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.iMXRK30ForteMXA902Webp), timeoutMs);
  }

  async expectIMXRK30ForteMXA902WebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.iMXRK30ForteMXA902Webp), count, timeoutMs);
  }

  async scrollIMXRK30ForteMXA902WebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.iMXRK30ForteMXA902Webp));
  }

  async clickFortEnhancesHybridCollaboration(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.fortEnhancesHybridCollaboration));
  }

  async doubleClickFortEnhancesHybridCollaboration(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.fortEnhancesHybridCollaboration));
  }

  async longPressFortEnhancesHybridCollaboration(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.fortEnhancesHybridCollaboration));
  }

  async expectFortEnhancesHybridCollaborationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.fortEnhancesHybridCollaboration), timeoutMs);
  }

  async expectFortEnhancesHybridCollaborationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.fortEnhancesHybridCollaboration), expected, timeoutMs);
  }

  async expectFortEnhancesHybridCollaborationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.fortEnhancesHybridCollaboration), substring, timeoutMs);
  }

  async expectFortEnhancesHybridCollaborationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.fortEnhancesHybridCollaboration), value, timeoutMs);
  }

  async expectFortEnhancesHybridCollaborationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.fortEnhancesHybridCollaboration), timeoutMs);
  }

  async expectFortEnhancesHybridCollaborationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.fortEnhancesHybridCollaboration), timeoutMs);
  }

  async expectFortEnhancesHybridCollaborationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.fortEnhancesHybridCollaboration), timeoutMs);
  }

  async expectFortEnhancesHybridCollaborationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.fortEnhancesHybridCollaboration), timeoutMs);
  }

  async expectFortEnhancesHybridCollaborationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.fortEnhancesHybridCollaboration), timeoutMs);
  }

  async expectFortEnhancesHybridCollaborationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.fortEnhancesHybridCollaboration), count, timeoutMs);
  }

  async scrollFortEnhancesHybridCollaborationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.fortEnhancesHybridCollaboration));
  }

  async doubleClickLinkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsLink));
  }

  async longPressLinkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsLink));
  }

  async expectLinkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsLink), timeoutMs);
  }

  async expectLinkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsLink), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsLink), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsLink), value, timeoutMs);
  }

  async expectLinkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsLink), timeoutMs);
  }

  async expectLinkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsLink), timeoutMs);
  }

  async expectLinkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsLink), timeoutMs);
  }

  async expectLinkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsLink), timeoutMs);
  }

  async expectLinkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsLink), timeoutMs);
  }

  async expectLinkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsLink), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsForteEnhancesHybridCollaborationInMicrosoftTeamsRoomsLink));
  }

  async doubleClickLinkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoices(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoices));
  }

  async longPressLinkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoices(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoices));
  }

  async expectLinkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoices), timeoutMs);
  }

  async expectLinkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoices), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoices), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoices), value, timeoutMs);
  }

  async expectLinkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoices), timeoutMs);
  }

  async expectLinkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoices), timeoutMs);
  }

  async expectLinkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoices), timeoutMs);
  }

  async expectLinkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoices), timeoutMs);
  }

  async expectLinkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoices), timeoutMs);
  }

  async expectLinkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoices), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoices));
  }

  async doubleClickMxa920SolastoTopWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.mxa920SolastoTopWebp));
  }

  async longPressMxa920SolastoTopWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.mxa920SolastoTopWebp));
  }

  async expectMxa920SolastoTopWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.mxa920SolastoTopWebp), timeoutMs);
  }

  async expectMxa920SolastoTopWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.mxa920SolastoTopWebp), expected, timeoutMs);
  }

  async expectMxa920SolastoTopWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.mxa920SolastoTopWebp), substring, timeoutMs);
  }

  async expectMxa920SolastoTopWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.mxa920SolastoTopWebp), value, timeoutMs);
  }

  async expectMxa920SolastoTopWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.mxa920SolastoTopWebp), timeoutMs);
  }

  async expectMxa920SolastoTopWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.mxa920SolastoTopWebp), timeoutMs);
  }

  async expectMxa920SolastoTopWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.mxa920SolastoTopWebp), timeoutMs);
  }

  async expectMxa920SolastoTopWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.mxa920SolastoTopWebp), timeoutMs);
  }

  async expectMxa920SolastoTopWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.mxa920SolastoTopWebp), timeoutMs);
  }

  async expectMxa920SolastoTopWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.mxa920SolastoTopWebp), count, timeoutMs);
  }

  async scrollMxa920SolastoTopWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.mxa920SolastoTopWebp));
  }

  async clickSolastoCorporationAchievesSeamless(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.solastoCorporationAchievesSeamless));
  }

  async doubleClickSolastoCorporationAchievesSeamless(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.solastoCorporationAchievesSeamless));
  }

  async longPressSolastoCorporationAchievesSeamless(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.solastoCorporationAchievesSeamless));
  }

  async expectSolastoCorporationAchievesSeamlessHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.solastoCorporationAchievesSeamless), timeoutMs);
  }

  async expectSolastoCorporationAchievesSeamlessText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.solastoCorporationAchievesSeamless), expected, timeoutMs);
  }

  async expectSolastoCorporationAchievesSeamlessContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.solastoCorporationAchievesSeamless), substring, timeoutMs);
  }

  async expectSolastoCorporationAchievesSeamlessValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.solastoCorporationAchievesSeamless), value, timeoutMs);
  }

  async expectSolastoCorporationAchievesSeamlessEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.solastoCorporationAchievesSeamless), timeoutMs);
  }

  async expectSolastoCorporationAchievesSeamlessDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.solastoCorporationAchievesSeamless), timeoutMs);
  }

  async expectSolastoCorporationAchievesSeamlessChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.solastoCorporationAchievesSeamless), timeoutMs);
  }

  async expectSolastoCorporationAchievesSeamlessUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.solastoCorporationAchievesSeamless), timeoutMs);
  }

  async expectSolastoCorporationAchievesSeamlessFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.solastoCorporationAchievesSeamless), timeoutMs);
  }

  async expectSolastoCorporationAchievesSeamlessCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.solastoCorporationAchievesSeamless), count, timeoutMs);
  }

  async scrollSolastoCorporationAchievesSeamlessIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.solastoCorporationAchievesSeamless));
  }

  async doubleClickLinkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesLink));
  }

  async longPressLinkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesLink));
  }

  async expectLinkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesLink), timeoutMs);
  }

  async expectLinkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesLink), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesLink), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesLink), value, timeoutMs);
  }

  async expectLinkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesLink), timeoutMs);
  }

  async expectLinkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesLink), timeoutMs);
  }

  async expectLinkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesLink), timeoutMs);
  }

  async expectLinkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesLink), timeoutMs);
  }

  async expectLinkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesLink), timeoutMs);
  }

  async expectLinkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesLink), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSolastoCorporationAchievesSeamlessHybridMeetingsWithNaturalVoicesLink));
  }

  async longPressPreviousSlideButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.previousSlideButton));
  }

  async expectPreviousSlideButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.previousSlideButton), timeoutMs);
  }

  async expectPreviousSlideButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.previousSlideButton), expected, timeoutMs);
  }

  async expectPreviousSlideButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.previousSlideButton), substring, timeoutMs);
  }

  async expectPreviousSlideButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.previousSlideButton), value, timeoutMs);
  }

  async expectPreviousSlideButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.previousSlideButton), timeoutMs);
  }

  async expectPreviousSlideButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.previousSlideButton), timeoutMs);
  }

  async expectPreviousSlideButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.previousSlideButton), timeoutMs);
  }

  async expectPreviousSlideButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.previousSlideButton), timeoutMs);
  }

  async expectPreviousSlideButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.previousSlideButton), timeoutMs);
  }

  async expectPreviousSlideButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.previousSlideButton), count, timeoutMs);
  }

  async scrollPreviousSlideButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.previousSlideButton));
  }

  async longPressNextSlideButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.nextSlideButton));
  }

  async expectNextSlideButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.nextSlideButton), timeoutMs);
  }

  async expectNextSlideButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.nextSlideButton), expected, timeoutMs);
  }

  async expectNextSlideButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.nextSlideButton), substring, timeoutMs);
  }

  async expectNextSlideButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.nextSlideButton), value, timeoutMs);
  }

  async expectNextSlideButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.nextSlideButton), timeoutMs);
  }

  async expectNextSlideButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.nextSlideButton), timeoutMs);
  }

  async expectNextSlideButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.nextSlideButton), timeoutMs);
  }

  async expectNextSlideButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.nextSlideButton), timeoutMs);
  }

  async expectNextSlideButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.nextSlideButton), timeoutMs);
  }

  async expectNextSlideButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.nextSlideButton), count, timeoutMs);
  }

  async scrollNextSlideButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.nextSlideButton));
  }

  async clickShureServiceForConference(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.shureServiceForConference));
  }

  async doubleClickShureServiceForConference(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.shureServiceForConference));
  }

  async longPressShureServiceForConference(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.shureServiceForConference));
  }

  async expectShureServiceForConferenceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.shureServiceForConference), timeoutMs);
  }

  async expectShureServiceForConferenceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.shureServiceForConference), expected, timeoutMs);
  }

  async expectShureServiceForConferenceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.shureServiceForConference), substring, timeoutMs);
  }

  async expectShureServiceForConferenceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.shureServiceForConference), value, timeoutMs);
  }

  async expectShureServiceForConferenceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.shureServiceForConference), timeoutMs);
  }

  async expectShureServiceForConferenceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.shureServiceForConference), timeoutMs);
  }

  async expectShureServiceForConferenceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.shureServiceForConference), timeoutMs);
  }

  async expectShureServiceForConferenceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.shureServiceForConference), timeoutMs);
  }

  async expectShureServiceForConferenceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.shureServiceForConference), timeoutMs);
  }

  async expectShureServiceForConferenceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.shureServiceForConference), count, timeoutMs);
  }

  async scrollShureServiceForConferenceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.shureServiceForConference));
  }

  async doubleClickLinkToEnInSupportShurecloud(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportShurecloud));
  }

  async longPressLinkToEnInSupportShurecloud(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportShurecloud));
  }

  async expectLinkToEnInSupportShurecloudHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInSupportShurecloud), timeoutMs);
  }

  async expectLinkToEnInSupportShurecloudText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInSupportShurecloud), expected, timeoutMs);
  }

  async expectLinkToEnInSupportShurecloudContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInSupportShurecloud), substring, timeoutMs);
  }

  async expectLinkToEnInSupportShurecloudValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInSupportShurecloud), value, timeoutMs);
  }

  async expectLinkToEnInSupportShurecloudEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInSupportShurecloud), timeoutMs);
  }

  async expectLinkToEnInSupportShurecloudDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInSupportShurecloud), timeoutMs);
  }

  async expectLinkToEnInSupportShurecloudChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInSupportShurecloud), timeoutMs);
  }

  async expectLinkToEnInSupportShurecloudUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInSupportShurecloud), timeoutMs);
  }

  async expectLinkToEnInSupportShurecloudFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInSupportShurecloud), timeoutMs);
  }

  async expectLinkToEnInSupportShurecloudCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInSupportShurecloud), count, timeoutMs);
  }

  async scrollLinkToEnInSupportShurecloudIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportShurecloud));
  }

  async clickShureCloud(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.shureCloud));
  }

  async doubleClickShureCloud(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.shureCloud));
  }

  async longPressShureCloud(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.shureCloud));
  }

  async expectShureCloudHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.shureCloud), timeoutMs);
  }

  async expectShureCloudText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.shureCloud), expected, timeoutMs);
  }

  async expectShureCloudContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.shureCloud), substring, timeoutMs);
  }

  async expectShureCloudValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.shureCloud), value, timeoutMs);
  }

  async expectShureCloudEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.shureCloud), timeoutMs);
  }

  async expectShureCloudDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.shureCloud), timeoutMs);
  }

  async expectShureCloudChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.shureCloud), timeoutMs);
  }

  async expectShureCloudUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.shureCloud), timeoutMs);
  }

  async expectShureCloudFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.shureCloud), timeoutMs);
  }

  async expectShureCloudCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.shureCloud), count, timeoutMs);
  }

  async scrollShureCloudIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.shureCloud));
  }

  async doubleClickLinkToEnInSupportShurecloudLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportShurecloudLink));
  }

  async longPressLinkToEnInSupportShurecloudLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportShurecloudLink));
  }

  async expectLinkToEnInSupportShurecloudLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInSupportShurecloudLink), timeoutMs);
  }

  async expectLinkToEnInSupportShurecloudLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInSupportShurecloudLink), expected, timeoutMs);
  }

  async expectLinkToEnInSupportShurecloudLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInSupportShurecloudLink), substring, timeoutMs);
  }

  async expectLinkToEnInSupportShurecloudLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInSupportShurecloudLink), value, timeoutMs);
  }

  async expectLinkToEnInSupportShurecloudLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInSupportShurecloudLink), timeoutMs);
  }

  async expectLinkToEnInSupportShurecloudLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInSupportShurecloudLink), timeoutMs);
  }

  async expectLinkToEnInSupportShurecloudLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInSupportShurecloudLink), timeoutMs);
  }

  async expectLinkToEnInSupportShurecloudLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInSupportShurecloudLink), timeoutMs);
  }

  async expectLinkToEnInSupportShurecloudLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInSupportShurecloudLink), timeoutMs);
  }

  async expectLinkToEnInSupportShurecloudLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInSupportShurecloudLink), count, timeoutMs);
  }

  async scrollLinkToEnInSupportShurecloudLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportShurecloudLink));
  }

  async doubleClickLinkToEnInAboutUsSecurity(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurity));
  }

  async longPressLinkToEnInAboutUsSecurity(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurity));
  }

  async expectLinkToEnInAboutUsSecurityHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurity), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurity), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurity), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurity), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurity), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsSecurityIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurity));
  }

  async clickSecurity(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.security));
  }

  async doubleClickSecurity(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.security));
  }

  async longPressSecurity(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.security));
  }

  async expectSecurityHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.security), timeoutMs);
  }

  async expectSecurityText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.security), expected, timeoutMs);
  }

  async expectSecurityContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.security), substring, timeoutMs);
  }

  async expectSecurityValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.security), value, timeoutMs);
  }

  async expectSecurityEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.security), timeoutMs);
  }

  async expectSecurityDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.security), timeoutMs);
  }

  async expectSecurityChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.security), timeoutMs);
  }

  async expectSecurityUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.security), timeoutMs);
  }

  async expectSecurityFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.security), timeoutMs);
  }

  async expectSecurityCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.security), count, timeoutMs);
  }

  async scrollSecurityIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.security));
  }

  async doubleClickLinkToEnInAboutUsSecurityLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurityLink));
  }

  async longPressLinkToEnInAboutUsSecurityLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurityLink));
  }

  async expectLinkToEnInAboutUsSecurityLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurityLink), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurityLink), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurityLink), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurityLink), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurityLink), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurityLink), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurityLink), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurityLink), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurityLink), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurityLink), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsSecurityLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurityLink));
  }

  async doubleClickLinkToEnInSupport(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupport));
  }

  async longPressLinkToEnInSupport(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupport));
  }

  async expectLinkToEnInSupportHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInSupport), expected, timeoutMs);
  }

  async expectLinkToEnInSupportContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInSupport), substring, timeoutMs);
  }

  async expectLinkToEnInSupportValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInSupport), value, timeoutMs);
  }

  async expectLinkToEnInSupportEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInSupport), count, timeoutMs);
  }

  async scrollLinkToEnInSupportIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupport));
  }

  async clickCustomerSupport(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.customerSupport));
  }

  async doubleClickCustomerSupport(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.customerSupport));
  }

  async longPressCustomerSupport(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.customerSupport));
  }

  async expectCustomerSupportHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.customerSupport), timeoutMs);
  }

  async expectCustomerSupportText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.customerSupport), expected, timeoutMs);
  }

  async expectCustomerSupportContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.customerSupport), substring, timeoutMs);
  }

  async expectCustomerSupportValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.customerSupport), value, timeoutMs);
  }

  async expectCustomerSupportEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.customerSupport), timeoutMs);
  }

  async expectCustomerSupportDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.customerSupport), timeoutMs);
  }

  async expectCustomerSupportChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.customerSupport), timeoutMs);
  }

  async expectCustomerSupportUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.customerSupport), timeoutMs);
  }

  async expectCustomerSupportFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.customerSupport), timeoutMs);
  }

  async expectCustomerSupportCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.customerSupport), count, timeoutMs);
  }

  async scrollCustomerSupportIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.customerSupport));
  }

  async doubleClickLinkToEnInSupportLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportLink));
  }

  async longPressLinkToEnInSupportLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportLink));
  }

  async expectLinkToEnInSupportLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInSupportLink), timeoutMs);
  }

  async expectLinkToEnInSupportLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInSupportLink), expected, timeoutMs);
  }

  async expectLinkToEnInSupportLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInSupportLink), substring, timeoutMs);
  }

  async expectLinkToEnInSupportLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInSupportLink), value, timeoutMs);
  }

  async expectLinkToEnInSupportLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInSupportLink), timeoutMs);
  }

  async expectLinkToEnInSupportLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInSupportLink), timeoutMs);
  }

  async expectLinkToEnInSupportLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInSupportLink), timeoutMs);
  }

  async expectLinkToEnInSupportLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInSupportLink), timeoutMs);
  }

  async expectLinkToEnInSupportLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInSupportLink), timeoutMs);
  }

  async expectLinkToEnInSupportLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInSupportLink), count, timeoutMs);
  }

  async scrollLinkToEnInSupportLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportLink));
  }

  async clickResources(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.resources));
  }

  async doubleClickResources(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.resources));
  }

  async longPressResources(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.resources));
  }

  async expectResourcesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.resources), timeoutMs);
  }

  async expectResourcesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.resources), expected, timeoutMs);
  }

  async expectResourcesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.resources), substring, timeoutMs);
  }

  async expectResourcesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.resources), value, timeoutMs);
  }

  async expectResourcesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.resources), timeoutMs);
  }

  async expectResourcesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.resources), timeoutMs);
  }

  async expectResourcesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.resources), timeoutMs);
  }

  async expectResourcesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.resources), timeoutMs);
  }

  async expectResourcesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.resources), timeoutMs);
  }

  async expectResourcesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.resources), count, timeoutMs);
  }

  async scrollResourcesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.resources));
  }

  async longPressBlogs(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.blogs));
  }

  async expectBlogsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.blogs), timeoutMs);
  }

  async expectBlogsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.blogs), expected, timeoutMs);
  }

  async expectBlogsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.blogs), substring, timeoutMs);
  }

  async expectBlogsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.blogs), value, timeoutMs);
  }

  async expectBlogsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.blogs), timeoutMs);
  }

  async expectBlogsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.blogs), timeoutMs);
  }

  async expectBlogsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.blogs), timeoutMs);
  }

  async expectBlogsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.blogs), timeoutMs);
  }

  async expectBlogsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.blogs), timeoutMs);
  }

  async expectBlogsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.blogs), count, timeoutMs);
  }

  async scrollBlogsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.blogs));
  }

  async longPressWhitepapers(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.whitepapers));
  }

  async expectWhitepapersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.whitepapers), timeoutMs);
  }

  async expectWhitepapersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.whitepapers), expected, timeoutMs);
  }

  async expectWhitepapersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.whitepapers), substring, timeoutMs);
  }

  async expectWhitepapersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.whitepapers), value, timeoutMs);
  }

  async expectWhitepapersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.whitepapers), timeoutMs);
  }

  async expectWhitepapersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.whitepapers), timeoutMs);
  }

  async expectWhitepapersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.whitepapers), timeoutMs);
  }

  async expectWhitepapersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.whitepapers), timeoutMs);
  }

  async expectWhitepapersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.whitepapers), timeoutMs);
  }

  async expectWhitepapersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.whitepapers), count, timeoutMs);
  }

  async scrollWhitepapersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.whitepapers));
  }

  async longPressVideos(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.videos));
  }

  async expectVideosHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.videos), timeoutMs);
  }

  async expectVideosText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.videos), expected, timeoutMs);
  }

  async expectVideosContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.videos), substring, timeoutMs);
  }

  async expectVideosValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.videos), value, timeoutMs);
  }

  async expectVideosEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.videos), timeoutMs);
  }

  async expectVideosDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.videos), timeoutMs);
  }

  async expectVideosChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.videos), timeoutMs);
  }

  async expectVideosUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.videos), timeoutMs);
  }

  async expectVideosFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.videos), timeoutMs);
  }

  async expectVideosCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.videos), count, timeoutMs);
  }

  async scrollVideosIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.videos));
  }

  async doubleClickLinkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnership(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnership));
  }

  async longPressLinkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnership(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnership));
  }

  async expectLinkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnership), timeoutMs);
  }

  async expectLinkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnership), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnership), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnership), value, timeoutMs);
  }

  async expectLinkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnership), timeoutMs);
  }

  async expectLinkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnership), timeoutMs);
  }

  async expectLinkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnership), timeoutMs);
  }

  async expectLinkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnership), timeoutMs);
  }

  async expectLinkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnership), timeoutMs);
  }

  async expectLinkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnership), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnership));
  }

  async doubleClickImxbpkBSplitMediumRoom5Jpeg(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.imxbpkBSplitMediumRoom5Jpeg));
  }

  async longPressImxbpkBSplitMediumRoom5Jpeg(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.imxbpkBSplitMediumRoom5Jpeg));
  }

  async expectImxbpkBSplitMediumRoom5JpegHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.imxbpkBSplitMediumRoom5Jpeg), timeoutMs);
  }

  async expectImxbpkBSplitMediumRoom5JpegText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.imxbpkBSplitMediumRoom5Jpeg), expected, timeoutMs);
  }

  async expectImxbpkBSplitMediumRoom5JpegContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.imxbpkBSplitMediumRoom5Jpeg), substring, timeoutMs);
  }

  async expectImxbpkBSplitMediumRoom5JpegValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.imxbpkBSplitMediumRoom5Jpeg), value, timeoutMs);
  }

  async expectImxbpkBSplitMediumRoom5JpegEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.imxbpkBSplitMediumRoom5Jpeg), timeoutMs);
  }

  async expectImxbpkBSplitMediumRoom5JpegDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.imxbpkBSplitMediumRoom5Jpeg), timeoutMs);
  }

  async expectImxbpkBSplitMediumRoom5JpegChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.imxbpkBSplitMediumRoom5Jpeg), timeoutMs);
  }

  async expectImxbpkBSplitMediumRoom5JpegUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.imxbpkBSplitMediumRoom5Jpeg), timeoutMs);
  }

  async expectImxbpkBSplitMediumRoom5JpegFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.imxbpkBSplitMediumRoom5Jpeg), timeoutMs);
  }

  async expectImxbpkBSplitMediumRoom5JpegCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.imxbpkBSplitMediumRoom5Jpeg), count, timeoutMs);
  }

  async scrollImxbpkBSplitMediumRoom5JpegIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.imxbpkBSplitMediumRoom5Jpeg));
  }

  async clickMeetingRoomAvDelivering(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.meetingRoomAvDelivering));
  }

  async doubleClickMeetingRoomAvDelivering(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.meetingRoomAvDelivering));
  }

  async longPressMeetingRoomAvDelivering(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.meetingRoomAvDelivering));
  }

  async expectMeetingRoomAvDeliveringHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.meetingRoomAvDelivering), timeoutMs);
  }

  async expectMeetingRoomAvDeliveringText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.meetingRoomAvDelivering), expected, timeoutMs);
  }

  async expectMeetingRoomAvDeliveringContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.meetingRoomAvDelivering), substring, timeoutMs);
  }

  async expectMeetingRoomAvDeliveringValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.meetingRoomAvDelivering), value, timeoutMs);
  }

  async expectMeetingRoomAvDeliveringEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.meetingRoomAvDelivering), timeoutMs);
  }

  async expectMeetingRoomAvDeliveringDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.meetingRoomAvDelivering), timeoutMs);
  }

  async expectMeetingRoomAvDeliveringChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.meetingRoomAvDelivering), timeoutMs);
  }

  async expectMeetingRoomAvDeliveringUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.meetingRoomAvDelivering), timeoutMs);
  }

  async expectMeetingRoomAvDeliveringFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.meetingRoomAvDelivering), timeoutMs);
  }

  async expectMeetingRoomAvDeliveringCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.meetingRoomAvDelivering), count, timeoutMs);
  }

  async scrollMeetingRoomAvDeliveringIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.meetingRoomAvDelivering));
  }

  async doubleClickLinkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipLink));
  }

  async longPressLinkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipLink));
  }

  async expectLinkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipLink), timeoutMs);
  }

  async expectLinkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipLink), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipLink), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipLink), value, timeoutMs);
  }

  async expectLinkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipLink), timeoutMs);
  }

  async expectLinkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipLink), timeoutMs);
  }

  async expectLinkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipLink), timeoutMs);
  }

  async expectLinkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipLink), timeoutMs);
  }

  async expectLinkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipLink), timeoutMs);
  }

  async expectLinkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipLink), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomAvLowerTotalCostOfOwnershipLink));
  }

  async doubleClickLinkToEnInInsightsIdcInsightAiOutcomesDataCapturedRoomIdcInsightAiOutcomesAreO(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsIdcInsightAiOutcomesDataCapturedRoomIdcInsightAiOutcomesAreO));
  }

  async longPressLinkToEnInInsightsIdcInsightAiOutcomesDataCapturedRoomIdcInsightAiOutcomesAreO(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsIdcInsightAiOutcomesDataCapturedRoomIdcInsightAiOutcomesAreO));
  }

  async expectLinkToEnInInsightsIdcInsightAiOutcomesDataCapturedRoomIdcInsightAiOutcomesAreOHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsIdcInsightAiOutcomesDataCapturedRoomIdcInsightAiOutcomesAreO), timeoutMs);
  }

  async expectLinkToEnInInsightsIdcInsightAiOutcomesDataCapturedRoomIdcInsightAiOutcomesAreOText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsIdcInsightAiOutcomesDataCapturedRoomIdcInsightAiOutcomesAreO), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsIdcInsightAiOutcomesDataCapturedRoomIdcInsightAiOutcomesAreOContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsIdcInsightAiOutcomesDataCapturedRoomIdcInsightAiOutcomesAreO), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsIdcInsightAiOutcomesDataCapturedRoomIdcInsightAiOutcomesAreOValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsIdcInsightAiOutcomesDataCapturedRoomIdcInsightAiOutcomesAreO), value, timeoutMs);
  }

  async expectLinkToEnInInsightsIdcInsightAiOutcomesDataCapturedRoomIdcInsightAiOutcomesAreOEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsIdcInsightAiOutcomesDataCapturedRoomIdcInsightAiOutcomesAreO), timeoutMs);
  }

  async expectLinkToEnInInsightsIdcInsightAiOutcomesDataCapturedRoomIdcInsightAiOutcomesAreODisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsIdcInsightAiOutcomesDataCapturedRoomIdcInsightAiOutcomesAreO), timeoutMs);
  }

  async expectLinkToEnInInsightsIdcInsightAiOutcomesDataCapturedRoomIdcInsightAiOutcomesAreOChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsIdcInsightAiOutcomesDataCapturedRoomIdcInsightAiOutcomesAreO), timeoutMs);
  }

  async expectLinkToEnInInsightsIdcInsightAiOutcomesDataCapturedRoomIdcInsightAiOutcomesAreOUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsIdcInsightAiOutcomesDataCapturedRoomIdcInsightAiOutcomesAreO), timeoutMs);
  }

  async expectLinkToEnInInsightsIdcInsightAiOutcomesDataCapturedRoomIdcInsightAiOutcomesAreOFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsIdcInsightAiOutcomesDataCapturedRoomIdcInsightAiOutcomesAreO), timeoutMs);
  }

  async expectLinkToEnInInsightsIdcInsightAiOutcomesDataCapturedRoomIdcInsightAiOutcomesAreOCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsIdcInsightAiOutcomesDataCapturedRoomIdcInsightAiOutcomesAreO), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsIdcInsightAiOutcomesDataCapturedRoomIdcInsightAiOutcomesAreOIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsIdcInsightAiOutcomesDataCapturedRoomIdcInsightAiOutcomesAreO));
  }

  async doubleClickImxbpkWBlueMediumRoom1Webp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.imxbpkWBlueMediumRoom1Webp));
  }

  async longPressImxbpkWBlueMediumRoom1Webp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.imxbpkWBlueMediumRoom1Webp));
  }

  async expectImxbpkWBlueMediumRoom1WebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.imxbpkWBlueMediumRoom1Webp), timeoutMs);
  }

  async expectImxbpkWBlueMediumRoom1WebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.imxbpkWBlueMediumRoom1Webp), expected, timeoutMs);
  }

  async expectImxbpkWBlueMediumRoom1WebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.imxbpkWBlueMediumRoom1Webp), substring, timeoutMs);
  }

  async expectImxbpkWBlueMediumRoom1WebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.imxbpkWBlueMediumRoom1Webp), value, timeoutMs);
  }

  async expectImxbpkWBlueMediumRoom1WebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.imxbpkWBlueMediumRoom1Webp), timeoutMs);
  }

  async expectImxbpkWBlueMediumRoom1WebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.imxbpkWBlueMediumRoom1Webp), timeoutMs);
  }

  async expectImxbpkWBlueMediumRoom1WebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.imxbpkWBlueMediumRoom1Webp), timeoutMs);
  }

  async expectImxbpkWBlueMediumRoom1WebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.imxbpkWBlueMediumRoom1Webp), timeoutMs);
  }

  async expectImxbpkWBlueMediumRoom1WebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.imxbpkWBlueMediumRoom1Webp), timeoutMs);
  }

  async expectImxbpkWBlueMediumRoom1WebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.imxbpkWBlueMediumRoom1Webp), count, timeoutMs);
  }

  async scrollImxbpkWBlueMediumRoom1WebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.imxbpkWBlueMediumRoom1Webp));
  }

  async clickIdcInsightAiOutcomes(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.idcInsightAiOutcomes));
  }

  async doubleClickIdcInsightAiOutcomes(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.idcInsightAiOutcomes));
  }

  async longPressIdcInsightAiOutcomes(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.idcInsightAiOutcomes));
  }

  async expectIdcInsightAiOutcomesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.idcInsightAiOutcomes), timeoutMs);
  }

  async expectIdcInsightAiOutcomesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.idcInsightAiOutcomes), expected, timeoutMs);
  }

  async expectIdcInsightAiOutcomesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.idcInsightAiOutcomes), substring, timeoutMs);
  }

  async expectIdcInsightAiOutcomesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.idcInsightAiOutcomes), value, timeoutMs);
  }

  async expectIdcInsightAiOutcomesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.idcInsightAiOutcomes), timeoutMs);
  }

  async expectIdcInsightAiOutcomesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.idcInsightAiOutcomes), timeoutMs);
  }

  async expectIdcInsightAiOutcomesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.idcInsightAiOutcomes), timeoutMs);
  }

  async expectIdcInsightAiOutcomesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.idcInsightAiOutcomes), timeoutMs);
  }

  async expectIdcInsightAiOutcomesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.idcInsightAiOutcomes), timeoutMs);
  }

  async expectIdcInsightAiOutcomesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.idcInsightAiOutcomes), count, timeoutMs);
  }

  async scrollIdcInsightAiOutcomesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.idcInsightAiOutcomes));
  }

  async doubleClickLinkToEnInInsightsNewPassiveVsActiveLoudspeakerPassiveOrActiveChoosingA(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsNewPassiveVsActiveLoudspeakerPassiveOrActiveChoosingA));
  }

  async longPressLinkToEnInInsightsNewPassiveVsActiveLoudspeakerPassiveOrActiveChoosingA(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsNewPassiveVsActiveLoudspeakerPassiveOrActiveChoosingA));
  }

  async expectLinkToEnInInsightsNewPassiveVsActiveLoudspeakerPassiveOrActiveChoosingAHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsNewPassiveVsActiveLoudspeakerPassiveOrActiveChoosingA), timeoutMs);
  }

  async expectLinkToEnInInsightsNewPassiveVsActiveLoudspeakerPassiveOrActiveChoosingAText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsNewPassiveVsActiveLoudspeakerPassiveOrActiveChoosingA), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsNewPassiveVsActiveLoudspeakerPassiveOrActiveChoosingAContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsNewPassiveVsActiveLoudspeakerPassiveOrActiveChoosingA), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsNewPassiveVsActiveLoudspeakerPassiveOrActiveChoosingAValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsNewPassiveVsActiveLoudspeakerPassiveOrActiveChoosingA), value, timeoutMs);
  }

  async expectLinkToEnInInsightsNewPassiveVsActiveLoudspeakerPassiveOrActiveChoosingAEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsNewPassiveVsActiveLoudspeakerPassiveOrActiveChoosingA), timeoutMs);
  }

  async expectLinkToEnInInsightsNewPassiveVsActiveLoudspeakerPassiveOrActiveChoosingADisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsNewPassiveVsActiveLoudspeakerPassiveOrActiveChoosingA), timeoutMs);
  }

  async expectLinkToEnInInsightsNewPassiveVsActiveLoudspeakerPassiveOrActiveChoosingAChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsNewPassiveVsActiveLoudspeakerPassiveOrActiveChoosingA), timeoutMs);
  }

  async expectLinkToEnInInsightsNewPassiveVsActiveLoudspeakerPassiveOrActiveChoosingAUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsNewPassiveVsActiveLoudspeakerPassiveOrActiveChoosingA), timeoutMs);
  }

  async expectLinkToEnInInsightsNewPassiveVsActiveLoudspeakerPassiveOrActiveChoosingAFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsNewPassiveVsActiveLoudspeakerPassiveOrActiveChoosingA), timeoutMs);
  }

  async expectLinkToEnInInsightsNewPassiveVsActiveLoudspeakerPassiveOrActiveChoosingACount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsNewPassiveVsActiveLoudspeakerPassiveOrActiveChoosingA), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsNewPassiveVsActiveLoudspeakerPassiveOrActiveChoosingAIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsNewPassiveVsActiveLoudspeakerPassiveOrActiveChoosingA));
  }

  async doubleClickTrainingUShapeIMXF5MXA920MXW2XMxp6LogitechWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.trainingUShapeIMXF5MXA920MXW2XMxp6LogitechWebp));
  }

  async longPressTrainingUShapeIMXF5MXA920MXW2XMxp6LogitechWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.trainingUShapeIMXF5MXA920MXW2XMxp6LogitechWebp));
  }

  async expectTrainingUShapeIMXF5MXA920MXW2XMxp6LogitechWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.trainingUShapeIMXF5MXA920MXW2XMxp6LogitechWebp), timeoutMs);
  }

  async expectTrainingUShapeIMXF5MXA920MXW2XMxp6LogitechWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.trainingUShapeIMXF5MXA920MXW2XMxp6LogitechWebp), expected, timeoutMs);
  }

  async expectTrainingUShapeIMXF5MXA920MXW2XMxp6LogitechWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.trainingUShapeIMXF5MXA920MXW2XMxp6LogitechWebp), substring, timeoutMs);
  }

  async expectTrainingUShapeIMXF5MXA920MXW2XMxp6LogitechWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.trainingUShapeIMXF5MXA920MXW2XMxp6LogitechWebp), value, timeoutMs);
  }

  async expectTrainingUShapeIMXF5MXA920MXW2XMxp6LogitechWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.trainingUShapeIMXF5MXA920MXW2XMxp6LogitechWebp), timeoutMs);
  }

  async expectTrainingUShapeIMXF5MXA920MXW2XMxp6LogitechWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.trainingUShapeIMXF5MXA920MXW2XMxp6LogitechWebp), timeoutMs);
  }

  async expectTrainingUShapeIMXF5MXA920MXW2XMxp6LogitechWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.trainingUShapeIMXF5MXA920MXW2XMxp6LogitechWebp), timeoutMs);
  }

  async expectTrainingUShapeIMXF5MXA920MXW2XMxp6LogitechWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.trainingUShapeIMXF5MXA920MXW2XMxp6LogitechWebp), timeoutMs);
  }

  async expectTrainingUShapeIMXF5MXA920MXW2XMxp6LogitechWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.trainingUShapeIMXF5MXA920MXW2XMxp6LogitechWebp), timeoutMs);
  }

  async expectTrainingUShapeIMXF5MXA920MXW2XMxp6LogitechWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.trainingUShapeIMXF5MXA920MXW2XMxp6LogitechWebp), count, timeoutMs);
  }

  async scrollTrainingUShapeIMXF5MXA920MXW2XMxp6LogitechWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.trainingUShapeIMXF5MXA920MXW2XMxp6LogitechWebp));
  }

  async clickPassiveOrActive(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.passiveOrActive));
  }

  async doubleClickPassiveOrActive(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.passiveOrActive));
  }

  async longPressPassiveOrActive(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.passiveOrActive));
  }

  async expectPassiveOrActiveHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.passiveOrActive), timeoutMs);
  }

  async expectPassiveOrActiveText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.passiveOrActive), expected, timeoutMs);
  }

  async expectPassiveOrActiveContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.passiveOrActive), substring, timeoutMs);
  }

  async expectPassiveOrActiveValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.passiveOrActive), value, timeoutMs);
  }

  async expectPassiveOrActiveEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.passiveOrActive), timeoutMs);
  }

  async expectPassiveOrActiveDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.passiveOrActive), timeoutMs);
  }

  async expectPassiveOrActiveChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.passiveOrActive), timeoutMs);
  }

  async expectPassiveOrActiveUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.passiveOrActive), timeoutMs);
  }

  async expectPassiveOrActiveFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.passiveOrActive), timeoutMs);
  }

  async expectPassiveOrActiveCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.passiveOrActive), count, timeoutMs);
  }

  async scrollPassiveOrActiveIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.passiveOrActive));
  }

  async doubleClickLinkToEnInInsightsEvaluateTotalValueVideoBarDeploymentHowToEvaluateTheTotalValu(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEvaluateTotalValueVideoBarDeploymentHowToEvaluateTheTotalValu));
  }

  async longPressLinkToEnInInsightsEvaluateTotalValueVideoBarDeploymentHowToEvaluateTheTotalValu(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEvaluateTotalValueVideoBarDeploymentHowToEvaluateTheTotalValu));
  }

  async expectLinkToEnInInsightsEvaluateTotalValueVideoBarDeploymentHowToEvaluateTheTotalValuHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEvaluateTotalValueVideoBarDeploymentHowToEvaluateTheTotalValu), timeoutMs);
  }

  async expectLinkToEnInInsightsEvaluateTotalValueVideoBarDeploymentHowToEvaluateTheTotalValuText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEvaluateTotalValueVideoBarDeploymentHowToEvaluateTheTotalValu), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsEvaluateTotalValueVideoBarDeploymentHowToEvaluateTheTotalValuContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEvaluateTotalValueVideoBarDeploymentHowToEvaluateTheTotalValu), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsEvaluateTotalValueVideoBarDeploymentHowToEvaluateTheTotalValuValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEvaluateTotalValueVideoBarDeploymentHowToEvaluateTheTotalValu), value, timeoutMs);
  }

  async expectLinkToEnInInsightsEvaluateTotalValueVideoBarDeploymentHowToEvaluateTheTotalValuEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEvaluateTotalValueVideoBarDeploymentHowToEvaluateTheTotalValu), timeoutMs);
  }

  async expectLinkToEnInInsightsEvaluateTotalValueVideoBarDeploymentHowToEvaluateTheTotalValuDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEvaluateTotalValueVideoBarDeploymentHowToEvaluateTheTotalValu), timeoutMs);
  }

  async expectLinkToEnInInsightsEvaluateTotalValueVideoBarDeploymentHowToEvaluateTheTotalValuChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEvaluateTotalValueVideoBarDeploymentHowToEvaluateTheTotalValu), timeoutMs);
  }

  async expectLinkToEnInInsightsEvaluateTotalValueVideoBarDeploymentHowToEvaluateTheTotalValuUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEvaluateTotalValueVideoBarDeploymentHowToEvaluateTheTotalValu), timeoutMs);
  }

  async expectLinkToEnInInsightsEvaluateTotalValueVideoBarDeploymentHowToEvaluateTheTotalValuFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEvaluateTotalValueVideoBarDeploymentHowToEvaluateTheTotalValu), timeoutMs);
  }

  async expectLinkToEnInInsightsEvaluateTotalValueVideoBarDeploymentHowToEvaluateTheTotalValuCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEvaluateTotalValueVideoBarDeploymentHowToEvaluateTheTotalValu), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsEvaluateTotalValueVideoBarDeploymentHowToEvaluateTheTotalValuIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsEvaluateTotalValueVideoBarDeploymentHowToEvaluateTheTotalValu));
  }

  async doubleClickMeetingLargeIMXRK70Jpeg(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.meetingLargeIMXRK70Jpeg));
  }

  async longPressMeetingLargeIMXRK70Jpeg(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.meetingLargeIMXRK70Jpeg));
  }

  async expectMeetingLargeIMXRK70JpegHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.meetingLargeIMXRK70Jpeg), timeoutMs);
  }

  async expectMeetingLargeIMXRK70JpegText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.meetingLargeIMXRK70Jpeg), expected, timeoutMs);
  }

  async expectMeetingLargeIMXRK70JpegContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.meetingLargeIMXRK70Jpeg), substring, timeoutMs);
  }

  async expectMeetingLargeIMXRK70JpegValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.meetingLargeIMXRK70Jpeg), value, timeoutMs);
  }

  async expectMeetingLargeIMXRK70JpegEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.meetingLargeIMXRK70Jpeg), timeoutMs);
  }

  async expectMeetingLargeIMXRK70JpegDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.meetingLargeIMXRK70Jpeg), timeoutMs);
  }

  async expectMeetingLargeIMXRK70JpegChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.meetingLargeIMXRK70Jpeg), timeoutMs);
  }

  async expectMeetingLargeIMXRK70JpegUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.meetingLargeIMXRK70Jpeg), timeoutMs);
  }

  async expectMeetingLargeIMXRK70JpegFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.meetingLargeIMXRK70Jpeg), timeoutMs);
  }

  async expectMeetingLargeIMXRK70JpegCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.meetingLargeIMXRK70Jpeg), count, timeoutMs);
  }

  async scrollMeetingLargeIMXRK70JpegIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.meetingLargeIMXRK70Jpeg));
  }

  async clickHowToEvaluateThe(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.howToEvaluateThe));
  }

  async doubleClickHowToEvaluateThe(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.howToEvaluateThe));
  }

  async longPressHowToEvaluateThe(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.howToEvaluateThe));
  }

  async expectHowToEvaluateTheHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.howToEvaluateThe), timeoutMs);
  }

  async expectHowToEvaluateTheText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.howToEvaluateThe), expected, timeoutMs);
  }

  async expectHowToEvaluateTheContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.howToEvaluateThe), substring, timeoutMs);
  }

  async expectHowToEvaluateTheValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.howToEvaluateThe), value, timeoutMs);
  }

  async expectHowToEvaluateTheEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.howToEvaluateThe), timeoutMs);
  }

  async expectHowToEvaluateTheDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.howToEvaluateThe), timeoutMs);
  }

  async expectHowToEvaluateTheChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.howToEvaluateThe), timeoutMs);
  }

  async expectHowToEvaluateTheUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.howToEvaluateThe), timeoutMs);
  }

  async expectHowToEvaluateTheFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.howToEvaluateThe), timeoutMs);
  }

  async expectHowToEvaluateTheCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.howToEvaluateThe), count, timeoutMs);
  }

  async scrollHowToEvaluateTheIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.howToEvaluateThe));
  }

  async doubleClickLinkToEnInInsightsFrostSullivanShureIntellimixRoomKitReviewWhatFrostSullivanFoundWh(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsFrostSullivanShureIntellimixRoomKitReviewWhatFrostSullivanFoundWh));
  }

  async longPressLinkToEnInInsightsFrostSullivanShureIntellimixRoomKitReviewWhatFrostSullivanFoundWh(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsFrostSullivanShureIntellimixRoomKitReviewWhatFrostSullivanFoundWh));
  }

  async expectLinkToEnInInsightsFrostSullivanShureIntellimixRoomKitReviewWhatFrostSullivanFoundWhHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsFrostSullivanShureIntellimixRoomKitReviewWhatFrostSullivanFoundWh), timeoutMs);
  }

  async expectLinkToEnInInsightsFrostSullivanShureIntellimixRoomKitReviewWhatFrostSullivanFoundWhText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsFrostSullivanShureIntellimixRoomKitReviewWhatFrostSullivanFoundWh), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsFrostSullivanShureIntellimixRoomKitReviewWhatFrostSullivanFoundWhContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsFrostSullivanShureIntellimixRoomKitReviewWhatFrostSullivanFoundWh), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsFrostSullivanShureIntellimixRoomKitReviewWhatFrostSullivanFoundWhValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsFrostSullivanShureIntellimixRoomKitReviewWhatFrostSullivanFoundWh), value, timeoutMs);
  }

  async expectLinkToEnInInsightsFrostSullivanShureIntellimixRoomKitReviewWhatFrostSullivanFoundWhEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsFrostSullivanShureIntellimixRoomKitReviewWhatFrostSullivanFoundWh), timeoutMs);
  }

  async expectLinkToEnInInsightsFrostSullivanShureIntellimixRoomKitReviewWhatFrostSullivanFoundWhDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsFrostSullivanShureIntellimixRoomKitReviewWhatFrostSullivanFoundWh), timeoutMs);
  }

  async expectLinkToEnInInsightsFrostSullivanShureIntellimixRoomKitReviewWhatFrostSullivanFoundWhChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsFrostSullivanShureIntellimixRoomKitReviewWhatFrostSullivanFoundWh), timeoutMs);
  }

  async expectLinkToEnInInsightsFrostSullivanShureIntellimixRoomKitReviewWhatFrostSullivanFoundWhUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsFrostSullivanShureIntellimixRoomKitReviewWhatFrostSullivanFoundWh), timeoutMs);
  }

  async expectLinkToEnInInsightsFrostSullivanShureIntellimixRoomKitReviewWhatFrostSullivanFoundWhFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsFrostSullivanShureIntellimixRoomKitReviewWhatFrostSullivanFoundWh), timeoutMs);
  }

  async expectLinkToEnInInsightsFrostSullivanShureIntellimixRoomKitReviewWhatFrostSullivanFoundWhCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsFrostSullivanShureIntellimixRoomKitReviewWhatFrostSullivanFoundWh), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsFrostSullivanShureIntellimixRoomKitReviewWhatFrostSullivanFoundWhIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsFrostSullivanShureIntellimixRoomKitReviewWhatFrostSullivanFoundWh));
  }

  async doubleClickFrostAndSullivanRoomkitsNoQuotePurpleRead1280x720Jpeg(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.frostAndSullivanRoomkitsNoQuotePurpleRead1280x720Jpeg));
  }

  async longPressFrostAndSullivanRoomkitsNoQuotePurpleRead1280x720Jpeg(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.frostAndSullivanRoomkitsNoQuotePurpleRead1280x720Jpeg));
  }

  async expectFrostAndSullivanRoomkitsNoQuotePurpleRead1280x720JpegHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.frostAndSullivanRoomkitsNoQuotePurpleRead1280x720Jpeg), timeoutMs);
  }

  async expectFrostAndSullivanRoomkitsNoQuotePurpleRead1280x720JpegText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.frostAndSullivanRoomkitsNoQuotePurpleRead1280x720Jpeg), expected, timeoutMs);
  }

  async expectFrostAndSullivanRoomkitsNoQuotePurpleRead1280x720JpegContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.frostAndSullivanRoomkitsNoQuotePurpleRead1280x720Jpeg), substring, timeoutMs);
  }

  async expectFrostAndSullivanRoomkitsNoQuotePurpleRead1280x720JpegValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.frostAndSullivanRoomkitsNoQuotePurpleRead1280x720Jpeg), value, timeoutMs);
  }

  async expectFrostAndSullivanRoomkitsNoQuotePurpleRead1280x720JpegEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.frostAndSullivanRoomkitsNoQuotePurpleRead1280x720Jpeg), timeoutMs);
  }

  async expectFrostAndSullivanRoomkitsNoQuotePurpleRead1280x720JpegDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.frostAndSullivanRoomkitsNoQuotePurpleRead1280x720Jpeg), timeoutMs);
  }

  async expectFrostAndSullivanRoomkitsNoQuotePurpleRead1280x720JpegChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.frostAndSullivanRoomkitsNoQuotePurpleRead1280x720Jpeg), timeoutMs);
  }

  async expectFrostAndSullivanRoomkitsNoQuotePurpleRead1280x720JpegUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.frostAndSullivanRoomkitsNoQuotePurpleRead1280x720Jpeg), timeoutMs);
  }

  async expectFrostAndSullivanRoomkitsNoQuotePurpleRead1280x720JpegFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.frostAndSullivanRoomkitsNoQuotePurpleRead1280x720Jpeg), timeoutMs);
  }

  async expectFrostAndSullivanRoomkitsNoQuotePurpleRead1280x720JpegCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.frostAndSullivanRoomkitsNoQuotePurpleRead1280x720Jpeg), count, timeoutMs);
  }

  async scrollFrostAndSullivanRoomkitsNoQuotePurpleRead1280x720JpegIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.frostAndSullivanRoomkitsNoQuotePurpleRead1280x720Jpeg));
  }

  async clickWhatFrostSullivan(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.whatFrostSullivan));
  }

  async doubleClickWhatFrostSullivan(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.whatFrostSullivan));
  }

  async longPressWhatFrostSullivan(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.whatFrostSullivan));
  }

  async expectWhatFrostSullivanHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.whatFrostSullivan), timeoutMs);
  }

  async expectWhatFrostSullivanText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.whatFrostSullivan), expected, timeoutMs);
  }

  async expectWhatFrostSullivanContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.whatFrostSullivan), substring, timeoutMs);
  }

  async expectWhatFrostSullivanValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.whatFrostSullivan), value, timeoutMs);
  }

  async expectWhatFrostSullivanEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.whatFrostSullivan), timeoutMs);
  }

  async expectWhatFrostSullivanDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.whatFrostSullivan), timeoutMs);
  }

  async expectWhatFrostSullivanChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.whatFrostSullivan), timeoutMs);
  }

  async expectWhatFrostSullivanUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.whatFrostSullivan), timeoutMs);
  }

  async expectWhatFrostSullivanFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.whatFrostSullivan), timeoutMs);
  }

  async expectWhatFrostSullivanCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.whatFrostSullivan), count, timeoutMs);
  }

  async scrollWhatFrostSullivanIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.whatFrostSullivan));
  }

  async doubleClickLinkToEnInInsightsVoiceLiftTakesCommunicationToANewLevelFromHardToHearToCrystalC(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsVoiceLiftTakesCommunicationToANewLevelFromHardToHearToCrystalC));
  }

  async longPressLinkToEnInInsightsVoiceLiftTakesCommunicationToANewLevelFromHardToHearToCrystalC(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsVoiceLiftTakesCommunicationToANewLevelFromHardToHearToCrystalC));
  }

  async expectLinkToEnInInsightsVoiceLiftTakesCommunicationToANewLevelFromHardToHearToCrystalCHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsVoiceLiftTakesCommunicationToANewLevelFromHardToHearToCrystalC), timeoutMs);
  }

  async expectLinkToEnInInsightsVoiceLiftTakesCommunicationToANewLevelFromHardToHearToCrystalCText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsVoiceLiftTakesCommunicationToANewLevelFromHardToHearToCrystalC), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsVoiceLiftTakesCommunicationToANewLevelFromHardToHearToCrystalCContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsVoiceLiftTakesCommunicationToANewLevelFromHardToHearToCrystalC), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsVoiceLiftTakesCommunicationToANewLevelFromHardToHearToCrystalCValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsVoiceLiftTakesCommunicationToANewLevelFromHardToHearToCrystalC), value, timeoutMs);
  }

  async expectLinkToEnInInsightsVoiceLiftTakesCommunicationToANewLevelFromHardToHearToCrystalCEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsVoiceLiftTakesCommunicationToANewLevelFromHardToHearToCrystalC), timeoutMs);
  }

  async expectLinkToEnInInsightsVoiceLiftTakesCommunicationToANewLevelFromHardToHearToCrystalCDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsVoiceLiftTakesCommunicationToANewLevelFromHardToHearToCrystalC), timeoutMs);
  }

  async expectLinkToEnInInsightsVoiceLiftTakesCommunicationToANewLevelFromHardToHearToCrystalCChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsVoiceLiftTakesCommunicationToANewLevelFromHardToHearToCrystalC), timeoutMs);
  }

  async expectLinkToEnInInsightsVoiceLiftTakesCommunicationToANewLevelFromHardToHearToCrystalCUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsVoiceLiftTakesCommunicationToANewLevelFromHardToHearToCrystalC), timeoutMs);
  }

  async expectLinkToEnInInsightsVoiceLiftTakesCommunicationToANewLevelFromHardToHearToCrystalCFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsVoiceLiftTakesCommunicationToANewLevelFromHardToHearToCrystalC), timeoutMs);
  }

  async expectLinkToEnInInsightsVoiceLiftTakesCommunicationToANewLevelFromHardToHearToCrystalCCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsVoiceLiftTakesCommunicationToANewLevelFromHardToHearToCrystalC), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsVoiceLiftTakesCommunicationToANewLevelFromHardToHearToCrystalCIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsVoiceLiftTakesCommunicationToANewLevelFromHardToHearToCrystalC));
  }

  async doubleClickHkuMXA910VoiceLift4CaseStudyWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.hkuMXA910VoiceLift4CaseStudyWebp));
  }

  async longPressHkuMXA910VoiceLift4CaseStudyWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.hkuMXA910VoiceLift4CaseStudyWebp));
  }

  async expectHkuMXA910VoiceLift4CaseStudyWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.hkuMXA910VoiceLift4CaseStudyWebp), timeoutMs);
  }

  async expectHkuMXA910VoiceLift4CaseStudyWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.hkuMXA910VoiceLift4CaseStudyWebp), expected, timeoutMs);
  }

  async expectHkuMXA910VoiceLift4CaseStudyWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.hkuMXA910VoiceLift4CaseStudyWebp), substring, timeoutMs);
  }

  async expectHkuMXA910VoiceLift4CaseStudyWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.hkuMXA910VoiceLift4CaseStudyWebp), value, timeoutMs);
  }

  async expectHkuMXA910VoiceLift4CaseStudyWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.hkuMXA910VoiceLift4CaseStudyWebp), timeoutMs);
  }

  async expectHkuMXA910VoiceLift4CaseStudyWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.hkuMXA910VoiceLift4CaseStudyWebp), timeoutMs);
  }

  async expectHkuMXA910VoiceLift4CaseStudyWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.hkuMXA910VoiceLift4CaseStudyWebp), timeoutMs);
  }

  async expectHkuMXA910VoiceLift4CaseStudyWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.hkuMXA910VoiceLift4CaseStudyWebp), timeoutMs);
  }

  async expectHkuMXA910VoiceLift4CaseStudyWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.hkuMXA910VoiceLift4CaseStudyWebp), timeoutMs);
  }

  async expectHkuMXA910VoiceLift4CaseStudyWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.hkuMXA910VoiceLift4CaseStudyWebp), count, timeoutMs);
  }

  async scrollHkuMXA910VoiceLift4CaseStudyWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.hkuMXA910VoiceLift4CaseStudyWebp));
  }

  async clickFromHardToHear(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.fromHardToHear));
  }

  async doubleClickFromHardToHear(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.fromHardToHear));
  }

  async longPressFromHardToHear(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.fromHardToHear));
  }

  async expectFromHardToHearHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.fromHardToHear), timeoutMs);
  }

  async expectFromHardToHearText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.fromHardToHear), expected, timeoutMs);
  }

  async expectFromHardToHearContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.fromHardToHear), substring, timeoutMs);
  }

  async expectFromHardToHearValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.fromHardToHear), value, timeoutMs);
  }

  async expectFromHardToHearEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.fromHardToHear), timeoutMs);
  }

  async expectFromHardToHearDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.fromHardToHear), timeoutMs);
  }

  async expectFromHardToHearChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.fromHardToHear), timeoutMs);
  }

  async expectFromHardToHearUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.fromHardToHear), timeoutMs);
  }

  async expectFromHardToHearFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.fromHardToHear), timeoutMs);
  }

  async expectFromHardToHearCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.fromHardToHear), count, timeoutMs);
  }

  async scrollFromHardToHearIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.fromHardToHear));
  }

  async doubleClickLinkToEnInInsightsChooseConferencingTechnologyHybridMeetingsHowToChooseConferencingTec(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsChooseConferencingTechnologyHybridMeetingsHowToChooseConferencingTec));
  }

  async longPressLinkToEnInInsightsChooseConferencingTechnologyHybridMeetingsHowToChooseConferencingTec(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsChooseConferencingTechnologyHybridMeetingsHowToChooseConferencingTec));
  }

  async expectLinkToEnInInsightsChooseConferencingTechnologyHybridMeetingsHowToChooseConferencingTecHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsChooseConferencingTechnologyHybridMeetingsHowToChooseConferencingTec), timeoutMs);
  }

  async expectLinkToEnInInsightsChooseConferencingTechnologyHybridMeetingsHowToChooseConferencingTecText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsChooseConferencingTechnologyHybridMeetingsHowToChooseConferencingTec), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsChooseConferencingTechnologyHybridMeetingsHowToChooseConferencingTecContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsChooseConferencingTechnologyHybridMeetingsHowToChooseConferencingTec), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsChooseConferencingTechnologyHybridMeetingsHowToChooseConferencingTecValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsChooseConferencingTechnologyHybridMeetingsHowToChooseConferencingTec), value, timeoutMs);
  }

  async expectLinkToEnInInsightsChooseConferencingTechnologyHybridMeetingsHowToChooseConferencingTecEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsChooseConferencingTechnologyHybridMeetingsHowToChooseConferencingTec), timeoutMs);
  }

  async expectLinkToEnInInsightsChooseConferencingTechnologyHybridMeetingsHowToChooseConferencingTecDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsChooseConferencingTechnologyHybridMeetingsHowToChooseConferencingTec), timeoutMs);
  }

  async expectLinkToEnInInsightsChooseConferencingTechnologyHybridMeetingsHowToChooseConferencingTecChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsChooseConferencingTechnologyHybridMeetingsHowToChooseConferencingTec), timeoutMs);
  }

  async expectLinkToEnInInsightsChooseConferencingTechnologyHybridMeetingsHowToChooseConferencingTecUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsChooseConferencingTechnologyHybridMeetingsHowToChooseConferencingTec), timeoutMs);
  }

  async expectLinkToEnInInsightsChooseConferencingTechnologyHybridMeetingsHowToChooseConferencingTecFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsChooseConferencingTechnologyHybridMeetingsHowToChooseConferencingTec), timeoutMs);
  }

  async expectLinkToEnInInsightsChooseConferencingTechnologyHybridMeetingsHowToChooseConferencingTecCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsChooseConferencingTechnologyHybridMeetingsHowToChooseConferencingTec), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsChooseConferencingTechnologyHybridMeetingsHowToChooseConferencingTecIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsChooseConferencingTechnologyHybridMeetingsHowToChooseConferencingTec));
  }

  async doubleClickMeetingGreenIMXRK50Z03Jpeg(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.meetingGreenIMXRK50Z03Jpeg));
  }

  async longPressMeetingGreenIMXRK50Z03Jpeg(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.meetingGreenIMXRK50Z03Jpeg));
  }

  async expectMeetingGreenIMXRK50Z03JpegHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.meetingGreenIMXRK50Z03Jpeg), timeoutMs);
  }

  async expectMeetingGreenIMXRK50Z03JpegText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.meetingGreenIMXRK50Z03Jpeg), expected, timeoutMs);
  }

  async expectMeetingGreenIMXRK50Z03JpegContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.meetingGreenIMXRK50Z03Jpeg), substring, timeoutMs);
  }

  async expectMeetingGreenIMXRK50Z03JpegValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.meetingGreenIMXRK50Z03Jpeg), value, timeoutMs);
  }

  async expectMeetingGreenIMXRK50Z03JpegEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.meetingGreenIMXRK50Z03Jpeg), timeoutMs);
  }

  async expectMeetingGreenIMXRK50Z03JpegDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.meetingGreenIMXRK50Z03Jpeg), timeoutMs);
  }

  async expectMeetingGreenIMXRK50Z03JpegChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.meetingGreenIMXRK50Z03Jpeg), timeoutMs);
  }

  async expectMeetingGreenIMXRK50Z03JpegUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.meetingGreenIMXRK50Z03Jpeg), timeoutMs);
  }

  async expectMeetingGreenIMXRK50Z03JpegFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.meetingGreenIMXRK50Z03Jpeg), timeoutMs);
  }

  async expectMeetingGreenIMXRK50Z03JpegCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.meetingGreenIMXRK50Z03Jpeg), count, timeoutMs);
  }

  async scrollMeetingGreenIMXRK50Z03JpegIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.meetingGreenIMXRK50Z03Jpeg));
  }

  async clickHowToChooseConferencing(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.howToChooseConferencing));
  }

  async doubleClickHowToChooseConferencing(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.howToChooseConferencing));
  }

  async longPressHowToChooseConferencing(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.howToChooseConferencing));
  }

  async expectHowToChooseConferencingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.howToChooseConferencing), timeoutMs);
  }

  async expectHowToChooseConferencingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.howToChooseConferencing), expected, timeoutMs);
  }

  async expectHowToChooseConferencingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.howToChooseConferencing), substring, timeoutMs);
  }

  async expectHowToChooseConferencingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.howToChooseConferencing), value, timeoutMs);
  }

  async expectHowToChooseConferencingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.howToChooseConferencing), timeoutMs);
  }

  async expectHowToChooseConferencingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.howToChooseConferencing), timeoutMs);
  }

  async expectHowToChooseConferencingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.howToChooseConferencing), timeoutMs);
  }

  async expectHowToChooseConferencingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.howToChooseConferencing), timeoutMs);
  }

  async expectHowToChooseConferencingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.howToChooseConferencing), timeoutMs);
  }

  async expectHowToChooseConferencingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.howToChooseConferencing), count, timeoutMs);
  }

  async scrollHowToChooseConferencingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.howToChooseConferencing));
  }

  async doubleClickLinkToEnInInsightsSevenQuestionsItTeamsConferencingSolutionSevenQuestionsItTeamsShoul(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSevenQuestionsItTeamsConferencingSolutionSevenQuestionsItTeamsShoul));
  }

  async longPressLinkToEnInInsightsSevenQuestionsItTeamsConferencingSolutionSevenQuestionsItTeamsShoul(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSevenQuestionsItTeamsConferencingSolutionSevenQuestionsItTeamsShoul));
  }

  async expectLinkToEnInInsightsSevenQuestionsItTeamsConferencingSolutionSevenQuestionsItTeamsShoulHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSevenQuestionsItTeamsConferencingSolutionSevenQuestionsItTeamsShoul), timeoutMs);
  }

  async expectLinkToEnInInsightsSevenQuestionsItTeamsConferencingSolutionSevenQuestionsItTeamsShoulText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSevenQuestionsItTeamsConferencingSolutionSevenQuestionsItTeamsShoul), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsSevenQuestionsItTeamsConferencingSolutionSevenQuestionsItTeamsShoulContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSevenQuestionsItTeamsConferencingSolutionSevenQuestionsItTeamsShoul), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsSevenQuestionsItTeamsConferencingSolutionSevenQuestionsItTeamsShoulValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSevenQuestionsItTeamsConferencingSolutionSevenQuestionsItTeamsShoul), value, timeoutMs);
  }

  async expectLinkToEnInInsightsSevenQuestionsItTeamsConferencingSolutionSevenQuestionsItTeamsShoulEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSevenQuestionsItTeamsConferencingSolutionSevenQuestionsItTeamsShoul), timeoutMs);
  }

  async expectLinkToEnInInsightsSevenQuestionsItTeamsConferencingSolutionSevenQuestionsItTeamsShoulDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSevenQuestionsItTeamsConferencingSolutionSevenQuestionsItTeamsShoul), timeoutMs);
  }

  async expectLinkToEnInInsightsSevenQuestionsItTeamsConferencingSolutionSevenQuestionsItTeamsShoulChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSevenQuestionsItTeamsConferencingSolutionSevenQuestionsItTeamsShoul), timeoutMs);
  }

  async expectLinkToEnInInsightsSevenQuestionsItTeamsConferencingSolutionSevenQuestionsItTeamsShoulUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSevenQuestionsItTeamsConferencingSolutionSevenQuestionsItTeamsShoul), timeoutMs);
  }

  async expectLinkToEnInInsightsSevenQuestionsItTeamsConferencingSolutionSevenQuestionsItTeamsShoulFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSevenQuestionsItTeamsConferencingSolutionSevenQuestionsItTeamsShoul), timeoutMs);
  }

  async expectLinkToEnInInsightsSevenQuestionsItTeamsConferencingSolutionSevenQuestionsItTeamsShoulCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSevenQuestionsItTeamsConferencingSolutionSevenQuestionsItTeamsShoul), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsSevenQuestionsItTeamsConferencingSolutionSevenQuestionsItTeamsShoulIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsSevenQuestionsItTeamsConferencingSolutionSevenQuestionsItTeamsShoul));
  }

  async doubleClickImxrkLifestyleCameraPOVJpeg(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.imxrkLifestyleCameraPOVJpeg));
  }

  async longPressImxrkLifestyleCameraPOVJpeg(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.imxrkLifestyleCameraPOVJpeg));
  }

  async expectImxrkLifestyleCameraPOVJpegHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.imxrkLifestyleCameraPOVJpeg), timeoutMs);
  }

  async expectImxrkLifestyleCameraPOVJpegText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.imxrkLifestyleCameraPOVJpeg), expected, timeoutMs);
  }

  async expectImxrkLifestyleCameraPOVJpegContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.imxrkLifestyleCameraPOVJpeg), substring, timeoutMs);
  }

  async expectImxrkLifestyleCameraPOVJpegValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.imxrkLifestyleCameraPOVJpeg), value, timeoutMs);
  }

  async expectImxrkLifestyleCameraPOVJpegEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.imxrkLifestyleCameraPOVJpeg), timeoutMs);
  }

  async expectImxrkLifestyleCameraPOVJpegDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.imxrkLifestyleCameraPOVJpeg), timeoutMs);
  }

  async expectImxrkLifestyleCameraPOVJpegChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.imxrkLifestyleCameraPOVJpeg), timeoutMs);
  }

  async expectImxrkLifestyleCameraPOVJpegUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.imxrkLifestyleCameraPOVJpeg), timeoutMs);
  }

  async expectImxrkLifestyleCameraPOVJpegFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.imxrkLifestyleCameraPOVJpeg), timeoutMs);
  }

  async expectImxrkLifestyleCameraPOVJpegCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.imxrkLifestyleCameraPOVJpeg), count, timeoutMs);
  }

  async scrollImxrkLifestyleCameraPOVJpegIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.imxrkLifestyleCameraPOVJpeg));
  }

  async clickSevenQuestionsItTeams(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.sevenQuestionsItTeams));
  }

  async doubleClickSevenQuestionsItTeams(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.sevenQuestionsItTeams));
  }

  async longPressSevenQuestionsItTeams(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.sevenQuestionsItTeams));
  }

  async expectSevenQuestionsItTeamsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.sevenQuestionsItTeams), timeoutMs);
  }

  async expectSevenQuestionsItTeamsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.sevenQuestionsItTeams), expected, timeoutMs);
  }

  async expectSevenQuestionsItTeamsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.sevenQuestionsItTeams), substring, timeoutMs);
  }

  async expectSevenQuestionsItTeamsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.sevenQuestionsItTeams), value, timeoutMs);
  }

  async expectSevenQuestionsItTeamsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.sevenQuestionsItTeams), timeoutMs);
  }

  async expectSevenQuestionsItTeamsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.sevenQuestionsItTeams), timeoutMs);
  }

  async expectSevenQuestionsItTeamsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.sevenQuestionsItTeams), timeoutMs);
  }

  async expectSevenQuestionsItTeamsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.sevenQuestionsItTeams), timeoutMs);
  }

  async expectSevenQuestionsItTeamsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.sevenQuestionsItTeams), timeoutMs);
  }

  async expectSevenQuestionsItTeamsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.sevenQuestionsItTeams), count, timeoutMs);
  }

  async scrollSevenQuestionsItTeamsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.sevenQuestionsItTeams));
  }

  async doubleClickLinkToEnInInsightsMeetingRoomTechnologyHybridMeetingEquityHowMeetingRoomTechnologyCa(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomTechnologyHybridMeetingEquityHowMeetingRoomTechnologyCa));
  }

  async longPressLinkToEnInInsightsMeetingRoomTechnologyHybridMeetingEquityHowMeetingRoomTechnologyCa(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomTechnologyHybridMeetingEquityHowMeetingRoomTechnologyCa));
  }

  async expectLinkToEnInInsightsMeetingRoomTechnologyHybridMeetingEquityHowMeetingRoomTechnologyCaHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomTechnologyHybridMeetingEquityHowMeetingRoomTechnologyCa), timeoutMs);
  }

  async expectLinkToEnInInsightsMeetingRoomTechnologyHybridMeetingEquityHowMeetingRoomTechnologyCaText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomTechnologyHybridMeetingEquityHowMeetingRoomTechnologyCa), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsMeetingRoomTechnologyHybridMeetingEquityHowMeetingRoomTechnologyCaContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomTechnologyHybridMeetingEquityHowMeetingRoomTechnologyCa), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsMeetingRoomTechnologyHybridMeetingEquityHowMeetingRoomTechnologyCaValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomTechnologyHybridMeetingEquityHowMeetingRoomTechnologyCa), value, timeoutMs);
  }

  async expectLinkToEnInInsightsMeetingRoomTechnologyHybridMeetingEquityHowMeetingRoomTechnologyCaEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomTechnologyHybridMeetingEquityHowMeetingRoomTechnologyCa), timeoutMs);
  }

  async expectLinkToEnInInsightsMeetingRoomTechnologyHybridMeetingEquityHowMeetingRoomTechnologyCaDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomTechnologyHybridMeetingEquityHowMeetingRoomTechnologyCa), timeoutMs);
  }

  async expectLinkToEnInInsightsMeetingRoomTechnologyHybridMeetingEquityHowMeetingRoomTechnologyCaChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomTechnologyHybridMeetingEquityHowMeetingRoomTechnologyCa), timeoutMs);
  }

  async expectLinkToEnInInsightsMeetingRoomTechnologyHybridMeetingEquityHowMeetingRoomTechnologyCaUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomTechnologyHybridMeetingEquityHowMeetingRoomTechnologyCa), timeoutMs);
  }

  async expectLinkToEnInInsightsMeetingRoomTechnologyHybridMeetingEquityHowMeetingRoomTechnologyCaFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomTechnologyHybridMeetingEquityHowMeetingRoomTechnologyCa), timeoutMs);
  }

  async expectLinkToEnInInsightsMeetingRoomTechnologyHybridMeetingEquityHowMeetingRoomTechnologyCaCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomTechnologyHybridMeetingEquityHowMeetingRoomTechnologyCa), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsMeetingRoomTechnologyHybridMeetingEquityHowMeetingRoomTechnologyCaIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsightsMeetingRoomTechnologyHybridMeetingEquityHowMeetingRoomTechnologyCa));
  }

  async doubleClickImxbpkBLargeRoom5Jpeg(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.imxbpkBLargeRoom5Jpeg));
  }

  async longPressImxbpkBLargeRoom5Jpeg(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.imxbpkBLargeRoom5Jpeg));
  }

  async expectImxbpkBLargeRoom5JpegHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.imxbpkBLargeRoom5Jpeg), timeoutMs);
  }

  async expectImxbpkBLargeRoom5JpegText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.imxbpkBLargeRoom5Jpeg), expected, timeoutMs);
  }

  async expectImxbpkBLargeRoom5JpegContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.imxbpkBLargeRoom5Jpeg), substring, timeoutMs);
  }

  async expectImxbpkBLargeRoom5JpegValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.imxbpkBLargeRoom5Jpeg), value, timeoutMs);
  }

  async expectImxbpkBLargeRoom5JpegEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.imxbpkBLargeRoom5Jpeg), timeoutMs);
  }

  async expectImxbpkBLargeRoom5JpegDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.imxbpkBLargeRoom5Jpeg), timeoutMs);
  }

  async expectImxbpkBLargeRoom5JpegChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.imxbpkBLargeRoom5Jpeg), timeoutMs);
  }

  async expectImxbpkBLargeRoom5JpegUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.imxbpkBLargeRoom5Jpeg), timeoutMs);
  }

  async expectImxbpkBLargeRoom5JpegFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.imxbpkBLargeRoom5Jpeg), timeoutMs);
  }

  async expectImxbpkBLargeRoom5JpegCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.imxbpkBLargeRoom5Jpeg), count, timeoutMs);
  }

  async scrollImxbpkBLargeRoom5JpegIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.imxbpkBLargeRoom5Jpeg));
  }

  async clickHowMeetingRoomTechnology(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.howMeetingRoomTechnology));
  }

  async doubleClickHowMeetingRoomTechnology(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.howMeetingRoomTechnology));
  }

  async longPressHowMeetingRoomTechnology(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.howMeetingRoomTechnology));
  }

  async expectHowMeetingRoomTechnologyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.howMeetingRoomTechnology), timeoutMs);
  }

  async expectHowMeetingRoomTechnologyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.howMeetingRoomTechnology), expected, timeoutMs);
  }

  async expectHowMeetingRoomTechnologyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.howMeetingRoomTechnology), substring, timeoutMs);
  }

  async expectHowMeetingRoomTechnologyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.howMeetingRoomTechnology), value, timeoutMs);
  }

  async expectHowMeetingRoomTechnologyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.howMeetingRoomTechnology), timeoutMs);
  }

  async expectHowMeetingRoomTechnologyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.howMeetingRoomTechnology), timeoutMs);
  }

  async expectHowMeetingRoomTechnologyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.howMeetingRoomTechnology), timeoutMs);
  }

  async expectHowMeetingRoomTechnologyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.howMeetingRoomTechnology), timeoutMs);
  }

  async expectHowMeetingRoomTechnologyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.howMeetingRoomTechnology), timeoutMs);
  }

  async expectHowMeetingRoomTechnologyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.howMeetingRoomTechnology), count, timeoutMs);
  }

  async scrollHowMeetingRoomTechnologyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.howMeetingRoomTechnology));
  }

  async longPressPreviousSlidePreviousSlide(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.previousSlidePreviousSlide));
  }

  async expectPreviousSlidePreviousSlideHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.previousSlidePreviousSlide), timeoutMs);
  }

  async expectPreviousSlidePreviousSlideText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.previousSlidePreviousSlide), expected, timeoutMs);
  }

  async expectPreviousSlidePreviousSlideContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.previousSlidePreviousSlide), substring, timeoutMs);
  }

  async expectPreviousSlidePreviousSlideValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.previousSlidePreviousSlide), value, timeoutMs);
  }

  async expectPreviousSlidePreviousSlideEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.previousSlidePreviousSlide), timeoutMs);
  }

  async expectPreviousSlidePreviousSlideDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.previousSlidePreviousSlide), timeoutMs);
  }

  async expectPreviousSlidePreviousSlideChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.previousSlidePreviousSlide), timeoutMs);
  }

  async expectPreviousSlidePreviousSlideUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.previousSlidePreviousSlide), timeoutMs);
  }

  async expectPreviousSlidePreviousSlideFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.previousSlidePreviousSlide), timeoutMs);
  }

  async expectPreviousSlidePreviousSlideCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.previousSlidePreviousSlide), count, timeoutMs);
  }

  async scrollPreviousSlidePreviousSlideIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.previousSlidePreviousSlide));
  }

  async longPressNextSlideNextSlide(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.nextSlideNextSlide));
  }

  async expectNextSlideNextSlideHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.nextSlideNextSlide), timeoutMs);
  }

  async expectNextSlideNextSlideText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.nextSlideNextSlide), expected, timeoutMs);
  }

  async expectNextSlideNextSlideContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.nextSlideNextSlide), substring, timeoutMs);
  }

  async expectNextSlideNextSlideValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.nextSlideNextSlide), value, timeoutMs);
  }

  async expectNextSlideNextSlideEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.nextSlideNextSlide), timeoutMs);
  }

  async expectNextSlideNextSlideDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.nextSlideNextSlide), timeoutMs);
  }

  async expectNextSlideNextSlideChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.nextSlideNextSlide), timeoutMs);
  }

  async expectNextSlideNextSlideUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.nextSlideNextSlide), timeoutMs);
  }

  async expectNextSlideNextSlideFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.nextSlideNextSlide), timeoutMs);
  }

  async expectNextSlideNextSlideCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.nextSlideNextSlide), count, timeoutMs);
  }

  async scrollNextSlideNextSlideIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.nextSlideNextSlide));
  }

  async clickFrequentlyAskedQuestions(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.frequentlyAskedQuestions));
  }

  async doubleClickFrequentlyAskedQuestions(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.frequentlyAskedQuestions));
  }

  async longPressFrequentlyAskedQuestions(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.frequentlyAskedQuestions));
  }

  async expectFrequentlyAskedQuestionsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.frequentlyAskedQuestions), timeoutMs);
  }

  async expectFrequentlyAskedQuestionsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.frequentlyAskedQuestions), expected, timeoutMs);
  }

  async expectFrequentlyAskedQuestionsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.frequentlyAskedQuestions), substring, timeoutMs);
  }

  async expectFrequentlyAskedQuestionsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.frequentlyAskedQuestions), value, timeoutMs);
  }

  async expectFrequentlyAskedQuestionsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.frequentlyAskedQuestions), timeoutMs);
  }

  async expectFrequentlyAskedQuestionsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.frequentlyAskedQuestions), timeoutMs);
  }

  async expectFrequentlyAskedQuestionsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.frequentlyAskedQuestions), timeoutMs);
  }

  async expectFrequentlyAskedQuestionsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.frequentlyAskedQuestions), timeoutMs);
  }

  async expectFrequentlyAskedQuestionsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.frequentlyAskedQuestions), timeoutMs);
  }

  async expectFrequentlyAskedQuestionsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.frequentlyAskedQuestions), count, timeoutMs);
  }

  async scrollFrequentlyAskedQuestionsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.frequentlyAskedQuestions));
  }

  async longPressAccordionTitlePanel(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.accordionTitlePanel));
  }

  async expectAccordionTitlePanelHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.accordionTitlePanel), timeoutMs);
  }

  async expectAccordionTitlePanelText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.accordionTitlePanel), expected, timeoutMs);
  }

  async expectAccordionTitlePanelContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.accordionTitlePanel), substring, timeoutMs);
  }

  async expectAccordionTitlePanelValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.accordionTitlePanel), value, timeoutMs);
  }

  async expectAccordionTitlePanelEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.accordionTitlePanel), timeoutMs);
  }

  async expectAccordionTitlePanelDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.accordionTitlePanel), timeoutMs);
  }

  async expectAccordionTitlePanelChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.accordionTitlePanel), timeoutMs);
  }

  async expectAccordionTitlePanelUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.accordionTitlePanel), timeoutMs);
  }

  async expectAccordionTitlePanelFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.accordionTitlePanel), timeoutMs);
  }

  async expectAccordionTitlePanelCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.accordionTitlePanel), count, timeoutMs);
  }

  async scrollAccordionTitlePanelIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.accordionTitlePanel));
  }

  async longPressAccordionTitlePanelButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.accordionTitlePanelButton));
  }

  async expectAccordionTitlePanelButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.accordionTitlePanelButton), timeoutMs);
  }

  async expectAccordionTitlePanelButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.accordionTitlePanelButton), expected, timeoutMs);
  }

  async expectAccordionTitlePanelButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.accordionTitlePanelButton), substring, timeoutMs);
  }

  async expectAccordionTitlePanelButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.accordionTitlePanelButton), value, timeoutMs);
  }

  async expectAccordionTitlePanelButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.accordionTitlePanelButton), timeoutMs);
  }

  async expectAccordionTitlePanelButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.accordionTitlePanelButton), timeoutMs);
  }

  async expectAccordionTitlePanelButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.accordionTitlePanelButton), timeoutMs);
  }

  async expectAccordionTitlePanelButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.accordionTitlePanelButton), timeoutMs);
  }

  async expectAccordionTitlePanelButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.accordionTitlePanelButton), timeoutMs);
  }

  async expectAccordionTitlePanelButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.accordionTitlePanelButton), count, timeoutMs);
  }

  async scrollAccordionTitlePanelButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.accordionTitlePanelButton));
  }

  async longPressAccordionTitlePanelAccordionTitlePanel(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.accordionTitlePanelAccordionTitlePanel));
  }

  async expectAccordionTitlePanelAccordionTitlePanelHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.accordionTitlePanelAccordionTitlePanel), timeoutMs);
  }

  async expectAccordionTitlePanelAccordionTitlePanelText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.accordionTitlePanelAccordionTitlePanel), expected, timeoutMs);
  }

  async expectAccordionTitlePanelAccordionTitlePanelContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.accordionTitlePanelAccordionTitlePanel), substring, timeoutMs);
  }

  async expectAccordionTitlePanelAccordionTitlePanelValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.accordionTitlePanelAccordionTitlePanel), value, timeoutMs);
  }

  async expectAccordionTitlePanelAccordionTitlePanelEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.accordionTitlePanelAccordionTitlePanel), timeoutMs);
  }

  async expectAccordionTitlePanelAccordionTitlePanelDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.accordionTitlePanelAccordionTitlePanel), timeoutMs);
  }

  async expectAccordionTitlePanelAccordionTitlePanelChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.accordionTitlePanelAccordionTitlePanel), timeoutMs);
  }

  async expectAccordionTitlePanelAccordionTitlePanelUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.accordionTitlePanelAccordionTitlePanel), timeoutMs);
  }

  async expectAccordionTitlePanelAccordionTitlePanelFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.accordionTitlePanelAccordionTitlePanel), timeoutMs);
  }

  async expectAccordionTitlePanelAccordionTitlePanelCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.accordionTitlePanelAccordionTitlePanel), count, timeoutMs);
  }

  async scrollAccordionTitlePanelAccordionTitlePanelIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.accordionTitlePanelAccordionTitlePanel));
  }

  async longPressAccordionTitlePanelButton2(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.accordionTitlePanelButton2));
  }

  async expectAccordionTitlePanelButton2Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.accordionTitlePanelButton2), timeoutMs);
  }

  async expectAccordionTitlePanelButton2Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.accordionTitlePanelButton2), expected, timeoutMs);
  }

  async expectAccordionTitlePanelButton2ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.accordionTitlePanelButton2), substring, timeoutMs);
  }

  async expectAccordionTitlePanelButton2Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.accordionTitlePanelButton2), value, timeoutMs);
  }

  async expectAccordionTitlePanelButton2Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.accordionTitlePanelButton2), timeoutMs);
  }

  async expectAccordionTitlePanelButton2Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.accordionTitlePanelButton2), timeoutMs);
  }

  async expectAccordionTitlePanelButton2Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.accordionTitlePanelButton2), timeoutMs);
  }

  async expectAccordionTitlePanelButton2Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.accordionTitlePanelButton2), timeoutMs);
  }

  async expectAccordionTitlePanelButton2Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.accordionTitlePanelButton2), timeoutMs);
  }

  async expectAccordionTitlePanelButton2Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.accordionTitlePanelButton2), count, timeoutMs);
  }

  async scrollAccordionTitlePanelButton2IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.accordionTitlePanelButton2));
  }

  async doubleClickIMXRK5070LifestyleMediumRoomCloseWebp(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.iMXRK5070LifestyleMediumRoomCloseWebp));
  }

  async longPressIMXRK5070LifestyleMediumRoomCloseWebp(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.iMXRK5070LifestyleMediumRoomCloseWebp));
  }

  async expectIMXRK5070LifestyleMediumRoomCloseWebpHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.iMXRK5070LifestyleMediumRoomCloseWebp), timeoutMs);
  }

  async expectIMXRK5070LifestyleMediumRoomCloseWebpText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.iMXRK5070LifestyleMediumRoomCloseWebp), expected, timeoutMs);
  }

  async expectIMXRK5070LifestyleMediumRoomCloseWebpContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.iMXRK5070LifestyleMediumRoomCloseWebp), substring, timeoutMs);
  }

  async expectIMXRK5070LifestyleMediumRoomCloseWebpValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.iMXRK5070LifestyleMediumRoomCloseWebp), value, timeoutMs);
  }

  async expectIMXRK5070LifestyleMediumRoomCloseWebpEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.iMXRK5070LifestyleMediumRoomCloseWebp), timeoutMs);
  }

  async expectIMXRK5070LifestyleMediumRoomCloseWebpDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.iMXRK5070LifestyleMediumRoomCloseWebp), timeoutMs);
  }

  async expectIMXRK5070LifestyleMediumRoomCloseWebpChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.iMXRK5070LifestyleMediumRoomCloseWebp), timeoutMs);
  }

  async expectIMXRK5070LifestyleMediumRoomCloseWebpUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.iMXRK5070LifestyleMediumRoomCloseWebp), timeoutMs);
  }

  async expectIMXRK5070LifestyleMediumRoomCloseWebpFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.iMXRK5070LifestyleMediumRoomCloseWebp), timeoutMs);
  }

  async expectIMXRK5070LifestyleMediumRoomCloseWebpCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.iMXRK5070LifestyleMediumRoomCloseWebp), count, timeoutMs);
  }

  async scrollIMXRK5070LifestyleMediumRoomCloseWebpIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.iMXRK5070LifestyleMediumRoomCloseWebp));
  }

  async clickGetStartedWithShure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.getStartedWithShure));
  }

  async doubleClickGetStartedWithShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.getStartedWithShure));
  }

  async longPressGetStartedWithShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.getStartedWithShure));
  }

  async expectGetStartedWithShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.getStartedWithShure), timeoutMs);
  }

  async expectGetStartedWithShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.getStartedWithShure), expected, timeoutMs);
  }

  async expectGetStartedWithShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.getStartedWithShure), substring, timeoutMs);
  }

  async expectGetStartedWithShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.getStartedWithShure), value, timeoutMs);
  }

  async expectGetStartedWithShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.getStartedWithShure), timeoutMs);
  }

  async expectGetStartedWithShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.getStartedWithShure), timeoutMs);
  }

  async expectGetStartedWithShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.getStartedWithShure), timeoutMs);
  }

  async expectGetStartedWithShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.getStartedWithShure), timeoutMs);
  }

  async expectGetStartedWithShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.getStartedWithShure), timeoutMs);
  }

  async expectGetStartedWithShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.getStartedWithShure), count, timeoutMs);
  }

  async scrollGetStartedWithShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.getStartedWithShure));
  }

  async doubleClickLinkToEnInConferencingContactAnExpert(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInConferencingContactAnExpert));
  }

  async longPressLinkToEnInConferencingContactAnExpert(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInConferencingContactAnExpert));
  }

  async expectLinkToEnInConferencingContactAnExpertHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInConferencingContactAnExpert), timeoutMs);
  }

  async expectLinkToEnInConferencingContactAnExpertText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInConferencingContactAnExpert), expected, timeoutMs);
  }

  async expectLinkToEnInConferencingContactAnExpertContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInConferencingContactAnExpert), substring, timeoutMs);
  }

  async expectLinkToEnInConferencingContactAnExpertValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInConferencingContactAnExpert), value, timeoutMs);
  }

  async expectLinkToEnInConferencingContactAnExpertEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInConferencingContactAnExpert), timeoutMs);
  }

  async expectLinkToEnInConferencingContactAnExpertDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInConferencingContactAnExpert), timeoutMs);
  }

  async expectLinkToEnInConferencingContactAnExpertChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInConferencingContactAnExpert), timeoutMs);
  }

  async expectLinkToEnInConferencingContactAnExpertUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInConferencingContactAnExpert), timeoutMs);
  }

  async expectLinkToEnInConferencingContactAnExpertFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInConferencingContactAnExpert), timeoutMs);
  }

  async expectLinkToEnInConferencingContactAnExpertCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInConferencingContactAnExpert), count, timeoutMs);
  }

  async scrollLinkToEnInConferencingContactAnExpertIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInConferencingContactAnExpert));
  }

  async doubleClickLinkToEnInLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInLink));
  }

  async longPressLinkToEnInLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInLink));
  }

  async expectLinkToEnInLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInLink), expected, timeoutMs);
  }

  async expectLinkToEnInLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInLink), substring, timeoutMs);
  }

  async expectLinkToEnInLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInLink), value, timeoutMs);
  }

  async expectLinkToEnInLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInLink), timeoutMs);
  }

  async expectLinkToEnInLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInLink), count, timeoutMs);
  }

  async scrollLinkToEnInLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInLink));
  }

  async clickStayConnected(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ConferencingPage.L.stayConnected));
  }

  async doubleClickStayConnected(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.stayConnected));
  }

  async longPressStayConnected(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.stayConnected));
  }

  async expectStayConnectedHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.stayConnected), expected, timeoutMs);
  }

  async expectStayConnectedContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.stayConnected), substring, timeoutMs);
  }

  async expectStayConnectedValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.stayConnected), value, timeoutMs);
  }

  async expectStayConnectedEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.stayConnected), timeoutMs);
  }

  async expectStayConnectedCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.stayConnected), count, timeoutMs);
  }

  async scrollStayConnectedIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.stayConnected));
  }

  async doubleClickLinkToEnInNewsletter(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInNewsletter));
  }

  async longPressLinkToEnInNewsletter(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInNewsletter));
  }

  async expectLinkToEnInNewsletterHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInNewsletter), expected, timeoutMs);
  }

  async expectLinkToEnInNewsletterContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInNewsletter), substring, timeoutMs);
  }

  async expectLinkToEnInNewsletterValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInNewsletter), value, timeoutMs);
  }

  async expectLinkToEnInNewsletterEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInNewsletter), timeoutMs);
  }

  async expectLinkToEnInNewsletterCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInNewsletter), count, timeoutMs);
  }

  async scrollLinkToEnInNewsletterIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInNewsletter));
  }

  async longPressProductsButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.productsButton));
  }

  async expectProductsButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.productsButton), expected, timeoutMs);
  }

  async expectProductsButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.productsButton), substring, timeoutMs);
  }

  async expectProductsButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.productsButton), value, timeoutMs);
  }

  async expectProductsButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.productsButton), timeoutMs);
  }

  async expectProductsButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.productsButton), count, timeoutMs);
  }

  async scrollProductsButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.productsButton));
  }

  async doubleClickLinkToEnInProductsMicrophones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsMicrophones));
  }

  async longPressLinkToEnInProductsMicrophones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsMicrophones));
  }

  async expectLinkToEnInProductsMicrophonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInProductsMicrophones), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInProductsMicrophones), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInProductsMicrophones), value, timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInProductsMicrophones), timeoutMs);
  }

  async expectLinkToEnInProductsMicrophonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInProductsMicrophones), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMicrophonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsMicrophones));
  }

  async doubleClickLinkToEnInProductsWirelessSystems(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsWirelessSystems));
  }

  async longPressLinkToEnInProductsWirelessSystems(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsWirelessSystems));
  }

  async expectLinkToEnInProductsWirelessSystemsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInProductsWirelessSystems), expected, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInProductsWirelessSystems), substring, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInProductsWirelessSystems), value, timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInProductsWirelessSystems), timeoutMs);
  }

  async expectLinkToEnInProductsWirelessSystemsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInProductsWirelessSystems), count, timeoutMs);
  }

  async scrollLinkToEnInProductsWirelessSystemsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsWirelessSystems));
  }

  async doubleClickLinkToEnInProductsVideoConferencing(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsVideoConferencing));
  }

  async longPressLinkToEnInProductsVideoConferencing(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsVideoConferencing));
  }

  async expectLinkToEnInProductsVideoConferencingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInProductsVideoConferencing), expected, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInProductsVideoConferencing), substring, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInProductsVideoConferencing), value, timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInProductsVideoConferencing), timeoutMs);
  }

  async expectLinkToEnInProductsVideoConferencingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInProductsVideoConferencing), count, timeoutMs);
  }

  async scrollLinkToEnInProductsVideoConferencingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsVideoConferencing));
  }

  async doubleClickLinkToEnInProductsHeadphones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsHeadphones));
  }

  async longPressLinkToEnInProductsHeadphones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsHeadphones));
  }

  async expectLinkToEnInProductsHeadphonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInProductsHeadphones), expected, timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInProductsHeadphones), substring, timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInProductsHeadphones), value, timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInProductsHeadphones), timeoutMs);
  }

  async expectLinkToEnInProductsHeadphonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInProductsHeadphones), count, timeoutMs);
  }

  async scrollLinkToEnInProductsHeadphonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsHeadphones));
  }

  async doubleClickLinkToEnInProductsEarphones(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsEarphones));
  }

  async longPressLinkToEnInProductsEarphones(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsEarphones));
  }

  async expectLinkToEnInProductsEarphonesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInProductsEarphones), expected, timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInProductsEarphones), substring, timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInProductsEarphones), value, timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInProductsEarphones), timeoutMs);
  }

  async expectLinkToEnInProductsEarphonesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInProductsEarphones), count, timeoutMs);
  }

  async scrollLinkToEnInProductsEarphonesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsEarphones));
  }

  async doubleClickLinkToEnInProductsInEarMonitoring(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsInEarMonitoring));
  }

  async longPressLinkToEnInProductsInEarMonitoring(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsInEarMonitoring));
  }

  async expectLinkToEnInProductsInEarMonitoringHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInProductsInEarMonitoring), expected, timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInProductsInEarMonitoring), substring, timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInProductsInEarMonitoring), value, timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInProductsInEarMonitoring), timeoutMs);
  }

  async expectLinkToEnInProductsInEarMonitoringCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInProductsInEarMonitoring), count, timeoutMs);
  }

  async scrollLinkToEnInProductsInEarMonitoringIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsInEarMonitoring));
  }

  async doubleClickLinkToEnInProductsMixers(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsMixers));
  }

  async longPressLinkToEnInProductsMixers(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsMixers));
  }

  async expectLinkToEnInProductsMixersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInProductsMixers), expected, timeoutMs);
  }

  async expectLinkToEnInProductsMixersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInProductsMixers), substring, timeoutMs);
  }

  async expectLinkToEnInProductsMixersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInProductsMixers), value, timeoutMs);
  }

  async expectLinkToEnInProductsMixersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInProductsMixers), timeoutMs);
  }

  async expectLinkToEnInProductsMixersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInProductsMixers), count, timeoutMs);
  }

  async scrollLinkToEnInProductsMixersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsMixers));
  }

  async doubleClickLinkToEnInProductsAccessories(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsAccessories));
  }

  async longPressLinkToEnInProductsAccessories(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsAccessories));
  }

  async expectLinkToEnInProductsAccessoriesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInProductsAccessories), expected, timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInProductsAccessories), substring, timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInProductsAccessories), value, timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInProductsAccessories), timeoutMs);
  }

  async expectLinkToEnInProductsAccessoriesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInProductsAccessories), count, timeoutMs);
  }

  async scrollLinkToEnInProductsAccessoriesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsAccessories));
  }

  async doubleClickLinkToEnInProductsSoftware(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsSoftware));
  }

  async longPressLinkToEnInProductsSoftware(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsSoftware));
  }

  async expectLinkToEnInProductsSoftwareHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInProductsSoftware), expected, timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInProductsSoftware), substring, timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInProductsSoftware), value, timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInProductsSoftware), timeoutMs);
  }

  async expectLinkToEnInProductsSoftwareCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInProductsSoftware), count, timeoutMs);
  }

  async scrollLinkToEnInProductsSoftwareIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProductsSoftware));
  }

  async doubleClickLinkToEnInProducts(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProducts));
  }

  async longPressLinkToEnInProducts(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProducts));
  }

  async expectLinkToEnInProductsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInProducts), expected, timeoutMs);
  }

  async expectLinkToEnInProductsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInProducts), substring, timeoutMs);
  }

  async expectLinkToEnInProductsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInProducts), value, timeoutMs);
  }

  async expectLinkToEnInProductsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInProducts), timeoutMs);
  }

  async expectLinkToEnInProductsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInProducts), count, timeoutMs);
  }

  async scrollLinkToEnInProductsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInProducts));
  }

  async longPressAboutShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.aboutShure));
  }

  async expectAboutShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.aboutShure), expected, timeoutMs);
  }

  async expectAboutShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.aboutShure), substring, timeoutMs);
  }

  async expectAboutShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.aboutShure), value, timeoutMs);
  }

  async expectAboutShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.aboutShure), timeoutMs);
  }

  async expectAboutShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.aboutShure), count, timeoutMs);
  }

  async scrollAboutShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.aboutShure));
  }

  async doubleClickLinkToEnInAboutUs(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUs));
  }

  async longPressLinkToEnInAboutUs(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUs));
  }

  async expectLinkToEnInAboutUsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUs), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUs), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUs), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUs), timeoutMs);
  }

  async expectLinkToEnInAboutUsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUs), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUs));
  }

  async doubleClickLinkToEnInAboutUsHistory(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsHistory));
  }

  async longPressLinkToEnInAboutUsHistory(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsHistory));
  }

  async expectLinkToEnInAboutUsHistoryHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsHistory), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsHistory), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsHistory), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsHistory), timeoutMs);
  }

  async expectLinkToEnInAboutUsHistoryCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsHistory), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsHistoryIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsHistory));
  }

  async doubleClickLinkToEnInCareers(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInCareers));
  }

  async longPressLinkToEnInCareers(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInCareers));
  }

  async expectLinkToEnInCareersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInCareers), expected, timeoutMs);
  }

  async expectLinkToEnInCareersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInCareers), substring, timeoutMs);
  }

  async expectLinkToEnInCareersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInCareers), value, timeoutMs);
  }

  async expectLinkToEnInCareersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInCareers), timeoutMs);
  }

  async expectLinkToEnInCareersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInCareers), count, timeoutMs);
  }

  async scrollLinkToEnInCareersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInCareers));
  }

  async doubleClickLinkToEnInAboutUsTheMixMatters(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async longPressLinkToEnInAboutUsTheMixMatters(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async expectLinkToEnInAboutUsTheMixMattersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsTheMixMatters), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsTheMixMatters), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsTheMixMatters), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsTheMixMatters), timeoutMs);
  }

  async expectLinkToEnInAboutUsTheMixMattersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsTheMixMatters), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsTheMixMattersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsTheMixMatters));
  }

  async doubleClickLinkToEnInAboutUsSustainability(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSustainability));
  }

  async longPressLinkToEnInAboutUsSustainability(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSustainability));
  }

  async expectLinkToEnInAboutUsSustainabilityHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSustainability), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSustainability), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSustainability), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSustainability), timeoutMs);
  }

  async expectLinkToEnInAboutUsSustainabilityCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSustainability), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsSustainabilityIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSustainability));
  }

  async doubleClickLinkToEnInPartners(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInPartners));
  }

  async longPressLinkToEnInPartners(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInPartners));
  }

  async expectLinkToEnInPartnersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInPartners), expected, timeoutMs);
  }

  async expectLinkToEnInPartnersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInPartners), substring, timeoutMs);
  }

  async expectLinkToEnInPartnersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInPartners), value, timeoutMs);
  }

  async expectLinkToEnInPartnersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInPartners), timeoutMs);
  }

  async expectLinkToEnInPartnersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInPartners), count, timeoutMs);
  }

  async scrollLinkToEnInPartnersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInPartners));
  }

  async doubleClickChangeCookiePreferences(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.changeCookiePreferences));
  }

  async longPressChangeCookiePreferences(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.changeCookiePreferences));
  }

  async expectChangeCookiePreferencesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.changeCookiePreferences), expected, timeoutMs);
  }

  async expectChangeCookiePreferencesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.changeCookiePreferences), substring, timeoutMs);
  }

  async expectChangeCookiePreferencesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.changeCookiePreferences), value, timeoutMs);
  }

  async expectChangeCookiePreferencesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.changeCookiePreferences), timeoutMs);
  }

  async expectChangeCookiePreferencesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.changeCookiePreferences), count, timeoutMs);
  }

  async scrollChangeCookiePreferencesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.changeCookiePreferences));
  }

  async doubleClickLinkToEnInLegalCandidatePrivacyPolicy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async longPressLinkToEnInLegalCandidatePrivacyPolicy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInLegalCandidatePrivacyPolicy), expected, timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInLegalCandidatePrivacyPolicy), substring, timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInLegalCandidatePrivacyPolicy), value, timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInLegalCandidatePrivacyPolicy), timeoutMs);
  }

  async expectLinkToEnInLegalCandidatePrivacyPolicyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInLegalCandidatePrivacyPolicy), count, timeoutMs);
  }

  async scrollLinkToEnInLegalCandidatePrivacyPolicyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInLegalCandidatePrivacyPolicy));
  }

  async longPressInsightsEvents(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.insightsEvents));
  }

  async expectInsightsEventsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.insightsEvents), expected, timeoutMs);
  }

  async expectInsightsEventsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.insightsEvents), substring, timeoutMs);
  }

  async expectInsightsEventsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.insightsEvents), value, timeoutMs);
  }

  async expectInsightsEventsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.insightsEvents), timeoutMs);
  }

  async expectInsightsEventsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.insightsEvents), count, timeoutMs);
  }

  async scrollInsightsEventsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.insightsEvents));
  }

  async doubleClickLinkToEnInInsights(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsights));
  }

  async longPressLinkToEnInInsights(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsights));
  }

  async expectLinkToEnInInsightsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInInsights), expected, timeoutMs);
  }

  async expectLinkToEnInInsightsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInInsights), substring, timeoutMs);
  }

  async expectLinkToEnInInsightsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInInsights), value, timeoutMs);
  }

  async expectLinkToEnInInsightsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInInsights), timeoutMs);
  }

  async expectLinkToEnInInsightsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInInsights), count, timeoutMs);
  }

  async scrollLinkToEnInInsightsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInInsights));
  }

  async doubleClickLinkToEnInNewsroom(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInNewsroom));
  }

  async longPressLinkToEnInNewsroom(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInNewsroom));
  }

  async expectLinkToEnInNewsroomHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInNewsroom), expected, timeoutMs);
  }

  async expectLinkToEnInNewsroomContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInNewsroom), substring, timeoutMs);
  }

  async expectLinkToEnInNewsroomValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInNewsroom), value, timeoutMs);
  }

  async expectLinkToEnInNewsroomEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInNewsroom), timeoutMs);
  }

  async expectLinkToEnInNewsroomCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInNewsroom), count, timeoutMs);
  }

  async scrollLinkToEnInNewsroomIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInNewsroom));
  }

  async doubleClickLinkToEnInEvents(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInEvents));
  }

  async longPressLinkToEnInEvents(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInEvents));
  }

  async expectLinkToEnInEventsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInEvents), expected, timeoutMs);
  }

  async expectLinkToEnInEventsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInEvents), substring, timeoutMs);
  }

  async expectLinkToEnInEventsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInEvents), value, timeoutMs);
  }

  async expectLinkToEnInEventsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInEvents), timeoutMs);
  }

  async expectLinkToEnInEventsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInEvents), count, timeoutMs);
  }

  async scrollLinkToEnInEventsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInEvents));
  }

  async doubleClickLinkToEnInLivestream(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInLivestream));
  }

  async longPressLinkToEnInLivestream(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInLivestream));
  }

  async expectLinkToEnInLivestreamHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInLivestream), expected, timeoutMs);
  }

  async expectLinkToEnInLivestreamContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInLivestream), substring, timeoutMs);
  }

  async expectLinkToEnInLivestreamValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInLivestream), value, timeoutMs);
  }

  async expectLinkToEnInLivestreamEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInLivestream), timeoutMs);
  }

  async expectLinkToEnInLivestreamCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInLivestream), count, timeoutMs);
  }

  async scrollLinkToEnInLivestreamIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInLivestream));
  }

  async doubleClickLinkToEnInAboutUsSpectrum(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSpectrum));
  }

  async longPressLinkToEnInAboutUsSpectrum(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSpectrum));
  }

  async expectLinkToEnInAboutUsSpectrumHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSpectrum), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSpectrum), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSpectrum), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSpectrum), timeoutMs);
  }

  async expectLinkToEnInAboutUsSpectrumCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSpectrum), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsSpectrumIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSpectrum));
  }

  async longPressSupportButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.supportButton));
  }

  async expectSupportButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.supportButton), expected, timeoutMs);
  }

  async expectSupportButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.supportButton), substring, timeoutMs);
  }

  async expectSupportButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.supportButton), value, timeoutMs);
  }

  async expectSupportButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.supportButton), timeoutMs);
  }

  async expectSupportButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.supportButton), count, timeoutMs);
  }

  async scrollSupportButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.supportButton));
  }

  async doubleClickLinkToEnInSupportServiceRepair(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportServiceRepair));
  }

  async longPressLinkToEnInSupportServiceRepair(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportServiceRepair));
  }

  async expectLinkToEnInSupportServiceRepairHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInSupportServiceRepair), expected, timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInSupportServiceRepair), substring, timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInSupportServiceRepair), value, timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInSupportServiceRepair), timeoutMs);
  }

  async expectLinkToEnInSupportServiceRepairCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInSupportServiceRepair), count, timeoutMs);
  }

  async scrollLinkToEnInSupportServiceRepairIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportServiceRepair));
  }

  async doubleClickLinkToEnInSearch(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSearch));
  }

  async longPressLinkToEnInSearch(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSearch));
  }

  async expectLinkToEnInSearchHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInSearch), expected, timeoutMs);
  }

  async expectLinkToEnInSearchContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInSearch), substring, timeoutMs);
  }

  async expectLinkToEnInSearchValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInSearch), value, timeoutMs);
  }

  async expectLinkToEnInSearchEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInSearch), timeoutMs);
  }

  async expectLinkToEnInSearchCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInSearch), count, timeoutMs);
  }

  async scrollLinkToEnInSearchIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSearch));
  }

  async doubleClickLinkToEnInSupportTools(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportTools));
  }

  async longPressLinkToEnInSupportTools(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportTools));
  }

  async expectLinkToEnInSupportToolsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInSupportTools), expected, timeoutMs);
  }

  async expectLinkToEnInSupportToolsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInSupportTools), substring, timeoutMs);
  }

  async expectLinkToEnInSupportToolsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInSupportTools), value, timeoutMs);
  }

  async expectLinkToEnInSupportToolsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInSupportTools), timeoutMs);
  }

  async expectLinkToEnInSupportToolsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInSupportTools), count, timeoutMs);
  }

  async scrollLinkToEnInSupportToolsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportTools));
  }

  async doubleClickLinkToEnInShureAcademy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInShureAcademy));
  }

  async longPressLinkToEnInShureAcademy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInShureAcademy));
  }

  async expectLinkToEnInShureAcademyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInShureAcademy), expected, timeoutMs);
  }

  async expectLinkToEnInShureAcademyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInShureAcademy), substring, timeoutMs);
  }

  async expectLinkToEnInShureAcademyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInShureAcademy), value, timeoutMs);
  }

  async expectLinkToEnInShureAcademyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInShureAcademy), timeoutMs);
  }

  async expectLinkToEnInShureAcademyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInShureAcademy), count, timeoutMs);
  }

  async scrollLinkToEnInShureAcademyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInShureAcademy));
  }

  async doubleClickLinkToEnInSupportDownloadsSoftwareFirmwareArchive(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async longPressLinkToEnInSupportDownloadsSoftwareFirmwareArchive(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), expected, timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), substring, timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), value, timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), timeoutMs);
  }

  async expectLinkToEnInSupportDownloadsSoftwareFirmwareArchiveCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive), count, timeoutMs);
  }

  async scrollLinkToEnInSupportDownloadsSoftwareFirmwareArchiveIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportDownloadsSoftwareFirmwareArchive));
  }

  async doubleClickLinkToEnInSupportWarranty(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportWarranty));
  }

  async longPressLinkToEnInSupportWarranty(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportWarranty));
  }

  async expectLinkToEnInSupportWarrantyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInSupportWarranty), expected, timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInSupportWarranty), substring, timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInSupportWarranty), value, timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInSupportWarranty), timeoutMs);
  }

  async expectLinkToEnInSupportWarrantyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInSupportWarranty), count, timeoutMs);
  }

  async scrollLinkToEnInSupportWarrantyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportWarranty));
  }

  async doubleClickLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async longPressLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), expected, timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), substring, timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), value, timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), timeoutMs);
  }

  async expectLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf), count, timeoutMs);
  }

  async scrollLinkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdfIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsContentFilesShureComPublicationsOverviewEnSupplierPartnershipHandbookPdf));
  }

  async doubleClickLinkToEnInAboutUsSecurityLinkToEnInAboutUsSecuri(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurityLinkToEnInAboutUsSecuri));
  }

  async longPressLinkToEnInAboutUsSecurityLinkToEnInAboutUsSecuri(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurityLinkToEnInAboutUsSecuri));
  }

  async expectLinkToEnInAboutUsSecurityLinkToEnInAboutUsSecuriHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurityLinkToEnInAboutUsSecuri), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityLinkToEnInAboutUsSecuriText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurityLinkToEnInAboutUsSecuri), expected, timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityLinkToEnInAboutUsSecuriContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurityLinkToEnInAboutUsSecuri), substring, timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityLinkToEnInAboutUsSecuriValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurityLinkToEnInAboutUsSecuri), value, timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityLinkToEnInAboutUsSecuriEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurityLinkToEnInAboutUsSecuri), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityLinkToEnInAboutUsSecuriDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurityLinkToEnInAboutUsSecuri), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityLinkToEnInAboutUsSecuriChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurityLinkToEnInAboutUsSecuri), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityLinkToEnInAboutUsSecuriUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurityLinkToEnInAboutUsSecuri), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityLinkToEnInAboutUsSecuriFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurityLinkToEnInAboutUsSecuri), timeoutMs);
  }

  async expectLinkToEnInAboutUsSecurityLinkToEnInAboutUsSecuriCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurityLinkToEnInAboutUsSecuri), count, timeoutMs);
  }

  async scrollLinkToEnInAboutUsSecurityLinkToEnInAboutUsSecuriIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInAboutUsSecurityLinkToEnInAboutUsSecuri));
  }

  async doubleClickLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async longPressLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), expected, timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), substring, timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), value, timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), timeoutMs);
  }

  async expectLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs), count, timeoutMs);
  }

  async scrollLinkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsServiceShureComSContactUsLanguageEnUsRegionEnUs));
  }

  async doubleClickLinkToEnInSupportLinkToEnInSupport(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportLinkToEnInSupport));
  }

  async longPressLinkToEnInSupportLinkToEnInSupport(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportLinkToEnInSupport));
  }

  async expectLinkToEnInSupportLinkToEnInSupportHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInSupportLinkToEnInSupport), expected, timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInSupportLinkToEnInSupport), substring, timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInSupportLinkToEnInSupport), value, timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInSupportLinkToEnInSupport), timeoutMs);
  }

  async expectLinkToEnInSupportLinkToEnInSupportCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInSupportLinkToEnInSupport), count, timeoutMs);
  }

  async scrollLinkToEnInSupportLinkToEnInSupportIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInSupportLinkToEnInSupport));
  }

  async doubleClickLinkToHttpsWwwFacebookComShureinc(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async longPressLinkToHttpsWwwFacebookComShureinc(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async expectLinkToHttpsWwwFacebookComShureincHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwFacebookComShureinc), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwFacebookComShureinc), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwFacebookComShureinc), value, timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwFacebookComShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwFacebookComShureincCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwFacebookComShureinc), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwFacebookComShureincIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwFacebookComShureinc));
  }

  async doubleClickLinkToHttpsTwitterComShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsTwitterComShure));
  }

  async longPressLinkToHttpsTwitterComShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsTwitterComShure));
  }

  async expectLinkToHttpsTwitterComShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToHttpsTwitterComShure), expected, timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToHttpsTwitterComShure), substring, timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToHttpsTwitterComShure), value, timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToHttpsTwitterComShure), timeoutMs);
  }

  async expectLinkToHttpsTwitterComShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToHttpsTwitterComShure), count, timeoutMs);
  }

  async scrollLinkToHttpsTwitterComShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsTwitterComShure));
  }

  async doubleClickLinkToHttpsWwwInstagramComShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwInstagramComShure));
  }

  async longPressLinkToHttpsWwwInstagramComShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwInstagramComShure));
  }

  async expectLinkToHttpsWwwInstagramComShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwInstagramComShure), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwInstagramComShure), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwInstagramComShure), value, timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwInstagramComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwInstagramComShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwInstagramComShure), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwInstagramComShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwInstagramComShure));
  }

  async doubleClickLinkToHttpsWwwLinkedinComCompanyShureIncorporated(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async longPressLinkToHttpsWwwLinkedinComCompanyShureIncorporated(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), value, timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), timeoutMs);
  }

  async expectLinkToHttpsWwwLinkedinComCompanyShureIncorporatedCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwLinkedinComCompanyShureIncorporatedIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwLinkedinComCompanyShureIncorporated));
  }

  async doubleClickLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async longPressLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), expected, timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), substring, timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), value, timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), timeoutMs);
  }

  async expectLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw), count, timeoutMs);
  }

  async scrollLinkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPwIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsOpenSpotifyComUserShureArtistsSiOqSwAlYTpuUwHapu9tzPw));
  }

  async doubleClickLinkToHttpsWwwYoutubeComUserShureinc(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async longPressLinkToHttpsWwwYoutubeComUserShureinc(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwYoutubeComUserShureinc), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwYoutubeComUserShureinc), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwYoutubeComUserShureinc), value, timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwYoutubeComUserShureinc), timeoutMs);
  }

  async expectLinkToHttpsWwwYoutubeComUserShureincCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwYoutubeComUserShureinc), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwYoutubeComUserShureincIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwYoutubeComUserShureinc));
  }

  async doubleClickLinkToHttpsWwwTiktokComShure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwTiktokComShure));
  }

  async longPressLinkToHttpsWwwTiktokComShure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwTiktokComShure));
  }

  async expectLinkToHttpsWwwTiktokComShureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwTiktokComShure), expected, timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwTiktokComShure), substring, timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwTiktokComShure), value, timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwTiktokComShure), timeoutMs);
  }

  async expectLinkToHttpsWwwTiktokComShureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwTiktokComShure), count, timeoutMs);
  }

  async scrollLinkToHttpsWwwTiktokComShureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToHttpsWwwTiktokComShure));
  }

  async doubleClickLinkToEnInLegalPrivacy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInLegalPrivacy));
  }

  async longPressLinkToEnInLegalPrivacy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInLegalPrivacy));
  }

  async expectLinkToEnInLegalPrivacyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInLegalPrivacy), expected, timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInLegalPrivacy), substring, timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInLegalPrivacy), value, timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInLegalPrivacy), timeoutMs);
  }

  async expectLinkToEnInLegalPrivacyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInLegalPrivacy), count, timeoutMs);
  }

  async scrollLinkToEnInLegalPrivacyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInLegalPrivacy));
  }

  async doubleClickLinkToEnInLegalTermsAndConditionsOfWebsiteUse(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async longPressLinkToEnInLegalTermsAndConditionsOfWebsiteUse(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), expected, timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), substring, timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), value, timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), timeoutMs);
  }

  async expectLinkToEnInLegalTermsAndConditionsOfWebsiteUseCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse), count, timeoutMs);
  }

  async scrollLinkToEnInLegalTermsAndConditionsOfWebsiteUseIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInLegalTermsAndConditionsOfWebsiteUse));
  }

  async doubleClickLinkToEnInLegal(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInLegal));
  }

  async longPressLinkToEnInLegal(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInLegal));
  }

  async expectLinkToEnInLegalHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInLegal), expected, timeoutMs);
  }

  async expectLinkToEnInLegalContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInLegal), substring, timeoutMs);
  }

  async expectLinkToEnInLegalValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInLegal), value, timeoutMs);
  }

  async expectLinkToEnInLegalEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInLegal), timeoutMs);
  }

  async expectLinkToEnInLegalCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInLegal), count, timeoutMs);
  }

  async scrollLinkToEnInLegalIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInLegal));
  }

  async doubleClickLinkToEnInLegalImprint(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInLegalImprint));
  }

  async longPressLinkToEnInLegalImprint(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInLegalImprint));
  }

  async expectLinkToEnInLegalImprintHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ConferencingPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ConferencingPage.L.linkToEnInLegalImprint), expected, timeoutMs);
  }

  async expectLinkToEnInLegalImprintContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ConferencingPage.L.linkToEnInLegalImprint), substring, timeoutMs);
  }

  async expectLinkToEnInLegalImprintValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ConferencingPage.L.linkToEnInLegalImprint), value, timeoutMs);
  }

  async expectLinkToEnInLegalImprintEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ConferencingPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ConferencingPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ConferencingPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ConferencingPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ConferencingPage.L.linkToEnInLegalImprint), timeoutMs);
  }

  async expectLinkToEnInLegalImprintCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ConferencingPage.L.linkToEnInLegalImprint), count, timeoutMs);
  }

  async scrollLinkToEnInLegalImprintIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ConferencingPage.L.linkToEnInLegalImprint));
  }

}
