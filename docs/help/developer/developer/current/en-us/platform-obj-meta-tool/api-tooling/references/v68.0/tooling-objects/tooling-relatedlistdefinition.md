---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c500f468bbe874abb49d988e82c4a0776bf6cf3cd0276312ab14a0959a06699
title: RelatedListDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-relatedlistdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-relatedlistdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d88e4ba624bf9d1518bb0c7fa865821b5efeef26548545913d40fa27a1194112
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

