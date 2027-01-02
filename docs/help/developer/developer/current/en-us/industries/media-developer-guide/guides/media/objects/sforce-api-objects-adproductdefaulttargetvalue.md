---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66f8da0a34d9468450b9805ab74782044e7ef9fbb0844a1937713f6e934445d8
title: AdProductDefaultTargetValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-adproductdefaulttargetvalue.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-adproductdefaulttargetvalue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b999732f3ca054bd144730db0b06b338d755e77f8e96d1e2e200415dba033e86
products:
  - Media
---

# AdProductDefaultTargetValue

Represents a junction between a product and default target value. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdTargetCategoryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. The ID of the ad target category associated with the ad product default target value. This field is a relationship field.
-   **Relationship Name**: AdTargetCategory
-   **Refers To**: AdTargetCategory

### IsEditable

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Required. Indicates whether an ad product default target value can be edited during runtime.
-   **Default value**: `false`

### IsIncluded

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Required. Indicates whether a default target value is included (true) or not (false).
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### MediaChannelId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the media channel associated with the ad product default target value. This field is a relationship field.
-   **Relationship Name**: MediaChannel
-   **Refers To**: MediaChannel

### MediaType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the media type of the ad product default target value.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the ad product default target value.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the owner of the ad product default target value. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### ProductClassificationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the product classification associated with the ad product default target value. This field is a relationship field.
-   **Relationship Name**: ProductClassification
-   **Refers To**: ProductClassification

### ProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the product associated with the ad product default target value. This field is a relationship field.
-   **Relationship Name**: Product
-   **Refers To**: Product2

### TargetCategorySegmentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. The ID of the target category segment associated with the ad product default target value. This field is a relationship field.
-   **Relationship Name**: TargetCategorySegment
-   **Refers To**: AdTargetCategorySegment

### TargetCategorySegmentValueId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. The ID of the target category segment value associated with the ad product default target value. This field is a relationship field.
-   **Relationship Name**: TargetCategorySegmentValue
-   **Refers To**: AdTargetSegmentValue

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdProductDefaultTargetValueFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [AdProductDefaultTargetValueHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [AdProductDefaultTargetValueShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

