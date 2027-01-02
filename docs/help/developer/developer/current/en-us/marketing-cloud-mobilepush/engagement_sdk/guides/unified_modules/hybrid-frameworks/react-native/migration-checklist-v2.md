---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99f995b1e57c74015d619cad6ce5cad472e025e33e32833c206a8f887f3624e8
title: Upgrade Checklist for Version 2
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/unified_modules/hybrid-frameworks/react-native/migration-checklist-v2.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/migration-checklist-v2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f03c7316a5cb9b26761e66855a9f90a30e88c822d9f5b8f4f568a8110b399db
products:
  - Marketing Cloud Engagement
---
# Upgrade Checklist for Version 2

Use this checklist to validate your upgrade to version 2 of the React Native unified plugins.

## Tasks to Review Manually

These items aren't mapped automatically, so review them manually.

- Code that reads removed `InboxMessage` fields: `title`, `alert`, `url`, `inboxMessage`, and `inboxSubtitle`.
- Code that compares `messageType` against raw numbers or that assumes `customKeys` values are strings.
- Platform-specific workarounds for the inbox response listener, which was Android only in version 1.
- Inbox code that relied on empty arrays or `0` being returned when inbox was unavailable.
- Calls to `void` inbox methods that you expected to report errors. Only promise-returning methods can reject.
- Code that assumes `InboxMessageSource` is limited to `"MCE"`, `"MAM"`, or `"INBOX"`. It's typed as `string` and can also be `"UNKNOWN"`.
- Screens that register and unregister the inbox response listener independently.
- Code that renders or replaces the inbox list directly from the `sfmc_inbox_response` event. The event now carries a per-source batch, which can be partial or empty.
- Code that treats `refreshInbox()` as complete when every source has finished, or that expects messages from it. The promise resolves with the first source's outcome and returns no messages. A call made while a refresh is pending resolves to `false`, so a `false` result doesn't always mean a network failure.
- Pinned native SDK versions in your Android root project or iOS `Podfile`.
- Badge handling, if you enable the SDK-managed unread inbox badge.
- Location and proximity configuration, if your app uses these features.

## Upgrade Completion Checklist

Verify that all required upgrade changes are complete before you publish your app.

- All unified packages are upgraded: `@sfmc/react-native-marketingcloudsdk` to 2.0.0, and the other packages to 1.2.0.
- `@sfmc/react-native-inbox` is added if your app uses inbox messages.
- The Marketing Cloud iOS pods are updated with `pod update`, and `SFInboxFeatureSDK` resolves.
- All inbox calls use `InboxModule.requestSdk()` instead of the Marketing Cloud Engagement module.
- `InboxMessage` and `InboxResponseEvent` type imports are moved to `@sfmc/react-native-inbox`.
- Promise-returning inbox calls handle `E_INBOX_INIT_FAILED`, `E_INBOX_UNAVAILABLE`, and `E_INBOX_ERROR` errors.
- Code that reads `InboxMessage` fields is updated to the version 2 message model.
- Inbox listeners use `InboxModule.getEmitter()` and the `sfmc_inbox_response` event.
- `NotificationMessage` imports from `@sfmc/react-native-push` are removed.
- Android and iOS native inbox configuration is moved to the inbox feature module.
- Manual review items are resolved or explicitly accepted.
- End-to-end runtime validation is complete on both Android and iOS, including inbox retrieval, read and delete operations, and inbox change events.
