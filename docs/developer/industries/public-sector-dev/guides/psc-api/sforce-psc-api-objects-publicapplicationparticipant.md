---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1fe115477c55eb199f979410ae762a7ebc8d29c59be817f9bb4c9e0453d6847a
title: PublicApplicationParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-psc-api-objects-publicapplicationparticipant.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-psc-api-objects-publicapplicationparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c0da6e349fdefc2908bcc3e2bbc9fd9ea7de7767522f4125ccede0f1a850cb3
products:
  - Public Sector
---

# PublicApplicationParticipant

Represents a junction between an individual application or business license application, and an account or a contact. This object stores the details of the participants associated with an application. This participant could be the applicant, co-applicant, a household, or even a business account that is added to an application. This object is available in API version 58.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ApplicationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The individual application or business application associated with the public application participant record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Application
-   **Relationship Type**: Lookup
-   **Refers To**: BusinessLicenseApplication, IndividualApplication

### BenefitEligibilityStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the status of the participant's benefit eligibility.
-   **Possible values**:

    -   `Eligible`
    -   `Ineligible`
    -   `OnHold`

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
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the public application participant record.

### ParticipantId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The participant associated with the public application participant record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Participant
-   **Relationship Type**: Lookup
-   **Refers To**: Account, Contact

### RelationshipType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The participant's relationship to the primary applicant of the individual or business application
-   **Possible values**:

    -   `Aunt`
    -   `Brother`
    -   `Cousin`
    -   `Daughter`
    -   `Father`
    -   `Foster Child`
    -   `Foster Parent`
    -   `Grandfather`
    -   `Grandmother`
    -   `Mother`
    -   `Nephew`
    -   `Niece`
    -   `Not Related`
    -   `Self`
    -   `Sister`
    -   `Son`
    -   `Spouse`
    -   `Stepdaughter`
    -   `Stepfather`
    -   `Stepmother`
    -   `Stepson`
    -   `Uncle`

### Role

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the role of the public application participant.
-   **Possible values**:

    -   `Applicant`
    -   `Co-applicant`

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the status of the public application participant.
-   **Possible values**:

    -   `Active`
    -   `Inactive`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [PublicApplicationParticipantFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [PublicApplicationParticipantHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.





