---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a04fe1ae894478d89ee798e2425f10bf85583d9bf86517c4f772dd5c2836b7f1
title: AdQuote
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-adquote.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-adquote.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7bfd0433a07bb65c9b69c489515506439a4014738c439221be48a2ead7e5fe84
products:
  - Media
---

# AdQuote

Represents the details of a quote for an advertisement campaign. This object is available in API version 51.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Budget

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The budget of the ad quote.

### EndDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The end date and time of the ad quote.

### ImpliedTotalAmount

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The sum of the implied total of all media plan placements that are associated with the ad quote.. This is a calculated field.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### LinearTvCalendarType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of linear TV calendar.

### LinearTvDealType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of linear TV deal.

### LinearTvSellType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of linear TV sell.

### MediaType

-   **Type**: multipicklist
-   **Properties**: Create, Filter, Nillable, Restricted picklist, Update
-   **Description**: Specifies the media type of the ad quote.
-   **Possible values**:

    -   `Digital`

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the ad quote.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the woner of the ad quote. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### ParentAdQuoteId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of partner ad quote that the ad quote is a part of. This field is a relationship field.
-   **Relationship Name**: ParentAdQuote
-   **Refers To**: AdQuote

### PrintPlanType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of print plan.

### PriorAdQuoteId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the ad quote that is sequenced prior to the ad quote in the parent ad quote's hierarchy. This field is a relationship field.
-   **Relationship Name**: PriorAdQuote
-   **Refers To**: AdQuote

### QuoteId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies a quote, which is a record showing proposed prices for products and services. This is a relationship field.
-   **Relationship Name**: Quote
-   **Relationship Type**: Lookup
-   **Refers To**: Quote

### RadioCalendarType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of radio calendar.

### RadioPlanType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of radio plan.

### RequestedSplitsInterval

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The interval at which the requested splits for units are displayed, whether weekly or daily.

### StartDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The start date and time of the ad quote.

### TotalAdTime

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total ad time for the media placement. This is a calculated field.

### TotalBonusAdTime

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total bonus ad time for the media placement. This is a calculated field.

### TotalCostPerRatingPoint

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total cost rer rating point for the media placement. This is a calculated field.

### TotalGrossRatingPoint

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total gross rating point for the media placement. This is a calculated field.

### TotalPaidAdTime

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total paid ad time for the media placement. This is a calculated field.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdQuoteFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [AdQuoteHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [AdQuoteShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

