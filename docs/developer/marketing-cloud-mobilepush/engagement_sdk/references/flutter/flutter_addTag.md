---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7cac60f9d09aae77b96883e21f5aae3f1e8d18d816d761b91cb778d5770c2c32
title: addTag
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/flutter/flutter_addTag.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_addTag.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9fce7514ecfcdf83f5411adeb390ac9420cff9c2fffd78eea383538fe2120660
products:
  - Marketing Cloud Engagement
---
# addTag

Adds a tag to the device for targeted messaging.

## Syntax

```dart
Future<void> addTag(String tag)
```

## Parameters

- `tag` (String) - The tag to add

## Returns

- `Future<void>` - Completes when the tag has been added.

## Example

```dart
try {
  await SfmcSdk.addTag('premium_user');
  await SfmcSdk.addTag('newsletter_subscriber');
  print('Tags added successfully');
} catch (e) {
  print('Failed to add tag: $e');
}
```

## Related Methods

- [removeTag()](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_removeTag.md)
- [getTags()](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_getTags.md)
