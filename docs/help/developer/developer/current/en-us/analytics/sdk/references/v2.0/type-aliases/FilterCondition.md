---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad3b0399b38172e4f5c468d0c76b82ae10edf9ebd59cec8aeeb2805c6423efde
title: "Type Alias: FilterCondition"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.0/type-aliases/FilterCondition.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/FilterCondition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62d95e1eb6a2c611d769a4fb9f9325a03f969dacfaac208ce945fa872933152d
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

> `optional` **values**: [`FilterValues`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/FilterValues.md)

An array of filter values. All the values in the array must be the same data type.

## Example

```typescript
const condition: FilterCondition = {
  operator: FilterOperator.GreaterThan,
  values: [100],
};
```
