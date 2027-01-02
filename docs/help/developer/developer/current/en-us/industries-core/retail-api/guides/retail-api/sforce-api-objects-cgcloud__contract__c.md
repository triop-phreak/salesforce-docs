---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c1359bce816792a302ffd4db4a622cf09c2a434ea94a3541c4b3b714419e55e
title: cgcloud__Contract__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__contract__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__contract__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 705b9fed6b938715b4dab0650fbcbf3c46552366d4cbf18e18753d4e453f3dbe
products:
  - Consumer Goods
---

# cgcloud__Contract__c

Stores the details of the customer contract object, which is used to track various types of customer agreements. This object is available in API version 54.0 and later.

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

### cgcloud__Account_Contract_Template__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the contract template.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Account_Contract_Template__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__Contract_Template__c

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
-   **Description**: User who's accountable for the customer contract.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Accountable__r
-   **Relationship Type**: Lookup
-   **Refers To**: User

### cgcloud__Commit_Date__c

-   **Type**: date
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: Date on which the contract was committed.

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

### cgcloud__Note__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: General notes about the contract.

### cgcloud__Phase__c

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Describes the current phase of the customer contract process.
-   **Default value**: `Planning`
-   **Possible values**:

    -   `Cancelled`—Canceled
    -   `Committed`—Approved
    -   `ForApproval`—Released
    -   `Planning`—Initial
    -   `Rejected`

### cgcloud__Responsible__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: User who's responsible for the customer contract.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Responsible__r
-   **Relationship Type**: Lookup
-   **Refers To**: User

### cgcloud__Sales_Org__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Describes the sales org to which the contract belongs.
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

### cgcloud__Tactics_Date_From__c

-   **Type**: date
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: This field is necessary to validate that the dates of tactics are in the correct range.

    This is a calculated field.


### cgcloud__Tactics_Date_Thru__c

-   **Type**: date
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Calculates the max "Valid_Thru" date for all the contract tactics related to the contract.

    This is a calculated field.


### cgcloud__Valid_From__c

-   **Type**: date
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: First date of validity period of the customer contract.

### cgcloud__Valid_Thru__c

-   **Type**: date
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: Last date of validity period of the customer contract.

### cgcloud__Workflow__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Name of the workflow that's specified in the contract template.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Account_Contract_Template__r.cgcloud__Workflow__r.Name
    ```


## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Contract__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Contract__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Contract__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Contract__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Contract__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

