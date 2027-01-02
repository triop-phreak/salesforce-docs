---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8e2da8d6f4ef4a77f101b56291c464b9b0571f51d78631dc352f3fe2f1ba9eb
title: "Interface: FilterSimplification"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.1/interfaces/FilterSimplification.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/FilterSimplification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e621bbaa0a9a64255b3ce2ed527c129b3948a8f8d0842a2a175a293ef0f2df2
products:
  - Tableau Next
---
# Interface: FilterSimplification

An interface for components that support filter simplification operations.
Components implementing this interface can retrieve fields, interaction details, and filter field values.

| Methods |
| ------- |
| <ul><li>[`getFields()`](#getfields)</li><li>[`getFilterFieldValues()`](#getfilterfieldvalues)</li><li>[`getInteractionDetails()`](#getinteractiondetails)</li></ul> |

## Methods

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

***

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

***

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
