---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04d5556d7a69f07fa783783e08ece5cafaedab7b8a84fc1047acb83ff8a44712
title: Healthcare Provider Searchable Field DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-healthcareprovidersearchableflddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareprovidersearchableflddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec8717caa1fa7bb912a5875eaec61dfb97a9dc827b24d89328a93f13e05e97fc
products:
  - Data 360
---
# Healthcare Provider Searchable Field DMO

Represents searchable healthcare provider information including provider details, facility information, specialties, and other attributes used for provider search and discovery.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `HealthcareProviderSearchableField_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **HealthcareProviderId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **FacilityId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **OperatingHoursId** has a FOREIGNKEY relationship with the [Operating Hours DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-operatinghoursdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CertificationType](#certificationtype)
- [ConditionText](#conditiontext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EducationType](#educationtype)
- [FacilityAddressText](#facilityaddresstext)
- [FacilityCityName](#facilitycityname)
- [FacilityCountryCode](#facilitycountrycode)
- [FacilityCountryName](#facilitycountryname)
- [FacilityGeocodeAccuracy](#facilitygeocodeaccuracy)
- [FacilityId](#facilityid)
- [FacilityLatitude](#facilitylatitude)
- [FacilityLongitude](#facilitylongitude)
- [FacilityName](#facilityname)
- [FacilityPhoneNumber](#facilityphonenumber)
- [FacilityPostalCode](#facilitypostalcode)
- [FacilityStateCode](#facilitystatecode)
- [FacilityStateName](#facilitystatename)
- [FacilityStreetName](#facilitystreetname)
- [GenderRestrictionText](#genderrestrictiontext)
- [HealthcareProviderGenderText](#healthcareprovidergendertext)
- [HealthcareProviderId](#healthcareproviderid)
- [HealthcareProviderName](#healthcareprovidername)
- [HealthcareProviderType](#healthcareprovidertype)
- [HealthcarePrvdSearchableFldNm](#healthcareprvdsearchablefldnm)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsAcceptingNewPatients](#isacceptingnewpatients)
- [IsAccessible](#isaccessible)
- [IsMarkedForDelete](#ismarkedfordelete)
- [IsUpdateNeeded](#isupdateneeded)
- [KQ_FacilityId](#kq_facilityid)
- [KQ_HealthcareProviderId](#kq_healthcareproviderid)
- [KQ_Id](#kq_id)
- [KQ_OperatingHoursId](#kq_operatinghoursid)
- [LanguagesSpokenText](#languagesspokentext)
- [LicenseJurisdictionCtryNm](#licensejurisdictionctrynm)
- [LicenseJurisdictionRegionName](#licensejurisdictionregionname)
- [LicenseJurisdictionStateName](#licensejurisdictionstatename)
- [LicenseName](#licensename)
- [LicenseStatus](#licensestatus)
- [NationalProviderIdentifier](#nationalprovideridentifier)
- [OperatingHoursId](#operatinghoursid)
- [PhotoUrl](#photourl)
- [PlanType](#plantype)
- [ProviderSrchSyncLogIdentifier](#providersrchsynclogidentifier)
- [ServiceCode](#servicecode)
- [ServiceText](#servicetext)
- [SpecialtyName](#specialtyname)
- [SubspecialtyName](#subspecialtyname)
- [UniqueKey](#uniquekey)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CertificationType

- **Field API Name:** `CertificationType__c`
- **Data Type:** TEXT
- **Description:** Type of certification held by the healthcare provider.

### ConditionText

- **Field API Name:** `ConditionText__c`
- **Data Type:** TEXT
- **Description:** Medical condition or conditions treated by the provider.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EducationType

- **Field API Name:** `EducationType__c`
- **Data Type:** TEXT
- **Description:** Type of education completed by the healthcare provider.

### FacilityAddressText

- **Field API Name:** `FacilityAddressText__c`
- **Data Type:** TEXT
- **Description:** Complete address of the healthcare facility.

### FacilityCityName

- **Field API Name:** `FacilityCityName__c`
- **Data Type:** TEXT
- **Description:** City name where the healthcare facility is located.

### FacilityCountryCode

- **Field API Name:** `FacilityCountryCode__c`
- **Data Type:** TEXT
- **Description:** Country code for the facility location.

### FacilityCountryName

- **Field API Name:** `FacilityCountryName__c`
- **Data Type:** TEXT
- **Description:** Country where the healthcare facility is located.

### FacilityGeocodeAccuracy

- **Field API Name:** `FacilityGeocodeAccuracy__c`
- **Data Type:** TEXT
- **Description:** Accuracy level of the facility's geocode coordinates.

### FacilityId

- **Field API Name:** `FacilityId__c`
- **Data Type:** TEXT
- **Description:** Unique identifier for the healthcare facility.

### FacilityLatitude

- **Field API Name:** `FacilityLatitude__c`
- **Data Type:** DOUBLE
- **Description:** Latitude coordinate of the healthcare facility location.

### FacilityLongitude

- **Field API Name:** `FacilityLongitude__c`
- **Data Type:** DOUBLE
- **Description:** Longitude coordinate of the healthcare facility location.

### FacilityName

- **Field API Name:** `FacilityName__c`
- **Data Type:** TEXT
- **Description:** Name of the healthcare facility.

### FacilityPhoneNumber

- **Field API Name:** `FacilityPhoneNumber__c`
- **Data Type:** TEXT
- **Description:** Phone number of the healthcare facility.

### FacilityPostalCode

- **Field API Name:** `FacilityPostalCode__c`
- **Data Type:** TEXT
- **Description:** Postal code of the healthcare facility.

### FacilityStateCode

- **Field API Name:** `FacilityStateCode__c`
- **Data Type:** TEXT
- **Description:** State code for the facility location.

### FacilityStateName

- **Field API Name:** `FacilityStateName__c`
- **Data Type:** TEXT
- **Description:** State name where the healthcare facility is located.

### FacilityStreetName

- **Field API Name:** `FacilityStreetName__c`
- **Data Type:** TEXT
- **Description:** Street address of the healthcare facility.

### GenderRestrictionText

- **Field API Name:** `GenderRestrictionText__c`
- **Data Type:** TEXT
- **Description:** Gender restrictions for patients at this facility or provider.

### HealthcareProviderGenderText

- **Field API Name:** `HealthcareProviderGenderText__c`
- **Data Type:** TEXT
- **Description:** Gender of the healthcare provider.

### HealthcareProviderId

- **Field API Name:** `HealthcareProviderId__c`
- **Data Type:** TEXT
- **Description:** Unique identifier for the healthcare provider.

### HealthcareProviderName

- **Field API Name:** `HealthcareProviderName__c`
- **Data Type:** TEXT
- **Description:** Name of the healthcare provider.

### HealthcareProviderType

- **Field API Name:** `HealthcareProviderType__c`
- **Data Type:** TEXT
- **Description:** Type or category of the healthcare provider.

### HealthcarePrvdSearchableFldNm

- **Field API Name:** `HealthcarePrvdSearchableFldNm__c`
- **Data Type:** TEXT
- **Description:** Name of the healthcare provider searchable field record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary key identifier for the provider searchable field record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsAcceptingNewPatients

- **Field API Name:** `IsAcceptingNewPatients__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the healthcare provider is currently accepting new patients.

