---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1141bc093ee08d405ee95fc864e57f6173d4d17b836be93410a1cf3c6ba6329e
title: Depreciation Plan DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-depreciationplandmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-depreciationplandmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f04b7ff573583afc94ed952cf00d97810d95a4a4f4276b68dd0dbf7bead2204f
products:
  - Data 360
---
# Depreciation Plan DMO

Represents the rules and schedule used to calculate the depreciation of an asset over its useful life..

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `DepreciationPlan_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Fields

- [CalculationFrequencyType](#calculationfrequencytype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DepreciationMethodName](#depreciationmethodname)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)

### CalculationFrequencyType

- **Field API Name:** `CalculationFrequencyType__c`
- **Data Type:** TEXT
- **Description:** The frequency for calculating asset depreciation.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DepreciationMethodName

- **Field API Name:** `DepreciationMethodName__c`
- **Data Type:** TEXT
- **Description:** The method used to calculate asset depreciation.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the depreciation plan record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `Name__c`
- **Data Type:** TEXT
- **Description:** The name of the depreciation plan.
