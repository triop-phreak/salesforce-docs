---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: deb5809d3761538e4ec386987ec53b4a2a768f722cedf4a7ec575bcb098e4d52
title: Appraisal Item Provider Val DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-appraisalitemprovidervaldmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-appraisalitemprovidervaldmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6aa46a4a21efb874dd1d9af7bdd58c17bb627ec6df19395fee4f758b833e8e6
products:
  - Data 360
---
# Appraisal Item Provider Val DMO

Represents a valuation of the item that is appraised.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AppraisalItemProviderVal_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AppraisalItemId** has a FOREIGNKEY relationship with the [Appraisal Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-appraisalitemdmo-dmo.md) `Id` field.


## Fields

- [AppraisalItemId](#appraisalitemid)
- [AverageConditionValueAmt](#averageconditionvalueamt)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CleanConditionValueAmt](#cleanconditionvalueamt)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AppraisalItemId](#kq_appraisalitemid)
- [KQ_Id](#kq_id)
- [ProviderName](#providername)
- [RoughConditionValueAmt](#roughconditionvalueamt)
- [ValuationDateTime](#valuationdatetime)

### AppraisalItemId

- **Field API Name:** `AppraisalItemId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### AverageConditionValueAmt

- **Field API Name:** `AverageConditionValueAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the average condition value amt. Do not include currency symbols or commas.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CleanConditionValueAmt

- **Field API Name:** `CleanConditionValueAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the clean condition value amt. Do not include currency symbols or commas.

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
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AppraisalItemId

- **Field API Name:** `KQ_AppraisalItemId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AppraisalItemId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### ProviderName

- **Field API Name:** `ProviderName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the provider name.

### RoughConditionValueAmt

- **Field API Name:** `RoughConditionValueAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the rough condition value amt. Do not include currency symbols or commas.

### ValuationDateTime

- **Field API Name:** `ValuationDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the valuation date time.
