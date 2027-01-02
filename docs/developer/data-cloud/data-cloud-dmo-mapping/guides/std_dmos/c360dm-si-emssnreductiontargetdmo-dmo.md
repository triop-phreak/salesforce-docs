---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8851d07f1c8693136d2c2df6bfae7812eb2b66023c3d2ef9aaa41bb33100cc6c
title: Emssn Reduction Target DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-emssnreductiontargetdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emssnreductiontargetdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d183799e850aa254479b1313671176dbe45675726879ddf9e137a845f8320ddb
products:
  - Data 360
---
# Emssn Reduction Target DMO

Science-based or non-science-based target set by a company to fulfill its emissions reduction commitment. It indicates the company’s emissions reduction goal which could be to reduce carbon emissions or increase renewable energy for reaching a target

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `EmssnReductionTarget_std__dlm`  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **EmssnRdctnCommitmentId** has a FOREIGNKEY relationship with the [Emssn Rdctn Commitment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emssnrdctncommitmentdmo-dmo.md) `Id` field.
- **AnnualEmissionsInventoryId** has a FOREIGNKEY relationship with the [Annual Emissions Inventory DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-annualemissionsinventorydmo-dmo.md) `Id` field.
- **EmissionsActivityId** has a FOREIGNKEY relationship with the [Emissions Activity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emissionsactivitydmo-dmo.md) `Id` field.


## Fields

