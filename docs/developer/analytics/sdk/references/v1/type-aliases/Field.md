---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c964ae35d7f0cc37d9ed8fe8d0ffa9daa959d235724e4faa04d257223d91d66
title: "Type Alias: Field"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1/type-aliases/Field.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/Field.html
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
