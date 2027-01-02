---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7169375f888cb2e2915320192cb68258bc27fa8071286300cfede952d2123100
title: Electr Lifecycl Emssn Fctr Set DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-electrlifecyclemssnfctrsetdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-electrlifecyclemssnfctrsetdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7cb427274ebb8f5de036a611b3587b1df8c22bf8a9b5f7320a056e14d47138b
products:
  - Data 360
---
# Electr Lifecycl Emssn Fctr Set DMO

Used to calculate greenhouse gas emissions that occur throughout the lifecycle of electricity. It includes emissions from the production of electricity and losses during the transmission and distribution of each kilowatt hour of electricity.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ElectrLifecyclEmssnFctrSet_std__dlm`  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ReferenceDataLoadLogId** has a FOREIGNKEY relationship with the [Reference Data Load Log DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-referencedataloadlogdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Country](#country)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ElectrLifecyclEmssnFctrSetName](#electrlifecyclemssnfctrsetname)
- [EmissionFactorDataSource](#emissionfactordatasource)
- [EmissionFactorUpdateYear](#emissionfactorupdateyear)
- [ExternalIdentifier](#externalidentifier)
- [FuelCycleFactorNbr](#fuelcyclefactornbr)
- [FuelCycleFactorUnit](#fuelcyclefactorunit)
- [GenlCvsnFctrRevisionDate](#genlcvsnfctrrevisiondate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ReferenceDataLoadLogId](#kq_referencedataloadlogid)
- [LifecyclTrnsmDstrFctrNbr](#lifecycltrnsmdstrfctrnbr)
- [LifecyclTrnsmDstrFctrUnit](#lifecycltrnsmdstrfctrunit)
- [ReferenceDataLoadLogId](#referencedataloadlogid)
- [ShouldLockDtastUpdtForRec](#shouldlockdtastupdtforrec)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### Country

- **Field API Name:** `Country__c`
- **Data Type:** TEXT
- **Description:** Country associated with the record or engagement.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ElectrLifecyclEmssnFctrSetName

- **Field API Name:** `ElectrLifecyclEmssnFctrSetName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the electr lifecycl emssn fctr set name.

### EmissionFactorDataSource

- **Field API Name:** `EmissionFactorDataSource__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the emission factor data source.

### EmissionFactorUpdateYear

- **Field API Name:** `EmissionFactorUpdateYear__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the emission factor update year.

### ExternalIdentifier

- **Field API Name:** `ExternalIdentifier__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the external identifier.

### FuelCycleFactorNbr

- **Field API Name:** `FuelCycleFactorNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the fuel cycle factor nbr. Do not include currency symbols or commas.

### FuelCycleFactorUnit

- **Field API Name:** `FuelCycleFactorUnit__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the fuel cycle factor unit.

### GenlCvsnFctrRevisionDate

- **Field API Name:** `GenlCvsnFctrRevisionDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the genl cvsn fctr revision date in the YYYY-MM-DD format.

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

### KQ_ReferenceDataLoadLogId

- **Field API Name:** `KQ_ReferenceDataLoadLogId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReferenceDataLoadLogId

### LifecyclTrnsmDstrFctrNbr

- **Field API Name:** `LifecyclTrnsmDstrFctrNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the lifecycl trnsm dstr fctr nbr. Do not include currency symbols or commas.

### LifecyclTrnsmDstrFctrUnit

- **Field API Name:** `LifecyclTrnsmDstrFctrUnit__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the lifecycl trnsm dstr fctr unit.

### ReferenceDataLoadLogId

- **Field API Name:** `ReferenceDataLoadLogId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ShouldLockDtastUpdtForRec

- **Field API Name:** `ShouldLockDtastUpdtForRec__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record should lock dtast updt for rec (true) or not (false).
