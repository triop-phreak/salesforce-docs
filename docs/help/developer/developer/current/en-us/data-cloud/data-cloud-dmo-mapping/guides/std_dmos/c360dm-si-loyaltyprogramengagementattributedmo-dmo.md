---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9cfd959d3475c1fcdb76d6db717067826ccf93f41ceb7b5db40da6ac38cf420a
title: Loyalty Program Engagement Attribute DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-loyaltyprogramengagementattributedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogramengagementattributedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 77dc1c06565ef92f1f9c614f9fb112237b47bdc8b910dc2e3dad7176916a82d1
products:
  - Data 360
---
# Loyalty Program Engagement Attribute DMO

## Object Properties

**Object API Name:** `ssot__LoyaltyProgramEngagementAttribute__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AttributeStatus](#attributestatus)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DefaultValueText](#defaultvaluetext)
- [Description](#description)
- [EndDate](#enddate)
- [EngagementType](#engagementtype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsAttrValCreatedPerPeriod](#isattrvalcreatedperperiod)
- [KQ_Id](#kq_id)
- [LoyaltyProgramId](#loyaltyprogramid)
- [MaximumResetCountPerPeriod](#maximumresetcountperperiod)
- [Name](#name)
- [ResetValueOnText](#resetvalueontext)
- [ShouldOverwriteAttributeCurrentValue](#shouldoverwriteattributecurrentvalue)
- [StartDate](#startdate)
- [TargetValueText](#targetvaluetext)
- [ValueResetFrequency](#valueresetfrequency)
- [ValueType](#valuetype)

### AttributeStatus

- **Field API Name:** `ssot__AttributeStatus__c`
- **Data Type:** TEXT
- **Description:** The current status of the engagement attribute.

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

### DefaultValueText

- **Field API Name:** `ssot__DefaultValueText__c`
- **Data Type:** TEXT
- **Description:** The default value for the loyalty program engagement attribute.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of the engagement attribute.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when the record or activity ended.

### EngagementType

- **Field API Name:** `ssot__EngagementType__c`
- **Data Type:** TEXT
- **Description:** The type of engagement attribute.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this LoyaltyProgramEngagementAttribute record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsAttrValCreatedPerPeriod

- **Field API Name:** `ssot__IsAttrValCreatedPerPeriod__c`
- **Data Type:** TEXT
- **Description:** Whether the loyalty program engagement attribute is attr val created per period (true) or not (false).

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LoyaltyProgramId

- **Field API Name:** `ssot__LoyaltyProgramId__c`
- **Data Type:** TEXT
- **Description:** The loyalty program that's related to the loyalty program engagement attribute.

### MaximumResetCountPerPeriod

- **Field API Name:** `ssot__MaximumResetCountPerPeriod__c`
- **Data Type:** DOUBLE
- **Description:** The number of times the current value of an engagement attribute can be reset.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the engagement attribute.

### ResetValueOnText

- **Field API Name:** `ssot__ResetValueOnText__c`
- **Data Type:** TEXT
- **Description:** The day of the week or month on which the member's engagement attribute value is reset based on the reset frequency.

### ShouldOverwriteAttributeCurrentValue

- **Field API Name:** `ssot__ShouldOverwriteAttributeCurrentValue__c`
- **Data Type:** TEXT
- **Description:** Whether the associated member's current value is overwritten every period.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when the record or activity began.

### TargetValueText

- **Field API Name:** `ssot__TargetValueText__c`
- **Data Type:** TEXT
- **Description:** The attribute value that the loyalty program member must reach to qualify for rewards of the engagement attribute.

### ValueResetFrequency

- **Field API Name:** `ssot__ValueResetFrequency__c`
- **Data Type:** TEXT
- **Description:** The frequency at which the loyalty program member's engagement attribute value is reset.

### ValueType

- **Field API Name:** `ssot__ValueType__c`
- **Data Type:** TEXT
- **Description:** The data type of the engagement attribute.
