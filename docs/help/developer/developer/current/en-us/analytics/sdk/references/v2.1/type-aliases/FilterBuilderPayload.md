---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69d871cef86a41eec4b4b4e85cd8c439a2fadaa7805fdb1da0b93a560e7ba2d8
title: "Type Alias: FilterBuilderPayload"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.1/type-aliases/FilterBuilderPayload.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/FilterBuilderPayload.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 47dc82864db174da96b9a38a6cd7240c83507687c69c579267ea4ab9c9487817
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

> `optional` **values**: [`FilterValues`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/FilterValues.md)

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
