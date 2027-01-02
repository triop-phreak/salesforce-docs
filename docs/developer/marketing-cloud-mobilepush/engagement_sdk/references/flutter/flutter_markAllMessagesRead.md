---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2afb86f46f07f61360496ab78574389b74cb8b911df09aa21e95b9202cc74aaa
title: markAllMessagesRead
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/flutter/flutter_markAllMessagesRead.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_markAllMessagesRead.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 347cc3591f1ccbca8840c26e65ba993381d67c9f39687c7f67a2e99692cc1a39
products:
  - Marketing Cloud Engagement
---
# markAllMessagesRead

Marks all inbox messages as read.

## Syntax

```dart
Future<void> markAllMessagesRead()
```

## Returns

- `Future<void>` - Completes when all messages have been marked as read.

## Example

```dart
try {
  await SfmcSdk.markAllMessagesRead();
  print('All messages marked as read');
} catch (e) {
  print('Failed to mark all messages as read: $e');
}
```

## Related Methods

- [setMessageRead()](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_setMessageRead.md)
- [markAllMessagesDeleted()](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_markAllMessagesDeleted.md)
