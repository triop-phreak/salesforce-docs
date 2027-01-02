---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53f0c10aee7bbb0e73f8fd98b83e04fa021ac378f3f28d9cd8c410e7ce6741ff
title: "Type Alias: Field"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.1/type-aliases/Field.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/Field.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4611c845f89eab42b1e0ae9a59233f90af611a0cc9c7d635d08faf0b8db394f3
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
  fieldType: "Dimension"
};
```
