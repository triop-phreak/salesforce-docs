---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b1a663410d40e6a79011441fa118604c6a9ae1fd5fd1c9df6d6a6a7d4a9aba6d
title: Stnry Asset Wtr Ftprnt Itm DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-stnryassetwtrftprntitmdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stnryassetwtrftprntitmdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f432b7e9862e6d0e0158e471cee28b936e400a49a6403a37d8f4efb2fd29a616
products:
  - Data 360
---
# Stnry Asset Wtr Ftprnt Itm DMO

Represents the water footprint of a stationary asset for a specific period.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `StnryAssetWtrFtprntItm_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParentWaterFootprintId** has a FOREIGNKEY relationship with the [Stationary Asset Water Footprint DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stnryassetwaterfootprintdmo-dmo.md) `Id` field.
- **PrevYearWtrFtprntItemId** has a FOREIGNKEY relationship with the [Stnry Asset Wtr Ftprnt Itm DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stnryassetwtrftprntitmdmo-dmo.md) `Id` field.


## Fields

- [ActivitySourceType](#activitysourcetype)
- [ActivityType](#activitytype)
- [BaselineWaterStressCd](#baselinewaterstresscd)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsRecordLockedInd](#isrecordlockedind)
- [KQ_Id](#kq_id)
- [KQ_ParentWaterFootprintId](#kq_parentwaterfootprintid)
- [KQ_PrevYearWtrFtprntItemId](#kq_prevyearwtrftprntitemid)
- [ParentWaterFootprintId](#parentwaterfootprintid)
- [PrevYearWtrFtprntItemId](#prevyearwtrftprntitemid)
- [QuantityInMlQty](#quantityinmlqty)
- [StnryAssetWtrFtprntItmIndexTxt](#stnryassetwtrftprntitmindextxt)
- [StnryAssetWtrFtprntItmName](#stnryassetwtrftprntitmname)
- [TotalCostAmt](#totalcostamt)
- [TreatmentType](#treatmenttype)
- [WaterActivityPct](#wateractivitypct)

### ActivitySourceType

- **Field API Name:** `ActivitySourceType__c`
- **Data Type:** TEXT
- **Description:** The type of water source for the water activity.

### ActivityType

- **Field API Name:** `ActivityType__c`
- **Data Type:** TEXT
- **Description:** The type of water activity for the stationary asset.

### BaselineWaterStressCd

- **Field API Name:** `BaselineWaterStressCd__c`
- **Data Type:** TEXT
- **Description:** The baseline water stress level of the water source.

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

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the stationary asset water footprint item record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsRecordLockedInd

- **Field API Name:** `IsRecordLockedInd__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the water footprint item record and its associated records are locked for editing.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentWaterFootprintId

- **Field API Name:** `KQ_ParentWaterFootprintId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentWaterFootprintId

### KQ_PrevYearWtrFtprntItemId

- **Field API Name:** `KQ_PrevYearWtrFtprntItemId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PrevYearWtrFtprntItemId

### ParentWaterFootprintId

- **Field API Name:** `ParentWaterFootprintId__c`
- **Data Type:** TEXT
- **Description:** The parent water footprint record that the water footprint item belongs to.

### PrevYearWtrFtprntItemId

- **Field API Name:** `PrevYearWtrFtprntItemId__c`
- **Data Type:** TEXT
- **Description:** The water footprint item for the same activity in the previous year.

### QuantityInMlQty

- **Field API Name:** `QuantityInMlQty__c`
- **Data Type:** DOUBLE
- **Description:** The quantity of water for the activity type, in megaliters (ML).

### StnryAssetWtrFtprntItmIndexTxt

- **Field API Name:** `StnryAssetWtrFtprntItmIndexTxt__c`
- **Data Type:** TEXT
- **Description:** A system-generated composite key derived from the activity type, activity source type, baseline water stress, and treatment type. Together with the parent water footprint, this key uniquely identifies a water footprint item.

### StnryAssetWtrFtprntItmName

- **Field API Name:** `StnryAssetWtrFtprntItmName__c`
- **Data Type:** TEXT
- **Description:** The name of the stationary asset water footprint item record.

### TotalCostAmt

- **Field API Name:** `TotalCostAmt__c`
- **Data Type:** CURRENCY
- **Description:** The total cost of the water footprint item.

### TreatmentType

- **Field API Name:** `TreatmentType__c`
- **Data Type:** TEXT
- **Description:** The type of treatment and discharge activity performed on the water.

### WaterActivityPct

- **Field API Name:** `WaterActivityPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of the total water usage attributed to the water activity.
