import { test as base, expect } from "@automation-ai/web-support/fixtures";
import { AccessoriesPage } from "../pageobjects/AccessoriesPage";
import { AudioProfessionalsPage } from "../pageobjects/AudioProfessionalsPage";
import { AudioSoftwarePage } from "../pageobjects/AudioSoftwarePage";
import { ConferencingPage } from "../pageobjects/ConferencingPage";
import { ContentCreationPage } from "../pageobjects/ContentCreationPage";
import { EarphonesPage } from "../pageobjects/EarphonesPage";
import { EnterprisePage } from "../pageobjects/EnterprisePage";
import { GovernmentSolutionsPage } from "../pageobjects/GovernmentSolutionsPage";
import { HomePage } from "../pageobjects/HomePage";
import { InEarMonitoringPage } from "../pageobjects/InEarMonitoringPage";
import { LiveStreamingMicrophonesPage } from "../pageobjects/LiveStreamingMicrophonesPage";
import { MicrophonesForMusiciansPage } from "../pageobjects/MicrophonesForMusiciansPage";
import { MicrophonesForVocalistsPage } from "../pageobjects/MicrophonesForVocalistsPage";
import { MicrophonesPage } from "../pageobjects/MicrophonesPage";
import { NetworkedLoudspeakersPage } from "../pageobjects/NetworkedLoudspeakersPage";
import { PartnerLocatorPage } from "../pageobjects/PartnerLocatorPage";
import { ProductsPage } from "../pageobjects/ProductsPage";
import { SpecialOffersPage } from "../pageobjects/SpecialOffersPage";
import { VideoConferencingPage } from "../pageobjects/VideoConferencingPage";
import { WirelessMicrophoneSystemsPage } from "../pageobjects/WirelessMicrophoneSystemsPage";

type AppFixtures = {
  accessoriesPage: AccessoriesPage;
  audioProfessionalsPage: AudioProfessionalsPage;
  audioSoftwarePage: AudioSoftwarePage;
  conferencingPage: ConferencingPage;
  contentCreationPage: ContentCreationPage;
  earphonesPage: EarphonesPage;
  enterprisePage: EnterprisePage;
  governmentSolutionsPage: GovernmentSolutionsPage;
  homePage: HomePage;
  inEarMonitoringPage: InEarMonitoringPage;
  liveStreamingMicrophonesPage: LiveStreamingMicrophonesPage;
  microphonesForMusiciansPage: MicrophonesForMusiciansPage;
  microphonesForVocalistsPage: MicrophonesForVocalistsPage;
  microphonesPage: MicrophonesPage;
  networkedLoudspeakersPage: NetworkedLoudspeakersPage;
  partnerLocatorPage: PartnerLocatorPage;
  productsPage: ProductsPage;
  specialOffersPage: SpecialOffersPage;
  videoConferencingPage: VideoConferencingPage;
  wirelessMicrophoneSystemsPage: WirelessMicrophoneSystemsPage;
};

export const test = base.extend<AppFixtures>({
  accessoriesPage: async ({ page }, use) => {
    await use(new AccessoriesPage(page));
  },
  audioProfessionalsPage: async ({ page }, use) => {
    await use(new AudioProfessionalsPage(page));
  },
  audioSoftwarePage: async ({ page }, use) => {
    await use(new AudioSoftwarePage(page));
  },
  conferencingPage: async ({ page }, use) => {
    await use(new ConferencingPage(page));
  },
  contentCreationPage: async ({ page }, use) => {
    await use(new ContentCreationPage(page));
  },
  earphonesPage: async ({ page }, use) => {
    await use(new EarphonesPage(page));
  },
  enterprisePage: async ({ page }, use) => {
    await use(new EnterprisePage(page));
  },
  governmentSolutionsPage: async ({ page }, use) => {
    await use(new GovernmentSolutionsPage(page));
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  inEarMonitoringPage: async ({ page }, use) => {
    await use(new InEarMonitoringPage(page));
  },
  liveStreamingMicrophonesPage: async ({ page }, use) => {
    await use(new LiveStreamingMicrophonesPage(page));
  },
  microphonesForMusiciansPage: async ({ page }, use) => {
    await use(new MicrophonesForMusiciansPage(page));
  },
  microphonesForVocalistsPage: async ({ page }, use) => {
    await use(new MicrophonesForVocalistsPage(page));
  },
  microphonesPage: async ({ page }, use) => {
    await use(new MicrophonesPage(page));
  },
  networkedLoudspeakersPage: async ({ page }, use) => {
    await use(new NetworkedLoudspeakersPage(page));
  },
  partnerLocatorPage: async ({ page }, use) => {
    await use(new PartnerLocatorPage(page));
  },
  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },
  specialOffersPage: async ({ page }, use) => {
    await use(new SpecialOffersPage(page));
  },
  videoConferencingPage: async ({ page }, use) => {
    await use(new VideoConferencingPage(page));
  },
  wirelessMicrophoneSystemsPage: async ({ page }, use) => {
    await use(new WirelessMicrophoneSystemsPage(page));
  },
});

export { expect };
