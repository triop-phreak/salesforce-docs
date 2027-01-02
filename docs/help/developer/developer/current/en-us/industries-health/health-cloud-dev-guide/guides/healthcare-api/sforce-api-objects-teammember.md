---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b32ee05445067d4b1d747c8ab8d4987df9bc9568b44b8eab25721a62c3c7833b
title: TeamMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-teammember.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-teammember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: debc2a14fd10c98c89113a53b0403b575c7e5d03bcad34af8048fdb39a18f523
products:
  - Life Sciences
---

# TeamMember

Represents the member associated with a team. This object is available in API version 58.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced the record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed the record.

### MemberId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: This field represents the user that's part of the team.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Member
-   **Relationship Type**: Lookup
-   **Refers To**: Account, Contact, User

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the team member.

### RoleId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Represents the role associated with the member.

    This field is a relationship field.

-   **Relationship Name**: Role
-   **Relationship Type**: Lookup
-   **Refers To**: ParticipantRole

### TeamId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: This field represents the team that's associated with the member.

    This field is a relationship field.

-   **Relationship Name**: Team
-   **Relationship Type**: Master-Detail
-   **Refers To**: Team

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [TeamMemberChangeEvent](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-change-event.md) (API version 60.0)

    - : Change events are available for the object.

- [TeamMemberFeed](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [TeamMemberHistory](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

