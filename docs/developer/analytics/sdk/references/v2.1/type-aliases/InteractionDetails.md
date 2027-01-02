---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2855073b3b4beeb2bffab0f0c999c45ed64e3aec95b8fd18f7f13a9cc55b1ddf
title: "Type Alias: InteractionDetails"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.1/type-aliases/InteractionDetails.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/InteractionDetails.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4de84f7664bc25d30b9d5c705b23aac5d1a04c686f682920dcc335e791bbc1ba
products:
  - Tableau Next
---
# Type Alias: InteractionDetails

> **InteractionDetails**: `object`

Represents a comprehensive mapping structure containing all available data sources, fields, and filter fields for the component.

## Type declaration

### dataSources?

> `optional` **dataSources**: [`DataSource`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/DataSource.md)[]

Optional. An array of available data sources.

### fields

> **fields**: `Map`\<`string`, [`Field`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/Field.md)[]\>

Required. A map of field arrays keyed by data source API name.

### filterFields

> **filterFields**: `Map`\<`string`, [`Field`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/Field.md)[]\>

Required. A map of filter field arrays keyed by data source API name.

## Example

```typescript
const interactionDetails: InteractionDetails = {
  dataSources: [
    { apiName: "SalesData", label: "Sales Data Source" },
    { apiName: "MarketingData", label: "Marketing Data Source" }
  ],
  fields: new Map([
    ["SalesData", [
      { apiName: "Amount", label: "Amount", dataType: "Number", fieldType: "Measure" },
      { apiName: "Region", label: "Region", dataType: "Text", fieldType: "Dimension" }
    ]],
    ["MarketingData", [
      { apiName: "CampaignName", label: "Campaign Name", dataType: "Text", fieldType: "Dimension" }
    ]]
  ]),
  filterFields: new Map([
    ["SalesData", [
      { apiName: "Date", label: "Date", dataType: "Date", fieldType: "Dimension" }
    ]],
    ["MarketingData", [
      { apiName: "Status", label: "Status", dataType: "Text", fieldType: "Dimension" }
    ]]
  ])
};
```
