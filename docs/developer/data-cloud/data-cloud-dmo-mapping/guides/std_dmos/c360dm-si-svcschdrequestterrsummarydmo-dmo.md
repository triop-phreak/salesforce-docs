---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 449f0205b96738171cff6f367b254cd5e46b58b5d7173751b040a7800371207f
title: Svc Schd Request Terr Summary DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-svcschdrequestterrsummarydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-svcschdrequestterrsummarydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a011048596c808109e4f950d838ee167302635d16fb00126f7af63513819ad4
products:
  - Data 360
---
# Svc Schd Request Terr Summary DMO

Represents key performance indicators for various service schedule request results at the territory level

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `SvcSchdRequestTerrSummary_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **ServiceScheduleRequestId** has a FOREIGNKEY relationship with the [Service Schedule Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-serviceschedulerequestdmo-dmo.md) `Id` field.
- **ServiceTerritoryId** has a FOREIGNKEY relationship with the [Service Territory DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-serviceterritorydmo-dmo.md) `Id` field.


## Fields

- [AvgRespTimeForApptWithWindowAftOptimNbr](#avgresptimeforapptwithwindowaftoptimnbr)
- [AvgRespTimeForApptWithWindowBefOptimNbr](#avgresptimeforapptwithwindowbefoptimnbr)
- [AvgRespTimeForApptWoWindowAftOptimNbr](#avgresptimeforapptwowindowaftoptimnbr)
- [AvgRespTimeForApptWoWindowBefOptimNbr](#avgresptimeforapptwowindowbefoptimnbr)
- [AvgTravelTimeAfterOptimizationNumber](#avgtraveltimeafteroptimizationnumber)
- [AvgTravelTimeBeforeOptimizationNumber](#avgtraveltimebeforeoptimizationnumber)
- [AvgTravelTimeWithoutHomeAfterOptimNbr](#avgtraveltimewithouthomeafteroptimnbr)
- [AvgTravelTimeWithoutHomeBeforeOptimNbr](#avgtraveltimewithouthomebeforeoptimnbr)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsDeleted](#isdeleted)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_Id](#kq_id)
- [KQ_LastModifiedById](#kq_lastmodifiedbyid)
- [KQ_ServiceScheduleRequestId](#kq_serviceschedulerequestid)
- [KQ_ServiceTerritoryId](#kq_serviceterritoryid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [NumOfSchdApptToCapacityRsrceAftOptimCt](#numofschdappttocapacityrsrceaftoptimct)
- [NumOfSchdApptToCapacityRsrceBefOptimCt](#numofschdappttocapacityrsrcebefoptimct)
- [NumOfSchdApptToCrewAfterOptimCt](#numofschdappttocrewafteroptimct)
- [NumOfSchdApptToCrewBeforeOptimCt](#numofschdappttocrewbeforeoptimct)
- [NumOfSchdApptToPreferredRsrceAfterCt](#numofschdappttopreferredrsrceafterct)
- [NumOfSchdApptToPreferredRsrceBeforeCt](#numofschdappttopreferredrsrcebeforect)
- [NumOfSchdApptToRglrResourceAfterCt](#numofschdappttorglrresourceafterct)
- [NumOfSchdApptToRglrResourceBeforeCt](#numofschdappttorglrresourcebeforect)
- [ServiceScheduleRequestId](#serviceschedulerequestid)
- [ServiceTerritoryId](#serviceterritoryid)
- [SvcSchdRequestTerrSummaryName](#svcschdrequestterrsummaryname)
- [SystemModstamp](#systemmodstamp)
- [TotalCrewWorkCapacityNumber](#totalcrewworkcapacitynumber)
- [TotalLunchBreakDurationAfterOptimNumber](#totallunchbreakdurationafteroptimnumber)
- [TotalLunchBreakDurationBeforeOptimNumber](#totallunchbreakdurationbeforeoptimnumber)
- [TotalNonAvlDurationWithGeolcAftOptimNbr](#totalnonavldurationwithgeolcaftoptimnbr)
- [TotalNonAvlDurationWithGeolcBefOptimNbr](#totalnonavldurationwithgeolcbefoptimnbr)
- [TotalNonAvlDurationWoGeolcAftOptimNbr](#totalnonavldurationwogeolcaftoptimnbr)
- [TotalNonAvlDurationWoGeolcBefOptimNbr](#totalnonavldurationwogeolcbefoptimnbr)
- [TotalNumberOfCapacityBasedResourcesCount](#totalnumberofcapacitybasedresourcescount)
- [TotalNumberOfCrewsCount](#totalnumberofcrewscount)
- [TotalNumberOfOptimizableServicesCount](#totalnumberofoptimizableservicescount)
- [TotalNumberOfPinnedServicesCount](#totalnumberofpinnedservicescount)
- [TotalNumberOfRegularResourcesCount](#totalnumberofregularresourcescount)
- [TotalNumberOfSchdServicesAfterOptimCt](#totalnumberofschdservicesafteroptimct)
- [TotalNumberOfSchdServicesBeforeOptimCt](#totalnumberofschdservicesbeforeoptimct)
- [TotalNumberOfServicesWithoutWindowCt](#totalnumberofserviceswithoutwindowct)
- [TotalNumberOfServicesWithWindowCt](#totalnumberofserviceswithwindowct)
- [TotalNumOfSchdApptToPreferredRsrceCt](#totalnumofschdappttopreferredrsrcect)
- [TotalNumOfUnschdCrewAfterOptimCt](#totalnumofunschdcrewafteroptimct)
- [TotalNumOfUnschdCrewBeforeOptimCt](#totalnumofunschdcrewbeforeoptimct)
- [TotalNumOfUnschdRglrRsrceAfterOptimCt](#totalnumofunschdrglrrsrceafteroptimct)
- [TotalNumOfUnschdRglrRsrceBeforeOptimCt](#totalnumofunschdrglrrsrcebeforeoptimct)
- [TotalOvertimeForCrewsNumber](#totalovertimeforcrewsnumber)
- [TotalOvertimeForRegularResourcesNumber](#totalovertimeforregularresourcesnumber)
- [TotalScheduledTimeOnOvertimeAftOptimNbr](#totalscheduledtimeonovertimeaftoptimnbr)
- [TotalScheduledTimeOnOvertimeBefOptimNbr](#totalscheduledtimeonovertimebefoptimnbr)
- [TotalTrvlDistanceFromHomebaseAftOptimNbr](#totaltrvldistancefromhomebaseaftoptimnbr)
- [TotalTrvlDistanceFromHomebaseBefOptimNbr](#totaltrvldistancefromhomebasebefoptimnbr)
- [TotalTrvlDistanceToHomebaseAftOptimNbr](#totaltrvldistancetohomebaseaftoptimnbr)
- [TotalTrvlDistanceToHomebaseBefOptimNbr](#totaltrvldistancetohomebasebefoptimnbr)
- [TotalTrvlDistanceWoHomebaseAftOptimNbr](#totaltrvldistancewohomebaseaftoptimnbr)
- [TotalTrvlDistanceWoHomebaseBefOptimNbr](#totaltrvldistancewohomebasebefoptimnbr)
- [TotalTrvlTimeFromHomebaseAfterOptimNbr](#totaltrvltimefromhomebaseafteroptimnbr)
- [TotalTrvlTimeFromHomebaseBeforeOptimNbr](#totaltrvltimefromhomebasebeforeoptimnbr)
- [TotalTrvlTimeOnRsrceExpenseAftOptimNbr](#totaltrvltimeonrsrceexpenseaftoptimnbr)
- [TotalTrvlTimeOnRsrceExpenseBefOptimNbr](#totaltrvltimeonrsrceexpensebefoptimnbr)
- [TotalTrvlTimeToHomebaseAfterOptimNbr](#totaltrvltimetohomebaseafteroptimnbr)
- [TotalTrvlTimeToHomebaseBeforeOptimNbr](#totaltrvltimetohomebasebeforeoptimnbr)
- [TotalTrvlTimeWoHomeAfterOptimizationNbr](#totaltrvltimewohomeafteroptimizationnbr)
- [TotalTrvlTimeWoHomeBeforeOptimizationNbr](#totaltrvltimewohomebeforeoptimizationnbr)
- [TotalWorkCapacityNumber](#totalworkcapacitynumber)
- [TotalWorkDurationScheduledAfterOptimNbr](#totalworkdurationscheduledafteroptimnbr)
- [TotalWorkDurationScheduledBeforeOptimNbr](#totalworkdurationscheduledbeforeoptimnbr)
- [TotalWorkTimeNumber](#totalworktimenumber)
- [TotNumOfUnschdApptBecauseOfLimitedAvlCt](#totnumofunschdapptbecauseoflimitedavlct)
- [TotNumOfUnschdApptBecauseOfRuleVioCt](#totnumofunschdapptbecauseofrulevioct)
- [TotNumOfUnschdCapacityRsrceAfterOptimCt](#totnumofunschdcapacityrsrceafteroptimct)
- [TotNumOfUnschdCapacityRsrceBeforeOptimCt](#totnumofunschdcapacityrsrcebeforeoptimct)

### AvgRespTimeForApptWithWindowAftOptimNbr

- **Field API Name:** `AvgRespTimeForApptWithWindowAftOptimNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the avg resp time for appt with window aft optim nbr. Do not include currency symbols or commas.

