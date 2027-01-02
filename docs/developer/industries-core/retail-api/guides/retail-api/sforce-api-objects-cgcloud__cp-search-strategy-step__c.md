---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8bc359aa20e2113e5ac5a03f5e07bf1f20b9e8ac1d837b9d25683def03ceedf2
title: cgcloud__CP_Search_Strategy_Step__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__cp-search-strategy-step__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__cp-search-strategy-step__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: faad7daed8a96b3f490cea21c50f343210e5ed4d8380b63af766b3f6791216c6
products:
  - Consumer Goods
---

# cgcloud__CP_Search_Strategy_Step__c

This object stores the details of the relationship between search strategy and key type, which is used to search for complex pricing strategy steps. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Account_Hierarchy_Search__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies if and how the customer hierarchy is to be considered for condition finding.
-   **Possible values**:

    -   `Complete`
    -   `CustLevel1`—Customer Level 1
    -   `CustLevel2`—Customer Level 2
    -   `CustLevel3`—Customer Level 3
    -   `CustLevel4`—Customer Level 4
    -   `CustLevel5`—Customer Level 5
    -   `CustLevel6`—Customer Level 6
    -   `CustLevel7`—Customer Level 7
    -   `No`

### cgcloud__Consider_Account_Hierarchy__c

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Specifies if condition will be searched only in the trade org hierarchy of the orderer.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Key_Type__r.cgcloud__Consider_Account_Hierarchy__c
    ```


### cgcloud__Consider_Account__c

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Specifies if business partner will be used as key for condition finding.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Key_Type__r.cgcloud__Consider_Account__c
    ```


### cgcloud__Consider_Product_Hierarchy__c

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Specifies if condition will be searched only in the product hierarchy.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Key_Type__r.cgcloud__Consider_Product_Hierarchy__c
    ```


### cgcloud__Constraint_User_Exit_Id__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Unique identifier for a user exit that represents a constraint for the search strategy step in question: Step will be skipped if user exit confirms the fulfilled constraint.

### cgcloud__Customer_Role__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the role of the customer that's relevant for condition finding.
-   **Possible values**:

    -   `BillTo`—Bill To
    -   `DeliveryRecipient`—Delivery Recipient
    -   `Orderer`
    -   `Payer`

### cgcloud__Exclusive__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Specifies whether condition search stops after having found a condition.
-   **Default value**: `false`

### cgcloud__Key_Type_Description__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Description of the reference Key Type.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Key_Type__r.cgcloud__Description__c
    ```


### cgcloud__Key_Type__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the key type.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Key_Type__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__CP_Key_Type__c

### cgcloud__Product_Hierarchy_Only__c

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Specifies if condition will be searched only in the product hierarchy.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Key_Type__r.cgcloud__Product_Hierarchy_Only__c
    ```


### cgcloud__Product_Hierarchy_Search__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies if and how the product hierarchy is to be considered for condition finding.
-   **Possible values**:

    -   `Complete`
    -   `No`
    -   `ProdLevel1`—Product Level 1
    -   `ProdLevel2`—Product Level 2
    -   `ProdLevel3`—Product Level 3
    -   `ProdLevel4`—Product Level 4
    -   `ProdLevel5`—Product Level 5

### cgcloud__Record_Link__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Link to the detail page of the search strategy step record.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    HYPERLINK("/" &Id, $Label.cgcloud__record_link, "_top")
    ```


### cgcloud__Search_Strategy__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the search strategy.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Search_Strategy__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__CP_Search_Strategy__c (Master object)

### cgcloud__Sort__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Position of the search strategy step in the search strategy.

## Associated Objects

### Associated Objects

This object has these following associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__CP_Search_Strategy_Step__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__CP_Search_Strategy_Step__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__CP_Search_Strategy_Step__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__CP_Search_Strategy_Step__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__CP_Search_Strategy_Step__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

