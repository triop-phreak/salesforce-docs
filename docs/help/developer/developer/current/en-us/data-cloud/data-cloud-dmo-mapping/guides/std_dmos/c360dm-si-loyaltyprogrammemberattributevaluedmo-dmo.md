---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 65c101ccd267564252e64b30482556c3c12704917a1c9e6b36d9ab6c8ec8b50e
title: Loyalty Program Member Attribute Value DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-loyaltyprogrammemberattributevaluedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrammemberattributevaluedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 520b44d79d761ac69fa18591fdc9dca3fed4ffff6d94587ad6b6ceac302b52b6
products:
  - Data 360
---
# Loyalty Program Member Attribute Value DMO

## Object Properties

**Object API Name:** `ssot__LoyaltyProgramMemberAttributeValue__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LoyaltyProgramMemberId** has a FOREIGNKEY relationship with the [Loyalty Program Member DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrammemberdmo-dmo.md) `Id` field.
- **LoyaltyPgmEngmtAttributeId** has a FOREIGNKEY relationship with the [Loyalty Program Engagement Attribute DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogramengagementattributedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CumulativeValueNumber](#cumulativevaluenumber)
- [CurrentValueText](#currentvaluetext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDate](#enddate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_LoyaltyPgmEngmtAttributeId](#kq_loyaltypgmengmtattributeid)
- [KQ_LoyaltyProgramMemberId](#kq_loyaltyprogrammemberid)
- [LastResetDate](#lastresetdate)
- [LoyaltyPgmEngmtAttributeId](#loyaltypgmengmtattributeid)
- [LoyaltyProgramMemberId](#loyaltyprogrammemberid)
- [Name](#name)
- [ResetCount](#resetcount)
- [StartDate](#startdate)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CumulativeValueNumber

- **Field API Name:** `ssot__CumulativeValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** The cumulative value achieved by a loyalty program member for the related loyalty program engagement attribute across all the periods.

### CurrentValueText

- **Field API Name:** `ssot__CurrentValueText__c`
- **Data Type:** TEXT
- **Description:** The value achieved by a loyalty program member for the related loyalty program member engagement attribute in during a specific period.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when the record or activity ended.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this LoyaltyProgramMemberAttributeValue record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LoyaltyPgmEngmtAttributeId

- **Field API Name:** `KQ_LoyaltyPgmEngmtAttributeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyPgmEngmtAttributeId

### KQ_LoyaltyProgramMemberId

- **Field API Name:** `KQ_LoyaltyProgramMemberId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyProgramMemberId

### LastResetDate

- **Field API Name:** `ssot__LastResetDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last reset date.

### LoyaltyPgmEngmtAttributeId

- **Field API Name:** `ssot__LoyaltyPgmEngmtAttributeId__c`
- **Data Type:** TEXT
- **Description:** The loyalty program engagement attribute that's related to the loyalty program member engagement attribute value.

### LoyaltyProgramMemberId

- **Field API Name:** `ssot__LoyaltyProgramMemberId__c`
- **Data Type:** TEXT
- **Description:** The loyalty program member that's related to the loyalty program member engagement attribute value.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the loyalty program engagements attribute related to the loyalty program member engagement attribute value.

### ResetCount

- **Field API Name:** `ssot__ResetCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of times the current value of the engagement attribute is reset.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when the record or activity began.
