---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88b190470dc31e0f4b04364d501e3120da0f657d1282251e025438e7f7448d13
title: Rebate Program Rbt Typ Benefit DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-rebateprogramrbttypbenefitdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rebateprogramrbttypbenefitdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 755c3d33a3f1915df8edd7338b5cb44dbd92a89ead180c55fd5bcf8f5f237d9f
products:
  - Data 360
---
# Rebate Program Rbt Typ Benefit DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `RebateProgramRbtTypBenefit_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **ProgramRebateTypeId** has a FOREIGNKEY relationship with the [Rebate Program Rebate Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rebateprogramrebatetypedmo-dmo.md) `Id` field.


## Fields

- [BenefitName](#benefitname)
- [BenefitType](#benefittype)
- [BenefitValueNumber](#benefitvaluenumber)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveEndDate](#effectiveenddate)
- [EffectiveStartDate](#effectivestartdate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ProductId](#kq_productid)
- [KQ_ProgramRebateTypeId](#kq_programrebatetypeid)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [MaximumMeasureFieldValueNumber](#maximummeasurefieldvaluenumber)
- [MaximumQualifyingValueNumber](#maximumqualifyingvaluenumber)
- [MinimumQualifyingValueNumber](#minimumqualifyingvaluenumber)
- [ProductId](#productid)
- [ProgramRebateTypeId](#programrebatetypeid)
- [Status](#status)

### BenefitName

- **Field API Name:** `BenefitName__c`
- **Data Type:** TEXT
- **Description:** Name of the qualification. E.g Tier 1/2/3, Gold/Silver

### BenefitType

- **Field API Name:** `BenefitType__c`
- **Data Type:** TEXT
- **Description:** Type of the benefit tier

### BenefitValueNumber

- **Field API Name:** `BenefitValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** Rebate benefit at a level. E.g. 3%, 3000$

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** Audit Column

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EffectiveEndDate

- **Field API Name:** `EffectiveEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date until when the program rebate type benefit is effective.

### EffectiveStartDate

- **Field API Name:** `EffectiveStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date from when the program rebate type benefit is effective.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### KQ_ProgramRebateTypeId

- **Field API Name:** `KQ_ProgramRebateTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProgramRebateTypeId

### LastModifiedDateTime

- **Field API Name:** `LastModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** Audit Column

### MaximumMeasureFieldValueNumber

- **Field API Name:** `MaximumMeasureFieldValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** The maximum measure value used for calculating benefit values. It is based on the measure type of the associated rebate type.

### MaximumQualifyingValueNumber

- **Field API Name:** `MaximumQualifyingValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** Upper limit of quantity/revenue at a level

### MinimumQualifyingValueNumber

- **Field API Name:** `MinimumQualifyingValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** Minimum quantity/revenue required to qualify to a level

### ProductId

- **Field API Name:** `ProductId__c`
- **Data Type:** TEXT
- **Description:** Added to support Product Based Aggregation OOB. Augmenting Product attribute to Program Rebate Type Benefit entity will allow defining the min and max qualifying ranges for the products that are part of the new Product wise totals aggregate object entity.

### ProgramRebateTypeId

- **Field API Name:** `ProgramRebateTypeId__c`
- **Data Type:** TEXT
- **Description:** Related Program Rebate Type

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** Status of Program Rebate Type Benefit
