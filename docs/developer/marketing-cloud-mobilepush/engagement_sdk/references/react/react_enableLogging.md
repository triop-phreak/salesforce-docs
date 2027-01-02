---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 034dd85b752d78718edacb71d24f8642bea9ede1089d1f5d217fab5266a189bb
title: enableLogging
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/react/react_enableLogging.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/react_enableLogging.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0046512c7d60321e437979eab68c4f8b103bb6018ac5fb53e8422efd0cd7990b
products:
  - Marketing Cloud Engagement
---
# enableLogging

Enables verbose logging within the native MobilePush SDK and Unified SFMC SDK.

## Syntax

```javascript
MCReactModule.enableLogging();
```

## Returns

- `void` - No return value.

## Example

```javascript
import { MCReactModule } from "react-native-marketingcloudsdk";

const enableSDKLogging = () => {
  try {
    MCReactModule.enableLogging();
    console.log("SDK logging enabled");
  } catch (error) {
    console.error("Error enabling logging:", error);
  }
};
```

## See Also

- [disableLogging() Method](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/react_disableLogging.md)
- [logSdkState() Method](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/react_logSdkState.md)
- [Troubleshoot Issues in Android Apps](https://developer.salesforce.com/docs/marketing/mobilepush/guide/troubleshooting-android.html#check-the-sdks-log-output)
- _SDK Reference for iOS_: [Logger Methods](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/ios-sdk-v11/sfmc-sdk/classes/sfmcsdk.md#logger-methods)
