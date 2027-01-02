---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4db184c5e4aadd508d6b6eef0c22d64cbb0cbb47ea89e51f538662e2584b88e
title: cgcloud__CP_Calculation_Schema_Determination__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__cp-calculation-schema-determination__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__cp-calculation-schema-determination__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18d82162027e11601bb0aa1a231c54a6ed6e8a03905b86d66c69b547436a988a
products:
  - Consumer Goods
---

# cgcloud__CP_Calculation_Schema_Determination__c

The calculation schema determination object is used to determine the rule based on order template pricing type and customer pricing type. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Most recent date on which a user viewed this record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the record owner.

    This is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### cgcloud__Account_Price_Type__c

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: Defines the pricing type of the customer.
-   **Default value**: `1`
-   **Possible values**:

    -   `1`—Standard
    -   `2`—Standard incl. Sales Tax
    -   `C`—Sample/Donation

### cgcloud__Calculation_Schema__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the calculation schema.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Calculation_Schema__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__CP_Calculation_Schema__c

### cgcloud__Order_Price_Type__c

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: Defines the pricing type of the sales document template.
-   **Default value**: `A`
-   **Possible values**:

    -   `A`—Standard
    -   `C`—Free of Charge
    -   `F`—Sample/Donate
    -   `Q`—Return
    -   `T`—Refusal
    -   `V`—Contract

### cgcloud__Sales_Org__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Describes the sales organization to which the calculation schema determination record belongs.
-   **Possible values**:

    -   `0000`
    -   `0001`
    -   `0002`
    -   `0003`

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__CP_Calculation_Schema_Determination__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__CP_Calculation_Schema_Determination__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__CP_Calculation_Schema_Determination__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__CP_Calculation_Schema_Determination__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__CP_Calculation_Schema_Determination__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

