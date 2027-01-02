---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c46cb7ff8cee7fb0899ef3dcdcf14f5a0c74c952b6dc31ac424e91c04b06aaec
title: Integrate Gamification Mobile Android SDK into Loyalty Management Mobile Android SDK
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/gamification-sdk/android/gamification-mobile-sdk-android-import.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/gamification-mobile-sdk-android-import.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a384295a75b11df9e36583003beba5ba9291d455adcf3da65fa4740f8a61e21
products:
  - Loyalty Management
---

# Integrate Gamification Mobile Android SDK into Loyalty Management Mobile Android SDK

To integrate the Gamification Mobile Android SDK into the existing Loyalty Management Mobile Android SDK, add it as an external dependency.

|Required Editions|
|-----------------|
|Available in: all editions that have Loyalty Management enabled|

1.  Open Terminal, and go to the `LoyaltyMobileSDK-Android` folder.

2.  Run these commands:

    `git submodule add git@github.com:loyaltysampleapp/GamificationMobileSDK-Android.git`

    `git submodule sync`

    `git submodule update`

    `cd GamificationMobileSDK-Android`

    `git submodule update --init --recursive --remote`

3.  Open the `LoyaltyMobileSDK-Android` project in Android Studio.

4.  Click **Open**.

5.  Open the `SampleApps/MyNTORewards/build.gradle` file, and under Dependencies block, to the first line of Dependencies, add:

    `implementation(project(":GamificationMobileSDK-Android:GamificationMobileSDK"))`

6.  Open the `SampleApps/MyNTORewards/connectedapp.properties.sample` file and modify the properties of the connected app as per your org.

7.  Click **Sync Now**.

8.  Open the SDK files and ensure that the files include the appropriate SDK packages.

    **note:** If the sync fails, disconnect the VPN to ensure there’s no blocker when downloading the dependencies, and then resync.

9.  To add the gamification SDK package, include this code snippet in your code.

    `` `import com.salesforce.gamification.api.* ``

    `import com.salesforce.gamification.model.*`

    `import com.salesforce.gamification.repository.*`

    `` import com.salesforce.gamification.utilities.*` ``


You can now use the classes and interfaces in the `GamificationMobileSDK-Android` module to extend and manage the gamification features in the MyNTORewards sample app.

