---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6d3a25c6b99bde9cc65b94c01fdbbe92b5280e84eb7400e7741d50352722a99e
title: OpportunityParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-opportunityparticipant.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-opportunityparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7040d7a8f27a200d2c2d2a9823fd71087ae0db6a2f1510c0198a44c5054fe673
products:
  - Financial Services
---

# OpportunityParticipant

Represents information about a participant in the context of an opportunity record. This object is available in API version 50.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### Comments

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Notes about this participant.

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether this participant is active.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date on which a user viewed this record.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: An automatically generated name for the participant.

### OpportunityId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the opportunity related to the participant.

### ParticipantId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the user or group related to the participant.

### ParticipantRoleId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The ID of the object-based role for this participant.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [OpportunityParticipantChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [OpportunityParticipantFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md) (API version 52.0)

  - : Feed tracking is available for the object.

- [OpportunityParticipantHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md) (API version 52.0)

  - : History is available for tracked fields of the object.
