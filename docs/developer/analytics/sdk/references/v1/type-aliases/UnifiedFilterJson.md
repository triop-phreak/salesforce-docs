---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f97f8fe2f8dd7aea6161145896d765caea902e3a70dd0736145e93edfe91b0a3
title: "Type Alias: UnifiedFilterJson"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1/type-aliases/UnifiedFilterJson.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/UnifiedFilterJson.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a1ef14e0383e1844fd2b562a782164dc78029f3e87ce52dd485e6ef8f906cbc
products:
  - Tableau Next
---
# Type Alias: UnifiedFilterJson

> **UnifiedFilterJson**: [`FilterCondition`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/FilterCondition.md) & `object`

Represents the filter format used to apply filters to components.

## Type declaration

### dataSource?

> `optional` **dataSource**: `string`

The API name of the data source. Required when applying filters to dashboards with multiple data sources.

### fieldName

> **fieldName**: `string`

Required. The name of the field to apply the filter on, specified as a combination of object name and API name of the field.

## Example

```typescript
const filter: UnifiedFilterJson = {
  fieldName: "Account.Account_Name",
  operator: FilterOperator.Equals,
  values: ["Acme Corp"],
  dataSource: "SalesData"
};
```
