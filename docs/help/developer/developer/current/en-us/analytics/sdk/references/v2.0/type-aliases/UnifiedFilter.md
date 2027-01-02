---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 739057f59fa7860eb6e5ba75563dd0ec5775ecf51175b277adfcda43a474acb6
title: "Type Alias: UnifiedFilter"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.0/type-aliases/UnifiedFilter.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/UnifiedFilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 557b04f581e83dd2702b34f83d346e289ba96f418206fce473c9ba640a0359c7
products:
  - Tableau Next
---
# Type Alias: UnifiedFilter

> **UnifiedFilter**: [`UnifiedFilterJson`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/UnifiedFilterJson.md)

Represents a unified filter.

## Example

```typescript
const filter: UnifiedFilterJson = {
  fieldName: "Account.Name",
  operator: FilterOperator.Equals,
  values: ["Acme Corp"],
  dataSource: "SalesData",
};
```
