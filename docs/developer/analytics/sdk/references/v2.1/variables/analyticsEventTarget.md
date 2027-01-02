---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5b82efec855e208cf5264738947fc8589d764ae9c28c5382cccae55276c8587
title: "Variable: analyticsEventTarget"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.1/variables/analyticsEventTarget.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/analyticsEventTarget.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af0b3e871f9c362ddf00342289e49ac7cf34aa468c310f5aedf022dfd29c9abf
products:
  - Tableau Next
---
# Variable: analyticsEventTarget

> `const` **analyticsEventTarget**: `EventTarget`

Use this global event target to listen for failure events during SDK initialization or as the component is rendering.
For example, if the `intializeAnalyticsSdk` function fails due to an invalid `orgUrl` parameter value.

## Example

```typescript
import {analyticsEventTarget, EventName} from '@salesforce/analytics-embedding-sdk';

analyticsEventTarget.addEventListener(EventName.ERROR, (errorEvent) => {		//Listening to global ERROR event, such as SDK or component initialization failures.
		console.log("Received a global error event", errorEvent)				//Error details, such as error code and message, are available in the event object
});
```
