---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f705040ce7b7f03d00ec2d1e8b929ba7b45b950709b8b7097033d25c572b4fc
title: Clone and Import Referral Mobile SDK for iOS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/referral-marketing-sdk/ios/referral-marketing-sdk-ios-clone-import.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/referral-marketing-sdk-ios-clone-import.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c7a456da7168c5f18344948c0a62a66794408275491a429666b9b0be9756e38
products:
  - Marketing
---

# Clone and Import Referral Mobile SDK for iOS

Clone the Referral Mobile iOS SDK GitHub repository to copy the code base and revision history to your local computer. After you clone the repository, import the Referral Mobile iOS SDK in an Xcode project.

|Required Editions|
|-----------------|
|Available in: all editions that have Referral Marketing enabled|

1.  Go to the [Referral Mobile SDK iOS repository](https://github.com/salesforce-misc/ReferralMobileSDK-iOS).

2.  To copy the repository URL to your clipboard, click **Code**, and then click ![Copy To Clip](https://developer.salesforce.com/media/referral-marketing/copytoclipboard_icon.png).

3.  Open Terminal, and go to the directory where you want to clone the repository.

4.  Enter `git clone https://github.com/salesforce-misc/ReferralMobileSDK-iOS`.

5.  Press Enter and wait for the repository to clone.

6.  Open the project where you want to import `ReferralMobileSDK-iOS` in Xcode.

7.  Go to **File** | **Swift Packages** | **Add Package Dependency**.

8.  Click **Add Local**, and then select the local `ReferralMobileSDK-iOS` folder.

9.  Select a version, and click **Add Package** and on the confirmation window, click **Add Package**.

10. To import the `ReferralMobileSDK-iOS` module into your Swift file, open the swift file where you want to use `ReferralMobileSDK-iOS`, and to the first line of code, add:

    `import ReferralMobileSDK`


You can now use the classes, structures, and protocols in the `ReferralMobileSDK-iOS` module to manage and customize the referral program feature in your mobile application.

