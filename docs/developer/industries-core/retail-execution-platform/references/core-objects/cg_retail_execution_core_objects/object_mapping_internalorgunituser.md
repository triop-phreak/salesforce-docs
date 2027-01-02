---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 491d11adc20166c834f47f48889e3a09f404dfec36bb2572130883105a8cfbd0
title: InternalOrgUnitUser
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/object_mapping_internalorgunituser.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_internalorgunituser.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33f4815ed63fc0ba67daed576e6499f9fcfd18b00d43f4a39f3914bb43494dc3
products:
  - Consumer Goods
---

# InternalOrgUnitUser



|Managed Package Object|Managed Package Field|Field Name|Field Developer Name|
|---|---|---|---|
| | |Internal Organization Unit|`InternalOrganizationUnit`|
| | |User|`User`|
|`User`|`Sales_Org__c`|Default Internal Organization Unit|`IsDefaultInternalOrgUnit`|
|`User`|`Mobility_Sales_Org__c`|Default Mobile Internal Organization Unit|`IsDfltMobIntrOrgUnit`|
|`User_Setting__c`|`Default_Visit_Status__c`|Visit Status Filter Option|`VstStsFltrOpt`|
| |`Display_Monday__c`|Show Monday|`ShouldShowMonday`|
| |`Display_Tuesday__c`|Show Tuesday|`ShouldShowTuesday`|
| |`Display_Wednesday__c`|Show Wednesday|`ShouldShowWednesday`|
| |`Display_Thursday__c`|Show Thursday|`ShouldShowThursday`|
| |`Display_Friday__c`|Show Friday|`ShouldShowFriday`|
| |`Display_Saturday__c`|Show Saturday|`ShouldShowSaturday`|
| |`Display_Sunday__c`|Show Sunday|`ShouldShowSunday`|
|`User_Setting__c`|`Initial_Time__c`|Calendar Start Time|`CalendarStartTime`|
|`User_Setting__c`|`Initial_View__c`|Default Calendar View|`DefaultCalendarView`|
|`User_Setting__c`|`Landing_Page__c`|Landing Page|`LandingPage`|
|`User_Setting__c`|`Mobile_Bluetooth_Device__c`|Default Bluetooth Device Type|`DefaultBluetoothDvcTyp`|
|`User_Setting__c`|`Picture_Quality__c`|Image Capture Size|`ImageCaptureSize`|
|`User_Setting__c`|`Route_In_Map__c`|Show Routes on Map|`ShouldShowRoutesOnMap`|
|`User_Setting__c`|`Show_Agenda_Time__c`|Show Visit Time In Agenda|`ShouldShowVstTmInAgenda`|
|`User_Setting__c`|`Show_Calendar_Week__c`|Show Week Number In Calendar|`ShouldShowWkNbrInCal`|
|`User_Setting__c`|`Traffic_In_Map__c`|Show Traffic In Map|`ShouldShowTrafficInMap`|
|`Sales_Organization_User__c`|`Default_Account__c`|Default Account|`DefaultAccount`|
|`Sales_Organization_User__c`|`Default_Account__c`|Default Visit Specification|`DefaultVisitSpecification`|
|`Custom_Permission_User_Role_Mapping__c`|`User_Role_Name__c`|User Role|`UserRole`|
| | |Operating Hours|`OperatingHours`|
| |`Distance Unit`|Distance Unit|`DistanceUnit`|
|`User_Setting__c`|`Default_Management_Type__c`|Role In Territory|`RoleInTerritory2`|
|`Sales_Organization_User__c`|`Work_Begins__c`|Planned Start Time|`PlannedStartTime`|
|`Sales_Organization_User__c`|`Works_On_Monday__c`|Monday Work Day|`IsMondayWorkDay`|
|`Sales_Organization_User__c`|`Works_On_Tuesday__c`|Tuesday Work Day|`IsTuesdayWorkDay`|
|`Sales_Organization_User__c`|`Works_On_Wednesday__c`|Wednesday Work Day|`IsWednesdayWorkDay`|
|`Sales_Organization_User__c`|`Works_On_Thursday__c`|Thursday Work Day|`IsThursdayWorkDay`|
|`Sales_Organization_User__c`|`Works_On_Friday__c`|Friday Work Day|`IsFridayWorkDay`|
|`Sales_Organization_User__c`|`Works_On_Saturday__c`|Saturday Work Day|`IsSaturdayWorkDay`|
|`Sales_Organization_User__c`|`Works_On_Sunday__c`|Sunday Work Day|`IsSundayWorkDay`|

**Deprecated Fields**

|Managed Package Object|Managed Package Field|
|---|---|
|`Sales_Organization_User__c`|`Is_Tour_Selection_Required__c`|
|`User_Setting__c`|`Should_Create_Tour_From_Template__c`|
|`User_Setting__c`|`Should_Create_Tour_From_Route__c`|
|`User_Setting__c`|`KPI_Subsets__c`|
|`User_Setting__c`|`Current_Promotion_View__c`|
|`User_Setting__c`|`Current_Account_View__c`|
|`User_Setting__c`|`Display_Considered_Promotions_Filter__c`|
|`User_Setting__c`|`Display_Weekend__c`|
|`User_Setting__c`|`Order_Number_Of_Print_Outs__c`|
|`User_Setting__c`|`Unique_User_Id__c`|
|`User_Setting__c`|`Sync_Time_Interval__c`|
|`User_Setting__c`|`Current_Account_View__c`|
|`User_Setting__c`|`Current_Promotion_View__c`|
|`User_Setting__c`|`Default_Account__c`|
|`User_Setting__c`|`Default_Visit_Template__c`|
|`User_Setting__c`|`Display_Considered_Promotions_Filter__c`|
|`User_Setting__c`|`Display_Friday__c`|
|`User_Setting__c`|`Display_Monday__c`|
|`User_Setting__c`|`Display_Saturday__c`|
|`User_Setting__c`|`Display_Sunday__c`|
|`User_Setting__c`|`Display_Thursday__c`|
|`User_Setting__c`|`Display_Tuesday__c`|
|`User_Setting__c`|`Display_Wednesday__c`|
|`User_Setting__c`|`KPI_Subsets__c`|
|`User_Setting__c`|`Work_Begins__c`|
|`User_Setting__c`|`Works_On_Friday__c`|
|`User_Setting__c`|`Works_On_Monday__c`|
|`User_Setting__c`|`Works_On_Saturday__c`|
|`User_Setting__c`|`Works_On_Sunday__c`|
|`User_Setting__c`|`Works_On_Thursday__c`|
|`User_Setting__c`|`Works_On_Tuesday__c`|
|`User_Setting__c`|`Works_On_Wednesday__c`|
|`User_Setting__c`|`Work_Ends__c`|