### AvgRespTimeForApptWithWindowBefOptimNbr

- **Field API Name:** `AvgRespTimeForApptWithWindowBefOptimNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the avg resp time for appt with window bef optim nbr. Do not include currency symbols or commas.

### AvgRespTimeForApptWoWindowAftOptimNbr

- **Field API Name:** `AvgRespTimeForApptWoWindowAftOptimNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the avg resp time for appt wo window aft optim nbr. Do not include currency symbols or commas.

### AvgRespTimeForApptWoWindowBefOptimNbr

- **Field API Name:** `AvgRespTimeForApptWoWindowBefOptimNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the avg resp time for appt wo window bef optim nbr. Do not include currency symbols or commas.

### AvgTravelTimeAfterOptimizationNumber

- **Field API Name:** `AvgTravelTimeAfterOptimizationNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the avg travel time after optimization number. Do not include currency symbols or commas.

### AvgTravelTimeBeforeOptimizationNumber

- **Field API Name:** `AvgTravelTimeBeforeOptimizationNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the avg travel time before optimization number. Do not include currency symbols or commas.

### AvgTravelTimeWithoutHomeAfterOptimNbr

- **Field API Name:** `AvgTravelTimeWithoutHomeAfterOptimNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the avg travel time without home after optim nbr. Do not include currency symbols or commas.

