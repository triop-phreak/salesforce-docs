---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 419a924e93cbdd57bf60ff686c953f456326fbf6900c443797a81dcf885a5616
title: IndicatorAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/field-on-standard-objects/netzero-sforce-api-objects-indicatorassignment.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-sforce-api-objects-indicatorassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59ccf396c32a964486af0b5ee305d31bf1e7bcd64fe5f0c609caac1fa40ca031
products:
  - Net Zero
---

# IndicatorAssignment

Represents the assignment of an indicator definition that's used to measure the performance of a related activity. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ProgramEnrollmentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The program enrollment that the indicator assignment measures. This field is a relationship field.
-   **Relationship Name**: ProgramEnrollment
-   **Relationship Type**: Lookup
-   **Refers To**: ProgramEnrollment

### ProgramInitiativeEnrlId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The initiative enrollment that the indicator assignment measures. This field is a relationship field.
-   **Relationship Name**: ProgramInitiativeEnrl
-   **Relationship Type**: Lookup
-   **Refers To**: ProgramInitiativeEnrl

### ProgramInitiativeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The initiative that the indicator assignment measures. This field is a relationship field.
-   **Relationship Name**: ProgramInitiative
-   **Relationship Type**: Lookup
-   **Refers To**: ProgramInitiative

For more information, see [IndicatorAssignment in Outcome Management](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/outcome_management_apis_indicatorassignment.htm).

