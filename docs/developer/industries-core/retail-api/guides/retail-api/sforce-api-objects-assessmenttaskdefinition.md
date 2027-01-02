---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb3675de48b995272531e64798af4630a6faf7e29536d304fd94c82444f5d16b
title: AssessmentTaskDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-assessmenttaskdefinition.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-assessmenttaskdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3caf3aeaaf36d8186aa396578db9b50d5849c537e3b940d8a41d32c0c8da8cfb
products:
  - Consumer Goods
---

# AssessmentTaskDefinition

Associate an assessment task with an assessment indicator definition. This object is available in API version 48.0 and later.

## Supported Calls

`create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), undelete(), update(), upsert()`

## Fields

### Description

-   **Type**: textarea
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Description of the assessment task definition.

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
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Unique identification of the task.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the assessment Indicator definition record owner.

### TaskType

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Type of a task that the sales rep can perform during the visit.
-   **Possible values**:

    -   `ConductInStoreSurveys`
    -   `InventoryCheck`
    -   `Other`
    -   `PlaceOrder`
    -   `PlanogramCheck`
    -   `PromotionCheck`

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

-   **[AssessmentTaskDefinitionHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the object.

-   **[AssessmentTaskDefinitionShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

-   **[AssessmentTaskDefinitionFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed is available for the object.

