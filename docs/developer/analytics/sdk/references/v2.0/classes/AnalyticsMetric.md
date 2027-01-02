---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0b90a47c0498848dd0a899201f8708fea97e378147867c854d63937fbe55726
title: "Class: AnalyticsMetric"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.0/classes/AnalyticsMetric.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/AnalyticsMetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 865e8b6d4268872db2c07feb03d357ab255550639088ee01ffe5a80f36d03a05
products:
  - Tableau Next
---
# Class: AnalyticsMetric

A web component for embedding a Tableau Next metric.

## Export

AnalyticsMetric

| Methods                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Accessors                                                                                                                                                                                                                                                                                               | Properties                                                  |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| <ul><li>[`applyFilters()`](#applyfilters)</li><li>[`applyLayout()`](#applylayout)</li><li>[`applyTimeRange()`](#applytimerange)</li><li>[`clearFilters()`](#clearfilters)</li><li>[`clearTimeRange()`](#cleartimerange)</li><li>[`export()`](#export)</li><li>[`getFields()`](#getfields)</li><li>[`getFilterFieldValues()`](#getfilterfieldvalues)</li><li>[`getFilters()`](#getfilters)</li><li>[`getInteractionDetails()`](#getinteractiondetails)</li><li>[`getLayout()`](#getlayout)</li><li>[`getTimeRange()`](#gettimerange)</li><li>[`reload()`](#reload)</li><li>[`render()`](#render)</li></ul> | <ul><li>[`borderRadius`](#borderradius)</li><li>[`componentType`](#componenttype)</li><li>[`filters`](#filters)</li><li>[`height`](#height)</li><li>[`idOrApiName`](#idorapiname)</li><li>[`layout`](#layout)</li><li>[`orgUrl`](#orgurl)</li><li>[`range`](#range)</li><li>[`width`](#width)</li></ul> | <ul><li>[`parentIdOrElement`](#parentidorelement)</li></ul> |

## Extends

- `AnalyticsComponentWithFilter`

## Implements

- [`Exportable`](https://developer.salesforce.com/docs/analytics/sdk/references/interfaces/Exportable.md)
- [`FilterSimplification`](https://developer.salesforce.com/docs/analytics/sdk/references/interfaces/FilterSimplification.md)

## Constructors

### new AnalyticsMetric()

> **new AnalyticsMetric**(`props`): [`AnalyticsMetric`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/AnalyticsMetric.md)

The constructor for the `AnalyticsMetric`.

#### Parameters

• **props**: [`MetricProps`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/MetricProps.md)

The properties for the AnalyticsMetric component.

#### Returns

[`AnalyticsMetric`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/AnalyticsMetric.md)

## Usage

```javascript
//JavaScript
//Importing required modules and libraries from the Tableau Next Embedding SDK
import {
      AnalyticsMetric,
      initializeAnalyticsSdk,
	 	 analyticsEventTarget
} from '@salesforce/analytics-embedding-sdk';

analyticsEventTarget.addEventListener(EventName.ERROR, (errorEvent) => {		//Listening to global ERROR event, such as SDK or component initialization failures.
		console.log("Received a global error event", errorEvent)				//Error details, such as error code and message, are available in the event object
});

await initializeAnalyticsSdk({                  //Configuration object for initializing the Tableau Next Embedding SDK
    authCredential: "<%- authCredential %>",					//The frontdoor URL required for authentication
    orgUrl: '<%- org-url %>'                    //The Salesforce org URL that hosts the Analytics component to embed.
});

const analyticsMetric = new AnalyticsMetric({
    parentIdOrElement: '<%- parent-element %>',   					   //The parent ID or element to render the component in
    idOrApiName: '<%- metric-id-or-api-name %>'   					   //The ID or API name of the component to embed
});

analyticsMetric.addEventListener(EventName.ERROR, (event) => {        	   //Listening to component specific ERROR event
           console.log("Received error", event);							   //Error details (such as error code and message) are available in the event object
      });

analyticsMetric.addEventListener(EventName.COMPONENT_LOADED, () => {    //Listening to COMPONENT_LOADED event triggered when the component gets loaded
      console.log("Component Loaded");
});

analyticsMetric.filters = [						//Sets filter property of the component to apply a filter on the embedded metric
   {
        fieldName: '<%- semantic-model-api-name %>.<%- field-api-name %>',	//The API name of the semantic model and the API name of the field to filter
        values: ['<%- value %>'],											//The field value to filter the component with based on the operator <%filter-operator %>
        operator: FilterOperator.<%filter-operator %>
    }
];

analyticsMetric.range = {
 	operator: FilterOperator.<%filter-operator %>,						//The date range specific operators to apply on the metric
		values: ['<%- value %>'],											//The value may or may not be required for the date range based on the operator <%filter-operator %>
}

analyticsMetric.render();                        //Renders the metric card in the parent HTML element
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

analyticsEventTarget.addEventListener(EventName.ERROR, (errorEvent) => {		//Listening to global ERROR event, such as SDK or component initialization failures.
		console.log("Received a global error event", errorEvent)				//Error details, such as error code and message, are available in the event object
});

const config: AnalyticsSdkConfig = {					//Configuration object for initializing the Tableau Next Embedding SDK
 authCredential: "<%- authCredential %>",					//The frontdoor URL required for authentication
 orgUrl: "<%- org-url %>"							//The Salesforce org URL that hosts the Analytics component to be embedded.
};
await initializeAnalyticsSdk(config);			 //Initializes the Tableau Next Embedding SDK with the provided configuration and returns a promise that resolves on successful initialization.

const metricProps: MetricProps = {										// Defines the properties required for configuring a metric card component.
     parentIdOrElement: '<%- parent-element %>',   						//The parent ID or element to render the component in
     idOrApiName: '<%- metric-id-or-api-name %>',   						//The ID or API name of the component to embed
};

const analyticsMetric: AnalyticsMetric = new AnalyticsMetric(metricProps);   //A web component for embedding an analytics metric card

analyticsMetric.addEventListener(EventName.ERROR, (event) => {				//Listening to component specific ERROR event
     console.log("Received error", event);									//Error details (such as error code and message) are available in the event object
});

analyticsMetric.addEventListener(EventName.COMPONENT_LOADED, () => {			//Listening to COMPONENT_LOADED event triggered when the component gets loaded
     console.log("Component Loaded");
});

analyticsMetric.filters = [						//Sets filter property of the component to apply a filter on the embedded metric
   {
        fieldName: '<%- semantic-model-api-name %>.<%- field-api-name %>',	//The API name of the semantic model and the API name of the field to filter
        values: ['<%- value %>'],											//The field value to filter the component with based on the operator <%filter-operator %>
        operator: FilterOperator.<%filter-operator %>
    }
];

analyticsMetric.range = {
 	operator: FilterOperator.<%filter-operator %>,						//The date range specific operators to apply on the metric
		values: ['<%- value %>'],											//The value may or may not be required for the date range based on the operator <%filter-operator %>
}

analyticsMetric.render();     					 //Renders the metric card in the parent HTML element
```

## Multi-org Usage

In multi-org scenarios, always specify the `orgUrl` parameter when creating components:

```javascript
// After initializing SDK with multiple orgs
const metric1 = new AnalyticsMetric({
  parentIdOrElement: "container1",
  idOrApiName: "Metric1",
  orgUrl: "https://org1.lightning.force.com", // Required in multi-org
});

const metric2 = new AnalyticsMetric({
  parentIdOrElement: "container2",
  idOrApiName: "Metric2",
  orgUrl: "https://org2.lightning.force.com", // Required in multi-org
});
```

**Note:** The `orgUrl` parameter must be a Lightning URL (e.g., `https://yourorg.lightning.force.com`), not the my.salesforce.com domain URL. All methods of the component operate on the org specified by this `orgUrl`.

#### Overrides

`AnalyticsComponentWithFilter.constructor`

## Properties

### parentIdOrElement

> **parentIdOrElement**: `string` \| `HTMLElement`

This ID of the container or the container where the analytics component is embedded.

#### Inherited from

`AnalyticsComponentWithFilter.parentIdOrElement`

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

---

### componentType

> `get` **componentType**(): `string`

Returns the component type: 'metric'.

#### Returns

`string`

#### Overrides

`AnalyticsComponentWithFilter.componentType`

---

### filters

> `get` **filters**(): [`UnifiedFilterJson`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/UnifiedFilterJson.md)[]

The filters for the component.

> `set` **filters**(`val`): `void`

Sets the filters for the component.

#### Parameters

• **val**: [`UnifiedFilterJson`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/UnifiedFilterJson.md)[]

The filters to set.

#### Returns

[`UnifiedFilterJson`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/UnifiedFilterJson.md)[]

- Returns a list of filters for the component.

#### Inherited from

`AnalyticsComponentWithFilter.filters`

---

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

`AnalyticsComponentWithFilter.height`

---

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

`AnalyticsComponentWithFilter.idOrApiName`

---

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

---

### orgUrl

> `get` **orgUrl**(): `undefined` \| `string`

The org URL for the component.

**Multi-org Note:** In multi-org scenarios, this property identifies which org the component belongs to. Returns a Lightning URL (e.g., `https://yourorg.lightning.force.com`).

> `set` **orgUrl**(`val`): `void`

#### Parameters

• **val**: `string`

#### Returns

`undefined` \| `string`

The org URL, or undefined if not set.

#### Inherited from

`AnalyticsComponentWithFilter.orgUrl`

---

### range

> `set` **range**(`val`): `void`

Sets the time range to display for the metric data.
This controls the period of time for the rendered metric values.

#### Parameters

• **val**: [`FilterCondition`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/FilterCondition.md)

The time range for the metric.

---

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

`AnalyticsComponentWithFilter.width`

## Methods

### applyFilters()

> **applyFilters**(`filters`): `Promise`\<`void`\>

Apply the specified filters to the component.

Accepts either UnifiedFilter[] (original format) or SimplifiedFilter[] (new format with Field objects).
If the filter format is invalid, an `ERROR` event is thrown and the filter application fails.
Please ensure that all filters are correctly formatted and have correct values for the required properties.

#### Parameters

• **filters**: [`UnifiedFilterJson`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/UnifiedFilterJson.md)[] \| [`SimplifiedFilter`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/SimplifiedFilter.md)[]

A list of filters.

#### Returns

`Promise`\<`void`\>

- A promise that resolves when the filters are applied.
  // original format

#### Async

#### Examples

```typescript
// For dashboards, the `dataSource` attribute is required in the filter input
// to specify the data source to which the filter should be applied.

await component.render();

const filters: UnifiedFilterJson[] = [
  {
    fieldName: "Account.Name",
    operator: FilterOperator.Equals,
    values: ["Acme Corp"],
    dataSource: "SalesData", // specifying data source for dashboards
  },
];

await component.applyFilters(filters); //applies the filters to the component.
```

```typescript
// For metrics or visualizations, dataSource not needed.

await component.render();

const filters: UnifiedFilterJson[] = [
  {
    fieldName: "Account.Name",
    operator: FilterOperator.Equals,
    values: ["Acme Corp"],
  },
];

await component.applyFilters(filters); //applies the filters to the component.
```

```typescript
// NEW: SimplifiedFilter[] format
import { FilterOperator } from "@salesforce/analytics-embedding-sdk";
import type { SimplifiedFilter } from "@salesforce/analytics-embedding-sdk";

const fieldsMap = await component.getFields();
const fields = fieldsMap.get("SalesData");

const filters: SimplifiedFilter[] = [
  {
    field: fields.find((f) => f.apiName === "Name"),
    operator: FilterOperator.Equals,
    values: "Acme Corp",
    dataSource: { apiName: "SalesData" },
  },
  {
    field: fields.find((f) => f.apiName === "Stage"),
    operator: FilterOperator.In,
    values: ["Prospecting", "Negotiation"],
    dataSource: { apiName: "SalesData" },
  },
];

await component.applyFilters(filters);
```

#### Inherited from

`AnalyticsComponentWithFilter.applyFilters`

---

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
  parentIdOrElement: "metric-container",
  idOrApiName: "my-metric",
});

await metric.render();

const layout: MetricLayoutAttributes = {
  componentVisibility: {
    details: true,
    title: true,
    value: true,
    comparison: true,
    chart: true,
    insights: true,
    menu: true,
    badge: true,
  },
};

await metric.applyLayout(layout);
```

---

### applyTimeRange()

> **applyTimeRange**(`timeRange`): `Promise`\<`void`\>

Apply the specified time range to the metric component.

If the time range filter format is invalid, an ERROR event is thrown and the time range filter application fails.
Please ensure the filter is correctly formatted and has correct values for the required properties.

#### Parameters

• **timeRange**: [`FilterCondition`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/FilterCondition.md)

A MetricTimeRange object representing the time range to apply.
Must include a valid `operator`, and optionally a `values` array depending on the operator.

#### Returns

`Promise`\<`void`\>

- A promise that resolves when the time range has been applied.

#### Async

#### Example

```typescript
const metric = new AnalyticsMetric({
  parentIdOrElement: "metric-container",
  idOrApiName: "my-metric",
});

await metric.render();

const timeRange: MetricTimeRange = {
  operator: "PreviousYear",
};

await metric.applyTimeRange(timeRange);

// Examples of valid time range filter formats:
// { "operator": "Yesterday" }
// { "operator": "LastNDays", values: [30] }
// { "operator": "CurrentYearToDate" }
// { "operator" : "Between" , "values" : ["2019-06-26","2023-07-07"] }
// etc.
```

---

### clearFilters()

> **clearFilters**(): `Promise`\<`void`\>

Clears the current list of filters for the component.

#### Returns

`Promise`\<`void`\>

A promise that resolves when the fliters are removed.

#### Async

#### Examples

```typescript
// For dashboards, the `dataSource` attribute is required in the filter input
// to specify the data source to which the filter should be applied.

await component.render();

const filters: UnifiedFilterJson[] = [
  {
    fieldName: "Account.Name",
    operator: FilterOperator.Equals,
    values: ["Acme Corp"],
    dataSource: "SalesData",
  },
];

await component.applyFilters(filters); //applies the filters to the component.

await component.clearFilters(); // Clears the filters applied to the component.
```

```typescript
// For metrics or visualizations, no need to pass dataSource.

await component.render();

const filters: UnifiedFilterJson[] = [
  {
    fieldName: "Account.Name",
    operator: FilterOperator.Equals,
    values: ["Acme Corp"],
  },
];

await component.applyFilters(filters); //applies the filters to the component.

await component.clearFilters(); // Clears the filters applied to the component.
```

#### Inherited from

`AnalyticsComponentWithFilter.clearFilters`

---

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
  parentIdOrElement: "metric-container",
  idOrApiName: "my-metric",
});

await metric.render();

const timeRange: MetricTimeRange = {
  operator: "PreviousYear",
};

await metric.applyTimeRange(timeRange);

await metric.clearTimeRange(); // Clears the time range applied to the component.

// Examples of valid time range filter formats:
// { "operator": "Yesterday" }
// { "operator": "LastNDays", values: [30] }
// { "operator": "CurrentYearToDate" }
// { "operator" : "Between" , "values" : ["2019-06-26","2023-07-07"] }
// etc.
```

---

### export()

> **export**(`filename`?, `filetype`?): `Promise`\<`void`\>

Triggers an event requesting an export of the component in the required format.

#### Parameters

• **filename?**: `string`

The name of the file to export, excluding the file extension. If not provided, the componentName is used.

• **filetype?**: `ExportFileType`

The format of export. If not provided, defaults to PNG. Supported types: PNG.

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

#### Implementation of

[`Exportable`](https://developer.salesforce.com/docs/analytics/sdk/references/interfaces/Exportable.md).[`export`](https://developer.salesforce.com/docs/analytics/sdk/references/interfaces/Exportable.md#export)

---

### getFields()

> **getFields**(`dataSources`?): `Promise`\<`Map`\<`string`, [`Field`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/Field.md)[]\>\>

Returns a map of fields associated with the component.

#### Parameters

• **dataSources?**: [`DataSource`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/DataSource.md)[]

A list of datasources to retrieve the fields from. This isn't required for visualizations and metrics.
If omitted for dashboards, fields for **all available data sources** will be returned.

#### Returns

`Promise`\<`Map`\<`string`, [`Field`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/Field.md)[]\>\>

- A promise that resolves to a map where each key is a string data source API name
  and value is an array of Field objects.

#### Example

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

#### Implementation of

[`FilterSimplification`](https://developer.salesforce.com/docs/analytics/sdk/references/interfaces/FilterSimplification.md).[`getFields`](https://developer.salesforce.com/docs/analytics/sdk/references/interfaces/FilterSimplification.md#getfields)

---

### getFilterFieldValues()

> **getFilterFieldValues**(`fieldApiName`, `fieldObjectName`?, `searchTerm`?): `Promise`\<`any`\>

Retrieves the values for a specified field.

#### Parameters

• **fieldApiName**: `string`

Required. The API name of the field to retrieve the values for.

• **fieldObjectName?**: `string`

The object name of the field.
The fieldObjectName parameter is only required if the specified field has an associated object name.
User can know whether field has an associated object name or not in the response of getFields().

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

#### Implementation of

[`FilterSimplification`](https://developer.salesforce.com/docs/analytics/sdk/references/interfaces/FilterSimplification.md).[`getFilterFieldValues`](https://developer.salesforce.com/docs/analytics/sdk/references/interfaces/FilterSimplification.md#getfilterfieldvalues)

---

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

const filters: UnifiedFilterJson[] = [
  {
    fieldName: "Account.Name",
    operator: FilterOperator.Equals,
    values: ["Acme Corp"],
    dataSource: "SalesData",
  },
];

await component.applyFilters(filters); //applies the filters to the component.
const appliedFilters = await component.getFilters(); // Returns the filters applied to the component.
```

```typescript
// For metrics or visualizations, no need to pass dataSource.

await component.render();

const filters: UnifiedFilterJson[] = [
  {
    fieldName: "Account.Name",
    operator: FilterOperator.Equals,
    values: ["Acme Corp"],
  },
];

await component.applyFilters(filters); //applies the filters to the component.
const appliedFilters = await component.getFilters(); // Returns the filters applied to the component.
```

#### Inherited from

`AnalyticsComponentWithFilter.getFilters`

---

### getInteractionDetails()

> **getInteractionDetails**(): `Promise`\<[`InteractionDetails`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/InteractionDetails.md)\>

Returns a comprehensive map containing all available data sources, fields, and filter fields for the component.
This method provides a complete overview of the component.

Note: The dataSources array is only available for DashboardComponent

#### Returns

`Promise`\<[`InteractionDetails`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/InteractionDetails.md)\>

A promise that resolves to an InteractionDetails object containing:

- `dataSources`: Array of available data sources
- `fields`: Map where each key is a string data source API name and value is an array of Field objects
- `filterFields`: Map where each key is a string data source API name and value is an array of filterable Field objects

#### Async

#### Example

```typescript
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

#### Implementation of

[`FilterSimplification`](https://developer.salesforce.com/docs/analytics/sdk/references/interfaces/FilterSimplification.md).[`getInteractionDetails`](https://developer.salesforce.com/docs/analytics/sdk/references/interfaces/FilterSimplification.md#getinteractiondetails)

---

### getLayout()

> **getLayout**(): `Promise`\<[`MetricLayoutAttributes`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/MetricLayoutAttributes.md)\>

Returns the layout of the component asynchronously.

#### Returns

`Promise`\<[`MetricLayoutAttributes`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/MetricLayoutAttributes.md)\>

- A promise that resolves with the MetricLayoutAttributes object.

#### Example

```typescript
const metric = new AnalyticsMetric({
  parentIdOrElement: "metric-container",
  idOrApiName: "my-metric",
});

await metric.render();

await metric.getLayout(); // Returns the layout of the component.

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

---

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
  parentIdOrElement: "metric-container",
  idOrApiName: "my-metric",
});

await metric.render();

const timeRange: MetricTimeRange = {
  operator: "PreviousYear",
};

await metric.applyTimeRange(timeRange);

await metric.getTimeRange(); // Returns the time range applied to the component.

// Examples of valid time range filter formats:
// { "operator": "Yesterday" }
// { "operator": "LastNDays", values: [30] }
// { "operator": "CurrentYearToDate" }
// { "operator" : "Between" , "values" : ["2019-06-26","2023-07-07"] }
// etc.
```

---

### reload()

> **reload**(): `Promise`\<`void`\>

Reloads the component to retrieve the latest data from the server.

#### Returns

`Promise`\<`void`\>

- A promise that resolves when reload is complete.

#### Async

#### Inherited from

`AnalyticsComponentWithFilter.reload`

---

### render()

> **render**(): `Promise`\<`string`\>

Renders the component by appending it to the specified parent element.

#### Returns

`Promise`\<`string`\>

A promise that resolves when the component is loaded successfully, or rejects with an error message if the loading fails.

#### Inherited from

`AnalyticsComponentWithFilter.render`
