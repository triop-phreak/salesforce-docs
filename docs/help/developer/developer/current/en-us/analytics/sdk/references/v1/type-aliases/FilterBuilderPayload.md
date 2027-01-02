---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ece5c2bf248f9c9652e626dbe4cfa629269ea425074ea91379fadb0474bebaba
title: "Type Alias: FilterBuilderPayload"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1/type-aliases/FilterBuilderPayload.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/FilterBuilderPayload.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 70e873623f39abdb350a66246298f754df076ab0782076ce402e3c6b3e8b2b87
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

> `optional` **values**: [`FilterValues`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/FilterValues.md)

A list of values to use for filtering.

## Example

```typescript
const filterPayload: FilterBuilderPayload = {
  dataSource: "SalesData",
  fieldName: "Opportunity.Amount",
  operator: FilterOperator.GreaterThan,
  values: [50000]
};
```