### AvgTravelTimeWithoutHomeBeforeOptimNbr

- **Field API Name:** `AvgTravelTimeWithoutHomeBeforeOptimNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the avg travel time without home before optim nbr. Do not include currency symbols or commas.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

### CreatedDate

- **Field API Name:** `CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsDeleted

- **Field API Name:** `IsDeleted__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is deleted (true) or not (false).

### KQ_CreatedById

- **Field API Name:** `KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreatedById

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LastModifiedById

- **Field API Name:** `KQ_LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LastModifiedById

### KQ_ServiceScheduleRequestId

- **Field API Name:** `KQ_ServiceScheduleRequestId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ServiceScheduleRequestId

### KQ_ServiceTerritoryId

- **Field API Name:** `KQ_ServiceTerritoryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ServiceTerritoryId

### LastModifiedById

- **Field API Name:** `LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### NumOfSchdApptToCapacityRsrceAftOptimCt

- **Field API Name:** `NumOfSchdApptToCapacityRsrceAftOptimCt__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the num of schd appt to capacity rsrce aft optim ct. Do not include currency symbols or commas.

### NumOfSchdApptToCapacityRsrceBefOptimCt

- **Field API Name:** `NumOfSchdApptToCapacityRsrceBefOptimCt__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the num of schd appt to capacity rsrce bef optim ct. Do not include currency symbols or commas.

