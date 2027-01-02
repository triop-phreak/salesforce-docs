---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9711a04bba5cf69d5945ff2041b3f85430189caefd9a5de696d78e9b62b83b6a
title: isAnalyticsEnabled
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/react/react_isAnalyticsEnabled.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/react_isAnalyticsEnabled.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5d179b1c7f10021fc9a3dcca6f3f44893523c5bcb58bece4dd49ef68f0d3a82
products:
  - Marketing Cloud Engagement
---
# isAnalyticsEnabled

Checks if analytics is enabled in the MobilePush SDK.

## Syntax

```javascript
MCReactModule.isAnalyticsEnabled() ⇒ Promise.<boolean>
```

## Returns

- `Promise.<boolean>` - A promise to the boolean representation of whether analytics is enabled.

## Example

```javascript
import { MCReactModule } from "react-native-marketingcloudsdk";

const checkAnalyticsStatus = async () => {
  try {
    const isEnabled = await MCReactModule.isAnalyticsEnabled();
    console.log("Analytics enabled:", isEnabled);
  } catch (error) {
    console.error("Error checking analytics status:", error);
  }
};
```

## See Also

- [Runtime Toggles](https://developer.salesforce.com/docs/marketing/mobilepush/guide/runtime-toggles.html)

## Related Methods

- [setAnalyticsEnabled()](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/react_setAnalyticsEnabled.md)
