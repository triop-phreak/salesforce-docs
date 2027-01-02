---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3fa4e62bdc442f073856a7b8892999900d6b4bde9ee2be3edec34afedad8b251
title: "Function: initializeAnalyticsSdk()"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1/functions/initializeAnalyticsSdk.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/initializeAnalyticsSdk.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d6503cea4a684873ac2fde5d7cd361c121f9b7c59b394f398ca0cbd71748c3c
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

//Listening to global ERROR event, such as SDK or component initialization failures.
analyticsEventTarget.addEventListener(EventName.ERROR, (errorEvent) => {		
	//Error details (such as error code and message) are available in the event object
    console.log("Received a global error event", errorEvent)				
});

//Configuration object for initializing the Tableau Next Embedding SDK
await initializeAnalyticsSdk({                 
    //The frontdoor URL required for authentication 
    authCredential: "<%- authCredential %>",	   
    //The Salesforce org URL that hosts the Analytics component to be embedded.
    orgUrl: '<%- org-url %>'                    
});

const analyticsDashboard = new AnalyticsDashboard({
    //The parent ID or element to render the component in
    parentIdOrElement: '<%- parent-element %>',
    //The ID or API name of the component to embed   
    idOrApiName: '<%- dashboard-id-or-api-name %>'
});    

//Listening to component specific ERROR event
analyticsDashboard.addEventListener(EventName.ERROR, (event) => {			
    // Error details (such as error code and message) are available in the event object
    console.log("Received error", event);		
});

//Listening to COMPONENT_LOADED event triggered when the component gets loaded
analyticsDashboard.addEventListener(EventName.COMPONENT_LOADED, () => {			
     console.log("Component Loaded");
});

//Renders the dashboard in the parent HTML element
analyticsDashboard.render();                           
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

//Listening to global ERROR event, such as SDK or component initialization failures.
analyticsEventTarget.addEventListener(EventName.ERROR, (errorEvent) => {		
	//Error details (such as error code and message) are available in the event object
    console.log("Received a global error event", errorEvent)				
});

//Configuration object for initializing the Tableau Next Embedding SDK
const config: AnalyticsSdkConfig = {		
    //The frontdoor url required for authentication			
    authCredential: "<%- authCredential %>",	
    //The Salesforce org URL that hosts the Analytics component to be embedded.		
    orgUrl: "<%- org-url %>"							
};
await initializeAnalyticsSdk(config);

//Defines the properties required for configuring a dashboard component.
const dashboardProps: DashboardProps = {			
    //The parent ID or element to render the component i	
    parentIdOrElement: '<%- parent-element %>',   	
    //The ID or API name of the component to embed
    idOrApiName: '<%- dashboard-id-or-api-name %>'  
};

//A web component for embedding an analytics dashboard
const analyticsDashboard: AnalyticsDashboard = new AnalyticsDashboard(dashboardProps);    

//Listening to component specific ERROR event
analyticsDashboard.addEventListener(EventName.ERROR, (event) => {			
    //Error details (such as error code and message) are available in the event object
    console.log("Received error", event);		
});

//Listening to COMPONENT_LOADED event triggered when the component gets loaded
analyticsDashboard.addEventListener(EventName.COMPONENT_LOADED, () => {			
     console.log("Component Loaded");
});

//Renders the dashboard in the parent HTML element
analyticsDashboard.render();     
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
            // Must be Lightning URL
            orgUrl: "https://org1.lightning.force.com"  
        },
        {
            authCredential: "https://org2.salesforce.com/secur/frontdoor.jsp?sid=123...",
            // Must be Lightning URL
            orgUrl: "https://org2.lightning.force.com"  
        }
    ]
});

// When creating components in multi-org scenarios, always specify orgUrl
const dashboard1 = new AnalyticsDashboard({
    parentIdOrElement: 'container1',
    idOrApiName: 'Dashboard1',
    // Required in multi-org
    orgUrl: 'https://org1.lightning.force.com'  
});

const dashboard2 = new AnalyticsDashboard({
    parentIdOrElement: 'container2',
    idOrApiName: 'Dashboard2',
    // Required in multi-org
    orgUrl: 'https://org2.lightning.force.com'  
});
```

**Note:** The `orgUrl` parameter must be a Lightning URL (e.g., `https://yourorg.lightning.force.com`), not the `my.salesforce.com` domain URL.
