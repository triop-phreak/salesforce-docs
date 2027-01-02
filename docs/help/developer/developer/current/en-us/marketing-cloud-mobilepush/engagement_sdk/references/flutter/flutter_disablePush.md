---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6484c4a3317d5c2fe9b2174772de9174723c09bd6200aa2683ae7326aee81090
title: disablePush
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/flutter/flutter_disablePush.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_disablePush.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: acbe31218c497ea1cbb457ede290031878742db1a1dabe3d13f08f496ee8ef75
products:
  - Marketing Cloud Engagement
---
# disablePush

Disables push notifications for the device.

## Syntax

```dart
Future<void> disablePush()
```

## Returns

- `Future<void>` - Completes when push notifications have been disabled.

## Example

```dart
try {
  await SfmcSdk.disablePush();
  print('Push notifications disabled successfully');
} catch (e) {
  print('Failed to disable push notifications: $e');
}
```

## Related Methods

- [isPushEnabled()](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_isPushEnabled.md)
- [enablePush()](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_enablePush.md)
