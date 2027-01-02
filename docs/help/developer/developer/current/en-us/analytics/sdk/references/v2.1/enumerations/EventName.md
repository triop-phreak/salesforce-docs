---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d361af388a82d8f28203c7667edcb7f283c0573e5a1bb5b721cfddc694ccf1d0
title: "Enumeration: EventName"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.1/enumerations/EventName.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/EventName.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d283930f564338bd7de685cb9149666b9b51c1a80aa30cfce7f2f4d98b5e4fa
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
- `RECEIVED_DATASOURCES`: Event received when the datasources of the `AnalyticsDashboard` component is loaded.
- `RECEIVED_FIELDS`: Event received with fields associated with the analytics component.
- `RECEIVED_FILTER_FIELD_VALUES`: Event received with filter field values associated with a field of the analytics component.
- `RECEIVED_INTERACTION_DETAILS`: Event received with interactionDetails associated with the analytics component.

- `DEFAULT`: Event received when an enumerated event name isn't specified.
- `ERROR`: Event received for global SDK and component errors.

## Usage
```javascript
//JavaScript
// Importing required modules and libraries from the Tableau Next Embedding SDK
import {initializeAnalyticsSdk, AnalyticsDashboard, analyticsEventTarget, EventName} from '@salesforce/analytics-embedding-sdk';

analyticsEventTarget.addEventListener(EventName.ERROR, (errorEvent) => {		//Listening to global ERROR event, such as SDK or component initialization failures.
		console.log("Received a global error event", errorEvent)				//Error details, such as error code and message, are available in the event object
});

await initializeAnalyticsSdk({                  //Configuration object for initializing the Tableau Next Embedding SDK
    authCredential: "<%- authCredential %>",					//The frontdoor URL required for authentication
    orgUrl: '<%- org-url %>'                    //The Salesforce org URL that hosts the Analytics component to embed.
});

const analyticsDashboard = new AnalyticsDashboard({
    parentIdOrElement: '<%- parent-element %>',   //The parent ID or element to render the component in
    idOrApiName: '<%- dashboard-id-or-api-name %>'});    //The ID or API name of the component to embed

analyticsDashboard.addEventListener(EventName.ERROR, () => {        //Listening to ERROR event
           console.log("Received error");
      });

analyticsDashboard.addEventListener(EventName.COMPONENT_LOADED, () => {       //Listening to COMPONENT_LOADED event triggered when the component gets loaded
     console.log("Component Loaded");
});

analyticsDashboard.addEventListener(EventName.UPDATED_FILTERS, () => {			//Event received when the filters for a component are updated.
     console.log("Event received for filter change");
});

analyticsDashboard.addEventListener(EventName.RECEIVED_FILTERS, () => {			//Event received when the list of applied filters for a component is loaded.
     console.log("Received filters list using event");
});

analyticsDashboard.addEventListener(EventName.RECEIVED_PAGES, () => {			//Event received when a list of page labels for an AnalyticsDashboard component is loaded.
     console.log("Received page labels list using event");
});

analyticsDashboard.addEventListener(EventName.RECEIVED_METADATA, () => {			//Event received with metadata of the analytics component ( Dashboard, Visualization).
     console.log("Metadata received");
});

analyticsDashboard.addEventListener(EventName.RECEIVED_DATASOURCES, () => {			//Event received when the datasources of the analytics dashboard is loaded.
		console.log("Datasources received");
});

analyticsDashboard.addEventListener(EventName.RECEIVED_FIELDS, () => {			//Event received with fields associated with the analytics component.
    console.log("Fields received");
});

analyticsDashboard.addEventListener(EventName.RECEIVED_FILTER_FIELD_VALUES, () => {			//Event received with filter field values associated with a field of the analytics component.
    console.log("Received filter field values");
});

analyticsDashboard.addEventListener(EventName.RECEIVED_INTERACTION_DETAILS, () => {			//Event received with interactionDetails associated with the analytics component.
    console.log("InteractionDetails received");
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
 authCredential: "<%- authCredential %>",					//The frontdoor URL required for authentication
 orgUrl: "<%- org-url %>"							//The Salesforce org URL that hosts the Analytics component to embed.
};
await initializeAnalyticsSdk(config);				//Initializes the Tableau Next Embedding SDK with the provided configuration and returns a promise that resolves on successful initialization.

const dashboardProps: DashboardProps = {				// Defines the properties required for configuring a dashboard component.
     parentIdOrElement: '<%- parent-element %>',   	//The parent ID or element to render the component in
     idOrApiName: '<%- dashboard-id-or-api-name %>'	//The ID or API name of the component to embed
};

const analyticsDashboard: AnalyticsDashboard = new AnalyticsDashboard(dashboardProps);    //A web component for embedding an analytics dashboard

analyticsDashboard.addEventListener(EventName.ERROR, (event) => {         //Listening to component specific ERROR event
     console.log("Received error", event);								 //Error details (such as error code and message) are available in the event object
});

analyticsDashboard.addEventListener(EventName.COMPONENT_LOADED, (event) => {			//Listening to COMPONENT_LOADED event triggered when the component gets loaded
     console.log("Component Loaded", event);
});

analyticsDashboard.addEventListener(EventName.UPDATED_FILTERS, (event) => {			//Event received when the filters for a component are updated.
     console.log("Event received for filter change: ", event);
});

analyticsDashboard.addEventListener(EventName.RECEIVED_FILTERS, (event) => {			//Event received when the list of applied filters for a component is loaded.
     console.log("Received filters list using event: ", event.detail);
});

analyticsDashboard.addEventListener(EventName.RECEIVED_PAGES, (event) => {			//Event received when a list of page labels for an AnalyticsDashboard component is loaded.
     console.log("Received page labels list using event: ", event.detail);
});

analyticsDashboard.addEventListener(EventName.RECEIVED_METADATA, (event) => {			//Event received with metadata of the analytics component ( Dashboard, Visualization).
     console.log("Metadata received: ", event.detail);
});

analyticsDashboard.addEventListener(EventName.RECEIVED_DATASOURCES, (event) => {			//Event received when the datasources of the analytics dashboard is loaded.
		console.log("Datasources received: ", event.detail);
});

analyticsDashboard.addEventListener(EventName.RECEIVED_FIELDS, (event) => {			//Event received with fields associated with the analytics component.
    console.log("Fields received: ", event.detail);
});

analyticsDashboard.addEventListener(EventName.RECEIVED_FILTER_FIELD_VALUES, (event) => {			//Event received with filter field values associated with a field of the analytics component.
    console.log("Received filter field values: ", event.detail);
});

analyticsDashboard.addEventListener(EventName.RECEIVED_INTERACTION_DETAILS, (event) => {			//Event received with interactionDetails associated with the analytics component.
    console.log("InteractionDetails received: ", event.detail);
});

analyticsDashboard.render();     //Renders the dashboard in the parent HTML element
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
