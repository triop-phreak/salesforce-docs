---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d43e038d9cf4e4ceccaf11f6de4b0999f4fab003bcae118a0d51306bea6bc0f5
title: "Class: AnalyticsMetric"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1/classes/AnalyticsMetric.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/AnalyticsMetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0672b5013f0e9bd25df89eddb9e15947b847c9fe648746ef2a15c4a073dece03
products:
  - Tableau Next
---
# Class: AnalyticsMetric

A web component for embedding a Tableau Next metric.

## Export

AnalyticsMetric

## Extends

- `AnalyticsComponent`

## Constructors

### new AnalyticsMetric()

> **new AnalyticsMetric**(`props`): [`AnalyticsMetric`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/AnalyticsMetric.md)

The constructor for the AnalyticsMetric.

#### Parameters

• **props**: [`MetricProps`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/MetricProps.md)

The properties for the AnalyticsMetric component.

#### Returns

[`AnalyticsMetric`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/AnalyticsMetric.md)

## Usage
```javascript
//JavaScript
//Importing required modules and libraries from the Tableau Next Embedding SDK
import {
  AnalyticsMetric,
  initializeAnalyticsSdk,
  analyticsEventTarget
} from '@salesforce/analytics-embedding-sdk';

//Listening to global ERROR event, such as SDK or component initialization failures.
analyticsEventTarget.addEventListener(EventName.ERROR, (errorEvent) => {		
  //Error details (such as error code and message) are available in the event object
  console.log("Received a global error event", errorEvent)				
});

//Configuration object for initializing the Tableau Next Embedding SDK
await initializeAnalyticsSdk({                  
  //The frontdoor URL required for authentication
  authCredential: "<%- authCredential %>",		
  //The Salesforce org URL that hosts the Analytics component to embed.			
  orgUrl: '<%- org-url %>'                    
});

const analyticsMetric = new AnalyticsMetric({
  //The parent ID or element to render the component in
  parentIdOrElement: '<%- parent-element %>',   
  //The ID or API name of the component to embed					   
  idOrApiName: '<%- metric-id-or-api-name %>'   					   
});

//Listening to component specific ERROR event
analyticsMetric.addEventListener(EventName.ERROR, (event) => {        	   
  //Error details (such as error code and message) are available in the event object
  console.log("Received error", event);							   
});

//Listening to COMPONENT_LOADED event triggered when the component gets loaded
analyticsMetric.addEventListener(EventName.COMPONENT_LOADED, () => {    
  console.log("Component Loaded");
});

//Sets filter property of the component to apply a filter on the embedded metric
analyticsMetric.filters = [						
  {
    //The API name of the semantic model and the API name of the field to filter
    fieldName: '<%- semantic-model-api-name %>.<%- field-api-name %>',	
    //The field value to filter the component with based on the operator <%filter-operator %>
    values: ['<%- value %>'],											
    operator: FilterOperator.<%filter-operator %>
  }
];

analyticsMetric.range = {
  //The date range specific operators to apply on the metric
  operator: FilterOperator.<%filter-operator %>,
  //The value may or may not be required for the date range based on the operator <%filter-operator %>						
	values: ['<%- value %>']										
}
//Renders the metric card in the parent HTML element
analyticsMetric.render();                        
```
```typescript
//TypeScript
//Importing required modules and libraries from the Tableau Next Embedding SDK
import {
  AnalyticsMetric,
  initializeAnalyticsSdk,
  analyticsEventTarget,
  type MetricProps,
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
  //The Salesforce org URL that hosts the Analytics component to be embedded.
  orgUrl: "<%- org-url %>"							
};
//Initializes the Tableau Next Embedding SDK with the provided configuration and returns a promise that resolves on successful initialization
await initializeAnalyticsSdk(config);			 .

// Defines the properties required for configuring a metric card component.
const metricProps: MetricProps = {									
  //The parent ID or element to render the component in
  parentIdOrElement: '<%- parent-element %>',   	
  //The ID or API name of the component to embed					
  idOrApiName: '<%- metric-id-or-api-name %>'   						
};

//A web component for embedding an analytics metric card
const analyticsMetric: AnalyticsMetric = new AnalyticsMetric(metricProps);   

//Listening to component specific ERROR event
analyticsMetric.addEventListener(EventName.ERROR, (event) => {				
  //Error details (such as error code and message) are available in the event object
  console.log("Received error", event);									
});

//Listening to COMPONENT_LOADED event triggered when the component gets loaded
analyticsMetric.addEventListener(EventName.COMPONENT_LOADED, () => {			
  console.log("Component Loaded");
});

//Sets filter property of the component to apply a filter on the embedded metric
analyticsMetric.filters = [						
  {
    //The API name of the semantic model and the API name of the field to filter
    fieldName: '<%- semantic-model-api-name %>.<%- field-api-name %>',	
    //The field value to filter the component with based on the operator <%filter-operator %>
    values: ['<%- value %>'],											
    operator: FilterOperator.<%filter-operator %>
  }
];

analyticsMetric.range = {
  //The date range specific operators to apply on the metric
  operator: FilterOperator.<%filter-operator %>,	
  //The value may or may not be required for the date range based on the operator <%filter-operator %>					
  values: ['<%- value %>']										
}

//Renders the metric card in the parent HTML element
analyticsMetric.render();     					 
```

