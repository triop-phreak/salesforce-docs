---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc171f1c3db19b73a7729e4c3d5ca45471fde062e65898a8188ce318df8b0946
title: "Type Alias: FilterCondition"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1/type-aliases/FilterCondition.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/FilterCondition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 70bdb225a67e2957a3028d367b8249fb75746e2a1d243a6d68cf8f9f9c6a3bba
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

> `optional` **values**: [`FilterValues`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/FilterValues.md)

An array of filter values. All the values in the array must be the same data type.

## Example

```typescript
const condition: FilterCondition = {
  operator: FilterOperator.GreaterThan,
  values: [100]
};
```
