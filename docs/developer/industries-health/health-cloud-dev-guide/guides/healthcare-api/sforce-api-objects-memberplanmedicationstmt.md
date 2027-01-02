---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15832278f1acb200e5f0907527743b1e7bc7b9b68b34856aacecceb61aa6a3ed
title: MemberPlanMedicationStmt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-memberplanmedicationstmt.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-memberplanmedicationstmt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e6b3346fe65ff0397df65b22fa304dbbb9fe3c47b121c5f4d32484e0f29d3cac
products:
  - Health
---

# MemberPlanMedicationStmt

Represents a junction between member plans and medication statements. It associates the medications that a patient is currently taking or has taken in the past with their health plan coverage. This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### MedicationStatementId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The medication statement associated with the member plan.

    This field is a relationship field.

-   **Relationship Name**: MedicationStatement
-   **Refers To**: MedicationStatement

### MemberPlanId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The parent member plan associated with the medication statement.

    This field is a relationship field.

-   **Relationship Name**: MemberPlan
-   **Relationship Type**: Master-detail
-   **Refers To**: MemberPlan (the master object)

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the record.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [MemberPlanMedicationStmtChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [MemberPlanMedicationStmtFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [MemberPlanMedicationStmtHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

