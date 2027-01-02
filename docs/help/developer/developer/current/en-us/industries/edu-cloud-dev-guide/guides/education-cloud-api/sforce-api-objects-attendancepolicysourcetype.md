---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99ce0a439d4ad488c94187a4090282a8dd24ff71cbc059ce54765bde20b5c8c1
title: AttendancePolicySourceType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-attendancepolicysourcetype.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-attendancepolicysourcetype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50028d9eb97aa91682384dab58175b3628939d51d842a1fea01fa5f7a71c17ee
products:
  - Education
---

# AttendancePolicySourceType

Represents the junction between an attendance policy and an attendance source type. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AttendancePolicyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The attendance policy that's related to the attendance policy source type.

    This field is a relationship field.

-   **Relationship Name**: AttendancePolicy
-   **Relationship Type**: Lookup
-   **Refers To**: AttendancePolicy

### AttendanceSourceTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The attendance source type that the attendance policy prioritizes.

    This field is a relationship field.

-   **Relationship Name**: AttendanceSourceType
-   **Relationship Type**: Lookup
-   **Refers To**: AttendanceSourceType

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the attendance policy source type.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the attendance policy source type is active (true) or not (false).
-   **Default value**: `false`

### IsAutoResolveAllowed

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the attendance policy allows the attendance source type to mark an attendance entry as resolved automatically (true) or not (false).
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferencedDate` is not null, the user accessed this record or list view indirectly.

### Name

-   **Type**: string
-   **Properties**: Filter, idLookup, Sort
-   **Description**: The unique identifier for the attendance policy source type.

### Priority

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The priority order of the attendance source type within the attendance policy.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The user who is the owner of this record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AttendancePolicySourceTypeChangeEvent](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [AttendancePolicySourceTypeFeed](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [AttendancePolicySourceTypeHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [AttendancePolicySourceTypeShare](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

