---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 384ff06753166a687d2489ec8fe19ee22a6ce96086e8c0497ac26a30a696f5bc
title: Worker Compensation Coverage Class DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-workercompensationcoverageclassdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-workercompensationcoverageclassdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6c6acaf2b48f94d88dd479056a88ef06b6fed6f82e6c129e310f8f9ba33a271
products:
  - Data 360
---
# Worker Compensation Coverage Class DMO

## Object Properties

**Object API Name:** `ssot__WorkerCompensationCoverageClass__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **InsurancePolicyId** has a FOREIGNKEY relationship with the [Insurance Policy DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-insurancepolicydmo-dmo.md) `Id` field.
- **InsurancePolicyCoverageId** has a FOREIGNKEY relationship with the [Insurance Policy Coverage DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-insurancepolicycoveragedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InsurancePolicyCoverageId](#insurancepolicycoverageid)
- [InsurancePolicyId](#insurancepolicyid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_InsurancePolicyCoverageId](#kq_insurancepolicycoverageid)
- [KQ_InsurancePolicyId](#kq_insurancepolicyid)
- [Name](#name)
- [PremiumAmount](#premiumamount)
- [TotalExposureAmount](#totalexposureamount)
- [WorkerCompensationClass](#workercompensationclass)
- [WorkerCount](#workercount)
- [WorkerLocationId](#workerlocationid)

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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this WorkerCompensationCoverageClass record. Maximum size is 15 characters.

### InsurancePolicyCoverageId

- **Field API Name:** `ssot__InsurancePolicyCoverageId__c`
- **Data Type:** TEXT
- **Description:** Associated Insurance Policy Coverage.

### InsurancePolicyId

- **Field API Name:** `ssot__InsurancePolicyId__c`
- **Data Type:** TEXT
- **Description:** Required. The unique identifier of the related Insurance Policy record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_InsurancePolicyCoverageId

- **Field API Name:** `KQ_InsurancePolicyCoverageId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for InsurancePolicyCoverageId

### KQ_InsurancePolicyId

- **Field API Name:** `KQ_InsurancePolicyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for InsurancePolicyId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the worker compensation coverage class.

### PremiumAmount

- **Field API Name:** `ssot__PremiumAmount__c`
- **Data Type:** DOUBLE
- **Description:** The premium amount for the worker compensation coverage class.

### TotalExposureAmount

- **Field API Name:** `ssot__TotalExposureAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total exposure amount for the worker compensation coverage class.

### WorkerCompensationClass

- **Field API Name:** `ssot__WorkerCompensationClass__c`
- **Data Type:** TEXT
- **Description:** Example: 1860 Abrasive Paper or Cloth Preparation, 1748 Abrasive Wheel Mfg. & Drivers, 1701 Abrasive Wheel Mfg. & Drivers.

### WorkerCount

- **Field API Name:** `ssot__WorkerCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of workers for the worker compensation coverage class.

### WorkerLocationId

- **Field API Name:** `ssot__WorkerLocationId__c`
- **Data Type:** TEXT
- **Description:** This is a One to One (1:1) relationship field. WorkerCompensationCoverageClasses is the relationship name and Account Location is the referenced object. Maximum size is 15 characters.
