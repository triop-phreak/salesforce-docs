---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8fa05276331476d713c66837717d71cb4bebe1452859934e49751b50d921984f
title: disableLogging
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/react/react_disableLogging.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/react_disableLogging.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec3c2280b271575ea1667e2fb004f7742e9c5db48e7db18dc738256d3e5b3f47
products:
  - Marketing Cloud Engagement
---
# disableLogging

Disables verbose logging within the native MobilePush SDK.

## Syntax

```javascript
MCReactModule.disableLogging();
```

## Returns

- `void` - No return value.

## Example

```javascript
import { MCReactModule } from "react-native-marketingcloudsdk";

const disableSDKLogging = () => {
  try {
    MCReactModule.disableLogging();
    console.log("SDK logging disabled");
  } catch (error) {
    console.error("Error disabling logging:", error);
  }
};
```

## See Also

- [enableLogging() Methods](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/react_enableLogging.md)
- [logSdkState() Methods](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/react_logSdkState.md)
- [Troubleshoot Issues in Android Apps](https://developer.salesforce.com/docs/marketing/mobilepush/guide/troubleshooting-android.html#check-the-sdks-log-output)
- _SDK Reference for iOS_: [Logger Methods](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/ios-sdk-v11/sfmc-sdk/classes/sfmcsdk.md#logger-methods)
