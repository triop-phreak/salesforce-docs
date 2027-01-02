---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 97aaa6ff79609979bb456433be91b3ec289b1437a5c6c320a4f0e766ec0392af
title: StandardObjectNameShare
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/associated-objects/npc-associated-objects-share.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-associated-objects-share.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 674ae857bb7c6df8636d74c7f911e628b905955160f41a8bb0dff2d73e657a88
products:
  - Nonprofit
---

# *StandardObjectName*Share

*StandardObjectName*Share is the model for all share objects associated with standard objects. These objects represent a sharing entry on the standard object.

The object name is variable and uses *StandardObjectName*Share syntax. For example, AccountBrandShare is a sharing entry on an account brand. We list the available associated share objects at the end of this topic. For specific version information, see the standard object documentation.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

For specific special access rules, if any, see the documentation for the standard object. For example, for AccountBrandShare, see the special access rules for AccountBrand.

## Fields

### AccessLevel

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The level of access allowed. Values are `All` (owner), `Edit` (read/write), or `Read` (read only).

### ParentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: ID of the parent record.

### RowCause

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: Reason that the sharing entry exists.

### UserOrGroupId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: ID of the user or group that has been given access to the object.
