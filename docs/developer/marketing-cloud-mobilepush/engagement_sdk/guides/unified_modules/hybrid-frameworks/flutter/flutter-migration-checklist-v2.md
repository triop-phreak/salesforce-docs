---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 32585a176b9619412adda7be1c572c79dced6e54a255934fb31ce118143b2244
title: Upgrade Checklist for Version 2
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/unified_modules/hybrid-frameworks/flutter/flutter-migration-checklist-v2.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/flutter-migration-checklist-v2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52a8173224392a5d27e6ed35f35da66b934939a62528d6e63f16c37bc663481a
products:
  - Marketing Cloud Engagement
---
# Upgrade Checklist for Version 2

Use this checklist to validate your upgrade to version 2 of the Flutter unified plugins.

## Tasks to Review Manually

These items aren't mapped automatically, so review them manually.

- Code that reads removed `InboxMessage` fields: `title`, `alert`, `url`, `inboxMessage`, and `inboxSubtitle`.
- Null checks and `!` operators on `InboxMessage.id`, which is now non-nullable.
- Code that uses the removed `NotificationMessage` class. `notificationMessage` is now a `Map<String, dynamic>?`.
- Code that compares `messageType` against raw numbers.
- Code that handles `null` results from the inbox count methods, which now return non-nullable `int` values.
- Multiple inbox listeners that relied on unregistering individual callbacks. In version 2, `unregisterInboxResponseListener()` stops events for every `events` subscriber.
- Code that used the version 1 listener's `List<InboxMessage>` as the full inbox. `InboxResponseEvent.messages` is now a per-source batch, which can be partial or empty.
- Code that treats `refreshInbox()` as complete when every source has finished, or that calls it repeatedly, for example on pull-to-refresh. The future completes with the first source's outcome. A call made while a refresh is pending completes with `false`, as does a call made while the inbox is disabled. No timeout is applied.
- App startup paths that call inbox APIs when the SDK isn't initialized, which can cause `requestSdk()` to never complete on iOS.
- Pinned native SDK versions and `Podfile` sources.

## Upgrade Completion Checklist

Verify that all the required upgrade changes are complete before you publish your app.

- All unified packages are upgraded: `sfmc_marketingcloudsdk` to 2.0.0, and the other packages to 1.2.0.
- `sfmc_inbox` is added if your app uses inbox messages.
- If the iOS app uses CocoaPods, the Salesforce Marketing Cloud CocoaPods specs source is added to `ios/Podfile`, and the Marketing Cloud pods are updated with `pod update`.
- Inbox call sites use the `InboxApi` instance from `InboxModule.requestSdk()` instead of static `MarketingCloudSdk` methods.
- Inbox type imports are moved to `sfmc_inbox`.
- `trackInboxMessageOpened` call sites pass an `InboxMessage` instead of a message ID.
- Inbox calls handle `PlatformException` errors (`E_INBOX_UNAVAILABLE`, `E_INBOX_INIT_FAILED`, `E_INBOX_ERROR`, and `INVALID_ARGS`).
- Code that reads `InboxMessage` fields is updated to the version 2 message model.
- Inbox listeners are replaced with `InboxModule.events` stream subscriptions.
- Android and iOS native inbox configuration is moved to the inbox feature module.
- Items flagged for manual review are resolved.
- End-to-end runtime validation is complete on both Android and iOS, including inbox retrieval, read and delete operations, and inbox change events.
