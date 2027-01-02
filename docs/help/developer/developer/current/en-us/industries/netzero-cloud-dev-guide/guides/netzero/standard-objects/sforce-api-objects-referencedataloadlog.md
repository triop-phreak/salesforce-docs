---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d9fb51afbd2149bb6a4c96d6b767bfa3f52e58ade856f7ce2d7a3891f1481769
title: ReferenceDataLoadLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-referencedataloadlog.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-referencedataloadlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb006fbc38c92babd4b351104c229a253994d3e11e7a3dc68326fb75a20958e0
products:
  - Net Zero
---

# ReferenceDataLoadLog

Represents information about the history of loading reference data for emissions factors. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DatasetExternalIdentifier

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The unique external identifier for the dataset.

### DatasetName

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The name of the dataset.

### DatasetType

-   **Type**: picklist
-   **Properties**: Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: Specifies the type of the dataset.
-   **Default value**: `Edition`
-   **Possible values**:

    -   `Edition`
    -   `Version`

### Description

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The description of the dataset load.

### ErrorMessage

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The error messages generated while loading dataset, if any.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### LoadDateTime

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the dataset was loaded.

### LoadStatus

-   **Type**: picklist
-   **Properties**: Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: Specifies the status of loading the dataset.
-   **Default value**: `Waiting`
-   **Possible values**:

    -   `Completed`
    -   `Error`
    -   `Failed`
    -   `InProgress`—In Progress
    -   `Waiting`

### LoadedById

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The user who loaded the dataset. This field is a relationship field.
-   **Relationship Name**: LoadedBy
-   **Relationship Type**: Lookup
-   **Refers To**: User

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the dataset log record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### Provider

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The organization that's providing this dataset.

### Source

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The source of the dataset.

### TotalLoadedRecordCount

-   **Type**: int
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The total number of records that were updated or inserted.

### TotalSkippedRecordCount

-   **Type**: int
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The total number of records that were skipped.

### TotalTime

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The time duration taken to load the dataset.

### UsageType

-   **Type**: picklist
-   **Properties**: Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The usage of the dataset load log.
-   **Default value**: `NetZeroReferenceData`
-   **Possible values**:

    -   `NetZeroReferenceData`—Net Zero Reference Data

### VersionNameTag

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The name tag of the dataset version.

### VersionNumber

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The version number for the dataset.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [ReferenceDataLoadLogFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [ReferenceDataLoadLogHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [ReferenceDataLoadLogShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

