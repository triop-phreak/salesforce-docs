---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04c497bf0db471bf9a7a6c899dff48febaf3bf062c333e57593d59708b87c3a0
title: UserTerritory2AssociationPeriod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-userterritory2associationperiod.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userterritory2associationperiod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0c31f424eb2a22b6b64636a92b59782300a5b003af5aadc06bfb3d860f886526
products:
  - Salesforce Platform
---
# UserTerritory2AssociationPeriod

Represents a time-bounded association between a user and a territory, including the user's role and primary manager status within that territory for a specified start and end date period.

## Version

Introduced in API version 67.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `update()`, `upsert()`

## Fields

### EndDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The date when the user's association with the territory period ends.

### RoleInTerritory2

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Categorizes the role the user holds within the territory for this association period.

### StartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The date when the user's association with the territory period begins.

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Required. Represents the current state of the user's territory association for this period.

### Territory2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. The Territory2 record to which the user is associated during this period. This is a relationship field.
- **Relationship name:** Territory2
- **Relationship type:** relationship
- **Refers to:** [Territory2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory2.html)

### UserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. The User record associated with the territory for this period. This is a relationship field.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

