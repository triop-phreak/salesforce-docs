---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c33614917dd5cc54823caf99ceef35218a8332cfc34cbe51d7dcdbb54082a2eb
title: cgcloud__RBF_Product_Manual_Input__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__rbf-product-manual-input__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__rbf-product-manual-input__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 979e7b3cd183bc152f1d455752a2cc54e1587ad017a05e6efc53dc5abaad30c3
products:
  - Consumer Goods
---

# cgcloud__RBF_Product_Manual_Input__c

This object represents the junction between Rate-based Funding and Product. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Edit_Time__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: Sequences a user's manual edits to the grid data.

### cgcloud__External_Id__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: Federated ID - concatenating Rate-based_Funding__c and Product2.

### cgcloud__Measure_Code__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Measure Code of the manual calculation input entry that this record defines.

### cgcloud__Product__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Product to which the manual calculation input entry that's defined by this record is anchored. If the entry is at the total level, the value of this field can be null.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Product__r
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### cgcloud__Rate_based_Funding__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Rate based funding to which the manual calculation input entry belongs.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Rate_based_Funding__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Rate_Based_Funding__c (Master object)

### cgcloud__Value__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: User-provided value of the manual calculation input entry.

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__RBF_Product_Manual_Input__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__RBF_Product_Manual_Input__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__RBF_Product_Manual_Input__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__RBF_Product_Manual_Input__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__RBF_Product_Manual_Input__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

