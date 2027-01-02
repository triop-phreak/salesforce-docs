---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0be491873708026e7d4365de86d59de029cfd1769a8353bfc245a5f131280d91
title: Scope 3 Carbon Footprint DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-scope3carbonfootprintdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-scope3carbonfootprintdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae0539101a22bbd154d9bc2725a23fb8a27b5f1607287dca85c1ff08cf570d88
products:
  - Data 360
---
# Scope 3 Carbon Footprint DMO

## Object Properties

**Object API Name:** `ssot__Scope3CarbonFootprint__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **Scope3EmssnSrcId** has a FOREIGNKEY relationship with the [Scope 3 Emissions Source DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-scope3emissionssourcedmo-dmo.md) `Id` field.
- **AnnualEmssnInventoryId** has a FOREIGNKEY relationship with the [Annual Emissions Inventory DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-annualemissionsinventorydmo-dmo.md) `Id` field.
- **StnryAssetEnvrSrcId** has a FOREIGNKEY relationship with the [Stationary Asset Environmental Source DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stationaryassetenvsourcedmo-dmo.md) `Id` field.


## Fields

- [AnnualEmssnInventoryId](#annualemssninventoryid)
- [AuditApprovalStatus](#auditapprovalstatus)
- [CarbonInventoryRecordCount](#carboninventoryrecordcount)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDate](#enddate)
- [FootprintStage](#footprintstage)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsRecordLockedInd](#isrecordlockedind)
- [IsRecordLockedInternalInd](#isrecordlockedinternalind)
- [KQ_AnnualEmssnInventoryId](#kq_annualemssninventoryid)
- [KQ_Id](#kq_id)
- [KQ_Scope3EmssnSrcId](#kq_scope3emssnsrcid)
- [KQ_StnryAssetEnvrSrcId](#kq_stnryassetenvrsrcid)
- [Name](#name)
- [ReportingDate](#reportingdate)
- [ReportingYear](#reportingyear)
- [Scope3EmssnSrcId](#scope3emssnsrcid)
- [Scp3EmssnCapitalGoodQty](#scp3emssncapitalgoodqty)
- [Scp3EmssnDnstrmLeasedAssetQty](#scp3emssndnstrmleasedassetqty)
- [Scp3EmssnDnstrmTrnspDistrQty](#scp3emssndnstrmtrnspdistrqty)
- [Scp3EmssnEmployeeCommutingQty](#scp3emssnemployeecommutingqty)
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
- [StartDate](#startdate)
- [StnryAssetEnvrSrcId](#stnryassetenvrsrcid)
- [SuplScope3DnstrmEmssnNumber](#suplscope3dnstrmemssnnumber)
- [SuplScope3EmissionQty](#suplscope3emissionqty)
- [SuplScope3UpstrmEmssnNumber](#suplscope3upstrmemssnnumber)
- [SupplDnstrmLsdAstQty](#suppldnstrmlsdastqty)
- [SupplEndLifeTreatSoldPrdctQty](#supplendlifetreatsoldprdctqty)
- [SupplFuelEnrgyRelaActvQty](#supplfuelenrgyrelaactvqty)
- [SupplProcessingSoldPrdctQty](#supplprocessingsoldprdctqty)
- [SupplPurchGoodSrvcsQty](#supplpurchgoodsrvcsqty)
- [SupplScp3EmssnBizTravlQty](#supplscp3emssnbiztravlqty)
- [SupplScp3EmssnCptlGoodsQty](#supplscp3emssncptlgoodsqty)
- [SupplScp3EmssnDnstrmTrnspDstrQty](#supplscp3emssndnstrmtrnspdstrqty)
- [SupplScp3EmssnEmpComutQty](#supplscp3emssnempcomutqty)
- [SupplScp3EmssnFranchQty](#supplscp3emssnfranchqty)
- [SupplScp3EmssnInvestmentsQty](#supplscp3emssninvestmentsqty)
- [SupplScp3EmssnWstGenOperQty](#supplscp3emssnwstgenoperqty)
- [SupplScp3UncatgEmssnQty](#supplscp3uncatgemssnqty)
- [SupplUpstrmLsdAstQty](#supplupstrmlsdastqty)
- [SupplUpstrmTrnspDstrQty](#supplupstrmtrnspdstrqty)
- [SupplUseSoldPrdctQty](#supplusesoldprdctqty)
- [TotalScp3DnstrmEmissionsQty](#totalscp3dnstrmemissionsqty)
- [TotalScp3EmssnBusTrvlQty](#totalscp3emssnbustrvlqty)
- [TotalScp3UpstrmEmissionsQty](#totalscp3upstrmemissionsqty)
- [TotScope3EmissionsInTco2eQty](#totscope3emissionsintco2eqty)

### AnnualEmssnInventoryId

- **Field API Name:** `ssot__AnnualEmssnInventoryId__c`
- **Data Type:** TEXT
- **Description:** The emissions inventory record for a particular year that's related to the scope 3 carbon footprint record.

### AuditApprovalStatus

- **Field API Name:** `ssot__AuditApprovalStatus__c`
- **Data Type:** TEXT
- **Description:** The status of audit approval of this carbon footprint record.

### CarbonInventoryRecordCount

- **Field API Name:** `CarbonInventoryRecordCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of energy use records associated with this carbon footprint record.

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

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date until when the values of this carbon footprint record are valid.

