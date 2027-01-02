---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f52a59ff3c4f84b37f1842c0b847a7d5ee341a6b0e58bc5b7d4dc53060c6ca4
title: cgcloud__Condition_Search_Rule__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__condition-search-rule__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__condition-search-rule__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aeb5daffc4642a07edc2021afaae2941c04010efa4d3440ecedac53baf3a02d8
products:
  - Consumer Goods
---

# cgcloud__Condition_Search_Rule__c

Holds the attributes of Condition Search Rule. This object is available in API version 55.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Account_Dimension__c

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Defines the account hierarchical node to start condition search from.
-   **Default value**: `Exact`
-   **Possible values**:

    -   `Bottom_Up`
    -   `Exact`
    -   `Not_Relevant`

### cgcloud__Condition_Anchor__c

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The source table from which the conditions need to be searched from.
-   **Default value**: `Account_Product`
-   **Possible values**:

    -   `Account`
    -   `Account_Product`
    -   `Product`

### cgcloud__Condition_Search_Group__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the Condition Search Group object.

    This field is a relationship field.

-   **Relationship Name**: cgcloud__Condition_Search_Group__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Condition_Search_Group__c (the master object)

### cgcloud__Description_Language_1__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Holds the description of language 1.

### cgcloud__Description_Language_2__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Holds the description of language 2.

### cgcloud__Description_Language_3__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Holds the description of language 3.

### cgcloud__Description_Language_4__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Holds the description of language 4.

### cgcloud__Description__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Description based on the user specific language.

    This field is a calculated field.

-   **Formula**:

    
    ```nolang
    CASE($User.cgcloud__Language_Postfix__c,
    "Language1", cgcloud__Description_Language_1__c,
    "Language2", BLANKVALUE(cgcloud__Description_Language_2__c,cgcloud__Description_Language_1__c),
    "Language3", BLANKVALUE(cgcloud__Description_Language_3__c,cgcloud__Description_Language_1__c),
    "Language4", BLANKVALUE(cgcloud__Description_Language_4__c,cgcloud__Description_Language_1__c),
    cgcloud__Description_Language_1__c)
    
    ```


### cgcloud__Dimension_Priority__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Defines the search order of the different dimensions.
-   **Possible values**:

    -   `Account_Product`
    -   `Product_Account`

### cgcloud__Measure_Code__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Holds the code for the condition type of the conditions records to be retrieved.

### cgcloud__Product_Dimension__c

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Defines the product hierarchical node to start condition search from.
-   **Default value**: `Exact`
-   **Possible values**:

    -   `Bottom_Up`
    -   `Exact`
    -   `Not_Relevant`

### cgcloud__Search_Type__c

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Defines the strategy to be used for search conditions across product and account hierarchies.
-   **Default value**: `First_Hit`
-   **Possible values**:

    -   `Collection`
    -   `First_Hit`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[cgcloud__Condition_Search_Rule__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Condition_Search_Rule__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Condition_Search_Rule__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for tracked fields of the object.
-   **[cgcloud__Condition_Search_Rule__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Condition_Search_Rule__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

