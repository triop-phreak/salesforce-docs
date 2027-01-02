---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa30a12ebec49d99fb673d810254310370e02ab4288ffe51a11ac24d06795181
title: Stationary Asset Water Activity DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-stationaryassetwateractivitydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stationaryassetwateractivitydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e44f612b556110818988f96bfea318f7627f88963ab7613686e784abe79f73d
products:
  - Data 360
---
# Stationary Asset Water Activity DMO

## Object Properties

**Object API Name:** `ssot__StationaryAssetWaterActivity__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **StnryAssetWaterFtprntId** has a FOREIGNKEY relationship with the [Stationary Asset Water Footprint DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stnryassetwaterfootprintdmo-dmo.md) `Id` field.
- **StnryAssetEnvrSrcId** has a FOREIGNKEY relationship with the [Stationary Asset Environmental Source DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stationaryassetenvsourcedmo-dmo.md) `Id` field.
- **QuantityUnit** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **EnvironmentalRiskId** has a FOREIGNKEY relationship with the [Environmental Risk DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-environmentalriskdmo-dmo.md) `Id` field.


## Fields

- [ActivitySourceType](#activitysourcetype)
- [ActivityType](#activitytype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CostCenterName](#costcentername)
- [CostPerUnitAmt](#costperunitamt)
- [DataGapFillingMethodName](#datagapfillingmethodname)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EndDate](#enddate)
- [EnvironmentalRiskId](#environmentalriskid)
- [FinalWaterQuantityQty](#finalwaterquantityqty)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsRecordLocked](#isrecordlocked)
- [IsSystemGeneratedRecord](#issystemgeneratedrecord)
- [KQ_EnvironmentalRiskId](#kq_environmentalriskid)
- [KQ_Id](#kq_id)
- [KQ_QuantityUnit](#kq_quantityunit)
- [KQ_StnryAssetEnvrSrcId](#kq_stnryassetenvrsrcid)
- [KQ_StnryAssetWaterFtprntId](#kq_stnryassetwaterftprntid)
- [Name](#name)
- [ProposedWaterQuantityQty](#proposedwaterquantityqty)
- [Quantity](#quantity)
- [QuantityInM3Qty](#quantityinm3qty)
- [QuantityUnit](#quantityunit)
- [ServiceProviderId](#serviceproviderid)
- [StartDate](#startdate)
- [StnryAssetEnvrSrcId](#stnryassetenvrsrcid)
- [StnryAssetWaterFtprntId](#stnryassetwaterftprntid)
- [TotalCostAmount](#totalcostamount)
- [TreatmentTypeName](#treatmenttypename)
- [WaterDataMeasurementDesc](#waterdatameasurementdesc)
- [WaterFtprntReportDate](#waterftprntreportdate)

### ActivitySourceType

- **Field API Name:** `ssot__ActivitySourceType__c`
- **Data Type:** TEXT
- **Description:** The type of water source that's related to this water activity.

### ActivityType

- **Field API Name:** `ssot__ActivityType__c`
- **Data Type:** TEXT
- **Description:** The type of water activity related to the stationary asset.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CostCenterName

- **Field API Name:** `ssot__CostCenterName__c`
- **Data Type:** TEXT
- **Description:** The cost center associated with this stationary asset water activity.

### CostPerUnitAmt

- **Field API Name:** `CostPerUnitAmt__c`
- **Data Type:** CURRENCY
- **Description:** The per unit cost of this water activity.

### DataGapFillingMethodName

- **Field API Name:** `DataGapFillingMethodName__c`
- **Data Type:** TEXT
- **Description:** Name of the data gap filling method, Ex--Regional Benchmark, Building Benchmark, Daily Average Last Year, Daily Average Current Year, Manual

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** The information that describes the stationary asset water activity.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date from which the values of this stationary asset water activity become invalid.

### EnvironmentalRiskId

- **Field API Name:** `ssot__EnvironmentalRiskId__c`
- **Data Type:** TEXT
- **Description:** The environmental risk associated with this water activity.

### FinalWaterQuantityQty

- **Field API Name:** `FinalWaterQuantityQty__c`
- **Data Type:** DOUBLE
- **Description:** Actual quantity of water

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this StationaryAssetWaterActivity record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsRecordLocked

- **Field API Name:** `IsRecordLocked__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the stationary asset water activity record and the associated carbon footprint record is locked for editing.

### IsSystemGeneratedRecord

- **Field API Name:** `IsSystemGeneratedRecord__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the record was system generated

### KQ_EnvironmentalRiskId

- **Field API Name:** `KQ_EnvironmentalRiskId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EnvironmentalRiskId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_QuantityUnit

- **Field API Name:** `KQ_QuantityUnit__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for QuantityUnit

### KQ_StnryAssetEnvrSrcId

- **Field API Name:** `KQ_StnryAssetEnvrSrcId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for StnryAssetEnvrSrcId

### KQ_StnryAssetWaterFtprntId

- **Field API Name:** `KQ_StnryAssetWaterFtprntId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for StnryAssetWaterFtprntId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of this stationary asset water activity.

### ProposedWaterQuantityQty

- **Field API Name:** `ProposedWaterQuantityQty__c`
- **Data Type:** DOUBLE
- **Description:** Initial proposed quantity of water

### Quantity

- **Field API Name:** `ssot__Quantity__c`
- **Data Type:** DOUBLE
- **Description:** The quantity of water related to the selected activity type.

### QuantityInM3Qty

- **Field API Name:** `QuantityInM3Qty__c`
- **Data Type:** DOUBLE
- **Description:** The water quantity that's calculated using the cubic meter (m3) measuring unit.

### QuantityUnit

- **Field API Name:** `ssot__QuantityUnit__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for calculating the water quantity.

### ServiceProviderId

- **Field API Name:** `ssot__ServiceProviderId__c`
- **Data Type:** TEXT
- **Description:** The supplier associated with this water activity.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date from which the values of this stationary asset water activity become valid.

### StnryAssetEnvrSrcId

- **Field API Name:** `ssot__StnryAssetEnvrSrcId__c`
- **Data Type:** TEXT
- **Description:** The stationary asset environmental source related to this water activity.

### StnryAssetWaterFtprntId

- **Field API Name:** `ssot__StnryAssetWaterFtprntId__c`
- **Data Type:** TEXT
- **Description:** The water footprint associated with the stationary asset water activity.

### TotalCostAmount

- **Field API Name:** `ssot__TotalCostAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total cost of this water activity.

### TreatmentTypeName

- **Field API Name:** `ssot__TreatmentTypeName__c`
- **Data Type:** TEXT
- **Description:** The type of activity that's performed for the treatment and discharge of the water.

### WaterDataMeasurementDesc

- **Field API Name:** `WaterDataMeasurementDesc__c`
- **Data Type:** TEXT
- **Description:** Specifies the mechanism or technique to measure a company's water consumption, discharge, and withdrawal.

### WaterFtprntReportDate

- **Field API Name:** `ssot__WaterFtprntReportDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the water footprint data of the associated stationary asset is due to be sent to a reporting body.
