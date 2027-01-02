---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e763c3e20a97a9557d4ef08f0d36b47f3a298bea6f7007f0b66a53db89ee4c6
title: BranchUnitBusinessMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-branchunitbusinessmember.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-branchunitbusinessmember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b4a0c8eb5ba9a1fdc80ef52616837238ea83b76e88147308a84c647f7e18d16
products:
  - Financial Services
---

# BranchUnitBusinessMember

Represents a user or contact who can perform a specific role for a branch. This object is available in API version 51.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### BranchUnitId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the branch unit associated with this assignment.

### BusinessUnitMemberId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: A user or contact with a predefined role that can be performed at this branch.

### EndDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date that this person stopped fulfilling this role for this branch unit.

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether this role assignment can be used for this branch unit.
- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date when a user referenced this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date when a user viewed this record.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of this branch unit business member assignment.

### ServiceTerritoryMemberId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of a service territory member record for the same user who can be assigned to service appointments in a service territory.

### StartDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date that this person was assigned this role for this branch unit.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [BranchUnitBusinessMemberChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [BranchUnitBusinessMemberFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [BranchUnitBusinessMemberHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
