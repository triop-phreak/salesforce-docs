---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d1a2bd8fb9ab449f5b264fd881fdd0eec1636830b5c2fa9389ed64ef0095949
title: Other Emission Factor Set DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-otheremissionsfactorsetdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-otheremissionsfactorsetdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 70e3d87b1b966b2de25a3468064c9bd7f57bfc62589cfbaf8d2e42898fa2ab05
products:
  - Data 360
---
# Other Emission Factor Set DMO

## Object Properties

**Object API Name:** `ssot__OtherEmissionsFactorSet__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ReferenceDataLoadLogId** has a FOREIGNKEY relationship with the [Reference Data Load Log DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-referencedataloadlogdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Ch4GlblWarmingPotNumber](#ch4glblwarmingpotnumber)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EmissionFactorDataSourceName](#emissionfactordatasourcename)
- [EmissionFactorUpdateYear](#emissionfactorupdateyear)
- [ExternalIdentifier](#externalidentifier)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ReferenceDataLoadLogId](#kq_referencedataloadlogid)
- [N2oGlblWarmingPotNumber](#n2oglblwarmingpotnumber)
- [Name](#name)
- [ReferenceDataLoadLogId](#referencedataloadlogid)
- [RefrigerantLeakageRtInKgItKwh](#refrigerantleakagertinkgitkwh)
- [RefrigerantLeakageRtInKgM2](#refrigerantleakagertinkgm2)
- [RefrigerantLeakageRtInKgSqft](#refrigerantleakagertinkgsqft)
- [ShouldLockDtastUpdtForRec](#shouldlockdtastupdtforrec)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### Ch4GlblWarmingPotNumber

- **Field API Name:** `ssot__Ch4GlblWarmingPotNumber__c`
- **Data Type:** DOUBLE
- **Description:** The value that's used to convert the CH4 emissions into their equivalent CO2 emissions.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EmissionFactorDataSourceName

- **Field API Name:** `ssot__EmissionFactorDataSourceName__c`
- **Data Type:** TEXT
- **Description:** The source of the emissions factor reference data.

### EmissionFactorUpdateYear

- **Field API Name:** `ssot__EmissionFactorUpdateYear__c`
- **Data Type:** TEXT
- **Description:** The year in which this reference data for the emissions factor was most recently updated.

### ExternalIdentifier

- **Field API Name:** `ssot__ExternalIdentifier__c`
- **Data Type:** TEXT
- **Description:** The external identifier for the emissions factor.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Id of the record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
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

### N2oGlblWarmingPotNumber

- **Field API Name:** `ssot__N2oGlblWarmingPotNumber__c`
- **Data Type:** DOUBLE
- **Description:** The value that's used to convert the N2O emissions into their equivalent CO2 emissions.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the record.

### ReferenceDataLoadLogId

- **Field API Name:** `ReferenceDataLoadLogId__c`
- **Data Type:** TEXT
- **Description:** The reference data load log record that's associated with the emissions factor.

### RefrigerantLeakageRtInKgItKwh

- **Field API Name:** `ssot__RefrigerantLeakageRtInKgItKwh__c`
- **Data Type:** DOUBLE
- **Description:** The leakage rate of the refrigerant used for cooling the data center's computing equipment.

### RefrigerantLeakageRtInKgM2

- **Field API Name:** `ssot__RefrigerantLeakageRtInKgM2__c`
- **Data Type:** DOUBLE
- **Description:** The annual average leakage rate of the refrigerant for the occupied building space in kilograms of refrigerant per square meter. This leakage rate is used to estimate the refrigerant consumption in the office space.

### RefrigerantLeakageRtInKgSqft

- **Field API Name:** `ssot__RefrigerantLeakageRtInKgSqft__c`
- **Data Type:** DOUBLE
- **Description:** The annual average leakage rate of the refrigerant for the occupied building space in kilograms of refrigerant per square foot. This leakage rate is used to estimate the refrigerant consumption in the office space.

### ShouldLockDtastUpdtForRec

- **Field API Name:** `ssot__ShouldLockDtastUpdtForRec__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the emissions factor record can be locked from dataset updates.
