---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f353ecdc05479cafc2b98e2b0c9f78d15566abcb166b05b258b763a06c240727
title: EngagementChannelWorkType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-scheduler-dev-guide/guides/salesforce-scheduler/objects/sforce-api-objects-engagementchannelworktype.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/sforce-api-objects-engagementchannelworktype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7ed578852045f41e80e6e4c94a52514d6cf8104333c29e39600d55ac91c88e7
products:
  - Scheduler
---

# EngagementChannelWorkType

Represents the relationship between an Engagement Channel Type object and a Work Type object for Salesforce Scheduler. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Salesforce Scheduler must be enabled.

## Fields

### AreAllEngmtChnlSupported

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the work type supports all engagement channels (`true`) or not (`false`).

### EngagementChannelTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the engagement channel type that’s related to the work type indicated in the `WorkTypeId` field. This field is a relationship field.
-   **Relationship Name**: EngagementChannelType
-   **Relationship Type**: Lookup
-   **Refers To**: EngagementChannelType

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
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of this engagement channel-work type relationship.

### WorkTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the work type that’s related to the engagement channel type indicated in the `EngagementChannelTypeId` field. This field is a relationship field.
-   **Relationship Name**: WorkType
-   **Relationship Type**: Lookup
-   **Refers To**: WorkType

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

[EngagementChannelWorkTypeFeed](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_associated_objects_feed.htm): Feed tracking is available for the object.

[EngagementChannelWorkTypeHistory](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_associated_objects_history.htm): History is available for tracked fields of the object.

