---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0425410dd4248cfba966c0c09670621b729aae30f8db4fb046aa21189391d64
title: cgcloud__User_Setting__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__user-setting__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__user-setting__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c079c708d055bfe0cac56c6d0f6cb12f3787043c810cdbb267995bd18449d2c
products:
  - Consumer Goods
---

# cgcloud__User_Setting__c

Object that's created to store user settings. This object is available in API version 54.0 and later.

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
-   **Description**: Standard field. Owner of the record

    This is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### cgcloud__Bluetooth_Device__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Determines the Bluetooth device to use with the Consumer Goods Cloud offline mobile app.
-   **Default value**: `Scanner`
-   **Possible values**:

    -   Keyboard
    -   Scanner

### cgcloud__Current_Account_View__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the view that was last used by the user.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Current_Account_View__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__View__c

### cgcloud__Current_Promotion_View__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the promotion that was last used by the user.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Current_Promotion_View__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__View__c

### cgcloud__Default_Management_Type__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Default management type.
-   **Possible values**:

    -   `Consultant`—Consultant (Merchandizer)
    -   `Sales`
    -   `Service`

### cgcloud__Default_Visit_Status__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Default visit status.
-   **Possible values**:

    -   `All`
    -   `Open`

### cgcloud__Display_Considered_Promotions_Filter__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Specifies whether the Considered Promotions Filter field is shown in the Account Plan Filter.
-   **Default value**: `false`

### cgcloud__Display_Weekend__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Specifies whether the call calendar (Agenda) on mobility devices shows weekends.
-   **Default value**: `false`

### cgcloud__Initial_Time__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Initial time.

### cgcloud__Initial_View__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Initial view.
-   **Possible values**:

    -   `DayWithMap`
    -   `Week`

### cgcloud__KPI_Subsets__c

-   **Type**: multipicklist
-   **Properties**: Create, Defaulted on create, Filter, Nillable, Restricted picklist, Update
-   **Description**: ID of the KPI subset.
-   **Default value**: `Planning`
-   **Possible values**:

    -   `Adjustment`
    -   `BaselineManagement`—Baseline Management
    -   `Broker`
    -   `Finance`
    -   `MidLevelPlanning`—Mid Level Planning
    -   `Monitoring`
    -   `Planning`
    -   `PromoUI`
    -   `PromotionScenarios`—Promotion Scenarios
    -   `Retailer`
    -   `SPC`
    -   `SPCLumpSum`
    -   `SPCPR`
    -   `VPC`

### cgcloud__Landing_Page__c

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the landing or the first page that's to be shown whenever a user logs in the mobility application.
-   **Default value**: `MainMenu`
-   **Possible values**:

    -   `AdvancedUserCockpit`—Advanced User Cockpit
    -   `MainMenu`—Main Menu
    -   `UserCockpit`—User Cockpit

### cgcloud__Picture_Quality__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Picture quality of the attached image.

    To evaluate the picture quality when creating a new picture attachment on a mobility device, the picklist values require specification of Picklist_Toggle_Mapping_Extension.ValidationCode that represents the width-height-quality of the picture.

-   **Possible values**:

    -   `H-Large`
    -   `M-Large`
    -   `Medium`
    -   `Small`

### cgcloud__Route_In_Map__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the navigation route is shown on the map.
-   **Default value**: `false`

### cgcloud__Show_Agenda_Time__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Specifies whether agenda time information is required in the agenda of the call calendar.
-   **Default value**: `false`

### cgcloud__Show_Calendar_Week__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Specifies whether calender week information is required in the agenda of the call calender.
-   **Default value**: `false`

### cgcloud__Sync_Time_Interval__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: No longer in use. Indicated the time interval between sync requests.

### cgcloud__Traffic_In_Map__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether traffic is shown on the map.
-   **Default value**: `false`

### cgcloud__Unique_User_Id__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Unique user ID.

### cgcloud__User__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the user to which the segment belongs.

    This is a relationship field.

-   **Relationship Name**: cgcloud__User__r
-   **Relationship Type**: Lookup
-   **Refers To**: User

### cgcloud__Works_On_Friday__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates the day of the week on which the user typically works. For example, used for capacity planning.
-   **Default value**: `false`

### cgcloud__Works_On_Monday__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates the day of the week on which the user typically works. For example, used for capacity planning.
-   **Default value**: `false`

### cgcloud__Works_On_Saturday__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates the day of the week on which the user typically works. For example, used for capacity planning.
-   **Default value**: `false`

### cgcloud__Works_On_Sunday__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**

### cgcloud__Works_On_Thursday__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates the day of the week on which the user typically works. For example, used for capacity planning.
-   **Default value**: `false`

### cgcloud__Works_On_Tuesday__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates the day of the week on which the user typically works. For example, used for capacity planning.
-   **Default value**: `false`

### cgcloud__Works_On_Wednesday__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates the day of the week on which the user typically works. For example, used for capacity planning.
-   **Default value**: `false`

## Associated Objects

### Associated Objects

This object contains these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__User_Setting__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__User_Setting__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__User_Setting__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__User_Setting__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__User_Setting__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

