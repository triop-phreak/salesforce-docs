---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ca4c9b4c17f06d8584edf44a4851e795045e60939bac72bbe6643594522c034
title: UserTerritory2AssocLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-userterritory2assoclog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userterritory2assoclog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc52eb09f5d9de20d96e0fd047a2505d53a78adf885d052a94b18ccd2b20b84a
products:
  - Salesforce Platform
---
# UserTerritory2AssocLog

Represents a log of when a user is assigned and unassigned from a territory.

## Version

Introduced in API version 57.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`

## Special Access Rules
- To see this object, enable Sales Territory and User Tracking on the Territory Settings page. Activate a territory model to start the tracking.

## Fields

### EndDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Date when the user is unassigned from a territory. If the end date is empty, the user is still assigned.

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort, Update
- **Description:** Auto-generated unique name of the log.

### RoleInTerritory2

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** User’s role in the territory between the start and end date. The picklist is, by default, empty. Add values to this field using Object Manager.

### StartDate

- **Type:** datetime
- **Properties:** Filter, Sort
- **Description:** Date the user is assigned to the territory.

### Territory2Id

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the territory associated with the log.

This field is a relationship field.
- **Relationship name:** Territory2
- **Relationship type:** relationship
- **Refers to:** [Territory2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory2.html)

### Territory2ModelId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the territory model associated with the log.

This field is a relationship field.
- **Relationship name:** Territory2Model
- **Relationship type:** relationship
- **Refers to:** [Territory2Model](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory2model.html)

### UserId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the user associated with the log.

This field is a relationship field.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

