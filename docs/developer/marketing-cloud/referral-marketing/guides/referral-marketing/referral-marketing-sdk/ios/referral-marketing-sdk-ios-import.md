---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b171938b16e39359bdc67ae6b0a7e4531131deeeedc4ffac9241eef10b8d95bf
title: Integrate Referral Mobile iOS SDK into Loyalty Management Mobile iOS SDK
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/referral-marketing-sdk/ios/referral-marketing-sdk-ios-import.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/referral-marketing-sdk-ios-import.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae04ca07a5727c2585e26e3583af1b93accf09a3a4d226fdfe5c20797a354b01
products:
  - Marketing
---

# Integrate Referral Mobile iOS SDK into Loyalty Management Mobile iOS SDK

Import the Referral Mobile iOS SDK into the existing Loyalty Management Mobile iOS SDK by adding it as an external dependency.

|Required Editions|
|-----------------|
|Available in: all editions that have Referral Marketing enabled|

1.  Open the `LoyaltyMobileSDK-iOS` project in Xcode.

2.  Go to **File** | **Swift Packages** | **Add Package Dependency**.

3.  Enter the repository URL: `https://github.com/salesforce-misc/ReferralMobileSDK-iOS`, or if you’ve cloned the repository, click **Add Local**, and then select the local `ReferralMobileSDK-iOS` folder.

4.  Select a version, and click **Add Package** and on the confirmation window, click **Add Package**.

5.  To import the `ReferralMobileSDK-iOS` module into your Swift file, open the swift file where you want to use `ReferralMobileSDK-iOS`, and to the first line of code, add:

    `import ReferralMobileSDK`


You can now use the classes, structures, and protocols in the `ReferralMobileSDK-iOS` module to extend, and manage the referral program feature in the `MyNTORewards` sample app.

