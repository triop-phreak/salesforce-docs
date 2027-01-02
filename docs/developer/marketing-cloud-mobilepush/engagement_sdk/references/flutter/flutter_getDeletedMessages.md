---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c1000efe3e1cb0ad5fcf7115e023effc110fea967a15ee40d13ad612fbfea893
title: getDeletedMessages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/flutter/flutter_getDeletedMessages.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_getDeletedMessages.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ec8676631571093c01647f5ba576a0ddd7384cfbf4c0e33aa595e01d2541acb
products:
  - Marketing Cloud Engagement
---
# getDeletedMessages

Retrieves all deleted inbox messages for the device.

## Syntax

```dart
Future<List<InboxMessage>> getDeletedMessages()
```

## Returns

- `Future<List<InboxMessage>>` - Returns a list of deleted inbox messages.

## Example

```dart
List<InboxMessage> deletedMessages = await SfmcSdk.getDeletedMessages();
print('Deleted messages: ${deletedMessages.length}');
for (InboxMessage message in deletedMessages) {
  print('Deleted message: ${message.subject}');
}
```

## Related Methods

- [getMessages()](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_getMessages.md)
- [getReadMessages()](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_getReadMessages.md)
- [getUnreadMessages()](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_getUnreadMessages.md)
