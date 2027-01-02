---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 323e431f8d796558dda1446288feb1c0a51d425a2f83beda23193d51fd5c2e68
title: Care Program Enrollee Status Period DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-careprogramenrolleestatusperioddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramenrolleestatusperioddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c4cfb2d40b99d8f2d210747778da102bd2faf2f15fed06846f20b67ef3c02e0
products:
  - Data 360
---
# Care Program Enrollee Status Period DMO

## Object Properties

**Object API Name:** `ssot__CareProgramEnrolleeStatusPeriod__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CareProgramEnrolleeId** has a FOREIGNKEY relationship with the [Care Program Enrollee DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramenrolleedmo-dmo.md) `Id` field.


## Fields

- [CareProgramEnrolleeId](#careprogramenrolleeid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveEndDateTime](#effectiveenddatetime)
- [EffectiveStartDateTime](#effectivestartdatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CareProgramEnrolleeId](#kq_careprogramenrolleeid)
- [KQ_Id](#kq_id)
- [Status](#status)
- [StatusReason](#statusreason)

### CareProgramEnrolleeId

- **Field API Name:** `ssot__CareProgramEnrolleeId__c`
- **Data Type:** TEXT
- **Description:** Care program Enrollee to which the state Period record corresponds to.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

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
- **Description:** Effective End Date of the role.

### EffectiveStartDateTime

- **Field API Name:** `ssot__EffectiveStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** Effective Start Date of the role.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CareProgramEnrolleeStatusPeriod record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CareProgramEnrolleeId

- **Field API Name:** `KQ_CareProgramEnrolleeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareProgramEnrolleeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** State of the Care Program Enrollee.

### StatusReason

- **Field API Name:** `ssot__StatusReason__c`
- **Data Type:** TEXT
- **Description:** Reason for change in status.
