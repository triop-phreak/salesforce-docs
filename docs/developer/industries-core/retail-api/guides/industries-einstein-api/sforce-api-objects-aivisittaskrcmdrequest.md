---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb67bec1abc189f9794a974da1899ae78ed83df06dd384e4c41051b351efb602
title: AiVisitTaskRcmdRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/industries-einstein-api/sforce-api-objects-aivisittaskrcmdrequest.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-aivisittaskrcmdrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ac00ab1a5c523f5ee34015e8ca538b7c7274397d581222d33a8585dcbdf9dbb
products:
  - Consumer Goods
---

# AiVisitTaskRcmdRequest

Represents the request parameters and responses of visit task recommendations.  This object is available in API version 51.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AcceptedCount

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort
-   **Description**: Number of recommendations created by this recommendation request that are accepted.

### ErrorMessage

-   **Type**: textarea
-   **Properties**: Create, Nillable
-   **Description**: Details of why the visit task recommendations weren't generated.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last referenced a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the task.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the user associated with this record.

### RecommendationCount

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort
-   **Description**: Number of recommendations created for the request.

### RecommendationResponse

-   **Type**: textarea
-   **Properties**: Create, Nillable
-   **Description**: JSON data containing the recommendations.

### RecommendationStrategyName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort
-   **Description**: Name of the visit recommendation strategy.

### RejectedCount

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort
-   **Description**: Number of recommendations created by this recommendation request that are rejected.

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort
-   **Description**: Status of the visit task recommendation request.
-   **Default value**: `QUEUED`
-   **Possible values**:

    -   `COMPLETED`
    -   `FAILED`
    -   `IN_PROGRESS`
    -   `QUEUED`

### TargetRecordList

-   **Type**: textarea
-   **Properties**: Create
-   **Description**: List of targets for which recommendations are required.

### TargetRecordObjectName

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort
-   **Description**: The type of targets for which activities are recommended.
-   **Possible values**:

    -   `AiVisitRecommendation`
    -   `Visit`

## Associated Objects

This object has the following associated objects. Unless noted, they’re available in the same API version as this object.

-   **[AiVisitTaskRcmdRequestFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed-einstein.md)**: Feed is available for the object.
-   **[AiVisitTaskRcmdRequestHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history-einstein.md)**: History is available for the object.
-   **[AiVisitTaskRcmdRequestOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule-einstein.md)**: Sharing rule is available for the object.
-   **[AiVisitTaskRcmdRequestShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share-einstein.md)**: Sharing is available for the object.