## Multi-org Usage

In multi org scenarios, always specify the `orgUrl` parameter when creating components:

```javascript
// After initializing SDK with multiple orgs
const metric1 = new AnalyticsMetric({
    parentIdOrElement: 'container1',
    idOrApiName: 'Metric1',
    // Required in multi-org
    orgUrl: 'https://org1.lightning.force.com'  
});

const metric2 = new AnalyticsMetric({
    parentIdOrElement: 'container2',
    idOrApiName: 'Metric2',
    // Required in multi-org
    orgUrl: 'https://org2.lightning.force.com'  
});
```

**note:** The `orgUrl` parameter must be a Lightning URL (e.g., `https://yourorg.lightning.force.com`), not the `my.salesforce.com` domain URL.


#### Overrides

`AnalyticsComponent.constructor`

## Properties

### parentIdOrElement

> **parentIdOrElement**: `string` \| `HTMLElement`

This ID of the container or the container where the analytics component is embedded.

#### Inherited from

`AnalyticsComponent.parentIdOrElement`

## Accessors

### borderRadius

> `get` **borderRadius**(): `string`

The border radius for the component, in CSS units.
Acceptable string formats include:
- Pixel values (e.g., "5px")
- Percentages (e.g., "50%")
- Relative units (e.g., "1em", "0.5rem")
- Other valid CSS border-radius values (e.g., "10px 5px", "50% / 10%")
If an invalid or empty value is provided, default border-radius is applied.

> `set` **borderRadius**(`val`): `void`

#### Parameters

• **val**: `string`

#### Returns

`string`

- Returns the border radius value as a CSS string.

***

### componentType

> `get` **componentType**(): `string`

Returns the component type: 'metric'.

#### Returns

`string`

#### Overrides

`AnalyticsComponent.componentType`

***

### filters

> `get` **filters**(): [`UnifiedFilterJson`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/UnifiedFilterJson.md)[]

The filters for the component.

> `set` **filters**(`val`): `void`

#### Parameters

• **val**: [`UnifiedFilterJson`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/UnifiedFilterJson.md)[]

#### Returns

[`UnifiedFilterJson`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/UnifiedFilterJson.md)[]

- Returns a list of filters for the component.

#### Inherited from

`AnalyticsComponent.filters`

***

### height

> `get` **height**(): `string`

The height for the component, in CSS units.
Acceptable string formats include:
- Pixel values (e.g., "800px")
- Percentages (e.g., "100%")
- Relative units (e.g., "2rem", "1.5em")
- Other valid CSS height values.
If an invalid value is provided, the value defaults to 100%.

> `set` **height**(`val`): `void`

#### Parameters

• **val**: `string`

#### Returns

`string`

- Returns the height of the component.

#### Inherited from

`AnalyticsComponent.height`

***

### idOrApiName

> `get` **idOrApiName**(): `string`

The ID or API name used to identify the Tableau Next component.

> `set` **idOrApiName**(`val`): `void`

#### Parameters

• **val**: `string`

#### Returns

`string`

- Returns the ID or API name of the component to embed.

#### Inherited from

`AnalyticsComponent.idOrApiName`

***

### layout

