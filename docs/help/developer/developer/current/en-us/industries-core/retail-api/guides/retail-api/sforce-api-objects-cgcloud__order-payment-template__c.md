---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a3f0756f6c6f6e0cb73607f46c1729a87e04dfb3d47a4193bc117fc8b94689b
title: cgcloud__Order_Payment_Template__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__order-payment-template__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__order-payment-template__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2ad41808377e8a9a23f69745558733fab52714268d1145742f041747815b7aa
products:
  - Consumer Goods
---

# cgcloud__Order_Payment_Template__c

Holds the attributes of the order payment template. This object is available in API version 54.0 and later.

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
-   **Properties**: Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: Unique identification of the record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the record owner.

    This is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### cgcloud__Account_Required__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Defines the necessity of an account number.
-   **Possible values**:

    -   `NotRequired`
    -   `Optional`
    -   `Required`

### cgcloud__Active__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Active flag.
-   **Default value**: `false`

### cgcloud__Bank_Code_Required__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Defines the necessity of a bank code.
-   **Possible values**:

    -   `NotRequired`
    -   `Optional`
    -   `Required`

### cgcloud__CSC_Required__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Defines the necessity of a card security code.
-   **Possible values**:

    -   `NotRequired`
    -   `Optional`
    -   `Required`

### cgcloud__Debit_Credit_Payment__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Indicates whether the template is used for incoming payments or outgoing payments. Empty item is added to the UI to configure inventory transfer documents (at tour start or end). Toggle check is disabled.
-   **Possible values**:

    -   `Credit`
    -   `Debit`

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
-   **Description**: Description based on user-specific language.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    CASE($User.cgcloud__Language_Postfix__c,
    "Language1", cgcloud__Description_Language_1__c,
    "Language2", BLANKVALUE(cgcloud__Description_Language_2__c,cgcloud__Description_Language_1__c),
    "Language3", BLANKVALUE(cgcloud__Description_Language_3__c,cgcloud__Description_Language_1__c),
    "Language4", BLANKVALUE(cgcloud__Description_Language_4__c,cgcloud__Description_Language_1__c),
    cgcloud__Description_Language_1__c)
    
    ```


### cgcloud__Effective_Date_Required__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Defines the necessity of an effective date.
-   **Possible values**:

    -   `NotRequired`
    -   `Optional`
    -   `Required`

### cgcloud__Expiration_Date_Required__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Defines the necessity of an expiration date.
-   **Possible values**:

    -   `NotRequired`
    -   `Optional`
    -   `Required`

### cgcloud__Holder_Name_Required__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Defines the necessity of an account holder.
-   **Possible values**:

    -   `NotRequired`
    -   `Optional`
    -   `Required`

### cgcloud__Institute_Required__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Defines the necessity of a name for the institute.
-   **Possible values**:

    -   `NotRequired`
    -   `Optional`
    -   `Required`

### cgcloud__Item_Number_Required__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Defines the necessity of a number for the means of payment.
-   **Possible values**:

    -   `NotRequired`
    -   `Optional`
    -   `Required`

### cgcloud__PaymentMethod__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Method of payment.
-   **Possible values**:

    -   `Cash`
    -   `Check`
    -   `CreditCard`
    -   `DebitCard`
    -   `Deduction`
    -   `Expense`
    -   `MoneyOrder`
    -   `Multiple`

### cgcloud__Payment_Modification_Reason__c

-   **Type**: multipicklist
-   **Properties**: Create, Filter, Nillable, Update
-   **Description**: Picklist values that define the need for modification of payment.
-   **Possible values**:

    -   `Lost`
    -   `Miscounting`
    -   `NoReceipt`
    -   `Stolen`

### cgcloud__Sales_Org__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Describes the sales org that the order template belongs to.
-   **Possible values**:

    -   `0000`
    -   `0001`
    -   `0002`
    -   `0003`

## Associated Objects

### Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[cgcloud__Order_Payment_Template__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Order_Payment_Template__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Order_Payment_Template__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for tracked fields of the object.
-   **[cgcloud__Order_Payment_Template__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Order_Payment_Template__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

