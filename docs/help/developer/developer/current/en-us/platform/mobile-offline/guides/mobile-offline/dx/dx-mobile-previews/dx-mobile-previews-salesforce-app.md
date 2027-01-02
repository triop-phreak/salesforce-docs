---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b58aaa1ea9196543543e5830f9cb9641bb3df823e4dceaf2e64e8ca2ae2869af
title: Preview Components in the Salesforce Mobile App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/dx/dx-mobile-previews/dx-mobile-previews-salesforce-app.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-mobile-previews-salesforce-app.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27db64d5e093b8449ef66baa1a8cfa807b5c46266a1a1ff61f66e3e6801a337a
products:
  - Mobile App
---

# Preview Components in the Salesforce Mobile App

To verify your Lightning web components in Salesforce on many devices, use virtual device builds of the Salesforce mobile app. These builds make it possible to run Salesforce on iOS simulators and Android emulators.

You can always inspect your components in Salesforce on physical mobile devices. However, if you’re testing a great variety of models, you could quickly deplete your hardware budget. To test more efficiently, run Salesforce virtual device builds on virtual representations of iOS and Android devices.

Virtual device builds come in packages that you can drop onto a running instance of an iOS simulator or an Android emulator. To obtain simulators and emulators, install each platform’s development environment: Xcode for iOS, and Android Studio for Android. You can run Salesforce on any supported simulator or emulator provided with these environments. We recommend running the latest version of iOS or Android on your virtual device builds.

Salesforce has tested the Salesforce Android version on Google and Samsung devices, and the iOS version on iPhones and iPads. For a list of tested devices, see [“Requirements for the Salesforce App” in Salesforce Help](https://help.salesforce.com/articleView?id=salesforce_app_requirements.htm).

**tip:** Salesforce mobile app isn’t the only Salesforce app that supports virtual device builds. For example, you can also use the following instructions with Salesforce Field Service.

## Install Xcode and Simulators

If you haven’t installed Xcode, see [Install Xcode](https://developer.salesforce.com/docs/platform/mobile-offline/dx-setup/mobile-extensions-setup-ios-xcode.md#install-xcode). We recommend installing the latest version of Xcode.

After you’ve installed Xcode, verify your system environment. See [Verify Your iOS Setup](https://developer.salesforce.com/docs/platform/mobile-offline/dx-setup/mobile-extensions-setup-ios-xcode.md#verify-your-ios-setup).

## Install Android Studio and Emulators

If you haven’t installed Android Studio and Android emulators, see [Install Android Studio](https://developer.salesforce.com/docs/platform/mobile-offline/dx-setup/mobile-extensions-setup-android-studio.md#install-android-studio).

After you’ve installed Android Studio, verify your system environment. See [Verify Your Android Studio Setup](https://developer.salesforce.com/docs/platform/mobile-offline/dx-setup/mobile-extensions-setup-android-studio.md#verify-your-android-studio-setup).

## Download iOS and Android Mobile App Packages

To obtain virtual device builds, you download the mobile app package files that contain them. For iOS, the package is a ZIP file. For Android, it’s an APK file. The packages are publicly available, don’t require you to log in, and don’t automatically expire. To download packages for other apps (like Salesforce Field Service), substitute the package download URL and the iOS app file name as specified in the other app’s documentation.

**iOS:** Package (ZIP) file download: [sfdc.co/salesforce-mobile-app-ios-simulator](https://sfdc.co/salesforce-mobile-app-ios-simulator). Extracted file name: Chatter.app

**Android:** Package (APK) file download: [sfdc.co/salesforce-mobile-app-android-emulator](https://sfdc.co/salesforce-mobile-app-android-emulator)

## Install iOS and Android Virtual Device Builds

You can use Android builds on Mac and Windows operating systems. You can use iOS builds on Mac. Install the virtual device build on each simulator or emulator you intend to use.

**iOS**

1.  In Finder, unzip the downloaded package file to extract the app file.
2.  Drag the app file from Finder and drop it on a running iOS simulator instance.
3.  On the simulator, find the app’s icon and launch the app.

**Android**

1.  Drag the downloaded APK file from Mac Finder or Windows Explorer and drop it on a running Android emulator instance.
2.  On the emulator, find the app’s icon and launch the app.

## Install Your Component in a Salesforce Org

You can develop Lightning web components in a Salesforce CLI (SFDX) project. If you’re new to SFDX projects for Lightning Web Components, get started quickly with [this Trailhead project](https://trailhead.salesforce.com/content/learn/projects/quick-start-lightning-web-components).

From VS Code, it’s easy to install your component in a scratch org.

1.  In VS Code, enter `Command-Shift-P` or `Ctrl-Shift-P` to launch the Command Palette.
2.  If you don’t have a scratch org:

    1.  In the input field, enter `SFDX: Create a Default Scratch Org`, then click the matching VS Code listing.
    2.  Follow the prompts.
    3.  In the input field, enter `SFDX: Push Source to Default Scratch Org`, then click the matching VS Code listing.
    4.  As always, watch Output in the console panel to verify that everything goes smoothly.

## Verify Your Components

1.  Log in to the org where your component is installed.
2.  Inspect and verify your component’s visibility and appearance in relation to other components.
3.  Inspect the Salesforce web view by attaching Safari (iOS) or Chrome (Android) developer tools to the virtual device.

See [Debug Your Components with Virtual Device Builds](https://developer.salesforce.com/docs/platform/mobile-offline/dx-debug-mobile-components.md) for detailed instructions.

**See Also**

- [Salesforce Help: Salesforce Mobile App](https://help.salesforce.com/articleView?id=salesforce_app.htm)
- [Trailhead: Salesforce Mobile App Customization](https://trailhead.salesforce.com/en/content/learn/modules/salesforce1_mobile_app)
