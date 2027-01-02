---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3cb8cae3c1fc0b3585b847961e542dfc861ea74ee99f4034c1057669d42c7079
title: cgcloud__Contract_Payment__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__contract-payment__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__contract-payment__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff8ce9f326b971c1d2b821990001a6b9eb4bc6cb8102cd9679f57fc928f376ca
products:
  - Consumer Goods
---

# cgcloud__Contract_Payment__c

Stores the details of the contract payment object. With this object, you can track the types of customer payment requests that are agreed via a contract. This object is available in API version 54.0 and later.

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

### RecordTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Represents the record type of the record.

    This is a relationship field.

-   **Relationship Name**: RecordType
-   **Relationship Type**: Lookup
-   **Refers To**: RecordType

### cgcloud__Account__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the customer.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Account__r
-   **Relationship Type**: Master-detail
-   **Refers To**: Account (Master object)

### cgcloud__Accountable__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: User who's accountable for the contract payment.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Accountable__r
-   **Relationship Type**: Lookup
-   **Refers To**: User

### cgcloud__Contract_Payment_Template__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the contract payment template.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Contract_Payment_Template__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__Contract_Payment_Template__c

### cgcloud__Currency__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the currency of the order based on the sales org currency of the order template object. This attribute must have the same picklist values as the sales org currency field.
-   **Possible values**:

    -   `CAD`
    -   `CHF`
    -   `EUR`
    -   `GBP`
    -   `JPY`
    -   `NOK`
    -   `RUB`
    -   `USD`

### cgcloud__Description_Language_1__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Stores the description of language 1.

### cgcloud__Description_Language_2__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Stores the description of language 2.

### cgcloud__Description_Language_3__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Stores the description of language 3.

### cgcloud__Description_Language_4__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Stores the description of language 4.

### cgcloud__Description__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Reference to the description based on the user-specified language.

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


### cgcloud__Initiation_Date__c

-   **Type**: date
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: Date of the entry of the claim.

### cgcloud__Paid_Amount__c

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Stores the final paid requested amount.

    This is a calculated field.


### cgcloud__Phase__c

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Describes the current phase of the contract payment.
-   **Default value**: `Planning`
-   **Possible values**:

    -   `Canceled`
    -   `Committed`—Approved
    -   `ForApproval`—Released
    -   `Planning`—Initial
    -   `Rejected`

### cgcloud__Reference_Date__c

-   **Type**: date
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference date of the contract payment.

### cgcloud__Requested_Amount__c

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Stores the requested total amount.

    This is a calculated field.


### cgcloud__Responsible__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: User who's responsible for the contract payment.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Responsible__r
-   **Relationship Type**: Lookup
-   **Refers To**: User

### cgcloud__Sales_Org__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Describes the sales org to which the contract payment belongs.
-   **Possible values**:

    -   `0000`
    -   `0001`
    -   `0002`
    -   `0003`

### cgcloud__Submitted_for_Approval__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Describes whether the contract is submitted for approval. The mobility system (Sync. Purposes) uses this attribute.
-   **Default value**: `false`

### cgcloud__Text__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Stores the text of a payment request.

### cgcloud__Workflow__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Name of the workflow that's specified in the contract payment template.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Contract_Payment_Template__r.cgcloud__Workflow__r.Name
    ```


## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Contract_Payment__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Contract_Payment__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Contract_Payment__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Contract_Payment__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Contract_Payment__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

