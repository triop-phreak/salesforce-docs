---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1dfc9eb120dea6e3fa5cbf936456316ca8f9fa02da0b4010d18498be1137006b
title: AdOpportunityTargetValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-adopportunitytargetvalue.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-adopportunitytargetvalue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 393b4cb26ef09dea122846c3a3c199c2562bbdf7a4b58199f6c7fd15217ab283
products:
  - Media
---

# AdOpportunityTargetValue

Represents a junction between an ad opportunity and a target category segment value. This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdOpportunityId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the ad opportunity associated with the ad opportunity target value. This field is a relationship field.
-   **Relationship Name**: AdOpportunity
-   **Refers To**: AdOpportunity

### AdOpportunityLineItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the ad opportunity line item associated with the ad opportunity target value. This field is a relationship field.
-   **Relationship Name**: AdOpportunityLineItem
-   **Refers To**: AdOpportunityLineItem

### IsIncluded

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the ad opportunity line item's targeting criteria includes the target category segment value.
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and LastReferenceDate is not null, the user accessed this record or list view indirectly.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the ad opportunity target value.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the owner of the ad available target segment. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### TargetCategorySegmentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the target category segment associated with the ad opportunity target value. This field is a relationship field.
-   **Relationship Name**: TargetCategorySegment
-   **Refers To**: AdTargetCategorySegment

### TargetCategorySegmentValueId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the target category segment value associated with the ad opportunity target value. This field is a relationship field.
-   **Relationship Name**: TargetCategorySegmentValue
-   **Refers To**: AdTargetSegmentValue

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdOpportunityTargetValueChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

    - : Change events are available for the object.

- [AdOpportunityTargetValueFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [AdOpportunityTargetValueHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [AdOpportunityTargetValueOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [AdOpportunityTargetValueShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

