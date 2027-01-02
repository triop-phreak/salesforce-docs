---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 311e9a690b763af11d7cd2ff79b48e8ed43e7a4487d966ed96f23010591ac35a
title: VisitSpec
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/object_mapping_visitspec.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_visitspec.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09f2c5e21bbd4feb2e2cb9fecd0c6607a1fb7d02008a147e598e83af69134b45
products:
  - Consumer Goods
---

# VisitSpec



|Managed Package Object|Managed Package Field|Field Name|Field Developer Name|
|---|---|---|---|
|`Visit_Template`|`Name`|Name|`Name`|
|`Visit_Template`|`Description__c`|Description|`Description`|
|`Visit_Template`| |Valid From|`ValidFrom`|
|`Visit_Template`| |Valid To|`ValidTo`|
|`Visit_Template`|`Add_Job_Policy__c`|Allow Manual Assessment|`ShouldAllowManualAsmt`|
|`Visit_Template`|`Cancel_Reason_Required__c`|Require Cancellation Reason|`IsCnclRsnRqr`|
|`Visit_Template`|`Check_Overlap__c`|Allow Visit Overlap|`ShouldAllowVisitOverlap`|
|`Visit_Template`|`Cmpl_Vst_Geolc_Validation__c`|Completion Geofence Check Type|`CpltGeofnChkTyp`|
|`Visit_Template`|`Creation_Platform__c`|Creation Device Type|`CreationDeviceType`|
|`Visit_Template`|`Default_Duration__c`|Default Duration|`DefaultDrtn`|
| | |Duration Type|`DurationType`|
|`Visit_Template`|`Display_Promotions__c`|Display Promotion|`ShouldDisplayPromotion`|
|`Visit_Template`|`Loc_Capture_At_Start__c`|Track Geolocation|`ShouldTrkGeolc`|
|`Visit_Template`|`Max_Pictures__c`|Maximum Picture Count|`MaximumPicCount`|
|`Visit_Template`|`Meta_Type__c`|Visit Category|`VisitCategory`|
|`Visit_Template`|`Mobility_Color__c`|Mobile Display Color Type|`MobileDisplayColorType`|
|`Visit_Template`|`Mobility_User_Guidance__c`|Mobility User Guidance Type|`MobilityUserGuidanceType`|
|`Visit_Template`|`Promotion_Finding_Lead_Time__c`|Promotion Finding Lead Days|`PromotionFindingLeadDays`|
|`Visit_Template`|`Sort__c`|Display Order|`DisplayOrder`|
|`Visit_Template`|`Start_Vst_Geolc_Validation__c`|Start Geofence Check Type|`StartGeofnChkTyp`|
|`Visit_Template`|`Sync_Options__c`|Sync Trigger Option|`SyncTriggerOption`|
|`Visit_Template`| |Usage Type|`UsageType`|
|`Visit_Template`|`Historical_Products__c`|Include Historical Products|`ShouldIncludeHistPrdct`|
| |`Geofence Distance`|Geofence Distance|`GeofenceDistance`|
| |`Distance Unit`|Distance Unit|`DistanceUnit`|
|`Visit_Template`|`Sales_Org__c`|Internal Organization Unit|`InternalOrganizationUnit`|
| |`Company_Required__c`|Account Required|`IsAccountRequired`|
| |`User_Roles__c`|User Roles|`UserRoles`|
| |`Capture_Proceeding_Time__c`|Capture Start End Time|`ShouldCaptureStartEndTime`|
| |`Update_Planned_Times__c`|Hide Time Tracking|`ShouldHideTimeTracking`|
| |`Consider_POS_Check__c`|Consider Merchandising Section Check|`ShouldConsidrMdseSectChk`|
| |`KPI_Relevant__c`| | |
| |`Active__c`| | |
| |`Tag_Media_Geo_Location__c`| | |
| |`Delete_Allowed__c`| | |
| |`Tag_Media_Date_Time__c`| | |
| |`Mobility_Relevant__c`| | |
| |`Is_Start_Visit_Rqr_To_Check_In__c`| | |
| |`Loc_Capture_During_Complete__c`| | |
| |`Does_Show_Read_Only_Visit_Info__c`| | |
| |`Derivation_Threshold__c`| | |
| |`Auto_Status__c`| | |

**Deprecated Fields**

|Managed Package Object|Managed Package Field|
|---|---|
| |`Consider_POS_Check__c`|
|`Visit_Template`|`Active__c`|
|`Visit_Template`|`Auto_Status__c`|
|`Visit_Template`|`KPI_Relevant__c`|
|`Visit_Template`|`Company_Required__c`|
|`Visit_Template`|`Consider_POS_Check__c`|
|`Visit_Template`|`Delete_Allowed__c`|
|`Visit_Template`|`Tag_Media_Date_Time__c`|
|`Visit_Template`|`Mobility_Relevant__c`|
|`Visit_Template`|`Tag_Media_Geo_Location__c`|
|`Visit_Template`|`Update_Planned_Times__c`|
|`Visit_Template`|`User_Roles__c`|
|`Visit_Template`|`Is_Start_Visit_Rqr_To_Check_In__c`|
|`Visit_Template`|`Loc_Capture_During_Complete__c`|
|`Visit_Template`|`Does_Show_Read_Only_Visit_Info__c`|
|`Visit_Template`|`Derivation_Threshold__c`|
|`Visit_Template`|`Limit_To_One_Visit_In_Progress__c`|
|`Visit_Template`|`Loc_Capture_During_Cancel__c`|
|`Visit_Template`|`Capture_Proceeding_Time__c`|
