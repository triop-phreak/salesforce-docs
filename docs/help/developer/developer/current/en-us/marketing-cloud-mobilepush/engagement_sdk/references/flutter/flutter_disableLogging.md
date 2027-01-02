---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f02be9896693e0d5a7df7fafad1259daf0dd1d7cde1c77ca4048db5b6fed679e
title: disableLogging
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/flutter/flutter_disableLogging.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_disableLogging.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1184321dada93c3d2c42f7ae1504b17ea6140e94be7c9c0c8e8e96223ce1ab2
products:
  - Marketing Cloud Engagement
---
# disableLogging

Disables SDK logging.

## Syntax

```dart
Future<void> disableLogging()
```

## Returns

- `Future<void>` - Completes when logging has been disabled.

## Example

```dart
try {
  await SfmcSdk.disableLogging();
  print('SDK logging disabled');
} catch (e) {
  print('Failed to disable logging: $e');
}
```

## Related Methods

- [enableLogging()](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_enableLogging.md)
- [logSdkState()](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_logSdkState.md)
