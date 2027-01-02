---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be9eb01635aefce4aef7a0a4f20bd7aa5bdd40504794c7226fe93cfdf529778a
title: Othr Lifecycl Emssn Fctr Set DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-othrlifecyclemssnfctrsetdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-othrlifecyclemssnfctrsetdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a5409f0883cbc970fb55dec4f4c9aeb39f4a99b7fb96d81975d0ff202f0e51c3
products:
  - Data 360
---
# Othr Lifecycl Emssn Fctr Set DMO

Represents a collection of emissions factors used to calculate emissions that occur throughout the fuel lifecycle, from extraction to end-of-life. These fuels are used in stationary and vehicle assets other than electricity.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `OthrLifecyclEmssnFctrSet_std__dlm`  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ReferenceDataLoadLogId** has a FOREIGNKEY relationship with the [Reference Data Load Log DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-referencedataloadlogdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Ch4GlblWarmingPotNbr](#ch4glblwarmingpotnbr)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EmissionFactorDataSource](#emissionfactordatasource)
- [EmissionFactorUpdateYear](#emissionfactorupdateyear)
- [ExternalIdentifier](#externalidentifier)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ReferenceDataLoadLogId](#kq_referencedataloadlogid)
- [N2oGlblWarmingPotNbr](#n2oglblwarmingpotnbr)
- [OthrLifecyclEmssnFctrSetName](#othrlifecyclemssnfctrsetname)
- [ReferenceDataLoadLogId](#referencedataloadlogid)
- [ShouldLockDtastUpdtForRec](#shouldlockdtastupdtforrec)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### Ch4GlblWarmingPotNbr

- **Field API Name:** `Ch4GlblWarmingPotNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the ch4 glbl warming pot nbr. Do not include currency symbols or commas.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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

### N2oGlblWarmingPotNbr

- **Field API Name:** `N2oGlblWarmingPotNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the n2o glbl warming pot nbr. Do not include currency symbols or commas.

### OthrLifecyclEmssnFctrSetName

- **Field API Name:** `OthrLifecyclEmssnFctrSetName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the othr lifecycl emssn fctr set name.

### ReferenceDataLoadLogId

- **Field API Name:** `ReferenceDataLoadLogId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ShouldLockDtastUpdtForRec

- **Field API Name:** `ShouldLockDtastUpdtForRec__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record should lock dtast updt for rec (true) or not (false).
