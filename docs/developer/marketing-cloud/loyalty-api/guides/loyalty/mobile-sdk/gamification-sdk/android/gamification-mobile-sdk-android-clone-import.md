---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a537a1674065f2dcfdbffb44de960aaa2dda22c73174fe56af5ec0ff0362c10
title: Clone and Import Gamification Mobile SDK for Android
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/gamification-sdk/android/gamification-mobile-sdk-android-clone-import.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/gamification-mobile-sdk-android-clone-import.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1443d72a23bce14ee966701f57668fcde3642cfc5f9cba3be7249977e5fd6a96
products:
  - Loyalty Management
---

# Clone and Import Gamification Mobile SDK for Android

Clone the GitHub repository to copy the code base and revision history of the repository to your local computer. After you clone the mobile SDK for Android repository, import Gamification Mobile Android SDK in Android Studio to automatically download and manage external dependencies.

|Required Editions|
|-----------------|
|Available in: all editions that have Loyalty Management enabled|

1.  Go to the [Gamification Mobile SDK Android repository](https://github.com/salesforce-misc/GamificationMobileSDK-Android).

2.  To copy the repository URL to your clipboard, click **Code**, and then click ![Copy to Clipboard icon on Git Hub](https://developer.salesforce.com/media/loyalty-api/copytoclipboard_icon.png).

3.  Open Terminal, and go to the directory where you want to clone the repository.

4.  Enter `git clone https://github.com/loyaltysampleapp/GamificationMobileSDK-Android`.

5.  Press Enter and wait for the repository to clone.

6.  Unzip the `GamificationMobileSDK-Android` package that you downloaded.

7.  Open Android Studio.

8.  Go to **File** | **New** | **Import Project**, and then select the `GamificationMobileSDK-Android` folder.

9.  Click **Open**.

10. Open the SDK files and ensure that the files include the appropriate SDK packages.

    **note:** If the sync fails, disconnect the VPN to ensure there’s no blocker when downloading the dependencies, and then resync.


You can now use the classes and interfaces in the `GamificationMobileSDK-Android` module to manage and customize the gamification features in your application.

