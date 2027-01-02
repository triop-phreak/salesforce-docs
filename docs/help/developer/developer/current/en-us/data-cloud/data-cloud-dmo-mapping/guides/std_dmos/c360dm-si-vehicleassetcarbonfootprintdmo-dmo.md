---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f44552d3c40790bfdc4f3ed819b6eefab387a2bb762d853991d20699cda91d5a
title: Vehicle Asset Carbon Footprint DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-vehicleassetcarbonfootprintdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-vehicleassetcarbonfootprintdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac3c2b54e518d71be4d035d65d1993383a5ebb3a0658525d33ab8cd8bbfa9b8f
products:
  - Data 360
---
# Vehicle Asset Carbon Footprint DMO

## Object Properties

**Object API Name:** `ssot__VehicleAssetCarbonFootprint__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **VehicleAssetEmssnSrcId** has a FOREIGNKEY relationship with the [Vehicle Asset Emissions Source DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-vehicleassetemissionssourcedmo-dmo.md) `Id` field.
- **AnnualEmssnInventoryId** has a FOREIGNKEY relationship with the [Annual Emissions Inventory DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-annualemissionsinventorydmo-dmo.md) `Id` field.


## Fields

- [AnnualEmssnInventoryId](#annualemssninventoryid)
- [AuditApprovalStatus](#auditapprovalstatus)
- [CarbonInventoryRecordCount](#carboninventoryrecordcount)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Ch4EmissionsInKgNbr](#ch4emissionsinkgnbr)
- [Co2EmissionsInKgNbr](#co2emissionsinkgnbr)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDate](#enddate)
- [FootprintStage](#footprintstage)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsRecordLocked](#isrecordlocked)
- [IsRecordLockedInternal](#isrecordlockedinternal)
- [KQ_AnnualEmssnInventoryId](#kq_annualemssninventoryid)
- [KQ_Id](#kq_id)
- [KQ_VehicleAssetEmssnSrcId](#kq_vehicleassetemssnsrcid)
- [N2oEmissionsInKgNbr](#n2oemissionsinkgnbr)
- [Name](#name)
- [ReportingDate](#reportingdate)
- [ReportingYear](#reportingyear)
- [ReportingYearType](#reportingyeartype)
- [Scp3EmssnBusTravlNbr](#scp3emssnbustravlnbr)
- [Scp3EmssnDnstrmLsdAstNbr](#scp3emssndnstrmlsdastnbr)
- [Scp3EmssnDnstrmTrnspDstrNbr](#scp3emssndnstrmtrnspdstrnbr)
- [Scp3EmssnEmpComutNbr](#scp3emssnempcomutnbr)
- [Scp3EmssnFuelEnrgyNbr](#scp3emssnfuelenrgynbr)
- [Scp3EmssnUpstrmTrnspDstrNbr](#scp3emssnupstrmtrnspdstrnbr)
- [Scp3UncategorizedEmssnNbr](#scp3uncategorizedemssnnbr)
- [StartDate](#startdate)
- [SuplScope1EmssnNumber](#suplscope1emssnnumber)
- [SuplScope2LocBasedEmssnNumber](#suplscope2locbasedemssnnumber)
- [SuplScope2MktBasedEmssnNumber](#suplscope2mktbasedemssnnumber)
- [SuplScope3DnstrmEmssnNumber](#suplscope3dnstrmemssnnumber)
- [SuplScope3UpstrmEmssnNumber](#suplscope3upstrmemssnnumber)
- [TotalScp3DnstrmEmissionsNbr](#totalscp3dnstrmemissionsnbr)
- [TotalScp3UpstrmEmissionsNbr](#totalscp3upstrmemissionsnbr)
- [TotFuelCnsmpInGallonsNbr](#totfuelcnsmpingallonsnbr)
- [TotFuelCnsmpInLitersNbr](#totfuelcnsmpinlitersnbr)
- [TotScope1EmissionsInTco2eNbr](#totscope1emissionsintco2enbr)
- [TotScope2LocBasedEmissionsNbr](#totscope2locbasedemissionsnbr)
- [TotScope2MktBasedEmissionsNbr](#totscope2mktbasedemissionsnbr)
- [VehicleAssetEmssnSrcId](#vehicleassetemssnsrcid)
- [VehicleType](#vehicletype)

### AnnualEmssnInventoryId

- **Field API Name:** `ssot__AnnualEmssnInventoryId__c`
- **Data Type:** TEXT
- **Description:** The emissions inventory record for a particular year that's related to the vehicle asset carbon footprint record.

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

### Ch4EmissionsInKgNbr

- **Field API Name:** `Ch4EmissionsInKgNbr__c`
- **Data Type:** DOUBLE
- **Description:** The CH4 emissions that are calculated for this energy use record.

### Co2EmissionsInKgNbr

- **Field API Name:** `Co2EmissionsInKgNbr__c`
- **Data Type:** DOUBLE
- **Description:** The CO2 emissions that are calculated for this energy use record.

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

### IsRecordLocked

- **Field API Name:** `IsRecordLocked__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the vehicle asset carbon footprint record and the associated energy use records are locked for editing.

### IsRecordLockedInternal

- **Field API Name:** `IsRecordLockedInternal__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates internally whether the vehicle asset carbon footprint record and the associated energy use records are locked for editing.

### KQ_AnnualEmssnInventoryId

- **Field API Name:** `KQ_AnnualEmssnInventoryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AnnualEmssnInventoryId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_VehicleAssetEmssnSrcId

