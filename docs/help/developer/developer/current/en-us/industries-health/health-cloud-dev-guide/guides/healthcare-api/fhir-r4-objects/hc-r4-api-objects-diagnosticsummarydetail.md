---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81f9f7f5ebdbe210eba4e6af807882a76973682bc5f192e2c6548c09ee687dcc
title: DiagnosticSummaryDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/fhir-r4-objects/hc-r4-api-objects-diagnosticsummarydetail.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/hc-r4-api-objects-diagnosticsummarydetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33ab7d3a1e9f93931e12edbd7f2b72591728e1c1e32c06e99eff9ab4d2494712
products:
  - Life Sciences
---

# DiagnosticSummaryDetail

Represents additional information associated with document reference-type DiagnosticSummary records. This additional information may be related documents, authors, or related encounters. This object is available in API version 52.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DetailRecordId

- **Type**: Polymorphic reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: References a record that adds information to a DiagnosticSummary record.
- **Referenced Objects**:

  - Account
  - CareObservation
  - CarePerformer
  - CarePlan
  - CareRegisteredDevice
  - ClinicalEncounter
  - ClinicalServiceRequest
  - DiagnosticSummary
  - HealthcareProvider
  - MedicationRequest
  - MedicationStatement
  - Specimen

### DetailType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the relation between the DiagnosticSummary record and the detail record.
- **Possible values**:

  - `Author`
  - `ClinicalEncounter`—Clinical Encounter
  - `RelatedDocument`—Related Document
  - `Results`
  - `Specimen`
  - `IssuedBy`—Issued By
  - `InterpretedBy`—Interpreted By
  - `BasedOn`—Based On
  - `PerformedBy`—Performed By

### DiagnosticSummaryId

- **Type**: Master-Detail reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The parent DiagnosticSummary record that the detail record is associated to.
- **Referenced Objets**: DiagnosticSummary

### DocumentRelationType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: If the detail type is Related Document, then this field specifies the type of relationship between the two documents.
- **Possible values**:

  - `Addition`
  - `Conversion`
  - `Replacement`
  - `Signature`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date on which a user referenced the record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date on which a user viewed the record.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The system-generated name of the DiagnosticSummaryDetail record.


## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [DiagnosticSummaryDetailFeed](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/sforce-api-associated-objects-feed.md)

- [DiagnosticSummaryDetailHistory](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/sforce-api-associated-objects-history.md)

- [DiagnosticSummaryDetailChangeEvent](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/sforce-api-associated-objects-change-event.md) (API version 61.0)
