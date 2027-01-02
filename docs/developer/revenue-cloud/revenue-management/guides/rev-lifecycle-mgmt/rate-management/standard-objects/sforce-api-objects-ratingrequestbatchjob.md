---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd5ade0366ff3c6632e302541c22744cc4eb04835618b6829553081528408fa0
title: RatingRequestBatchJob
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/rate-management/standard-objects/sforce-api-objects-ratingrequestbatchjob.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-ratingrequestbatchjob.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a1d50ccdc7aec49b6017e4a5c437154f5c52daec0b32e6c3e2c5c9dd8cf70f99
products:
  - Revenue Cloud
---

# RatingRequestBatchJob

Represents a junction between the rating request and batch job objects. This object is available in API version 62.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### BatchJobId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: ID of the batch job that triggered the rating request on the aggregated records.

This field is a relationship field.

-   **Relationship Name**: BatchJob
-   **Refers To**: BatchJob

### ErrorCode

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Error code that defines the batch job failure.

Valid values are `BadRequest` or `InternalError`.

### ErrorMessage

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Error message that describes the cause of the batch job failure.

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
-   **Description**: Name of the rating request batch job record.

### RatingRequestId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: ID of the rating request record associated with the batch job.

This field is a relationship field.

-   **Relationship Name**: RatingRequest
-   **Relationship Type**: Master-detail
-   **Refers To**: RatingRequest (the master object)

## Associated Objects

This object has these associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[RatingRequestBatchJobFeed](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-feed.md):** Feed tracking is available for the object.

**[RatingRequestBatchJobHistory](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

