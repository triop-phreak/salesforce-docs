---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d4757e8498a6bd7ba0f8b6e67237d459b4dbc2e635eae64d08ae45cda9ee18d
title: Estmt Energy Use Criteria DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-estmtenergyusecriteriadmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-estmtenergyusecriteriadmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51336d62da0697593687014e7640cf185d7a5967f42678cd7b529d84cf7c36f0
products:
  - Data 360
---
# Estmt Energy Use Criteria DMO

Represents the criteria used to estimate energy use.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `EstmtEnergyUseCriteria_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ConditionTxt](#conditiontxt)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EstmtEnergyUseCriteriaName](#estmtenergyusecriterianame)
- [FillMethodCd](#fillmethodcd)
- [FrequencyCd](#frequencycd)
- [FuelType](#fueltype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [ObjectDeveloperNameCd](#objectdevelopernamecd)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ConditionTxt

- **Field API Name:** `ConditionTxt__c`
- **Data Type:** TEXT
- **Description:** The conditions that determine how the estimated energy use records are generated.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EstmtEnergyUseCriteriaName

- **Field API Name:** `EstmtEnergyUseCriteriaName__c`
- **Data Type:** TEXT
- **Description:** The name of the estimated energy use criteria record.

### FillMethodCd

- **Field API Name:** `FillMethodCd__c`
- **Data Type:** TEXT
- **Description:** The method used to generate the estimated energy use records.

### FrequencyCd

- **Field API Name:** `FrequencyCd__c`
- **Data Type:** TEXT
- **Description:** How often the estimated energy use records are generated.

### FuelType

- **Field API Name:** `FuelType__c`
- **Data Type:** TEXT
- **Description:** The type of fuel that the estimated energy use records are generated for.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the estimated energy use criteria record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### ObjectDeveloperNameCd

- **Field API Name:** `ObjectDeveloperNameCd__c`
- **Data Type:** TEXT
- **Description:** The developer name of the emissions environmental source object that the estimated energy use records are generated for.