> `get` **layout**(): [`MetricLayoutAttributes`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/MetricLayoutAttributes.md)

Returns the metric layout.

> `set` **layout**(`val`): `void`

Set the layout attributes for the metric.

#### Parameters

• **val**: [`MetricLayoutAttributes`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/MetricLayoutAttributes.md)

The layout attributes for the metric.

#### Returns

[`MetricLayoutAttributes`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/MetricLayoutAttributes.md)

- The metric layout, if defined.

***

### orgUrl

> `get` **orgUrl**(): `undefined` \| `string`

The org URL for the component.


**note:** In multi-org scenarios, this property identifies which org the component belongs to. Returns a Lightning URL (e.g., `https://yourorg.lightning.force.com`).

> `set` **orgUrl**(`val`): `void`

#### Parameters

• **val**: `string`

#### Returns

`undefined` \| `string`

The org URL, or undefined if not set.

#### Inherited from

`AnalyticsComponent.orgUrl`

***

### range

> `set` **range**(`val`): `void`

Sets the time range to display for the metric data.
This controls the period of time for the rendered metric values.

#### Parameters

• **val**: [`FilterCondition`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/FilterCondition.md)

The time range for the metric.

***

### width

> `get` **width**(): `string`

The width for the component, in CSS units.
Acceptable string formats include:
- Pixel values (e.g., "800px")
- Percentages (e.g., "100%")
- Relative units (e.g., "2rem", "1.5em")
- Other valid CSS width values.
If an invalid value is provided, the value defaults to 100%.

> `set` **width**(`val`): `void`

#### Parameters

• **val**: `string`

#### Returns

`string`

- Returns the width of the component.

#### Inherited from

`AnalyticsComponent.width`

## Methods

### applyFilters()

> **applyFilters**(`filters`): `Promise`\<`void`\>

Apply the specified filters to the component.

If the filter format is invalid, an `ERROR` event is thrown and the filter application fails.
Please ensure that all filters are correctly formatted and have correct values for the required properties.

#### Parameters

• **filters**: [`UnifiedFilterJson`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/UnifiedFilterJson.md)[]

A list of filters.

#### Returns

`Promise`\<`void`\>

- A promise that resolves when the filters are applied.

#### Async

#### Examples

```typescript
// For dashboards, the `dataSource` attribute is required in the filter input
// to specify the data source to which the filter should be applied.

await component.render();

const filters: UnifiedFilterJson[] = [{
  fieldName: "Account.Name",
  operator: FilterOperator.Equals,
  values: ["Acme Corp"],
  // specifying data source for dashboards
  dataSource: "SalesData"		
}];

//applies the filters to the component.
await component.applyFilters(filters); 
```

```typescript
// For metrics or visualizations, dataSource not needed.

await component.render();

const filters: UnifiedFilterJson[] = [{
  fieldName: "Account.Name",
  operator: FilterOperator.Equals,
  values: ["Acme Corp"]
}];

//applies the filters to the component.
await component.applyFilters(filters); 
```

#### Inherited from

`AnalyticsComponent.applyFilters`

***

### applyLayout()

> **applyLayout**(`layout`): `Promise`\<`void`\>

Applies a metric layout to the component asynchronously.
Use this to show or hide specific parts of the metric.

#### Parameters

• **layout**: [`MetricLayoutAttributes`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/MetricLayoutAttributes.md)

The metric layout to apply.

#### Returns

`Promise`\<`void`\>

- A promise that resolves when the layout has been applied.

#### Example

```typescript
const metric = new AnalyticsMetric({
  parentIdOrElement: 'metric-container',
  idOrApiName: 'my-metric'
});

await metric.render();

const layout: MetricLayoutAttributes = {
  "componentVisibility": {
    "details": true,
    "title": true,
    "value": true,
    "comparison": true,
    "chart": true,
    "insights": true,
    "menu": true,
    "badge": true
  }
}

await metric.applyLayout(layout);
```

***

### applyTimeRange()

> **applyTimeRange**(`timeRange`): `Promise`\<`void`\>

Apply the specified time range to the metric component.

If the time range filter format is invalid, an ERROR event is thrown and the time range filter application fails.
Please ensure the filter is correctly formatted and has correct values for the required properties.

#### Parameters

