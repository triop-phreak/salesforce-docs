---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c9cfefdc2fa4af20e378feb2e3dde083172ee0c48463dc1b53fc459b9ce357d
title: Scope 3 Procurement Summary DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-scope3procurementsummarydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-scope3procurementsummarydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c97c039eeae37d0371cd25e4f06ced76565a0412c249e4cccc729b2e3ded730
products:
  - Data 360
---
# Scope 3 Procurement Summary DMO

## Object Properties

**Object API Name:** `ssot__Scope3ProcurementSummary__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **StnryAssetEnvrSrcId** has a FOREIGNKEY relationship with the [Stationary Asset Environmental Source DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stationaryassetenvsourcedmo-dmo.md) `Id` field.
- **Scope3EmssnSrcId** has a FOREIGNKEY relationship with the [Scope 3 Emissions Source DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-scope3emissionssourcedmo-dmo.md) `Id` field.
- **Scope3CrbnFtprntId** has a FOREIGNKEY relationship with the [Scope 3 Carbon Footprint DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-scope3carbonfootprintdmo-dmo.md) `Id` field.
- **PcmtEmssnFctrId** has a FOREIGNKEY relationship with the [Procurement Emission Factor Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-procurementemissionfactorsetdmo-dmo.md) `Id` field.


## Fields

- [CalendarYear](#calendaryear)
- [CarbonFootprintReportDate](#carbonfootprintreportdate)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CurrencyCode](#currencycode)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InflationRateCalculatedPct](#inflationratecalculatedpct)
- [InflationRateOverridePercentage](#inflationrateoverridepercentage)
- [InflationRatePct](#inflationratepct)
- [InternalOrganizationId](#internalorganizationid)
- [IsComplete](#iscomplete)
- [IsRecordLockedInd](#isrecordlockedind)
- [KQ_Id](#kq_id)
- [KQ_PcmtEmssnFctrId](#kq_pcmtemssnfctrid)
- [KQ_Scope3CrbnFtprntId](#kq_scope3crbnftprntid)
- [KQ_Scope3EmssnSrcId](#kq_scope3emssnsrcid)
- [KQ_StnryAssetEnvrSrcId](#kq_stnryassetenvrsrcid)
- [Name](#name)
- [PcmtEmssnFctrId](#pcmtemssnfctrid)
- [Scope3CrbnFtprntId](#scope3crbnftprntid)
- [Scope3EmssnSrcId](#scope3emssnsrcid)
- [Scp3EmssnBusinessTravelQty](#scp3emssnbusinesstravelqty)
- [Scp3EmssnCapitalGoodQty](#scp3emssncapitalgoodqty)
- [Scp3EmssnDnstrmLeasedAssetQty](#scp3emssndnstrmleasedassetqty)
- [Scp3EmssnDnstrmTrnspDistrQty](#scp3emssndnstrmtrnspdistrqty)
- [Scp3EmssnEndLifeSoldProdtQty](#scp3emssnendlifesoldprodtqty)
- [Scp3EmssnFranchiseQty](#scp3emssnfranchiseqty)
- [Scp3EmssnFuelEnergyActivityQty](#scp3emssnfuelenergyactivityqty)
- [Scp3EmssnInvestmentQty](#scp3emssninvestmentqty)
- [Scp3EmssnProcSoldProductQty](#scp3emssnprocsoldproductqty)
- [Scp3EmssnPurchGoodsServiceQty](#scp3emssnpurchgoodsserviceqty)
- [Scp3EmssnUpstrmLeasedAssetQty](#scp3emssnupstrmleasedassetqty)
- [Scp3EmssnUpstrmTrnspDistrQty](#scp3emssnupstrmtrnspdistrqty)
- [Scp3EmssnUseOfSoldProductQty](#scp3emssnuseofsoldproductqty)
- [Scp3UncatgEmissionsQty](#scp3uncatgemissionsqty)
- [Scp3WasteGenInOperQty](#scp3wastegeninoperqty)
- [ScpEmssnEmployeeCommutingQty](#scpemssnemployeecommutingqty)
- [StnryAssetEnvrSrcId](#stnryassetenvrsrcid)
- [TotalScp3DnstrmEmissionsQty](#totalscp3dnstrmemissionsqty)
- [TotalScp3EmissionsQty](#totalscp3emissionsqty)
- [TotalScp3UpstrmEmissionsQty](#totalscp3upstrmemissionsqty)
- [TotalSpentAmount](#totalspentamount)

### CalendarYear

- **Field API Name:** `ssot__CalendarYear__c`
- **Data Type:** TEXT
- **Description:** The year to which this procurement summary record data corresponds.

### CarbonFootprintReportDate

- **Field API Name:** `ssot__CarbonFootprintReportDate__c`
- **Data Type:** DATEONLY
- **Description:** The date to include in reports and dashboards. The report date can be the reporting end date, the first day of the calendar year in the reporting year, or the current date.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CurrencyCode

- **Field API Name:** `ssot__CurrencyCode__c`
- **Data Type:** TEXT
- **Description:** The currency code for this procurement summary record.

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
- **Description:** The description for this procurement summary record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Scope 3 Procurement Summary Id.

### InflationRateCalculatedPct

- **Field API Name:** `InflationRateCalculatedPct__c`
- **Data Type:** TEXT
- **Description:** The inflation rate calculated based on the currency and calendar year of this procurement summary record. This rate is used to adjust emission factors.

### InflationRateOverridePercentage

- **Field API Name:** `ssot__InflationRateOverridePercentage__c`
- **Data Type:** PERCENT
- **Description:** The value to override the current inflation rate.

### InflationRatePct

- **Field API Name:** `InflationRatePct__c`
- **Data Type:** DOUBLE
- **Description:** The current inflation rate if you don't enter the inflation rate override value.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsComplete

- **Field API Name:** `ssot__IsComplete__c`
- **Data Type:** BOOLEAN
- **Description:** Whether you've entered all the required values.

### IsRecordLockedInd

- **Field API Name:** `IsRecordLockedInd__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the procurement summary record and the associated records are locked for editing. The default value is 'false'.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PcmtEmssnFctrId

