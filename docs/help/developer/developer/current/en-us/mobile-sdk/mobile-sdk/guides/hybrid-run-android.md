---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6fcab4636387c36ba3bcd202308db391b985c5cb6bb5b8afc74b8bf799a6abee
title: Build and Run Your Hybrid App on Android
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/hybrid-run-android.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/hybrid-run-android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c7a44c41e98fde6f2baaf8b66b2fb92df765c2d3c3e25ec6270182f776bb87aa
products:
  - Mobile App
---
# Build and Run Your Hybrid App on Android

Before building, be sure that you’ve installed Android Studio, including Android SDK and at least one Android emulator. Refer to the Android requirements for Mobile SDK to make sure you install the correct versions of the Android components.

After you’ve run `cordova prepare`, build and run the project.

To run the app in Android Studio:

1.  Launch Android Studio.

2.  From the welcome screen, select **Import project (Eclipse ADT, Gradle, etc.)**. Or, if Android Studio is already running, select **File** | **New** | **Import Project**.

3.  Select `<*your_project_dir*>/platforms/android` and click **OK**. If you’re prompted to use the Gradle wrapper, accept the prompt.

4.  After the build finishes, select the `android` target and click **Run ‘android’** from either the menu or the toolbar.

5.  Select a connected Android device or emulator.

**important:** If Android Studio offers to update your Gradle wrapper version, accept the offer. After the process finishes, Android Studio automatically re-imports your project.



