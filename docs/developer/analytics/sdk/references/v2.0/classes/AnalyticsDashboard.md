---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6684f4774af3d9cc73f4da7c91f09703c8ba5d0f7b2e88f5852da1d793980c73
title: "Class: AnalyticsDashboard"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.0/classes/AnalyticsDashboard.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/AnalyticsDashboard.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e82518052615aff7962786377b57f12c2744b49521aaa4b4679646fe005840a
products:
  - Tableau Next
---
# Class: AnalyticsDashboard

A web component for embedding a Tableau Next dashboard.

| Methods                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Accessors                                                                                                                                                                                                                                                                                                             | Properties                                                  |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| <ul><li>[`applyFilters()`](#applyfilters)</li><li>[`clearFilters()`](#clearfilters)</li><li>[`export()`](#export)</li><li>[`getDataSources()`](#getdatasources)</li><li>[`getFields()`](#getfields)</li><li>[`getFilterFieldValues()`](#getfilterfieldvalues)</li><li>[`getFilters()`](#getfilters)</li><li>[`getInteractionDetails()`](#getinteractiondetails)</li><li>[`getMetadata()`](#getmetadata)</li><li>[`getPages()`](#getpages)</li><li>[`reload()`](#reload)</li><li>[`render()`](#render)</li><li>[`setPage()`](#setpage)</li></ul> | <ul><li>[`componentType`](#componenttype)</li><li>[`customViewId`](#customviewid)</li><li>[`filters`](#filters)</li><li>[`height`](#height)</li><li>[`hideHeader`](#hideheader)</li><li>[`idOrApiName`](#idorapiname)</li><li>[`orgUrl`](#orgurl)</li><li>[`pageName`](#pagename)</li><li>[`width`](#width)</li></ul> | <ul><li>[`parentIdOrElement`](#parentidorelement)</li></ul> |

## Extends

- `AnalyticsComponentWithFilter`

## Implements

- [`Exportable`](https://developer.salesforce.com/docs/analytics/sdk/references/interfaces/Exportable.md)
- [`FilterSimplification`](https://developer.salesforce.com/docs/analytics/sdk/references/interfaces/FilterSimplification.md)
- [`MetadataProvider`](https://developer.salesforce.com/docs/analytics/sdk/references/interfaces/MetadataProvider.md)

## Constructors

### new AnalyticsDashboard()

> **new AnalyticsDashboard**(`props`): [`AnalyticsDashboard`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/AnalyticsDashboard.md)

The constructor for `AnalyticsDashboard`.

#### Parameters

• **props**: [`DashboardProps`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/DashboardProps.md)

The initialization properties for the dashboard component.

#### Returns

[`AnalyticsDashboard`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/AnalyticsDashboard.md)

## Supported Dashboard Actions

Dashboard button actions are supported in third-party embedding, including Salesforce Flows,
page navigation, and URL navigation.

## Usage

```javascript
//JavaScript
//Importing required modules and libraries from the Tableau Next Embedding SDK
import {initializeAnalyticsSdk, AnalyticsDashboard, analyticsEventTarget} from '@salesforce/analytics-embedding-sdk';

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

analyticsDashboard.addEventListener(EventName.ERROR, (event) => {        //Listening to component specific ERROR event
           console.log("Received error", event);							//Error details (such as error code and message) are available in the event object
      });

      analyticsDashboard.addEventListener(EventName.COMPONENT_LOADED, () => {       //Listening to COMPONENT_LOADED event triggered when the component gets loaded
           console.log("Component Loaded");
      });

analyticsDashboard.filters = [						//Sets filter property of the dashboard component to apply a filter on the embedded dashboard on load time.
   {
        dataSource: '<%- datasource-api-name %>',		//The semantic data model API name of the field to be filtered
        fieldName: '<%- semantic-model-api-name %>.<%- field-api-name %>',	//The API name of the semantic model and the API name of the field to filter
        values: ['<%- value %>'],											//The field value to filter the component with based on the operator <%filter-operator %>
        operator: FilterOperator.<%filter-operator %>
    }
];

analyticsDashboard.render();                           //Renders the dashboard in the parent HTML element
```

```typescript
//TypeScript
//Importing required modules and libraries from the Tableau Next Embedding SDK
import {
      AnalyticsDashboard,
      initializeAnalyticsSdk,
      analyticsEventTarget,
      EventName,
      FilterOperator,
      type DashboardProps,
      type AnalyticsSdkConfig
} from '@salesforce/analytics-embedding-sdk';

analyticsEventTarget.addEventListener(EventName.ERROR, (errorEvent) => {		//Listening to global ERROR event, such as SDK or component initialization failures.
		console.log("Received a global error event", errorEvent)				//Error details, such as error code and message, are available in the event object
});

const config: AnalyticsSdkConfig = {					//Configuration object for initializing the Tableau Next Embedding SDK
 authCredential: "<%- authCredential %>",					//The frontdoor URL required for authentication
 orgUrl: "<%- org-url %>"							//The Salesforce org URL that hosts the Analytics component to be embedded.
};
await initializeAnalyticsSdk(config);				//Initializes the Tableau Next Embedding SDK with the provided configuration and returns a promise that resolves on successful initialization.

const dashboardProps: DashboardProps = {				// Defines the properties required for configuring a dashboard component.
     parentIdOrElement: '<%- parent-element %>',   	 //The parent ID or element to render the component in
     idOrApiName: '<%- dashboard-id-or-api-name %>'   //The ID or API name of the component to embed
};

const analyticsDashboard: AnalyticsDashboard = new AnalyticsDashboard(dashboardProps);    //A web component for embedding an analytics dashboard

analyticsDashboard.addEventListener(EventName.ERROR, (event) => {			//Listening to  component specific ERROR event
     console.log("Received error", event);									//Error details (such as error code and message) are available in the event object
});

analyticsDashboard.addEventListener(EventName.COMPONENT_LOADED, () => {			//Listening to COMPONENT_LOADED event triggered when the component gets loaded
     console.log("Component Loaded");
});

analyticsDashboard.filters = [						//Sets filter property of the dashboard component to apply a filter on the embedded dashboard on load time.
   {
        dataSource: '<%- datasource-api-name %>',		//The semantic data model API name of the field to be filtered
        fieldName: '<%- semantic-model-api-name %>.<%- field-api-name %>',	//The API name of the semantic model and the API name of the field to filter
        values: ['<%- value %>'],											//The field value to filter the component with based on the operator <%filter-operator %>
        operator: FilterOperator.<%filter-operator %>
    }
];

analyticsDashboard.render();     					//Renders the dashboard in the parent HTML element
```

## Multi-org Usage

In multi-org scenarios, always specify the `orgUrl` parameter when creating components:

```javascript
// After initializing SDK with multiple orgs
const dashboard1 = new AnalyticsDashboard({
  parentIdOrElement: "container1",
  idOrApiName: "Dashboard1",
  orgUrl: "https://org1.lightning.force.com", // Required in multi-org
});

const dashboard2 = new AnalyticsDashboard({
  parentIdOrElement: "container2",
  idOrApiName: "Dashboard2",
  orgUrl: "https://org2.lightning.force.com", // Required in multi-org
});
```

**Note:** The `orgUrl` parameter must be a Lightning URL (e.g., `https://yourorg.lightning.force.com`), not the my.salesforce.com domain URL.

#### Overrides

`AnalyticsComponentWithFilter.constructor`

## Properties

### parentIdOrElement

> **parentIdOrElement**: `string` \| `HTMLElement`

This ID of the container or the container where the analytics component is embedded.

#### Inherited from

`AnalyticsComponentWithFilter.parentIdOrElement`

## Accessors

### componentType

> `get` **componentType**(): `string`

Returns the component type: 'dashboard'.

#### Returns

`string`

#### Overrides

`AnalyticsComponentWithFilter.componentType`

---

### customViewId

> `get` **customViewId**(): `string`

Gets the custom view ID for the dashboard.
The custom view ID is used to apply saved filter state to preserve dashboard interactivity context.

> `set` **customViewId**(`val`): `void`

Sets the custom view ID for the dashboard.
Use this to apply a saved filter state when rendering an interactive dashboard.

#### Parameters

• **val**: `string`

The custom view ID to set.

#### Returns

`string`

The custom view ID, or empty string if not set.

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

### hideHeader

> `get` **hideHeader**(): `boolean`

Indicates whether the header is currently hidden.
Default is `false`, meaning the header is visible.

#### Returns

`boolean`

`true` if the header is hidden, `false` otherwise.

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

### pageName

> `get` **pageName**(): `string`

Gets the name of the current dashboard page.
Use this when you need to reference or display the active page.

#### Returns

`string`

The name of the current page.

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

### getDataSources()

> **getDataSources**(): `Promise`\<[`DataSource`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/DataSource.md)[]\>

Returns a list of data sources available for the embedded dashboard.
Use this function when applying filters to dashboards, which can have multiple data sources.

#### Returns

`Promise`\<[`DataSource`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/DataSource.md)[]\>

A promise that resolves to a list of data sources.

#### Async

#### Example

```typescript
const dashboard = new AnalyticsDashboard({
  parentIdOrElement: "dashboard-container",
  idOrApiName: "my-dashboard",
});

await dashboard.render();

const dataSources = await dashboard.getDataSources();

// Returns: Array<DataSource> where each DataSource has parameters for apiName and label.
// - apiName: string (e.g., "Account", "Opportunity")
// - label: string (e.g., "Account", "Sales Opportunity")

// For simple text dashboards, returns empty array: []
// For dashboards with data sources, returns array like:
// [
//   { apiName: "Account", label: "Account" },
//   { apiName: "Opportunity", label: "Sales Opportunity" }
// ]
```

#### Throws

Raises error event for timeouts, permissions, or other issues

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
// For dashboards, specify one or more data sources or omit to get all:
const fieldsMap = await component.getFields(); // returns fields for all data sources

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
```

#### Implementation of

[`FilterSimplification`](https://developer.salesforce.com/docs/analytics/sdk/references/interfaces/FilterSimplification.md).[`getInteractionDetails`](https://developer.salesforce.com/docs/analytics/sdk/references/interfaces/FilterSimplification.md#getinteractiondetails)

---

### getMetadata()

> **getMetadata**(): `Promise`\<[`ComponentMetadata`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/ComponentMetadata.md)\>

Returns the component metadata.
Use this to get information about the embedded component, such as its name, description, and configuration.

#### Returns

`Promise`\<[`ComponentMetadata`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/ComponentMetadata.md)\>

A promise that resolves to the ComponentMetadata object.

#### Implementation of

[`MetadataProvider`](https://developer.salesforce.com/docs/analytics/sdk/references/interfaces/MetadataProvider.md).[`getMetadata`](https://developer.salesforce.com/docs/analytics/sdk/references/interfaces/MetadataProvider.md#getmetadata)

---

### getPages()

> **getPages**(): `Promise`\<`string`[]\>

Returns the list of page labels for the dashboard.

#### Returns

`Promise`\<`string`[]\>

A promise that resolves to a list of page labels.

#### Async

#### Example

```typescript
const dashboard = new AnalyticsDashboard({
  parentIdOrElement: "dashboard-container",
  idOrApiName: "my-dashboard",
});

await dashboard.render();

const dashboardPages = await dashboard.getPages();

// Returns: string[]

// For dashboards with multiple pages, returns array of page labels:
// For example, ["Overview", "Sales Performance", "Regional Analysis"]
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

---

### setPage()

> **setPage**(`pageLabel`?): `Promise`\<`void`\>

Sets the embedded dashboard to the specified page label. Only one page of the dashboard can be embedded at a time.

#### Parameters

• **pageLabel?**: `string`

The label of the page to display. If not specified, displays the first page.

#### Returns

`Promise`\<`void`\>

A promise that resolves when the page is set

#### Example

```typescript
const dashboard = new AnalyticsDashboard({
  parentIdOrElement: "dashboard-container",
  idOrApiName: "my-dashboard",
});

await dashboard.render();

const pageLabel = "Sales Performance";

await dashboard.setPage(pageLabel);

// The dashboard now displays the "Sales Performance" page.
```
