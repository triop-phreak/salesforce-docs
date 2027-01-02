---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 27891136569f0cd095be8653f4812140afc57ad8b67e395524a248151b2243aa
title: Educ Inst Searchable Profile DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-educinstsearchableprofiledmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-educinstsearchableprofiledmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93835f54e04b6dde4abd6a04ca943c65fb3097ec1fbacd1687247baad2589feb
products:
  - Data 360
---
# Educ Inst Searchable Profile DMO

Represents information about an educational institution aggregated from other objects for Criteria-Based Search and Filter.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `EducInstSearchableProfile_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **AddressId** has a FOREIGNKEY relationship with the [Contact Point Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointaddressdmo-dmo.md) `Id` field.
- **EducInstitutionOfferingId** has a FOREIGNKEY relationship with the [Educ Institution Offering DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-educinstitutionofferingdmo-dmo.md) `Id` field.
- **LearningId** has a FOREIGNKEY relationship with the [Learning DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningdmo-dmo.md) `Id` field.
- **LearningProgramId** has a FOREIGNKEY relationship with the [Learning Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningprogramdmo-dmo.md) `Id` field.
- **ProviderId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **SupportProgramId** has a FOREIGNKEY relationship with the [Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [AddressId](#addressid)
- [BusinessProfileId](#businessprofileid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EducationalInstitutionFormatText](#educationalinstitutionformattext)
- [EducationalInstitutionImageUrl](#educationalinstitutionimageurl)
- [EducationalInstitutionName](#educationalinstitutionname)
- [EducationalInstitutionType](#educationalinstitutiontype)
- [EducInstitutionOfferingId](#educinstitutionofferingid)
- [EducInstSearchableProfileName](#educinstsearchableprofilename)
- [GradesOfferedSummaryText](#gradesofferedsummarytext)
- [GradesOfferedText](#gradesofferedtext)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_AddressId](#kq_addressid)
- [KQ_EducInstitutionOfferingId](#kq_educinstitutionofferingid)
- [KQ_Id](#kq_id)
- [KQ_LearningId](#kq_learningid)
- [KQ_LearningProgramId](#kq_learningprogramid)
- [KQ_ProviderId](#kq_providerid)
- [KQ_SupportProgramId](#kq_supportprogramid)
- [LearningAcademicLevel](#learningacademiclevel)
- [LearningCategoryText](#learningcategorytext)
- [LearningFormatText](#learningformattext)
- [LearningGradeText](#learninggradetext)
- [LearningId](#learningid)
- [LearningImageUrl](#learningimageurl)
- [LearningProgramId](#learningprogramid)
- [LearningProgramName](#learningprogramname)
- [ProviderId](#providerid)
- [ProviderName](#providername)
- [SupportProgramFormatText](#supportprogramformattext)
- [SupportProgramId](#supportprogramid)
- [SupportProgramImageUrl](#supportprogramimageurl)
- [SupportProgramName](#supportprogramname)

### AccountId

- **Field API Name:** `AccountId__c`
- **Data Type:** TEXT
- **Description:** The institution's account related to the educational institution searchable profile.

### AddressId

- **Field API Name:** `AddressId__c`
- **Data Type:** TEXT
- **Description:** The address of the educational institution.

### BusinessProfileId

- **Field API Name:** `BusinessProfileId__c`
- **Data Type:** TEXT
- **Description:** The business profile related to the educational institution searchable profile.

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

### EducationalInstitutionFormatText

- **Field API Name:** `EducationalInstitutionFormatText__c`
- **Data Type:** TEXT
- **Description:** The education format at the educational institution.

### EducationalInstitutionImageUrl

- **Field API Name:** `EducationalInstitutionImageUrl__c`
- **Data Type:** URL
- **Description:** The URL of the image for the educational institution.

### EducationalInstitutionName

- **Field API Name:** `EducationalInstitutionName__c`
- **Data Type:** TEXT
- **Description:** The name of the educational institution.

### EducationalInstitutionType

- **Field API Name:** `EducationalInstitutionType__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of the educational institution. Example values include Public, Private, Charter

