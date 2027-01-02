---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea6d1840f6b8f65f0d3a1ecf63088f0b8420dda42fbb903de5ade8fa51a3a5f3
title: ApplicationActionItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-applicationactionitem.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-applicationactionitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 821c7e65676eb31041f58707e796f8dca3135bf83cd8cea9d89fdc9ac38704f2
products:
  - Financial Services
---

# ApplicationActionItem

Stores the action items assigned to a user on an application. This object is available in API version 61.0 and later. Available with Digital Lending permission set.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssignedToId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The user assigned to the action item.

  This field is a polymorphic relationship field.

- **Relationship Name**: AssignedTo
- **Relationship Type**: Lookup
- **Refers To**: Applicant, Group, User

### Description

- **Type**: textarea
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The description of the action item.

### DueDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The due date of the action item.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: Timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: Timestamp for when the current user last viewed this record.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the application action item record.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the user who created the application action item record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### RelatedApplnActnItmId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The related application action item that is created to manage a subsequent action item that is generated from an earlier action item. For example, if uploading identity proof documents is the main action item, then verifying the uploaded documents is a related action item.

  This field is a relationship field.

- **Relationship Name**: RelatedApplnActnItm
- **Refers To**: ApplicationActionItem

### RelatedRecordId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The record related to the action item.

  This field is a polymorphic relationship field.

- **Relationship Name**: RelatedRecord
- **Relationship Type**: Lookup
- **Refers To**: Applicant, ApplicationForm, ApplicationFormProduct, ApplicationFormProductDev

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The status of the action item.
- **Possible values**:

  - `Closed`
  - `In Progress`
  - `New`

### Subject

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The subject of the application action item.

### Type

- **Type**: picklist
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The type of application action item.
- **Possible values**:

  - `Review Offer`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ApplicationactionitemChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [ApplicationActionItemFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [ApplicationActionItemHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [ApplicationActionItemShare](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
