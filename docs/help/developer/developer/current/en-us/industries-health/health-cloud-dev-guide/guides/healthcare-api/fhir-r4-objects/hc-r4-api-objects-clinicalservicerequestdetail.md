---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 526f2946e506d158701dde3618a9148bb25c02e30fc6c1076e9ba3500007b16e
title: ClinicalServiceRequestDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/fhir-r4-objects/hc-r4-api-objects-clinicalservicerequestdetail.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/hc-r4-api-objects-clinicalservicerequestdetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd6b2012980cba808803e883cb496bb2720e35633090861806a60c18bb7eea7d
products:
  - Life Sciences
---

# ClinicalServiceRequestDetail

Associates records from different objects to a clinical service request record to add more information to it. This is a multi-object junction object. This object is available in API version 51.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ClinicalServiceRequestId

-   **Type**: Master-detail reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: References the parent service request record.
-   **Referenced Objects**:

    -   ClinicalServiceRequest

### DetailCodeId

-   **Type**: Polymorphic reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: References a code set or code set bundle that adds information to a clinical service request record.
-   **Referenced Objects**:

    -   CodeSet
    -   CodeSetBundle

### DetailRecordId

-   **Type**: Polymorphic reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: References a record that adds information to a clinical service request record.
-   **Referenced Objects**:

    -   ClinicalServiceRequest
    -   MedicationRequest
    -   HealthcareFacility
    -   CareObservation
    -   HealthCondition
    -   DiagnosticSummary
    -   Specimen

### DetailType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the relation between the service request and the detail record.
-   **Possible values**:

    -   `Based On`
    -   `Body Site`
    -   `Reason Reference`
    -   `Request Facility`
    -   `Specimen`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The system-generated name of the clinical service request detail record.

## Usage

ClinicalServiceRequestDetail records add additional information to ClinicalServiceRequest records. This information may be of the following types, referencing the following types of records:

-   Based On: Clinical service requests or medication requests
-   Body Site: Code sets or code set bundles
-   Reason Reference: Health conditions, care observations, or diagnostic summaries
-   Request Facility: Healthcare facilities, code sets, or code set bundles

The records providing this additional information is selected using either the `DetailCodeId` or `DetailRecordId` fields, and then the type of information is specified using the `DetailType` field. This information is then connected to the clinical service request record it belongs to using the `ClinicalServiceRequestId` field.

One record of ClinicalServiceRequestDetail can specify only one type and piece of information. If multiple detail types or detail instances are required in the parent clinical service request record, multiple records of ClinicalServiceRequestDetail are required.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [ClinicalServiceRequestDetailFeed](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [ClinicalServiceRequestDetailHistory](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [ClinicalServiceRequestDetailChangeEvent](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/sforce-api-associated-objects-change-event.md) (API version 61.0)

    - : Change events are available for the object.

