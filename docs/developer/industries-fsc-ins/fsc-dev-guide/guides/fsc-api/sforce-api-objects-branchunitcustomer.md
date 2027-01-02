---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f27468fcc8e15dee7b04ea5c480673fc1ab296806cff32d96ce3e62da33ac76
title: BranchUnitCustomer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-branchunitcustomer.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-branchunitcustomer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 484b8221ed1a7b420135570a62ec8313e19b8bbb1d776961e1706b4bd95b7df7
products:
  - Financial Services
---

# BranchUnitCustomer

Represents a customer account that is assigned to or attributed to a branch unit. This object is available in API version 5\`.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of a customer account associated with the branch.

### AssociationLevel

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates the branch's level of responsibility for managing the customer account.
- **Default value**: `Primary`
- **Possible values**:

  - `Primary`
  - `Secondary`

### BranchUnitId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The branch that is handling the associated customer account.

### LastInteractionDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the customer account was associated with the branch.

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
- **Description**: The name of the branch unit customer relationship.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [BranchUnitCustomerChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [BranchUnitCustomerFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [BranchUnitCustomerHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
