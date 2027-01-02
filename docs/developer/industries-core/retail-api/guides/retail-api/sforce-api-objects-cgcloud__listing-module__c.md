---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8304da9e2beb87889853369b477a82ff55772093bedc2e3926a83249ada883d4
title: cgcloud__Listing_Module__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__listing-module__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__listing-module__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15d9632e39673e1b9646069ad6fc7ec5d5acfa785ee43adcc659c857d1e44d2e
products:
  - Consumer Goods
---

# cgcloud__Listing_Module__c

This object stores information about listing modules for a product assortment. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: Unique identification of the record.

### cgcloud__Product_Assortment__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: References to the product assortment to which the module is assigned.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Product_Assortment__r
-   **Relationship Type**: Master-detail
-   **Refers To**: Assortment (the master object)

### cgcloud__Sort__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Order of the module in the assortment.

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Listing_Module__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Listing_Module__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Listing_Module__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Listing_Module__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Listing_Module__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

