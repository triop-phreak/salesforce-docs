---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db0861d7decfbeedffc0ea7355c202b62479503336fe9c9bbc9643ff20bf6070
title: cgcloud__Job_Definition_List_Template__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__job-definition-list-template__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__job-definition-list-template__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2bfec4713036464679d5e728cc13b6f955dbfaa1ae8f78fa0225b8c87085ebdc
products:
  - Consumer Goods
---

# cgcloud__Job_Definition_List_Template__c

Template that controls the behavior of Job definition lists. This object is available in API version 54.0 and later.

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

### cgcloud__Active__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the activity template is available for use.
-   **Default value**: `true`

### cgcloud__Classification__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Describes the type of activity template that's used to show the cockpit card of mobility device.
-   **Possible values**:

    -   `Non_Standard`—Non Standard
    -   `Standard`
    -   `Standard_with_Customer`—Standard with Customer

### cgcloud__Consider_Account__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The attribute is used in activities with standard jobs. If yes, the system considers the Customer of the call when determining the relevant standard activity. If no, the standard activity is valid for all Customers.
-   **Default value**: `false`

### cgcloud__Consider_History__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Defines the default configuration for considering historical products during activity creation.
-   **Default value**: `false`

### cgcloud__Consider_Listing__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Defines the default configuration for considering listed products during activity creation.
-   **Default value**: `false`

### cgcloud__Consider_Products__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Defines the default configuration for individual addition of products to the activity.
-   **Default value**: `false`

### cgcloud__Default_Management_Type__c

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the default management type that's considered in the user determination when creating job lists from non-standard activity.
-   **Default value**: `Sales`
-   **Possible values**:

    -   `Consultant`
    -   `Sales`
    -   `Service`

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


### cgcloud__Display_In_Cockpit__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the activity template is to be shown in the cockpit (mobility).
-   **Default value**: `false`

### cgcloud__Duration__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Defines the default duration when creating an activity (measured in weeks).

### cgcloud__Sales_Org__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Describes the sales org to which the activity template belongs.
-   **Possible values**:

    -   `0000`
    -   `0001`
    -   `0002`
    -   `0003`

### cgcloud__Sort__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Specifies the sort value of the activity template record.

### cgcloud__Standard_Jobs__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether standard jobs are to be considered.
-   **Default value**: `false`

### cgcloud__User_Policy__c

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Controls the determination of valid users when the activity is activated. The attribute controls valid users by interpreting the main management relation between the user and the Customer.
-   **Default value**: `All`
-   **Possible values**:

    -   `All`
    -   `First`
    -   `OnlyMain`

## Associated Objects

This object has these following associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Job_Definition_List_Template__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Job_Definition_List_Template__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Job_Definition_List_Template__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Job_Definition_List_Template__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Job_Definition_List_Template__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

