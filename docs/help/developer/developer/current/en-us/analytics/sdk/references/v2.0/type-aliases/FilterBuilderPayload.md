---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 74c18ba045fdb223b0dc530b766e3f897c59c45f417d9e6d9ae5beb5091ead6c
title: "Type Alias: FilterBuilderPayload"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.0/type-aliases/FilterBuilderPayload.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/FilterBuilderPayload.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d421414956046863788648eea2072d583d51c67f5569aad56052b0707e255e17
products:
  - Tableau Next
---
# Type Alias: FilterBuilderPayload

> **FilterBuilderPayload**: `object`

Defines the payload structure for building filters.

## Type declaration

### dataSource?

> `optional` **dataSource**: `string`

The source of the data to filter.

### fieldName

> **fieldName**: `string`

Required. The field name to filter.

### operator

> **operator**: [`FilterOperator`](https://developer.salesforce.com/docs/analytics/sdk/references/enumerations/FilterOperator.md)

Required. The operator value to use for filtering.

### values?

> `optional` **values**: [`FilterValues`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/FilterValues.md)

A list of values to use for filtering.

## Example

```typescript
const filterPayload: FilterBuilderPayload = {
  dataSource: "SalesData",
  fieldName: "Opportunity.Amount",
  operator: FilterOperator.GreaterThan,
  values: [50000],
};
```
