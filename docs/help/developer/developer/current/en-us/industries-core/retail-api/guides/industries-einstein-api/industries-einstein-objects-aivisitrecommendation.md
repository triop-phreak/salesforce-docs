---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f9a303105b42b8a6199e6316ccb58fa693013f0926356f54c3c9a67e9338571
title: AiVisitRecommendation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/industries-einstein-api/industries-einstein-objects-aivisitrecommendation.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/industries-einstein-objects-aivisitrecommendation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7aa5b8b509439c4e27a7a9d946b7509b2d9cf950ba60e72170ebf452302b0083
products:
  - Consumer Goods
---

# AiVisitRecommendation

Represents the details of a visit recommendation. This object is available in API version 50.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AggregatedScore

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort
-   **Description**: Aggregate score for this visit recommendation. Based on the rule score and the model score.

### AiVisitRecommendRequestId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort
-   **Description**: ID of the visit recommendation request associated with this record.

### IsLatest

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates if the recommendation is the latest recommendation.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record.

### ModelScore

-   **Type**: textarea
-   **Properties**: Create, Nillable
-   **Description**: The score provided by the machine-learning model.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of the visit recommendation.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the user associated with this record.

### RecommendationDecision

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: Status of the recommendation request.
-   **Possible values**:

    -   `ACCEPTED`—Scheduled
    -   `ACCEPTED_FAILED`—Failed to Schedule
    -   `ACCEPTED_PENDING`—Scheduling In Progress
    -   `RECOMMENDED`—Recommended
    -   `REJECTED`—Ignored

### RecommendationDecisionComment

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Details about why a recommendation was accepted or rejected.

### RecommendationReason

-   **Type**: textarea
-   **Properties**: Create, Nillable
-   **Description**: Details about why this visit is recommended.

### RuleScore

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort
-   **Description**: The score provided by the recommendation strategy.

### VisitDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Recommended date on which the site must be visited.

### VisitSiteId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort
-   **Description**: ID of the location for which visit is recommended.

