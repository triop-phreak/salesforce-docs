---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6bb37ff5a3e6999091bd91152e977d6c4755d3aa3bb0d111f3678aed42fa7d8
title: "Type Alias: UnifiedFilter"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.1/type-aliases/UnifiedFilter.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/UnifiedFilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e39ffa592850b220cc627ba9c7c221501e02328c5edfc896f4f1c3e443664f5
products:
  - Tableau Next
---
# Type Alias: UnifiedFilter

> **UnifiedFilter**: [`UnifiedFilterJson`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/UnifiedFilterJson.md)

Represents a unified filter.

## Example

```typescript
const filter: UnifiedFilterJson = {
  fieldName: "Account.Name",
  operator: FilterOperator.Equals,
  values: ["Acme Corp"],
  dataSource: "SalesData"
};
```
