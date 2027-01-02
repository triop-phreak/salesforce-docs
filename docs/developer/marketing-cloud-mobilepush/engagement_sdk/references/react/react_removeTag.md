---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e1ed2a1cc86fbe65f45361d1fd5f31d452e9c0484b4172b45221f64ccd18dbb1
title: removeTag
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/react/react_removeTag.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/react_removeTag.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08a71a12eb595db4a277f1447e4e99d85bf296b441fcf6b05900b8f8ef76e142
products:
  - Marketing Cloud Engagement
---
# removeTag

Removes a tag from the list of tags in the registration.

## Syntax

```javascript
MCReactModule.removeTag(tag);
```

## Parameters

| Parameter | Type     | Description                                                  |
| --------- | -------- | ------------------------------------------------------------ |
| `tag`     | `string` | The tag to remove from the list of tags in the registration. |

## Returns

- `void` - No return value.

## Example

```javascript
import { MCReactModule } from "react-native-marketingcloudsdk";

const removeUserTag = () => {
  try {
    MCReactModule.removeTag("premium_user");
    console.log("Tag removed successfully");
  } catch (error) {
    console.error("Error removing tag:", error);
  }
};
```

## See Also

- [addTag() Method](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/react_addTag.md)
- [getTags() Method](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/react_getTags.md)
- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/MarketingCloudSdk/8.0/-marketing%20-cloud%20-s-d-k/com.salesforce.marketingcloud.registration/-registration-manager/-editor/remove-tag.html)
- _SDK Reference for iOS_: [removeTag() Method](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/ios-sdk-v11/mce-sdk/classes/marketingcloudsdk.md#removetag_)
