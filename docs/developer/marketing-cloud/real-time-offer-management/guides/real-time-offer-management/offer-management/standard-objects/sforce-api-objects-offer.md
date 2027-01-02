---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e47ef6e36eb12cc0407b852f46f74ed0990e77027a00caf494af321eda72c84f
title: Offer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/real-time-offer-management/offer-management/standard-objects/sforce-api-objects-offer.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-offer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f30f71099d86faccc5a068a65b3a0436f784d66109e6f87ff0b6223f0a90d7e4
products:
  - Marketing
---

# Offer

Represents a specific, actionable proposition of value, often featuring an incentive or discount designed to prompt the target audience to take a desired immediate action, such as purchase or sign-up. This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CampaignId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the campaign associated with the offer.

    This field is a relationship field.

-   **Relationship Name**: Campaign
-   **Refers To**: Campaign

### CouponCodeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the coupon code associated with the offer.

    This field is a relationship field.

-   **Relationship Name**: CouponCode
-   **Refers To**: Coupon

### Description

-   **Type**: textarea
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The description of the offer

### EndDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The end date and time until which the offer is available for customers to use.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the offer.

### OfferCode

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The unique code of the offer.

### OfferConfiguration

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The JSON-based configuration of the offer.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the owner of this record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### PriorityNumber

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The priority of the current offer compared to the other offers of the related promotion.

### PromotionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the promotion associated with the offer.

    This field is a relationship field.

-   **Relationship Name**: Promotion
-   **Refers To**: Promotion

### RecordTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the record type associated with the offer.

    This field is a relationship field.

-   **Relationship Name**: RecordType
-   **Refers To**: RecordType

### StartDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The start date and time from which the offer is available for customers to use.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The status of the offer.
-   **Possible values**:

    -   `Active`
    -   `Draft`
    -   `InProgress`
    -   `Inactive`
    -   `New`

### UsageType

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Speciies the usage type of the offer.
-   **Default value**: `PromotionalOffer`
-   **Possible values**:

    -   `PromotionalOffer`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [OfferFeed](https://developer.salesforce.com/docs/marketing/associated-objects/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [OfferHistory](https://developer.salesforce.com/docs/marketing/associated-objects/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [OfferOwnerSharingRule](https://developer.salesforce.com/docs/marketing/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

    - : Sharing rules are available for the object.

- [OfferShare](https://developer.salesforce.com/docs/marketing/associated-objects/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

