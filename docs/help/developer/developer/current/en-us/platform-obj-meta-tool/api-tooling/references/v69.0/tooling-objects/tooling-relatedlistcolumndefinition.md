---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b6bb2bfbaafe8b51b3a7a2b5049e2b5493e7631f7b20096afd3b345fbbd6205
title: RelatedListColumnDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-relatedlistcolumndefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-relatedlistcolumndefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 387bc7268f101018b8c4745844e0d1b9f8dd2b6f887d707fb561c0f9df053c69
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

