---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9d7aa82fac4b8b13a148676a0cb798e6a7a560c438fa88694d4692b562b217b
title: Route
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/object_mapping_route.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_route.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9de2cf3c8b47e48bee7170dd93651e11a04189e43326fb21efc1d7ee81a9e8e2
products:
  - Consumer Goods
---

# Route



|Managed Package Object|Managed Package Field|Field Name|Field Developer Name|
|---|---|---|---|
|`Route__c`| |Name|`Name`|
|`Route__c`|`Description__c`|Description|`Description`|
|`Route__c`|`Default_Start_Time__c`|Initial Activity Start Time|`InitialActivityStartTm`|
|<ul><li>`Route__c`</li><li>`Trip_List__c`</li></ul>|`Default_User__c`|Assignee|`Assignee`|
|`Route__c`|`Valid_From__c`|Valid From|`ValidFrom`|
|`Route__c`|`Valid_Thru__c`|Valid To|`ValidTo`|
|`Route__c`|`Start_Warehouse__c`|Start Location|`StartLocation`|
|`Route__c`|`End_Warehouse__c`|End Location|`EndLocation`|
|`Route__c`|`Default_Truck__c`|Motor Vehicle|`MotorVehicle`|
|`Route__c`|`Trailer_1__c`|Primary Cargo Unit|`PrimaryCargoUnit`|
|`Route__c`|`Trailer_2__c`|Secondary Cargo Unit|`SecondaryCargoUnit`|
| | |Trip List|`IsTripList`|
|`Trip_List__c`|`Type__c`|Frequency|`Frequency`|
| | |Usage Type|`UsageType`|
|`Route__c`|`Sales_Org__c`|Internal Organization Unit|`InternalOrganizationUnit`|

**Deprecated Fields**

|Managed Package Object|Managed Package Field|
|---|---|
|`Route_Template__c`|`Tour_Template__c`|
|`Trip_List__c`|`Responsible__c`|
| |`RouteType`|
|`Route_Template__c`|`Visit_Template__c`|
|`Route__c`|`Description_Language_1__c`|
|`Route__c`|`Description_Language_2__c`|
|`Route__c`|`Description_Language_3__c`|
|`Route__c`|`Description_Language_4__c`|
