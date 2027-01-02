---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f12895a7c84e80d1cba2a705aed87cfa26573b998f32ed1dd2e09dc86edcfe50
title: Import SDK into Android Studio
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/mobile-sdk-android-import.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-android-import.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b00357b5163889c844eb9039c16e561e2e8f0f1004b8edb09ff38782c47f2421
products:
  - Loyalty Management
---

# Import SDK into Android Studio

After you clone the mobile SDK for Android repository, import Loyalty Management Mobile SDK in Android Studio to automatically download and manage external dependencies.

|Required Editions|
|-----------------|
|Available in: all editions that have Loyalty Management enabled|

1.  Unzip the `LoyaltyMobileSDK-Android` package that you downloaded.

2.  Open Android Studio.

3.  Go to **File** | **New** | **Import Project**, and then select the `LoyaltyMobileSDK-Android` folder.

4.  Click **Open**.

5.  Open the `SampleApps/MyNTORewards/build.gradle` file and under Dependencies block, to the first line of Dependencies, add:

    `{implementation fileTree(dir: 'libs', include: ['*.jar']) implementation project(path: ':Sources') }`

6.  Open the `SampleApps/MyNTORewards/connectedapp.properties.sample` file and modify the properties of the connected app as per your org.

7.  Rename the `connectedapp.properties.sample` file to `connectedapp.properties`.

8.  Click **Sync Now**.

    Android Studio automatically downloads and manages external dependencies for the Mobile SDK and the Sample App.

9.  Open the SDK files and ensure that the files include the appropriate SDK packages.

    **note:** If the sync fails, disconnect the VPN to ensure there’s no blocker when downloading the dependencies, and then resync.

10. Add the code snippet to add the appropriate SDK package:

    `import com.salesforce.loyalty.mobile.sources.forceUtils.* import com.salesforce.loyalty.mobile.sources.loyaltyAPI.* import com.salesforce.loyalty.mobile.sources.loyaltyModels.* import com.salesforce.loyalty.mobile.sources.loyaltyExtensions.*`


You can now use the classes and structures in the LoyaltyMobileSDK-Android module and API references to manage the features in your application.