• **timeRange**: [`FilterCondition`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/FilterCondition.md)

A `MetricTimeRange` object representing the time range to apply.
Must include a valid `operator`, and optionally a `values` array depending on the operator.

#### Returns

`Promise`\<`void`\>

- A promise that resolves when the time range has been applied.

#### Async

#### Example

```typescript
const metric = new AnalyticsMetric({
  parentIdOrElement: 'metric-container',
  idOrApiName: 'my-metric'
});

await metric.render();

const timeRange: MetricTimeRange = {
	"operator": "PreviousYear"
}

await metric.applyTimeRange(timeRange);

// Examples of valid time range filter formats:
// { "operator": "Yesterday" }
// { "operator": "LastNDays", values: [30] }
// { "operator": "CurrentYearToDate" }
// { "operator" : "Between" , "values" : ["2019-06-26","2023-07-07"] }
// etc.
```

***

### clearFilters()

> **clearFilters**(): `Promise`\<`void`\>

Clears the current list of filters for the component.

#### Returns

`Promise`\<`void`\>

A promise that resolves when the filters are removed.

#### Async

#### Examples

```typescript
// For dashboards, the `dataSource` attribute is required in the filter input
// to specify the data source to which the filter should be applied.

await component.render();

const filters: UnifiedFilterJson[] = [{
  fieldName: "Account.Name",
  operator: FilterOperator.Equals,
  values: ["Acme Corp"],
  dataSource: "SalesData"
}];

//applies the filters to the components
await component.applyFilters(filters); 

// Clears the filters applied to the component.
await component.clearFilters(); 
```

```typescript
// For metrics or visualizations, no need to pass dataSource.

await component.render();

const filters: UnifiedFilterJson[] = [{
  fieldName: "Account.Name",
  operator: FilterOperator.Equals,
  values: ["Acme Corp"]
}];

//applies the filters to the component.
await component.applyFilters(filters); 

// Clears the filters applied to the component.
await component.clearFilters(); 
```

#### Inherited from

`AnalyticsComponent.clearFilters`

***

### clearTimeRange()

> **clearTimeRange**(): `Promise`\<`void`\>

Clears the current time range for the component.

#### Returns

`Promise`\<`void`\>

A promise that resolves when the time range is removed.

#### Async

#### Example

```typescript
const metric = new AnalyticsMetric({
  parentIdOrElement: 'metric-container',
  idOrApiName: 'my-metric'
});

await metric.render();

const timeRange: MetricTimeRange = {
	"operator": "PreviousYear"
}

await metric.applyTimeRange(timeRange);

await metric.clearTimeRange(); // Clears the time range applied to the component.

// Examples of valid time range filter formats:
// { "operator": "Yesterday" }
// { "operator": "LastNDays", values: [30] }
// { "operator": "CurrentYearToDate" }
// { "operator" : "Between" , "values" : ["2019-06-26","2023-07-07"] }
// etc.
```

***

### export()

> **export**(`filename`?, `filetype`?): `Promise`\<`void`\>

Triggers an event requesting an export of the component in the required format.

#### Parameters

• **filename?**: `string`

The name of the file to export, excluding the file extension. If not provided, the `componentName` is used.

• **filetype?**: `ExportFileType` = `ExportFileType.PNG`

The format of export. If not provided, defaults to `PNG`. Supported types: `PNG`.

#### Returns

`Promise`\<`void`\>

A promise that resolves when the export operation is complete.

#### Async

#### Throws

Throws an error if the export operation isn't supported.

#### Example

```ts
// Assuming `myComponent` is an instance of a class that implements the export() method
// Export with default filename and default PNG format
await myComponent.export();

// Export with a custom filename (still as PNG)
await myComponent.export("my-component");

// Export with custom filename and file type
await myComponent.export("report", ExportFileType.PNG); // Currently only PNG supported
```

#### Inherited from

`AnalyticsComponent.export`

***

### getFields()

> **getFields**(`dataSources`?): `Promise`\<`Map`\<`string`, [`Field`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/Field.md)[]\>\>

Returns a map of fields associated with the component.

#### Parameters

• **dataSources?**: [`DataSource`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/DataSource.md)[]

A list of data sources to retrieve the fields from. This isn't required for visualizations and metrics.
If omitted for dashboards, fields for **all available data sources** are returned.

