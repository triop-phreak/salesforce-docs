---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d684df203a88174b01c16daf211916e459e77c66c4577612436737d8e0f9508f
title: HealthRiskEvalDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/fhir-r4-objects/hc-r4-api-objects-healthriskevaldetail.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-r4-api-objects-healthriskevaldetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f9d7510f2abe43ec7e63c2b1a853b0f35249d6d69d6a9b7c2332ff26d1ed65e
products:
  - Health
---

# HealthRiskEvalDetail

Represents additional details of a health risk evaluation, including the basis and reason for the evaluation. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DetailRecordId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The reference record related to the health risk evaluation record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: DetailRecord
-   **Refers To**: CareObservation, DiagnosticSummary, HealthCondition

### DetailType

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of the health risk evaluation detail.
-   **Default value**: `ReasonReference`
-   **Possible values**:

    -   `Basis`
    -   `ReasonReference`—Reason

### HealthRiskEvaluationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The health risk evaluation associated with the risk evaluation detail.

    This field is a relationship field.

-   **Relationship Name**: HealthRiskEvaluation
-   **Relationship Type**: Master-detail
-   **Refers To**: HealthRiskEvaluation (the master object)

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [HealthRiskEvalDetailChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [HealthRiskEvalDetailHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

