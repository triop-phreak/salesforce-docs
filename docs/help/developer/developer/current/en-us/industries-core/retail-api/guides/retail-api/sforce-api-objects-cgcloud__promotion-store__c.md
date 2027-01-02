---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a258e0a1fd1d8b645a94e4f84327578bdde7709af26e24fcb5f407ee170ca1f5
title: cgcloud__Promotion_Store__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__promotion-store__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__promotion-store__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9561fd34e9a78fc3b9bd9291029478264aa427285078a55ef069ac951836fa7e
products:
  - Consumer Goods
---

# cgcloud__Promotion_Store__c

This object holds the relation for the customer promotion hierarchy. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Promotion__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to Promotion ID.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Promotion__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Promotion__c (the detail object)

### cgcloud__Store__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to Customer ID.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Store__r
-   **Relationship Type**: Master-detail
-   **Refers To**: Account (the master object)

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Promotion_Store__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Promotion_Store__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Promotion_Store__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Promotion_Store__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Promotion_Store__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