#### Returns

`Promise`\<`Map`\<`string`, [`Field`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/Field.md)[]\>\>

- A promise that resolves to a map where each key is a string data source API name
and value is an array of `Field` objects.

#### Examples

```typescript
// For dashboards, specify one or more data sources or omit to get all:
// returns fields for all data sources
const fieldsMap = await component.getFields(); 

// Example response structure:
// fieldsMap => Map {
//   "SalesData" => [
//     { apiName: "Amount", label: "Amount", dataType: "Number", fieldType: "Measure" },
//     { apiName: "Region", label: "Region", dataType: "Text", fieldType: "Dimension" }
//   ],
//   "MarketingData" => [
//     { apiName: "CampaignName", label: "Campaign Name", dataType: "Text", fieldType: "Dimension" }
//   ]
// }
```

```typescript
// For metrics or visualizations, no need to pass dataSources, will return map for the single underlying data source:
const fieldsMap = await component.getFields();

// Example response structure:
// fieldsMap => Map {
//   "SalesData" => [
//     { apiName: "Amount", label: "Amount", dataType: "Number", fieldType: "Measure" },
//     { apiName: "Region", label: "Region", dataType: "Text", fieldType: "Dimension" }
//   ]
// }
```

#### Inherited from

`AnalyticsComponent.getFields`

***

### getFilterFieldValues()

> **getFilterFieldValues**(`fieldApiName`, `fieldObjectName`?, `searchTerm`?): `Promise`\<`any`\>

Retrieves the values for a specified field.

#### Parameters

• **fieldApiName**: `string`

Required. The API name of the field to retrieve the values for.

• **fieldObjectName?**: `string`

The object name of the field.
The `fieldObjectName` parameter is only required if the specified field has an associated object name.
User can know whether field has an associated object name or not in the response of `getFields()`.

• **searchTerm?**: `string`

Optional. A search term to filter the field values.

#### Returns

`Promise`\<`any`\>

A promise that resolves with the field values. The exact structure depends on the event handler.

#### Example

```typescript
const fieldValues = await component.getFilterFieldValues("Account", "AccountObject", "Acme");
console.log(fieldValues);

// Example response:
// [
//   "Acme Corporation",
//   "Acme Inc.",
//   "Acme Solutions"
// ]
```

#### Inherited from

`AnalyticsComponent.getFilterFieldValues`

***

### getFilters()

> **getFilters**(): `Promise`\<[`UnifiedFilterJson`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/UnifiedFilterJson.md)[]\>

Returns the list of filters applied to the component.

#### Returns

`Promise`\<[`UnifiedFilterJson`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/UnifiedFilterJson.md)[]\>

A promise that resolves to a list of FilterInfo objects.

#### Async

#### Examples

```typescript
// For dashboards, the `dataSource` attribute is required in the filter input
// to specify the data source to which the filter should be applied.

await component.render();

const filters: UnifiedFilterJson[] = [{
  fieldName: "Account.Name",
  operator: FilterOperator.Equals,
  values: ["Acme Corp"],
  dataSource: "SalesData"
}];

//applies the filters to the component.
await component.applyFilters(filters); 
// Returns the filters applied to the component.
const appliedFilters = await component.getFilters(); 
```

```typescript
// For metrics or visualizations, no need to pass dataSource.

await component.render();

const filters: UnifiedFilterJson[] = [{
  fieldName: "Account.Name",
  operator: FilterOperator.Equals,
  values: ["Acme Corp"]
}];

//applies the filters to the component.
await component.applyFilters(filters); 
// Returns the filters applied to the component.
const appliedFilters = await component.getFilters(); 
```

#### Inherited from

`AnalyticsComponent.getFilters`

***

### getInteractionDetails()

> **getInteractionDetails**(): `Promise`\<[`InteractionDetails`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/InteractionDetails.md)\>

Returns a comprehensive map containing all available data sources, fields, and filter fields for the component.
This method provides a complete overview of the component.

Note: The `dataSources` array is only available for `DashboardComponent`

#### Returns

`Promise`\<[`InteractionDetails`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/InteractionDetails.md)\>

