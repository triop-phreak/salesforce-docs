---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 82bb67a48041fe5de6d51cfb50af04a207d537319fcf382eab1dea9fea5ad279
title: Annual Emssn Rdctn Target DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-annualemssnrdctntargetdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-annualemssnrdctntargetdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa3a050e80d3eaf481fbdbfa8b3902ab9ee75bdff043f38e4683b7a791439d13
products:
  - Data 360
---
# Annual Emssn Rdctn Target DMO

Represents information about the emissions reduction target set by a company for a particular year.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AnnualEmssnRdctnTarget_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParentTargetId** has a FOREIGNKEY relationship with the [Emssn Reduction Target DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emssnreductiontargetdmo-dmo.md) `Id` field.


## Fields

- [AnnualEmssnRdctnTargetName](#annualemssnrdctntargetname)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EmissionsReductionPercentage](#emissionsreductionpercentage)
- [EmssnIntensityRedctnPercentage](#emssnintensityredctnpercentage)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ParentTargetId](#kq_parenttargetid)
- [OtherTargetKpiChangePercentage](#othertargetkpichangepercentage)
- [OtherTargetKpiInTargetYear](#othertargetkpiintargetyear)
- [ParentTargetId](#parenttargetid)
- [Scope3GhgCatgTgtEmssnRdctnNumber](#scope3ghgcatgtgtemssnrdctnnumber)
- [Scope3GhgCatgTgtEmssnRdctnPercentage](#scope3ghgcatgtgtemssnrdctnpercentage)
- [TargetEmissionsIntensityNumber](#targetemissionsintensitynumber)
- [TargetEmissionsNumber](#targetemissionsnumber)
- [TargetYear](#targetyear)

### AnnualEmssnRdctnTargetName

- **Field API Name:** `AnnualEmssnRdctnTargetName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the annual emssn rdctn target name.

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

### EmissionsReductionPercentage

- **Field API Name:** `EmissionsReductionPercentage__c`
- **Data Type:** PERCENT
- **Description:** Plain number percentage value representing the emissions reduction percentage.

### EmssnIntensityRedctnPercentage

- **Field API Name:** `EmssnIntensityRedctnPercentage__c`
- **Data Type:** PERCENT
- **Description:** Plain number percentage value representing the emssn intensity redctn percentage.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentTargetId

- **Field API Name:** `KQ_ParentTargetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentTargetId

### OtherTargetKpiChangePercentage

- **Field API Name:** `OtherTargetKpiChangePercentage__c`
- **Data Type:** PERCENT
- **Description:** Plain number percentage value representing the other target kpi change percentage.

### OtherTargetKpiInTargetYear

- **Field API Name:** `OtherTargetKpiInTargetYear__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the other target kpi in target year. Do not include currency symbols or commas.

### ParentTargetId

- **Field API Name:** `ParentTargetId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Scope3GhgCatgTgtEmssnRdctnNumber

- **Field API Name:** `Scope3GhgCatgTgtEmssnRdctnNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the scope3 ghg catg tgt emssn rdctn number. Do not include currency symbols or commas.

### Scope3GhgCatgTgtEmssnRdctnPercentage

- **Field API Name:** `Scope3GhgCatgTgtEmssnRdctnPercentage__c`
- **Data Type:** PERCENT
- **Description:** Plain number percentage value representing the scope3 ghg catg tgt emssn rdctn percentage.

### TargetEmissionsIntensityNumber

- **Field API Name:** `TargetEmissionsIntensityNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the target emissions intensity number. Do not include currency symbols or commas.

### TargetEmissionsNumber

- **Field API Name:** `TargetEmissionsNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the target emissions number. Do not include currency symbols or commas.

### TargetYear

- **Field API Name:** `TargetYear__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the target year.
