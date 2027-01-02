---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b456f5f5593b4f5cc793f5d99c81dcd3e86a8774ad42e213b7512b17547bd5f8
title: ManagedCareProgramPrfm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-managedcareprogramprfm.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-managedcareprogramprfm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 846a085af6e7f150a02f49fa38c2700d32bf178682ed45ff05d023ebca500537
products:
  - Net Zero
---

# ManagedCareProgramPrfm

Represents the rating and enrollee retention rate according to the plan type of an average medicare advantage plan. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AverageProgramRating

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The rating of an average medicare advantage plan for a managed care plan type.

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the managed care program.

### DisclsReportingPeriodId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The reporting period for which the managed care plan performance is reported. This field is a relationship field.
-   **Relationship Name**: DisclsReportingPeriod
-   **Relationship Type**: Lookup
-   **Refers To**: DisclsReportingPeriod

### EnrolleeRetentionRate

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The enrollee retention rate of a plan type.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (`LastReferencedDate`) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the managed care program record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### ProgramType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The type of managed care plan.
-   **Possible values**:

    -   `Health Maintenance Organizations (HMOs)`
    -   `Local Preferred Provider Organizations (PPOs)`
    -   `Private Fee-for-Service Plans (PFFS)`
    -   `Regional Preferred Provider Organizations (PPOs)`
    -   `Special Needs Plans (SNPs)`

### SubsidiaryAccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The account that's identified as the supplier account. This field is a relationship field.
-   **Relationship Name**: SubsidiaryAccount
-   **Relationship Type**: Lookup
-   **Refers To**: Account

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [ManagedCareProgramPrfmFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [ManagedCareProgramPrfmHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [ManagedCareProgramPrfmShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

