---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0d49f8d72ba1292d93f406fef8befa1c56b3b6ca1728459f9efa76cc52c966e
title: Procurement Emission Factor Set Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-procurementemissionfactorsetitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-procurementemissionfactorsetitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a6ca5c536b5f39f5a0f2edc86cbf4da10b19c1447bb1c1896392d114d225a28
products:
  - Data 360
---
# Procurement Emission Factor Set Item DMO

## Object Properties

**Object API Name:** `ssot__ProcurementEmissionFactorSetItem__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PcmtEmssnFctrSetId** has a FOREIGNKEY relationship with the [Procurement Emission Factor Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-procurementemissionfactorsetdmo-dmo.md) `Id` field.
- **ReferenceDataLoadLogId** has a FOREIGNKEY relationship with the [Reference Data Load Log DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-referencedataloadlogdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EconomicSectorCategoryName](#economicsectorcategoryname)
- [EconomicSectorCode](#economicsectorcode)
- [EconomicSectorName](#economicsectorname)
- [ExternalIdentifier](#externalidentifier)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_PcmtEmssnFctrSetId](#kq_pcmtemssnfctrsetid)
- [KQ_ReferenceDataLoadLogId](#kq_referencedataloadlogid)
- [Name](#name)
- [PcmtEmssnFctrSetId](#pcmtemssnfctrsetid)
- [ReferenceDataLoadLogId](#referencedataloadlogid)
- [Region](#region)
- [Scope3GhgCategory](#scope3ghgcategory)
- [ShouldLockDtastUpdtForRec](#shouldlockdtastupdtforrec)
- [TotScpe3EmssnPerMillionSpentNumber](#totscpe3emssnpermillionspentnumber)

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

### EconomicSectorCategoryName

- **Field API Name:** `ssot__EconomicSectorCategoryName__c`
- **Data Type:** TEXT
- **Description:** The category of the economic sector.

### EconomicSectorCode

- **Field API Name:** `ssot__EconomicSectorCode__c`
- **Data Type:** TEXT
- **Description:** The code representing the economic sector. This value is unique within the dataset, such as a North American Industry Classification System (NAICS) code.

### EconomicSectorName

- **Field API Name:** `ssot__EconomicSectorName__c`
- **Data Type:** TEXT
- **Description:** The name of the economic sector.

### ExternalIdentifier

- **Field API Name:** `ssot__ExternalIdentifier__c`
- **Data Type:** TEXT
- **Description:** The external identifier for the emissions factor.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ProcurementEmissionFactorSetItem record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PcmtEmssnFctrSetId

- **Field API Name:** `KQ_PcmtEmssnFctrSetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PcmtEmssnFctrSetId

### KQ_ReferenceDataLoadLogId

- **Field API Name:** `KQ_ReferenceDataLoadLogId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReferenceDataLoadLogId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the record.

### PcmtEmssnFctrSetId

- **Field API Name:** `ssot__PcmtEmssnFctrSetId__c`
- **Data Type:** TEXT
- **Description:** The master record associated with this procurement item record.

### ReferenceDataLoadLogId

- **Field API Name:** `ReferenceDataLoadLogId__c`
- **Data Type:** TEXT
- **Description:** The reference data load log record that's associated with the emissions factor.

### Region

- **Field API Name:** `ssot__Region__c`
- **Data Type:** TEXT
- **Description:** The region associated with this emissions factor.

### Scope3GhgCategory

- **Field API Name:** `ssot__Scope3GhgCategory__c`
- **Data Type:** TEXT
- **Description:** The greenhouse gas scope 3 category.

### ShouldLockDtastUpdtForRec

- **Field API Name:** `ssot__ShouldLockDtastUpdtForRec__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the emissions factor record can be locked from dataset updates.

### TotScpe3EmssnPerMillionSpentNumber

- **Field API Name:** `ssot__TotScpe3EmssnPerMillionSpentNumber__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions per million spent that's adjusted according to the inflation rate.
