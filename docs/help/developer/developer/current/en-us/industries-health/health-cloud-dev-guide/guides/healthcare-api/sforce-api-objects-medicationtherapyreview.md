---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc0b6c50e37a89893b99846afbd159547f0b3b0553c41373b1e28156e0734047
title: MedicationTherapyReview
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-medicationtherapyreview.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-medicationtherapyreview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52590409e27c60e43470823fdbb429884dfa744ad5ce36895b6990bcbe2821f8
products:
  - Health
---

# MedicationTherapyReview

Stores information about a medication therapy review conducted for a patient. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CareProgramId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The care program associated with the medication therapy review.

    This field is a relationship field.

-   **Relationship Name**: CareProgram
-   **Relationship Type**: Lookup
-   **Refers To**: CareProgram

### ConductedById

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The user who started the medication therapy review for the patient.

    This field is a relationship field.

-   **Relationship Name**: ConductedBy
-   **Relationship Type**: Lookup
-   **Refers To**: User

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A description of the medication therapy review conducted for the patient.

### IsPatientInLtrmCareFacility

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the patient was at a long-term healthcare facility during the medication therapy review.
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced the record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed the record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the medication therapy review.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns the record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### PatientId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The patient on whom the medication therapy review is conducted.

    This field is a relationship field.

-   **Relationship Name**: Patient
-   **Relationship Type**: Master-Detail
-   **Refers To**: Account

### ReviewDueDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the medication therapy review is expected to complete.

### ReviewEndDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the medication therapy review is complete.

### ReviewStartDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the medication therapy review is initiated.

### ReviewSubtype

-   **Type**: multipicklist
-   **Properties**: Create, Filter, Nillable, Update
-   **Description**: A further classification of the medication therapy review type.

### ReviewType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The type of medication therapy review conducted for the patient.
-   **Possible values**:

    -   `ComprehensiveMedicationReview`
    -   `TargetedMedicationReview`

### SourceSysModifiedDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the record was last modified in its source system.

### SourceSystem

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The source system from where the record was brought into Salesforce.

### SourceSystemIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The identifier of the record in its source system.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The current status of the medication therapy review.
-   **Possible values**:

    -   `Cancelled`
    -   `Completed`
    -   `InProgress`
    -   `NotStarted`

### SurrogateDecisionMakerId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The authorized representative who attends the medication therapy review and makes health-care related decisions on behalf of a cognitively impaired patient.

    This field is a polymorphic relationship field.

-   **Relationship Name**: SurrogateDecisionMaker
-   **Relationship Type**: Lookup
-   **Refers To**: Account, Contact, HealthcareProvider, User

### SurrogateLocationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The address of the surrogate decision maker where the comprehensive medication review document is delivered.

    This field is a polymorphic relationship field.

-   **Relationship Name**: SurrogateLocation
-   **Relationship Type**: Lookup
-   **Refers To**: Address, Location

### SurrogateType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The relationship between the surrogate decision maker and the patient.
-   **Possible values**:

    -   `Healthcare Proxy`
    -   `Patient's Guardian of the Estate`
    -   `Patient’s Child`
    -   `Patient’s Friend`
    -   `Patient’s Guardian`
    -   `Patient’s Parent`
    -   `Patient’s Relative`
    -   `Patient’s Sibling`
    -   `Patient’s Spouse`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [MedicationTherapyReviewFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [MedicationTherapyReviewHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [MedicationTherapyReviewShare](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

