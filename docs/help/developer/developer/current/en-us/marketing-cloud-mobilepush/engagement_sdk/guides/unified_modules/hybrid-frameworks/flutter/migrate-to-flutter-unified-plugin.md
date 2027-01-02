---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f70d1cee2199de1fa950358267da8a91ced9a83cfb7f0444d19a722f707890f
title: Upgrade to Flutter Version 1
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/unified_modules/hybrid-frameworks/flutter/migrate-to-flutter-unified-plugin.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/migrate-to-flutter-unified-plugin.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 340f07fa51ecdbdf55bd527e69759e504c7f1dfa1d59f0a520f9423ac84f2e38
products:
  - Marketing Cloud Engagement
---
# Upgrade to Flutter Version 1

Upgrade your app from the Marketing Cloud Engagement-specific or the Marketing Cloud Next-specific Flutter plugins to version 1 of the Flutter unified plugins.

## Overview

The previous Flutter integration for Marketing Cloud Engagement uses one monolithic package (`sfmc`) and one static class (`SFMCSdk`) for all features. Similarly, the integration for Marketing Cloud Next uses a separate monolithic package (`mam`) with its own static class (`MobileAppMessaging`).

The key changes in the Flutter unified implementation are:

- The previous monolithic packages are split into focused packages: `sfmc_core` for core services, `sfmc_push` for push notifications, `sfmc_iam` for in-app messaging, `sfmc_marketingcloudsdk` for Marketing Cloud Engagement, and `sfmc_mobileappmessaging` for Marketing Cloud Next.
- Static method calls are replaced with async module initialization using `requestSdk()`.
- Identity, attribute, and event-tracking methods are moved to `sfmc_core`.
- In-App Messaging (`sfmc_iam`) is a new, optional feature package with lifecycle events and display control. No equivalent existed in the previous Engagement-specific Flutter plugin.
- Several callback-based listeners, such as the listeners for registration events and push tokens, are replaced with Dart streams that use `EventChannel`.

## Package Mapping

Use this table to map dependencies from the previous, non-unified plugin to their equivalent packages in the unified plugin.

| Previous Flutter dependency                            | Unified Dependency        | Required?                                                                            |
| ------------------------------------------------------ | ------------------------- | ------------------------------------------------------------------------------------ |
| `sfmc` (MobilePush / Engagement)                       | `sfmc_marketingcloudsdk`  | Required. This package replaces the Engagement-specific package.                     |
| `mam` (Marketing Cloud Next)                           | `sfmc_mobileappmessaging` | Required. This package replaces the Marketing Cloud Next-specific package.           |
| Identity, attributes, and events bundled inside `sfmc` | `sfmc_core`               | Auto-installed as a transitive dependency of any product package.                    |
| Push messaging support bundled inside `sfmc`           | `sfmc_push`               | Required if your app sends push notifications.                                       |
| No Dart equivalent (native-only or config-only)        | `sfmc_iam`                | Required if your app uses in-app messages. This is a new capability with a Dart API. |

## Prerequisites

Before you begin the upgrade, make sure you meet these prerequisites:

- Have your existing Marketing Cloud configuration values—such as App ID, Access Token, Server URL, and MID—available.
- Perform the upgrade on a feature branch. Avoid mixing the upgrade with unrelated work.
- Be prepared to update both Dart call sites and native (Android and iOS) setup files.
- Make sure your app meets these minimum requirements:

| Components | Minimum Requirement      |
| ---------- | ------------------------ |
| Flutter    | 3.3.0 or later           |
| Dart SDK   | >=3.0.6 <4.0.0           |
| iOS        | 12.0 or later            |
| Android    | minSdk 26, compileSdk 36 |
