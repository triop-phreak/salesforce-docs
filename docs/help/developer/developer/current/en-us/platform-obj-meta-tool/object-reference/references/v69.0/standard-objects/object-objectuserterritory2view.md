---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7961d6aaaf5b39888de1df1b1c2849e1b857dd687dbff95824709dd8f0ad5cc
title: ObjectUserTerritory2View
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-objectuserterritory2view.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-objectuserterritory2view.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1727491e143c5c2cfbfa7b1c7464f0a76e6daed52f3df3139d6cf3c84212c237
products:
  - Salesforce Platform
---
# ObjectUserTerritory2View

Represents a user and object, such as an account or lead, assigned to a territory.

## Version

Introduced in API version 58.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- To see this object, enable Sales Territories.

## Fields

### ObjectId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Required field for querying ObjectUserTerritory2View.

ID of the object that the territory user is assigned to.

This field is a polymorphic relationship field.
- **Relationship name:** Object
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html)

### RoleInTerritory2

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Role of the user assigned to the territory.

### Territory2Id

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the territory to which the object and user are assigned.

This field is a relationship field.
- **Relationship name:** Territory2
- **Relationship type:** relationship
- **Refers to:** [Territory2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory2.html)

### UserId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the user assigned to the territory.

This field is a relationship field.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

