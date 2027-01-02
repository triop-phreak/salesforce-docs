---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 999892bb34adde0d2e12e42ccd1133c6a96d0224aed4ed694b697d1773cf7ef4
title: setAnalyticsEnabled
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/flutter/flutter_setAnalyticsEnabled.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_setAnalyticsEnabled.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e07dd15e76ac138ff52425717f07899544176b1fb86f19b2d4acccd85583af6
products:
  - Marketing Cloud Engagement
---
# setAnalyticsEnabled

Enables or disables analytics tracking for the SDK.

## Syntax

```dart
Future<void> setAnalyticsEnabled(bool analyticsEnabled)
```

## Parameters

- `analyticsEnabled` (bool) - `true` to enable analytics, `false` to disable

## Returns

- `Future<void>` - Completes when the analytics setting has been updated.

## Example

```dart
try {
  await SfmcSdk.setAnalyticsEnabled(true);
  print('Analytics enabled');
} catch (e) {
  print('Failed to set analytics: $e');
}
```

## Related Methods

- [isAnalyticsEnabled()](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_isAnalyticsEnabled.md)
