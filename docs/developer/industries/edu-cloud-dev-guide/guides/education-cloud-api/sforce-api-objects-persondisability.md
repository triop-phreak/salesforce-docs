---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f5a6edcf1389634383899a3ef4a4be32fe4670ebb60dfc33d8742004f312395
title: PersonDisability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-persondisability.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-persondisability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51180b36274a02ceb38defd51247596ff133e835e8c4046f67f4c95180fa5337
products:
  - Education
---

# PersonDisability

Represents information about a person's disability. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### IndividualId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The individual associated with the disability.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Individual
-   **Relationship Type**: Lookup
-   **Refers To**: Account, Contact, Individual

### IsAccommodationRequired

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the individual requires accommodation.
-   **Default value**: `false`

### IsLocked

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the record is locked (true) or not (false).
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (`LastReferencedDate`) but not viewed it.

### MayEdit

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the record can be edited (true) or not (false).
-   **Default value**: `false`

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name for this record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The user who owns this record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### Rank

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the level of disability.

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the status of the disability.
-   **Default value**: `Temporary`
-   **Possible values**:

    -   `Permanent`
    -   `Temporary`

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of disability.
-   **Possible values**:

    -   `Blindness`
    -   `Cognitive`
    -   `Hearing impairment`

### VerificationDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the disability was verified.

### VerifiedBy

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the verifier of the disability in the individual.
-   **Default value**: `Physician`
-   **Possible values**:

    -   `HealthcareProvider`
    -   `Other`
    -   `Physician`
    -   `Psychologist`
    -   `SelfReported`
    -   `SocialWorker`
    -   `Teacher`
    -   `Therapist`

### VerifiedByOther

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the verifier of the disability if its other than what is listed in `VerifiedBy`.

