---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63697cc619b54a73b6b34d5eebb3f90286285095cc5152bc39cb03649cef7900
title: "Type Alias: FilterCondition"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.1/type-aliases/FilterCondition.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/FilterCondition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 471c744008cf83feab3ac143d6bdc6289220c950f879198a2bfc0d1526326331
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

> `optional` **values**: [`FilterValues`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/FilterValues.md)

An array of filter values. All the values in the array must be the same data type.

## Example

```typescript
const condition: FilterCondition = {
  operator: FilterOperator.GreaterThan,
  values: [100]
};
```
