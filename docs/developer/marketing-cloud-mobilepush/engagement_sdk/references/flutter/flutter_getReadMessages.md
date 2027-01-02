---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 069cb8d87f39311d88444109d328e427834803057eca09f13306518deb623ef3
title: getReadMessages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/flutter/flutter_getReadMessages.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_getReadMessages.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0c9c73f0bd8aca88a37cca5ccfd097696605ef645946541dd0af3649cef6a4e
products:
  - Marketing Cloud Engagement
---
# getReadMessages

Retrieves all read inbox messages for the device.

## Syntax

```dart
Future<List<InboxMessage>> getReadMessages()
```

## Returns

- `Future<List<InboxMessage>>` - Returns a list of read inbox messages.

## Example

```dart
List<InboxMessage> readMessages = await SfmcSdk.getReadMessages();
print('Read messages: ${readMessages.length}');
for (InboxMessage message in readMessages) {
  print('Read message: ${message.subject}');
}
```

## Related Methods

- [getMessages()](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_getMessages.md)
- [getUnreadMessages()](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_getUnreadMessages.md)
- [getDeletedMessages()](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_getDeletedMessages.md)
