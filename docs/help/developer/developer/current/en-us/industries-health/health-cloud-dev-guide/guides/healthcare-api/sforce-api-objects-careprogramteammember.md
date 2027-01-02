---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5bf64512ce1e14382ef1215e98463db6c6ac402b09391e50aed5dce6cfbf62e9
title: CareProgramTeamMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-careprogramteammember.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-careprogramteammember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59afcedf1873d7e7f801b83476a2994d362ed5cd9ce903db4d482c3c040a211c
products:
  - Life Sciences
---

# CareProgramTeamMember

Represents a person who delivers services under a program, such as a program manager or care coordinator.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`,  `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: Lookup(Account)
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Person account representing the team member.

### CareProgramId

-   **Type**: Master-Detail(CareProgram)
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Lookup for the care program.

### Category

-   **Type**: multipicklist
-   **Properties**: Create, Filter, Nillable, Update
-   **Description**: Specifies the category that the member belongs to. This field is available for the Participant Management feature in API version 61.0 and later.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it's possible that this record was referenced (LastReferencedDate) and not viewed.

### MemberId

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The team member associated with the care program team member. This field is available for the Participant Management feature in API version 61.0 and later.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Name of the care program team member.

### Role

-   **Type**: Picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: Role of the team member.

### SourceSystem

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: System from which the record was sourced.

### SourceSystemIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the system from which the record was sourced.

### UserId

-   **Type**: Lookup(User)
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: User representing the team member.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CareProgramTeamMemberChangeEvent](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-change-event.md) (API version 59.0)

    - : Change events are available for the object.

- [CareProgramTeamMemberFeed](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [CareProgramTeamMemberHistory](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

