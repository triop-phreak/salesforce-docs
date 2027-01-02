---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8882b5922cf8320a04100ccafc8b46c4cd9a5aa45da7ece43ebf6fb168a5e744
title: Benefit Session DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-benefitsessiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitsessiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ea13143869f4ab3332a30ac91c2934e5f03448869af5243eae196b611712243
products:
  - Data 360
---
# Benefit Session DMO

## Object Properties

**Object API Name:** `ssot__BenefitSession__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **BenefitScheduleId** has a FOREIGNKEY relationship with the [Benefit Schedule DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitscheduledmo-dmo.md) `Id` field.


## Fields

- [AbsenteeCount](#absenteecount)
- [AttendanceRate](#attendancerate)
- [AttendeeCount](#attendeecount)
- [BenefitScheduleId](#benefitscheduleid)
- [BenefitSessionStatus](#benefitsessionstatus)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDateTime](#enddatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_BenefitScheduleId](#kq_benefitscheduleid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [StartDateTime](#startdatetime)

### AbsenteeCount

- **Field API Name:** `AbsenteeCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of absentees for this record.

### AttendanceRate

- **Field API Name:** `AttendanceRate__c`
- **Data Type:** PERCENT
- **Description:** Plain number percentage value representing the attendance rate.

### AttendeeCount

- **Field API Name:** `AttendeeCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of attendees for this record.

### BenefitScheduleId

- **Field API Name:** `ssot__BenefitScheduleId__c`
- **Data Type:** TEXT
- **Description:** The identifier of the benefit schedule that's associated with the benefit session.

### BenefitSessionStatus

- **Field API Name:** `ssot__BenefitSessionStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the benefit session.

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

### EndDateTime

- **Field API Name:** `ssot__EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The end date and time of the benefit session.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this BenefitSession record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_BenefitScheduleId

- **Field API Name:** `KQ_BenefitScheduleId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BenefitScheduleId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the benefit schedule.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The start date and time of the benefit session.
