---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 383300361b00f5c5fe57c0dac7a64e99546a82ab7de3f7b39e1bc5eb85ce5977
title: Integrate Referral Mobile Android SDK into Loyalty Management Mobile Android SDK
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/referral-marketing-sdk/android/referral-marketing-sdk-android-import.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/referral-marketing-sdk-android-import.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a1d574bde1925d0de78e83bd7666edc81dfa3c3244783195c7b0ff25c54d1033
products:
  - Marketing
---

# Integrate Referral Mobile Android SDK into Loyalty Management Mobile Android SDK

To integrate the Referral Mobile Android SDK into the existing Loyalty Management Mobile Android SDK, add it as an external dependency.

|Required Editions|
|-----------------|
|Available in: all editions that have Referral Marketing enabled|

1.  Open Terminal, and go to the `LoyaltyMobileSDK-Android` folder.

2.  Run these commands:

    `git submodule add git@github.com:loyaltysampleapp/ReferralMobileSDK-Android.git`

    `git submodule sync`

    `git submodule update`

    `cd ReferralMobileSDK-Android`

    `git submodule update --init --recursive --remote`

3.  Open the `LoyaltyMobileSDK-Android` project in Android Studio.

4.  Click **Open**.

5.  Open the `SampleApps/MyNTORewards/build.gradle` file, and under Dependencies block, to the first line of Dependencies, add:

    `implementation(project(":ReferralMobileSDK-Android:ReferralMobileSDK"))`

6.  Open the `SampleApps/MyNTORewards/connectedapp.properties` file and modify the properties of the connected app as per your org.

7.  Click **Sync Now**.

8.  Open the SDK files and ensure that the files include the appropriate SDK packages.

    **note:** If the sync fails, disconnect the VPN to ensure there’s no blocker when downloading the dependencies, and then resync.

9.  To add the Referral SDK package, include this code snippet in your code.

    `` `import com.salesforce.referral.api.* ``

    `import com.salesforce.referral.entities.*`

    `import com.salesforce.referral.repository.*`

    `` import com.salesforce.referral.utils.*` ``


You can now use the classes and interfaces in the `ReferralMobileSDK-Android` module to extend and manage the referral program feature in the MyNTORewards sample app.

