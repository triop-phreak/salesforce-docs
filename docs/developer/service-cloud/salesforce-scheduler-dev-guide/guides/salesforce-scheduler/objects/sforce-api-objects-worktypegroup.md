---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 41d217b3a62e87ba9141432311b2816891b91eef78371fca7c80600e2b71960a
title: WorkTypeGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-scheduler-dev-guide/guides/salesforce-scheduler/objects/sforce-api-objects-worktypegroup.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/sforce-api-objects-worktypegroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bdbf03152c7c1b23e4d977ac37f3ae07e020b3b9cb11088358f68ac96b096fc9
products:
  - Scheduler
---

# WorkTypeGroup

Represents a grouping of work types used to categorize types of appointments available in Salesforce Scheduler. This object is available in API version 45.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, search(), undelete(), `update()`, `upsert()`

## Special Access Rules

Salesforce Scheduler must be enabled.

## Fields

### AdditionalInformation

-   **Type**: multipicklist
-   **Properties**: Create, Filter, Nillable, Update
-   **Description**: Additional information about the types of appointments this work type group represents.

### Description

-   **Type**: textarea
-   **Properties**: Nillable
-   **Description**: A description of this work type group.

### GroupType

-   **Type**: picklist
-   **Properties**: Create, Group, Restricted picklist, Sort
-   **Description**: The category of this work type group.
-   **Possible values**:

    -   `Default`—A non-capacity group of work types used in Salesforce Scheduler.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether this work type group can be used for appointment scheduling.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time that the current user last viewed a record related to this object.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this object.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of this work type group.

### OwnerId

-   **Type**: reference
-   **Properties**: Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who created this record. This is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

## Associated Objects

This object has the following associated objects. Unless noted, they’re available in the same API version as this object.

[WorkTypeGroupFeed](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_associated_objects_feed.htm): Feed tracking is available for the object.

[WorkTypeGroupHistory](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_associated_objects_history.htm): History is available for tracked fields of the object.

[WorkTypeGroupOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_associated_objects_ownersharingrule.htm): Sharing rules are available for the object.

[WorkTypeGroupShare](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_associated_objects_share.htm): Sharing is available for the object.

