---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15f704dd47348842a178eb96b0d249a047371379de917edf7adaecd04ee032e7
title: Upgrade to React Native Version 2
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/unified_modules/hybrid-frameworks/react-native/migrate-to-react-native-unified-plugin-v2.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/migrate-to-react-native-unified-plugin-v2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c63ecc2fd39d16ae5df1c5b3b587be2ea65612d3abfa734a7e18c5e53c5630f3
products:
  - Marketing Cloud Engagement
---
# Upgrade to React Native Version 2

Upgrade your app from version 1 of the React Native unified plugins to version 2.

**note:** This topic applies only to apps that already use the React Native unified plugins (version 1). If your app uses the Engagement-specific `react-native-marketingcloudsdk` plugin, first see [Upgrade to React Native Version 1](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/migrate-to-hybrid-react-native-plugin.md).

## Overview

Version 2 of the React Native unified plugins is built on version 12 of the Marketing Cloud native SDKs and version 5 of SFMCSdk. In these native SDK versions, inbox is a standalone feature module instead of part of the Marketing Cloud Engagement SDK. The React Native unified plugins follow the same model.

The key changes in version 2 are:

- Inbox moves to a new, separate package: `@sfmc/react-native-inbox`. All inbox methods, types, and events are removed from `@sfmc/react-native-marketingcloudsdk`.
- The inbox event is renamed from `sfmc_mc_inbox_response` to `sfmc_inbox_response` and is emitted by `InboxModule`. The event is now supported on both Android and iOS.
- The `InboxMessage` type is redesigned to align with the version 12 native inbox models. The `inboxMessage` field is renamed to `message`, the `title`, `alert`, `url`, and `inboxSubtitle` fields are removed, and support for actions, buttons, the message source, and typed media is added.
- Promise-returning inbox methods now reject with an error when the inbox feature isn't available, instead of resolving with empty values.
- Inbox is configured natively with a dedicated inbox feature module configuration instead of a flag on the Engagement configuration.
- The unused `NotificationMessage` type is removed from `@sfmc/react-native-push`.

## Package Mapping

Packages are versioned independently and follow semantic versioning. `@sfmc/react-native-marketingcloudsdk` moves to 2.0.0 because its inbox APIs are removed. The other existing packages have no breaking changes and move to 1.2.0, and `@sfmc/react-native-inbox` is new at 1.0.0. In this guide, "version 2" refers to this release.

Use this table to map your version 1 dependencies to version 2.

| Version 1 Dependency                                               | Version 2 Dependency                          | Required?                                                                                |
| ------------------------------------------------------------------ | --------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `@sfmc/react-native-sfmc-core` version 1                           | `@sfmc/react-native-sfmc-core` 1.2.0          | Auto-installed as a transitive dependency of any product or feature package.             |
| `@sfmc/react-native-marketingcloudsdk` version 1                   | `@sfmc/react-native-marketingcloudsdk` 2.0.0  | Required if your app uses Marketing Cloud Engagement. Inbox APIs are no longer included. |
| `@sfmc/react-native-mobileappmessaging` version 1                  | `@sfmc/react-native-mobileappmessaging` 1.2.0 | Required if your app uses Mobile App Messaging.                                          |
| `@sfmc/react-native-push` version 1                                | `@sfmc/react-native-push` 1.2.0               | Required if your app sends push notifications.                                           |
| `@sfmc/react-native-iam` version 1                                 | `@sfmc/react-native-iam` 1.2.0                | Required if your app uses in-app messages.                                               |
| Inbox APIs inside `@sfmc/react-native-marketingcloudsdk` version 1 | `@sfmc/react-native-inbox` 1.0.0 (new)        | Required if your app uses inbox messages.                                                |

Version 2 packages use these native SDK versions.

| Native SDK                                           | Version 1      | Version 2      |
| ---------------------------------------------------- | -------------- | -------------- |
| Android `sfmcsdk`                                    | 3.1.+          | 3.3.+          |
| Android `marketingcloudsdk`                          | 11.0.+         | 12.0.+         |
| Android `pushfeaturemodule`                          | 2.0.+          | 2.1.+          |
| Android `inappmessagingfeaturemodule`                | 1.0.+          | 1.1.+          |
| Android `mobileappmessagingsdk`                      | 1.1.+          | 1.3.+          |
| Android `inboxfeaturemodule` and `inboxmodelsmodule` | Not applicable | 1.0.+ (new)    |
| iOS `MarketingCloud-SFMCSdk`                         | ~> 4.0.0       | ~> 5.0.0       |
| iOS `MarketingCloudSDK`                              | ~> 11.0.0      | ~> 12.0.0      |
| iOS `SFPushFeatureSDK`                               | ~> 2.0.0       | ~> 3.0.0       |
| iOS `SFInAppMessagingFeatureSDK`                     | ~> 1.0.0       | ~> 2.0.0       |
| iOS `SFMobileAppMessagingSDK`                        | ~> 2.0.0       | ~> 3.0.0       |
| iOS `SFInboxFeatureSDK`                              | Not applicable | ~> 1.0.0 (new) |

## Prerequisites

Before you begin the upgrade, make sure you meet these prerequisites.

- Your app uses version 1 of the React Native unified plugins with React Native New Architecture enabled.
- Have your existing Marketing Cloud configuration values, such as App ID, Access Token, Server URL, and MID, available.
- Perform the upgrade on a feature branch. Avoid mixing the upgrade with unrelated work.
- Be prepared to update both JavaScript or TypeScript call sites and native setup files.

Make sure your app meets these minimum requirements. The minimum requirements are unchanged from version 1.

| Components       | Minimum Requirement                             |
| ---------------- | ----------------------------------------------- |
| React Native     | 0.85.1 or later (with New Architecture enabled) |
| React            | 19.0 or later                                   |
| Node.js          | 20 or later                                     |
| iOS              | 15.1 or later (Xcode 16 or later)               |
| Android          | minSdk 26, compileSdk 36 or later               |
| Ruby (CocoaPods) | 3.1.0 or later                                  |

## Next Steps

- [Upgrade Steps for Version 2](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/migrate-to-react-native-unified-plugin-v2-steps.md)
- [Upgrade Checklist for Version 2](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/migration-checklist-v2.md)
