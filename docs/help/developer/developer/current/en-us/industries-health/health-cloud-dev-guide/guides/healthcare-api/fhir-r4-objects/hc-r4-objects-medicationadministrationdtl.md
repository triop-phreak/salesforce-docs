---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab4611b4765c75802f7ee878c70a6e15ffc0f3c6b8a417c047a0216d193dc09c
title: MedicationAdministrationDtl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/fhir-r4-objects/hc-r4-objects-medicationadministrationdtl.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-r4-objects-medicationadministrationdtl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05910f72b6b382c351f902ae0eff3f1121a5443150772eff5e75da0bac8982a6
products:
  - Health
---

# MedicationAdministrationDtl

Represents the details of an instance of medication administered to a patient. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DetailCodeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: References a code set or code set bundle that adds information to a medication administration record. This field is a relationship field.
-   **Relationship Name**: DetailCode
-   **Refers To**: CodeSet

### DetailRecordId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: References a record that adds information to a medication administration record. This field is a polymorphic relationship field.
-   **Relationship Name**: DetailRecord
-   **Refers To**: Account, CareObservation, CarePlan, DiagnosticSummary, HealthCondition, HealthcareProvider, MedicationAdministration, MedicationDispense, MedicationRequest, MedicationStatement, PatientMedicalProcedure

### DetailType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the relation between the medication administration and the medication administration detail record.
-   **Possible values**:

    -   `BasedOn`
    -   `PartOf`
    -   `PerformerDetail`
    -   `ReasonReference`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### MedicationAdministrationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The medication administration associated with the medication administration detail. This field is a relationship field.
-   **Relationship Name**: MedicationAdministration
-   **Relationship Type**: Master-detail
-   **Refers To**: MedicationAdministration (the master object)

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [MedicationAdministrationDtlChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [MedicationAdministrationDtlHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

