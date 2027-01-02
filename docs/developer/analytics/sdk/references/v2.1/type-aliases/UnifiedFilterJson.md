---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35565ca11abf7203205892bd1b0ca92a7511bb6d5fe9f26a88bfb9f638fa7f13
title: "Type Alias: UnifiedFilterJson"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.1/type-aliases/UnifiedFilterJson.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/UnifiedFilterJson.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49c61bfd7acb4eeb322a2ac7814dbbeb73a68ad90a0f8b65605dd03a87d154d2
products:
  - Tableau Next
---
# Type Alias: UnifiedFilterJson

> **UnifiedFilterJson**: [`FilterCondition`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/FilterCondition.md) & `object`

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
