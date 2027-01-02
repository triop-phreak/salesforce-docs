---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 455e0b7847c92a4d1eee97379c6e3b0eaedae83de8b7ec7c0c7da96f23aaa4fc
title: "Type Alias: UnifiedFilterJson"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.0/type-aliases/UnifiedFilterJson.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/UnifiedFilterJson.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 38520bf8599bd8983a7675037deed9080925f61cd26d84e5ed3615b6c8872906
products:
  - Tableau Next
---
# Type Alias: UnifiedFilterJson

> **UnifiedFilterJson**: [`FilterCondition`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/FilterCondition.md) & `object`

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
  dataSource: "SalesData",
};
```
