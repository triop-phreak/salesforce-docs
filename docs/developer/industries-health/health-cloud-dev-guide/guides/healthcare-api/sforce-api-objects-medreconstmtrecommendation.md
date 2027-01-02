---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b782057240188eda2979a6516299e489825fcb6375e0d9d03949573e0358584f
title: MedReconStmtRecommendation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-medreconstmtrecommendation.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-medreconstmtrecommendation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d4833dbfd0456ddd79d1239a61544a5f7292350727801c4468f83914c4d01b4
products:
  - Health
---

# MedReconStmtRecommendation

Associates a medication recommendation to a medication statement and medication reconciliation. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced the record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed the record.

### MedReconRecommendationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The medication recommendation associated with the medication reconciliation and medication statement.

    This is a relationship field.

-   **Relationship Name**: MedReconRecommendation
-   **Relationship Type**: Lookup
-   **Refers To**: MedReconRecommendation

### MedicationReconciliationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The medication reconciliation with which the medication recommendation is associated.

    This is a relationship field.

-   **Relationship Name**: MedicationReconciliation
-   **Relationship Type**: Lookup
-   **Refers To**: MedicationReconciliation

### MedicationStatementId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The medication statement with which the medication recommendation is associated.

    This is a relationship field.

-   **Relationship Name**: MedicationStatement
-   **Relationship Type**: Lookup
-   **Refers To**: MedicationStatement

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the medication recommendation.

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

- [MedReconStmtRecommendationChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md) (API Version 62.0)

    - : Change events are available for the object.

- [MedReconStmtRecommendationFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [MedReconStmtRecommendationHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

