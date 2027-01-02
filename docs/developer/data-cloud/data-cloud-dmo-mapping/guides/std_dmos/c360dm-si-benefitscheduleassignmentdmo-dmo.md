---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2f20b23687cc07b3c364f9faaecdcfeac8115ab4aa253adcd46f07ea60aa314
title: Benefit Schedule Assignment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-benefitscheduleassignmentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitscheduleassignmentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d294f1fe025ebefdc275528b02e9a8e50197c0a5a18a78c4710f3b7d9d7e0cf0
products:
  - Data 360
---
# Benefit Schedule Assignment DMO

## Object Properties

**Object API Name:** `ssot__BenefitScheduleAssignment__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **BenefitScheduleId** has a FOREIGNKEY relationship with the [Benefit Schedule DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitscheduledmo-dmo.md) `Id` field.
- **BenefitAssignmentId** has a FOREIGNKEY relationship with the [Benefit Assignment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitassignmentdmo-dmo.md) `Id` field.


## Fields

- [BenefitAssignmentId](#benefitassignmentid)
- [BenefitScheduleId](#benefitscheduleid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDateTime](#enddatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_BenefitAssignmentId](#kq_benefitassignmentid)
- [KQ_BenefitScheduleId](#kq_benefitscheduleid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [StartDateTime](#startdatetime)

### BenefitAssignmentId

- **Field API Name:** `ssot__BenefitAssignmentId__c`
- **Data Type:** TEXT
- **Description:** The benefit assignment associated with the benefit schedule.

### BenefitScheduleId

- **Field API Name:** `ssot__BenefitScheduleId__c`
- **Data Type:** TEXT
- **Description:** The benefit schedule to which the benefit participants are being assigned.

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
- **Description:** The end date and time of the participant's assignment to the benefit schedule.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this BenefitScheduleAssignment record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_BenefitAssignmentId

- **Field API Name:** `KQ_BenefitAssignmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BenefitAssignmentId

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
- **Description:** Name of the Benefit Schedule Assignment.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The start date and time of the participant's assignment to the benefit schedule.
