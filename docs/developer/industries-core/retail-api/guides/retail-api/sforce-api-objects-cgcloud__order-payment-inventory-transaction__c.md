---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: addb9097688b8536fa5aee44afeccc2d1f3fdd672bedcad92f6280321c9f9a1b
title: cgcloud__Order_Payment_Inventory_Transaction__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__order-payment-inventory-transaction__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__order-payment-inventory-transaction__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 863a22849be04b5e0049336930cd00a30f4385ad8532d916d1c18bc003308eba
products:
  - Consumer Goods
---

# cgcloud__Order_Payment_Inventory_Transaction__c

Holds the association details for the order payment template, the inventory template, and the inventory transaction template. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Active__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Active flag.
-   **Default value**: `false`

### cgcloud__Inventory_Control_Template__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the Inventory control template.

    This is a relationship field.

-   **Relationship Name**: `cgcloud__Inventory_Control_Template__r`
-   **Relationship Type**: Lookup
-   **Refers To**: `cgcloud__Inventory_Control_Template__c`

### cgcloud__Inventory_Transaction_Template__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the inventory transaction template.

    This is a relationship field.

-   **Relationship Name**: `cgcloud__Inventory_Transaction_Template__r`
-   **Relationship Type**: Lookup
-   **Refers To**: `cgcloud__Inventory_Transaction_Template__c`

### cgcloud__Order_Payment_Template__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the order payment template.

    This is a relationship field.

-   **Relationship Name**: `cgcloud__Order_Payment_Template__r`
-   **Relationship Type**: Master-detail
-   **Refers To**: `cgcloud__Order_Payment_Template__c` (master object)

### cgcloud__Record_Link__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Link to the detail page of the order inventory transaction record.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    HYPERLINK("/" &Id, $Label.cgcloud__record_link, "_top")
    ```


## Associated Objects

### Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[cgcloud__Order_Payment_Inventory_Transaction__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Order_Payment_Inventory_Transaction__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Order_Payment_Inventory_Transaction__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for tracked fields of the object.
-   **[cgcloud__Order_Payment_Inventory_Transaction__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Order_Payment_Inventory_Transaction__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

