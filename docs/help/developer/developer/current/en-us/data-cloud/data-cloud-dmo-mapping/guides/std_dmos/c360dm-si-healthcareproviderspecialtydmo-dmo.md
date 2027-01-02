---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f9251858cf628e89e5d5b9160570cd82b7ab2754d326f7fcbbffd86dad3fb524
title: Healthcare Provider Specialty DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-healthcareproviderspecialtydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderspecialtydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c734c73a4a07a81a8e0bed2d1996bdfbb62fda65441819e41504612247b77a6
products:
  - Data 360
---
# Healthcare Provider Specialty DMO

## Object Properties

**Object API Name:** `ssot__HealthcareProviderSpecialty__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CareSpecialtyId** has a FOREIGNKEY relationship with the [Care Specialty DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-carespecialtydmo-dmo.md) `Id` field.
- **HealthcareProviderId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.


## Fields

- [ActiveResearchStudyCount](#activeresearchstudycount)
- [CareSpecialtyId](#carespecialtyid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CompletedResearchStudyCount](#completedresearchstudycount)
- [DataSourceId](#datasourceid)
- [DataSourceName](#datasourcename)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveEndDate](#effectiveenddate)
- [EffectiveStartDate](#effectivestartdate)
- [HealthcareProviderId](#healthcareproviderid)
- [HealthcareSpecialty](#healthcarespecialty)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsPrimarySpecialty](#isprimaryspecialty)
- [KQ_CareSpecialtyId](#kq_carespecialtyid)
- [KQ_HealthcareProviderId](#kq_healthcareproviderid)
- [KQ_Id](#kq_id)
- [RoleType](#roletype)
- [SupportedResearchStudyPhase](#supportedresearchstudyphase)
- [SupportedResearchStudyType](#supportedresearchstudytype)

### ActiveResearchStudyCount

- **Field API Name:** `ssot__ActiveResearchStudyCount__c`
- **Data Type:** DOUBLE
- **Description:** The count of active research studies being performed by the healthcare provider for the specialty.

### CareSpecialtyId

- **Field API Name:** `ssot__CareSpecialtyId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Care Specialty.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CompletedResearchStudyCount

- **Field API Name:** `ssot__CompletedResearchStudyCount__c`
- **Data Type:** DOUBLE
- **Description:** The count of research studies completed by the healthcare provider for the specialty.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceName

- **Field API Name:** `ssot__DataSourceName__c`
- **Data Type:** TEXT
- **Description:** The external data source name.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EffectiveEndDate

- **Field API Name:** `ssot__EffectiveEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date on which this provider specialty is no longer effective.

### EffectiveStartDate

- **Field API Name:** `ssot__EffectiveStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date from which this provider specialty is effective.

### HealthcareProviderId

- **Field API Name:** `ssot__HealthcareProviderId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Healthcare Provider.

### HealthcareSpecialty

- **Field API Name:** `ssot__HealthcareSpecialty__c`
- **Data Type:** TEXT
- **Description:** Reference to the Healthcare Specialty.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this HealthcareProviderSpecialty record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsPrimarySpecialty

- **Field API Name:** `ssot__IsPrimarySpecialty__c`
- **Data Type:** BOOLEAN
- **Description:** Whether this is the primary specialty of the healthcare provider.

### KQ_CareSpecialtyId

- **Field API Name:** `KQ_CareSpecialtyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareSpecialtyId

### KQ_HealthcareProviderId

- **Field API Name:** `KQ_HealthcareProviderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthcareProviderId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### RoleType

- **Field API Name:** `ssot__RoleType__c`
- **Data Type:** TEXT
- **Description:** Role of the specialty for the provider or practitioner.

### SupportedResearchStudyPhase

- **Field API Name:** `ssot__SupportedResearchStudyPhase__c`
- **Data Type:** TEXT
- **Description:** Research Study Phases supported by the facility.

### SupportedResearchStudyType

- **Field API Name:** `ssot__SupportedResearchStudyType__c`
- **Data Type:** TEXT
- **Description:** Research Study Types supported by the facility.
