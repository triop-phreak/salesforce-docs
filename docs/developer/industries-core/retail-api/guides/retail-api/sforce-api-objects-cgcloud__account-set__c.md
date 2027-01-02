---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad7210d852866f62f65d63e46b7c2c22abd6de626946f600c3f2fa9d7ec4507e
title: cgcloud__Account_Set__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__account-set__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__account-set__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28af9ba86aaf170a008e56382fd593d869d1e951794117aad193a51de4cf6bd8
products:
  - Consumer Goods
---

# cgcloud__Account_Set__c

Represents the object for the creation of Customer Sets. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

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

### cgcloud__Description_Language_1__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies description of Language 1.

### cgcloud__Description_Language_2__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies description of Language 2.

### cgcloud__Description_Language_3__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies description of Language 3.

### cgcloud__Description_Language_4__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies description of Language 4.

### cgcloud__Description__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Description based on the user-specific language.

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


### cgcloud__Group_Similar_Stores__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Enables the customer set to group similar stores.
-   **Default value**: `false`

### cgcloud__Record_Link__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Link to the detail page of the customer set record.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    HYPERLINK("/" &Id, $Label.cgcloud__record_link, "_top")
    ```


### cgcloud__Sales_Org__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Describes the sales organization to which the customer set belongs.
-   **Possible values**:

    -   `0000`
    -   `0001`
    -   `0002`
    -   `0003`

### cgcloud__Segmentation_Rule__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the Segmentation Rule.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Segmentation_Rule__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__Segmentation_Rule__c

## Associated Objects

### Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[cgcloud__Account_Set__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Account_Set__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Account_Set__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for tracked fields of the object.
-   **[cgcloud__Account_Set__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Account_Set__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

