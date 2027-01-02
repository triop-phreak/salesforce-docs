---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a0e90924e4161086c89af3cd7842b59d2ec97f3596ebc277d293ac34a031fa9
title: getTags
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/flutter/flutter_getTags.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_getTags.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ceb468c4e3280229010ff703e4dda8917ed8cafc13be0695d9b9c9cac08b168c
products:
  - Marketing Cloud Engagement
---
# getTags

Retrieves all tags associated with the device.

## Syntax

```dart
Future<List<String>> getTags()
```

## Returns

- `Future<List<String>>` - Returns a list of all tags associated with the device.

## Example

```dart
List<String> tags = await SfmcSdk.getTags();
print('Current tags: ${tags.join(', ')}');
```

## Related Methods

- [addTag()](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_addTag.md)
- [removeTag()](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_removeTag.md)
