---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 61dd91c3d3cd1cf2bfe361c632680df8098a9071952ccf796ef76dad51832be4
title: MedicationStatementDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/fhir-r4-objects/hc-r4-api-objects-medicationstatementdetail.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/hc-r4-api-objects-medicationstatementdetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d99a1ca6a4a1b43ab1cb204d617e5419e227b261a144695140704f35dbed8095
products:
  - Life Sciences
---

# MedicationStatementDetail

Represents additional information associated with MedicationStatement records. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DetailCodeId

-   **Type**: Polymorphic Master-Detail reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: References a code set or code set bundle that adds information to a MedicationStatement record.
-   **Referenced Objects**:

    -   CodeSet
    -   CodeSetBundle

### DetailRecordId

-   **Type**: Polymorphic reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: References a record that adds information to a MedicationStatement record
-   **Refers To**:

    -   CareObservation
    -   ClinicalServiceRequest
    -   DiagnosticSummary
    -   HealthCondition
    -   MedicationDispense
    -   MedicationRequest
    -   MedicationStatement
    -   PatientMedicalProcedure

### DetailType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of information added to the MedicationStatement record.
-   **Possible values**:

    -   Based On
    -   Part Of
    -   Status Reason
    -   Reason Code
    -   Reason Reference
    -   Derived From

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the record was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the record was last viewed.

### MedicationStatementId

-   **Type**: Master-detail reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The parent MedicationStatement record to which additional information is being added.

    This is a relationship field.

-   **Refers To**:

    -   MedicationStatement

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the record.

## Usage

-   Use the MedicationStatementId field to reference the parent MedicationStatement record that the additional information is being associated to.
-   Use the DetailType picklist to specify the type of detail that’s being associated to the MedicationStatement record. Here's how the associated record types are mapped to values in the DetailType field.

    -   Based On - MedicationRequest, ServiceRequest
    -   Part Of - MedicationDispense, MedicationStatement, PatientMedicalProcedure, CareObservation
    -   Status Reason - CodeSet, CodeSetBundle
    -   Reason Code - CodeSet, CodeSetBundle
    -   Reason Reference - HealthCondition, CareObservation, DiagnosticSummary
    -   Derived From - CareObservation, ClinicalServiceRequest, DiagnosticSummary, HealthCondition, MedicationDispense, MedicationRequest, MedicationStatement, PatientMedicalProcedure
-   Use the DetailCodeId and DetailRecordId fields to reference the records with the associated information.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [MedicationStatementDetailChangeEvent](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/sforce-api-associated-objects-change-event.md) (API Version 62.0)

    - : Change events are available for the object.