- **Field API Name:** `KQ_PcmtEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PcmtEmssnFctrId

### KQ_Scope3CrbnFtprntId

- **Field API Name:** `KQ_Scope3CrbnFtprntId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Scope3CrbnFtprntId

### KQ_Scope3EmssnSrcId

- **Field API Name:** `KQ_Scope3EmssnSrcId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Scope3EmssnSrcId

### KQ_StnryAssetEnvrSrcId

- **Field API Name:** `KQ_StnryAssetEnvrSrcId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for StnryAssetEnvrSrcId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the record.

### PcmtEmssnFctrId

- **Field API Name:** `ssot__PcmtEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** The procurement emissions factor set record that's used to match procurement items with emissions factors.

### Scope3CrbnFtprntId

- **Field API Name:** `ssot__Scope3CrbnFtprntId__c`
- **Data Type:** TEXT
- **Description:** The scope 3 carbon footprint record associated with this procurement summary record.

### Scope3EmssnSrcId

- **Field API Name:** `ssot__Scope3EmssnSrcId__c`
- **Data Type:** TEXT
- **Description:** The scope 3 emissions source record associated with this procurement summary record.

### Scp3EmssnBusinessTravelQty

- **Field API Name:** `Scp3EmssnBusinessTravelQty__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from business travel for all the associated procurement records, included in category 6.

### Scp3EmssnCapitalGoodQty

- **Field API Name:** `Scp3EmssnCapitalGoodQty__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from the production of capital goods for all the associated procurement records, included in category 2.

### Scp3EmssnDnstrmLeasedAssetQty

- **Field API Name:** `Scp3EmssnDnstrmLeasedAssetQty__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from the downstream leased assets for all the associated procurement records, included in category 13.

### Scp3EmssnDnstrmTrnspDistrQty

- **Field API Name:** `Scp3EmssnDnstrmTrnspDistrQty__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from the transportation and distribution of downstream leased assets for all the associated procurement records, included in category 9.

### Scp3EmssnEndLifeSoldProdtQty

- **Field API Name:** `Scp3EmssnEndLifeSoldProdtQty__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from the end-of-life treatment of sold products for all the associated procurement records, included in category 12.

### Scp3EmssnFranchiseQty

- **Field API Name:** `Scp3EmssnFranchiseQty__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from the operation of franchises for all the associated procurement records, included in category 14.

### Scp3EmssnFuelEnergyActivityQty

- **Field API Name:** `Scp3EmssnFuelEnergyActivityQty__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from the production of fuels and energy for all the associated procurement records, included in category 3.

### Scp3EmssnInvestmentQty

- **Field API Name:** `Scp3EmssnInvestmentQty__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from investments for all the associated procurement records, included in category 15.

### Scp3EmssnProcSoldProductQty

- **Field API Name:** `Scp3EmssnProcSoldProductQty__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from the processing of sold products for all the associated procurement records, included in category 10.

### Scp3EmssnPurchGoodsServiceQty

- **Field API Name:** `Scp3EmssnPurchGoodsServiceQty__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from the production of purchased goods and services for all the associated procurement records, included in category 1.

### Scp3EmssnUpstrmLeasedAssetQty

- **Field API Name:** `Scp3EmssnUpstrmLeasedAssetQty__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from the operation of upstream leased assets for all the associated procurement records, included in category 8.

### Scp3EmssnUpstrmTrnspDistrQty

- **Field API Name:** `Scp3EmssnUpstrmTrnspDistrQty__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from the transportation and distribution of upstream leased assets for all the associated procurement records, included in category 4.

### Scp3EmssnUseOfSoldProductQty

- **Field API Name:** `Scp3EmssnUseOfSoldProductQty__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from the use of sold products and services for all the associated procurement records, included in category 11.

### Scp3UncatgEmissionsQty

- **Field API Name:** `Scp3UncatgEmissionsQty__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 uncategorized emissions for all the associated procurement records.

### Scp3WasteGenInOperQty

- **Field API Name:** `Scp3WasteGenInOperQty__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from the treatment and disposal of generated waste for all the associated procurement records, included in category 5.

### ScpEmssnEmployeeCommutingQty

- **Field API Name:** `ScpEmssnEmployeeCommutingQty__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from the transportation of employees for all the associated procurement records, included in category 7.

### StnryAssetEnvrSrcId

- **Field API Name:** `ssot__StnryAssetEnvrSrcId__c`
- **Data Type:** TEXT
- **Description:** The stationary asset environmental source record associated with this procurement summary record.

### TotalScp3DnstrmEmissionsQty

- **Field API Name:** `TotalScp3DnstrmEmissionsQty__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from downstream activities. This value is calculated based on the scope 3 downstream emission values and supplemental scope 3 downstream emission values of all the associated energy use records.

### TotalScp3EmissionsQty

- **Field API Name:** `TotalScp3EmissionsQty__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions for this procurement summary record. This value is calculated based on the associated procurement records.

### TotalScp3UpstrmEmissionsQty

- **Field API Name:** `TotalScp3UpstrmEmissionsQty__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from upstream activities. This value is calculated based on the scope 3 upstream emission values and supplemental scope 3 upstream emission values of all the associated energy use records.

### TotalSpentAmount

- **Field API Name:** `TotalSpentAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total amount spent that's calculated based on the associated procurement records.
