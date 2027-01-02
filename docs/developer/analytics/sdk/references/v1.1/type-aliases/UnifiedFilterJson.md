---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35464c72546ee67a26258f90662d8425ea5f365444d28632dd8e5e569a3dc0d3
title: "Type Alias: UnifiedFilterJson"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1.1/type-aliases/UnifiedFilterJson.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/UnifiedFilterJson.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd468aac1c07fae179d68d1e1897fe9e0a28b9d8c34e251e9c04249b602b5938
products:
  - Tableau Next
---
# Type Alias: UnifiedFilterJson

> **UnifiedFilterJson**: [`FilterCondition`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/FilterCondition.md) & `object`

Represents the filter format used to apply filters to components.

## Type declaration

### dataSource?

> `optional` **dataSource**: `string`

The API name of the data source. Required when applying filters to dashboards with multiple data sources.

### fieldName

> **fieldName**: `string`

Required. The name of the field to apply the filter on, specified as a combination of object name and api name of the field.

## Example

```typescript
const filter: UnifiedFilterJson = {
  fieldName: "Account.Account_Name",
  operator: FilterOperator.Equals,
  values: ["Acme Corp"],
  dataSource: "SalesData"
};
```
