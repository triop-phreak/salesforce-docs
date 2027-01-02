---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e038f22f453c1e55a334180edeeac5f8d31493f8f01c765befb83e58b6a68c5
title: ClaimTeamMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-claimteammember.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-claimteammember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88c4c36043d1d90c9f73648640531ba0e33405db954fc666e5556db8f9afbd28
products:
  - Financial Services
---

# ClaimTeamMember

Represents a user who is a part of the claim team. This object is available in API version 55.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ClaimId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The claim associated with the claim team member.

  This is a relationship field.

- **Relationship Name**: Claim
- **Relationship Type**: Lookup
- **Refers To**: Claim

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the claim team member record.

### Role

- **Type**: multipicklist
- **Properties**: Create, Filter, Update
- **Description**: The role of the claim team member.
- **Possible values**:

  - `Claim Admin`
  - `Claim Owner`
  - `Claim Supervisor`
  - `Special Investigative Unit`

### UserId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The user associated with the claim as a claim team member.

  This is a relationship field.

- **Relationship Name**: User
- **Relationship Type**: Lookup
- **Refers To**: User

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ClaimTeamMemberFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [ClaimTeamMemberHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
