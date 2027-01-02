---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c988d1eb756b78b6bfe2d9756e9818a3aa15bb9a3b0c0fc5bc05239fd15b42a5
title: isPiAnalyticsEnabled
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/flutter/flutter_isPiAnalyticsEnabled.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_isPiAnalyticsEnabled.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a0678369c956346599ede67459020211e480a1774b729bbde826a5555ad214a9
products:
  - Marketing Cloud Engagement
---
# isPiAnalyticsEnabled

Checks if PI (Predictive Intelligence) analytics tracking is enabled for the SDK.

## Syntax

```dart
Future<bool> isPiAnalyticsEnabled()
```

## Returns

- `Future<bool>` - Returns `true` if PI analytics is enabled, `false` if disabled.

## Example

```dart
bool isEnabled = await SfmcSdk.isPiAnalyticsEnabled();
if (isEnabled) {
  print('PI Analytics is enabled');
} else {
  print('PI Analytics is disabled');
}
```

## Related Methods

- [setPiAnalyticsEnabled()](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_setPiAnalyticsEnabled.md)
