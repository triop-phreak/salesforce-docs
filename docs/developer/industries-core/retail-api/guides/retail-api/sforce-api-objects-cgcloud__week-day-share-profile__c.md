---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5bf674fc1f59bbda4f9ed016843d9c0bfb71fb70f64ead2b89eb6e59e1dfd98
title: cgcloud__Week_Day_Share_Profile__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__week-day-share-profile__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__week-day-share-profile__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69834601da5187e95e46752e8b8374847f1d188383233141a09c414a1262055f
products:
  - Consumer Goods
---

# cgcloud__Week_Day_Share_Profile__c

Contains statistical profiles of the distribution of weekly data among different days of a week. This object is available in API version 54.0 and later.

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

### cgcloud__Description_Language_1__c

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Stores the description of language 1.

### cgcloud__Description_Language_2__c

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Stores the description of language 2.

### cgcloud__Description_Language_3__c

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Stores the description of language 3.

### cgcloud__Description_Language_4__c

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Stores the description of language 4.

### cgcloud__Description__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Description based on the user-specified language.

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


### cgcloud__Friday_Percentage__c

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Utilized share value on Fridays = Friday/Total. Rounded up to two decimal places.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Friday__c / cgcloud__Total__c
    ```


### cgcloud__Friday__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Input value for the share valid on Fridays.

### cgcloud__Monday_Percentage__c

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Utilized share value on Mondays = Monday/Total. Rounded up to two decimal places.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Monday__c / cgcloud__Total__c
    ```


### cgcloud__Monday__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Input value for the share valid on Mondays.

### cgcloud__Sales_Org__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Sales organization to which the Week Day Share Profile belongs.
-   **Possible values**:

    -   `0000`
    -   `0001`
    -   `0002`
    -   `0003`

### cgcloud__Saturday_Percentage__c

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Utilized share value on Saturdays = Saturday/Total. Rounded up to two decimal places.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Saturday__c / cgcloud__Total__c
    ```


### cgcloud__Saturday__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Input value for the share valid on Saturdays.

### cgcloud__Sunday_Percentage__c

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Utilized share value on Sundays = Sunday/Total. Rounded up to two decimal places.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Sunday__c / cgcloud__Total__c
    ```


### cgcloud__Sunday__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Input value for the share valid on Sundays.

### cgcloud__Thursday_Percentage__c

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Utilized share value on Thursdays = Thursday/Total. Rounded up to two decimal places.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Thursday__c / cgcloud__Total__c
    ```


### cgcloud__Thursday__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Input value for the share valid on Thursdays.

### cgcloud__Total__c

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Sum total of all input weekday values in the current profile.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Sunday__c + cgcloud__Monday__c + cgcloud__Tuesday__c + cgcloud__Wednesday__c + cgcloud__Thursday__c +
    cgcloud__Friday__c + cgcloud__Saturday__c
    ```


### cgcloud__Tuesday_Percentage__c

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Utilized share value on Tuesdays = Tuesday/Total. Rounded up to two decimal places.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Tuesday__c / cgcloud__Total__c
    ```


### cgcloud__Tuesday__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Input value for the share valid on Tuesdays.

### cgcloud__Wednesday_Percentage__c

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Utilized share value on Wednesdays = Wednesday/Total. Rounded up to two decimal places.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Wednesday__c / cgcloud__Total__c
    ```


### cgcloud__Wednesday__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Input value for the share valid on Wednesdays.

## Associated Objects

### Associated Objects

This object contains these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Week_Day_Share_Profile__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Week_Day_Share_Profile__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Week_Day_Share_Profile__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Week_Day_Share_Profile__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Week_Day_Share_Profile__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