A promise that resolves to an `InteractionDetails` object containing:
- `dataSources`: Array of available data sources
- `fields`: Map where each key is a string data source API name and value is an array of `Field` objects
- `filterFields`: Map where each key is a string data source API name and value is an array of filterable `Field` objects

#### Async

#### Example

```typescript
const interactionDetails = await component.getInteractionDetails();

// Example response structure for dashboard:
// {
//   dataSources: [
//     { apiName: "SalesData", label: "Sales Data Source" },
//     { apiName: "MarketingData", label: "Marketing Data Source" }
//   ],
//   fields: Map {
//     "SalesData" => [
//       { apiName: "Amount", label: "Amount", dataType: "Number", fieldType: "Measure" },
//       { apiName: "Region", label: "Region", dataType: "String", fieldType: "Dimension" }
//     ],
//     "MarketingData" => [
//       { apiName: "CampaignName", label: "Campaign Name", dataType: "String", fieldType: "Dimension" }
//     ]
//   },
//   filterFields: Map {
//     "SalesData" => [
//       { apiName: "Amount", label: "Amount", dataType: "Number", fieldType: "Measure" }
//     ],
//     "MarketingData" => [
//       { apiName: "CampaignName", label: "Campaign Name", dataType: "String", fieldType: "Dimension" }
//     ]
//   }
// }

// Example response structure for metric or visualization:
// {
//   fields: Map {
//     "SalesData" => [
//       { apiName: "Amount", label: "Amount", dataType: "Number", fieldType: "Measure" },
//       { apiName: "Region", label: "Region", dataType: "String", fieldType: "Dimension" }
//     ]
//   },
//   filterFields: Map {
//     "SalesData" => [
//       { apiName: "Amount", label: "Amount", dataType: "Number", fieldType: "Measure" }
//     ]
//   }
// }
```

#### Inherited from

`AnalyticsComponent.getInteractionDetails`

***

### getLayout()

> **getLayout**(): `Promise`\<[`MetricLayoutAttributes`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/MetricLayoutAttributes.md)\>

Returns the layout of the component asynchronously.

#### Returns

`Promise`\<[`MetricLayoutAttributes`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/MetricLayoutAttributes.md)\>

- A promise that resolves with the `MetricLayoutAttributes` object.

#### Example

```typescript
const metric = new AnalyticsMetric({
  parentIdOrElement: 'metric-container',
  idOrApiName: 'my-metric'
});

await metric.render();

await metric.getLayout();  // Returns the layout of the component.

// Example of MetricLayoutAttributes object returned:
// {
//    "componentVisibility": {
//     "details": true,
//     "title": true,
//     "value": true,
//     "comparison": true,
//     "chart": true,
//     "insights": true,
//     "menu": true,
//     "badge": true
//    }
//  }
```

***

### getTimeRange()

> **getTimeRange**(): `Promise`\<[`FilterCondition`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/FilterCondition.md)\>

Returns the time range applied to the component.

#### Returns

`Promise`\<[`FilterCondition`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/FilterCondition.md)\>

A promise that resolves to time range applied to the component.

#### Async

#### Example

```typescript
const metric = new AnalyticsMetric({
  parentIdOrElement: 'metric-container',
  idOrApiName: 'my-metric'
});

await metric.render();

const timeRange: MetricTimeRange = {
	"operator": "PreviousYear"
}

await metric.applyTimeRange(timeRange);

// Returns the time range applied to the component.
await metric.getTimeRange(); 

// Examples of valid time range filter formats:
// { "operator": "Yesterday" }
// { "operator": "LastNDays", values: [30] }
// { "operator": "CurrentYearToDate" }
// { "operator" : "Between" , "values" : ["2019-06-26","2023-07-07"] }
// etc.
```

***

### reload()

> **reload**(): `Promise`\<`void`\>

Reloads the component to retrieve the latest data from the server.

#### Returns

`Promise`\<`void`\>

- A promise that resolves when reload is complete.

#### Async

#### Inherited from

`AnalyticsComponent.reload`

***

### render()

> **render**(): `Promise`\<`string`\>

Renders the component by appending it to the specified parent element.

#### Returns

`Promise`\<`string`\>

A promise that resolves when the component is loaded successfully, or rejects with an error message if the loading fails.

#### Inherited from

`AnalyticsComponent.render`
