---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8dd3da9bb6af48b2427b47023e54f214a486aa7881686dace79ec5b069822ad4
title: "Type Alias: UnifiedFilter"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1.1/type-aliases/UnifiedFilter.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/UnifiedFilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1fcd421111e086cb958d299b8c27fcfe245a8908517e5998014992ce612682e4
products:
  - Tableau Next
---
# Type Alias: UnifiedFilter

> **UnifiedFilter**: [`UnifiedFilterJson`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/UnifiedFilterJson.md)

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
