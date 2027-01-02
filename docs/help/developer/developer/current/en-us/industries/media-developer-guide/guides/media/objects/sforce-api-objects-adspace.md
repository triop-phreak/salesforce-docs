---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 101237e1ffce60c4673776c1e509dd2bcfcdfd590dbb1ab3d79be65c8bcec715
title: AdSpace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-adspace.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-adspace.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed6a3a9147b55c433bb2559520f1de1933f6fd0082110381438541ffa3e69c47
products:
  - Media
---

# AdSpace

Each row represents information about an ad inventory item, such as related product, media type, media channel, applicable ad space, eligible creative size, and eligible targeting value.  This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdCreativeSizeTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ad creative size type associated with the ad space. This field is a relationship field.
-   **Relationship Name**: AdCreativeSizeType
-   **Refers To**: AdCreativeSizeType

### AdSpaceSpecificationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ad space specification associated with the ad space. This field is a relationship field.
-   **Relationship Name**: AdSpaceSpecification
-   **Refers To**: AdSpaceSpecification

### AdTargetCategoryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ad target category associated with the ad space. This field is a relationship field.
-   **Relationship Name**: AdTargetCategory
-   **Refers To**: AdTargetCategory

### AdTargetSegmentValueId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ad target segment value associated with the ad space. This field is a relationship field.
-   **Relationship Name**: AdTargetSegmentValue
-   **Refers To**: AdTargetSegmentValue

### CurrencyIsoCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Default value**: `USD`
-   **Possible values**:

    -   `ARS`—Argentine Peso
    -   `CNY`—Chinese Yuan
    -   `KRW`—Korean Won
    -   `RUB`—Russian Rouble
    -   `USD`—U.S. Dollar

### IneligibleIndustry

-   **Type**: multipicklist
-   **Properties**: Create, Filter, Nillable, Update
-   **Description**: Specifies the list of industries that the ad space is ineligible for.
-   **Possible values**:

    -   `Agriculture`
    -   `Apparel`
    -   `Banking`
    -   `Biotechnology`
    -   `Chemicals`
    -   `Communications`
    -   `Construction`
    -   `Consulting`
    -   `Education`
    -   `Electronics`
    -   `Energy`
    -   `Engineering`
    -   `Entertainment`
    -   `Environmental`
    -   `Finance`
    -   `Food & Beverage`
    -   `Government`
    -   `Healthcare`
    -   `Hospitality`
    -   `Insurance`
    -   `Machinery`
    -   `Manufacturing`
    -   `Media`
    -   `Not For Profit`
    -   `Other`
    -   `Recreation`
    -   `Retail`
    -   `Shipping`
    -   `Technology`
    -   `Telecommunications`
    -   `Transportation`
    -   `Utilities`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and LastReferenceDate is not null, the user accessed this record or list view indirectly.

### LocationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The location associated with the ad space. This field is a relationship field.
-   **Relationship Name**: Location
-   **Refers To**: Location

### MaximumBookableQuantity

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The maximum quantity of the ad space that can be booked by an advertiser or agency.

### MediaChannelId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The media channel associated with the ad space. This field is a relationship field.
-   **Relationship Name**: MediaChannel
-   **Refers To**: MediaChannel

### MediaContentTitleId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The media content title associated with the ad space. This field is a relationship field.
-   **Relationship Name**: MediaContentTitle
-   **Refers To**: MediaContentTitle

### MediaPrintIssueId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The media print issue associated with the ad space. This field is a relationship field.
-   **Relationship Name**: MediaPrintIssue
-   **Refers To**: MediaPrintIssue

### MediaType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the media type of the ad space.
-   **Possible values**:

    -   `Digital`
    -   `Print`
    -   `Radio`
    -   `TV`

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the ad space.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the owner of the ad space. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### ProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The product associated with the ad space. This field is a relationship field.
-   **Relationship Name**: Product
-   **Refers To**: Product2

### ProgramRunType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the program run type that the ad space is eligible for.
-   **Possible values**:

    -   `Premiere`
    -   `Regular`
    -   `Repeat`

### PublisherDayPart

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the publisher's part of the day that the ad space is for.
-   **Possible values**:

    -   `Non-Prime Time`
    -   `Prime Time`

### SponsorshipType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of sponsorship that the ad space is eligible for.
-   **Possible values**:

    -   `Co Presented By`
    -   `Presented By`
    -   `Sponsored By`
    -   `Standard`

### UnitOfMeasureId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The unit of measure associated with the ad space. This field is a relationship field.
-   **Relationship Name**: UnitOfMeasure
-   **Refers To**: UnitOfMeasure

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdSpaceFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [AdSpaceHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [AdSpaceShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

