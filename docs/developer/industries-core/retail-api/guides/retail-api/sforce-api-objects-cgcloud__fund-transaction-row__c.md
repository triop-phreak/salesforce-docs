---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8184a460c997ff494cebbec1f80de070072276f331c67c5bec9517a8fb94cb9e
title: cgcloud__Fund_Transaction_Row__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__fund-transaction-row__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__fund-transaction-row__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d15b306f61417a806d40183d9d24081d8d53ffdb67c7618f376ece3e25427f5
products:
  - Consumer Goods
---

# cgcloud__Fund_Transaction_Row__c

Transaction rows for the funds. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Amount__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Transaction amount.

### cgcloud__Currency__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Transaction currency.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    TEXT(cgcloud__Fund_Transaction__r.cgcloud__Currency__c)
    ```


### cgcloud__Fund_Transaction__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the custom field that stores the transaction name for which transaction rows are created.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Fund_Transaction__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Fund_Transaction__c (master object)

### cgcloud__Record_Link__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Link of the record.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    HYPERLINK("/" &Id, $Label.cgcloud__record_link, "_top")
    ```


### cgcloud__Source_Fund__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the source fund of the transaction.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Source_Fund__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__Fund__c

### cgcloud__Target_Fund__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the target fund of the transaction.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Target_Fund__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Fund__c (the detail object)

### cgcloud__Transaction_Type__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: This field identifies a transaction row of type Deposit or Withdraw based on either the credit or debit transaction on the target fund of the record. For example, a negative transaction on the target fund identifies a transaction row as a Withdraw type of transaction.
-   **Possible values**:

    -   `Deposit`
    -   `Withdraw`

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Fund_Transaction_Row__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Fund_Transaction_Row__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Fund_Transaction_Row__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Fund_Transaction_Row__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Fund_Transaction_Row__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

