---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3fccb9007ec1849876425d8e1adccdc41c9f755086e70a8eb243fe920593814
title: "Variable: analyticsEventTarget"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1/variables/analyticsEventTarget.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/analyticsEventTarget.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 298ad35bf1e086374a0b402e3223194ae7057276ba1ba8c0cf5bdd23a926ccad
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

//Listening to global ERROR event, such as SDK or component initialization failures.
analyticsEventTarget.addEventListener(EventName.ERROR, (errorEvent) => {		
	//Error details (such as error code and message) are available in the event object
	console.log("Received a global error event", errorEvent)				
});
```
