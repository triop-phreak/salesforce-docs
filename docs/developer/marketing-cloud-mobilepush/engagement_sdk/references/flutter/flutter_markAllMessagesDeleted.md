---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3a64987393e342bf28ae22ff089df1f334fb03dc1fc8ccfc80e07e1be36d2e86
title: markAllMessagesDeleted
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/flutter/flutter_markAllMessagesDeleted.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_markAllMessagesDeleted.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 809b264ba5f05f752626a9c6292f6661a94c9d267105ab3aaf35c5b5fb433ec0
products:
  - Marketing Cloud Engagement
---
# markAllMessagesDeleted

Marks all inbox messages as deleted.

## Syntax

```dart
Future<void> markAllMessagesDeleted()
```

## Returns

- `Future<void>` - Completes when all messages have been marked as deleted.

## Example

```dart
try {
  await SfmcSdk.markAllMessagesDeleted();
  print('All messages marked as deleted');
} catch (e) {
  print('Failed to mark all messages as deleted: $e');
}
```

## Related Methods

- [deleteMessage()](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_deleteMessage.md)
- [markAllMessagesRead()](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_markAllMessagesRead.md)
