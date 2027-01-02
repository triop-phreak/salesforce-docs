---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9db52b232c5a5ead42094950c119fd00d7efd387783a0ac6730e5e7e631c27a2
title: Prepare to Install Loyalty Management Mobile SDK
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/mobile-sdk-prerequisites.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-prerequisites.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b48cdf2f4cf7f5725fd2c2491a68e4b1d85f00efcb278b9571810ca1b770dbdb
products:
  - Loyalty Management
---

# Prepare to Install Loyalty Management Mobile SDK

Prepare your org before you install Loyalty Management Mobile SDK. Before you install Loyalty Management Mobile SDK, ensure you have a Salesforce org that has Loyalty Management and Experience Cloud enabled.

|Required Editions|
|-----------------|
|Available in: all editions that have Loyalty Management enabled|

|User Permissions Needed| |
|-----------------------|--|
|To enable experience cloud:|Customize Application|
|To read, create, update, or delete connected apps:|Customize Application. AND. Modify All Data OR. Manage Connected Apps.|
|To create a loyalty program process:|Loyalty Management|

1.  Get a Salesforce [Developer Edition organization](https://developer.salesforce.com/docs/atlas.en-us.noversion.mobile_sdk.meta/mobile_sdk/dev_de.htm)

2.  To use another program, modify the program name in the Loyalty Management Mobile SDK configuration file.

3.  Create an Experience Cloud site user profile for your loyalty program. See [Create Community User Profile](https://help.salesforce.com/s/articleView?id=ind.admin_create_comm_user_profile.htm&type=5)

4.  [Create a connected app](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-connected-app.md)

5.  Create and activate loyalty program processes and process rules for GetMemberPromotions, EnrollInPromotion, and OptOutFromPromotion APIs. See [Create Loyalty Program Processes by Using Promotion Setup](https://help.salesforce.com/s/articleView?id=xcloud.promotion_setup.htm&type=5)

6.  Access the [Loyalty Management Mobile SDK API References for iOS](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-api-reference.md) [Loyalty Management Mobile SDK API References for Android](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-android-api-reference.md)

7.  Review iOS and Android Native requirements, see [Development Prerequisites for iOS and Android](https://developer.salesforce.com/docs/atlas.en-us.mobile_sdk.meta/mobile_sdk/dev_prereq.htm)

8.  Install the required iOS and Android software. See [iOS Basic Requirements](https://developer.salesforce.com/docs/atlas.en-us.noversion.mobile_sdk.meta/mobile_sdk/ios_requirements.htm) [Native Android Requirements](https://developer.salesforce.com/docs/atlas.en-us.noversion.mobile_sdk.meta/mobile_sdk/android_requirements.htm)

9.  To set up the Loyalty Management Sample App for Mobile SDK in Android Studio, see [Setting Up Sample Projects in Android Studio](https://developer.salesforce.com/docs/atlas.en-us.noversion.mobile_sdk.meta/mobile_sdk/android_project_setup.htm)


