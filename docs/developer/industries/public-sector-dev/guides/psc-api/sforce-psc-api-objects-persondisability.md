---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c884cbc7ea0e6662b7d6fef9161f7007d9434ba509ecbde708a06d45e3c6c3e
title: PersonDisability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-psc-api-objects-persondisability.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-psc-api-objects-persondisability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a161660e22a435f5b60a22b6bff736895821e01281b8660259586b018278ba40
products:
  - Public Sector
---

# PersonDisability

Represents information about a person's disability. This object is available in API version 58.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ApprovedRecord

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The original verified disability record. The system populates this field when an applicant makes a change to an existing approved disability record.

    This field is a relationship field.


### EndDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The end date and time of the disability.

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

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Required. The name for this record.

### Rank

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the level of disability.

### StartDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The start date and time of the disability.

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

### VerificationStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The current verification state of the record.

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

### VerifyingUser

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The internal user who reviewed and approved the disability record during the verification process.

    This field is a relationship field.


## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [PersonDisabilityFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [PersonDisabilityHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [PersonDisabilityShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

