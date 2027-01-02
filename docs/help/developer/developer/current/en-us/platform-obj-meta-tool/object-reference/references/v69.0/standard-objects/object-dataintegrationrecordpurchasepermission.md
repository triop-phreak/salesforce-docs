---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f07a5bd5b4aa11ee4a36b4b6b7b3e227de3dfa0a7ae934f50b64a477a4bd341
title: DataIntegrationRecordPurchasePermission
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-dataintegrationrecordpurchasepermission.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-dataintegrationrecordpurchasepermission.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 99ff5d444ae6eb981396235dd9b4da4a0c546144f7e570f82a30a747bd353cd5
products:
  - Salesforce Platform
---

# DataIntegrationRecordPurchasePermission

Indicates Lightning Data purchase credits that a Salesforce admin has granted to users.

This object is available in API versions 42.0 and later.

## Version

Introduced in API version 42.0.

## Supported Calls

`describeSObjects()`, `create()`, `delete()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- As of Spring ’20 and later, only your Salesforce org's internal users can access this object.

## Fields

### ExternalObject

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Indicates the name of the data service record matched to the Salesforce record.

### UserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Indicates the ID of a user to whom purchase credits are assigned.

This is a relationship field.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### UserRecordPurchaseLimit

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