### NumOfSchdApptToCrewAfterOptimCt

- **Field API Name:** `NumOfSchdApptToCrewAfterOptimCt__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the num of schd appt to crew after optim ct. Do not include currency symbols or commas.

### NumOfSchdApptToCrewBeforeOptimCt

- **Field API Name:** `NumOfSchdApptToCrewBeforeOptimCt__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the num of schd appt to crew before optim ct. Do not include currency symbols or commas.

### NumOfSchdApptToPreferredRsrceAfterCt

- **Field API Name:** `NumOfSchdApptToPreferredRsrceAfterCt__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the num of schd appt to preferred rsrce after ct. Do not include currency symbols or commas.

### NumOfSchdApptToPreferredRsrceBeforeCt

- **Field API Name:** `NumOfSchdApptToPreferredRsrceBeforeCt__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the num of schd appt to preferred rsrce before ct. Do not include currency symbols or commas.

### NumOfSchdApptToRglrResourceAfterCt

- **Field API Name:** `NumOfSchdApptToRglrResourceAfterCt__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the num of schd appt to rglr resource after ct. Do not include currency symbols or commas.

### NumOfSchdApptToRglrResourceBeforeCt

- **Field API Name:** `NumOfSchdApptToRglrResourceBeforeCt__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the num of schd appt to rglr resource before ct. Do not include currency symbols or commas.

### ServiceScheduleRequestId

- **Field API Name:** `ServiceScheduleRequestId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ServiceTerritoryId

- **Field API Name:** `ServiceTerritoryId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### SvcSchdRequestTerrSummaryName

- **Field API Name:** `SvcSchdRequestTerrSummaryName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the svc schd request terr summary name.

### SystemModstamp

- **Field API Name:** `SystemModstamp__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last system modification.

### TotalCrewWorkCapacityNumber

- **Field API Name:** `TotalCrewWorkCapacityNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total crew work capacity number. Do not include currency symbols or commas.

### TotalLunchBreakDurationAfterOptimNumber

- **Field API Name:** `TotalLunchBreakDurationAfterOptimNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total lunch break duration after optim number. Do not include currency symbols or commas.

### TotalLunchBreakDurationBeforeOptimNumber

- **Field API Name:** `TotalLunchBreakDurationBeforeOptimNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total lunch break duration before optim number. Do not include currency symbols or commas.

### TotalNonAvlDurationWithGeolcAftOptimNbr

- **Field API Name:** `TotalNonAvlDurationWithGeolcAftOptimNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total non avl duration with geolc aft optim nbr. Do not include currency symbols or commas.

### TotalNonAvlDurationWithGeolcBefOptimNbr

- **Field API Name:** `TotalNonAvlDurationWithGeolcBefOptimNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total non avl duration with geolc bef optim nbr. Do not include currency symbols or commas.

### TotalNonAvlDurationWoGeolcAftOptimNbr

- **Field API Name:** `TotalNonAvlDurationWoGeolcAftOptimNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total non avl duration wo geolc aft optim nbr. Do not include currency symbols or commas.

### TotalNonAvlDurationWoGeolcBefOptimNbr

- **Field API Name:** `TotalNonAvlDurationWoGeolcBefOptimNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total non avl duration wo geolc bef optim nbr. Do not include currency symbols or commas.

### TotalNumberOfCapacityBasedResourcesCount

- **Field API Name:** `TotalNumberOfCapacityBasedResourcesCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of total number of capacity based resourceses for this record.

### TotalNumberOfCrewsCount

- **Field API Name:** `TotalNumberOfCrewsCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of total number of crewses for this record.

### TotalNumberOfOptimizableServicesCount

- **Field API Name:** `TotalNumberOfOptimizableServicesCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of total number of optimizable serviceses for this record.

### TotalNumberOfPinnedServicesCount