### FootprintStage

- **Field API Name:** `ssot__FootprintStage__c`
- **Data Type:** TEXT
- **Description:** The workflow stage for this carbon footprint record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Id of the record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsRecordLockedInd

- **Field API Name:** `IsRecordLockedInd__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates that the scope 3 carbon footprint record and the associated energy use records are locked for editing. The default value is 'false'.

### IsRecordLockedInternalInd

- **Field API Name:** `IsRecordLockedInternalInd__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates that the scope 3 carbon footprint record and the associated energy use records are locked for editing.

### KQ_AnnualEmssnInventoryId

- **Field API Name:** `KQ_AnnualEmssnInventoryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AnnualEmssnInventoryId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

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

### ReportingDate

- **Field API Name:** `ReportingDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when this scope 3 carbon footprint record data is due to be sent to a reporting body.

### ReportingYear

- **Field API Name:** `ssot__ReportingYear__c`
- **Data Type:** TEXT
- **Description:** The year in which this carbon footprint record data is due to be sent to a reporting body. (Description not fully captured in PDF snippet).

### Scope3EmssnSrcId

- **Field API Name:** `ssot__Scope3EmssnSrcId__c`
- **Data Type:** TEXT
- **Description:** The scope 3 emissions source record that's associated with this carbon footprint record. (Description not fully captured in PDF snippet).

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

### Scp3EmssnEmployeeCommutingQty

- **Field API Name:** `Scp3EmssnEmployeeCommutingQty__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from the transportation of employees, included in category 7.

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

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date from when the values of this carbon footprint record are valid. (Description not found in extracted PDF text for this field name).

### StnryAssetEnvrSrcId

- **Field API Name:** `StnryAssetEnvrSrcId__c`
- **Data Type:** TEXT
- **Description:** The stationary asset environmental source record associated with stationary-asset-related scope 3 activity. This is a relationship field.

### SuplScope3DnstrmEmssnNumber

- **Field API Name:** `ssot__SuplScope3DnstrmEmssnNumber__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 3 emissions value from downstream activities that's added to the calculated total scope 3 emissions value. 1  (Description not found in extracted PDF text for this field name).

### SuplScope3EmissionQty

- **Field API Name:** `SuplScope3EmissionQty__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 3 emissions value that's added to the calculated total scope 3 emissions value.

### SuplScope3UpstrmEmssnNumber

- **Field API Name:** `ssot__SuplScope3UpstrmEmssnNumber__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 3 emissions value from upstream activities that's added to the calculated total scope 3 emissions value. 2  (Description not found in extracted PDF text for this field name).

### SupplDnstrmLsdAstQty

- **Field API Name:** `SupplDnstrmLsdAstQty__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 3 emissions from downstream leased assets value that is added to the calculated scope 3 emissions from downstream leased assets.

### SupplEndLifeTreatSoldPrdctQty

- **Field API Name:** `SupplEndLifeTreatSoldPrdctQty__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 3 emissions from end-life treatment of sold product value that is added to the calculated scope 3 emissions from end-life treatment of sold products.

