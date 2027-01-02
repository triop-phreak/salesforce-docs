---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e07de1ffc2efea50920ed71faa0d5fefcc45477674825f4da3e6c21893bb7ab
title: "Type Alias: FilterCondition"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1.1/type-aliases/FilterCondition.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/FilterCondition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8120bd58fed09d777168dced619fc937ab2ef8990f6b2692fd116b6dce9231d6
products:
  - Tableau Next
---
# Type Alias: FilterCondition

> **FilterCondition**: `object`

Defines the standard condition structure used in both field and time filters.

## Type declaration

### operator

> **operator**: [`FilterOperator`](https://developer.salesforce.com/docs/analytics/sdk/references/enumerations/FilterOperator.md)

Required. The operator value for the filter. This must be a valid `FilterOperator` enum value.

### values?

> `optional` **values**: [`FilterValues`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/FilterValues.md)

An array of filter values. All the values in the array must be the same data type.

## Example

```typescript
const condition: FilterCondition = {
  operator: FilterOperator.GreaterThan,
  values: [100]
};
```
