---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b3d0929cfabd088e53c1f052d5b814322e03b5e43e099e329973f213e3f6fc1
title: Refrigerant Emission Factor DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-refrigerantemissionfactordmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-refrigerantemissionfactordmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef0517b801a2aab52e5e1af10e7788e39864bf63342a41dd63997a1695ef828f
products:
  - Data 360
---
# Refrigerant Emission Factor DMO

## Object Properties

**Object API Name:** `ssot__RefrigerantEmissionFactor__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ReferenceDataLoadLogId** has a FOREIGNKEY relationship with the [Reference Data Load Log DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-referencedataloadlogdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EmissionFactorDataSourceTxt](#emissionfactordatasourcetxt)
- [EmissionFactorUpdateYearCd](#emissionfactorupdateyearcd)
- [ExternalIdentifier](#externalidentifier)
- [GlblWarmingPotInKgCo2eKgNbr](#glblwarmingpotinkgco2ekgnbr)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ReferenceDataLoadLogId](#kq_referencedataloadlogid)
- [Name](#name)
- [ReferenceDataLoadLogId](#referencedataloadlogid)
- [RefrigerantEmssnFctrName](#refrigerantemssnfctrname)
- [ShouldLockDtastUpdtForRec](#shouldlockdtastupdtforrec)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EmissionFactorDataSourceTxt

- **Field API Name:** `EmissionFactorDataSourceTxt__c`
- **Data Type:** TEXT
- **Description:** The source of the emissions factor reference data.

### EmissionFactorUpdateYearCd

- **Field API Name:** `EmissionFactorUpdateYearCd__c`
- **Data Type:** TEXT
- **Description:** The year when the emissions factor reference data was last updated by a publishing authority.

### ExternalIdentifier

- **Field API Name:** `ExternalIdentifier__c`
- **Data Type:** TEXT
- **Description:** The external identifier for the emissions factor.

### GlblWarmingPotInKgCo2eKgNbr

- **Field API Name:** `GlblWarmingPotInKgCo2eKgNbr__c`
- **Data Type:** DOUBLE
- **Description:** The global warming potential (GWP) of the refrigerant.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this RefrigerantEmissionFactor record. Maximum size is 15 characters.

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

### Name

- **Field API Name:** `Name__c`
- **Data Type:** TEXT
- **Description:** The name of the record.

### ReferenceDataLoadLogId

- **Field API Name:** `ReferenceDataLoadLogId__c`
- **Data Type:** TEXT
- **Description:** The reference data load log record that's associated with the emissions factor.

### RefrigerantEmssnFctrName

- **Field API Name:** `RefrigerantEmssnFctrName__c`
- **Data Type:** TEXT
- **Description:** The name of the record.

### ShouldLockDtastUpdtForRec

- **Field API Name:** `ShouldLockDtastUpdtForRec__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the emissions factor record can be locked from dataset updates.
