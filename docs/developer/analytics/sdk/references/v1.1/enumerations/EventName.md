---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49353cd70209cc4784f81694275d436e15c2217489b4f528eac15dc228f9064d
title: "Enumeration: EventName"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1.1/enumerations/EventName.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/EventName.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b59276a0215797e1e9efdf3cc447f5d9fe0bf03483b16a0d57ca0a24deb873f3
products:
  - Tableau Next
---
# Enumeration: EventName

Enum representing the SDK events to listen for on embedded components.
Events triggered by component functions to handle with `addEventListener()`.

- `COMPONENT_LOADED`: Event received when a component loads completely, including all metadata, filters, and layouts.
- `UPDATED_FILTERS`: Event received when the filters for a component are updated.
- `UPDATED_TIME_RANGE`: Event received when the time range for an `AnalyticsMetric` component is updated.
- `UPDATED_SELECTIONS`: Event received when the selections for an `AnalyticsVisualization` component are updated.
- `RECEIVED_FILTERS`: Event received when the list of applied filters for a component is loaded.
- `RECEIVED_PAGES`: Event received when a list of page labels for an `AnalyticsDashboard` component is loaded.
- `RECEIVED_METADATA`: Event received with metadata of the analytics component (Dashboard, Visualization).
- `RECEIVED_SELECTIONS`: Event received when the list of applied selections for an `AnalyticsVisualization` is loaded.
- `RECEIVED_LAYOUT`: Event received when the layout for an `AnalyticsMetric` component is loaded.
- `RECEIVED_DATASOURCES`: Event received when the `datasources` of the `AnalyticsDashboard` component is loaded.
- `RECEIVED_FIELDS`: Event received with fields associated with the analytics component.
- `RECEIVED_FILTER_FIELD_VALUES`: Event received with filter field values associated with a field of the analytics component.
- `RECEIVED_INTERACTION_DETAILS`: Event received with `interactionDetails` associated with the analytics component.

- `DEFAULT`: Event received when an enumerated event name isn't specified.
- `ERROR`: Event received for global SDK and component errors.

