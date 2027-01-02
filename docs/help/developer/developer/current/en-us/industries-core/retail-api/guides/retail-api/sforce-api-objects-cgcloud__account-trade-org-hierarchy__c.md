---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3f783c38d9807a078cf28f9f77f4ad2137c931d16f5b3c37a3e1c226058801a
title: cgcloud__Account_Trade_Org_Hierarchy__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__account-trade-org-hierarchy__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__account-trade-org-hierarchy__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5dcde404012d8f44b17bac136812e0ad4528285f4bbc0b2944230144321941a7
products:
  - Consumer Goods
---

# cgcloud__Account_Trade_Org_Hierarchy__c

This object represents the details of the account hierarchy. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of this record.

### cgcloud__Child_Account__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Represents the child account.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Child_Account__r
-   **Relationship Type**: Master-detail
-   **Refers To**: Account (Master object)

### cgcloud__Parent_Account__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Represents the parent account.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Parent_Account__r
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### cgcloud__Record_Link__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Link to the detail page of the Customer Trade Org Hierarchy record.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    HYPERLINK("/" &Id, $Label.cgcloud__record_link, "_top")
    ```


### cgcloud__Valid_From__c

-   **Type**: date
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Date from which the entry is valid.

### cgcloud__Valid_Thru__c

-   **Type**: date
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Date until which the entry is valid.

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Account_Trade_Org_Hierarchy__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Account_Trade_Org_Hierarchy__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Account_Trade_Org_Hierarchy__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Account_Trade_Org_Hierarchy__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Account_Trade_Org_Hierarchy__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

