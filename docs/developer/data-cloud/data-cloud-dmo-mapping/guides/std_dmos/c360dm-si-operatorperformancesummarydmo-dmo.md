---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 820ff3be72e252845a01af22aaa8efea00b232157d8d77479a442ddf69aad623
title: Operator Performance Summary DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-operatorperformancesummarydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-operatorperformancesummarydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5fb243e254f13c75b6d85e6140f6ffa9955c52587c656d9336a0542e8a2b21be
products:
  - Data 360
---
# Operator Performance Summary DMO

## Object Properties

**Object API Name:** `ssot__OperatorPerformanceSummary__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContactId](#contactid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveEndDateTime](#effectiveenddatetime)
- [EffectiveStartDateTime](#effectivestartdatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [OperatorId](#operatorid)
- [ShiftCount](#shiftcount)
- [TelematicsProviderId](#telematicsproviderid)
- [ViolationCount](#violationcount)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContactId

- **Field API Name:** `ssot__ContactId__c`
- **Data Type:** TEXT
- **Description:** The Id of the contact who is an asset operator.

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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this OperatorPerformanceSummary record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### OperatorId

- **Field API Name:** `ssot__OperatorId__c`
- **Data Type:** TEXT
- **Description:** The id of the operator who is operating on the asset.

### ShiftCount

- **Field API Name:** `ssot__ShiftCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of shifts attended by the asset operator.

### TelematicsProviderId

- **Field API Name:** `ssot__TelematicsProviderId__c`
- **Data Type:** TEXT
- **Description:** The Id of the telematics data provider.

### ViolationCount

- **Field API Name:** `ssot__ViolationCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of violations attended by the asset operator.
