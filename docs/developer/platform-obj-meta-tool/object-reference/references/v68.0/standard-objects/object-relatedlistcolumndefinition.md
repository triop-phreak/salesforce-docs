---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0dfb3fd1d0ddc1c87d725a901080b708465234ed848d273be53ca0a8e6a1aea1
title: RelatedListColumnDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-relatedlistcolumndefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-relatedlistcolumndefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d5133b744a17ec212eef0a960f477d9e9225c4847f16de270d697093286ede6
products:
  - Salesforce Platform
---
# RelatedListColumnDefinition

Represents information about a column in a related list. A related list specifies a set of records for a related object, based on specific criteria.

## Version

Introduced in API version 55.0.

## Supported Calls

`describeSObjects()`, `query()`

## Fields

### Alias

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique alias of the column in the related list.

### ColumnSoql

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The SOQL query string used in a SELECT clause for the column.

### DataType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 57.0
- **Description:** The field type of the column.

### DurableId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique identifier for the related list. Always retrieve this value before using it, as the value can change from one release to the next. Simplify queries by using this field instead of making multiple queries.

### FieldDefinitionId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the FieldDefinition associated with the column, if applicable.

This is a relationship field.

### IsDefault

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the column appears on the related list by default `(true)` or not `(false)`.

The default value is `false`.
- **Default value:** false

### IsDescribable

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the related list can appear in `describeLayout` call results `(true)` or not `(false)`.

The default value is `false`.
- **Default value:** false

### Label

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The label for the column.

### LookupId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The lookup ID for the column.

### RelatedListDefinitionId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the RelatedListDefinition that contains the column.

This is a relationship field.

## Usage

- **Find all available columns on a related list definition.**: ```
SELECT Alias, ColumnSoql, DurableId FROM RelatedListColumnDefinition WHERE RelatedListDefinitionId = 'Account.Opportunities'
```

