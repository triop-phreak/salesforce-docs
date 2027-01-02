---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 390e528be8adf8a0c47b25243bf649618b340aca28065cc65c80bb2bb0079ec6
title: isAnalyticsEnabled
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/flutter/flutter_isAnalyticsEnabled.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_isAnalyticsEnabled.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e9c4ff45ed4f1fbcbd50f39e0c72806595931d87fc68cf5515382f1aabb7240
products:
  - Marketing Cloud Engagement
---
# isAnalyticsEnabled

Checks if analytics tracking is enabled for the SDK.

## Syntax

```dart
Future<bool> isAnalyticsEnabled()
```

## Returns

- `Future<bool>` - Returns `true` if analytics is enabled, `false` if disabled.

## Example

```dart
bool isEnabled = await SfmcSdk.isAnalyticsEnabled();
if (isEnabled) {
  print('Analytics is enabled');
} else {
  print('Analytics is disabled');
}
```

## Related Methods

- [setAnalyticsEnabled()](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_setAnalyticsEnabled.md)
