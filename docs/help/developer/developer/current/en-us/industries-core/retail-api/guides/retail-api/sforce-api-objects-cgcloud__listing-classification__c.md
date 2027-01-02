---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 41bb3f2781789230b3e7feccdaad130c80ae47a5c11d8a19aa0e468432673e62
title: cgcloud__Listing_Classification__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__listing-classification__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__listing-classification__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 920f4f5c80cb2dfd53ab4bc00277f816dbaab8bbbacad1af6e99299fdc8c6a74
products:
  - Consumer Goods
---

# cgcloud__Listing_Classification__c

Holds the information about the listing modules and the product category for a customer. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Account__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the account the listing classification is assigned to.

    This is a relationship field.

-   **Relationship Name**: `cgcloud__Account__r`
-   **Relationship Type**: Master-detail
-   **Refers To**: `Account` (master object)

### cgcloud__Listing_Module_Name__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the listing module.

### cgcloud__Product_Category__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Product category to which the product belongs.
-   **Possible values**:

    -   `Beverages`
    -   `Chips`
    -   `Detergent`
    -   `Frozen`
    -   `Hygiene`
    -   `Snacks`

## Associated Objects

### Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[cgcloud__Listing_Classification__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Listing_Classification__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Listing_Classification__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for tracked fields of the object.
-   **[cgcloud__Listing_Classification__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Listing_Classification__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

