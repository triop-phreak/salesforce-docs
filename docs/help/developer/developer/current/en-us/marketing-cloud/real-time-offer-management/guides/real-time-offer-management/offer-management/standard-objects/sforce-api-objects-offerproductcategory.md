---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d8b18eecd165439627c99adb794b6a838f57695044369e966dca3188c42781b0
title: OfferProductCategory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/real-time-offer-management/offer-management/standard-objects/sforce-api-objects-offerproductcategory.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-offerproductcategory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6091c9607c4629b9aa6844f6ecedcb5da5e868608d111cacddfbb9202d60aa9b
products:
  - Marketing
---

# OfferProductCategory

Represents a junction between an offer and a product category that consists of the products that customers must purchase or use to be eligible for the offer. This object is available in API version 66.0 and later.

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
-   **Description**: The name of the product category.

### OfferId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the offer associated with the product category.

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

### ProductCategoryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the product category associated with the offer.

    This field is a relationship field.

-   **Relationship Name**: ProductCategory
-   **Refers To**: ProductCategory

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [OfferProductCategoryHistory](https://developer.salesforce.com/docs/marketing/associated-objects/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

