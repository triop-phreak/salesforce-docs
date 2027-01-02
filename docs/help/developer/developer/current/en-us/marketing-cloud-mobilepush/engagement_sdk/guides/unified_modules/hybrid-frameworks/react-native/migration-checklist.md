---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca54fb1ff52a5f45784bae76668b03bb357ff85814bd4faa7cb004eebb79bc21
title: Upgrade Checklist for Version 1
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/unified_modules/hybrid-frameworks/react-native/migration-checklist.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/migration-checklist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 418e5aa045092435505b768c840ce38e5488b369e12380a589e6bbd63c520c5d
products:
  - Marketing Cloud Engagement
---
# Upgrade Checklist for Version 1

Use this checklist to validate your upgrade to version 1 of the React Native unified plugins.

## Tasks to Review Manually

These items aren't mapped automatically, so review them manually:

- Identity-event patterns from the previous plugin code.
- `CustomEvent` category usage in the previous plugin.
- Deprecated commerce event models (`CartEvent`, `OrderEvent`, `CatalogEvent` patterns).
- Dynamic event names and dynamic attribute keys.
- Native push notification customization and URL/delegate handling logic.
- Existing Firebase/APNs setup and permissions behavior.

## Upgrade Completion Checklist

Verify that all required upgrade changes are complete before release.

- App is on React Native 0.85.1 with New Architecture enabled.
- Toolchains meet minimum requirements (iOS, Android, Node.js, Ruby).
- The package from the previous plugin is removed, and unified packages are added.
- JavaScript and TypeScript call sites updated to module `requestSdk()` usage.
- Identity updates completed (`setContactKey` and `getContactKey` moved to core profile APIs).
- Attribute and event tracking calls moved to `SFMCSdkModule`.
- Push APIs moved to `PushModule`.
- Inbox and message-status API renames applied.
- Analytics boolean setter patterns replaced with enable/disable methods.
- Event class usage replaced with `objType` event objects.
- Event listeners replaced with module emitter subscriptions.
- Android and iOS native configuration moved to module-based setup.
- Manual review items are resolved or explicitly accepted.
- End-to-end runtime validation is complete on both Android and iOS.
