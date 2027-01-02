---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a9d7d1d95c0a3f7008b266511e238c8529e2eb170912c5033f739a3ab403888
title: EstmtEnergyUseJobRun
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-estmtenergyusejobrun.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-estmtenergyusejobrun.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d3d45d9a12deeedac1d724667ec9baf73265b1b3ba1371627db85d87f0276ef
products:
  - Net Zero
---

# EstmtEnergyUseJobRun

Represents an instance of running the criteria applied to generate the estimated energy use records. This object is available in API version 67.0 and later.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`

## Fields

### EstmtEnergyUseCriteriaId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The estimated energy use criteria related to this estimated energy use criteria run instance record. This field is a relationship field.
-   **Relationship Name**: EstmtEnergyUseCriteria
-   **Refers To**: EstmtEnergyUseCriteria

### FailedRecords

-   **Type**: int
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Number of records that were failed to create in the run

### FromDate

-   **Type**: date
-   **Properties**: Filter, Group, Sort
-   **Description**: The start date of the missing data.

### JobId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The job ID used to monitor and view details of the data records created. This field is a relationship field.
-   **Relationship Name**: Job
-   **Refers To**: BatchJob

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record. If this value is null, the user might have only accessed this record or list view (LastReferencedDate) but not viewed it.

### Name

-   **Type**: string
-   **Properties**: Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the record.

### OwnerId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### SuccessRecords

-   **Type**: int
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Number of records that are created successfully in the run

### ToDate

-   **Type**: date
-   **Properties**: Filter, Group, Sort
-   **Description**: The end date of the missing data.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [EstmtEnergyUseJobRunChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

    - : Change events are available for the object.



- [EstmtEnergyUseJobRunHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [EstmtEnergyUseJobRunOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [EstmtEnergyUseJobRunShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

