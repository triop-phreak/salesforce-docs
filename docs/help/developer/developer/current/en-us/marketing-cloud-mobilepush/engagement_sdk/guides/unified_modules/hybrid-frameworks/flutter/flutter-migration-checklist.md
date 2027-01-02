---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38357687e8bd5ec1ae9cffc4d9138f4ad8e4d702a56da0faa9a94e9defdf52da
title: Upgrade Checklist for Version 1
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/unified_modules/hybrid-frameworks/flutter/flutter-migration-checklist.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/flutter-migration-checklist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1842e70d6432c606e3c1b6af01fccd67cb4033439413aa3df67e9a9a09b9e587
products:
  - Marketing Cloud Engagement
---
# Upgrade Checklist for Version 1

Use this checklist to validate your upgrade to version 1 of the Flutter unified plugins.

## Tasks to Review Manually

These items aren't mapped automatically, so review them manually.

- Identity-event patterns from the previous plugin code.
- `EventCategory` usage (`identity`, `engagement`, `system`) in the previous plugin's `CustomEvent`.
- Deprecated commerce event models (`CartEvent`, `OrderEvent`, `CatalogObjectEvent`) and their `subtype` value changes.
- Dynamic event names and dynamic attribute keys.
- `InboxMessage` date fields use a raw UTC `String`, instead of the `DateTime` used in the previous plugin.
- Native push notification customization and URL and delegate handling logic.
- Existing Firebase and APNs setup and permissions behavior.
- Mobile App Messaging registration listener changes from a callback to the `registrationEvents` stream.

## Upgrade Completion Checklist

Verify that all the required upgrade changes are complete before you publish your app.

- The toolchains for Flutter, Dart, iOS, and Android meet the minimum requirements.
- The `sfmc` and `mam` packages from the previous package are removed, and unified packages are added.
- Dart call sites are updated to use the `requestSdk()` module.
- Identity updates are completed by moving `setContactKey` to `SFMCSdkModule.setProfileId` and `getContactKey` to `getProfileId`.
- Attribute and event tracking calls are moved to `SFMCSdkModule`.
- Push APIs are moved to `PushModule`.
- Inbox and message-status API renames applied (`getMessages` changes to `getAllMessages`, `setMessageRead` changes to `markMessageRead`, and `deleteMessage` changes to `markMessageDeleted`).
- Analytics boolean setter patterns are replaced with enable and disable methods.
- Event class usage is updated to unified event objects, or replaced with `CustomEvent`.
- Event listeners are replaced with `Stream` subscriptions, such as `registrationEvents`, `pushTokenStream`, and `inAppMessageEvents`.
- In-App Messaging is integrated through `sfmc_iam` if your app uses it.
- Android and iOS native configurations are moved to module-based setup.
- Items flagged for manual review are resolved.
- End-to-end runtime validation is complete on both Android and iOS.
