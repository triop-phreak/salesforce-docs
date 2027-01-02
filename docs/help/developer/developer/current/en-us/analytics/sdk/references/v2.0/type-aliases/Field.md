---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5c4e7d1d76e90dd86e84ceb9c93325465d6102868a09dada7fd818fcb30669d
title: "Type Alias: Field"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.0/type-aliases/Field.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/Field.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 057b108556e6c7a26b0fb020bcdd1d61a44d51a4e5404a47f9fee251ffcccc41
products:
  - Tableau Next
---
# Type Alias: Field

> **Field**: `object`

Represents a field

## Type declaration

### apiName

> **apiName**: `string`

The apiName of the field

### dataType

> **dataType**: `string`

The data type of the field

### fieldType

> **fieldType**: `string`

The field type, could be either Dimension or Measure

### label

> **label**: `string`

The label of the field

### objectName?

> `optional` **objectName**: `string`

The object name of the field

## Example

```typescript
const field: Field = {
  apiName: "AccountId",
  label: "Account ID",
  objectName: "Account",
  dataType: "Text",
  fieldType: "Dimension",
};
```
