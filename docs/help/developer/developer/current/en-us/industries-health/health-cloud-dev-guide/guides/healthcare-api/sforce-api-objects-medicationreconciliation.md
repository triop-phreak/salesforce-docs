---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c62e3a95b59eb1d9d11c6dbac9d7141a29b226259361f07a43df58615c1f068
title: MedicationReconciliation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-medicationreconciliation.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-medicationreconciliation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c197b72b2bc65beafc27f3e65dc569312129018b0be936fa377cb43beb61789
products:
  - Health
---

# MedicationReconciliation

Stores information about a medication reconciliation conducted for a patient This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ConductedById

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The user who started the medication reconciliation for the patient.

    This is a relationship field.

-   **Relationship Name**: ConductedBy
-   **Relationship Type**: Lookup
-   **Refers To**: User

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
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the medication reconciliation.

### PatientId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The patient for whom the medication reconciliation is performed.

    This is a relationship field.

-   **Relationship Name**: Patient
-   **Relationship Type**: Master-Detail
-   **Refers To**: Account

### ProcessEndDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the medication reconciliation process for the patient was completed.

### ProcessStartDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the medication reconciliation process for the patient was started.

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
-   **Description**: The status of the medication reconciliation.
-   **Possible values**:

    -   `Cancelled`
    -   `Completed`
    -   `InProgress`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [MedicationReconciliationChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md) (API Version 62.0)

    - : Change events are available for the object.

- [MedicationReconciliationFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [MedicationReconciliationHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

