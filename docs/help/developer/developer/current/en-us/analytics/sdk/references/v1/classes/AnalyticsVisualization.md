---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b417d447a57a34e42bf6afd994159f8b914338ad7b3e18c2ab553a478a8e4ff
title: "Class: AnalyticsVisualization"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1/classes/AnalyticsVisualization.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/AnalyticsVisualization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e46972181b1dbd3216f154e9b16befd9f16ef3b388967366fed06dd1db6cf755
products:
  - Tableau Next
---
# Class: AnalyticsVisualization

A web component for embedding a Tableau Next visualization.

## Extends

- `AnalyticsComponent`

## Constructors

### new AnalyticsVisualization()

> **new AnalyticsVisualization**(`props`): [`AnalyticsVisualization`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/AnalyticsVisualization.md)

The constructor for AnalyticsVisualization.

#### Parameters

• **props**: [`VisualizationProps`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/VisualizationProps.md)

#### Returns

[`AnalyticsVisualization`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/AnalyticsVisualization.md)

## Usage
```javascript
//JavaScript
//Importing required modules and libraries from the Tableau Next Embedding SDK
import {initializeAnalyticsSdk, AnalyticsVisualization, analyticsEventTarget} from '@salesforce/analytics-embedding-sdk';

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

const analyticsVisualization = new AnalyticsVisualization({
  //The parent ID or element to render the component in
  parentIdOrElement: '<%- parent-element %>',   
  //The ID or API name of the component to embed
  idOrApiName: '<%- viz-id-or-api-name %>'
});    

//Listening to component specific ERROR event
analyticsVisualization.addEventListener(EventName.ERROR, (event) => {        
  //Error details (such as error code and message) are available in the event object
  console.log("Received error", event);								
});

//Listening to COMPONENT_LOADED event triggered when the component gets loaded
analyticsVisualization.addEventListener(EventName.COMPONENT_LOADED, () => {      
  console.log("Component Loaded");
});

//Sets filter property of the component to apply a filter on the embedded visualization
analyticsVisualization.filters = [						
  {
    //The API name of the semantic model and the API name of the field to filter
    fieldName: '<%- semantic-model-api-name %>.<%- field-api-name %>',	
    //The field value to filter the component with based on the operator <%filter-operator %>
    values: ['<%- value %>'],											
    operator: FilterOperator.<%filter-operator %>
  }
];

//Renders the visualization in the parent HTML element
analyticsVisualization.render();                           
```
```typescript
//TypeScript
//Importing required modules and libraries from the Tableau Next Embedding SDK
import {
  AnalyticsVisualization,
  initializeAnalyticsSdk,
  analyticsEventTarget,
  type VisualizationProps,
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
//Initializes the Tableau Next Embedding SDK with the provided configuration and returns a promise that resolves on successful initialization.
await initializeAnalyticsSdk(config);				

//Defines the properties required for configuring a visualization component.
const vizProps: VisualizationProps = {				
  //The parent ID or element to render the component in
  parentIdOrElement: '<%- parent-element %>',   	
  //The ID or API name of the component to embed
  idOrApiName: '<%- viz-id-or-api-name %>'   	
};

//Initializing a web component for embedding an analytics visualization
const analyticsVisualization: AnalyticsVisualization = new AnalyticsVisualization(vizProps);

//Listening to component specific ERROR event
analyticsVisualization.addEventListener(EventName.ERROR, (event) => {			
  //Error details (such as error code and message) are available in the event object
  console.log("Received error", event);										
});

//Listening to COMPONENT_LOADED event triggered when the component gets loaded
analyticsVisualization.addEventListener(EventName.COMPONENT_LOADED, () => {		
  console.log("Component Loaded");
});

//Sets filter property of the component to apply a filter on the embedded visualization
analyticsVisualization.filters = [						
  {
    //The API name of the semantic model and the API name of the field to filter
    fieldName: '<%- semantic-model-api-name %>.<%- field-api-name %>',	
    //The field value to filter the component with based on the operator <%filter-operator %>
    values: ['<%- value %>'],											
    operator: FilterOperator.<%filter-operator %>
  }
];

//Renders the visualization in the parent HTML element
analyticsVisualization.render();     				
```

## Multi-org Usage

In multi org scenarios, always specify the `orgUrl` parameter when creating components:

```javascript
// After initializing SDK with multiple orgs
const viz1 = new AnalyticsVisualization({
    parentIdOrElement: 'container1',
    idOrApiName: 'Visualization1',
    // Required in multi-org
    orgUrl: 'https://org1.lightning.force.com'  
});

const viz2 = new AnalyticsVisualization({
    parentIdOrElement: 'container2',
    idOrApiName: 'Visualization2',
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

### componentType

> `get` **componentType**(): `string`

Returns the component type: 'visualization'.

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

//applies the filters to the component.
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

A promise that resolves to a list of `FilterInfo` objects.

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

### getMetadata()

> **getMetadata**(): `Promise`\<[`ComponentMetadata`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/ComponentMetadata.md)\>

Returns the component metadata.
Use this to get information about the embedded component, such as its name, description, and configuration.

#### Returns

`Promise`\<[`ComponentMetadata`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/ComponentMetadata.md)\>

A promise that resolves to the ComponentMetadata object.

#### Inherited from

`AnalyticsComponent.getMetadata`

***

### getSelections()

> **getSelections**(): `Promise`\<[`SelectionData`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/SelectionData.md)\>

Returns the data selections.
Use this to retrieve the current selection state of the component, highlighted data points applied by the user.

#### Returns

`Promise`\<[`SelectionData`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/SelectionData.md)\>

The data selections.

#### Example

```typescript
const viz = new AnalyticsVisualization({
  parentIdOrElement: 'viz-container',
  idOrApiName: 'my-viz'
});

await viz.render();

await viz.getSelections(); // Returns the current selection state of the component.

// Example of SelectionData object returned:
// {
//     "marks": [
//         {
//             "fieldIds": [
//                 {
//                     "type": "Field",
//                     "displayCategory": "Continuous",
//                     "role": "Measure",
//                     "fieldName": "sales_1",
//                     "objectName": "excelCase1",
//                     "function": "Sum",
//                     "disambiguationIndex": 0
//                 },
//                 {
//                     "type": "Field",
//                     "displayCategory": "Discrete",
//                     "role": "Dimension",
//                     "fieldName": "category_1",
//                     "objectName": "excelCase1",
//                     "disambiguationIndex": 0
//                 }
//             ],
//             "values": [
//                 [
//                     82517.64,
//                     "Furniture"
//                 ]
//             ]
//         }
//     ],
//     "headers": [],
//     "axes": []
// }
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
