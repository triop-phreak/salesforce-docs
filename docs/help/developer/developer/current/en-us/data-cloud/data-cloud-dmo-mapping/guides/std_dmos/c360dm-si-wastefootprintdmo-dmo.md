---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5930a9ac29e87f80ffbbd2cf1dbbb86809d06ce08abe2758aec6838b43a33eab
title: Waste Footprint DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-wastefootprintdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-wastefootprintdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 710e4dfa43cfaab766b4e0d0c714108693ab8809946a87af0ca13a3d07a83f19
products:
  - Data 360
---
# Waste Footprint DMO

## Object Properties

**Object API Name:** `ssot__WasteFootprint__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **StnryAssetEnvrSrcId** has a FOREIGNKEY relationship with the [Stationary Asset Environmental Source DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stationaryassetenvsourcedmo-dmo.md) `Id` field.
- **Scope3EmssnSrcId** has a FOREIGNKEY relationship with the [Scope 3 Emissions Source DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-scope3emissionssourcedmo-dmo.md) `Id` field.
- **AnnualEmssnInventoryId** has a FOREIGNKEY relationship with the [Annual Emissions Inventory DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-annualemissionsinventorydmo-dmo.md) `Id` field.


## Fields

- [AnnualEmssnInventoryId](#annualemssninventoryid)
- [AuditApprovalStatus](#auditapprovalstatus)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EndDate](#enddate)
- [FootprintStage](#footprintstage)
- [GeneratedWasteDetailRecordCntCt](#generatedwastedetailrecordcntct)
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
- [Scope1EmissionsInTco2eQty](#scope1emissionsintco2eqty)
- [Scope3EmssnSrcId](#scope3emssnsrcid)
- [Scp3DnstrmEndLifeSoldPrdctQty](#scp3dnstrmendlifesoldprdctqty)
- [Scp3UpstrmWstGenInOperQty](#scp3upstrmwstgeninoperqty)
- [StartDate](#startdate)
- [StnryAssetEnvrSrcId](#stnryassetenvrsrcid)
- [SuplScope1EmissionsInTco2eQty](#suplscope1emissionsintco2eqty)
- [SuplScp3DnstrmEndLifeSoldPrdctNumber](#suplscp3dnstrmendlifesoldprdctnumber)
- [SuplScp3UpstrmWstGenInOperNumber](#suplscp3upstrmwstgeninopernumber)
- [TotalWasteQuantityinTonnesQty](#totalwastequantityintonnesqty)

### AnnualEmssnInventoryId

- **Field API Name:** `ssot__AnnualEmssnInventoryId__c`
- **Data Type:** TEXT
- **Description:** The emissions inventory associated with the aggregate waste footprint emissions.

### AuditApprovalStatus

- **Field API Name:** `ssot__AuditApprovalStatus__c`
- **Data Type:** TEXT
- **Description:** The status of audit approval for this waste footprint record.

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

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of the waste footprint. Maximum size is 255 characters.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date until when the waste-usage data is sent for reporting.

### FootprintStage

- **Field API Name:** `ssot__FootprintStage__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the footprint stage.

### GeneratedWasteDetailRecordCntCt

- **Field API Name:** `GeneratedWasteDetailRecordCntCt__c`
- **Data Type:** DOUBLE
- **Description:** The number of generated waste records associated with this waste footprint record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this WasteFootprint record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsRecordLockedInd

- **Field API Name:** `IsRecordLockedInd__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the waste footprint record and the associated energy use records are locked for editing. The default value is 'false'.

### IsRecordLockedInternalInd

- **Field API Name:** `IsRecordLockedInternalInd__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the waste footprint record and the associated energy use records are locked for editing.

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

- **Field API Name:** `ssot__ReportingDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when this waste footprint record data is due to be sent to a reporting body.

### ReportingYear

- **Field API Name:** `ssot__ReportingYear__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the reporting year.

### Scope1EmissionsInTco2eQty

- **Field API Name:** `Scope1EmissionsInTco2eQty__c`
- **Data Type:** DOUBLE
- **Description:** The scope 1 emissions value that's calculated based on scope 1 emissions from the associated generated waste records.

### Scope3EmssnSrcId

- **Field API Name:** `ssot__Scope3EmssnSrcId__c`
- **Data Type:** TEXT
- **Description:** The scope 3 emissions source record associated with the waste related to non-stationary assets, such as waste related to the end-of-life treatment of sold products.

### Scp3DnstrmEndLifeSoldPrdctQty

- **Field API Name:** `Scp3DnstrmEndLifeSoldPrdctQty__c`
- **Data Type:** DOUBLE
- **Description:** The scope 3 downstream emissions from the end-of-life treatment of sold products. This value is calculated based on the associated generated waste records.

### Scp3UpstrmWstGenInOperQty

- **Field API Name:** `Scp3UpstrmWstGenInOperQty__c`
- **Data Type:** DOUBLE
- **Description:** The scope 3 upstream emissions from the waste generated in operations. This value is calculated based on the associated generated waste records.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date from when the waste-usage data is sent for reporting.

### StnryAssetEnvrSrcId

- **Field API Name:** `ssot__StnryAssetEnvrSrcId__c`
- **Data Type:** TEXT
- **Description:** The stationary asset environmental source record associated with the waste related to stationary assets, such as the waste generated in operations.

### SuplScope1EmissionsInTco2eQty

- **Field API Name:** `SuplScope1EmissionsInTco2eQty__c`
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

### TotalWasteQuantityinTonnesQty

- **Field API Name:** `TotalWasteQuantityinTonnesQty__c`
- **Data Type:** DOUBLE
- **Description:** The total quantity of waste in tonnes that's calculated based on the associated generated waste records.