- **Field API Name:** `TotalNumberOfPinnedServicesCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of total number of pinned serviceses for this record.

### TotalNumberOfRegularResourcesCount

- **Field API Name:** `TotalNumberOfRegularResourcesCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of total number of regular resourceses for this record.

### TotalNumberOfSchdServicesAfterOptimCt

- **Field API Name:** `TotalNumberOfSchdServicesAfterOptimCt__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total number of schd services after optim ct. Do not include currency symbols or commas.

### TotalNumberOfSchdServicesBeforeOptimCt

- **Field API Name:** `TotalNumberOfSchdServicesBeforeOptimCt__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total number of schd services before optim ct. Do not include currency symbols or commas.

### TotalNumberOfServicesWithoutWindowCt

- **Field API Name:** `TotalNumberOfServicesWithoutWindowCt__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total number of services without window ct. Do not include currency symbols or commas.

### TotalNumberOfServicesWithWindowCt

- **Field API Name:** `TotalNumberOfServicesWithWindowCt__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total number of services with window ct. Do not include currency symbols or commas.

### TotalNumOfSchdApptToPreferredRsrceCt

- **Field API Name:** `TotalNumOfSchdApptToPreferredRsrceCt__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total num of schd appt to preferred rsrce ct. Do not include currency symbols or commas.

### TotalNumOfUnschdCrewAfterOptimCt

- **Field API Name:** `TotalNumOfUnschdCrewAfterOptimCt__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total num of unschd crew after optim ct. Do not include currency symbols or commas.

### TotalNumOfUnschdCrewBeforeOptimCt

- **Field API Name:** `TotalNumOfUnschdCrewBeforeOptimCt__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total num of unschd crew before optim ct. Do not include currency symbols or commas.

### TotalNumOfUnschdRglrRsrceAfterOptimCt

- **Field API Name:** `TotalNumOfUnschdRglrRsrceAfterOptimCt__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total num of unschd rglr rsrce after optim ct. Do not include currency symbols or commas.

### TotalNumOfUnschdRglrRsrceBeforeOptimCt

- **Field API Name:** `TotalNumOfUnschdRglrRsrceBeforeOptimCt__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total num of unschd rglr rsrce before optim ct. Do not include currency symbols or commas.

### TotalOvertimeForCrewsNumber

- **Field API Name:** `TotalOvertimeForCrewsNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total overtime for crews number. Do not include currency symbols or commas.

### TotalOvertimeForRegularResourcesNumber

- **Field API Name:** `TotalOvertimeForRegularResourcesNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total overtime for regular resources number. Do not include currency symbols or commas.

### TotalScheduledTimeOnOvertimeAftOptimNbr

- **Field API Name:** `TotalScheduledTimeOnOvertimeAftOptimNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total scheduled time on overtime aft optim nbr. Do not include currency symbols or commas.

### TotalScheduledTimeOnOvertimeBefOptimNbr

- **Field API Name:** `TotalScheduledTimeOnOvertimeBefOptimNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total scheduled time on overtime bef optim nbr. Do not include currency symbols or commas.

### TotalTrvlDistanceFromHomebaseAftOptimNbr

- **Field API Name:** `TotalTrvlDistanceFromHomebaseAftOptimNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total trvl distance from homebase aft optim nbr. Do not include currency symbols or commas.

### TotalTrvlDistanceFromHomebaseBefOptimNbr

- **Field API Name:** `TotalTrvlDistanceFromHomebaseBefOptimNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total trvl distance from homebase bef optim nbr. Do not include currency symbols or commas.

### TotalTrvlDistanceToHomebaseAftOptimNbr

- **Field API Name:** `TotalTrvlDistanceToHomebaseAftOptimNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total trvl distance to homebase aft optim nbr. Do not include currency symbols or commas.

### TotalTrvlDistanceToHomebaseBefOptimNbr

- **Field API Name:** `TotalTrvlDistanceToHomebaseBefOptimNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total trvl distance to homebase bef optim nbr. Do not include currency symbols or commas.

### TotalTrvlDistanceWoHomebaseAftOptimNbr

- **Field API Name:** `TotalTrvlDistanceWoHomebaseAftOptimNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total trvl distance wo homebase aft optim nbr. Do not include currency symbols or commas.

