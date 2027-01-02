---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5aa19bd8dd7c1aa61a8d1e66cddfbbba76f940f8258032995dd04e79b17339c9
title: Monthly Usage Trkg Data Gap DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-monthlyusagetrkgdatagapdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-monthlyusagetrkgdatagapdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 413cf8068119336dcba7587844502a667a01270bb6c585b3982a736deaae1f14
products:
  - Data 360
---
# Monthly Usage Trkg Data Gap DMO

Represents a gap in the tracking of fuel usage data for the month.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `MonthlyUsageTrkgDataGap_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SourceObjectId** has a FOREIGNKEY relationship with the [Stationary Asset Environmental Source DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stationaryassetenvsourcedmo-dmo.md) `Id` field.
- **SourceObjectId** has a FOREIGNKEY relationship with the [Vehicle Asset Emissions Source DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-vehicleassetemissionssourcedmo-dmo.md) `Id` field.
- **SourceObjectId** has a FOREIGNKEY relationship with the [Scope 3 Emissions Source DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-scope3emissionssourcedmo-dmo.md) `Id` field.
- **StnryAssetEnvrSrcId** has a FOREIGNKEY relationship with the [Stationary Asset Environmental Source DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stationaryassetenvsourcedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataGapTxt](#datagaptxt)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_SourceObjectId](#kq_sourceobjectid)
- [KQ_StnryAssetEnvrSrcId](#kq_stnryassetenvrsrcid)
- [MonthCd](#monthcd)
- [MonthlyUsageTrkgDataGapName](#monthlyusagetrkgdatagapname)
- [SourceObjectId](#sourceobjectid)
- [StnryAssetEnvrSrcId](#stnryassetenvrsrcid)
- [Type](#type)
- [UsageType](#usagetype)
- [ValueTxt](#valuetxt)
- [YearCd](#yearcd)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataGapTxt

- **Field API Name:** `DataGapTxt__c`
- **Data Type:** TEXT
- **Description:** The gap in the monthly fuel usage data of the asset.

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
- **Description:** The unique identifier of the monthly usage tracking data gap record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_SourceObjectId

- **Field API Name:** `KQ_SourceObjectId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SourceObjectId

### KQ_StnryAssetEnvrSrcId

- **Field API Name:** `KQ_StnryAssetEnvrSrcId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for StnryAssetEnvrSrcId

### MonthCd

- **Field API Name:** `MonthCd__c`
- **Data Type:** TEXT
- **Description:** The month when the data gap is recorded.

### MonthlyUsageTrkgDataGapName

- **Field API Name:** `MonthlyUsageTrkgDataGapName__c`
- **Data Type:** TEXT
- **Description:** The name of the monthly usage tracking data gap record.

### SourceObjectId

- **Field API Name:** `SourceObjectId__c`
- **Data Type:** TEXT
- **Description:** The source record that stores the details of the asset that consumes the fuel. The source can be a stationary asset environmental source, a vehicle asset emissions source, or a scope 3 emissions source.

### StnryAssetEnvrSrcId

- **Field API Name:** `StnryAssetEnvrSrcId__c`
- **Data Type:** TEXT
- **Description:** The stationary asset environmental source record associated with the data gap.

### Type

- **Field API Name:** `Type__c`
- **Data Type:** TEXT
- **Description:** The type of data gap to track.

### UsageType

- **Field API Name:** `UsageType__c`
- **Data Type:** TEXT
- **Description:** The usage type of the data gap.

### ValueTxt

- **Field API Name:** `ValueTxt__c`
- **Data Type:** TEXT
- **Description:** The value of the data gap type tracked.

### YearCd

- **Field API Name:** `YearCd__c`
- **Data Type:** TEXT
- **Description:** The year when the data gap is recorded.
