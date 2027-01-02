---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3a37987d12a3a3ca78b7fff83679be903c6248a7cf90e17e81b419b0702435d
title: Clone and Import Referral Mobile SDK for Android
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/referral-marketing-sdk/android/referral-marketing-sdk-android-clone-import.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/referral-marketing-sdk-android-clone-import.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1d30c7b6283e3bc96a583c87f375dfc48f4c72b299ea209921243c52e2dffa3
products:
  - Marketing
---

# Clone and Import Referral Mobile SDK for Android

Clone the GitHub repository for the Referral Mobile Android SDK to copy the code base and revision history of the repository to your local computer. After you clone the repository, import the Referral Mobile Android SDK in Android Studio to automatically download and manage external dependencies.

|Required Editions|
|-----------------|
|Available in: all editions that have Referral Marketing enabled|

1.  Go to the [Referral Mobile SDK Android](https://github.com/loyaltysampleapp/ReferralMobileSDK-Android) repository.

2.  To copy the repository URL to your clipboard, click **Code**, and then click ![Copy to Clipboard icon on Git Hub](https://developer.salesforce.com/media/referral-marketing/copytoclipboard_icon.png).

3.  Open Terminal, and go to the directory where you want to clone the repository.

4.  Enter `git clone https://github.com/loyaltysampleapp/ReferralMobileSDK-Android`.

5.  Press Enter and wait for the repository to clone.

6.  Unzip the `ReferralMobileSDK-Android` package that you downloaded.

7.  Open Android Studio.

8.  Go to **File** | **New** | **Import Project**, and then select the `ReferralMobileSDK-Android` folder.

9.  Click **Open**.

10. Open the SDK files and ensure that the files include the appropriate SDK packages.

    **note:** If the sync fails, disconnect the VPN to ensure there’s no blocker when downloading the dependencies, and then resync.


You can now use the classes and interfaces in the `ReferralMobileSDK-Android` module to manage and customize the referral program feature in your application.