### TotalTrvlDistanceWoHomebaseBefOptimNbr

- **Field API Name:** `TotalTrvlDistanceWoHomebaseBefOptimNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total trvl distance wo homebase bef optim nbr. Do not include currency symbols or commas.

### TotalTrvlTimeFromHomebaseAfterOptimNbr

- **Field API Name:** `TotalTrvlTimeFromHomebaseAfterOptimNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total trvl time from homebase after optim nbr. Do not include currency symbols or commas.

### TotalTrvlTimeFromHomebaseBeforeOptimNbr

- **Field API Name:** `TotalTrvlTimeFromHomebaseBeforeOptimNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total trvl time from homebase before optim nbr. Do not include currency symbols or commas.

### TotalTrvlTimeOnRsrceExpenseAftOptimNbr

- **Field API Name:** `TotalTrvlTimeOnRsrceExpenseAftOptimNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total trvl time on rsrce expense aft optim nbr. Do not include currency symbols or commas.

### TotalTrvlTimeOnRsrceExpenseBefOptimNbr

- **Field API Name:** `TotalTrvlTimeOnRsrceExpenseBefOptimNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total trvl time on rsrce expense bef optim nbr. Do not include currency symbols or commas.

### TotalTrvlTimeToHomebaseAfterOptimNbr

- **Field API Name:** `TotalTrvlTimeToHomebaseAfterOptimNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total trvl time to homebase after optim nbr. Do not include currency symbols or commas.

### TotalTrvlTimeToHomebaseBeforeOptimNbr

- **Field API Name:** `TotalTrvlTimeToHomebaseBeforeOptimNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total trvl time to homebase before optim nbr. Do not include currency symbols or commas.

### TotalTrvlTimeWoHomeAfterOptimizationNbr

- **Field API Name:** `TotalTrvlTimeWoHomeAfterOptimizationNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total trvl time wo home after optimization nbr. Do not include currency symbols or commas.

### TotalTrvlTimeWoHomeBeforeOptimizationNbr

- **Field API Name:** `TotalTrvlTimeWoHomeBeforeOptimizationNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total trvl time wo home before optimization nbr. Do not include currency symbols or commas.

### TotalWorkCapacityNumber

- **Field API Name:** `TotalWorkCapacityNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total work capacity number. Do not include currency symbols or commas.

### TotalWorkDurationScheduledAfterOptimNbr

- **Field API Name:** `TotalWorkDurationScheduledAfterOptimNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total work duration scheduled after optim nbr. Do not include currency symbols or commas.

### TotalWorkDurationScheduledBeforeOptimNbr

- **Field API Name:** `TotalWorkDurationScheduledBeforeOptimNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total work duration scheduled before optim nbr. Do not include currency symbols or commas.

### TotalWorkTimeNumber

- **Field API Name:** `TotalWorkTimeNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total work time number. Do not include currency symbols or commas.

### TotNumOfUnschdApptBecauseOfLimitedAvlCt

- **Field API Name:** `TotNumOfUnschdApptBecauseOfLimitedAvlCt__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the tot num of unschd appt because of limited avl ct. Do not include currency symbols or commas.

### TotNumOfUnschdApptBecauseOfRuleVioCt

- **Field API Name:** `TotNumOfUnschdApptBecauseOfRuleVioCt__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the tot num of unschd appt because of rule vio ct. Do not include currency symbols or commas.

### TotNumOfUnschdCapacityRsrceAfterOptimCt

- **Field API Name:** `TotNumOfUnschdCapacityRsrceAfterOptimCt__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the tot num of unschd capacity rsrce after optim ct. Do not include currency symbols or commas.

### TotNumOfUnschdCapacityRsrceBeforeOptimCt

- **Field API Name:** `TotNumOfUnschdCapacityRsrceBeforeOptimCt__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the tot num of unschd capacity rsrce before optim ct. Do not include currency symbols or commas.
