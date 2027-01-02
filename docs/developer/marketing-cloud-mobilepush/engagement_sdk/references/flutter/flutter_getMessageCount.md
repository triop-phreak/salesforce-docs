---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ae485ec79885ee3dfc2b15a6818a2deba378bd48120f0531bdc95a36c1b981e
title: getMessageCount
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/flutter/flutter_getMessageCount.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_getMessageCount.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1597049ec1d81e9593d947778023dc30eba84ce8db2924435161f3452c4273d2
products:
  - Marketing Cloud Engagement
---
# getMessageCount

Retrieves the total count of inbox messages for the device.

## Syntax

```dart
Future<int?> getMessageCount()
```

## Returns

- `Future<int?>` - Returns the total number of messages, or `null` if the count cannot be determined.

## Example

```dart
int? totalCount = await SfmcSdk.getMessageCount();
if (totalCount != null) {
  print('Total messages: $totalCount');
} else {
  print('Unable to get message count');
}
```

## Related Methods

- [getReadMessageCount()](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_getReadMessageCount.md)
- [getUnreadMessageCount()](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_getUnreadMessageCount.md)
- [getDeletedMessageCount()](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_getDeletedMessageCount.md)