- [AbsoluteContractionPercentage](#absolutecontractionpercentage)
- [ActivityUnit](#activityunit)
- [AnnualEmissionsInventoryId](#annualemissionsinventoryid)
- [BaseYearActivityNbr](#baseyearactivitynbr)
- [BaseYearEmissionIntensityNbr](#baseyearemissionintensitynbr)
- [BaseYearEmissionsNbr](#baseyearemissionsnbr)
- [BaseYearNbr](#baseyearnbr)
- [BusinessLine](#businessline)
- [BusinessRegion](#businessregion)
- [Category](#category)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Country](#country)
- [CustomAbsoluteContractionPct](#customabsolutecontractionpct)
- [CustomTargetSettingMethod](#customtargetsettingmethod)
- [CustomTargetType](#customtargettype)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EmissionsActivityId](#emissionsactivityid)
- [EmssnRdctnCommitmentId](#emssnrdctncommitmentid)
- [EmssnReductionTargetName](#emssnreductiontargetname)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AnnualEmissionsInventoryId](#kq_annualemissionsinventoryid)
- [KQ_EmissionsActivityId](#kq_emissionsactivityid)
- [KQ_EmssnRdctnCommitmentId](#kq_emssnrdctncommitmentid)
- [KQ_Id](#kq_id)
- [Level](#level)
- [OtherTargetKpiChangePct](#othertargetkpichangepct)
- [OtherTargetKpiInBaseYear](#othertargetkpiinbaseyear)
- [OtherTargetKpiInTargetYear](#othertargetkpiintargetyear)
- [OtherTargetKpiName](#othertargetkpiname)
- [TargetEmissionsCalculatorName](#targetemissionscalculatorname)
- [TargetEmssnChangePct](#targetemssnchangepct)
- [TargetEmssnIntensityChangePct](#targetemssnintensitychangepct)
- [TargetSettingMethod](#targetsettingmethod)
- [TargetType](#targettype)
- [TargetTypeCommitmentActivityKey](#targettypecommitmentactivitykey)
- [TargetYear](#targetyear)
- [TargetYearActivityNbr](#targetyearactivitynbr)
- [TargetYearEmissionsIntensityNbr](#targetyearemissionsintensitynbr)
- [TargetYearEmissionsNbr](#targetyearemissionsnbr)
- [TargetYearOutputCalcType](#targetyearoutputcalctype)

### AbsoluteContractionPercentage

- **Field API Name:** `AbsoluteContractionPercentage__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the absolute contraction percentage.

### ActivityUnit

- **Field API Name:** `ActivityUnit__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the activity unit.

### AnnualEmissionsInventoryId

- **Field API Name:** `AnnualEmissionsInventoryId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### BaseYearActivityNbr

- **Field API Name:** `BaseYearActivityNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the base year activity nbr. Do not include currency symbols or commas.

### BaseYearEmissionIntensityNbr

- **Field API Name:** `BaseYearEmissionIntensityNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the base year emission intensity nbr. Do not include currency symbols or commas.

### BaseYearEmissionsNbr

- **Field API Name:** `BaseYearEmissionsNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the base year emissions nbr. Do not include currency symbols or commas.

### BaseYearNbr

- **Field API Name:** `BaseYearNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the base year nbr. Do not include currency symbols or commas.

### BusinessLine

- **Field API Name:** `BusinessLine__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the business line.

### BusinessRegion

- **Field API Name:** `BusinessRegion__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the business region.

### Category

- **Field API Name:** `Category__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the category.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### Country

- **Field API Name:** `Country__c`
- **Data Type:** TEXT
- **Description:** Country associated with the record or engagement.

### CustomAbsoluteContractionPct

- **Field API Name:** `CustomAbsoluteContractionPct__c`
- **Data Type:** PERCENT
- **Description:** Plain number percentage value representing the custom absolute contraction pct.

### CustomTargetSettingMethod

- **Field API Name:** `CustomTargetSettingMethod__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the custom target setting method.

### CustomTargetType

- **Field API Name:** `CustomTargetType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the custom target type.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** Description of this record.

### EmissionsActivityId

- **Field API Name:** `EmissionsActivityId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EmssnRdctnCommitmentId

- **Field API Name:** `EmssnRdctnCommitmentId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EmssnReductionTargetName

- **Field API Name:** `EmssnReductionTargetName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the emssn reduction target name.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AnnualEmissionsInventoryId

- **Field API Name:** `KQ_AnnualEmissionsInventoryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AnnualEmissionsInventoryId

### KQ_EmissionsActivityId

- **Field API Name:** `KQ_EmissionsActivityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EmissionsActivityId

### KQ_EmssnRdctnCommitmentId

- **Field API Name:** `KQ_EmssnRdctnCommitmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EmssnRdctnCommitmentId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Level

- **Field API Name:** `Level__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the level.

### OtherTargetKpiChangePct

- **Field API Name:** `OtherTargetKpiChangePct__c`
- **Data Type:** PERCENT
- **Description:** Plain number percentage value representing the other target kpi change pct.

### OtherTargetKpiInBaseYear

- **Field API Name:** `OtherTargetKpiInBaseYear__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the other target kpi in base year. Do not include currency symbols or commas.

### OtherTargetKpiInTargetYear

- **Field API Name:** `OtherTargetKpiInTargetYear__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the other target kpi in target year. Do not include currency symbols or commas.

### OtherTargetKpiName

- **Field API Name:** `OtherTargetKpiName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the other target kpi name.

### TargetEmissionsCalculatorName

- **Field API Name:** `TargetEmissionsCalculatorName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the target emissions calculator name.

### TargetEmssnChangePct

- **Field API Name:** `TargetEmssnChangePct__c`
- **Data Type:** PERCENT
- **Description:** Plain number percentage value representing the target emssn change pct.

### TargetEmssnIntensityChangePct

- **Field API Name:** `TargetEmssnIntensityChangePct__c`
- **Data Type:** PERCENT
- **Description:** Plain number percentage value representing the target emssn intensity change pct.

### TargetSettingMethod

- **Field API Name:** `TargetSettingMethod__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the target setting method.

### TargetType

- **Field API Name:** `TargetType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the target type.

### TargetTypeCommitmentActivityKey

- **Field API Name:** `TargetTypeCommitmentActivityKey__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the target type commitment activity key.

### TargetYear

- **Field API Name:** `TargetYear__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the target year.

### TargetYearActivityNbr

- **Field API Name:** `TargetYearActivityNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the target year activity nbr. Do not include currency symbols or commas.

### TargetYearEmissionsIntensityNbr

- **Field API Name:** `TargetYearEmissionsIntensityNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the target year emissions intensity nbr. Do not include currency symbols or commas.

### TargetYearEmissionsNbr

- **Field API Name:** `TargetYearEmissionsNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the target year emissions nbr. Do not include currency symbols or commas.

### TargetYearOutputCalcType

- **Field API Name:** `TargetYearOutputCalcType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the target year output calc type.
