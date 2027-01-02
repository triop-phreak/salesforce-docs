---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 000711094d3dc5c96ae7cfab076e645a4911bb5f3ab5e7019100c0a5e1cdf1db
title: setAnalyticsEnabled
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/react/react_setAnalyticsEnabled.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/react_setAnalyticsEnabled.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 962811f9f6e96455c0632a4840e968046dcbc2436bdc717af515b08a6595a3bb
products:
  - Marketing Cloud Engagement
---
# setAnalyticsEnabled

Enables or disables analytics in the MobilePush SDK.

## Syntax

```javascript
MCReactModule.setAnalyticsEnabled(analyticsEnabled);
```

## Parameters

| Parameter          | Type      | Description                                    |
| ------------------ | --------- | ---------------------------------------------- |
| `analyticsEnabled` | `boolean` | A flag indicating whether to enable analytics. |

## Returns

- `void` - No return value.

## Example

```javascript
import { MCReactModule } from "react-native-marketingcloudsdk";

const toggleAnalytics = (enabled) => {
  try {
    MCReactModule.setAnalyticsEnabled(enabled);
    console.log(`Analytics ${enabled ? "enabled" : "disabled"}`);
  } catch (error) {
    console.error("Error setting analytics:", error);
  }
};
```

## See Also

- [Runtime Toggles](https://developer.salesforce.com/docs/marketing/mobilepush/guide/runtime-toggles.html)

## Related Methods

- [isAnalyticsEnabled()](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/react_isAnalyticsEnabled.md)
