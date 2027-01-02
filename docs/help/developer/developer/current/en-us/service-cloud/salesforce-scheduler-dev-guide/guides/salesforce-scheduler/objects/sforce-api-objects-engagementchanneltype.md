---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: caae94cf3c4259566a5afe451c0306ac527dfcbb77bba26b2a5fbccb26a3b3f6
title: EngagementChannelType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-scheduler-dev-guide/guides/salesforce-scheduler/objects/sforce-api-objects-engagementchanneltype.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/sforce-api-objects-engagementchanneltype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5035a2322bf3436a2d0d8b4bd311cf4d57a2b335adc09600a58b5d7e876cc2f1
products:
  - Scheduler
---

# EngagementChannelType

Represents a channel through which a customer can be reached for communication. The Engagement Channel Type object supports only the English language. This object is available in API version 48.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Salesforce Scheduler must be enabled.

## Fields

### ContactPointType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The contact point type of the channel.
-   **Possible values**:

    -   `InPerson`—In Person
    -   `Phone`
    -   `Video`

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the engagement channel type is active (true) or not (false). This field is available in API version 56.0 and later.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced `(LastReferencedDate)` and not viewed.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Required. Name of the communication subscription consent record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the account owner associated with this customer. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### UsageType

-   **Type**: multipicklist
-   **Properties**: Create, Filter, Nillable, Update
-   **Description**: Specifies the usage of the engagement channel type. This field is available in API version 56.0 and later.
-   **Possible values**:

    -   `Salesforce Scheduler`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

[EngagementChannelTypeFeed](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_associated_objects_feed.htm): Feed tracking is available for the object.

[EngagementChannelTypeHistory](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_associated_objects_history.htm): History is available for tracked fields of the object.

[EngagementChannelTypeShare](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_associated_objects_share.htm): Sharing is available for the object.

