---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 89a551871864cbbf990b33bb55baeb084f7c1e428300d6e35f5457b251363313
title: Hcp Network Contract DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-hcpnetworkcontractdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-hcpnetworkcontractdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da2a8bae6eb62b39e495f0d7b2a9e05491b46f0b95fcab19791a283e0777835d
products:
  - Data 360
---
# Hcp Network Contract DMO

Represents a contract between a payer, provider network, and a facility.

Ex. Contract with 1 or more Network(s) with 1 or more Provider Group(s) (for telehealth or mobile clinic use cases), or 1 or more Location(s) (for fixed physical location).

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `HcpNetworkContract_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ContractId** has a FOREIGNKEY relationship with the [Contract DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contractdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContractId](#contractid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveStartDate](#effectivestartdate)
- [EfffectiveEndDate](#efffectiveenddate)
- [HealthcarePayerNetworkId](#healthcarepayernetworkid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ContractId](#kq_contractid)
- [KQ_Id](#kq_id)
- [ProviderNetworkContractName](#providernetworkcontractname)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContractId

- **Field API Name:** `ContractId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EffectiveStartDate

- **Field API Name:** `EffectiveStartDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the effective start date in the YYYY-MM-DD format.

### EfffectiveEndDate

- **Field API Name:** `EfffectiveEndDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the efffective end date in the YYYY-MM-DD format.

### HealthcarePayerNetworkId

- **Field API Name:** `HealthcarePayerNetworkId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ContractId

- **Field API Name:** `KQ_ContractId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContractId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### ProviderNetworkContractName

- **Field API Name:** `ProviderNetworkContractName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the provider network contract name.
