---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ad66bd70afe51c48fc52d94b3f9461eb849047ae54e32c8c35fe36a187826b0
title: Asset Depreciation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-assetdepreciationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetdepreciationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c93386346c16161afbab0b11421d4427a8907005696385b28d3e386dea027479
products:
  - Data 360
---
# Asset Depreciation DMO

Represents the financial reduction in the value of an asset over time due to usage or obsolescence.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AssetDepreciation_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AssetId** has a FOREIGNKEY relationship with the [Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetdmo-dmo.md) `Id` field.
- **DepreciationPlanId** has a FOREIGNKEY relationship with the [Depreciation Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-depreciationplandmo-dmo.md) `Id` field.


## Fields

- [AccumulatedDepreciationAmt](#accumulateddepreciationamt)
- [AcquisitionCostAmt](#acquisitioncostamt)
- [AssetId](#assetid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CurrentBookValueAmt](#currentbookvalueamt)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DepreciationDayOfMonth](#depreciationdayofmonth)
- [DepreciationEndDate](#depreciationenddate)
- [DepreciationPlanId](#depreciationplanid)
- [DepreciationPostingPeriodName](#depreciationpostingperiodname)
- [DepreciationStartDate](#depreciationstartdate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AssetId](#kq_assetid)
- [KQ_DepreciationPlanId](#kq_depreciationplanid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [NextDepreciationDate](#nextdepreciationdate)
- [SalvageValueAmt](#salvagevalueamt)
- [UsefulLifeNbr](#usefullifenbr)
- [UsefulLifeUnitType](#usefullifeunittype)

### AccumulatedDepreciationAmt

- **Field API Name:** `AccumulatedDepreciationAmt__c`
- **Data Type:** CURRENCY
- **Description:** The total depreciation amount accumulated from the depreciation schedule.

### AcquisitionCostAmt

- **Field API Name:** `AcquisitionCostAmt__c`
- **Data Type:** CURRENCY
- **Description:** The total amount paid to acquire the asset.

### AssetId

- **Field API Name:** `AssetId__c`
- **Data Type:** TEXT
- **Description:** The asset record associated with the depreciation details.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CurrentBookValueAmt

- **Field API Name:** `CurrentBookValueAmt__c`
- **Data Type:** CURRENCY
- **Description:** The asset's current value, calculated as the acquisition cost minus accumulated depreciation.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DepreciationDayOfMonth

- **Field API Name:** `DepreciationDayOfMonth__c`
- **Data Type:** DOUBLE
- **Description:** The day of the month when depreciation expenses are recorded.

### DepreciationEndDate

- **Field API Name:** `DepreciationEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the depreciation calculation ends.

### DepreciationPlanId

- **Field API Name:** `DepreciationPlanId__c`
- **Data Type:** TEXT
- **Description:** The depreciation plan governing the calculation for this asset.

### DepreciationPostingPeriodName

- **Field API Name:** `DepreciationPostingPeriodName__c`
- **Data Type:** TEXT
- **Description:** The accounting period during which the depreciation is posted.

### DepreciationStartDate

- **Field API Name:** `DepreciationStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the depreciation calculation begins.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the asset depreciation record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AssetId

- **Field API Name:** `KQ_AssetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssetId

### KQ_DepreciationPlanId

- **Field API Name:** `KQ_DepreciationPlanId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DepreciationPlanId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `Name__c`
- **Data Type:** TEXT
- **Description:** The name of the asset depreciation record.

### NextDepreciationDate

- **Field API Name:** `NextDepreciationDate__c`
- **Data Type:** DATEONLY
- **Description:** The scheduled date for the asset's next depreciation calculation.

### SalvageValueAmt

- **Field API Name:** `SalvageValueAmt__c`
- **Data Type:** CURRENCY
- **Description:** The estimated residual value of the asset at the end of its useful life.

### UsefulLifeNbr

- **Field API Name:** `UsefulLifeNbr__c`
- **Data Type:** DOUBLE
- **Description:** The estimated duration of the asset's useful life for depreciation purposes.

### UsefulLifeUnitType

- **Field API Name:** `UsefulLifeUnitType__c`
- **Data Type:** TEXT
- **Description:** The unit of time, such as months or years, used to measure the asset's useful life.
