---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d4560a10dbdbdc2521b067e857b1988337d4d0aeb5eca8e72a2b5016fe1da6c
title: Wst Dispo Emssn Fctr Set DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-wstdispoemssnfctrsetdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-wstdispoemssnfctrsetdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da36ca2f2a2700317c54c9838f400fd9ff3e446c314cf74edbd9d35ce6d4cc90
products:
  - Data 360
---
# Wst Dispo Emssn Fctr Set DMO

Represents the emissions factors for scope 3 waste handling.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `WstDispoEmssnFctrSet_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ReferenceDataLoadLogId** has a FOREIGNKEY relationship with the [Reference Data Load Log DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-referencedataloadlogdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EmissionFactorDataSourceTxt](#emissionfactordatasourcetxt)
- [EmissionFactorUpdateYearCd](#emissionfactorupdateyearcd)
- [ExternalIdentifierTxt](#externalidentifiertxt)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ReferenceDataLoadLogId](#kq_referencedataloadlogid)
- [ReferenceDataLoadLogId](#referencedataloadlogid)
- [ShouldLockDtastUpdtForRecInd](#shouldlockdtastupdtforrecind)
- [WstDispoEmssnFctrSetName](#wstdispoemssnfctrsetname)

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

### EmissionFactorDataSourceTxt

- **Field API Name:** `EmissionFactorDataSourceTxt__c`
- **Data Type:** TEXT
- **Description:** The source of the emissions factor reference data.

### EmissionFactorUpdateYearCd

- **Field API Name:** `EmissionFactorUpdateYearCd__c`
- **Data Type:** TEXT
- **Description:** The year when a publishing authority last updated the emissions factor reference data.

### ExternalIdentifierTxt

- **Field API Name:** `ExternalIdentifierTxt__c`
- **Data Type:** TEXT
- **Description:** The external identifier of the waste disposal emissions factor set record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the waste disposal emissions factor set record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ReferenceDataLoadLogId

- **Field API Name:** `KQ_ReferenceDataLoadLogId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReferenceDataLoadLogId

### ReferenceDataLoadLogId

- **Field API Name:** `ReferenceDataLoadLogId__c`
- **Data Type:** TEXT
- **Description:** The reference data load log record associated with the waste disposal emissions factor set.

### ShouldLockDtastUpdtForRecInd

- **Field API Name:** `ShouldLockDtastUpdtForRecInd__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the waste disposal emissions factor set record can be locked from dataset updates.

### WstDispoEmssnFctrSetName

- **Field API Name:** `WstDispoEmssnFctrSetName__c`
- **Data Type:** TEXT
- **Description:** The name of the waste disposal emissions factor set record.