### IsAccessible

- **Field API Name:** `IsAccessible__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the facility is accessible for patients with disabilities.

### IsMarkedForDelete

- **Field API Name:** `IsMarkedForDelete__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is marked for deletion.

### IsUpdateNeeded

- **Field API Name:** `IsUpdateNeeded__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record needs to be updated.

### KQ_FacilityId

- **Field API Name:** `KQ_FacilityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FacilityId

### KQ_HealthcareProviderId

- **Field API Name:** `KQ_HealthcareProviderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthcareProviderId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OperatingHoursId

- **Field API Name:** `KQ_OperatingHoursId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OperatingHoursId

### LanguagesSpokenText

- **Field API Name:** `LanguagesSpokenText__c`
- **Data Type:** TEXT
- **Description:** Languages spoken by the healthcare provider or at the facility.

### LicenseJurisdictionCtryNm

- **Field API Name:** `LicenseJurisdictionCtryNm__c`
- **Data Type:** TEXT
- **Description:** Country name where the provider's license is issued.

### LicenseJurisdictionRegionName

- **Field API Name:** `LicenseJurisdictionRegionName__c`
- **Data Type:** TEXT
- **Description:** Region name where the provider's license is issued.

### LicenseJurisdictionStateName

- **Field API Name:** `LicenseJurisdictionStateName__c`
- **Data Type:** TEXT
- **Description:** State name where the provider's license is issued.

### LicenseName

- **Field API Name:** `LicenseName__c`
- **Data Type:** TEXT
- **Description:** Name of the license held by the healthcare provider.

### LicenseStatus

- **Field API Name:** `LicenseStatus__c`
- **Data Type:** TEXT
- **Description:** Current status of the provider's license.

### NationalProviderIdentifier

- **Field API Name:** `NationalProviderIdentifier__c`
- **Data Type:** TEXT
- **Description:** National Provider Identifier (NPI) for the healthcare provider.

### OperatingHoursId

- **Field API Name:** `OperatingHoursId__c`
- **Data Type:** TEXT
- **Description:** Operating hours of the healthcare facility or provider.

### PhotoUrl

- **Field API Name:** `PhotoUrl__c`
- **Data Type:** TEXT
- **Description:** URL to a photo of the healthcare provider.

### PlanType

- **Field API Name:** `PlanType__c`
- **Data Type:** TEXT
- **Description:** Type of insurance plan accepted by the provider.

### ProviderSrchSyncLogIdentifier

- **Field API Name:** `ProviderSrchSyncLogIdentifier__c`
- **Data Type:** TEXT
- **Description:** Identifier for the provider search synchronization log.

### ServiceCode

- **Field API Name:** `ServiceCode__c`
- **Data Type:** TEXT
- **Description:** Code identifying the service provided.

### ServiceText

- **Field API Name:** `ServiceText__c`
- **Data Type:** TEXT
- **Description:** Name of the service provided by the healthcare provider.

### SpecialtyName

- **Field API Name:** `SpecialtyName__c`
- **Data Type:** TEXT
- **Description:** Primary medical specialty of the healthcare provider.

### SubspecialtyName

- **Field API Name:** `SubspecialtyName__c`
- **Data Type:** TEXT
- **Description:** Medical subspecialty of the healthcare provider.

### UniqueKey

- **Field API Name:** `UniqueKey__c`
- **Data Type:** TEXT
- **Description:** Unique key for identifying the provider search record.
