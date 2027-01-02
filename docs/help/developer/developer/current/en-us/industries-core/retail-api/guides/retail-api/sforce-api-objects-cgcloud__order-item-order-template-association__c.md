---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb99f78166cb27b2676d7d1b2bb1b515d294b7428e76efbea1e91870aa1773e1
title: cgcloud__Order_Item_Order_Template_Association__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__order-item-order-template-association__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__order-item-order-template-association__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e002a240c9a251a6f32cd240835c3996e8b322fec2965f086e83894461ebbdc0
products:
  - Consumer Goods
---

# cgcloud__Order_Item_Order_Template_Association__c

Holds the association of order item templates with order template.  This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Check_Uniqueness__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the order template and the order item template association is unique.
-   **Default value**: `false`

### cgcloud__Main__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Main order item template.
-   **Default value**: `false`

### cgcloud__Order_Item_Template__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Order item template ID.

    This is a relationship field.

-   **Relationship Name**: `cgcloud__Order_Item_Template__r`
-   **Relationship Type**: Master-detail
-   **Refers To**: `cgcloud__Order_Item_Template__c` (master object)

### cgcloud__Order_Template__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Order template ID.

    This is a relationship field.

-   **Relationship Name**: `cgcloud__Order_Template__r`
-   **Relationship Type**: Master-detail
-   **Refers To**: `cgcloud__Order_Template__c` (detail object)

### cgcloud__Record_Link__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Hyperlink for the Detail page of the record.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    HYPERLINK("/" &Id, $Label.cgcloud__record_link, "_top")
    ```


### cgcloud__Valid_From__c

-   **Type**: date
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The date from which the association is valid.

### cgcloud__Valid_Thru__c

-   **Type**: date
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The date till which the association is valid.

## Associated Objects

### Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[cgcloud__Order_Item_Order_Template_Association__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Order_Item_Order_Template_Association__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Order_Item_Order_Template_Association__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for tracked fields of the object.
-   **[cgcloud__Order_Item_Order_Template_Association__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Order_Item_Order_Template_Association__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

