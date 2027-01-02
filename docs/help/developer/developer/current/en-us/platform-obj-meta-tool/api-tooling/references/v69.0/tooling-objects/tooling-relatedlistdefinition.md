---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30db5f924f2f6ca7bcb6e54984460db7106eed94da6b9fa4131ce0f90e28a572
title: RelatedListDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-relatedlistdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-relatedlistdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18c4563380370fa12f2729973c4d8a94ca28ef1048622245a012e18a19f1333c
products:
  - Salesforce Platform
---

# RelatedListDefinition

Represents information about a related list. A related list specifies a set of records for a related object, based on specific criteria.

## Version

Introduced in API version 55.0.

## Supported SOAP API Calls

`describeSObjects()`, `query()`

## Supported REST API Methods

`Query`

## Special Access Rules
- This object is read-only.

## Fields

### DefaultSort

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The default sort string for the related list.

### DurableId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique identifier for the related list. Always retrieve this value before using it, as the value can change from one release to the next. Simplify queries by using this field instead of making multiple queries.

### EntityDefinitionId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the entity containing the related list.

This is a relationship field.

### IsCustomizable

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether columns on the related list can be customized (`true`) or not (`false`).

The default value is `false`.
- **Default value:** false

### IsDescribable

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the related list can appear in `describeLayout` call results (`true`) or not (`false`).

The default value is `false`.
- **Default value:** false

### IsLayoutable

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the related list can be assigned to a layout. (`true`) or not (`false`).

The default value is `false`.
- **Default value:** false

### Label

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The label for the related list.

### ParentEntityDefinitionId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the ParentEntityDefinition that’s associated with the rows in the related list.

This is a relationship field.

### RelatedListId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the related list.

### RelatedListName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique name of the related list in the API.

## Usage

- **Find all available related lists for a given entity, for example, an Account record.**: ```
SELECT DurableId, Label, RelatedListName FROM RelatedListDefinition WHERE ParentEntityDefinitionId = 'Account'
```

