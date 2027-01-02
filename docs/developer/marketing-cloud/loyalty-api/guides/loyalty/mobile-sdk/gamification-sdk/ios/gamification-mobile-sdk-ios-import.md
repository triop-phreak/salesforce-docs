---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db03cfd279336f39ab399e98f3c80b5b299df0e6ad60f3c5ca90f54673986967
title: Integrate Gamification Mobile iOS SDK into Loyalty Management Mobile iOS SDK
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/gamification-sdk/ios/gamification-mobile-sdk-ios-import.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/gamification-mobile-sdk-ios-import.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 12f04ac1f3cebc6e80ec7cfcccb769978d65ca7ee2024ac9333a3fb168cf1cd3
products:
  - Loyalty Management
---

# Integrate Gamification Mobile iOS SDK into Loyalty Management Mobile iOS SDK

Import the Gamification Mobile iOS SDK into the existing Loyalty Management Mobile iOS SDK by adding it as an external dependency.

|Required Editions|
|-----------------|
|Available in: all editions that have Loyalty Management enabled|

1.  Open the `LoyaltyMobileSDK-iOS` project in Xcode.

2.  Go to **File** | **Swift Packages** | **Add Package Dependency**.

3.  Enter the repository URL: `https://github.com/loyaltysampleapp/GamificationMobileSDK-iOS`, or if you’ve cloned the repository, click **Add Local**, and then select the local `GamificationMobileSDK-iOS` folder.

4.  Select a version, and click **Add Package** and on the confirmation window, click **Add Package**.

5.  To import the `GamificationMobileSDK-iOS` module into your Swift file, open the swift file where you want to use `GamificationMobileSDK-iOS`, and to the first line of code, add:

    `import GamificationMobileSDK-iOS`


You can now use the classes, structures, and protocols in the `GamificationMobileSDK-iOS` module to extend and manage the gamification features in the `MyNTORewards` sample app.

