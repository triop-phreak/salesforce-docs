---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a10b70fefe6a95b3693e42ab10e9d155005c9b17bb34973356da2c9b4c23ddff
title: TerritoryAdminAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-territoryadminassignment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territoryadminassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b796627b188fe7bd3c79f27e1c18c4857309892c66def92dece10df73cb7eb51
products:
  - Salesforce Platform
---
# TerritoryAdminAssignment

Represents designated team members who can administer specific territories and their descendants.

## Version

Introduced in API version 63.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- To designate team members, assign them the Administer Territory Operations permission.

## Fields

### CanManageHierarchy

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Lets the user update and delete the territory and its descendants, and create descendants.

The default value is `false`.
- **Default value:** false

### CanManageMembers

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Lets the user assign other team members to the territory and its descendants. Also lets the user update the user territory association log.

The default value is `false`.
- **Default value:** false

### CanManageRecordAssociations

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Lets the user add and remove assignments for records, author rules, and assign and run rules for the territory and its descendants.

The default value is `false`.
- **Default value:** false

### Territory2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID for the territory you’re letting the user administer. The user can also administer this territory’s descendants.

This field is a relationship field.
- **Relationship name:** Territory2
- **Relationship type:** relationship
- **Refers to:** [Territory2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory2.html)

### Territory2ModelId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID for the territory model that includes the territory you’re letting the user administer.

This field is a relationship field.
- **Relationship name:** Territory2Model
- **Relationship type:** relationship
- **Refers to:** [Territory2Model](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory2model.html)

### UserOrGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID for the user you’re letting administer the territory and its descendants. Requires that the user is assigned the Administer Territory Operations permission set.

This field is a polymorphic relationship field.
- **Relationship name:** UserOrGroup
- **Relationship type:** polymorphic
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html), [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html)

