---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8dd3a4399877dbaf2a41152d227d0fce0c53411255ac5a5884f291982694aed8
title: Unified Flutter Setup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/unified_modules/hybrid-frameworks/flutter/flutter-setup.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/flutter-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 583012d6485bab4113b2d96097f7ef686f0734783ba55045e1b4b6c73ffcfcd3
products:
  - Marketing Cloud Engagement
---
# Unified Flutter Setup

The unified Flutter setup works with Marketing Cloud Engagement and Marketing Cloud Next. Its plugins wrap the native Android and iOS libraries behind a single, consistent, modular Dart surface using Flutter's platform channels.

**note:** If you use the Marketing Cloud Engagement-specific version of the Flutter plugin, you can upgrade to the Flutter unified plugin. See [Upgrade to Flutter Unified Plugin](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/upgrade-to-flutter-unified-plugin.md).

## Who Should Use This Setup

Use this setup if:

- You're integrating Flutter for the first time.
- You're implementing Marketing Cloud Engagement with Flutter.
- You're implementing Marketing Cloud Next with Flutter.

## Prerequisites

Make sure these components meet the baseline requirements:

| Components | Minimum Requirement      |
| ---------- | ------------------------ |
| Flutter    | 3.3.0 or later           |
| Dart SDK   | >=3.0.6 <4.0.0           |
| iOS        | 12.0 or later            |
| Android    | minSdk 26, compileSdk 36 |

## Select your Package

The non-unified version of the Flutter plugin integrated Marketing Cloud features by using a single monolithic plugin that covered the entire SDK surface. The unified plugin splits the functionality into focused packages that use a consistent `requestSdk()` API. Its modular design ensures that your app includes only the required functionality.

The unified Flutter plugin offers these packages. The packages depend on your plugin version.

### Packages for Version 2

- **Product packages:** Represent a Marketing Cloud product. Install the `sfmc_marketingcloudsdk` package for Marketing Cloud Engagement, the `sfmc_mobileappmessaging` package for Marketing Cloud Next, or both.
- **Core package:** `sfmc_core` provides the foundation that all product and feature packages require. When you install a product or feature package, the system resolves it automatically.
- **Feature packages:** Packages for handling push notifications (`sfmc_push`), in-app messages (`sfmc_iam`), and inbox messages (`sfmc_inbox`) are optional add-ons. Install only the features that your app needs.

In version 2, inbox moves out of `sfmc_marketingcloudsdk` into the `sfmc_inbox` feature package. Version 2 is built on version 12 of the native SDKs. To upgrade from version 1, see [Upgrade to Flutter Version 2](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/migrate-to-flutter-unified-plugin-v2.md).

### Packages for Version 1

- **Product packages:** Represent a Marketing Cloud product. Install the `sfmc_marketingcloudsdk` package for Marketing Cloud Engagement, the `sfmc_mobileappmessaging` package for Marketing Cloud Next, or both. In version 1, `sfmc_marketingcloudsdk` includes the inbox APIs.
- **Core package:** `sfmc_core` provides the foundation that both product packages require. When you install a product package, the system resolves it automatically.
- **Feature packages:** Packages for handling push notifications (`sfmc_push`) and in-app messages (`sfmc_iam`) are optional add-ons. Install only the features that your app needs.

## Architecture

- **Melos workspace** — The plugins are organized as a Melos workspace monorepo. Each package is independently versioned and publishable.
- **requestSdk() pattern** — Every package exposes a static `requestSdk()` method that initializes the native SDK.
- **Event streams** — Modules use `EventChannel` to expose Dart streams for streaming events such as push token refresh, registration changes, and inbox updates.
- **Platform channels** — Each package registers its own `MethodChannel` (`sfmc/sfmc_core`, `sfmc/push`, `sfmc/iam`, `sfmc/marketingcloudsdk`, `sfmc/mobileappmessaging`).

## Next Steps

- [Install and Configure the Unified Flutter Plugin](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/flutter-install-and-configure.md)
- [Configure Flutter for Android](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/configure-flutter-android.md)
- [Configure Flutter for iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/configure-flutter-ios.md)
- [Upgrade to Flutter Unified Plugin](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/upgrade-to-flutter-unified-plugin.md) (Required only if you're upgrading from the Marketing Cloud Engagement-specific or Marketing Cloud Next-specific Flutter plugin or from version 1 of the unified plugins.)
- [Flutter Unified Plugin Changelog](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/flutter-unified-plugin-changelog.md)
