---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a96fc8d7ecfb9de48b91c7b035157e5856802053f5e5cdfc49b7199c7928c48
title: RatingRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/rate-management/standard-objects/sforce-api-objects-ratingrequest.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-ratingrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5df33352dcf488413afdc7e666c66a08b6b4f50acf7c8bd9deff075bc7437dda
products:
  - Revenue Cloud
---

# RatingRequest

Represents the common run-time parameters, such as context definition and rating procedure for a set of records in the rateable summary table. This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ContextDefinition

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Context definition that's used for context instance creation, which encapsulates all aggregated records that are stamped for the rating request.

### ContextMapping

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Context mapping that's used for context instance creation, which encapsulates all aggregated records that are stamped for the rating request. If no ID is provided, default context mapping is used.

### DoesExcludeWaterfall

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the waterfall isn't generated for the rating request (`true`) or is generated (`false`). The default value is `false`. Available in API version 64.0 and later.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Timestamp for when the current user last referred to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Timestamp for when the current user last viewed a record related to this record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Auto-generated identifier for the rating request record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the user who created the record.

This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### RatingProcedureName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Procedure name that's used to rate the aggregated records that are stamped for rating request.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Status of the rating request.

Valid values are `Failed`, `Pending`, `RatingComplete`, `RatingInProgress`, or `ReadyForRating`.

## Associated Objects

This object has these associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[RatingRequestFeed](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-feed.md):** Feed tracking is available for the object.

**[RatingRequestHistory](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

**[RatingRequestShare](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-share.md):** Sharing is available for the object.