### SupplFuelEnrgyRelaActvQty

- **Field API Name:** `SupplFuelEnrgyRelaActvQty__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 3 emissions from fuel and energy-related activity value that is added to the calculated scope 3 emissions from fuel and energy-related activities.

### SupplProcessingSoldPrdctQty

- **Field API Name:** `SupplProcessingSoldPrdctQty__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 3 emissions from processing sold products value that is added to the calculated scope 3 emissions from processing sold products.

### SupplPurchGoodSrvcsQty

- **Field API Name:** `SupplPurchGoodSrvcsQty__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 3 emissions from purchased goods services value that is added to the calculated scope 3 emissions from purchased goods services.

### SupplScp3EmssnBizTravlQty

- **Field API Name:** `SupplScp3EmssnBizTravlQty__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 3 emissions from business travel value that is added to the calculated scope 3 emissions from business travel.

### SupplScp3EmssnCptlGoodsQty

- **Field API Name:** `SupplScp3EmssnCptlGoodsQty__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 3 emissions from capital goods value that is added to the calculated scope 3 emissions from capital goods.

### SupplScp3EmssnDnstrmTrnspDstrQty

- **Field API Name:** `SupplScp3EmssnDnstrmTrnspDstrQty__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 3 emissions from downstream transportation distribution value that is added to the calculated scope 3 emissions from downstream transportation distribution.

### SupplScp3EmssnEmpComutQty

- **Field API Name:** `SupplScp3EmssnEmpComutQty__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 3 emissions from employee commuting value that is added to the calculated scope 3 emissions from employee commuting.

### SupplScp3EmssnFranchQty

- **Field API Name:** `SupplScp3EmssnFranchQty__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 3 emissions from franchise value that is added to the calculated scope 3 emissions from franchises.

### SupplScp3EmssnInvestmentsQty

- **Field API Name:** `SupplScp3EmssnInvestmentsQty__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 3 emissions from investments value that is added to the calculated scope 3 emissions from investments.

### SupplScp3EmssnWstGenOperQty

- **Field API Name:** `SupplScp3EmssnWstGenOperQty__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 3 emissions from waste generated in operations value that is added to the calculated scope 3 emissions from waste generated in operations.

### SupplScp3UncatgEmssnQty

- **Field API Name:** `SupplScp3UncatgEmssnQty__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 3 uncategorized emissions value that is added to the calculated scope 3 uncategorized emissions.

### SupplUpstrmLsdAstQty

- **Field API Name:** `SupplUpstrmLsdAstQty__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 3 emissions from upstream leased assets value that is added to the calculated scope 3 emissions from upstream leased assets.

### SupplUpstrmTrnspDstrQty

- **Field API Name:** `SupplUpstrmTrnspDstrQty__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 3 emissions from upstream transportation distribution value that is added to the calculated scope 3 emissions from upstream transportation distribution.

### SupplUseSoldPrdctQty

- **Field API Name:** `SupplUseSoldPrdctQty__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 3 emissions from use of sold products value that is added to the calculated scope 3 emissions from use of sold products.

### TotalScp3DnstrmEmissionsQty

- **Field API Name:** `TotalScp3DnstrmEmissionsQty__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from downstream activities. This value is calculated based on the scope 3 downstream emission values and supplemental scope 3 downstream emission values of all the associated energy use records.

### TotalScp3EmssnBusTrvlQty

- **Field API Name:** `TotalScp3EmssnBusTrvlQty__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from energy consumption and procurement for business travel, included in category 6.

### TotalScp3UpstrmEmissionsQty

- **Field API Name:** `TotalScp3UpstrmEmissionsQty__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from upstream activities. This value is calculated based on the scope 3 upstream emission values and supplemental scope 3 upstream emission values of all the associated energy use records.

### TotScope3EmissionsInTco2eQty

- **Field API Name:** `TotScope3EmissionsInTco2eQty__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions for this carbon footprint record. This value is calculated based on categorized, uncategorized, and supplemental scope 3 emissions.
