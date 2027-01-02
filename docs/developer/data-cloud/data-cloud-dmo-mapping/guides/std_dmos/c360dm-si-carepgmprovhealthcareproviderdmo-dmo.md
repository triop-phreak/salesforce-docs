---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7443b6bbf99d7370673390ee7763fa7fd4c9834b90d937c4a159a9acc0558553
title: Care Program Healthcare Provider DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-carepgmprovhealthcareproviderdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-carepgmprovhealthcareproviderdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29dc59a944238aa79fa1151a51780afa5092800aed18167bc180c48a167673cb
products:
  - Data 360
---
# Care Program Healthcare Provider DMO

## Object Properties

**Object API Name:** `ssot__CarePgmProvHealthcareProvider__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **HealthcareProviderId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **CareProgramProviderId** has a FOREIGNKEY relationship with the [Care Program Provider Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramproviderproductdmo-dmo.md) `Id` field.


## Fields

- [CareProgramProviderId](#careprogramproviderid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveFrom](#effectivefrom)
- [EffectiveTo](#effectiveto)
- [HealthcareProviderId](#healthcareproviderid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsPrimaryProvider](#isprimaryprovider)
- [KQ_CareProgramProviderId](#kq_careprogramproviderid)
- [KQ_HealthcareProviderId](#kq_healthcareproviderid)
- [KQ_Id](#kq_id)
- [Name](#name)

### CareProgramProviderId

- **Field API Name:** `ssot__CareProgramProviderId__c`
- **Data Type:** TEXT
- **Description:** Reference to Care Program Provider.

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

### EffectiveFrom

- **Field API Name:** `ssot__EffectiveFrom__c`
- **Data Type:** DATEONLY
- **Description:** The date of the effective from.

### EffectiveTo

- **Field API Name:** `ssot__EffectiveTo__c`
- **Data Type:** DATEONLY
- **Description:** The date of the effective to.

### HealthcareProviderId

- **Field API Name:** `ssot__HealthcareProviderId__c`
- **Data Type:** TEXT
- **Description:** referenece to Healthcare provider.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CarePgmProvHealthcareProvider record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsPrimaryProvider

- **Field API Name:** `ssot__IsPrimaryProvider__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates that the healthcare provider (healthcare professional) is the primary provider for the care program provider.

### KQ_CareProgramProviderId

- **Field API Name:** `KQ_CareProgramProviderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareProgramProviderId

### KQ_HealthcareProviderId

- **Field API Name:** `KQ_HealthcareProviderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthcareProviderId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Care Program Provider Healthcare Provider.
