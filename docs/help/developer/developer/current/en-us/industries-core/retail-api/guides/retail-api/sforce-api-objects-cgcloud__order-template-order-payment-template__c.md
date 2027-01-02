---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4746e75770bd2275d35828e44fd882676d0dd574aa3d25edf1c830b208163f1
title: cgcloud__Order_Template_Order_Payment_Template__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__order-template-order-payment-template__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__order-template-order-payment-template__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27ff0f3f2ba3729d9bb2127871bed34900889af6b66d8e1dd5cda5fe9e94f823
products:
  - Consumer Goods
---

# cgcloud__Order_Template_Order_Payment_Template__c

Holds the association details for the order template and the order payment template. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Order_Payment_Template__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the order payment template.

    This is a relationship field.

-   **Relationship Name**: `cgcloud__Order_Payment_Template__r`
-   **Relationship Type**: Master-detail
-   **Refers To**: `cgcloud__Order_Payment_Template__c` (detail object)

### cgcloud__Order_Template__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the order template.

    This is a relationship field.

-   **Relationship Name**: `cgcloud__Order_Template__r`
-   **Relationship Type**: Master-detail
-   **Refers To**: `cgcloud__Order_Template__c` (master object)

### cgcloud__Record_Link__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Hyperlink to the detail page of the record.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    HYPERLINK("/" &Id, $Label.cgcloud__record_link, "_top")
    ```


## Associated Objects

### Associated Objects

The object has these associated objects. The associated object's API version is the same as the API version of the object unless specified otherwise:

-   **[cgcloud__Order_Template_Order_Payment_Template__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Order_Template_Order_Payment_Template__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Order_Template_Order_Payment_Template__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for tracked fields of the object.
-   **[cgcloud__Order_Template_Order_Payment_Template__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Order_Template_Order_Payment_Template__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

