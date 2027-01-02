---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b61ed6b8483f6c8ee8916aa80827c17d80432549df4128c4248d13972bc7d14
title: Coverage Benefit Item Limit DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-coveragebenefititemlimitdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-coveragebenefititemlimitdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e57238de611393b6183b344d6ae96fdb63221e1630694ffb3a3e35f0244a893
products:
  - Data 360
---
# Coverage Benefit Item Limit DMO

## Object Properties

**Object API Name:** `ssot__CoverageBenefitItemLimit__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CoverageBenefitItemId** has a FOREIGNKEY relationship with the [Coverage Benefit Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-coveragebenefititemdmo-dmo.md) `Id` field.
- **CareLimitTypeId** has a FOREIGNKEY relationship with the [Care Limit Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-carelimittypedmo-dmo.md) `Id` field.


## Fields

- [AllowedLimitNumber](#allowedlimitnumber)
- [AppliedLimitNumber](#appliedlimitnumber)
- [CareLimitTypeId](#carelimittypeid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CoverageBenefitItemId](#coveragebenefititemid)
- [CoverageLevel](#coveragelevel)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CareLimitTypeId](#kq_carelimittypeid)
- [KQ_CoverageBenefitItemId](#kq_coveragebenefititemid)
- [KQ_Id](#kq_id)
- [LimitNoteText](#limitnotetext)
- [Name](#name)
- [NetworkType](#networktype)
- [PriorityOrderNumber](#priorityordernumber)
- [TermType](#termtype)

### AllowedLimitNumber

- **Field API Name:** `ssot__AllowedLimitNumber__c`
- **Data Type:** TEXT
- **Description:** Maximum amount that's  paid for the service.

### AppliedLimitNumber

- **Field API Name:** `ssot__AppliedLimitNumber__c`
- **Data Type:** TEXT
- **Description:** Specifies whether the benefit was claimed.

### CareLimitTypeId

- **Field API Name:** `ssot__CareLimitTypeId__c`
- **Data Type:** TEXT
- **Description:** Specifies whether the limit is a required payment or excluded service.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CoverageBenefitItemId

- **Field API Name:** `ssot__CoverageBenefitItemId__c`
- **Data Type:** TEXT
- **Description:** Specific service covered by the insurance plan.

### CoverageLevel

- **Field API Name:** `ssot__CoverageLevel__c`
- **Data Type:** TEXT
- **Description:** Defines the persons eligible for the benefit item.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CoverageBenefitItemLimit record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CareLimitTypeId

- **Field API Name:** `KQ_CareLimitTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareLimitTypeId

### KQ_CoverageBenefitItemId

- **Field API Name:** `KQ_CoverageBenefitItemId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CoverageBenefitItemId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LimitNoteText

- **Field API Name:** `ssot__LimitNoteText__c`
- **Data Type:** TEXT
- **Description:** General information about the limit.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Coverage Benefit Item Limit.

### NetworkType

- **Field API Name:** `ssot__NetworkType__c`
- **Data Type:** TEXT
- **Description:** Specifies whether the provider is eligible for reimbursement.

### PriorityOrderNumber

- **Field API Name:** `ssot__PriorityOrderNumber__c`
- **Data Type:** DOUBLE
- **Description:** This limit's position in the sequence for calculating limits.

### TermType

- **Field API Name:** `ssot__TermType__c`
- **Data Type:** TEXT
- **Description:** The type of time period during which the benefit item is available.
