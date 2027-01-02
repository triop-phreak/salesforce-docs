---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4fe7161ef06616ece6ce1191cdea02740ae410c55a59f1bcbf43e897989b243
title: cgcloud__RBF_Category__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__rbf-category__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__rbf-category__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62819e21ad2c2e9efa129c5abdadfdd306a59f3c6f4219a4d3d0edf93688979e
products:
  - Consumer Goods
---

# cgcloud__RBF_Category__c

Junction object between Rate Based Funding and Product for driving RBF and Product association. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Product__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Master Detail Relationship for Product from RateBasedFunding_Product Junction Object.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Product__r
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### cgcloud__Rate_based_Funding__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Master Detail Relationship for Rate Based Funding from RateBasedFunding_Product Junction Object.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Rate_based_Funding__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Rate_Based_Funding__c (the master object)

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__RBF_Category__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__RBF_Category__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__RBF_Category__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for tracked fields of the object.
-   **[cgcloud__RBF_Category__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__RBF_Category__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

