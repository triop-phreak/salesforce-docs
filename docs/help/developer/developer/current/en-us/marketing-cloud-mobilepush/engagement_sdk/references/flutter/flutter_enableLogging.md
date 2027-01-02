---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: abe02c19496cac74aa48e2f7291f0a5b33d2448b4a29fb064269a418f44b7359
title: enableLogging
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/flutter/flutter_enableLogging.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_enableLogging.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 859e0fe6549a8271c17e20081ec44f9df77bb05cf4403ea1fd987126cda8f517
products:
  - Marketing Cloud Engagement
---
# enableLogging

Enables SDK logging for debugging purposes.

## Syntax

```dart
Future<void> enableLogging()
```

## Returns

- `Future<void>` - Completes when logging has been enabled.

## Example

```dart
try {
  await SfmcSdk.enableLogging();
  print('SDK logging enabled');
} catch (e) {
  print('Failed to enable logging: $e');
}
```

## Related Methods

- [disableLogging()](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_disableLogging.md)
- [logSdkState()](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_logSdkState.md)
