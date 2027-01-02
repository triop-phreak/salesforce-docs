---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 61c8db45a40b22c389a774dfcda9c0fa1b6e256ddc73f3f37a4af185d9f08a0a
title: RelatedListColumnDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-relatedlistcolumndefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-relatedlistcolumndefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8e5b60cb2564dc566de0ac16d2e3cc7cb008a382fd70e1e7dd1a498e6eaa44a
products:
  - Salesforce Platform
---
# RelatedListColumnDefinition

Represents information about a column in a related list. A related list specifies a set of records for a related object, based on specific criteria.

## Version

Introduced in API version 55.0.

## Supported SOAP API Calls

`describeSObjects()`, `query()`

## Supported REST API Methods

`Query`

## Special Access Rules
- This object is read-only.

## Fields

### Alias

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique alias of the column in the related list.

### ColumnSoql

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The SOQL query string used in a SELECT clause for the column.

### DataType

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 57.0
- **Description:** The field type of the column.

### DurableId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique identifier for the column. Always retrieve this value before using it, as the value can change from one release to the next. Simplify queries by using this field instead of making multiple queries.

### FieldDefinitionId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the FieldDefinition associated with the column, if applicable.

This is a relationship field.

### IsDefault

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the column appears on the related list by default (`true`) or not (`false`).

The default value is `false`.
- **Default value:** false

### IsDescribable

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the column can appear in the results of a `describeLayout` call containing the related list (`true`) or not (`false`).

The default value is `false`.
- **Default value:** false

### Label

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The label for the column.

### LookupId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The lookup ID for the column.

### RelatedListDefinitionId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the RelatedListDefinition that contains the column.

This is a relationship field.

## Usage

- **Find all available columns on a related list definition.**: ```
SELECT Alias, ColumnSoql, DurableId FROM RelatedListColumnDefinition WHERE RelatedListDefinitionId = 'Account.Opportunities'
```

