---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70251214fc09ac90472f5f3a009494bc5ec32a82bf005247785bc134203c3fd4
title: Benefit Schedule DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-benefitscheduledmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitscheduledmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0fbbde13bb7ab28018b88bd9f1cf06fb6b05b56f2a50f0ec8ec5d0092d887e5d
products:
  - Data 360
---
# Benefit Schedule DMO

## Object Properties

**Object API Name:** `ssot__BenefitSchedule__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **BenefitId** has a FOREIGNKEY relationship with the [Program Benefit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programbenefitdmo-dmo.md) `Id` field.


## Fields

- [BenefitId](#benefitid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DefaultBenefitQuantity](#defaultbenefitquantity)
- [FirstSessionEndDateTime](#firstsessionenddatetime)
- [FirstSessionStartDateTime](#firstsessionstartdatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_BenefitId](#kq_benefitid)
- [KQ_Id](#kq_id)
- [MaximumParticipantCount](#maximumparticipantcount)
- [Name](#name)

### BenefitId

- **Field API Name:** `ssot__BenefitId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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

### DefaultBenefitQuantity

- **Field API Name:** `ssot__DefaultBenefitQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The default quantity of the benefit that's provided within a session of benefit schedule.

### FirstSessionEndDateTime

- **Field API Name:** `ssot__FirstSessionEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the first session ends on the benefit schedule.

### FirstSessionStartDateTime

- **Field API Name:** `ssot__FirstSessionStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the first session begins in the benefit schedule.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Id of the benefit schedule record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_BenefitId

- **Field API Name:** `KQ_BenefitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BenefitId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### MaximumParticipantCount

- **Field API Name:** `ssot__MaximumParticipantCount__c`
- **Data Type:** DOUBLE
- **Description:** The maximum number of participants in a session.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the benefit schedule.
