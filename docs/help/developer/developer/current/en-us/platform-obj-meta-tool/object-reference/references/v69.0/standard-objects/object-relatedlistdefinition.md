---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d493d32de9fb3fe6be405f52d05e0c6992253804ae4f9db1b314d30f28d2412b
title: RelatedListDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-relatedlistdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-relatedlistdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27f3b822dd6c1ee45797fb41269d1c10f63eb41cdebc6a4bdb316b9b545f3acf
products:
  - Salesforce Platform
---
# RelatedListDefinition

Represents information about a related list. A related list specifies a set of records for a related object, based on specific criteria.

## Version

Introduced in API version 55.0.

## Supported Calls

`describeSObjects()`, `query()`

## Fields

### DefaultSort

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The default sort string for the related list.

### DurableId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique identifier for the related list. Always retrieve this value before using it, as the value can change from one release to the next. Simplify queries by using this field instead of making multiple queries.

### EntityDefinitionId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the entity containing the related list.

This is a relationship field.

### IsCustomizable

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether columns on the related list can be customized `(true)` or not `(false)`.

The default value is `false`.
- **Default value:** false

### IsDescribable

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the related list can appear in `describeLayout` call results `(true)` or not `(false)`.

The default value is `false`.
- **Default value:** false

### IsLayoutable

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the related list can be assigned to a layout `(true)` or not `(false)`.

The default value is `false`.
- **Default value:** false

### Label

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The label for the related list.

### ParentEntityDefinitionId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the ParentEntityDefinition that’s associated with the rows in the related list.

This is a relationship field.

### RelatedListId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the related list.

### RelatedListName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique name of the related list in the API.

## Usage

- **Find all available related lists for a given entity, for example, an Account record.**: ```
SELECT DurableId, Label, RelatedListName FROM RelatedListDefinition WHERE ParentEntityDefinitionId = 'Account'
```

