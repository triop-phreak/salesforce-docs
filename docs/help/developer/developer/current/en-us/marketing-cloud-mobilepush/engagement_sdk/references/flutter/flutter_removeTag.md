---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9229a4682c9ca06f483462bb5eef05d4152fbc6aa9de5fffb23e45287d768dcb
title: removeTag
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/flutter/flutter_removeTag.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_removeTag.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2950347aeead88839ab3020eb4b88e2d8205ea5d772d8710f5b8b740ad6274e4
products:
  - Marketing Cloud Engagement
---
# removeTag

Removes a tag from the device.

## Syntax

```dart
Future<void> removeTag(String tag)
```

## Parameters

- `tag` (String) - The tag to remove

## Returns

- `Future<void>` - Completes when the tag has been removed.

## Example

```dart
try {
  await SfmcSdk.removeTag('premium_user');
  print('Tag removed successfully');
} catch (e) {
  print('Failed to remove tag: $e');
}
```

## Related Methods

- [addTag()](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_addTag.md)
- [getTags()](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_getTags.md)
