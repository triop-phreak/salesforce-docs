---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 618c3dcbfd88ba4dda1c6b688341a283ec64c0e0d6187467739dd67481030011
title: "Type Alias: SimplifiedFilter"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.0/type-aliases/SimplifiedFilter.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/SimplifiedFilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 770fb602e64ea0fd94d211c6a81ff35d1b952f216fe1a7ac2f204b83d91b0dec
products:
  - Tableau Next
---
# Type Alias: SimplifiedFilter

> **SimplifiedFilter**: `object`

Simplified filter format that accepts `Field` objects and parameters directly,
eliminating the need for manual filter object construction.

## Type declaration

### dataSource?

> `optional` **dataSource**: [`DataSource`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/DataSource.md)

The `DataSource` object. Required for dashboards with multiple data sources.

### field

> **field**: [`Field`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/Field.md)

Required. The `Field` object returned from `getFields()`. The `fieldName` is constructed automatically.

### operator

> **operator**: [`FilterOperator`](https://developer.salesforce.com/docs/analytics/sdk/references/enumerations/FilterOperator.md)

Required. The filter operator. This must be a `FilterOperator` enum value.

### values?

> `optional` **values**: [`FilterValues`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/FilterValues.md) \| `string` \| `number` \| `boolean` \| `Date`

The filter values. Single values are automatically wrapped in arrays.

## Example

```typescript
import { FilterOperator } from "@salesforce/analytics-embedding-sdk";
import type { SimplifiedFilter } from "@salesforce/analytics-embedding-sdk";

const filter: SimplifiedFilter = {
  field: { apiName: "Name", objectName: "Account", dataType: "text", fieldType: "Dimension" },
  operator: FilterOperator.Equals,
  values: "Acme Corp", // or array: ["Acme Corp"]
  dataSource: { apiName: "SalesData" }, // optional for dashboards
};

await component.applyFilters([filter]);
```
