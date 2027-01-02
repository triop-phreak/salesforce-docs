---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7806f8e6a80c60626a61d65fa34af9982e240b9a06b3602856d7ea3c1a4c43fb
title: Upgrade to Flutter Version 2
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/unified_modules/hybrid-frameworks/flutter/migrate-to-flutter-unified-plugin-v2.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/migrate-to-flutter-unified-plugin-v2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd940cfa84ed766a185d5496e8ccffdfc5146439e0b79c8eeffbe9c865ff8c32
products:
  - Marketing Cloud Engagement
---
# Upgrade to Flutter Version 2

Upgrade your app from version 1 of the Flutter unified plugins to version 2.

**note:** This topic applies only to apps that already use the Flutter unified plugins (version 1). If your app uses the Marketing Cloud Engagement-specific (`sfmc`) or Marketing Cloud Next-specific (`mam`) Flutter plugins, first see [Upgrade to Flutter Version 1](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/migrate-to-flutter-unified-plugin.md).

## Overview

Version 2 of the Flutter unified plugins is built on version 12 of the Marketing Cloud native SDKs and version 5 of SFMCSdk. In these native SDK versions, inbox is a standalone feature module instead of part of the Marketing Cloud Engagement SDK. The Flutter unified plugins follow the same model.

The key changes in version 2 are:

- Inbox moves to a new, separate, optional feature package: `sfmc_inbox`. All inbox methods and types are removed from `sfmc_marketingcloudsdk`.
- Inbox methods are called on an `InboxApi` instance that's returned by `InboxModule.requestSdk()`, instead of static methods on `MarketingCloudSdk`.
- The callback-based inbox response listener is replaced with the `InboxModule.events` Dart stream. A new `InboxModule.refreshEvents` stream reports refresh outcomes.
- The `InboxMessage` type is redesigned to align with the version 12 native inbox models. It adds support for actions, buttons, the message source, and typed media. `InboxMessage.id` is now non-nullable.
- Inbox methods now throw a `PlatformException` when the inbox feature isn't available.
- Inbox is configured natively with a dedicated inbox feature module configuration instead of a flag on the Engagement configuration.

## Package Mapping

Packages are versioned independently and follow semantic versioning. `sfmc_marketingcloudsdk` moves to 2.0.0 because its inbox APIs are removed. `sfmc_core`, `sfmc_push`, `sfmc_iam`, and `sfmc_mobileappmessaging` have no breaking changes and move to 1.2.0, and `sfmc_inbox` is new at 1.0.0. All packages use the version 12 native SDKs, so upgrade every `sfmc_*` package together. In this guide, "version 2" refers to this release.

Use this table to map your version 1 dependencies to version 2.

| Version 1 Dependency                                 | Version 2 Dependency            | Required?                                                                                |
| ---------------------------------------------------- | ------------------------------- | ---------------------------------------------------------------------------------------- |
| `sfmc_core` version 1                                | `sfmc_core` 1.2.0               | Auto-installed as a transitive dependency of any product or feature package.             |
| `sfmc_marketingcloudsdk` version 1                   | `sfmc_marketingcloudsdk` 2.0.0  | Required if your app uses Marketing Cloud Engagement. Inbox APIs are no longer included. |
| `sfmc_mobileappmessaging` version 1                  | `sfmc_mobileappmessaging` 1.2.0 | Required if your app uses Marketing Cloud Next.                                          |
| `sfmc_push` version 1                                | `sfmc_push` 1.2.0               | Required if your app sends push notifications.                                           |
| `sfmc_iam` version 1                                 | `sfmc_iam` 1.2.0                | Required if your app uses in-app messages.                                               |
| Inbox APIs inside `sfmc_marketingcloudsdk` version 1 | `sfmc_inbox` 1.0.0 (new)        | Required if your app uses inbox messages.                                                |

Version 2 packages use these native SDK versions.

| Native SDK                            | Version 1      | Version 2      |
| ------------------------------------- | -------------- | -------------- |
| Android `sfmcsdk`                     | 3.1.+          | 3.3.+          |
| Android `marketingcloudsdk`           | 11.0.+         | 12.0.+         |
| Android `pushfeaturemodule`           | 2.0.+          | 2.1.+          |
| Android `inappmessagingfeaturemodule` | 1.0.+          | 1.1.+          |
| Android `mobileappmessagingsdk`       | 1.1.+          | 1.3.+          |
| Android `inboxfeaturemodule`          | Not applicable | 1.0.+ (new)    |
| iOS `MarketingCloud-SFMCSdk`          | ~> 4.0.0       | ~> 5.0.0       |
| iOS `MarketingCloudSDK`               | ~> 11.0.0      | ~> 12.0.0      |
| iOS `SFPushFeatureSDK`                | ~> 2.0.0       | ~> 3.0.0       |
| iOS `SFInAppMessagingFeatureSDK`      | ~> 1.0.0       | ~> 2.0.0       |
| iOS `SFMobileAppMessagingSDK`         | ~> 2.0.0       | ~> 3.0.0       |
| iOS `SFInboxFeatureSDK`               | Not applicable | ~> 1.0.0 (new) |

## Prerequisites

Before you begin the upgrade, make sure you meet these prerequisites.

- Your app uses version 1 of the Flutter unified plugins.
- Have your existing Marketing Cloud configuration values, such as App ID, Access Token, Server URL, and MID, available.
- Perform the upgrade on a feature branch. Avoid mixing the upgrade with unrelated work.
- Be prepared to update both Dart call sites and native (Android and iOS) setup files.

Make sure your app meets these minimum requirements. The minimum requirements are unchanged from version 1.

| Components | Minimum Requirement      |
| ---------- | ------------------------ |
| Flutter    | 3.3.0 or later           |
| Dart SDK   | `>=3.0.6 <4.0.0`         |
| iOS        | 12.0 or later            |
| Android    | minSdk 26, compileSdk 36 |

## Next Steps

- [Upgrade Steps for Version 2](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/migrate-to-flutter-unified-plugin-v2-steps.md)
- [Upgrade Checklist for Version 2](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/flutter-migration-checklist-v2.md)
