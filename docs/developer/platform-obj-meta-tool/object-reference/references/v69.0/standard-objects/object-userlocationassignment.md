---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 329048eb537e199bd27a2ea03709702c364bafce2f8fcafc59fa9d506a9f02ff
title: UserLocationAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-userlocationassignment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userlocationassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 34486704fd6bc1760506603c626ae396343b36b6cf75653d57e39e1ac9528a27
products:
  - Salesforce Platform
---
# UserLocationAssignment

Represents the assignment between a location and a user.

## Version

Introduced in API version 57.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is only available in Salesforce Order Management orgs.

## Fields

### AssignedToId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** User being associated with the location
- **Relationship name:** AssignedTo
- **Relationship type:** masterdetail
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### AssignmentType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Whether the location is active or not
- **Default value:** false

### LocationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Location being associated to the User
- **Relationship name:** Location
- **Relationship type:** relationship
- **Refers to:** [Location](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-location.html)

### UserLocationAssignmentNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Auto-generated number for the association

### Username

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Username of the User that is associated to the Location

## Usage:

The UserLocationAssignment object associates a user to specified work locations. To assign a user to multiple locations, create Multiple UserLocationAssignment objects. Use the isActive field to indicates the user's current active location.

