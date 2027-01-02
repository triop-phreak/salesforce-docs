---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aadbcf18aa1b3f6f79d538994055382e99e0459a8fe0816b0d54140618c085a3
title: Clone and Import Gamification Mobile SDK for iOS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/gamification-sdk/ios/gamification-mobile-sdk-ios-clone-import.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/gamification-mobile-sdk-ios-clone-import.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 99d944bb502a91684cbba30c53057d561fedd96d082713677a40019fb579b3f9
products:
  - Loyalty Management
---

# Clone and Import Gamification Mobile SDK for iOS

Clone the Gamification Mobile iOS SDK GitHub repository to copy the code base and revision history of the repository to your local computer. After you clone the repository, import Gamification Mobile iOS SDK in an Xcode project.

|Required Editions|
|-----------------|
|Available in: all editions that have Loyalty Management enabled|

1.  Go to the [Gamification Mobile SDK iOS repository](https://github.com/salesforce-misc/GamificationMobileSDK-iOS).

2.  To copy the repository URL to your clipboard, click **Code**, and then click ![Copy to Clipboard icon on Git Hub](https://developer.salesforce.com/media/loyalty-api/copytoclipboard_icon.png).

3.  Open Terminal, and go to the directory where you want to clone the repository.

4.  Enter `git clone https://github.com/loyaltysampleapp/GamificationMobileSDK-iOS`.

5.  Press Enter and wait for the repository to clone.

6.  Open the project where you want to import `GamificationMobileSDK-iOS` in Xcode.

7.  Go to **File** | **Swift Packages** | **Add Package Dependency**.

8.  Click **Add Local**, and then select the local `GamificationMobileSDK-iOS` folder.

9.  Select a version, and click **Add Package** and on the confirmation window, click **Add Package**.

10. To import the `GamificationMobileSDK-iOS` module into your Swift file, open the swift file where you want to use `GamificationMobileSDK-iOS`, and to the first line of code, add:

    `import GamificationMobileSDK-iOS`


You can now use the classes, structures, and protocols in the `GamificationMobileSDK-iOS` module to manage and customize the gamification features in your mobile application.