### EducInstitutionOfferingId

- **Field API Name:** `EducInstitutionOfferingId__c`
- **Data Type:** TEXT
- **Description:** The institution offering related to the educational institution searchable profile.

### EducInstSearchableProfileName

- **Field API Name:** `EducInstSearchableProfileName__c`
- **Data Type:** TEXT
- **Description:** An auto-generated string or number assigned to the institution profile.

### GradesOfferedSummaryText

- **Field API Name:** `GradesOfferedSummaryText__c`
- **Data Type:** TEXT
- **Description:** The category of grades the educational institution offers.

### GradesOfferedText

- **Field API Name:** `GradesOfferedText__c`
- **Data Type:** TEXT
- **Description:** The grades offered by the educational institution.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_AddressId

- **Field API Name:** `KQ_AddressId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AddressId

### KQ_EducInstitutionOfferingId

- **Field API Name:** `KQ_EducInstitutionOfferingId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EducInstitutionOfferingId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LearningId

- **Field API Name:** `KQ_LearningId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LearningId

### KQ_LearningProgramId

- **Field API Name:** `KQ_LearningProgramId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LearningProgramId

### KQ_ProviderId

- **Field API Name:** `KQ_ProviderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProviderId

### KQ_SupportProgramId

- **Field API Name:** `KQ_SupportProgramId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SupportProgramId

### LearningAcademicLevel

- **Field API Name:** `LearningAcademicLevel__c`
- **Data Type:** TEXT
- **Description:** Specifies the academic level offered by the educational institution. Example values include Pre-K/Preschool, Elementary, Middle School

### LearningCategoryText

- **Field API Name:** `LearningCategoryText__c`
- **Data Type:** TEXT
- **Description:** The learning category of the educational institution.

### LearningFormatText

- **Field API Name:** `LearningFormatText__c`
- **Data Type:** TEXT
- **Description:** The learning format of the educational institution.

### LearningGradeText

- **Field API Name:** `LearningGradeText__c`
- **Data Type:** TEXT
- **Description:** The learning grade of the educational institution.

### LearningId

- **Field API Name:** `LearningId__c`
- **Data Type:** TEXT
- **Description:** The learning record related to the educational institution searchable profile.

### LearningImageUrl

- **Field API Name:** `LearningImageUrl__c`
- **Data Type:** URL
- **Description:** The URL of the image for the learning record related to the educational institution.

### LearningProgramId

- **Field API Name:** `LearningProgramId__c`
- **Data Type:** TEXT
- **Description:** The learning program related to the educational institution searchable profile.

### LearningProgramName

- **Field API Name:** `LearningProgramName__c`
- **Data Type:** TEXT
- **Description:** The name of the learning program offered by the educational institution.

### ProviderId

- **Field API Name:** `ProviderId__c`
- **Data Type:** TEXT
- **Description:** The provider related to the educational institution searchable profile.

### ProviderName

- **Field API Name:** `ProviderName__c`
- **Data Type:** TEXT
- **Description:** The name of the provider for the educational institution.

### SupportProgramFormatText

- **Field API Name:** `SupportProgramFormatText__c`
- **Data Type:** TEXT
- **Description:** The format of the support program at the educational institution.

### SupportProgramId

- **Field API Name:** `SupportProgramId__c`
- **Data Type:** TEXT
- **Description:** The support program related to the educational institution searchable profile.

### SupportProgramImageUrl

- **Field API Name:** `SupportProgramImageUrl__c`
- **Data Type:** URL
- **Description:** The URL of the image for the educational institution's support program.

### SupportProgramName

- **Field API Name:** `SupportProgramName__c`
- **Data Type:** TEXT
- **Description:** The name of the support program at the educational institution.
