---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69ba8141a047b35fbda0d0513ea0ef944b52bfa0bed0b7d97e5e1a04b74e83c4
title: Unified React Native Plugin
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/unified_modules/hybrid-frameworks/react-native/unified-react-native-setup.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/unified-react-native-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c76d7c7c8a587c832158de8222ece852987deb37c1a3ab022f4b0a4f771a6c5c
products:
  - Marketing Cloud Engagement
---
# Unified React Native Plugin

The unified React Native plugin works with Marketing Cloud Engagement and Marketing Cloud Next, giving you a single, consistent way to integrate either product with React Native.

**note:** If you use the Marketing Cloud Engagement-specific version of the React Native plugin, you can upgrade to the unified React Native plugin. See [Upgrade to React Native Unified Plugin](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/upgrade-to-react-native-unified-plugin.md).

## Who Should Use This Plugin

Use this setup if:

- You’re integrating React Native for the first time.
- You use Marketing Cloud Engagement, but you don’t already use the Engagement-specific React Native module.
- You’re implementing Mobile App Messaging with React Native.

## Prerequisites

Make sure these components meet the baseline requirements.

| Components       | Minimum Requirement                             |
| ---------------- | ----------------------------------------------- |
| React Native     | 0.85.1 or later (with New Architecture enabled) |
| React            | 19.0 or later (tested against 19.2.3)           |
| Node.js          | 20 or later                                     |
| iOS              | 15.1 or later (Xcode 16 or later)               |
| Android          | minSdk 26, compileSdk 36 or later               |
| Ruby (CocoaPods) | 3.1.0 or later                                  |

**important:** The React Native unified plugins run only on React Native New Architecture (TurboModules) and don’t support the bridge architecture. Make sure you enable the new architecture app-wide before adopting these plugins. For more information, see _React Native Architecture_: [About the New Architecture](https://reactnative.dev/architecture/landing-page).

## Select your Package

Integrating Marketing Cloud features into a React Native app required stitching together separate SDKs and bridge modules per feature. This React Native unified plugin consolidates Push, In-App Messaging, Marketing Cloud Engagement, and Mobile App Messaging in one consistent `requestSdk()` API. This way, you pick the product you need and additionally add the features that you actually use.

The React Native unified plugin offers these packages. The packages depend on your plugin version.

### Packages for Version 2

- **Product packages:** Represent a Marketing Cloud product. Depending on app usage, install either or both `@sfmc/react-native-marketingcloudsdk` (Marketing Cloud Engagement) and `@sfmc/react-native-mobileappmessaging` (Mobile App Messaging).
- **Core package:** (`@sfmc/react-native-sfmc-core`) is the core foundational dependency that all product and feature packages depend on. When you install a product or feature package, the system installs this core package automatically.
- **Feature packages:** (`@sfmc/react-native-push`, `@sfmc/react-native-iam`, and `@sfmc/react-native-inbox`) are optional add-ons. Install only the features that your app needs.

| Package                                 | Type    | Description                                                                                                                 |
| --------------------------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------- |
| `@sfmc/react-native-sfmc-core`          | Core    | Core module for identity management, custom attributes, structured event tracking, and SDK logging.                         |
| `@sfmc/react-native-marketingcloudsdk`  | Product | Product module for Marketing Cloud Engagement including tags, attributes, analytics, location, and registration management. |
| `@sfmc/react-native-mobileappmessaging` | Product | Product module for Marketing Cloud Mobile App Messaging including analytics and registration management.                    |
| `@sfmc/react-native-push`               | Feature | Module for push registration and push notification.                                                                         |
| `@sfmc/react-native-iam`                | Feature | Module for in-app messaging SDK readiness and programmatic in-app message display.                                          |
| `@sfmc/react-native-inbox`              | Feature | Module for inbox messages, read and delete operations, interaction tracking, and inbox events. New in version 2.            |

Version 2 is built on version 12 of the native SDKs. To upgrade from version 1, see [Upgrade to React Native Version 2](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/migrate-to-react-native-unified-plugin-v2.md).

### Packages for Version 1

- **Product packages:** Represent a Marketing Cloud product. Depending on app usage, install either or both `@sfmc/react-native-marketingcloudsdk` (Marketing Cloud Engagement) and `@sfmc/react-native-mobileappmessaging` (Mobile App Messaging).
- **Core package:** (`@sfmc/react-native-sfmc-core`) is the core foundational dependency that both product packages depend on. When you install a product package, the system installs this core package automatically.
- **Feature packages:** (`@sfmc/react-native-push` and `@sfmc/react-native-iam`) are optional add-ons. Install only the feature that your app needs.

| Package                                 | Type    | Description                                                                                                              |
| --------------------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------ |
| `@sfmc/react-native-sfmc-core`          | Core    | Core module for identity management, custom attributes, structured event tracking, and SDK logging.                      |
| `@sfmc/react-native-marketingcloudsdk`  | Product | Product module for Marketing Cloud Engagement including inbox, tags, attributes, analytics, and registration management. |
| `@sfmc/react-native-mobileappmessaging` | Product | Product module for Marketing Cloud Mobile App Messaging including analytics and registration management.                 |
| `@sfmc/react-native-push`               | Feature | Module for push registration and push notification.                                                                      |
| `@sfmc/react-native-iam`                | Feature | Module for in-app messaging SDK readiness and programmatic in-app message display.                                       |

**important:** `@sfmc/react-native-iam` (In-App Messaging) and `@sfmc/react-native-mobileappmessaging` (Mobile App Messaging) packages are not the same and are not interchangeable. In-App Messaging delivers messages inside your running app. Whereas, Mobile App Messaging is a Marketing Cloud product for device registration and analytics.

## Architecture

- The unified plugins require React Native 0.85.1 with the New Architecture (TurboModules). The plugins don’t support the bridge architecture.
- TurboModule specs are codegen-driven. Each package defines a `Native<Name>Module.ts` specification, and React Native codegen generates the Java and Objective-C++ bindings.
- Native Package Identifiers: The plugin’s native code is located under `com.salesforce.mc.{sfmccore, push, iam, marketingcloudsdk, mobileappmessaging}` on Android, with equivalent module prefixes on iOS. Use these identifiers when you set up ProGuard/R8 keep rules or diagnose native stack traces.

## Next Steps

- [Install and Configure the Unified React Native Plugin](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/install-and-configure.md)
- [Configure React Native for Android](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/configure-react-native-android.md)
- [Configure React Native for iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/configure-react-native-ios.md)
- [Upgrade to React Native Unified Plugin](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/upgrade-to-react-native-unified-plugin.md) (Required only if you’re upgrading from the Marketing Cloud Engagement-specific `react-native-marketingcloudsdk` plugin or from version 1 of the unified plugins.)
- [React Native Unified Plugin Changelog](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/react-native-unified-plugin-changelog.md)
