---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9457e32165ac278edf003c14bc9b533be92449fbe68610bfee04f33ba34a852b
title: "Type Alias: FilterBuilderPayload"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1.1/type-aliases/FilterBuilderPayload.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/FilterBuilderPayload.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b2aab0ed89c034c32dc1164b5d4727a3771ab16d677855dc63074f75379cf50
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

> `optional` **values**: [`FilterValues`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/FilterValues.md)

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
