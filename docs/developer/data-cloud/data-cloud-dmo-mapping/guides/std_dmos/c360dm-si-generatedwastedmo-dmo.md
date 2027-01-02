---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5330613dccc9d6e7459c9adfd9e510cef32ed751f00f6bf00bea6ee9ca745f3
title: Generated Waste DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-generatedwastedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-generatedwastedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae4620dab7b9509f2e237bb9069098395b33dbbbb62a34e8961438878c96ffca
products:
  - Data 360
---
# Generated Waste DMO

## Object Properties

**Object API Name:** `ssot__GeneratedWaste__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **WasteFootprintId** has a FOREIGNKEY relationship with the [Waste Footprint DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-wastefootprintdmo-dmo.md) `Id` field.
- **StnryAssetEnvrSrcId** has a FOREIGNKEY relationship with the [Stationary Asset Environmental Source DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stationaryassetenvsourcedmo-dmo.md) `Id` field.
- **Scope3EmssnSrcId** has a FOREIGNKEY relationship with the [Scope 3 Emissions Source DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-scope3emissionssourcedmo-dmo.md) `Id` field.
- **Scope3CrbnFtprntId** has a FOREIGNKEY relationship with the [Scope 3 Carbon Footprint DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-scope3carbonfootprintdmo-dmo.md) `Id` field.


## Fields

- [CalculationDetailText](#calculationdetailtext)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CrbnEmssnScopeAlloc](#crbnemssnscopealloc)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DisposalSiteType](#disposalsitetype)
- [DisposalType](#disposaltype)
- [DisposedWasteQtyUnitRefId](#disposedwasteqtyunitrefid)
- [DisposedWasteQuantity](#disposedwastequantity)
- [DisposedWasteQuantityinTonnesNumber](#disposedwastequantityintonnesnumber)
- [DisposedWasteQuantityUnit](#disposedwastequantityunit)
- [EndDate](#enddate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsHazardous](#ishazardous)
- [IsRadioactive](#isradioactive)
- [IsRecordLocked](#isrecordlocked)
- [KQ_Id](#kq_id)
- [KQ_Scope3CrbnFtprntId](#kq_scope3crbnftprntid)
- [KQ_Scope3EmssnSrcId](#kq_scope3emssnsrcid)
- [KQ_StnryAssetEnvrSrcId](#kq_stnryassetenvrsrcid)
- [KQ_WasteFootprintId](#kq_wastefootprintid)
- [Name](#name)
- [Scope1EmissionsInTco2eNumber](#scope1emissionsintco2enumber)
- [Scope3CrbnFtprntId](#scope3crbnftprntid)
- [Scope3EmssnSrcId](#scope3emssnsrcid)
- [Scp3DnstrmEndLifeSoldPrdctNumber](#scp3dnstrmendlifesoldprdctnumber)
- [Scp3UpstrmWstGenInOperNumber](#scp3upstrmwstgeninopernumber)
- [StartDate](#startdate)
- [StnryAssetEnvrSrcId](#stnryassetenvrsrcid)
- [SuplScope1EmissionsInTco2eNumber](#suplscope1emissionsintco2enumber)
- [SuplScp3DnstrmEndLifeSoldPrdctNumber](#suplscp3dnstrmendlifesoldprdctnumber)
- [SuplScp3UpstrmWstGenInOperNumber](#suplscp3upstrmwstgeninopernumber)
- [SupplierId](#supplierid)
- [WasteFootprintId](#wastefootprintid)
- [WasteType](#wastetype)
- [WstDispoEmssnFctrId](#wstdispoemssnfctrid)

### CalculationDetailText

- **Field API Name:** `CalculationDetailText__c`
- **Data Type:** TEXT
- **Description:** For internal use only.The native carbon calculations metadata.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CrbnEmssnScopeAlloc

- **Field API Name:** `CrbnEmssnScopeAlloc__c`
- **Data Type:** TEXT
- **Description:** The allocation of scope emissions that override the scope allocation defined for the waste type and the disposal type.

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
- **Description:** Description of the generated waste. Maximum size is 255 characters.

### DisposalSiteType

- **Field API Name:** `ssot__DisposalSiteType__c`
- **Data Type:** TEXT
- **Description:** The type of disposal site. The emissions from waste disposal are considered as scope 3 emissions when you select Offsite and as scope 1 emissions when you select Onsite.

### DisposalType

- **Field API Name:** `ssot__DisposalType__c`
- **Data Type:** TEXT
- **Description:** The type of generated waste. Maximum size is 15 characters.

### DisposedWasteQtyUnitRefId

- **Field API Name:** `DisposedWasteQtyUnitRefId__c`
- **Data Type:** TEXT
- **Description:** The custom disposed waste quantity unit of measure that's associated with the generated waste.

### DisposedWasteQuantity

- **Field API Name:** `ssot__DisposedWasteQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Required. The count or numerical value of the generated waste quantity.

