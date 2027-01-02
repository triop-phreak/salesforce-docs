---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae3d138ca5805dcec33061eaff939c56a008a370f1cc8e49b6881f17266de068
title: "Type Alias: InteractionDetails"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.0/type-aliases/InteractionDetails.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/InteractionDetails.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fac6580d9df3d46c8866cd03ab37b4d83e002551b681dbb432e70131c99338d9
products:
  - Tableau Next
---
# Type Alias: InteractionDetails

> **InteractionDetails**: `object`

Represents a comprehensive mapping structure containing all available data sources, fields, and filter fields for the component.

## Type declaration

### dataSources?

> `optional` **dataSources**: [`DataSource`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/DataSource.md)[]

Optional. An array of available data sources.

### fields

> **fields**: `Map`\<`string`, [`Field`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/Field.md)[]\>

Required. A map of field arrays keyed by data source API name.

### filterFields

> **filterFields**: `Map`\<`string`, [`Field`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/Field.md)[]\>

Required. A map of filter field arrays keyed by data source API name.

## Example

```typescript
const interactionDetails: InteractionDetails = {
  dataSources: [
    { apiName: "SalesData", label: "Sales Data Source" },
    { apiName: "MarketingData", label: "Marketing Data Source" },
  ],
  fields: new Map([
    [
      "SalesData",
      [
        { apiName: "Amount", label: "Amount", dataType: "Number", fieldType: "Measure" },
        { apiName: "Region", label: "Region", dataType: "Text", fieldType: "Dimension" },
      ],
    ],
    [
      "MarketingData",
      [
        {
          apiName: "CampaignName",
          label: "Campaign Name",
          dataType: "Text",
          fieldType: "Dimension",
        },
      ],
    ],
  ]),
  filterFields: new Map([
    ["SalesData", [{ apiName: "Date", label: "Date", dataType: "Date", fieldType: "Dimension" }]],
    [
      "MarketingData",
      [{ apiName: "Status", label: "Status", dataType: "Text", fieldType: "Dimension" }],
    ],
  ]),
};
```
