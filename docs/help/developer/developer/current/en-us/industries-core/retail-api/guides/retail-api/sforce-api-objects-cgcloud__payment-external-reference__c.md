---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c7e6108ba654ecc06f7a257c0d871d971aebd77b8a8908f22b46b81327bd81ec
title: cgcloud__Payment_External_Reference__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__payment-external-reference__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__payment-external-reference__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 97f1c25d8be074ee609fbb47f16044826c20108366cff871fa4c99d93d8db415
products:
  - Consumer Goods
---

# cgcloud__Payment_External_Reference__c

This object contains the hyperlinks that are related to a payment record. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: Unique identification of the record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the record owner.

    This is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### cgcloud__Payment__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Reference to the Payment.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Payment__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__Payment__c

### cgcloud__URL_Link__c

-   **Type**: url
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Hyperlinks to the Payment documentation.

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Payment_External_Reference__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Payment_External_Reference__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Payment_External_Reference__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Payment_External_Reference__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Payment_External_Reference__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

