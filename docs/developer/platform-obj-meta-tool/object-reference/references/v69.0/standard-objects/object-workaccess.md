---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 854ac392af1ec0ae61296d4316865efd1faeca2cf7941503f4668a701f3943fd
title: WorkAccess
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-workaccess.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workaccess.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7bbdb379e97e3a6216ca18946946d1b411e97aeb0f287d42c6c087b574af5fb6
products:
  - Salesforce Platform
---

# WorkAccess

Used to grant or restrict user access to give badge definitions. Each badge definition record must have one WorkAccess record.

## Version

Introduced in API version 28.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Additional Considerations and Related Objects

WorkAccess is not available through Schema Builder and is not customizable. A WorkAccess record is **required** for users to **Give** BadgeDefinitions. If a WorkAccess record is not created, BadgeDefinitions will not be available to users.

The sharing of WorkAccess records is through WorkAccessShare. For each WorkBadgeDefinition record, you must create both a WorkAccess record (per WorkBadgeDefinition) and WorkAccessShare records for sharing to users or groups.

## Fields

### AccessType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Define the type of Access given to user (“Give”).
- **Possible values:**
  - **Give** — Give

### OwnerId

- **Type:** reference
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Salesforce unique ID for owner of Access record.

This is a polymorphic relationship field.
- **Relationship name:** Owner
- **Relationship type:** relationship
- **Refers to:** Group, User

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Salesforce unique ID for BadgeDefinition record associated with this Access record.

This is a relationship field.
- **Relationship name:** Parent
- **Relationship type:** relationship
- **Refers to:** [WorkBadgeDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workbadgedefinition.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [WorkAccessChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

- [WorkAccessOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [WorkAccessShare](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workaccessshare.md)

