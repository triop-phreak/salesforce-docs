---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a7e7c04c440b7781907a230df305cc2b9f894a8b01cda7bd4adbdff6d8abc672
title: setMessageRead
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/flutter/flutter_setMessageRead.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_setMessageRead.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5dc15f358487a57150c29cfcacbddce95b7da5d692c3467a1033d42c49985a65
products:
  - Marketing Cloud Engagement
---
# setMessageRead

Marks a specific inbox message as read.

## Syntax

```dart
Future<void> setMessageRead(String messageId)
```

## Parameters

- `messageId` (String) - The unique identifier of the message to mark as read

## Returns

- `Future<void>` - Completes when the message has been marked as read.

## Example

```dart
try {
  await SfmcSdk.setMessageRead('msg123');
  print('Message marked as read');
} catch (e) {
  print('Failed to mark message as read: $e');
}
```

## Related Methods

- [deleteMessage()](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_deleteMessage.md)
- [markAllMessagesRead()](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_markAllMessagesRead.md)
