---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e77f848f9db9407637ed0f493fafba8c6e2ba20b7809ee74527311290a65803
title: cgcloud__CP_Pricing_Condition_Scale_Stage__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__cp-pricing-condition-scale-stage__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__cp-pricing-condition-scale-stage__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9bcd4075599e7d63ff47a8c17ec1df167a94732727778d0351e85bb3ea58828d
products:
  - Consumer Goods
---

# cgcloud__CP_Pricing_Condition_Scale_Stage__c

Staging table for condition scales that complex pricing uses. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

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

### cgcloud__Logistic_Unit__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Logistic Unit of the free item.
-   **Possible values**:

    -   `ConsumerUnit`—Consumer Unit
    -   `Layer`
    -   `Pallet`
    -   `SalesUnit`—Sales Unit

### cgcloud__Position__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Position number that the ERP provides.

### cgcloud__Pricing_Condition_Stage__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to Pricing Condition Stage.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Pricing_Condition_Stage__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__CP_Pricing_Condition_Stage__c

### cgcloud__Product__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to Product.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Product__r
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### cgcloud__Rate__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Condition value of the scale range.

### cgcloud__Scale_Value__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Defines the levels of the scale condition.

### cgcloud__Status__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: State of the pricing condition scale stage.
-   **Possible values**:

    -   `d`
    -   `n`
    -   `u`

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__CP_Pricing_Condition_Scale_Stage__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__CP_Pricing_Condition_Scale_Stage__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__CP_Pricing_Condition_Scale_Stage__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__CP_Pricing_Condition_Scale_Stage__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__CP_Pricing_Condition_Scale_Stage__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

