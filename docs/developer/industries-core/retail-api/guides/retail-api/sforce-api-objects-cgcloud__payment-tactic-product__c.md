---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f74fe20289e2a769a6b1dcce4ae6bf56350dd49979e399b1baf08c309d2a3aa
title: cgcloud__Payment_Tactic_Product__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__payment-tactic-product__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__payment-tactic-product__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b354d4e3741222396b8dda50b8353aa7e6ebbc9c371a07859de72f2ef6de66ba
products:
  - Consumer Goods
---

# cgcloud__Payment_Tactic_Product__c

This object contains payment tactic products and assigned values at the LDP level or at the level that the project defines as payment product level. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastActivityDate

-   **Type**: date
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Most recent date on which a user last performed an action on the record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Additional_Kpi_Value_1__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: KPI value for the measure that's defined in Payment_Template__c.Additional_Snapshot_Kpi_Definition_1__c.

### cgcloud__Additional_Kpi_Value_2__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: KPI value for the measure that's defined in Payment_Template__c.Additional_Snapshot_Kpi_Definition_2__c.

### cgcloud__Additional_Kpi_Value_3__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: KPI value for the measure that's defined in Payment_Template__c.Additional_Snapshot_Kpi_Definition_3__c.

### cgcloud__Amount__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Payment amount for the current tactic or product combination.

### cgcloud__Payment_Tactic__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Payment/Tactic combination to which the record belongs.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Payment_Tactic__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__Payment_Tactic__c

### cgcloud__Payment__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the payment.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Payment__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Payment__c (the master object)

### cgcloud__Product__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Product to which the record belongs. The level of the product is bound by Payment_Template__c.Snapshot_Product_Level__c.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Product__r
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

## Associated Objects

### Associated Objects

This object has these following associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Payment_Tactic_Product__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Payment_Tactic_Product__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Payment_Tactic_Product__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Payment_Tactic_Product__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Payment_Tactic_Product__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

