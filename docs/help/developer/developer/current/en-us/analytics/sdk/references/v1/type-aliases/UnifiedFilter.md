---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf0fcb275311f5f6eb31a83d3b5d3e7f5e7756b3848939430ba218ae94722ded
title: "Type Alias: UnifiedFilter"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1/type-aliases/UnifiedFilter.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/UnifiedFilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5109ea138790a3a3dc2bc3ae22137b135f9442d71166f4a57269979a2508fe3f
products:
  - Tableau Next
---
# Type Alias: UnifiedFilter

> **UnifiedFilter**: [`UnifiedFilterJson`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/UnifiedFilterJson.md)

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
