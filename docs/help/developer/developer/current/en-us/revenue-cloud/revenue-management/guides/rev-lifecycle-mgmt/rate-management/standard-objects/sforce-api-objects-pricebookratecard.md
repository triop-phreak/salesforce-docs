---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e0fdd4c34389ed37a871efc11d01ce36f8cc392a807e9cba0a02ee38e2a896f
title: PriceBookRateCard
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/rate-management/standard-objects/sforce-api-objects-pricebookratecard.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-pricebookratecard.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 77ed30259fe3635f8a13087a5f0126d9203c5a621cc80cca71ab951da4956341
products:
  - Revenue Cloud
---

# PriceBookRateCard

Represents a junction between price book and rate card objects. This object is available in API version 62.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Timestamp for when the current user last referred to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Timestamp for when the current user last viewed a record related to this record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Auto-generated identifier for the price book rate card record.

### PriceBookId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Price book ID that's associated with the rate cards IDs. For Quote, Order, and Contracts, the price book IDs identify the associated rate cards.

This field is a relationship field.

-   **Relationship Name**: PriceBook
-   **Relationship Type**: Master-detail
-   **Refers To**: Pricebook2 (the master object)

### RateCardId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Rate card ID that's associated with the price book.

This field is a relationship field.

-   **Relationship Name**: RateCard
-   **Relationship Type**: Master-detail
-   **Refers To**: RateCard (the detail object)

### RateCardType

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Sort
-   **Description**: Type of rate card associated with the price book.

Valid values are `Attribute`, `Base`, or `Tier`.

## Associated Objects

This object has these associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[PriceBookRateCardFeed](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-feed.md):** Feed tracking is available for the object.

**[PriceBookRateCardHistory](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

