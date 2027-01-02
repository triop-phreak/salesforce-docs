---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be0acad4abe890d2df800d807090a81551a1900ee829395d7b663fc94ae8ebaa
title: Clinical Encounter Identifier DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-clinicalencounteridentifierdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalencounteridentifierdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5a1ea3c997fae664d6c23b6b5735db43e8ab637b38bc30dff75f140751a4862
products:
  - Data 360
---
# Clinical Encounter Identifier DMO

## Object Properties

**Object API Name:** `ssot__ClinicalEncounterIdentifier__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **IssuingAuthorityId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **IdentificationTypeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **IdentificationTypeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **ClinicalEncounterId** has a FOREIGNKEY relationship with the [Clinical Encounter DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalencounterdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClinicalEncounterId](#clinicalencounterid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveDate](#effectivedate)
- [EndDate](#enddate)
- [Id](#id)
- [IdentificationTypeId](#identificationtypeid)
- [IdentificationTypeObject](#identificationtypeobject)
- [IdentificationUsageType](#identificationusagetype)
- [IdValue](#idvalue)
- [InternalOrganizationId](#internalorganizationid)
- [IssuingAuthorityId](#issuingauthorityid)
- [KQ_ClinicalEncounterId](#kq_clinicalencounterid)
- [KQ_Id](#kq_id)
- [KQ_IdentificationTypeId](#kq_identificationtypeid)
- [KQ_IssuingAuthorityId](#kq_issuingauthorityid)
- [Name](#name)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClinicalEncounterId

- **Field API Name:** `ssot__ClinicalEncounterId__c`
- **Data Type:** TEXT
- **Description:** The parent clinical encounter that this identifier belongs to.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EffectiveDate

- **Field API Name:** `ssot__EffectiveDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time from when the identifier is in effect.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time from when the identifier is no longer in effect.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ClinicalEncounterIdentifier record. Maximum size is 36 characters.

### IdentificationTypeId

- **Field API Name:** `ssot__IdentificationTypeId__c`
- **Data Type:** TEXT
- **Description:** The type of identification. For example, driving license number, birth certificate, rewards membership.

### IdentificationTypeObject

- **Field API Name:** `ssot__IdentificationTypeObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Party Identification Type field record.

### IdentificationUsageType

- **Field API Name:** `ssot__IdentificationUsageType__c`
- **Data Type:** TEXT
- **Description:** The type of use of the identifier.

### IdValue

- **Field API Name:** `ssot__IdValue__c`
- **Data Type:** TEXT
- **Description:** The unique value of the identifier. No two ClinicalEncounterIdentifier records in an org can share the same IdValue.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IssuingAuthorityId

- **Field API Name:** `ssot__IssuingAuthorityId__c`
- **Data Type:** TEXT
- **Description:** The authority or organization that's sued the identifier.

### KQ_ClinicalEncounterId

- **Field API Name:** `KQ_ClinicalEncounterId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClinicalEncounterId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IdentificationTypeId

- **Field API Name:** `KQ_IdentificationTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IdentificationTypeId

### KQ_IssuingAuthorityId

- **Field API Name:** `KQ_IssuingAuthorityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IssuingAuthorityId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The system-generated name of the ClinicalEncounterIdentifier record.
