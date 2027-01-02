---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42614968a9ad246f2031f0ee27930b45d039e835310ced16e284163d975bcf39
title: cgcloud__Sales_Folder_Sell_Sheet__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__sales-folder-sell-sheet__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__sales-folder-sell-sheet__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd2d43da76a8efc6402791858c5ad219f17c3ce99bebf75960e3cffc97d2ddee
products:
  - Consumer Goods
---

# cgcloud__Sales_Folder_Sell_Sheet__c

This object stores the details of the relationship between the sales folder and sell sheet. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Record_Link__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Link to the detail page of the sales folder sell sheet record.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    HYPERLINK("/" &Id, $Label.cgcloud__record_link, "_top")
    ```


### cgcloud__Sales_Folder__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the Sales Folder.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Sales_Folder__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Sales_Folder__c ( Master object)

### cgcloud__Sales_Org__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Sales Organization to which the sales folder sell sheet assignment of the sales folder (and the sales folder itself) belongs.
-   **Possible values**:

    -   `0000`
    -   `0001`
    -   `0002`
    -   `0003`

### cgcloud__Sell_Sheet_Unique__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: This field ensures that one sell sheet is attached only once to a sales folder. It's a concatenation of Sales Folder Id and Sell Sheet Id. This field is updated by a Workflow.

### cgcloud__Sell_Sheet__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the Sell Sheet.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Sell_Sheet__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Sell_Sheet__c (the detail object)

### cgcloud__Sort__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Sort field for the Sales Folder Sell Sheet.

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Sales_Folder_Sell_Sheet__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Sales_Folder_Sell_Sheet__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Sales_Folder_Sell_Sheet__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Sales_Folder_Sell_Sheet__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Sales_Folder_Sell_Sheet__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

