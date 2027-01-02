---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f3ce8388b63f5dd107aeaae90ed81c4aaaf4a8d1bdd4b5ea90501365ad959db
title: Energy Attr Credit Dstr DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-energyattrcreditdstrdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-energyattrcreditdstrdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0aedd3c8cac2167b211002db76e9038ebac60a0711dcf90a5a2311960fc96866
products:
  - Data 360
---
# Energy Attr Credit Dstr DMO

Represents a junction between energy attribute credits and stationary asset energy use indicating the quantity of credits distributed for a specific energy use.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `EnergyAttrCreditDstr_std__dlm`  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **EnergyAttrCertCreditId** has a FOREIGNKEY relationship with the [Energy Attr Cert Credit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-energyattrcertcreditdmo-dmo.md) `Id` field.
- **StnryAssetEnergyUseId** has a FOREIGNKEY relationship with the [Stationary Asset Energy Use DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stationaryassetenergyusedmo-dmo.md) `Id` field.


## Fields

- [AllocationDatetime](#allocationdatetime)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CleanEnergyType](#cleanenergytype)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EnergyAttrCertCreditId](#energyattrcertcreditid)
- [EnergyAttrCreditDstrName](#energyattrcreditdstrname)
- [EnrgyAttrCrAllocCostAmt](#enrgyattrcralloccostamt)
- [EnrgyAttrCreditsAllocInKwhNbr](#enrgyattrcreditsallocinkwhnbr)
- [EnrgyAttrCreditsAllocInMwhNbr](#enrgyattrcreditsallocinmwhnbr)
- [EnrgyAttrCreditsAllocNbr](#enrgyattrcreditsallocnbr)
- [EnrgyAttrCreditsUnit](#enrgyattrcreditsunit)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_EnergyAttrCertCreditId](#kq_energyattrcertcreditid)
- [KQ_Id](#kq_id)
- [KQ_StnryAssetEnergyUseId](#kq_stnryassetenergyuseid)
- [StnryAssetEnergyUseId](#stnryassetenergyuseid)

### AllocationDatetime

- **Field API Name:** `AllocationDatetime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the allocation datetime.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CleanEnergyType

- **Field API Name:** `CleanEnergyType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the clean energy type.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EnergyAttrCertCreditId

- **Field API Name:** `EnergyAttrCertCreditId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EnergyAttrCreditDstrName

- **Field API Name:** `EnergyAttrCreditDstrName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the energy attr credit dstr name.

### EnrgyAttrCrAllocCostAmt

- **Field API Name:** `EnrgyAttrCrAllocCostAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the enrgy attr cr alloc cost amt. Do not include currency symbols or commas.

### EnrgyAttrCreditsAllocInKwhNbr

- **Field API Name:** `EnrgyAttrCreditsAllocInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the enrgy attr credits alloc in kwh nbr. Do not include currency symbols or commas.

### EnrgyAttrCreditsAllocInMwhNbr

- **Field API Name:** `EnrgyAttrCreditsAllocInMwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the enrgy attr credits alloc in mwh nbr. Do not include currency symbols or commas.

### EnrgyAttrCreditsAllocNbr

- **Field API Name:** `EnrgyAttrCreditsAllocNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the enrgy attr credits alloc nbr. Do not include currency symbols or commas.

### EnrgyAttrCreditsUnit

- **Field API Name:** `EnrgyAttrCreditsUnit__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the enrgy attr credits unit.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_EnergyAttrCertCreditId

- **Field API Name:** `KQ_EnergyAttrCertCreditId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EnergyAttrCertCreditId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_StnryAssetEnergyUseId

- **Field API Name:** `KQ_StnryAssetEnergyUseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for StnryAssetEnergyUseId

### StnryAssetEnergyUseId

- **Field API Name:** `StnryAssetEnergyUseId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
