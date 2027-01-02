---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9491c4691b83ab5f9625dc40cd914d50c70014d2b72760f67568dd5b16c6e651
title: cgcloud__Promotion_Reward_Product__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__promotion-reward-product__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__promotion-reward-product__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ec4b077b30190f1a48ad12504a320e4f3b51f35497c4eff51960ad39b011311
products:
  - Consumer Goods
---

# cgcloud__Promotion_Reward_Product__c

This object stores the details of the product that's assigned to a promotion reward. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Default_Value__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Default value that's to be delivered for this product.

### cgcloud__Included__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Defines whether the product is to be included on pricing calculations in the context of selectable promotions.
-   **Default value**: `true`

### cgcloud__Logistic_Unit__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Unit of measure of the products that belong to a promotion reward.
-   **Possible values**:

    -   `ConsumerUnit`—Consumer Unit
    -   `Layer`
    -   `Pallet`
    -   `SalesUnit`—Sales Unit

### cgcloud__Max_Value__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Maximum value that can be delivered for this product.

### cgcloud__Product_Unique__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Unique identifier of the linked product.

### cgcloud__Product__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Lookup to the product to which the specific configuration applies.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Product__r
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### cgcloud__Promotion_Reward__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Master-Detail to the reward to which the product-specific configuration applies.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Promotion_Reward__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Promotion_Reward__c (Master object)

### cgcloud__Reward_Type__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Formula to show the type of the related reward.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    TEXT(cgcloud__Promotion_Reward__r.cgcloud__Reward_Type__c)
    ```


## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Promotion_Reward_Product__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Promotion_Reward_Product__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Promotion_Reward_Product__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Promotion_Reward_Product__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Promotion_Reward_Product__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

