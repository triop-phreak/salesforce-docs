---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40f5273ae9be9b412ec9f58c42a2da0579574646223da3a1254217e61f0e3976
title: CaseProceedingParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-caseproceedingparticipant.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-caseproceedingparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5a21c16a6f8672fd46eb2a20d779361d670512f35da8b9ed5e491692ea5c695
products:
  - Public Sector
---



# CaseProceedingParticipant

Represents a junction between the case proceeding and a participant, such as an account or a contact. This object stores the details of a participant who is involved in a case proceeding. This object is available in API version 58.0 and later.


**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.


When Compliant Data Sharing is enabled for the Case Proceeding object, a case proceeding participant represents information about a user or group of participants who have access to a case proceeding.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CaseProceedingId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The case proceeding associated with the case proceeding participant record.

    This field is a relationship field.

-   **Relationship Name**: CaseProceeding
-   **Relationship Type**: Master-detail
-   **Refers To**: CaseProceeding (the master object)

### Comments

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The comments about why the participant has access to the case proceeding.

    Available in API version 62.0 and later, when Compliant Data Sharing is enabled for the Case Proceeding object.


### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Specifies whether the participant's association with the case proceeding is active (true) or not (false).

    Available in API version 62.0 and later, when Compliant Data Sharing is enabled for the Case Proceeding object.

-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (`LastReferencedDate`) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the case proceeding participant record.

### ParticipantId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The participant associated with the case proceeding record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Participant
-   **Relationship Type**: Lookup
-   **Refers To**: Account, Contact, Group, User

### ParticipantRoleId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The participant role associated with the case proceeding participant record.

    This field is a relationship field.

    Available in API version 62.0 and later, when Compliant Data Sharing is enabled for the Case Proceeding object.

-   **Relationship Name**: ParticipantRole
-   **Refers To**: ParticipantRole

### ParticipationType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The actual type of presence of the participant during the case proceeding.
-   **Possible values**:

    -   `Absent`
    -   `Present In Person`
    -   `Virtual`

### Role

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The role of the participant associated with the case proceeding record.

    The new Nillable property is available in API version 62.0 and later.

-   **Possible values**:

    -   `Attorney`
    -   `Defendant`
    -   `Judge`
    -   `Perpetrator`
    -   `Plaintiff`
    -   `Victim`
    -   `Witness`

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the status of the participant in the case proceeding.

    The new Nillable property is available in API version 62.0 and later.

-   **Possible values**:

    -   `Active`
    -   `Inactive`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [CaseProceedingParticipantFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [CaseProceedingParticipantHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.





