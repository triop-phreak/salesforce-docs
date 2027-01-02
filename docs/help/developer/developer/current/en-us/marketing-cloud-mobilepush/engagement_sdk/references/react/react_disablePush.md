---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e016bfef6dc6cb19f25bc87aa365e2030cba28c365eae2de47df3faab00c4722
title: disablePush
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/react/react_disablePush.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/react_disablePush.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 616142c7bd71447bc92b787a52be3c3bd3fb7f747769547458fc6ae2e07e984f
products:
  - Marketing Cloud Engagement
---
# disablePush

Disables push messaging in the MobilePush SDK.

## Syntax

```javascript
MCReactModule.disablePush();
```

## Returns

- `void` - No return value.

## Example

```javascript
import { MCReactModule } from "react-native-marketingcloudsdk";

const disablePushNotifications = () => {
  try {
    MCReactModule.disablePush();
    console.log("Push notifications disabled");
  } catch (error) {
    console.error("Error disabling push:", error);
  }
};
```

## See Also

- [isPushEnabled() Method](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/react_isPushEnabled.md)
- [enablePush() Method](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/react_enablePush.md)
