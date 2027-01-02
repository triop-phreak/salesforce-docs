---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a20428768df55bdedee6d63fd187edc2b5229ea28144f05f0ebfa948e736493f
title: getDeletedMessageCount
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/flutter/flutter_getDeletedMessageCount.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_getDeletedMessageCount.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54975bc89142ed692081fec2fc24766a2f174a9d67913e5a8d5cc7816514cbdc
products:
  - Marketing Cloud Engagement
---
# getDeletedMessageCount

Retrieves the count of deleted inbox messages for the device.

## Syntax

```dart
Future<int?> getDeletedMessageCount()
```

## Returns

- `Future<int?>` - Returns the number of deleted messages, or `null` if the count cannot be determined.

## Example

```dart
int? deletedCount = await SfmcSdk.getDeletedMessageCount();
if (deletedCount != null) {
  print('Deleted messages: $deletedCount');
} else {
  print('Unable to get deleted message count');
}
```

## Related Methods

- [getMessageCount()](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_getMessageCount.md)
- [getReadMessageCount()](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_getReadMessageCount.md)
- [getUnreadMessageCount()](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_getUnreadMessageCount.md)
