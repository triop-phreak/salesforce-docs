---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85ddce408501197dfd00432b8aeac2af92ec9ec21b5bf04fa5803b2bf32799c5
title: Asset Performance Summary DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-assetperformancesummarydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetperformancesummarydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 944e11be9ba11b81572d8c8953f6b2c3c25d795c2b537a93d5d8abec5eb27064
products:
  - Data 360
---
# Asset Performance Summary DMO

## Object Properties

**Object API Name:** `ssot__AssetPerformanceSummary__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AssetCategory](#assetcategory)
- [AssetId](#assetid)
- [AssetUniqueId](#assetuniqueid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CriticalEventCount](#criticaleventcount)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveEndDateTime](#effectiveenddatetime)
- [EffectiveStartDateTime](#effectivestartdatetime)
- [FaultEventCount](#faulteventcount)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [OperatorViolationCount](#operatorviolationcount)
- [ShiftCount](#shiftcount)
- [TelematicsProviderId](#telematicsproviderid)

### AssetCategory

- **Field API Name:** `ssot__AssetCategory__c`
- **Data Type:** TEXT
- **Description:** The type of the Asset for which telematics data is being captured, possbile values are: Vehicle, Generator, Airplane, Harvester.

### AssetId

- **Field API Name:** `ssot__AssetId__c`
- **Data Type:** TEXT
- **Description:** The salesforce asset id which is associated with the asset operation record.

### AssetUniqueId

- **Field API Name:** `ssot__AssetUniqueId__c`
- **Data Type:** TEXT
- **Description:** The Id of the telematics data provider.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CriticalEventCount

- **Field API Name:** `ssot__CriticalEventCount__c`
- **Data Type:** DOUBLE
- **Description:** The count of the number of critical events.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EffectiveEndDateTime

- **Field API Name:** `ssot__EffectiveEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The end date and time of events for which performance is considered.

### EffectiveStartDateTime

- **Field API Name:** `ssot__EffectiveStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The start date and time of events for which performance is considered.

### FaultEventCount

- **Field API Name:** `ssot__FaultEventCount__c`
- **Data Type:** DOUBLE
- **Description:** The count of the number of fault events.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this AssetPerformanceSummary record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### OperatorViolationCount

- **Field API Name:** `ssot__OperatorViolationCount__c`
- **Data Type:** DOUBLE
- **Description:** The count of the number of operator violations.

### ShiftCount

- **Field API Name:** `ssot__ShiftCount__c`
- **Data Type:** DOUBLE
- **Description:** The count of the number of shifts.

### TelematicsProviderId

- **Field API Name:** `ssot__TelematicsProviderId__c`
- **Data Type:** TEXT
- **Description:** The Id of the telematics data provider.
