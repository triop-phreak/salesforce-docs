---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca686172b995f8500278a975cb6a5b2a613806142e4aa5cea07adbd708cb7710
title: "Function: initializeAnalyticsSdk()"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.1/functions/initializeAnalyticsSdk.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/initializeAnalyticsSdk.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 269940b4d2ae375fe9881c08e0ef6fbcada98bbce9d34f746332dc0257838e00
products:
  - Tableau Next
---
# Function: initializeAnalyticsSdk()

> **initializeAnalyticsSdk**(`config`): `Promise`\<[`BootstrapResponse`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/BootstrapResponse.md)\>

Use this method to initialize the Analytics Embedding SDK with the provided configuration.
Calling this method clears all event data before initialization.
Successful initialization triggers a `successEvent`, while any failures due to configuration or authorization issues trigger an `errorEvent`.

## Parameters

• **config**: [`AnalyticsSdkConfig`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/AnalyticsSdkConfig.md)

The configuration to use for SDK initialization

## Returns

`Promise`\<[`BootstrapResponse`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/BootstrapResponse.md)\>

A promise that resolves to the result of the initialization.
 ## Usage
```javascript
//JavaScript
// Importing required modules and libraries from the Tableau Next Embedding SDK
import {initializeAnalyticsSdk, AnalyticsDashboard, analyticsEventTarget} from '@salesforce/analytics-embedding-sdk';

analyticsEventTarget.addEventListener(EventName.ERROR, (errorEvent) => {		//Listening to global ERROR event, such as SDK or component initialization failures.
		console.log("Received a global error event", errorEvent)				//Error details, such as error code and message, are available in the event object
});

await initializeAnalyticsSdk({                  //Configuration object for initializing the Tableau Next Embedding SDK
    authCredential: "<%- authCredential %>",	   //The frontdoor URL required for authentication
    orgUrl: '<%- org-url %>'                    //The Salesforce org URL that hosts the Analytics component to be embedded.
});

const analyticsDashboard = new AnalyticsDashboard({
    parentIdOrElement: '<%- parent-element %>',   //The parent ID or element to render the component in
    idOrApiName: '<%- dashboard-id-or-api-name %>'});    //The ID or API name of the component to embed

analyticsDashboard.addEventListener(EventName.ERROR, (event) => {			//Listening to component specific ERROR event
     console.log("Received error", event);		// Error details (such as error code and message) are available in the event object
});

analyticsDashboard.addEventListener(EventName.COMPONENT_LOADED, () => {			//Listening to COMPONENT_LOADED event triggered when the component gets loaded
     console.log("Component Loaded");
});

analyticsDashboard.render();                           //Renders the dashboard in the parent HTML element
```
```typescript
//TypeScript
// Importing required modules and libraries from the Tableau Next Embedding SDK
import {
      AnalyticsDashboard,
      initializeAnalyticsSdk,
		 analyticsEventTarget,
      type DashboardProps,
      type AnalyticsSdkConfig
} from '@salesforce/analytics-embedding-sdk';

analyticsEventTarget.addEventListener(EventName.ERROR, (errorEvent) => {		//Listening to global ERROR event, such as SDK or component initialization failures.
		console.log("Received a global error event", errorEvent)				//Error details, such as error code and message, are available in the event object
});

const config: AnalyticsSdkConfig = {					//Configuration object for initializing the Tableau Next Embedding SDK
 authCredential: "<%- authCredential %>",			//The frontdoor url required for authentication
 orgUrl: "<%- org-url %>"							//The Salesforce org URL that hosts the Analytics component to be embedded.
};
await initializeAnalyticsSdk(config);

const dashboardProps: DashboardProps = {				//Defines the properties required for configuring a dashboard component.
     parentIdOrElement: '<%- parent-element %>',   	//The parent ID or element to render the component in
     idOrApiName: '<%- dashboard-id-or-api-name %>'   //The ID or API name of the component to embed
};

const analyticsDashboard: AnalyticsDashboard = new AnalyticsDashboard(dashboardProps);    //A web component for embedding an analytics dashboard

analyticsDashboard.addEventListener(EventName.ERROR, (event) => {			//Listening to component specific ERROR event
     console.log("Received error", event);		//Error details (such as error code and message) are available in the event object
});

analyticsDashboard.addEventListener(EventName.COMPONENT_LOADED, () => {			//Listening to COMPONENT_LOADED event triggered when the component gets loaded
     console.log("Component Loaded");
});

analyticsDashboard.render();     //Renders the dashboard in the parent HTML element
```

## Multi-org Support

The SDK supports initializing and embedding components from multiple Salesforce orgs.
Use the `orgConfigs` array to configure multiple orgs:

```javascript
// Multi-org initialization
await initializeAnalyticsSdk({
    orgConfigs: [
        {
            authCredential: "https://org1.salesforce.com/secur/frontdoor.jsp?sid=123...",
            orgUrl: "https://org1.lightning.force.com"  // Must be Lightning URL
        },
        {
            authCredential: "https://org2.salesforce.com/secur/frontdoor.jsp?sid=123...",
            orgUrl: "https://org2.lightning.force.com"  // Must be Lightning URL
        }
    ]
});

// When creating components in multi-org scenarios, always specify orgUrl
const dashboard1 = new AnalyticsDashboard({
    parentIdOrElement: 'container1',
    idOrApiName: 'Dashboard1',
    orgUrl: 'https://org1.lightning.force.com'  // Required in multi-org
});

const dashboard2 = new AnalyticsDashboard({
    parentIdOrElement: 'container2',
    idOrApiName: 'Dashboard2',
    orgUrl: 'https://org2.lightning.force.com'  // Required in multi-org
});
```

## Auth Redirect Flow (Single-Org or Multi-Org: MFA / Password Reset)

In multi-org scenarios, each org can complete with a different outcome. In single-org scenarios,
the same redirect handling applies for the single org. If an org requires additional
authentication, like a MFA challenge or password reset, this method can return a non-success state
for that org with redirect metadata in `orgStates`:
- `state`: `AUTH_REDIRECT`
- `redirectUrl`: org-provided relative redirect path
- `redirectOrigin`: org-provided origin

For each org in `AUTH_REDIRECT`, open `${redirectOrigin}${redirectUrl}` in a popup/tab and complete
the required auth step, then call `retryOrAddOrgs()` for the affected org(s) to resume initialization.

Retry parameter patterns:
- Standard retry: use a fresh frontdoor URL/session credential
  `{ orgUrl, authCredential: "<frontdoor url>" }`
- MFA/password-reset resumed session (supported): use org URL as credential
  `{ orgUrl, authCredential: orgUrl }`

When the MFA/password-reset completes and session is established, you can retry with
`authCredential: orgUrl` without regenerating frontdoor URL. If the retry fails, regenerate
frontdoor URL and retry.

**Note:** The `orgUrl` parameter must be a Lightning URL (e.g., `https://yourorg.lightning.force.com`), not the my.salesforce.com domain URL.
