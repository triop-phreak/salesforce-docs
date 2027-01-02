---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f88b780f39a1235fb76e99896d8888c2c52ab88cf66b220d752c5dfe7f94368
title: "Type Alias: SimplifiedFilter"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.1/type-aliases/SimplifiedFilter.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/SimplifiedFilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d3c834bd8ebe80142de38ec891be95d5170419cc6243aaefb1b335bd89931a9
products:
  - Tableau Next
---
# Type Alias: SimplifiedFilter

> **SimplifiedFilter**: `object`

Simplified filter format that accepts Field objects and parameters directly,
eliminating the need for manual filter object construction.

## Type declaration

### dataSource?

> `optional` **dataSource**: [`DataSource`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/DataSource.md)

Optional DataSource object. Required for dashboards with multiple data sources.

### field

> **field**: [`Field`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/Field.md)

The Field object returned from getFields(). The fieldName is constructed automatically.

### operator

> **operator**: [`FilterOperator`](https://developer.salesforce.com/docs/analytics/sdk/references/enumerations/FilterOperator.md)

The filter operator. Must be a FilterOperator enum value.

### values?

> `optional` **values**: [`FilterValues`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/FilterValues.md) \| `string` \| `number` \| `boolean` \| `Date`

The filter values. Single values are automatically wrapped in arrays.

## Example

```typescript
import {FilterOperator} from '@salesforce/analytics-embedding-sdk';
import type {SimplifiedFilter} from '@salesforce/analytics-embedding-sdk';

const filter: SimplifiedFilter = {
  field: {apiName: "Name", objectName: "Account", dataType: "text", fieldType: "Dimension"},
  operator: FilterOperator.Equals,
  values: "Acme Corp",               // or array: ["Acme Corp"]
  dataSource: {apiName: "SalesData"} // optional for dashboards
};

await component.applyFilters([filter]);
```