### DisposedWasteQuantityinTonnesNumber

- **Field API Name:** `DisposedWasteQuantityinTonnesNumber__c`
- **Data Type:** DOUBLE
- **Description:** The quantity of disposed waste in tonnes that’s calculated based on the disposed waste quantity and disposed waste quantity unit.

### DisposedWasteQuantityUnit

- **Field API Name:** `ssot__DisposedWasteQuantityUnit__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the disposed waste quantity unit.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date until when the waste-related data is sent for reporting.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this GeneratedWaste record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsHazardous

- **Field API Name:** `ssot__IsHazardous__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the generated waste is hazardous (true) or not (false).

### IsRadioactive

- **Field API Name:** `IsRadioactive__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the waste material is radioactive (true) or not (false).

### IsRecordLocked

- **Field API Name:** `IsRecordLocked__c`
- **Data Type:** BOOLEAN
- **Description:** The default value is 'false'.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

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

### KQ_WasteFootprintId

- **Field API Name:** `KQ_WasteFootprintId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for WasteFootprintId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the record.

### Scope1EmissionsInTco2eNumber

- **Field API Name:** `Scope1EmissionsInTco2eNumber__c`
- **Data Type:** DOUBLE
- **Description:** The scope 1 emissions from associated stationary assets for waste that’s disposed onsite.

### Scope3CrbnFtprntId

- **Field API Name:** `ssot__Scope3CrbnFtprntId__c`
- **Data Type:** TEXT
- **Description:** The scope 3 carbon footprint record associated with this generated waste record. This specified record is used to aggregate scope 3 waste-related emissions and the other scope 3 emissions.

### Scope3EmssnSrcId

- **Field API Name:** `ssot__Scope3EmssnSrcId__c`
- **Data Type:** TEXT
- **Description:** The scope 3 emissions source record associated with the waste related to non-stationary assets, such as waste related to the end-of-life treatment of sold products.

### Scp3DnstrmEndLifeSoldPrdctNumber

- **Field API Name:** `Scp3DnstrmEndLifeSoldPrdctNumber__c`
- **Data Type:** DOUBLE
- **Description:** The scope 3 downstream emissions from the end-of-life treatment of sold products. This value is calculated based on the waste associated with scope 3 emissions source.

### Scp3UpstrmWstGenInOperNumber

- **Field API Name:** `Scp3UpstrmWstGenInOperNumber__c`
- **Data Type:** DOUBLE
- **Description:** The scope 3 upstream emissions from the waste generated in operations. This value is calculated based on the waste associated with the stationary asset environmental source that’s disposed offsite.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date from when the waste-related data is sent for reporting.

### StnryAssetEnvrSrcId

- **Field API Name:** `ssot__StnryAssetEnvrSrcId__c`
- **Data Type:** TEXT
- **Description:** The stationary asset environmental source record associated with the waste related to stationary assets, such as the waste generated in operations.

### SuplScope1EmissionsInTco2eNumber

- **Field API Name:** `ssot__SuplScope1EmissionsInTco2eNumber__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 1 emissions value that's added to the total scope 1 emissions.

### SuplScp3DnstrmEndLifeSoldPrdctNumber

- **Field API Name:** `ssot__SuplScp3DnstrmEndLifeSoldPrdctNumber__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental downstream scope 3 emissions from the end-of-life treatment of sold products. This value is added to the total scope 3 downstream emissions from the end-of-life treatment of sold products.

### SuplScp3UpstrmWstGenInOperNumber

- **Field API Name:** `ssot__SuplScp3UpstrmWstGenInOperNumber__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental upstream scope 3 emissions from the waste generated in operations. This value is added to the total scope 3 upstream emissions from waste generated in operations.

### SupplierId

- **Field API Name:** `ssot__SupplierId__c`
- **Data Type:** TEXT
- **Description:** The supplier associated with this generated waste record.

### WasteFootprintId

- **Field API Name:** `ssot__WasteFootprintId__c`
- **Data Type:** TEXT
- **Description:** The waste footprint record associated with this generated waste record. This value is used to aggregate the waste quantity and the waste-related emissions data.

### WasteType

- **Field API Name:** `ssot__WasteType__c`
- **Data Type:** TEXT
- **Description:** Required. The type of generated waste. Maximum size is 15 characters.

### WstDispoEmssnFctrId

- **Field API Name:** `ssot__WstDispoEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** The waste disposal emissions factor set record that's used to calculate emissions based on the waste type and disposal type.
