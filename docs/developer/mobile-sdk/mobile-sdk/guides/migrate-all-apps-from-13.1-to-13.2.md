---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a328494fda61e658f5487dd392b33e16f01e43862296ffafc9b99e724e660a07
title: Migrate All Apps from 13.1 to 13.2
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/migrate-all-apps-from-13.1-to-13.2.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/migrate-all-apps-from-13.1-to-13.2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf7a5492ec7c7eaa242cca4ac83222c123aaf070209047436de6a670cbd5de3d
products:
  - Mobile App
---
# Migrate All Apps from 13.1 to 13.2

Mobile SDK 13.2 migration is easiest if you use the Salesforce CLI plugin or the Mobile SDK npm scripts.

Before you begin upgrading, read about new 13.2 features in [What’s New in Mobile SDK 13.2](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/gs-whatsnew.md).



- Native iOS (Swift, Objective-C)

  - :

    - Make sure that you installed the supported versions of iOS and Xcode. See [iOS Basic Requirements](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-requirements.md), or use the [Set Up Your Mobile SDK Developer Tools](https://trailhead.salesforce.com/en/content/learn/projects/mobilesdk_setup_dev_tools) Trailhead project.
    - Choose one of these options.

      - (Recommended) **Use the Salesforce CLI Mobile SDK plugin or the forceios npm script:** Recreate your app. For Salesforce CLI, follow the instructions at the command line by typing:

        `sfdx mobilesdk:ios:create help`

        For forceios, follow the instructions in “Updating Native and React Native Apps” at [Updating Mobile SDK Apps (5.0 and Later)](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/general-update-app.md).

      - **Use CocoaPods:** If you created your app manually by using CocoaPods, see [Refreshing Mobile SDK Pods](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-pods-refresh.md).
      - **Do it manually:** Manually create a new native template app in Swift. Follow the instructions in [Creating an iOS Swift Project Manually](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-new-native-project-manual.md).

    After you recreate your app:

    - Migrate your app’s artifacts into the new template.
    - Review the list of APIs deprecated for future removal, and address any items that affect your codebase. See [iOS Current Deprecations](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/reference-current-deprecations-ios.md).
    - After a successful build, check compiler warnings for deprecations or other Mobile SDK issues that you missed.
    - Consider adopting new features. See [What’s New in Mobile SDK 13.2](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/gs-whatsnew.md).

- Native Android (Java, Kotlin)

  - :

    - Make sure that you installed the supported versions of Android SDK and Android Studio. See [Native Android Requirements](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/android-requirements.md), or use the [Set Up Your Mobile SDK Developer Tools](https://trailhead.salesforce.com/en/content/learn/projects/mobilesdk_setup_dev_tools) Trailhead project.
    - Choose one of these options.

      - (Recommended) **Use the Salesforce CLI Mobile SDK plugin or forcedroid npm script:** Recreate your app. For Salesforce CLI, follow the instructions at the command line by typing:

        `sfdx mobilesdk:android:create help`

        For forcedroid, follow the instructions in “Updating Native and React Native Apps” at [Updating Mobile SDK Apps (5.0 and Later)](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/general-update-app.md).

      - **Use Maven:** If you created your app manually by using Maven, see [Using Maven to Update Mobile SDK Libraries in Android Apps](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/android-update-maven.md).

    After you recreate your app:

    - Migrate your app’s artifacts into the new template.
    - Review the list of APIs deprecated for future removal, and address any items that affect your codebase until your build succeeds. See [Android Current Deprecations](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/reference-current-deprecations-android.md).
    - After a successful build, check the compiler warnings for deprecations or other Mobile SDK issues that you missed.
    - Consider adopting new features. See [What’s New in Mobile SDK 13.2](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/gs-whatsnew.md).

- React Native

  - :

    - Recreate your app with the Salesforce CLI Mobile SDK plug-in or the forcereact npm script. For Salesforce CLI, follow the instructions at the command line by typing:

      `sfdx mobilesdk:reactnative:create help`

      For forcereact, follow the instructions in “Updating Native and React Native Apps” at [Updating Mobile SDK Apps (5.0 and Later)](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/general-update-app.md).

    After you recreate your app:

    - Migrate your app’s artifacts into the new template.
    - Make sure that you installed the supported versions of the mobile platforms that you’re targeting. See the [Set Up Your Mobile SDK Developer Tools](https://trailhead.salesforce.com/en/content/learn/projects/mobilesdk_setup_dev_tools) Trailhead project.
    - Consider adopting new features. See [What’s New in Mobile SDK 13.2](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/gs-whatsnew.md).

- Hybrid

  - :

    - Make sure that you installed the supported versions of the mobile platforms that you’re targeting. See the [Set Up Your Mobile SDK Developer Tools](https://trailhead.salesforce.com/en/content/learn/projects/mobilesdk_setup_dev_tools) Trailhead project.
    - Recreate your app with the Salesforce CLI Mobile SDK plug-in or the forcehybrid npm script. For Salesforce CLI, follow the instructions at the command line by typing:

      `sfdx mobilesdk:hybrid:create help`

      For forcehybrid, follow the instructions in “Updating Hybrid Apps” at [Updating Mobile SDK Apps (5.0 and Later)](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/general-update-app.md).

    - After you recreate your app:

      - Migrate your app’s artifacts into the new template.
      - Make sure that you installed the supported versions of the mobile platforms that you’re targeting. See the [Set Up Your Mobile SDK Developer Tools](https://trailhead.salesforce.com/en/content/learn/projects/mobilesdk_setup_dev_tools) Trailhead project.
      - Consider adopting new features. See [What’s New in Mobile SDK 13.2](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/gs-whatsnew.md).

## See Also

- [Set Up Salesforce DX](https://trailhead.salesforce.com/en/content/learn/modules/sfdx_app_dev/sfdx_app_dev_setup_dx)
