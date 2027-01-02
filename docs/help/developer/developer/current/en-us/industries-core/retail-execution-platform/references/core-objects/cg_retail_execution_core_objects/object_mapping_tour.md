---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f94b585a3b17b35c20a57996b02f829f8f20a02f0d5c7a30c68034cdbefe8cb
title: Tour
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/object_mapping_tour.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_tour.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4163cd20cc688199469c29ff2ac5f26c2fa6e9637103118d1bf6aafd0a88cdc
products:
  - Consumer Goods
---

# Tour



|Managed Package Object|Managed Package Field|Field Name|Field Developer Name|
|---|---|---|---|
|`Tour`|`Name`|Name|`Name`|
|`Tour`|`Description__c`|Description|`Description`|
|`Tour`|`Tour_Template__c`|Tour Template|`TourTemplate`|
|`Tour`|`Default_Driver__c`|Assignee|`Assignee`|
|`Tour`|`CoDriver__c`|Secondary Assignee|`SecondaryAssignee`|
|`Tour`|`Start_Date_Time__c`|Planned Start Date Time|`PlannedStartDateTime`|
|`Tour`|`End_Date_Time__c`|Planned End Date Time|`PlannedEndDateTime`|
|`Tour`|`Start_Release_Time__c`|Actual Start Date Time|`ActualStartDateTime`|
|`Tour`|`Completion_Release_Time__c`|Actual End Date Time|`ActualEndDateTime`|
|`Tour`|`Status__c`|Tour Status|`TourStatus`|
|`Tour`|`Route__c`|Route|`Route`|
|`Tour`|`Start_Warehouse__c`|Start Location|`StartLocation`|
|`Tour`|`End_Warehouse__c`|End Location|`EndLocation`|
|`Tour`|`Consider_Vehicle__c`|Vehicle Type|`VehicleType`|
|`Tour`|`Truck__c`|Motor Vehicle|`MotorVehicle`|
|`Tour`|`Trailer_1__c`|Primary Cargo Unit|`PrimaryCargoUnit`|
|`Tour`|`Trailer_2__c`|Secondary Cargo Unit|`SecondaryCargoUnit`|
|`Tour`|`Default_Tour_Visit_Duration__c`|Default Activity Duration|`DefaultActivityDrtn`|
| | |Activity Duration Type|`ActivityDurationType`|
|`Tour`| |Odometer Reading Requirement|`OdometerReadingRqmt`|
|`Tour`| |Vehicle Status Update Requirement|`VehicleStatusUpdateRqmt`|
|`Tour`|`Odometer_Start__c`|Odometer Reading At Start|`OdometerReadingAtStart`|
|`Tour`|`Odometer_End__c`|Odometer Reading At End|`OdometerReadingAtEnd`|
|`Tour`|`Cancel_Reason__c`|Cancellation Reason|`CancellationReason`|
|`Tour`|`Cancel_Note__c`|Cancellation Note|`CancellationNote`|
|`Tour`|`Message__c`|Information|`Information`|
|`Tour`|`Truck_Status_Start__c`|Vehicle Reason Type At Start|`VehicleReasonTypeAtStart`|
|`Tour`|`Truck_Status_End__c`|Vehicle Reason Type At End|`VehicleReasonTypeAtEnd`|
|`Tour`|`Truck_ok_Start__c`|Vehicle Status At Start|`VehicleStatusAtStart`|
|`Tour`|`Truck_ok_End__c`|Vehicle Status At End|`VehicleStatusAtEnd`|
|`Tour`|`Vehicle_Details_Reviewed__c`|Vehicle Details Reviewed At Start|`AreVehicleDtlRvwAtStart`|
|`Tour`|`Has_End_Tour_Veh_Details_Rvw__c`|Vehicle Details Reviewed At End|`AreVehicleDtlRvwAtEnd`|
|`Tour`|`Start_Tour_Activities_Completed__c`|Start Tour Activities Completed|`AreStartTourActvCmpl`|
|`Tour`| |Allow End Day Time Tracking|`ShouldAllowEndDyTmTrkg`|
|`Tour`| |Allow Start Day Time Tracking|`ShouldAllowStartDyTmTrkg`|
|`Tour`| |Source System Identifier|`SourceSystemIdentifier`|
|`Tour`| |Usage Type|`UsageType`|
|`Tour`|`Sales_Org__c`|Internal Organization Unit|`InternalOrganizationUnit`|

**Deprecated Fields**

|Managed Package Object|Managed Package Field|
|---|---|
|`Tour`|`Description Language 2`|
|`Tour`|`Description Language 1`|
|`Tour`|`Description Language 3`|
|`Tour`|`Description Language 4`|
|`Tour`|`Show_Cash_Info__c`|
|`Tour`|`Multiple_Cash_Check_In_Allowed__c`|
|`Tour`|`Cash_Check_In_Required__c`|
|`Tour`|`Cash_Handling_Required__c`|
|`Tour`|`Default_Currency__c`|
|`Tour`|`Express_Check_Out__c`|
|`Tour`|`Is_Odometer_Photo_Required__c`|
|`Tour`|`Should_Allow_End_Day_GPS_Tracking__c`|
|`Tour`|`Should_Allow_End_Day_Geofencing__c`|
|`Tour`|`Should_Allow_Seal_Scanning__c`|
|`Tour`|`Should_Allow_Start_Day_GPS_Tracking__c`|
|`Tour`|`Should_Allow_Start_Day_Geofencing__c`|
