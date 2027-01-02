---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3febc7f8e600853517bbec9ba30c18dfdd2ccd9f1f56191ed43aa031d0997667
title: getTags
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/react/react_getTags.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/react_getTags.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2462742bd319801760d6fe2f677263f9b0413421340992fa346061ed29cd48e6
products:
  - Marketing Cloud Engagement
---
# getTags

Returns the tags currently set on the device.

## Syntax

```javascript
MCReactModule.getTags() ⇒ Promise.<Array.<string>>
```

## Returns

- `Promise.<Array.<string>>` - A promise to the array of tags currently set in the native SDK.

## Example

```javascript
import { MCReactModule } from "react-native-marketingcloudsdk";

const getDeviceTags = async () => {
  try {
    const tags = await MCReactModule.getTags();
    console.log("Current tags:", tags);
    tags.forEach((tag) => {
      console.log(`Tag: ${tag}`);
    });
  } catch (error) {
    console.error("Error getting tags:", error);
  }
};
```

## See Also

- [addTag() Method](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/react_addTag.md)
- [removeTag() Method](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/react_removeTag.md)
