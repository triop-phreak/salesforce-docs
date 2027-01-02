---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a1f7f35c35e4b94a9703860866fe074f8f5e8971cbfc5b3c0408080775d2fd8
title: cgcloud__CP_Pricing_Condition_Stage__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__cp-pricing-condition-stage__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__cp-pricing-condition-stage__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: beadcabee46eae0d07ef1aae7d04729260856a97cd07fcef7ed3e8c411d9be1e
products:
  - Consumer Goods
---

# cgcloud__CP_Pricing_Condition_Stage__c

Staging table for conditions that complex pricing uses. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of this record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the record owner.

    This is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### cgcloud__Account_Set__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to Customer Set.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Account_Set__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__Account_Set__c

### cgcloud__Account__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to Account.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Account__r
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### cgcloud__Currency__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Currency of agreement.
-   **Possible values**:

    -   `CAD`—Canadian Dollar
    -   `CHF`—Swiss Franc
    -   `EUR`—Euro
    -   `GBP`—Pound Sterling
    -   `JPY`—Yen
    -   `NOK`—Norwegian Krone
    -   `RUB`—Russian Currency
    -   `USD`—US Dollar

### cgcloud__Denominator__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Defines a denominator for the condition.

### cgcloud__External_Id__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: SAP or ERP Condition record number.

### cgcloud__Key_10__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Key of the used Key Type.

### cgcloud__Key_1__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Key of the used Key Type.

### cgcloud__Key_2__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Key of the used Key Type.

### cgcloud__Key_3__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Key of the used Key Type.

### cgcloud__Key_4__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Key of the used Key Type.

### cgcloud__Key_5__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Key of the used Key Type.

### cgcloud__Key_6__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Key of the used Key Type.

### cgcloud__Key_7__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Key of the used Key Type.

### cgcloud__Key_8__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Key of the used Key Type.

### cgcloud__Key_9__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Key of the used Key Type.

### cgcloud__Key_Type__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to Key Type.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Key_Type__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__CP_Key_Type__c

### cgcloud__Keys_Hash_Code__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: Hash code of all columns that can be used to build the merge key in the target table.

### cgcloud__Logistic_Unit__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Condition unit.
-   **Possible values**:

    -   `ConsumerUnit`—Consumer Unit
    -   `Layer`
    -   `Pallet`
    -   `SalesUnit`—Sales Unit

### cgcloud__Pricing_Condition_Template__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to Pricing Condition Template.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Pricing_Condition_Template__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__CP_Pricing_Condition_Template__c

### cgcloud__Product__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to Product.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Product__r
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### cgcloud__Promotion__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to Promotion.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Promotion__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__Promotion__c

### cgcloud__Reward__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to Reward.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Reward__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__Promotion_Reward__c

### cgcloud__Sales_Org__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Describes the sales organization to which the key condition belongs.
-   **Possible values**:

    -   `0000`
    -   `0001`
    -   `0002`
    -   `0003`

### cgcloud__Sort__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Controls the sequence of complex pricing conditions.

### cgcloud__Status__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: State of the pricing condition stage.
-   **Possible values**:

    -   `d`
    -   `n`
    -   `u`

### cgcloud__Threshold_Unit__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Unit for which thresholds (scales) are defined.
-   **Possible values**:

    -   `ConsumerUnit`—Consumer Unit
    -   `Layer`
    -   `Pallet`
    -   `SalesUnit`—Sales Unit

### cgcloud__Valid_From__c

-   **Type**: date
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: Date from which the entry is valid.

### cgcloud__Valid_Thru__c

-   **Type**: date
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: Date until which the entry is valid.

### cgcloud__Value__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Condition value (amount or percentage).

## Associated Objects

### Associated Objects

This object has these following associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__CP_Pricing_Condition_Stage__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__CP_Pricing_Condition_Stage__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__CP_Pricing_Condition_Stage__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__CP_Pricing_Condition_Stage__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__CP_Pricing_Condition_Stage__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

