---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bfad56b7e91d5444522cbf37ddae97af243308ceeeeb12bb9aee0036455c1063
title: addTag
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/react/react_addTag.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/react_addTag.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: baa41a69f085c192dfe3a718338c4848331aa5934ba0befec768fdc6e58b7b1e
products:
  - Marketing Cloud Engagement
---
# addTag

Adds a tag to the list of tags in the registration.

## Syntax

```javascript
MCReactModule.addTag(tag);
```

## Parameters

| Parameter | Type     | Description                                             |
| --------- | -------- | ------------------------------------------------------- |
| `tag`     | `string` | The tag to add to the list of tags in the registration. |

## Returns

- `void` - No return value.

## Example

```javascript
import { MCReactModule } from "react-native-marketingcloudsdk";

const addUserTags = () => {
  try {
    MCReactModule.addTag("premium_user");
    MCReactModule.addTag("newsletter_subscriber");
    console.log("Tags added successfully");
  } catch (error) {
    console.error("Error adding tag:", error);
  }
};
```

## See Also

- [removeTag() Method](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/react_removeTag.md)
- [getTags() Method](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/react_getTags.md)
- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/MarketingCloudSdk/8.0/-marketing%20-cloud%20-s-d-k/com.salesforce.marketingcloud.registration/-registration-manager/-editor/add-tag.html)
- _SDK Reference for iOS_: [MarketingCloudSdk Class](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/ios-sdk-v11/mce-sdk/classes/marketingcloudsdk.md)
