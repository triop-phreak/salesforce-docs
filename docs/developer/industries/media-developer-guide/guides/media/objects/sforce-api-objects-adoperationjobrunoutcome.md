---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b356e56ba60b4d5056e206129b363c7818375342a417a8edbdfa8a1b410e982
title: AdOperationJobRunOutcome
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-adoperationjobrunoutcome.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-adoperationjobrunoutcome.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: beb9811a69171f173ecde7c7d08e9ae326a918b4d7f4bbc832e907e46d60eddb
products:
  - Media
---

# AdOperationJobRunOutcome

Represents the log details of an ad operation job run, such as its type, status, and the associated records. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdOpJobRunOutcomeNumber

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The unique number of the ad operation job run outcome.

### AdOperationJobRunId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the ad operation job run record associated with the ad operation job run outcome. This field is a relationship field.
-   **Relationship Name**: AdOperationJobRun
-   **Relationship Type**: Master-detail
-   **Refers To**: AdOperationJobRun (the master object)

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and LastReferenceDate is not null, the user accessed this record or list view indirectly.

### Log

-   **Type**: textarea
-   **Properties**: Create, Update
-   **Description**: The system-generated log for the line item.

### LogType

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The type of the log for the line item in the ad operation job run outcome.
-   **Default value**: `Warning`
-   **Possible values**:

    -   `Error`
    -   `Warning`

### ReferenceRecordId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the reference record associated with the ad operation job run outcome. This field is a relationship field.
-   **Relationship Name**: ReferenceRecord
-   **Refers To**: AdQuoteLine

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The status of the ad operation job run outcome.
-   **Default value**: `PartiallySuccessful`
-   **Possible values**:

    -   `PartiallySuccessful`—Partially Successful
    -   `Successful`
    -   `Unsuccessful`

## Usage

Reserved for future usage information.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdOperationJobRunOutcomeFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [AdOperationJobRunOutcomeHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

