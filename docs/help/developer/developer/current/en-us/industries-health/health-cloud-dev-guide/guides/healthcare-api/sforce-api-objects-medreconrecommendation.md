---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f50a1e65fe9596a8c98127e64a6d10dc28329c2250a9b513b8d47f9b3cc2e031
title: MedReconRecommendation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-medreconrecommendation.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-medreconrecommendation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d07817b12dfc9d220b77ceebedc1659a817994a74734862280e7c1d57cc8b30a
products:
  - Health
---

# MedReconRecommendation

Stores information about a medication recommendation and associates a recommendation to a medication reconciliation. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: A description of the medication recommendation added to the patient.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced the record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed the record.

### MedicationReconciliationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The medication reconciliation with which the medication recommendation is associated.

    This is a relationship field.

-   **Relationship Name**: MedicationReconciliation
-   **Relationship Type**: Lookup
-   **Refers To**: MedicationReconciliation

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the medication recommendation.

### NoteForPatient

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Recommendation notes to provide additional information to the patient.

### NoteForProvider

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Recommendation notes to provide additional information to the provider.

### Priority

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The priority level of the medication recommendation.
-   **Possible values**:

    -   `High - Within 24 Hours`
    -   `Low - Within a Month`
    -   `Medium - Within 2 Weeks`

### RecommendationReasonSubtype

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A further categorization of the recommendation reason type.
-   **Possible values**:

    -   `Allergy`
    -   `Alternative Drug`
    -   `Drug Side Effects`
    -   `Suboptimal Drug`

### RecommendationReasonType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The reason why the recommendation is added to the patient.
-   **Possible values**:

    -   `Cost or Coverage`
    -   `Health Condition`

### RecommendationSubtype

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A further categorization of the recommendation type.
-   **Possible values**:

    -   `Change in Dosage`
    -   `Change in Route`
    -   `Discontinuation`
    -   `Non-Adherence`
    -   `Omission`

### RecommendationType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The type of medication recommendation added to the patient.
-   **Possible values**:

    -   `Adverse Drug Event`
    -   `Care Gap`
    -   `Discrepancy`
    -   `Drug to Drug Interaction`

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

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [MedReconRecommendationChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md) (API Version 62.0)

    - : Change events are available for the object.

- [MedReconRecommendationFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [MedReconRecommendationHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

