---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21bbb488ca216304ed7aba6796d847e7ea679e0713a25950fe5b04d03b8e9e46
title: MediaChannel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-mediachannel.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-mediachannel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0ee9c901a19017b41626b43d6506cb5048a87ac41b5d8edef79588ce3d535fa
products:
  - Media
---

# MediaChannel

Represents a media property where advertisements are served. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AffiliatedNetwork

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the network to which this channel belongs.
-   **Possible values**:

    -   `Disney Entertainment`
    -   `Sony`
    -   `Viacom18`
    -   `Warner Bros`
    -   `ZEEL`

### AvailableLanguages

-   **Type**: multipicklist
-   **Properties**: Create, Filter, Nillable, Restricted picklist, Update
-   **Description**: Captures the language of the media contents hosted on the Media Channel.
-   **Possible values**:

    -   `English`
    -   `Hindi`
    -   `German`
    -   `Spanish`
    -   `French`

### Circulation

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Number of copies of a publication distributed during a specified time period.

### CoreAudience

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A specific group of consumers, most likely to sample the product or service.

### EndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The end date of the media channel.

### GeographicalCoverage

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the geographic coverage of the media channel.
-   **Possible values**:

    -   `Metro`
    -   `Regional`

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the media channel is active.
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate`is not null, the user accessed this record or list view indirectly.

### MediaType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Indicates the media type.
-   **Possible values**:

    -   `Digital`
    -   `Other`
    -   `Outdoor`
    -   `Print`
    -   `Radio`
    -   `TV`

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the media channel.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the owner of the media channel. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### PeriodicalType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of periodical.
-   **Possible values**:

    -   `Advertorial`
    -   `Magazine`
    -   `NewsPaper`

### PricingCategory

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Categorizes the Media Channel as Premium or Standard from an advertising pricing perspective. 'Premium' is an evaluation based on traffic, Nielsen ratings or Comscore rank.
-   **Possible values**:

    -   `Premium`
    -   `Standard`

### PublicationFrequency

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Captures the frequency of the Media Channel publication
-   **Possible values**:

    -   `Daily`
    -   `Monthly`
    -   `Other`
    -   `Quarterly`
    -   `Weekly`

### PublisherId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Captures the Publisher field of the Media Channel record. This is a relationship field.
-   **Relationship Name**: PublisherId__r
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### PublisherPrimaryContactId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Captures the primary contact details of the publisher. This is a relationship field.
-   **Relationship Name**: PublisherPrimaryContactId__r
-   **Relationship Type**: Lookup
-   **Refers To**: Contact

### Reach

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total number of unique people or households exposed, at least once, to a medium in a given period.

### StartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The start date of the media channel.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [MediaChannelFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [MediaChannelHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [MediaChannelShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

