---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f9ae6f216a89ba7978f0e55f119abb63529d0fbd9ddb71f7cc22d147f36fa5a7
title: AdOpportunityLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-adopportunitylineitem.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-adopportunitylineitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 697855cda2fd4bd50edd5bd57ebf595ba8b226dc2698d24acb977d6d56fa5547
products:
  - Media
---

# AdOpportunityLineItem

Represents a line item in an advertisement opportunity. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdOpportunityId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the ad opportunity associated with the ad opportunity line item. This field is a relationship field.
-   **Relationship Name**: AdOpportunity
-   **Relationship Type**: Master-detail
-   **Refers To**: AdOpportunity (the master object)

### AdRequestedQuantity

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The number of units of the product requested.

### AdSpaceSpecificationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ad space specification associated with the ad opportunity line item. This field is a relationship field.
-   **Relationship Name**: AdSpaceSpecification
-   **Refers To**: AdSpaceSpecification

### CalendarType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of calendar based on which revenue schedules are generated for the ad opportunity line item. This field is available in API version 65.0 and later.

### CurrencyIsoCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Three-letter ISO 4217 currency code associated with the record. Available only for organizations with the multicurrency feature enabled.
-   **Default value**: `USD`
-   **Possible values**:

    -   `ARS`—Argentine Peso
    -   `CNY`—Chinese Yuan
    -   `KRW`—Korean Won
    -   `RUB`—Russian Rouble
    -   `USD`—U.S. Dollar

### EndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The end date of the ad opportunity line item. This field is available in API version 65.0 and later.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and LastReferenceDate is not null, the user accessed this record or list view indirectly.

### MediaType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the media type of the ad opportunity line item.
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
-   **Description**: The name of the ad opportunity line item.

### OpportunityLineItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. The ID of the opportunity line item associated with the ad opportunity line item. This field is a relationship field.
-   **Relationship Name**: OpportunityLineItem
-   **Refers To**: OpportunityLineItem

### PricingModel

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the pricing model of the ad opportunity line item.

### RevenueDistributionType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the method in which revenue is distributed across the revenue schedules. This field is available in API version 65.0 and later.

### RevenueSchedulePeriodType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the period type of the revenue schedule generated for the ad opportunity line item. This field is available in API version 65.0 and later.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdOpportunityLineItemFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [AdOpportunityLineItemHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

