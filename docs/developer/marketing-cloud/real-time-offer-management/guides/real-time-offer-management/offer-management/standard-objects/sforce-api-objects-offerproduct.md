---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25e87cef194792c815b3fe730181504de9aff63d8c3a55286d81879e5d60bab6
title: OfferProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/real-time-offer-management/offer-management/standard-objects/sforce-api-objects-offerproduct.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-offerproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41d17e5e2c02834b451876b0f3f5b92dd4d69698e4efafbeede0a27bf592a7f4
products:
  - Marketing
---

# OfferProduct

Represents a junction between an offer and a product that customers must purchase or use to be eligible for the offer. This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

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
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the product.

### OfferId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the offer associated with the product.

    This field is a relationship field.

-   **Relationship Name**: Offer
-   **Relationship Type**: Master-detail
-   **Refers To**: Offer (the master object)

### ProductCatalogId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the product catalog associated with the offer.

    This field is a relationship field.

-   **Relationship Name**: ProductCatalog
-   **Refers To**: ProductCatalog

### ProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the product associated with the offer.

    This field is a relationship field.

-   **Relationship Name**: Product
-   **Refers To**: Product2

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [OfferProductFeed](https://developer.salesforce.com/docs/marketing/associated-objects/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [OfferProductHistory](https://developer.salesforce.com/docs/marketing/associated-objects/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