- **Field API Name:** `KQ_VehicleAssetEmssnSrcId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for VehicleAssetEmssnSrcId

### N2oEmissionsInKgNbr

- **Field API Name:** `N2oEmissionsInKgNbr__c`
- **Data Type:** DOUBLE
- **Description:** The N2O emissions that are calculated for this energy use record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the record.

### ReportingDate

- **Field API Name:** `ssot__ReportingDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when this carbon footprint record data is due to be sent to a reporting body.

### ReportingYear

- **Field API Name:** `ssot__ReportingYear__c`
- **Data Type:** TEXT
- **Description:** The year in which this carbon footprint record data is due to be sent to a reporting body.

### ReportingYearType

- **Field API Name:** `ReportingYearType__c`
- **Data Type:** TEXT
- **Description:** The reporting year for which the vehicle asset carbon footprint is calculated.

### Scp3EmssnBusTravlNbr

- **Field API Name:** `Scp3EmssnBusTravlNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from business travel that is included in category 6 of the related carbon footprint record or the override values.

### Scp3EmssnDnstrmLsdAstNbr

- **Field API Name:** `Scp3EmssnDnstrmLsdAstNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from downstream leased assets that are included in category 13 of the related carbon footprint record or the override values.

### Scp3EmssnDnstrmTrnspDstrNbr

- **Field API Name:** `Scp3EmssnDnstrmTrnspDstrNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from the transportation and distribution of downstream assets that are included in category 9 of the related carbon footprint record or the override value.

### Scp3EmssnEmpComutNbr

- **Field API Name:** `Scp3EmssnEmpComutNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from the employee commuting that is included in category 7 of the related carbon footprint record or the override value.

### Scp3EmssnFuelEnrgyNbr

- **Field API Name:** `Scp3EmssnFuelEnrgyNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions, measured in metric tons, from producing fuel and energy. These emissions are included in the category 3 of the related carbon footprint record or the override values.

### Scp3EmssnUpstrmTrnspDstrNbr

- **Field API Name:** `Scp3EmssnUpstrmTrnspDstrNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from the transportation and distribution of upstream leased assets that are included in category 4 of the related carbon footprint record or the override value.

### Scp3UncategorizedEmssnNbr

- **Field API Name:** `Scp3UncategorizedEmssnNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from uncategorized sources in the related carbon footprint record or the override value.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date from when the values of this carbon footprint record are valid.

### SuplScope1EmssnNumber

- **Field API Name:** `ssot__SuplScope1EmssnNumber__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 1 emissions value that's added to the calculated total scope 1 emissions value.

### SuplScope2LocBasedEmssnNumber

- **Field API Name:** `ssot__SuplScope2LocBasedEmssnNumber__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 2 location-based emissions value that's added to the calculated total scope 2 location-based emissions value.

### SuplScope2MktBasedEmssnNumber

- **Field API Name:** `ssot__SuplScope2MktBasedEmssnNumber__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 2 market-based emissions value that's added to the calculated total scope 2 market-based emissions value. 2.

### SuplScope3DnstrmEmssnNumber

- **Field API Name:** `ssot__SuplScope3DnstrmEmssnNumber__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 3 emissions value from downstream activities that's added to the calculated total scope 3 emissions value. 1.

### SuplScope3UpstrmEmssnNumber

- **Field API Name:** `ssot__SuplScope3UpstrmEmssnNumber__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 3 emissions value from upstream activities that's added to the calculated total scope 3 emissions value. 3.

### TotalScp3DnstrmEmissionsNbr

- **Field API Name:** `TotalScp3DnstrmEmissionsNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from downstream activities. This value is calculated based on the scope 3 downstream emission values and supplemental scope 3 downstream emission values of all the associated energy use records.

### TotalScp3UpstrmEmissionsNbr

- **Field API Name:** `TotalScp3UpstrmEmissionsNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from upstream activities. This value is calculated based on the scope 3 upstream emission values and supplemental scope 3 upstream emission values of all the associated energy use records.

### TotFuelCnsmpInGallonsNbr

- **Field API Name:** `TotFuelCnsmpInGallonsNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total fuel consumed in gallons. This value is calculated based on all the associated energy use records.

### TotFuelCnsmpInLitersNbr

- **Field API Name:** `TotFuelCnsmpInLitersNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total fuel consumed in liters. This value is calculated based on all the associated energy use records.

### TotScope1EmissionsInTco2eNbr

- **Field API Name:** `TotScope1EmissionsInTco2eNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 1 emissions from all the associated energy use records and supplemental emissions.

### TotScope2LocBasedEmissionsNbr

- **Field API Name:** `TotScope2LocBasedEmissionsNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 2 emissions value that’s calculated based on the location-based data of grid emissions.

### TotScope2MktBasedEmissionsNbr

- **Field API Name:** `TotScope2MktBasedEmissionsNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 2 emissions value that's calculated based on the utility-provided emissions data and allocated renewable energy.

### VehicleAssetEmssnSrcId

- **Field API Name:** `ssot__VehicleAssetEmssnSrcId__c`
- **Data Type:** TEXT
- **Description:** The vehicle asset emissions source record associated with this carbon footprint record.

### VehicleType

- **Field API Name:** `ssot__VehicleType__c`
- **Data Type:** TEXT
- **Description:** The vehicle type for this carbon footprint record.
