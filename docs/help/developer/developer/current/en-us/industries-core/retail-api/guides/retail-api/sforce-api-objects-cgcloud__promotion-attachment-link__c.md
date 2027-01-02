---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb10e7635259bc9e7eb48b0b0e3d54c1cd2f14db2f5cf51eeeccd8639ffcd560
title: cgcloud__Promotion_Attachment_Link__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__promotion-attachment-link__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__promotion-attachment-link__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb665894feaf277ce613b5eb280822183c49d5f42ef7058b27cacf11c1587a11
products:
  - Consumer Goods
---

# cgcloud__Promotion_Attachment_Link__c

Relationship between promotion and promotion attachment. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Parent_Promotion_Attachment_Link__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the Parent Promotion Attachment Link record.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Parent_Promotion_Attachment_Link__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__Promotion_Attachment_Link__c

### cgcloud__Promotion_Attachment__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Link to the promotion attachment.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Promotion_Attachment__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__Promotion_Attachment__c

### cgcloud__Promotion__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Link to the promotion.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Promotion__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Promotion__c (the master object)

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Promotion_Attachment_Link__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Promotion_Attachment_Link__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Promotion_Attachment_Link__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Promotion_Attachment_Link__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Promotion_Attachment_Link__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