## Usage
```javascript
//JavaScript
// Importing required modules and libraries from the Tableau Next Embedding SDK
import {initializeAnalyticsSdk, AnalyticsDashboard, analyticsEventTarget} from '@salesforce/analytics-embedding-sdk';

//Listening to global ERROR event, such as SDK or component initialization failures.
analyticsEventTarget.addEventListener(EventName.ERROR, (errorEvent) => {		
     //Error details (such as error code and message) are available in the event object
     console.log("Recieved a global error event", errorEvent)				
});

//Configuration object for initializing the Tableau Next Embedding SDK
await initializeAnalyticsSdk({                  
    //The frontdoor URL required for authentication
    authCredential: "<%- authCredential %>",		
    //The Salesforce org URL that hosts the Analytics component to embed.			
    orgUrl: '<%- org-url %>'                    
});

const analyticsDashboard = new AnalyticsDashboard({
    //The parent ID or element to render the component in
    parentIdOrElement: '<%- parent-element %>',   
    //The ID or API name of the component to embed
    idOrApiName: '<%- dashboard-id-or-api-name %>'
});    

//Listening to ERROR event
analyticsDashboard.addEventListener(EventName.ERROR, () => {       
     console.log("Received error");
});

//Listening to COMPONENT_LOADED event triggered when the component gets loaded
analyticsDashboard.addEventListener(EventName.COMPONENT_LOADED, () => {       
     console.log("Component Loaded");
});

//Event received when the filters for a component are updated.
analyticsDashboard.addEventListener(EventName.UPDATED_FILTERS, () => {			
     console.log("Event received for filter change");
});

//Event received when the list of applied filters for a component is loaded.
analyticsDashboard.addEventListener(EventName.RECEIVED_FILTERS, () => {			
     console.log("Received filters list using event");
});

//Event received when a list of page labels for an AnalyticsDashboard component is loaded.
analyticsDashboard.addEventListener(EventName.RECEIVED_PAGES, () => {			
     console.log("Received page labels list using event");
});

//Event received with metadata of the analytics component ( Dashboard, Visualization).
analyticsDashboard.addEventListener(EventName.RECEIVED_METADATA, () => {			
     console.log("Metadata received");
});

//Event received when the datasources of the analytics dashboard is loaded.
analyticsDashboard.addEventListener(EventName.RECEIVED_DATASOURCES, () => {			
	console.log("Datasources received");
});

//Event received with fields associated with the analytics component.
analyticsDashboard.addEventListener(EventName.RECEIVED_FIELDS, () => {			
    console.log("Fields received");
});

//Event received with filter field values associated with a field of the analytics component.
analyticsDashboard.addEventListener(EventName.RECEIVED_FILTER_FIELD_VALUES, () => {			
    console.log("Received filter field values");
});

//Event received with interactionDetails associated with the analytics component.
analyticsDashboard.addEventListener(EventName.RECEIVED_INTERACTION_DETAILS, () => {			
    console.log("InteractionDetails received");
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
     //The frontdoor URL required for authentication
     authCredential: "<%- authCredential %>",
     //The Salesforce org URL that hosts the Analytics component to embed.					
     orgUrl: "<%- org-url %>"							
};
//Initializes the Tableau Next Embedding SDK with the provided configuration and returns a promise that resolves on successful initialization.
await initializeAnalyticsSdk(config);				

// Defines the properties required for configuring a dashboard component.
const dashboardProps: DashboardProps = {				
     //The parent ID or element to render the component in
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
analyticsDashboard.addEventListener(EventName.COMPONENT_LOADED, (event) => {			
     console.log("Component Loaded", event);
});

//Event received when the filters for a component are updated.
analyticsDashboard.addEventListener(EventName.UPDATED_FILTERS, (event) => {			
     console.log("Event received for filter change: ", event);
});

//Event received when the list of applied filters for a component is loaded.
analyticsDashboard.addEventListener(EventName.RECEIVED_FILTERS, (event) => {			
     console.log("Received filters list using event: ", event.detail);
});

//Event received when a list of page labels for an AnalyticsDashboard component is loaded.
analyticsDashboard.addEventListener(EventName.RECEIVED_PAGES, (event) => {			
     console.log("Received page labels list using event: ", event.detail);
});

/Event received with metadata of the analytics component ( Dashboard, Visualization).
analyticsDashboard.addEventListener(EventName.RECEIVED_METADATA, (event) => {			/
     console.log("Metadata received: ", event.detail);
});

//Event received when the datasources of the analytics dashboard is loaded.
analyticsDashboard.addEventListener(EventName.RECEIVED_DATASOURCES, (event) => {			
		console.log("Datasources received: ", event.detail);
});

//Event received with fields associated with the analytics component.
analyticsDashboard.addEventListener(EventName.RECEIVED_FIELDS, (event) => {			
    console.log("Fields received: ", event.detail);
});

//Event received with filter field values associated with a field of the analytics component.
analyticsDashboard.addEventListener(EventName.RECEIVED_FILTER_FIELD_VALUES, (event) => {			
    console.log("Received filter field values: ", event.detail);
});

//Event received with interactionDetails associated with the analytics component.
analyticsDashboard.addEventListener(EventName.RECEIVED_INTERACTION_DETAILS, (event) => {			
    console.log("InteractionDetails received: ", event.detail);
});

//Renders the dashboard in the parent HTML element
analyticsDashboard.render();     
```

## Enumeration Members

### COMPONENT\_LOADED

> **COMPONENT\_LOADED**: `"ComponentLoaded"`

***

### DEFAULT

> **DEFAULT**: `"DEFAULT"`

***

### ERROR

> **ERROR**: `"Error"`

***

### RECEIVED\_DATASOURCES

> **RECEIVED\_DATASOURCES**: `"ReceivedDatasources"`

***

### RECEIVED\_FIELDS

> **RECEIVED\_FIELDS**: `"ReceivedFields"`

***

### RECEIVED\_FILTERS

> **RECEIVED\_FILTERS**: `"ReceivedFilters"`

***

### RECEIVED\_FILTER\_FIELD\_VALUES

> **RECEIVED\_FILTER\_FIELD\_VALUES**: `"ReceivedFilterFieldValues"`

***

### RECEIVED\_INTERACTION\_DETAILS

> **RECEIVED\_INTERACTION\_DETAILS**: `"ReceivedInteractionDetails"`

***

### RECEIVED\_LAYOUT

> **RECEIVED\_LAYOUT**: `"ReceivedLayout"`

***

### RECEIVED\_METADATA

> **RECEIVED\_METADATA**: `"ReceivedMetadata"`

***

### RECEIVED\_PAGES

> **RECEIVED\_PAGES**: `"ReceivedPages"`

***

### RECEIVED\_SELECTIONS

> **RECEIVED\_SELECTIONS**: `"ReceivedSelections"`

***

### RECEIVED\_TIME\_RANGE

> **RECEIVED\_TIME\_RANGE**: `"ReceivedTimeRange"`

***

### UPDATED\_FILTERS

> **UPDATED\_FILTERS**: `"UpdatedFilters"`

***

### UPDATED\_SELECTIONS

> **UPDATED\_SELECTIONS**: `"UpdatedSelections"`

***

### UPDATED\_TIME\_RANGE

> **UPDATED\_TIME\_RANGE**: `"UpdatedTimeRange"`
