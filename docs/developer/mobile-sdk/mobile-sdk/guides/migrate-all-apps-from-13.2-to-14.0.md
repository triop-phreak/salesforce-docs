---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 366833d6ba635af77d9be2921a2967eb2ee722df32ea5b28bf7d311fa145ca6b
title: Migrate All Apps from 13.2 to 14.0
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/migrate-all-apps-from-13.2-to-14.0.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/migrate-all-apps-from-13.2-to-14.0.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c68b3b5ccfa30b8e7b523ed9bf59d40ca1aeeb2f3fa44551717f9b7a5e00187
products:
  - Mobile App
---
# Migrate All Apps from 13.2 to 14.0

Mobile SDK 14.0 migration is easiest if you use the Salesforce CLI plugin or the Mobile SDK npm scripts.

To upgrade a native Swift or Kotlin app by using an agent skill, see [Upgrade with an Agent Skill](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/migration-upgrade-skills.md). The Native iOS and Native Android choices include this option.

Before you begin upgrading, read about new 14.0 features in [What’s New in Mobile SDK 14.0](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/gs-whatsnew.md).



- Native iOS (Swift, Objective-C)

  - :

    - Make sure that you installed the supported versions of iOS and Xcode. See [iOS Basic Requirements](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-requirements.md), or use the [Set Up Your Mobile SDK Developer Tools](https://trailhead.salesforce.com/en/content/learn/projects/mobilesdk_setup_dev_tools) Trailhead project.
    - Choose one of these options.

      - **Upgrade with an agent skill:** For a native Swift app, install the Mobile SDK skills and ask your agent to upgrade the app to Mobile SDK 14.0. See [Upgrade with an Agent Skill](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/migration-upgrade-skills.md). The `ios-mobile-sdk` skill handles this path.

      - (Recommended) **Use the Salesforce CLI Mobile SDK plugin or the forceios npm script:** Recreate your app. For Salesforce CLI, follow the instructions at the command line by typing:

        `sfdx mobilesdk:ios:create help`

        For forceios, follow the instructions in “Updating Native and React Native Apps” at [Updating Mobile SDK Apps (5.0 and Later)](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/general-update-app.md).

      - **Use CocoaPods:** If you created your app manually by using CocoaPods, see [Refreshing Mobile SDK Pods](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-pods-refresh.md).
      - **Do it manually:** Manually create a new native template app in Swift. Follow the instructions in [Creating an iOS Swift Project Manually](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-new-native-project-manual.md).

    After you recreate your app:

    - Migrate your app’s artifacts into the new template.
    - Review the list of APIs deprecated for future removal, and address any items that affect your codebase. See [iOS Current Deprecations](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/reference-current-deprecations-ios.md).
    - After a successful build, check compiler warnings for deprecations or other Mobile SDK issues that you missed.
    - Consider adopting new features. See [What’s New in Mobile SDK 14.0](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/gs-whatsnew.md).

- Native Android (Java, Kotlin)

  - :

    - Make sure that you installed the supported versions of Android SDK and Android Studio. See [Native Android Requirements](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/android-requirements.md), or use the [Set Up Your Mobile SDK Developer Tools](https://trailhead.salesforce.com/en/content/learn/projects/mobilesdk_setup_dev_tools) Trailhead project.
    - Choose one of these options.

      - **Upgrade with an agent skill:** For a native Kotlin app, install the Mobile SDK skills and ask your agent to upgrade the app to Mobile SDK 14.0. See [Upgrade with an Agent Skill](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/migration-upgrade-skills.md). The `android-mobile-sdk` skill handles this path.

      - (Recommended) **Use the Salesforce CLI Mobile SDK plugin or forcedroid npm script:** Recreate your app. For Salesforce CLI, follow the instructions at the command line by typing:

        `sfdx mobilesdk:android:create help`

        For forcedroid, follow the instructions in “Updating Native and React Native Apps” at [Updating Mobile SDK Apps (5.0 and Later)](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/general-update-app.md).

      - **Use Maven:** If you created your app manually by using Maven, see [Using Maven to Update Mobile SDK Libraries in Android Apps](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/android-update-maven.md).

    After you recreate your app:

    - Migrate your app’s artifacts into the new template.
    - Review the list of APIs deprecated for future removal, and address any items that affect your codebase until your build succeeds. See [Android Current Deprecations](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/reference-current-deprecations-android.md).
    - After a successful build, check the compiler warnings for deprecations or other Mobile SDK issues that you missed.
    - Consider adopting new features. See [What’s New in Mobile SDK 14.0](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/gs-whatsnew.md).

- React Native

  - :

    - Recreate your app with the Salesforce CLI Mobile SDK plug-in or the forcereact npm script. For Salesforce CLI, follow the instructions at the command line by typing:

      `sfdx mobilesdk:reactnative:create help`

      For forcereact, follow the instructions in “Updating Native and React Native Apps” at [Updating Mobile SDK Apps (5.0 and Later)](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/general-update-app.md).

    After you recreate your app:

    - Migrate your app’s artifacts into the new template.
    - Make sure that you installed the supported versions of the mobile platforms that you’re targeting. See the [Set Up Your Mobile SDK Developer Tools](https://trailhead.salesforce.com/en/content/learn/projects/mobilesdk_setup_dev_tools) Trailhead project.
    - Consider adopting new features. See [What’s New in Mobile SDK 14.0](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/gs-whatsnew.md).

- Hybrid

  - :

    - Make sure that you installed the supported versions of the mobile platforms that you’re targeting. See the [Set Up Your Mobile SDK Developer Tools](https://trailhead.salesforce.com/en/content/learn/projects/mobilesdk_setup_dev_tools) Trailhead project.
    - Recreate your app with the Salesforce CLI Mobile SDK plug-in or the forcehybrid npm script. For Salesforce CLI, follow the instructions at the command line by typing:

      `sfdx mobilesdk:hybrid:create help`

      For forcehybrid, follow the instructions in “Updating Hybrid Apps” at [Updating Mobile SDK Apps (5.0 and Later)](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/general-update-app.md).

    - After you recreate your app:

      - Migrate your app’s artifacts into the new template.
      - Make sure that you installed the supported versions of the mobile platforms that you’re targeting. See the [Set Up Your Mobile SDK Developer Tools](https://trailhead.salesforce.com/en/content/learn/projects/mobilesdk_setup_dev_tools) Trailhead project.
      - Consider adopting new features. See [What’s New in Mobile SDK 14.0](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/gs-whatsnew.md).

## See Also

- [Set Up Salesforce DX](https://trailhead.salesforce.com/en/content/learn/modules/sfdx_app_dev/sfdx_app_dev_setup_dx)
- [Upgrade with an Agent Skill](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/migration-upgrade-skills.md)
