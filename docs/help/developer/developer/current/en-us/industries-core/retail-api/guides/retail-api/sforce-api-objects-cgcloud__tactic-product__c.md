---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 55d22ea19cc2e6d0b33283000292516f86e3597e710ef7ebd095868954594e22
title: cgcloud__Tactic_Product__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__tactic-product__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__tactic-product__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 680916180dc1b71632464451cc5c86da25308698e3038eaaa856cab7cb44b38e
products:
  - Consumer Goods
---

# cgcloud__Tactic_Product__c

Junction object between Tactic and Product. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique name of the tactic product.

### cgcloud__Classification__c

-   **Type**: multipicklist
-   **Properties**: Create, Filter, Nillable, Restricted picklist, Update
-   **Description**: Classification of products.
-   **Possible values**:

    -   `C1`
    -   `C2`
    -   `C3`
    -   `C4`
    -   `C5`

### cgcloud__Currency__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Currency of the tactic product.
-   **Possible values**:

    -   `CAD`
    -   `CHF`
    -   `EUR`
    -   `GBP`
    -   `JPY`
    -   `NOK`
    -   `RUB`
    -   `USD`

### cgcloud__Default_Value__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Defines the default quantity that can be given to the product in a free item promotion reward context.

### cgcloud__Group_Id__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Defines the order of display of the group.

### cgcloud__Group_Name__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Product register grouping drives the way that the products are shown in the order.

### cgcloud__Group_Sort__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Sort order for the products within a register.

### cgcloud__Included__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Included in the tactic.
-   **Default value**: `true`

### cgcloud__Is_Transferred__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Identifies if the tactic product is transferred.
-   **Default value**: `false`

### cgcloud__Lift_Pct__c

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Incremental lift factor.

### cgcloud__Max_Value__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Defines the maximum quantity that's given to the product in a free item promotion reward context.

### cgcloud__Pct_of_Stores__c

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Percentage of stores of the account that participate in the tactic.

### cgcloud__Planned_Costs__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Planned cost.

### cgcloud__Product_Description_1__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Associated product description.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Product__r.cgcloud__Description_1__c
    ```


### cgcloud__Product_Name__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Associated product name.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Product__r.Name
    ```


### cgcloud__Product__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the product.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Product__r
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### cgcloud__Promoted_Price__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Consumer price.

### cgcloud__Quantity__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Quantity of the product.

### cgcloud__Record_Link__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Link to the detail page of the Tactic Product related list record.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    HYPERLINK("/" &Id, $Label.cgcloud__record_link, "_top")
    ```


### cgcloud__Sales_Org__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Reference to the sales org of the product.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Product__r.cgcloud__Sales_Org__c
    ```


### cgcloud__TacticIdProductId__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Unique field that validates the product added to the tactic.

### cgcloud__Tactic__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the tactic.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Tactic__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Tactic__c (Master object)

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Tactic_Product__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Tactic_Product__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Tactic_Product__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Tactic_Product__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Tactic_Product__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

