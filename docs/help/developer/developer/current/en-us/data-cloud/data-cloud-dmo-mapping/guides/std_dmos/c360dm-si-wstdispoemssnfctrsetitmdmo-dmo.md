---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 469f9058537211ec4851e3211d2f11daa54fe05dd145b33bbcf8eadf602c4df3
title: Wst Dispo Emssn Fctr Set Itm DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-wstdispoemssnfctrsetitmdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-wstdispoemssnfctrsetitmdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 580d1dc0b3732bd5a45c17ff10e3d8d42ca98ea752d5db9e9f7d884761b2f2dc
products:
  - Data 360
---
# Wst Dispo Emssn Fctr Set Itm DMO

Represents the individual emissions factors for scope 3 waste handling based on the waste type and disposal type.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `WstDispoEmssnFctrSetItm_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParentEmissionFactorId** has a FOREIGNKEY relationship with the [Wst Dispo Emssn Fctr Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-wstdispoemssnfctrsetdmo-dmo.md) `Id` field.
- **ReferenceDataLoadLogId** has a FOREIGNKEY relationship with the [Reference Data Load Log DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-referencedataloadlogdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DisposalType](#disposaltype)
- [EmissionsFactorValueQty](#emissionsfactorvalueqty)
- [EmissionsFactorValueUnit](#emissionsfactorvalueunit)
- [EmssnFctrTco2eTonneWstMtrlQty](#emssnfctrtco2etonnewstmtrlqty)
- [ExternalIdentifier](#externalidentifier)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ParentEmissionFactorId](#kq_parentemissionfactorid)
- [KQ_ReferenceDataLoadLogId](#kq_referencedataloadlogid)
- [ParentEmissionFactorId](#parentemissionfactorid)
- [ReferenceDataLoadLogId](#referencedataloadlogid)
- [ShouldLockDtastUpdtForRecInd](#shouldlockdtastupdtforrecind)
- [WasteType](#wastetype)
- [WstDispoEmssnFctrSetItmName](#wstdispoemssnfctrsetitmname)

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

### DisposalType

- **Field API Name:** `DisposalType__c`
- **Data Type:** TEXT
- **Description:** The type of waste disposal.

### EmissionsFactorValueQty

- **Field API Name:** `EmissionsFactorValueQty__c`
- **Data Type:** DOUBLE
- **Description:** The emissions factor value that converts the waste quantity into the corresponding emissions.

### EmissionsFactorValueUnit

- **Field API Name:** `EmissionsFactorValueUnit__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the emissions factor value.

### EmssnFctrTco2eTonneWstMtrlQty

- **Field API Name:** `EmssnFctrTco2eTonneWstMtrlQty__c`
- **Data Type:** DOUBLE
- **Description:** The emissions factor value, in metric tonnes of carbon dioxide equivalent (tCO2e) per tonne of waste material. This value is calculated from the emissions factor value and its unit of measure.

### ExternalIdentifier

- **Field API Name:** `ExternalIdentifier__c`
- **Data Type:** TEXT
- **Description:** The external identifier of the waste disposal emissions factor set item record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the waste disposal emissions factor set item record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentEmissionFactorId

- **Field API Name:** `KQ_ParentEmissionFactorId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentEmissionFactorId

### KQ_ReferenceDataLoadLogId

- **Field API Name:** `KQ_ReferenceDataLoadLogId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReferenceDataLoadLogId

### ParentEmissionFactorId

- **Field API Name:** `ParentEmissionFactorId__c`
- **Data Type:** TEXT
- **Description:** The waste disposal emissions factor set that the item belongs to.

### ReferenceDataLoadLogId

- **Field API Name:** `ReferenceDataLoadLogId__c`
- **Data Type:** TEXT
- **Description:** The reference data load log record associated with the waste disposal emissions factor set item.

### ShouldLockDtastUpdtForRecInd

- **Field API Name:** `ShouldLockDtastUpdtForRecInd__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the waste disposal emissions factor set item record can be locked from dataset updates.

### WasteType

- **Field API Name:** `WasteType__c`
- **Data Type:** TEXT
- **Description:** The type of waste.

### WstDispoEmssnFctrSetItmName

- **Field API Name:** `WstDispoEmssnFctrSetItmName__c`
- **Data Type:** TEXT
- **Description:** The name of the waste disposal emissions factor set item record.
