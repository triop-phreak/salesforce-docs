---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99668e438d4f3c34f5c7c30bd1a4ebee8c4a8732b43797e1bb51abbb2eeb4dd6
title: "Variable: analyticsEventTarget"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.0/variables/analyticsEventTarget.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/analyticsEventTarget.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 370ef6605c6911f567a584335c0b8fe030795fe21c819b5987110731a726dd76
products:
  - Tableau Next
---
# Variable: analyticsEventTarget

> `const` **analyticsEventTarget**: `EventTarget`

Use this global event target to listen for failure events during SDK initialization or as the component is rendering.
For example, if the `intializeAnalyticsSdk` function fails due to an invalid `orgUrl` parameter value.

## Example

```typescript
import { analyticsEventTarget, EventName } from "@salesforce/analytics-embedding-sdk";

analyticsEventTarget.addEventListener(EventName.ERROR, (errorEvent) => {
  //Listening to global ERROR event, such as SDK or component initialization failures.
  console.log("Received a global error event", errorEvent); //Error details, such as error code and message, are available in the event object
});
```
