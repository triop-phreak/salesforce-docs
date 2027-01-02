---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c03bfaf163b5ee0596fe3ad7a5ab5bb18c83237bcaae9f2f3809109dac16490f
title: Fleet Asset DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-fleetassetdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fleetassetdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e42f757bcaa5b6959dcf47497d86ec00d31541ec708b2e997f0da2d91127a54d
products:
  - Data 360
---
# Fleet Asset DMO

Represents the relationship between an asset or a vehicle and the fleet to which it belongs.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `FleetAsset_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AssetId** has a FOREIGNKEY relationship with the [Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetdmo-dmo.md) `Id` field.
- **AssetUsageUomId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **FinancialAccountId** has a FOREIGNKEY relationship with the [Financial Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialaccountdmo-dmo.md) `Id` field.
- **FleetId** has a FOREIGNKEY relationship with the [Fleet DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fleetdmo-dmo.md) `Id` field.
- **VehicleDistanceCoveredUomId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **VehicleId** has a FOREIGNKEY relationship with the [Vehicle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-vehicledmo-dmo.md) `Id` field.


## Fields

- [AssetId](#assetid)
- [AssetUsageNumber](#assetusagenumber)
- [AssetUsageUomId](#assetusageuomid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveEndDate](#effectiveenddate)
- [EffectiveStartDate](#effectivestartdate)
- [FinancialAccountId](#financialaccountid)
- [FleetAssetName](#fleetassetname)
- [FleetId](#fleetid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AssetId](#kq_assetid)
- [KQ_AssetUsageUomId](#kq_assetusageuomid)
- [KQ_FinancialAccountId](#kq_financialaccountid)
- [KQ_FleetId](#kq_fleetid)
- [KQ_Id](#kq_id)
- [KQ_VehicleDistanceCoveredUomId](#kq_vehicledistancecovereduomid)
- [KQ_VehicleId](#kq_vehicleid)
- [ResidualValueAmt](#residualvalueamt)
- [Status](#status)
- [VehicleDistanceCoveredNumber](#vehicledistancecoverednumber)
- [VehicleDistanceCoveredUomId](#vehicledistancecovereduomid)
- [VehicleId](#vehicleid)

### AssetId

- **Field API Name:** `AssetId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### AssetUsageNumber

- **Field API Name:** `AssetUsageNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the asset usage number. Do not include currency symbols or commas.

### AssetUsageUomId

- **Field API Name:** `AssetUsageUomId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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

### EffectiveEndDate

- **Field API Name:** `EffectiveEndDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the effective end date in the YYYY-MM-DD format.

### EffectiveStartDate

- **Field API Name:** `EffectiveStartDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the effective start date in the YYYY-MM-DD format.

### FinancialAccountId

- **Field API Name:** `FinancialAccountId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### FleetAssetName

- **Field API Name:** `FleetAssetName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the fleet asset name.

### FleetId

- **Field API Name:** `FleetId__c`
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

### KQ_AssetId

- **Field API Name:** `KQ_AssetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssetId

### KQ_AssetUsageUomId

- **Field API Name:** `KQ_AssetUsageUomId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssetUsageUomId

### KQ_FinancialAccountId

- **Field API Name:** `KQ_FinancialAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FinancialAccountId

### KQ_FleetId

- **Field API Name:** `KQ_FleetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FleetId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_VehicleDistanceCoveredUomId

- **Field API Name:** `KQ_VehicleDistanceCoveredUomId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for VehicleDistanceCoveredUomId

### KQ_VehicleId

- **Field API Name:** `KQ_VehicleId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for VehicleId

### ResidualValueAmt

- **Field API Name:** `ResidualValueAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the residual value amt. Do not include currency symbols or commas.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The status of this record.

### VehicleDistanceCoveredNumber

- **Field API Name:** `VehicleDistanceCoveredNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the vehicle distance covered number. Do not include currency symbols or commas.

### VehicleDistanceCoveredUomId

- **Field API Name:** `VehicleDistanceCoveredUomId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### VehicleId

- **Field API Name:** `VehicleId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
